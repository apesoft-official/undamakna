'use strict'
// Compare starting order and duration together. Run with node starter.cjs from the repository root.
const read=p=>require('node:fs').readFileSync(p,'utf8')
const rows=p=>read(p).trimEnd().split('\n').slice(1).map(s=>s.split('\t'))
const check=(ok,msg)=>{if(!ok)throw Error(msg)}
const norm=s=>s.normalize('NFC').toLowerCase().replace(/[^a-z0-9]/g,'')
const studies=['intervals','timing','order','witness','gap','handoff','reliability','direction','duration','starter']
const register=rows('dictionary.tsv')
const names=new Set(register.map(r=>norm(r[0]))),defs=new Set(register.map(r=>norm(r[1])))
const lines=[]
for(const [i,key] of studies.entries()){
 for(const row of rows('proposals/'+key+'.tsv')){
  const w=row[0],gloss=row[[1,3,3,2,3,2,3,3,3,3][i]]
  check(/^[a-z]+$/.test(w)&&!names.has(w),'spelling '+w)
  check(gloss&&gloss.trim()===gloss,'empty definition '+w)
  if(key==='starter')check(!defs.has(norm(gloss)),'definition '+w)
  names.add(w);defs.add(norm(gloss))
  lines.push('| '+w+' | '+gloss+' | ['+key+']('+key+'.md) | [TSV]('+key+'.tsv) |')
 }
}
const index=read('proposals/index.md').split('\n').filter(s=>/^\| [a-z]+ \|/.test(s)&&studies.some(k=>s.endsWith('[TSV]('+k+'.tsv) |')))
check(lines.sort().join('\n')===index.join('\n'),'draft index')
const inventory=rows('proposals/starter.tsv')
const duration=rows('proposals/duration.tsv')
const direction=rows('proposals/direction.tsv')
const atoms=new Map()
const lengths={ar:['B','B covers more time than D'],el:['D','D covers more time than B'],
 in:['Equal','both cover equal durations']}
for(const [initial,starter] of [['k','B'],['m','D']]){
 for(const [ending,[which,meaning]] of Object.entries(lengths)){
  for(const mode of ['some','every']){
   const w='zun'+(mode==='some'?'la':'ma')+initial+ending
   const gloss=(mode==='some'?'In at least one admissible timing, ':'In every admissible timing, ')+
    starter+' starts a necessary handoff and '+meaning+' inside the gap.'
   const key=starter+which
   check(inventory.some(r=>r.join('\t')===[w,mode,key,gloss].join('\t')),'definition '+w)
   for(let i=1;i<w.length;i++)check(!(names.has(w.slice(0,i))&&names.has(w.slice(i))),'split '+w)
   atoms.set(w,{key,mode})
  }
 }
}
check(atoms.size===12&&inventory.length===12&&direction.length===12&&duration.length===12,'inventory')
for(const [w,mode,key] of [...direction,...duration])atoms.set(w,{mode,key})
for(const w of ['nim','kev','roz','sen'])check(register.some(r=>r[0]===w),'register '+w)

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
 const flags=full?[starter,starter+join,join+long,starter+long]:[]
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

const entries=[...direction,...duration,...inventory]
const functions=entries.map(([w])=>parse(w))
const signatures=m=>functions.map(fn=>Number(fn(m))).join('')
const vectors=entries.map(()=>''),prior=new Set(),combined=new Set()
const firstLong='roz zunlakar zunlamel'
const firstShort='roz zunlakel zunlamar'
const tie='roz zunlakin zunlamin'
const split='kev kev zivlakar roz zavlakar zavlamar nim zunlakar'
const tests=[firstLong,firstShort,tie,split].map(parse)
let divided=0,uniform=0
for(let m=1;m<=limit;m++){
 const family=alternatives.filter((_,i)=>m&(1<<i))
 const answers=signatures(m)
 entries.forEach(([,mode,key],i)=>{
  check(Number(answers[i])===Number(family[mode](flags=>flags.includes(key))),'quantifier')
  vectors[i]+=answers[i]
 })
 prior.add(answers.slice(0,24));combined.add(answers)
 // Check the compound questions from the original three labels.
 const unpacked=[...patterns.keys()].filter((_,i)=>m&(1<<i)).map(k=>k.split('/'))
 const longer=([a,,l])=>a===l,shorter=([a,,l])=>l&&l!=='Equal'&&a!==l
 const separate=unpacked.some(([a])=>a==='B')&&unpacked.some(([,,l])=>l==='B')&&
   !unpacked.some(([a,,l])=>a==='B'&&l==='B')
 const oracle=[unpacked.some(longer),unpacked.some(shorter),unpacked.some(([,,l])=>l==='Equal'),separate]
 check(tests.every((fn,i)=>fn(m)===oracle[i]),'composition')
 if(separate)divided++
 if(unpacked.every(longer))uniform++
}
check(new Set(vectors).size===36,'duplicate predicate')
const previous=JSON.parse(read('proposals/duration-results.json'))
check(previous.combinedProfiles===prior.size&&previous.families===limit&&
 JSON.stringify(counts)===JSON.stringify(previous.counts),'earlier grid')
const choose=(...samples)=>samples.reduce((m,s)=>{
 const i=[...patterns.keys()].indexOf(measure(...s))
 check(i>=0,'example outside grid')
 return m|(1<<i)
},0)
// The first four examples meet. Their mirrors swap the identities of the two sounds.
const BL=[0,4,4,6],BS=[0,2,2,6],DL=[4,6,0,4],DS=[2,6,0,2]
const startsLong=choose(BL,DL),startsShort=choose(BS,DS)
const a=signatures(startsLong),b=signatures(startsShort)
check(a.slice(0,24)===b.slice(0,24)&&a!==b,'pair distinguished')
check(tests[0](startsLong)&&!tests[0](startsShort)&&tests[1](startsShort)&&!tests[1](startsLong),'order')
check(tests[3](startsShort)&&!tests[3](startsLong),'different witnesses')
check(tests[2](choose([-3,4,2,6]))&&!tests[2](startsShort),'clipping')
check(!parse('zunmakar')(choose(BL,[0,6,2,4])),'one sufficient')
const left=choose(BL,DL,[0,3,1,6],[1,6,0,3])
const right=choose(BS,DS,[0,5,3,6],[3,6,0,5])
check((left&right)===0&&signatures(left)===signatures(right),'remaining ambiguity')
const lesson=read('proposals/starter.md'),grammar=read('GRAMMAR.md')
for(const [w] of inventory)check(lesson.includes('`'+w+'`'),'missing entry '+w)
for(const line of [firstLong,firstShort,tie,split])check(lesson.includes('`'+line+'`'),'missing clause '+line)
check(grammar.includes('`'+split+'`')&&parse('zunmakin')(choose([-3,4,2,6])),'grammar examples')
let invalidRejected=0
function reject(f){try{f()}catch{invalidRejected++;return}throw Error('accepted invalid input')}
for(const s of ['','kev zunlakar','nim','roz zunlakin unknown','zunlakar zunlakel','sen'])reject(()=>parse(s))
for(const m of [0,-1,1.5,limit+1,NaN])reject(()=>parse('nim zunlakar')(m))
for(const args of [[-2,0,1,3],[0,3,4,4],[1,2,NaN,6],[0,1.5,2,5]])reject(()=>measure(...args))
console.log(JSON.stringify({draftWords:inventory.length,indexedDrafts:index.length,clippedPairs:spans.length**2,
 requiredPairs:spans.length**2-counts['-'],patterns:patterns.size,families:limit,
 atomicChecks:limit*entries.length,compositionChecks:limit*tests.length,distinctPredicates:new Set(vectors).size,
 priorProfiles:prior.size,combinedProfiles:combined.size,divided,uniform,examples:6,invalidRejected}))
