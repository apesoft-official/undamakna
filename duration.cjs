'use strict'
// Compare duration inside a gap. Run with node duration.cjs from the repository root.
const read=p=>require('node:fs').readFileSync(p,'utf8')
const rows=p=>read(p).trimEnd().split('\n').slice(1).map(s=>s.split('\t'))
const check=(ok,msg)=>{if(!ok)throw Error(msg)}
const norm=s=>s.normalize('NFC').toLowerCase().replace(/[^a-z0-9]/g,'')
const studies=['intervals','timing','order','witness','gap','handoff','reliability','direction','duration']
const register=rows('dictionary.tsv')
const names=new Set(register.map(r=>norm(r[0]))),defs=new Set(register.map(r=>norm(r[1])))
const lines=[]
for(const [i,key] of studies.entries()){
 for(const row of rows('proposals/'+key+'.tsv')){
  const w=row[0],gloss=row[[1,3,3,2,3,2,3,3,3][i]]
  check(/^[a-z]+$/.test(w)&&!names.has(w),'spelling '+w)
  check(gloss&&gloss.trim()===gloss,'empty definition '+w)
  if(key==='duration')check(!defs.has(norm(gloss)),'definition '+w)
  names.add(w);defs.add(norm(gloss))
  lines.push('| '+w+' | '+gloss+' | ['+key+']('+key+'.md) | [TSV]('+key+'.tsv) |')
 }
}
const index=read('proposals/index.md').split('\n').filter(s=>/^\| [a-z]+ \|/.test(s)&&studies.some(k=>s.endsWith('[TSV]('+k+'.tsv) |')))
check(lines.sort().join('\n')===index.join('\n'),'draft index')
const inventory=rows('proposals/duration.tsv')
const direction=rows('proposals/direction.tsv')
const atoms=new Map()
const joins={k:['meet','by exact contact'],m:['overlap','with positive overlap']}
const lengths={ar:['B','B covers more of the gap than D'],el:['D','D covers more of the gap than B'],
 in:['Equal','B and D cover equal durations inside the gap']}
for(const [initial,[join,relation]] of Object.entries(joins)){
 for(const [ending,[which,meaning]] of Object.entries(lengths)){
  for(const mode of ['some','every']){
   const w='zav'+(mode==='some'?'la':'ma')+initial+ending
   const gloss=(mode==='some'?'In at least one admissible timing, ':'In every admissible timing, ')+
    'both sounds are needed to fill the gap '+relation+' and '+meaning+'.'
   const key=join+which
   check(inventory.some(r=>r.join('\t')===[w,mode,key,gloss].join('\t')),'definition '+w)
   for(let i=1;i<w.length;i++)check(!(names.has(w.slice(0,i))&&names.has(w.slice(i))),'split '+w)
   atoms.set(w,{key,mode})
  }
 }
}
check(atoms.size===12&&inventory.length===12&&direction.length===12,'inventory')
for(const [w,mode,key] of direction)atoms.set(w,{mode,key})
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
 const flags=full?[starter,starter+join,join+long]:[]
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

const old=direction.map(([w])=>parse(w)),fresh=inventory.map(([w])=>parse(w))
const vectors=[...old,...fresh].map(()=>''),prior=new Set(),combined=new Set()
const possibility=parse('roz zavlakar zavlamar')
const fixedJoin=parse('kev zivmakan nim roz zavmakar roz zavmakel zavmakin')
const split=parse('kev kev roz zivlakan zivlaken roz zavlakar zavlamar nim zavlakar')
const equal=parse('roz zavlakin zavlamin')
let varies=0,divided=0
for(let m=1;m<=limit;m++){
 const family=alternatives.filter((_,i)=>m&(1<<i))
 const answers=[...old,...fresh].map((fn,i)=>{
  const answer=fn(m),[,mode,key]=(i<12?direction:inventory)[i%12]
  check(answer===family[mode](v=>v.includes(key)),'quantifier')
  vectors[i]+=Number(answer)
  return Number(answer)
 }).join('')
 prior.add(answers.slice(0,12));combined.add(answers)
 const has=k=>family.some(x=>x.includes(k))
 const longer=has('meetB')||has('overlapB')
 const changed=family.every(x=>x.includes('Bmeet'))&&new Set(family.map(x=>x[2])).size>1
 const separate=(has('Bmeet')||has('Dmeet'))&&longer&&!has('meetB')
 check(possibility(m)===longer&&fixedJoin(m)===changed&&split(m)===separate&&
  equal(m)===(has('meetEqual')||has('overlapEqual')),'composition')
 if(changed)varies++
 if(separate)divided++
}
check(new Set(vectors).size===24,'duplicate truth column')
const choose=(...samples)=>samples.reduce((m,s)=>{
 const i=[...patterns.keys()].indexOf(measure(...s))
 check(i>=0,'example outside grid')
 return m|(1<<i)
},0)
const early=[0,2,2,6],late=[0,4,4,6],cross=[0,5,3,6]
const grammar=read('GRAMMAR.md'),lesson=read('proposals/duration.md')
for(const [w] of inventory)check(lesson.includes('`'+w+'`'),'missing lesson entry '+w)
for(const [doc,ids] of [[grammar,['kev zivmakan nim roz zavmakar roz zavmakel zavmakin','nim zavmakar']],
 [lesson,['kev kev roz zivlakan zivlaken roz zavlakar zavlamar nim zavlakar','roz zivlakan zivlaken','roz zavlakar zavlamar']]]){
 for(const line of ids){
  check(doc.includes('`'+line+'`'),'missing example '+line)
  check(parse(line)(doc===grammar?choose(early,late):choose(early,cross)),'example '+line)
 }
}
check(old.every(fn=>fn(choose(early))===fn(choose(late)))&&
 parse('zavmakar')(choose(late))&&!parse('zavmakar')(choose(early)),'new distinction')
check(fixedJoin(choose(early,late))&&!fixedJoin(choose(late)),'moving boundary')
check(split(choose(early,cross))&&!split(choose(late,cross)),'two witnesses')
check(equal(choose([-5,4,2,6]))&&!equal(choose(cross)),'clipped tie')
check(!parse('zavmakar')(choose(late,[0,6,3,5])),'outside handoff')
let invalidRejected=0
function reject(f){try{f()}catch{invalidRejected++;return}throw Error('accepted invalid input')}
for(const s of ['','kev zavlakar','nim','roz zavlakin unknown','zavlakar zavlakel','sen'])reject(()=>parse(s))
for(const m of [0,-1,1.5,limit+1,NaN])reject(()=>parse('nim zavlakar')(m))
for(const args of [[-2,0,1,3],[0,3,4,4],[1,2,NaN,6],[0,1.5,2,5]])reject(()=>measure(...args))
console.log(JSON.stringify({draftWords:inventory.length,indexedDrafts:index.length,clippedPairs:spans.length**2,
 requiredPairs:spans.length**2-counts['-'],counts,patterns:patterns.size,families:limit,
 atomicChecks:limit*24,compositionChecks:limit*4,distinctPredicates:new Set(vectors).size,
 priorProfiles:prior.size,combinedProfiles:combined.size,varies,divided,examples:5,documentedClauses:5,invalidRejected}))
