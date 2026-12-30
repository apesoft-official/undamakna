'use strict'
// Run from the repository root with node check-onsets.cjs.
const read=path=>require('node:fs').readFileSync(path,'utf8')
const check=(ok,label)=>{if(!ok)throw Error(label)}
const rows=read('dictionary.tsv').trimEnd().split('\n').slice(1)
const definitions={
 dapdin:['onset of the flash','003'],pavdin:['onset of the pulse','003'],
 ven:['earlier than.','002'],torf:['later than.','002'],kev:['and.','002'],
 nim:['not.','002'],dap:['flash.','002'],pav:['pulse.','002'],nel:['begins.','002'],
 vor:['ends.','002'],tas:['repeats.','002']
}
for(const [key,value] of Object.entries(definitions)){
 const matches=rows.filter(row=>row.startsWith(key+'\t'))
 check(matches.length===1&&matches[0]===[key,...value].join('\t'),key)
}
// Small lesson fragment. Both starts occur somewhere in the observation interval.
function parse(text){
 const tokens=text.split(' ')
 function clause(){
  const x=tokens.shift()
  if(x==='nim'){const a=clause();return t=>!a(t)}
  if(x==='kev'){const a=clause(),b=clause();return t=>a(t)&&b(t)}
  const op=tokens.shift()
  if((x==='dap'||x==='pav')&&op==='nel')return t=>Number.isFinite(t[x+'din'])
  if((x==='dap'||x==='pav')&&(op==='vor'||op==='tas'))return t=>{
   const field=x+op
   if(typeof t[field]!=='boolean')throw TypeError('unobserved '+field)
   return t[field]
  }
  const y=tokens.shift()
  const instant=z=>z==='dapdin'||z==='pavdin'
  if(!instant(x)||!instant(y)||!['ven','torf'].includes(op))throw SyntaxError(text)
  return op==='ven'?t=>t[x]<t[y]:t=>t[x]>t[y]
 }
 const fn=clause()
 if(tokens.length)throw SyntaxError(text)
 return fn
}
const examples=['dapdin ven pavdin','pavdin torf dapdin','pavdin ven dapdin',
 'kev dap nel pav nel','nim dapdin ven pavdin','kev nim dapdin ven pavdin nim pavdin ven dapdin']
const grammar=read('GRAMMAR.md')
for(const line of examples)check(grammar.includes('`'+line+'`'),line)
const tests=examples.map(parse),counts=examples.map(()=>0)
let pairs=0
for(let dapdin=0;dapdin<6;dapdin++)for(let pavdin=0;pavdin<6;pavdin++){
 const gap=pavdin-dapdin
 const expected=[gap>0,gap>0,gap<0,true,gap<=0,gap===0]
 tests.forEach((fn,i)=>{
  const actual=fn({dapdin,pavdin})
  check(actual===expected[i],examples[i])
  if(actual)counts[i]++
 })
 pairs++
}
// The observation includes explicit end and repetition facts. An absent
// measurement cannot establish the negation of an end.
let checks=0,valid=0,unknown=0
for(const [a,b] of [['dap','pav'],['pav','dap']]){
 const order=a+'din ven '+b+'din',inverse=b+'din torf '+a+'din'
 const start=a+' nel',still='nim '+a+' vor'
 const onsets=['kev '+start+' '+still,'kev '+still+' '+start].map(parse)
 const combinations=[]
 for(const x of [a,b])for(const comparison of [order,inverse]){
  combinations.push([x,parse('kev '+comparison+' '+x+' tas')],[x,parse('kev '+x+' tas '+comparison)])
 }
 for(let dapdin=0;dapdin<6;dapdin++)for(let pavdin=0;pavdin<6;pavdin++)for(let m=0;m<8;m++){
  const t={dapdin,pavdin,dapvor:!!(m&1),pavvor:!!(m&1),daptas:!!(m&2),pavtas:!!(m&4)}
  for(const fn of onsets){
   check(fn(t)===!(m&1),'onset scope')
   checks++
  }
  for(const [x,fn] of combinations){
   const expected=(a==='dap'?dapdin<pavdin:pavdin<dapdin)&&!!(m&(x==='dap'?2:4))
   check(fn(t)===expected,'repetition scope')
   checks++
  }
  valid++
 }
 for(const fn of onsets){
  try{fn({dapdin:0,pavdin:1})}catch(e){if(e instanceof TypeError)unknown++;else throw e}
 }
}
check(unknown===4,'missing measurements')
const outside=['kev dap nel nim','dapdin tas','pav vor nel','dap ven pav','dapdin lum pavdin','pavdin ven','kev dap nel','nim','dapdin ven pavdin nel']
for(const line of outside){
 let rejected=false
 try{parse(line)}catch(e){if(!(e instanceof SyntaxError))throw e;rejected=true}
 check(rejected,line)
}
console.log(JSON.stringify({definitions:Object.keys(definitions).length,pairs,checks:pairs*tests.length,
 scopedEvaluations:checks,orientedInputs:valid,unknownRejected:unknown,trueCases:Object.fromEntries(examples.map((line,i)=>[line,counts[i]])),outsideFragment:outside.length},null,2))
