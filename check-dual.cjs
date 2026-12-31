'use strict'
// Run node check-dual.cjs at the repository root.
const read=p=>require('node:fs').readFileSync(p,'utf8')
const rows=new Set(read('dictionary.tsv').trimEnd().split('\n'))
const check=(ok,label)=>{if(!ok)throw Error(label)}
for(const [w,g] of Object.entries({dap:'flash',pav:'pulse',ven:'earlier than',torf:'later than',kev:'and',tas:'repeats',yafn:'endpoint'}))
 check(rows.has(w+'\t'+g+'.\t002'),w)
for(const [w,g] of [['dap','flash'],['pav','pulse']])
 check(rows.has(w+'yafn\tend of the '+g+'\t003'),w+'yafn')
// Parse only the three observations used here. Each conjunction is binary.
function parse(s){
 const q=s.split(' '),seen=new Set()
 function clause(depth){
  check(depth<=2,'depth')
  const a=q.shift()
  if(a==='kev'){
   const left=clause(depth+1),right=clause(depth+1)
   return t=>left(t)&&right(t)
  }
  const op=q.shift()
  if(op==='tas'){
   check(['dap','pav'].includes(a),'subject')
   seen.add(a)
   return t=>t.returned==='both'||t.returned===a
  }
  const b=q.shift()
  check(['ven','torf'].includes(op)&&['dapyafn','pavyafn'].includes(a)&&b===(a==='dapyafn'?'pavyafn':'dapyafn'),'comparison')
  seen.add('end')
  return t=>op==='ven'?t[a]<t[b]:t[a]>t[b]
 }
 const test=clause(0)
 check(!q.length&&seen.size===3,'shape')
 return (f,p,r)=>Number.isFinite(f)&&Number.isFinite(p)&&['dap','pav','none','both'].includes(r)?
  test({dapyafn:f,pavyafn:p,returned:r}):undefined
}
const forms=new Map()
for(const [x,y] of [['dap','pav'],['pav','dap']])
 for(const end of [x+'yafn ven '+y+'yafn',y+'yafn torf '+x+'yafn'])
  for(const pair of ['kev dap tas pav tas','kev pav tas dap tas'])
   for(const s of ['kev '+end+' '+pair,'kev '+pair+' '+end])forms.set(s,[x,parse(s)])
check(forms.size===16,'distinct expressions')
const report={pairs:0,ties:0,contexts:0,forms:forms.size,evaluations:0,truths:0}
for(let a=0;a<6;a++)for(let b=a+1;b<=6;b++)
 for(let c=0;c<6;c++)for(let d=c+1;d<=6;d++){
  if(Math.min(b,d)<=Math.max(a,c))continue
  report.pairs++
  if(b===d)report.ties++
  for(const r of ['none','dap','pav','both']){
   report.contexts++
   for(const [s,[first,test]] of forms){
    const expected=(first==='dap'?b<d:d<b)&&r==='both'
    check(test(b,d,r)===expected,s)
    report.evaluations++
    if(expected)report.truths++
   }
  }
 }
for(const [s,[,test]] of forms)check(test(1,undefined,'dap')===undefined&&test(1,2,undefined)===undefined,s)
for(const bad of ['kev kev dap tas dap tas dapyafn ven pavyafn','kev dap tas pav tas','kev dap tas dapyafn ven dapdin','kev dap tas dapyafn sen pavyafn','kev dapyafn ven pavyafn pav']){
 let rejected=false
 try{parse(bad)}catch{rejected=true}
 check(rejected,'out of lesson scope '+bad)
}
const lesson=read('GRAMMAR.md').split('### Did both signals return?')[1].split('\n### ')[0]
const examples=[...lesson.matchAll(/\x60([^\x60]+)\x60/g)]
check(examples.length===2&&examples.every(m=>forms.get(m[1])[1](2,4,'both')),'examples')
console.log(JSON.stringify(report,null,2))
