'use strict'
// From the repository root run node silence.cjs
const read=p=>require('node:fs').readFileSync(p,'utf8')
const check=(ok,label)=>{if(!ok)throw Error(label)}
const rows=p=>read(p).trimEnd().split('\n').slice(1).map(line=>line.split('\t'))
const studies=['intervals','timing','order','witness','gap','handoff','reliability','direction','duration','starter','joint','silence']
const norm=s=>s.normalize('NFC').toLowerCase().replace(/[^a-z0-9]/g,'')
const register=rows('dictionary.tsv')
const names=new Set(register.map(r=>norm(r[0]))),glosses=new Set(register.map(r=>norm(r[1])))
const index=[]
for(const study of studies){
 const path='proposals/'+study+'.tsv'
 const col=read(path).split('\n')[0].split('\t').indexOf('definition')
 check(col>0,path)
 for(const r of rows(path)){
  const w=r[0],g=r[col]
  check(/^[a-z]+$/.test(w)&&!names.has(w)&&g.trim(),w)
  if(study==='silence')check(!glosses.has(norm(g)),'duplicate definition '+w)
  names.add(w);glosses.add(norm(g))
  index.push('| '+w+' | '+g+' | ['+study+']('+study+'.md) | [TSV]('+study+'.tsv) |')
 }
}
const listed=read('proposals/index.md').split('\n').filter(s=>/^\| [a-z]+ \|/.test(s)&&studies.some(k=>s.endsWith('[TSV]('+k+'.tsv) |')))
check(index.sort().join('\n')===listed.join('\n'),'historical index')
const labels={L:'before the first sound',R:'after the last sound',LR:'before the first sound and after the last',
 M:'between the sounds',LM:'before the first sound and between the sounds',
 MR:'between the sounds and after the last',LMR:'before, between and after the sounds'}
const table=rows('proposals/silence.tsv')
const words=new Map()
for(const [w,k,join,g] of table){
 for(let i=1;i<w.length;i++)check(!(names.has(w.slice(0,i))&&names.has(w.slice(i))),'split '+w)
 const solo=k==='B'||k==='D'
 check(solo?join==='solo':Object.hasOwn(labels,k)&&(k.includes('M')?join==='apart':['meet','overlap'].includes(join)),w)
 const tail=join==='meet'?' and the sounds meet without overlap.':
  join==='overlap'?' and the sounds overlap for a positive duration.':'.'
 const meaning=solo?k+' covers the entire gap and '+(k==='B'?'D':'B')+' covers only part of it.':
  'silence remains only '+labels[k]+tail
 check(g==='In at least one admissible timing, '+meaning,'definition '+w)
 words.set(w,k+'/'+join)
}
check(table.length===12&&new Set(words.values()).size===12,'inventory')
for(const [w,g] of [['nim','not.'],['kev','and.'],['roz','inclusive or.']])
 check(register.some(r=>r[0]===w&&r[1]===g&&r[2]==='002'),w)
const earlier=rows('proposals/reliability.tsv')
check(earlier.some(([w,m,k])=>w==='zovlakum'&&m==='some'&&k==='both'),'both')
const joint=rows('proposals/joint.tsv')
check(joint.length===12,'joint inventory')

// Two independent classifiers for half-open intervals in [0,6).
function classify(a,b,c,d){
 check(arguments.length===4&&[a,b,c,d].every(Number.isInteger),'integer endpoints')
 a=Math.max(0,a);b=Math.min(6,b);c=Math.max(0,c);d=Math.min(6,d)
 check(a<b&&c<d,'empty observation')
 const B=a===0&&b===6,D=c===0&&d===6
 if(B||D)return B&&D?'both':B?'B/solo':'D/solo'
 const common=Math.min(b,d)-Math.max(a,c)
 const silence=(Math.min(a,c)>0?'L':'')+(common<0?'M':'')+(Math.max(b,d)<6?'R':'')
 const join=common<0?'apart':common===0?'meet':'overlap'
 if(silence)return silence+'/'+join
 return [a<c?'B':'D',join,b-a===d-c?'Equal':b-a>d-c?'B':'D'].join('/')
}
function countTicks(a,b,c,d){
 const ticks=Array.from({length:6},(_,i)=>Number(a<=i&&i<b)+2*Number(c<=i&&i<d))
 const x=ticks.filter(t=>t&1).length,y=ticks.filter(t=>t&2).length
 if(x===6||y===6)return x===y?'both':x===6?'B/solo':'D/solo'
 const start=ticks.findIndex(Boolean),end=ticks.findLastIndex(Boolean)
 const middle=ticks.slice(start,end+1).includes(0)
 const rest=(start>0?'L':'')+(middle?'M':'')+(end<5?'R':'')
 const join=middle?'apart':ticks.includes(3)?'overlap':'meet'
 if(rest)return rest+'/'+join
 return [ticks[0]===1?'B':'D',join,x===y?'Equal':x>y?'B':'D'].join('/')
}
const spans=[],histogram={}
for(let i=0;i<6;i++)for(let j=i+1;j<=6;j++)spans.push([i,j])
for(const B of spans)for(const D of spans){
 const k=classify(...B,...D)
 check(k===countTicks(...B,...D),'tick disagreement')
 histogram[k]=(histogram[k]||0)+1
}
// Check the published examples against both the written forms and the intervals.
const lesson=read('proposals/silence.md')
const examplesSeen=new Set()
for(const [,w,a,b,c,d] of lesson.matchAll(/^\| `([a-z]+)` \| [^|]+ \| \[(\d+),(\d+)\) \| \[(\d+),(\d+)\) \|$/gm)){
 check(words.has(w)&&!examplesSeen.has(w)&&classify(+a,+b,+c,+d)===words.get(w),'example '+w)
 examplesSeen.add(w)
}
check(examplesSeen.size===words.size,'lesson coverage')
const residual=[...words.values(),'both']
const types=residual.concat(joint.map(r=>r.slice(1,4).join('/')))
check(new Set(types).size===25&&types.every(k=>histogram[k])&&Object.keys(histogram).length===25,'partition')
check(classify(-4,8,1,5)==='B/solo'&&classify(1,3,3,8)==='L/meet','clip')

// Evaluate claims on a nonempty set of alternatives. Each possibility binds its own timing.
const tests=new Map()
for(const [word,key] of words)tests.set(word,S=>S.includes(key))
const pred={full:k=>k==='both'||k.endsWith('/solo')||!residual.includes(k),
 relay:k=>!residual.includes(k),single:k=>k==='both'||k.endsWith('/solo'),
 B:k=>k==='both'||k==='B/solo',D:k=>k==='both'||k==='D/solo',both:k=>k==='both'}
for(const [word,mode,k] of earlier){
 check(Object.hasOwn(pred,k)&&['some','every'].includes(mode),word)
 tests.set(word,S=>mode==='some'?S.some(pred[k]):S.every(pred[k]))
}
function parse(line){
 const tokens=line.trim().split(/\s+/)
 function clause(){
  const op=tokens.shift()
  if(op==='nim'){const a=clause();return S=>!a(S)}
  if(op==='kev'||op==='roz'){const a=clause(),b=clause();return S=>op==='kev'?a(S)&&b(S):a(S)||b(S)}
  check(tests.has(op),'unknown '+op)
  return tests.get(op)
 }
 const fn=clause()
 check(!tokens.length,'trailing words')
 return S=>{check(Array.isArray(S)&&S.length&&S.every(k=>types.includes(k)),'invalid alternatives');return fn(S)}
}
const examples=['kev zovlakum zeslakar','kev zesvenin zesvenas','nim roz zeslakar zeslakel',
 'kev zovlakar nim zovlakel']
const grammar=read('GRAMMAR.md')
for(const s of examples)check(grammar.includes('`'+s+'`'),'grammar example '+s)
const expressions=examples.map(parse)
const baseline=new Set(),extended=new Set(),without=table.map(()=>new Set())
const families=(1<<residual.length)-1
const truth=expressions.map(()=>0)
for(let mask=1;mask<=families;mask++){
 const S=residual.filter((_,i)=>mask&(1<<i))
 const answers=table.map(([w])=>Number(tests.get(w)(S)))
 const older=earlier.map(([w])=>Number(tests.get(w)(S))).join('')
 baseline.add(older)
 extended.add(older+answers.join(''))
 without.forEach((set,i)=>set.add(older+answers.slice(0,i).join('')+answers.slice(i+1).join('')))
 const decoded=answers.concat(Number(tests.get('zovlakum')(S))).reduce((n,bit,i)=>n+(bit<<i),0)
 check(decoded===mask,'reconstruction')
 const has=k=>!!(mask&(1<<residual.indexOf(k)))
 const expected=[has('both')&&has('B/solo'),has('L/meet')&&has('L/overlap'),
  !(has('B/solo')||has('D/solo')),has('B/solo')&&!has('both')&&!has('D/solo')]
 expressions.forEach((fn,i)=>{check(fn(S)===expected[i],examples[i]);truth[i]+=Number(expected[i])})
}
check(extended.size===families&&without.every(s=>s.size<families),'discrimination')
const first=[classify(0,6,0,6),classify(0,2,4,6)],second=[...first,classify(0,6,2,4)]
check(earlier.every(([w])=>tests.get(w)(first)===tests.get(w)(second)),'example profiles')
check(!expressions[0](first)&&expressions[0](second),'witness')
let invalidRejected=0
function reject(fn){
 try{fn()}catch(e){invalidRejected++;return}
 throw Error('invalid input accepted')
}
for(const row of [[1,1,0,3],[0,3,4,2],[-2,0,1,4],[2,6,6,8],[0,1,2],[null,1,1,2],[0,1,1.5,3]])reject(()=>classify(...row))
for(const s of ['kev zeslakar','nim','zesrim zesvos','roz zesvenin','unknown'])reject(()=>parse(s))
for(const S of [[],['missing'],null])reject(()=>expressions[2](S))
console.log(JSON.stringify({draftWords:table.length,indexedDrafts:index.length,clippedPairs:spans.length**2,
 histogram,lessonExamples:examplesSeen.size,residualPatterns:residual.length,families,coverageProfiles:baseline.size,
 extendedProfiles:extended.size,withoutOne:Object.fromEntries(table.map(([w],i)=>[w,without[i].size])),
 compositionChecks:families*expressions.length,trueFamilies:Object.fromEntries(examples.map((s,i)=>[s,truth[i]])),invalidRejected},null,2))
