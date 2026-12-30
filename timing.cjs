'use strict'
// Unnumbered text experiment. Run from the repository root.
const read=p=>require('node:fs').readFileSync(p,'utf8').trimEnd().split('\n').slice(1).map(row=>row.split('\t'))
const check=(ok,msg)=>{if(!ok)throw Error(msg)}
const prior=read('dictionary.tsv').concat(read('proposals/intervals.tsv'))
const norm=s=>s.normalize('NFC').toLowerCase().replace(/[^a-z0-9]+/g,'')
const labels=new Set(prior.map(r=>r[0])), senses=new Set(prior.map(r=>norm(r[1])))
const rows=read('proposals/timing.tsv')
const table=new Map()
for(const [name,mode,condition,definition] of rows){
 check(/^[a-z]+$/.test(name)&&!labels.has(name)&&definition&&!senses.has(norm(definition)),name)
 for(let n=1;n<name.length;n++)check(!labels.has(name.slice(0,n))||!labels.has(name.slice(n)),name)
 table.set(name,{mode,condition})
 labels.add(name);senses.add(norm(definition))
}
check(table.size===12&&labels.has('kev')&&labels.has('nim'),'inventory')
const flags={gap:4097,touch:2050,shared:2044,equal:64}
const atoms=new Map(read('proposals/intervals.tsv').map(([name,,chain],i)=>[name,{chain,bit:1<<i}]))
check(atoms.size===13,'expected 13 base relations')
function ask(mask,line){
 if(!Number.isInteger(mask)||mask<1||mask>8191)throw Error('empty or invalid set')
 const t=line.split(' ')
 function expr(level){
  if(level>8)throw Error('depth')
  const w=t.shift()
  if(w==='nim')return !expr(level+1)
  if(w==='kev'){const a=expr(level+1),b=expr(level+1);return a&&b}
  const token=table.get(w)
  if(!token)throw Error('unknown predicate')
  const hits=flags[token.condition]&mask
  return token.mode==='some'?hits!==0:token.mode==='every'?hits===mask:hits!==0&&hits!==mask
 }
 const result=expr(0)
 if(t.length)throw Error('trailing input')
 return result
}
// Build witnesses by checking the original printed inequalities directly.
const examples=new Map()
for(let a=0;a<4;a++)for(let b=a+1;b<=4;b++)for(let c=0;c<4;c++)for(let d=c+1;d<=4;d++){
 const values={a,b,c,d},matches=[]
 for(const {chain,bit} of atoms.values()){
  const s=chain.split(' ')
  if(s.every((op,i)=>{if(!(i%2))return true
   const x=values[s[i-1]],y=values[s[i+1]]
   return op==='<'?x<y:op==='>'?x>y:x===y
  }))matches.push(bit)
 }
 check(matches.length===1,'partition')
 const overlap=Math.min(b,d)-Math.max(a,c)
 const truth={gap:overlap<0,touch:overlap===0,shared:overlap>0,equal:a===c&&b===d}
 const old=examples.get(matches[0])
 check(!old||JSON.stringify(old)===JSON.stringify(truth),'inconsistent base class')
 examples.set(matches[0],truth)
}
check(examples.size===13,'missing witness')
const signatures=rows.map(()=>[]);let uncertain=0,stillShared=0
for(let set=1;set<=8191;set++){
 const cases=[...examples].filter(([b])=>b&set).map(([,answer])=>answer)
 rows.forEach(([name,mode,kind],i)=>{
  const yes=cases.some(e=>e[kind]),no=cases.some(e=>!e[kind])
  const expected=mode==='mixed'?yes&&no:mode==='some'?yes:!no
  check(ask(set,name)===expected,'truth mismatch')
  if(expected)signatures[i].push(set)
 })
 for(let i=0;i<12;i+=3){
  const [some,every,mixed]=rows.slice(i,i+3).map(r=>r[0])
  check(ask(set,'kev '+some+' nim '+every)===ask(set,mixed),'composition')
 }
 if(cases.length>1){uncertain++;if(ask(set,'zuvmas'))stillShared++}
}
check(new Set(signatures.map(s=>s.join(','))).size===12,'identical truth functions')
check(ask(7,'kev zuvlen zuvlas')&&!ask(7,'zuvmas'),'three tone alternatives')
check(ask(12,'zuvmas')&&ask(12,'nim zuvlen'),'two overlapping alternatives')
for(const [mask,phrase] of [[0,'zuvlen'],[-1,'zuvlen'],[8192,'zuvlen'],[1.5,'zuvlen'],[1,'kev zuvlen'],[1,'nim'],[1,'zuvlen zuvlas'],[1,'fuskel'],[1,'nim '.repeat(9)+'zuvlen']]){
 let rejected=false
 try{ask(mask,phrase)}catch{rejected=true}
 check(rejected,'invalid expression accepted')
}
console.log(JSON.stringify({draftWords:12,nonemptySets:8191,atomicChecks:8191*12,compositionChecks:8191*4,distinctTruthFunctions:12,invalidRejected:9,uncertain,stillShared}))
