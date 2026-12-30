'use strict'
// Direction of a necessary handoff under uncertain timing. The input is a nonempty family of alternatives.
const read=p=>require('node:fs').readFileSync(p,'utf8')
const rows=p=>read(p).trimEnd().split('\n').slice(1).map(s=>s.split('\t'))
const check=(ok,msg)=>{if(!ok)throw Error(msg)}
const norm=s=>s.normalize('NFC').toLowerCase().replace(/[^a-z0-9]/g,'')
const studies=['intervals','timing','order','witness','gap','handoff','reliability','direction']
const register=rows('dictionary.tsv')
const names=new Set(register.map(r=>norm(r[0]))),defs=new Set(register.map(r=>norm(r[1])))
const lines=[]
for(const [i,key] of studies.entries()){
 for(const row of rows('proposals/'+key+'.tsv')){
  const w=row[0],gloss=row[[1,3,3,2,3,2,3,3][i]]
  check(/^[a-z]+$/.test(w)&&!names.has(w),'spelling '+w)
  if(key==='direction')check(!defs.has(norm(gloss)),'definition '+w)
  names.add(w);defs.add(norm(gloss))
  lines.push('| '+w+' | '+gloss+' | ['+key+']('+key+'.md) | [TSV]('+key+'.tsv) |')
 }
}
const index=read('proposals/index.md').split('\n').filter(s=>/^\| [a-z]+ \|/.test(s)&&studies.some(k=>s.endsWith('[TSV]('+k+'.tsv) |')))
check(lines.sort().join('\n')===index.join('\n'),'draft index')
const glossary={
 "kar": [
  "B",
  "B starts a necessary handoff to D."
 ],
 "kel": [
  "D",
  "D starts a necessary handoff to B."
 ],
 "kan": [
  "Bmeet",
  "B hands off to D by exact contact, with both sounds needed."
 ],
 "ken": [
  "Dmeet",
  "D hands off to B by exact contact, with both sounds needed."
 ],
 "kam": [
  "Boverlap",
  "B hands off to D with positive overlap, with both sounds needed."
 ],
 "kem": [
  "Doverlap",
  "D hands off to B with positive overlap, with both sounds needed."
 ]
}
const inventory=rows('proposals/direction.tsv'),atoms=new Map()
for(const [ending,[key,g]] of Object.entries(glossary)){
 for(const mode of ['some','every']){
  const w='ziv'+(mode==='some'?'la':'ma')+ending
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
const old=rows('proposals/reliability.tsv')
for(const [word,mode,key] of old)atoms.set(word,{key:'prior'+key,mode})
const spans=[],patterns=new Map(),earlier=new Set()
let directedPairs=0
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
 const relay=full&&!first&&!second
 const Bfirst=relay&&ticks[0][0],Dfirst=relay&&ticks[0][1],shared=ticks.some(([x,y])=>x&&y)
 const facts={priorfull:full,priorrelay:relay,priorsingle:first||second,priorB:first,priorD:second,priorboth:first&&second,
  B:Bfirst,D:Dfirst,Bmeet:Bfirst&&!shared,Dmeet:Dfirst&&!shared,Boverlap:Bfirst&&shared,Doverlap:Dfirst&&shared}
 // Compare independent onset and end conditions with the occupancy test.
 const left=a===0&&c>0&&b<5&&d===5&&c<=b
 const right=c===0&&a>0&&d<5&&b===5&&a<=d
 check(left===Bfirst&&right===Dfirst&&shared===overlap,'direction')
 if(left||right)directedPairs++
 earlier.add(word+'/'+flag)
 const sig=word+'/'+flag+'/'+(left?'B':right?'D':'-')
 if(patterns.has(sig))check(JSON.stringify(patterns.get(sig))===JSON.stringify(facts),'unstable pattern')
 patterns.set(sig,facts)
}
check(patterns.size===17&&earlier.size===Object.values(prev).flatMap(Object.values).filter(n=>n>0).length,'coverage')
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
const predicates=inventory.map(([w])=>parse(w)),oldPredicates=old.map(([w])=>parse(w))
const any=parse('roz zivlakar zivlakel')
const either=parse('kev zovmaren nim roz zivmakar zivmakel')
const change=parse('kev zivmakar nim roz zivmakan zivmakam')
const mismatch=parse('kev kev zivlakar roz zivlakan zivlaken nim zivlakan')
const columns=inventory.map(()=>''),prior=new Set(),joint=new Set()
let certain=0,reversible=0,firstFixedContactVaries=0,split=0
for(let m=1;m<=limit;m++){
 const family=alternatives.filter((_,i)=>m&(1<<i))
 const before=oldPredicates.map(fn=>Number(fn(m))).join('')
 const after=predicates.map((fn,i)=>{
  const [,mode,key]=inventory[i],answer=fn(m)
  check(answer===family[mode](x=>x[key]),'quantifier')
  columns[i]+=Number(answer)
  return Number(answer)
 }).join('')
 prior.add(before);joint.add(before+'/'+after)
 const all=family.every(x=>x.priorrelay)
 const bothOrders=all&&family.some(x=>x.B)&&family.some(x=>x.D)
 const varyingJoin=family.every(x=>x.B)&&family.some(x=>x.Bmeet)&&family.some(x=>x.Boverlap)
 const different=family.some(x=>x.B)&&family.some(x=>x.Bmeet||x.Dmeet)&&!family.some(x=>x.Bmeet)
 check(any(m)===family.some(x=>x.priorrelay)&&either(m)===bothOrders&&change(m)===varyingJoin&&mismatch(m)===different,'composition')
 if(all)certain++
 if(bothOrders)reversible++
 if(varyingJoin)firstFixedContactVaries++
 if(different)split++
}
check(new Set(columns).size===12&&prior.size===JSON.parse(read('proposals/reliability-results.json')).fullProfiles,'comparison')
const pick=(...s)=>s.reduce((m,k)=>{const i=[...patterns.keys()].indexOf(k);check(i>=0,k);return m|(1<<i)},0)
const b='zothnel/separate/B',d='zothnel/separate/D',over='zothmar/shared/B'
check(either(pick(b,d))&&!change(pick(b,d)),'both orders')
check(change(pick(b,over))&&!either(pick(b,over)),'fixed order')
check(mismatch(pick(over,d))&&!mismatch(pick(over,b)),'separate witnesses')
let invalidRejected=0
function reject(f){try{f()}catch{invalidRejected++;return}throw Error('accepted invalid input')}
for(const s of ['','kev zivlakar','nim','roz zivlaken unknown','zivlakar zivlakel','zothkum'])reject(()=>parse(s))
for(const m of [0,-1,1.5,limit+1,NaN])reject(()=>parse('nim zivmakar')(m))
console.log(JSON.stringify({draftWords:inventory.length,indexedDrafts:index.length,clippedPairs:spans.length**2,directedPairs,
 priorPatterns:earlier.size,patterns:patterns.size,families:limit,atomicChecks:limit*inventory.length,compositionChecks:limit*4,
 distinctPredicates:new Set(columns).size,priorProfiles:prior.size,combinedProfiles:joint.size,
 certain,reversible,firstFixedContactVaries,split,examples:3,invalidRejected}))
