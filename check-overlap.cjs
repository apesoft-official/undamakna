'use strict'
// Run node check-overlap.cjs at the repository root.
const read=p=>require('node:fs').readFileSync(p,'utf8')
const rows=new Set(read('dictionary.tsv').trimEnd().split('\n'))
function check(ok,message){if(!ok)throw Error(message)}
for(const row of ['kev\tand.\t002','ven\tearlier than.\t002','torf\tlater than.\t002',
 'dapdin\tonset of the flash\t003','pavdin\tonset of the pulse\t003',
 'dapyafn\tend of the flash\t003','pavyafn\tend of the pulse\t003'])check(rows.has(row),row)
const field={dapdin:0,pavdin:1,dapyafn:2,pavyafn:3}
function parse(line){
 const [join,a,x,b,c,y,d,...extra]=line.split(' ')
 check(join==='kev'&&!extra.length,'arity')
 function compare(a,op,b){
  const i=field[a],j=field[b]
  check(Number.isInteger(i)&&Number.isInteger(j)&&i!==j&&(i>>1)===(j>>1),'pair')
  check(op==='ven'||op==='torf','relation')
  return t=>op==='ven'?t[i]<t[j]:t[i]>t[j]
 }
 const left=compare(a,x,b),right=compare(c,y,d)
 check((field[a]>>1)!==(field[c]>>1),'one comparison per boundary')
 return t=>t.length===4&&[0,1,2,3].every(i=>Number.isFinite(t[i]))&&t[0]<t[2]&&t[1]<t[3]?
  left(t)&&right(t):undefined
}
const forms=new Map()
for(const [start,s] of [['dapdin ven pavdin','F'],['pavdin torf dapdin','F'],['pavdin ven dapdin','P'],['dapdin torf pavdin','P']])
 for(const [end,e] of [['dapyafn ven pavyafn','F'],['pavyafn torf dapyafn','F'],['pavyafn ven dapyafn','P'],['dapyafn torf pavyafn','P']])
  for(const line of ['kev '+start+' '+end,'kev '+end+' '+start])forms.set(line,[s+e,parse(line)])
check(forms.size===32,'duplicate')
const counts={FF:0,FP:0,PF:0,PP:0,ties:0}
let pairs=0,checks=0,unknown=0
for(let a=0;a<6;a++)for(let b=0;b<6;b++)
 for(let c=a+1;c<=6;c++)for(let d=b+1;d<=6;d++){
  if(Math.max(a,b)>=Math.min(c,d))continue
  const key=a===b||c===d?'ties':(a<b?'F':'P')+(c<d?'F':'P')
  pairs++;counts[key]++
  for(const [label,fn] of forms.values()){
   check(fn([a,b,c,d])===(label===key),'truth conditions')
   checks++
  }
 }
for(const [,fn] of forms.values())for(let i=0;i<4;i++){
 const t=[1,2,5,4];t[i]=null
 check(fn(t)===undefined,'unknown time');unknown++
}
const lesson=read('GRAMMAR.md').split('### Which signal lasted beyond the other?')[1].split('###')[0]
const examples=[...lesson.matchAll(/`([a-z ]+)`/g)].map(m=>m[1])
check(examples.length===4&&examples.every((s,i)=>forms.has(s)&&forms.get(s)[1](i<2?[1,2,5,4]:[1,2,4,5])),'example')
console.log(JSON.stringify({pairs,counts,forms:forms.size,checks,unknown,examples:examples.length},null,2))
