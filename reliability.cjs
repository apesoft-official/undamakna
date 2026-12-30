'use strict'
// Coverage under uncertain timing. The input is a nonempty family of alternatives.
const read=p=>require('node:fs').readFileSync(p,'utf8')
const rows=p=>read(p).trimEnd().split('\n').slice(1).map(s=>s.split('\t'))
const check=(ok,msg)=>{if(!ok)throw Error(msg)}
const norm=s=>s.normalize('NFC').toLowerCase().replace(/[^a-z0-9]/g,'')
const studies=['intervals','timing','order','witness','gap','handoff','reliability']
const register=rows('dictionary.tsv')
const names=new Set(register.map(r=>norm(r[0]))),defs=new Set(register.map(r=>norm(r[1])))
const lines=[]
for(const [i,key] of studies.entries()){
 for(const row of rows('proposals/'+key+'.tsv')){
  const w=row[0],gloss=row[[1,3,3,2,3,2,3][i]]
  check(/^[a-z]+$/.test(w)&&!names.has(w),'spelling '+w)
  if(key==='reliability')check(!defs.has(norm(gloss)),'definition '+w)
  names.add(w);defs.add(norm(gloss))
  lines.push('| '+w+' | '+gloss+' | ['+key+']('+key+'.md) | [TSV]('+key+'.tsv) |')
 }
}
// Restrict this archived comparison to the original seven studies.
const index=read('proposals/index.md').split('\n').filter(s=>/^\| [a-z]+ \|/.test(s)&&studies.some(k=>s.endsWith('[TSV]('+k+'.tsv) |')))
check(lines.sort().join('\n')===index.join('\n'),'draft index')
const glossary={
 "vak": [
  "full",
  "B and D together cover the entire gap, even if one is sufficient."
 ],
 "ren": [
  "relay",
  "B and D together cover the entire gap and neither covers it alone."
 ],
 "sol": [
  "single",
  "at least one of B and D covers the entire gap alone."
 ],
 "kar": [
  "B",
  "B covers the entire gap on its own, regardless of D."
 ],
 "kel": [
  "D",
  "D covers the entire gap on its own, regardless of B."
 ],
 "kum": [
  "both",
  "each of B and D covers the entire gap on its own."
 ]
}
const inventory=rows('proposals/reliability.tsv'),atoms=new Map()
for(const [ending,[key,g]] of Object.entries(glossary)){
 for(const mode of ['some','every']){
  const w='zov'+(mode==='some'?'la':'ma')+ending
  const gloss=(mode==='some'?'In at least one admissible timing, ':'In every admissible timing, ')+g
  check(inventory.some(r=>r.join('\t')===[w,mode,key,gloss].join('\t')),'entry '+w)
  for(let i=1;i<w.length;i++)check(!(names.has(w.slice(0,i))&&names.has(w.slice(i))),'split '+w)
  atoms.set(w,{key,mode})
 }
}
check(atoms.size===12&&inventory.length===12&&['nim','kev','roz'].every(w=>names.has(w)),'grammar')

// Fix a five-tick gap. Every possible nonempty clipped interval occurs here.
// Scan each tick independently to test the interpretation of the earlier labels.
const prev=JSON.parse(read('proposals/handoff-results.json')).stats
const labels=new Map(rows('proposals/handoff.tsv').map(([w,id])=>[id,w]))
const spans=[],patterns=new Map()
for(let l=0;l<5;l++)for(let r=l+1;r<=5;r++)spans.push([l,r])
for(const [a,b] of spans)for(const [c,d] of spans){
 const B=a===0&&b===5,D=c===0&&d===5
 const overlap=Math.max(a,c)<Math.min(b,d)
 const holes=(Math.min(a,c)>0?'L':'')+(Math.min(b,d)<Math.max(a,c)?'M':'')+(Math.max(b,d)<5?'R':'')
 const id=holes||(B?(D?'both':'B'):D?'D':overlap?'overlap':'meet')
 const flag=overlap?'shared':'separate',word=labels.get(id)
 check(prev[word][flag]>0,'unrecorded pattern')
 const ticks=Array.from({length:5},(_,t)=>[a<=t&&t<b,c<=t&&t<d])
 const full=ticks.every(([x,y])=>x||y),first=ticks.every(x=>x[0]),second=ticks.every(x=>x[1])
 const facts={full,relay:full&&!first&&!second,single:first||second,B:first,D:second,both:first&&second}
 const sig=word+'/'+flag
 if(patterns.has(sig))check(JSON.stringify(patterns.get(sig))===JSON.stringify(facts),'unstable pattern')
 patterns.set(sig,facts)
}
check(patterns.size===Object.values(prev).flatMap(Object.values).filter(n=>n>0).length,'coverage')
const alternatives=[...patterns.values()],limit=(1<<patterns.size)-1
const masks={}
for(const key of Object.keys(alternatives[0]))
 masks[key]=alternatives.reduce((mask,x,i)=>mask|(x[key]?1<<i:0),0)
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
const tests=inventory.map(([w,mode,key])=>[parse(w),mode,key])
const variable=parse('kev zovmasol nim roz zovmakar zovmakel')
const split=parse('kev kev zovlakar zovlakel nim zovlakum')
const relay=parse('kev zovmavak nim zovlasol')
const roles=parse('kev zovmakar zovmakel')
const profile=new Set(),singleAnswers=new Set(),columns=tests.map(()=>'')
let varyingWinner=0,disjointPossibilities=0,certainRelay=0,certainSolo=0
for(let m=1;m<=limit;m++){
 const family=alternatives.filter((_,i)=>m&(1<<i))
 const bits=tests.map(([fn,mode,key],i)=>{
  const actual=fn(m)
  check(actual===family[mode](x=>x[key]),'scope')
  columns[i]+=Number(actual)
  return Number(actual)
 })
 profile.add(bits.join(''));singleAnswers.add(bits.slice(0,2).join(''))
 const one=family.every(x=>x.B||x.D),both=family.every(x=>x.B&&x.D)
 const varies=one&&!family.every(x=>x.B)&&!family.every(x=>x.D)
 const disjoint=family.some(x=>x.B)&&family.some(x=>x.D)&&!family.some(x=>x.B&&x.D)
 const necessary=family.every(x=>x.relay)
 check(variable(m)===varies&&split(m)===disjoint&&relay(m)===necessary&&roles(m)===both,'composition')
 if(varies)varyingWinner++
 if(disjoint)disjointPossibilities++
 if(necessary)certainRelay++
 if(one)certainSolo++
}
check(new Set(columns).size===12,'equivalent predicates')
const pick=(...s)=>s.reduce((m,k)=>{const i=[...patterns.keys()].indexOf(k);check(i>=0,k);return m|(1<<i)},0)
const change=pick('zothkar/shared','zothkel/shared')
const together=pick('zothkum/shared'),joint=pick('zothnel/separate','zothmar/shared')
check(variable(change)&&split(change)&&!roles(change)&&!relay(change),'switch')
check(!variable(together)&&!split(together)&&roles(together),'redundancy')
check(relay(joint)&&!variable(joint)&&!roles(joint),'joint')
let invalidRejected=0
function reject(f){try{f()}catch{invalidRejected++;return}throw Error('accepted invalid input')}
for(const s of ['','kev zovlasol','nim','roz zovlakar unknown','zovlakar zovlakel','zothkum'])reject(()=>parse(s))
for(const m of [0,-1,1.5,limit+1,NaN])reject(()=>parse('nim zovmakar')(m))
console.log(JSON.stringify({draftWords:atoms.size,indexedDrafts:index.length,clippedPairs:spans.length**2,
 patterns:patterns.size,families:limit,atomicChecks:limit*tests.length,compositionChecks:limit*4,
 distinctPredicates:new Set(columns).size,coverageOnlyProfiles:singleAnswers.size,fullProfiles:profile.size,
 certainSolo,varyingWinner,disjointPossibilities,certainRelay,examples:3,invalidRejected}))
