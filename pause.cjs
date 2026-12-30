'use strict'
// From the repository root run node pause.cjs
const read=p=>require('node:fs').readFileSync(p,'utf8')
const check=(ok,label)=>{if(!ok)throw Error(label)}
const rows=p=>read(p).trimEnd().split('\n').slice(1).map(line=>line.split('\t'))
const studies=['intervals','timing','order','witness','gap','handoff','reliability','direction','duration','starter','joint','silence','pause']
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
  if(study==='pause')check(!glosses.has(norm(g)),'duplicate definition '+w)
  names.add(w);glosses.add(norm(g))
  index.push('| '+w+' | '+g+' | ['+study+']('+study+'.md) | [TSV]('+study+'.tsv) |')
 }
}
const listed=read('proposals/index.md').split('\n').filter(s=>/^\| [a-z]+ \|/.test(s)&&studies.some(k=>s.endsWith('[TSV]('+k+'.tsv) |')))
check(index.sort().join('\n')===listed.join('\n'),'historical index')

// Keep the roles of B and D fixed. Compare only the silence between them.
const places={M:'only between the sounds',LM:'before and between the sounds only',
 MR:'between and after the sounds only',LMR:'before, between and after the sounds'}
const comparisons={short:'shorter than',equal:'equal to',long:'longer than'}
const lex=new Map(),inverse=new Map()
for(const [word,k,c,g] of rows('proposals/pause.tsv')){
 check(Object.hasOwn(places,k)&&Object.hasOwn(comparisons,c),word)
 const expected='In at least one admissible timing, silence occurs '+places[k]+
  ' and the middle pause is '+comparisons[c]+' the combined duration of both sounds inside the gap.'
 check(g===expected,'definition '+word)
 for(let i=1;i<word.length;i++)check(!(names.has(word.slice(0,i))&&names.has(word.slice(i))),'split '+word)
 for(const other of names)if(other.length===word.length&&other!==word)
  check([...word].filter((x,i)=>x!==other[i]).length>=2,'one substitution '+word+' '+other)
 const key=k+'/'+c
 check(!inverse.has(key),key)
 lex.set(word,key)
 inverse.set(key,word)
}
check(lex.size===12,'inventory')
const old=new Map(rows('proposals/silence.tsv').filter(r=>r[2]==='apart').map(([w,k])=>[w,k]))
check(old.size===4&&old.get('zesrim')==='M','earlier proposals')
for(const [w,meaning] of [['nim','not.'],['kev','and.'],['roz','inclusive or.']])
 check(register.some(r=>r[0]===w&&r[1]===meaning&&r[2]==='002'),w)

function measure(n,a,b,c,d){
 check(arguments.length===5&&[n,a,b,c,d].every(Number.isSafeInteger)&&n>0,'endpoints')
 a=Math.max(0,a);b=Math.min(n,b);c=Math.max(0,c);d=Math.min(n,d)
 check(a<b&&c<d,'missing sound')
 const rest=Math.max(a,c)-Math.min(b,d)
 if(rest<=0)return null
 const kind=(Math.min(a,c)>0?'L':'')+'M'+(Math.max(b,d)<n?'R':'')
 const sound=(b-a)+(d-c)
 return kind+'/'+(rest<sound?'short':rest===sound?'equal':'long')
}
// Independent reference from occupancy, with no duration subtraction.
function scan(n,a,b,c,d){
 let pattern=''
 for(let i=0;i<n;i++)pattern+=((a<=i&&i<b)||(c<=i&&i<d))?'x':'_'
 const match=/^(_*)(x+)(_+)(x+)(_*)$/.exec(pattern)
 if(!match)return null
 const [,left,B,middle,D,right]=match
 const rel=Math.sign(middle.length-(B+D).length)
 return (left?'L':'')+'M'+(right?'R':'')+'/'+['short','equal','long'][rel+1]
}
const grid=[],counts=Object.fromEntries([...lex.keys()].map(w=>[w,0]))
let orderedPairs=0,separated=0,moves=0,changed=0,reversed=0
for(let n=6;n<=10;n++){
 const spans=[],seen=new Set()
 for(let i=0;i<n;i++)for(let j=i+1;j<=n;j++)spans.push([i,j])
 let eligible=0
 for(const [a,b] of spans)for(const [c,d] of spans){
  const k=measure(n,a,b,c,d)
  orderedPairs++
  check(k===scan(n,a,b,c,d)&&k===measure(n,c,d,a,b),'measurement')
  if(!k)continue
  check(inverse.has(k),'uncovered')
  seen.add(k);counts[inverse.get(k)]++;eligible++;separated++
  // Extend the earlier sound one tick. Keep only pairs with a positive pause left.
  const next=a<c?measure(n,a,b+1,c,d):measure(n,a,b,c,d+1)
  if(!next)continue
  moves++
  const margin=(Math.max(a,c)-Math.min(b,d))-((b-a)+(d-c))
  check((k.endsWith('/long')&&next.endsWith('/short'))===(margin===1),'reversal condition')
  if(k!==next)changed++
  if(k.endsWith('/long')&&next.endsWith('/short'))reversed++
 }
 const absent=[...lex].filter(([,k])=>!seen.has(k)).map(([w])=>w)
 grid.push({ticks:n,pairs:spans.length**2,eligible,distinct:seen.size,absent})
}
check(grid.find(row=>row.ticks===8).distinct===12,'common observation window')
check(Object.values(counts).every(x=>x>0),'reachability')
check(measure(8,-2,2,6,10)==='M/equal','clipping')
check(measure(7,0,1,5,7)==='M/long'&&measure(7,0,2,5,7)==='M/short','boundary reversal')

// Each proposed atom quantifies over the alternatives independently.
function parse(s){
 const tokens=s.trim().split(/\s+/)
 function readClause(){
  const w=tokens.shift()
  if(w==='nim'){const a=readClause();return S=>!a(S)}
  if(w==='kev'||w==='roz'){
   const a=readClause(),b=readClause()
   return w==='kev'?S=>a(S)&&b(S):S=>a(S)||b(S)
  }
  if(old.has(w))return S=>S.some(k=>k?.startsWith(old.get(w)+'/'))
  check(lex.has(w),'unknown predicate')
  return S=>S.includes(lex.get(w))
 }
 const clause=readClause()
 check(!tokens.length,'trailing input')
 return S=>{
  check(Array.isArray(S)&&S.length&&S.every(k=>k===null||inverse.has(k)),'invalid alternatives')
  return clause(S)
 }
}
const grammar=read('GRAMMAR.md')
const expressions=[
 ['kev zefrimul zefrimar',S=>S.includes('M/short')&&S.includes('M/long')],
 ['kev zesrim nim zefrimar',S=>S.some(k=>k.startsWith('M/'))&&!S.includes('M/long')],
 ['roz zefverin zefrasin',S=>S.includes('LM/equal')||S.includes('MR/equal')],
 ['nim roz zefvosul zefvosar',S=>!S.includes('LMR/short')&&!S.includes('LMR/long')]
]
const lesson=read('proposals/pause.md'),seenExamples=new Set()
for(const [,word,n,a,b,c,d] of lesson.matchAll(/^\| `([a-z]+)` \| (\d+) \| \[(\d+),(\d+)\) \| \[(\d+),(\d+)\) \|/gm)){
 check(!seenExamples.has(word)&&parse(word)([measure(+n,+a,+b,+c,+d)]),'example '+word)
 seenExamples.add(word)
}
check(seenExamples.size===12&&[...lex.keys()].every(w=>seenExamples.has(w)),'example coverage')
const claims=expressions.map(([s])=>{
 check(grammar.includes('`'+s+'`'),'grammar '+s)
 return parse(s)
})
const types=[...lex.values()],prior=new Set(),profiles=new Set(),truth=claims.map(()=>0)
const previous=[...old.keys()].map(parse),tests=[...lex.keys()].map(parse)
const removed=tests.map(()=>new Set())
for(let mask=1;mask<2**types.length;mask++){
 const S=types.filter((_,i)=>mask&(1<<i))
 const before=previous.map(fn=>Number(fn(S))).join('')
 const answers=tests.map(fn=>Number(fn(S)))
 prior.add(before)
 profiles.add(answers.join(''))
 removed.forEach((set,i)=>set.add(before+answers.slice(0,i).join('')+answers.slice(i+1).join('')))
 claims.forEach((fn,i)=>{
  check(fn(S)===expressions[i][1](S),'scope')
  truth[i]+=Number(fn(S))
 })
}
check(removed.every(s=>s.size<profiles.size),'redundant question')
check(profiles.size===4095&&prior.size===15,'subset coverage')
check(tests.every(fn=>!fn([null]))&&claims[3]([null]),'absence of an internal pause')
let rejected=0
function reject(fn){
 try{fn()}catch(e){rejected++;return}
 throw Error('invalid input accepted')
}
for(const args of [[6,0,0,2,4],[6,-2,0,2,4],[6,1,2,6,8],[6,1,2,4],[6,1,2,4,null],[6,2,1,4,6]])reject(()=>measure(...args))
for(const s of ['nim','kev zesrim','roz zefrimin','zefverin zefrasin','unknown'])reject(()=>parse(s))
for(const s of [[],[undefined],['M'],null])reject(()=>claims[3](s))
console.log(JSON.stringify({draftWords:lex.size,indexedDrafts:index.length,orderedPairs,separated,grid,counts,
 moves,changed,reversed,earlierProfiles:prior.size,profiles:profiles.size,withoutOne:removed.map(s=>s.size),
 compositionChecks:profiles.size*claims.length,trueCases:Object.fromEntries(expressions.map(([s],i)=>[s,truth[i]])),
 lessonExamples:seenExamples.size,invalidRejected:rejected},null,2))
