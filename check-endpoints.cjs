'use strict'
// Run node check-endpoints.cjs from the repository root.
const read=p=>require('node:fs').readFileSync(p,'utf8')
const rows=new Set(read('dictionary.tsv').trimEnd().split('\n'))
const grammar=read('GRAMMAR.md')
const check=(ok,label)=>{if(!ok)throw Error(label)}
for(const [w,g] of Object.entries({dap:'flash',pav:'pulse',ven:'earlier than',torf:'later than',kev:'and',vor:'ends',yafn:'endpoint'}))
 check(rows.has(w+'\t'+g+'.\t002'),w)
for(const [w,g] of [['dap','flash'],['pav','pulse']])
 check(rows.has(w+'yafn\tend of the '+g+'\t003'),w+'yafn')
const names={dapyafn:0,pavyafn:1}
function parse(line){
 const words=line.split(' ')
 function clause(){
  const w=words.shift()
  if(w==='kev'){
   const a=clause(),b=clause()
   return ends=>a(ends)&&b(ends)
  }
  if(w==='dap'||w==='pav'){
   check(words.shift()==='vor','unknown change')
   return ends=>Number.isFinite(ends[w==='dap'?0:1])
  }
  const op=words.shift(),other=words.shift()
  check(Object.hasOwn(names,w)&&Object.hasOwn(names,other)&&other!==w&&['ven','torf'].includes(op),'comparison')
  return ends=>op==='ven'?ends[names[w]]<ends[names[other]]:ends[names[w]]>ends[names[other]]
 }
 const fn=clause()
 check(!words.length,'trailing token')
 return ends=>ends.length===2&&ends.every(Number.isFinite)?fn(ends):undefined
}
const forms=[]
for(const [a,b,i] of [['dap','pav',0],['pav','dap',1]]){
 for(const cmp of [a+'yafn ven '+b+'yafn',b+'yafn torf '+a+'yafn']){
  for(const text of [cmp,'kev '+cmp+' '+b+' vor','kev '+b+' vor '+cmp]){
   const fn=parse(text)
   check(fn([1,null])===undefined&&fn([null,1])===undefined,'missing endpoint')
   forms.push({text,fn,i})
  }
 }
}
const examples=grammar.split('### Which signal ended first?')[1].split('###')[0]
const cited=[...examples.matchAll(/`([a-z ]+)`/g)].map(m=>m[1])
check(cited.length===4&&cited.every(t=>forms.some(f=>f.text===t)),'examples')
const schedules=[]
for(let start=0;start<6;start++)for(let end=start+1;end<=6;end++)schedules.push({start,end})
let overlap=0,flash=0,pulse=0,tied=0,sameStart=0,checks=0
for(const a of schedules)for(const b of schedules){
 if(Math.max(a.start,b.start)>=Math.min(a.end,b.end))continue
 overlap++
 if(a.end===b.end)tied++
 else if(a.end<b.end)flash++
 else pulse++
 if(a.start===b.start)sameStart++
 for(const {fn,i} of forms){
  check(fn([a.end,b.end])===(i===0?a.end<b.end:b.end<a.end),'wrong order')
  checks++
 }
}
let rejected=0
for(const bad of ['dap ven pav','pavyafn ven','kev dap vor','dapyafn sen pavyafn','dapyafn ven pavyafn vor']){
 try{parse(bad)}catch{rejected++}
}
check(rejected===5,'invalid expression accepted')
console.log(JSON.stringify({overlap,flash,pulse,tied,sameStart,forms:forms.length,checks,rejected},null,2))
