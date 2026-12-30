'use strict'
// Keep starter, join and duration in one timing. Run with node joint.cjs from the repository root.
const read=p=>require('node:fs').readFileSync(p,'utf8')
const rows=p=>read(p).trimEnd().split('\n').slice(1).map(s=>s.split('\t'))
const check=(ok,msg)=>{if(!ok)throw Error(msg)}
const norm=s=>s.normalize('NFC').toLowerCase().replace(/[^a-z0-9]/g,'')
const studies=['intervals','timing','order','witness','gap','handoff','reliability','direction','duration','starter','joint']
const register=rows('dictionary.tsv')
const names=new Set(register.map(r=>norm(r[0]))),defs=new Set(register.map(r=>norm(r[1])))
const lines=[]
for(const key of studies){
 const path='proposals/'+key+'.tsv'
 const column=read(path).split('\n')[0].split('\t').indexOf('definition')
 check(column>0,'header '+key)
 for(const row of rows(path)){
  const w=row[0],gloss=row[column]
  check(/^[a-z]+$/.test(w)&&!names.has(w),'spelling '+w)
  check(gloss&&gloss.trim()===gloss,'empty definition '+w)
  if(key==='joint')check(!defs.has(norm(gloss)),'definition '+w)
  names.add(w);defs.add(norm(gloss))
  lines.push('| '+w+' | '+gloss+' | ['+key+']('+key+'.md) | [TSV]('+key+'.tsv) |')
 }
}
// Compare only the eleven studies archived here. check-publication.cjs checks the current index.
const index=read('proposals/index.md').split('\n').filter(s=>/^\| [a-z]+ \|/.test(s)&&studies.some(k=>s.endsWith('[TSV]('+k+'.tsv) |')))
check(lines.sort().join('\n')===index.join('\n'),'draft index')
const inventory=rows('proposals/joint.tsv')
const old=['direction','duration','starter'].flatMap(k=>rows('proposals/'+k+'.tsv'))
const atoms=new Map()
for(const [w,mode,key] of old)atoms.set(w,{mode,key})
const relay=rows('proposals/reliability.tsv').find(([w])=>w==='zovmaren')
check(relay&&relay[1]==='every'&&relay[2]==='relay','earlier coverage question')
atoms.set(relay[0],{key:'relay',mode:'every'})
const format={meet:'at exact contact',overlap:'with positive overlap'}
const comparison={B:'B lasts longer',D:'D lasts longer',Equal:'the durations are equal'}
const triples=new Set()
for(const [w,who,how,long,gloss] of inventory){
 const key=[who,how,long].join('/')
 check(['B','D'].includes(who)&&Object.hasOwn(format,how)&&Object.hasOwn(comparison,long)&&!triples.has(key),key)
 triples.add(key)
 check(gloss==='In at least one admissible timing, '+who+' starts a necessary handoff '+format[how]+
  ' and '+comparison[long]+' inside the gap.','definition '+w)
 for(let i=1;i<w.length;i++)check(!(names.has(w.slice(0,i))&&names.has(w.slice(i))),'split '+w)
 atoms.set(w,{mode:'some',key})
}
check(triples.size===12&&atoms.size===49,'inventory')
for(const w of ['nim','kev','roz'])check(register.some(r=>r[0]===w),'operator '+w)

// The gap is [0,6). Trim first. Reject a missing or empty observation.
function measure(a,b,c,d){
 check([a,b,c,d].every(Number.isInteger),'integer endpoints')
 a=Math.max(0,a);b=Math.min(6,b);c=Math.max(0,c);d=Math.min(6,d)
 check(a<b&&c<d,'empty sound')
 const B=a===0&&b<6&&c>0&&c<=b&&d===6
 const D=c===0&&d<6&&a>0&&a<=d&&b===6
 if(!B&&!D)return '-'
 const join=Math.min(b,d)===Math.max(a,c)?'meet':'overlap'
 const diff=(b-a)-(d-c)
 return [B?'B':'D',join,diff>0?'B':diff<0?'D':'Equal'].join('/')
}
const spans=[],patterns=new Map(),counts={}
for(let i=0;i<6;i++)for(let j=i+1;j<=6;j++)spans.push([i,j])
for(const [a,b] of spans)for(const [c,d] of spans){
 const id=measure(a,b,c,d)
 const ticks=Array.from({length:6},(_,t)=>Number(a<=t&&t<b)+2*Number(c<=t&&t<d))
 const full=!ticks.includes(0)&&ticks.includes(1)&&ticks.includes(2)
 const shared=ticks.includes(3)
 const diff=ticks.filter(x=>x===1).length-ticks.filter(x=>x===2).length
 const starter=ticks[0]===1?'B':'D',join=shared?'overlap':'meet',long=diff>0?'B':diff<0?'D':'Equal'
 check(id===(full?[starter,join,long].join('/'):'-'),'occupancy')
 const flags=full?[starter,starter+join,join+long,starter+long,id,'relay']:[]
 patterns.set(id,flags)
 counts[id]=(counts[id]||0)+1
}
check(patterns.size===13,'coverage')
const alternatives=[...patterns.values()],limit=(1<<patterns.size)-1
const masks={}
for(const {key} of atoms.values()){
 masks[key]=alternatives.reduce((m,v,i)=>v.includes(key)?m|(1<<i):m,0)
 check(masks[key]>0,'unobserved '+key)
}
function parse(line){
 const tokens=line.trim().split(/\s+/)
 function clause(depth){
  check(depth<=8,'test depth')
  const op=tokens.shift()
  if(op==='nim'){const f=clause(depth+1);return m=>!f(m)}
  if(op==='kev'||op==='roz'){
   const f=clause(depth+1),g=clause(depth+1)
   return op==='kev'?m=>f(m)&&g(m):m=>f(m)||g(m)
  }
  check(atoms.has(op),'unknown or missing atom')
  const {key,mode}=atoms.get(op),target=masks[key]
  return mode==='some'?m=>(m&target)!==0:m=>(m&target)===m
 }
 const f=clause(0)
 check(!tokens.length,'extra input')
 return m=>{check(Number.isInteger(m)&&m>0&&m<=limit,'invalid family');return f(m)}
}

const prior=old.map(([w])=>parse(w)),fresh=inventory.map(([w])=>parse(w))
const every=parse('zovmaren')
const profile=(functions,m)=>functions.map(f=>Number(f(m))).join('')
const previous=new Set(),expanded=new Set(),joint=new Set(),complete=new Set()
const reduced=fresh.map(()=>new Set())
const ids=[...patterns.keys()]
const phrases=['roz zemkanar zemmanel','kev zemkanar nim zemkavel','kev zemkanar nim zovmaren']
const clauses=phrases.map(parse)
for(let m=1;m<=limit;m++){
 const selected=ids.filter((_,i)=>m&(1<<i))
 const before=profile(prior,m),now=profile(fresh,m),all=Number(every(m))
 check(all===Number(!selected.includes('-')),'universal coverage')
 let recovered=all?0:1<<ids.indexOf('-')
 for(const [i,[,starter,join,long]] of inventory.entries()){
  const key=[starter,join,long].join('/')
  check(Number(now[i])===Number(selected.includes(key)),'possibility '+key)
  if(now[i]==='1')recovered|=1<<ids.indexOf(key)
  reduced[i].add(before+now.slice(0,i)+now.slice(i+1)+all)
 }
 check(recovered===m,'reconstruction')
 previous.add(before);joint.add(now);expanded.add(before+now);complete.add(now+all)
 const hit=selected.includes('B/meet/B')
 const target=[hit||selected.includes('D/meet/D'),hit&&!selected.includes('B/overlap/D'),hit&&!all]
 clauses.forEach((fn,i)=>check(fn(m)===target[i],'composition '+i))
}
const saved=JSON.parse(read('proposals/starter-results.json'))
check(previous.size===saved.combinedProfiles&&saved.families===limit,'earlier answer sets')
// The older universal questions can detect a missing non-handoff category
// for either fixed starter (63 nonempty subsets each) or for a fixed join
// and duration with both starters (six additional subsets).
check(expanded.size===joint.size+2*(2**6-1)+6,'universal distinctions')
check(joint.size===4096&&complete.size===limit&&reduced.every(x=>x.size===7423),'coverage')
const choose=(...samples)=>samples.reduce((m,s)=>{
 const i=[...patterns.keys()].indexOf(measure(...s))
 check(i>=0,'example outside grid')
 return m|(1<<i)
},0)
// The first four examples meet. Their mirrors swap the identities of the two sounds.
const BL=[0,4,4,6],BS=[0,2,2,6],DL=[4,6,0,4],DS=[2,6,0,2]

const left=choose(BL,DL,[0,3,1,6],[1,6,0,3])
const right=choose(BS,DS,[0,5,3,6],[3,6,0,5])
check(!(left&right)&&profile(prior,left)===profile(prior,right),'old ambiguity')
check(parse('zemkanar')(left)&&!parse('zemkanar')(right),'joint question')
const mixed=choose(BL,[0,6,2,4])
check(profile(fresh,mixed)===profile(fresh,choose(BL))&&!every(mixed)&&every(choose(BL)),'outside handoff')
check(choose([0,4,4,6])===choose([0,5,5,6]),'exact timing still unrecoverable')
check(parse('zemkavin')(choose([-3,4,2,6])),'clip before comparison')
const lesson=read('proposals/joint.md'),grammar=read('GRAMMAR.md')
for(const [w,starter,join,long] of inventory){
 const line=lesson.split('\n').find(s=>s.startsWith('| '+starter+' | '+(join==='meet'?'Contact':'Overlap')+' |'))
 check(line&&line.split('|').map(x=>x.trim())[{B:3,D:4,Equal:5}[long]]==='`'+w+'`','table '+w)
}
for(const phrase of phrases)check(lesson.includes('`'+phrase+'`'),'example '+phrase)
check(grammar.includes('`'+phrases[2]+'`')&&clauses[2](mixed)&&!clauses[2](choose(BL)),'grammar')
check(clauses[0](left)&&!clauses[0](right)&&clauses[1](choose(BL))&&!clauses[1](left),'worked clauses')
let invalidRejected=0
function reject(f){try{f()}catch{invalidRejected++;return}throw Error('accepted invalid input')}
for(const s of ['','kev zemkanar','nim','roz zunlakin unknown','zemkanar zunlakel','sen'])reject(()=>parse(s))
for(const m of [0,-1,1.5,limit+1,NaN])reject(()=>parse('nim zemkanar')(m))
for(const args of [[-2,0,1,3],[0,3,4,4],[1,2,NaN,6],[0,1.5,2,5]])reject(()=>measure(...args))
console.log(JSON.stringify({draftWords:inventory.length,indexedDrafts:index.length,clippedPairs:spans.length**2,
 requiredPairs:spans.length**2-counts['-'],patterns:patterns.size,families:limit,
 atomicChecks:limit*13,compositionChecks:limit*clauses.length,priorProfiles:previous.size,
 priorPlusJoint:expanded.size,jointOnly:joint.size,jointWithCoverage:complete.size,
 withoutOneJoint:reduced.map(x=>x.size),examples:7,invalidRejected}))
