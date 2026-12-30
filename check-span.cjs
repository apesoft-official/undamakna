'use strict'
// Guided semantic check. Run node check-span.cjs from the repository root.
const read=p=>require('node:fs').readFileSync(p,'utf8')
const rows=new Set(read('dictionary.tsv').trimEnd().split('\n'))
function check(ok,msg){if(!ok)throw Error(msg)}
for(const r of ['kev\tand.\t002','ven\tearlier than.\t002','torf\tlater than.\t002',
 'lum\tshorter than.\t002','sen\tlonger than.\t002',
 'dapnuv\tduration of the flash\t003','pavnuv\tduration of the pulse\t003',
 'dapyafn\tend of the flash\t003','pavyafn\tend of the pulse\t003'])check(rows.has(r),r)
const lengths=['pavnuv sen dapnuv','dapnuv lum pavnuv']
const ends=['dapyafn ven pavyafn','pavyafn torf dapyafn']
const forms=new Set()
for(const l of lengths)for(const e of ends)for(const [x,y] of [[l,e],[e,l]])forms.add('kev '+x+' '+y)
check(forms.size===8,'duplicate')
function evaluate(s,a,b,c,d){ // flash [a,b), pulse [c,d)
 if(![a,b,c,d].every(Number.isFinite)||a>=b||c>=d)return undefined
 const v={dapnuv:b-a,pavnuv:d-c,dapyafn:b,pavyafn:d}
 function compare(x,op,y){
  const duration=x.endsWith('nuv')
  check(x in v&&y in v&&x!==y&&duration===y.endsWith('nuv'),'fields')
  check((duration?['lum','sen']:['ven','torf']).includes(op),'comparison')
  return op==='lum'||op==='ven'?v[x]<v[y]:v[x]>v[y]
 }
 const [join,x,r,y,u,t,w,...more]=s.split(' ')
 check(join==='kev'&&!more.length&&x.endsWith('nuv')!==u.endsWith('nuv'),'pair')
 const first=compare(x,r,y),second=compare(u,t,w)
 return first&&second
}
const stats={pairs:0,flashEndsFirst:0,pulseLonger:0,equal:0,flashLonger:0,forms:forms.size,checks:0}
for(let a=0;a<6;a++)for(let b=a+1;b<=6;b++)
 for(let c=0;c<6;c++)for(let d=c+1;d<=6;d++){
  if(Math.max(a,c)>=Math.min(b,d))continue
  stats.pairs++
  // Count occupied unit intervals independently of endpoint subtraction.
  let delta=0
  for(let i=0;i<6;i++)delta+=Number(c<=i&&i<d)-Number(a<=i&&i<b)
  if(b<d){
   stats.flashEndsFirst++
   stats[delta>0?'pulseLonger':delta<0?'flashLonger':'equal']++
  }
  for(const s of forms){
   check(evaluate(s,a,b,c,d)===(b<d&&delta>0),s)
   stats.checks++
  }
 }
for(const s of forms)check(evaluate(s,0,1,0,undefined)===undefined,'missing end')
for(const bad of ['kev pavnuv ven dapnuv dapyafn ven pavyafn','kev pavnuv sen dapyafn dapyafn ven pavyafn']){
 let rejected=false
 try{evaluate(bad,0,1,0,2)}catch{rejected=true}
 check(rejected,bad)
}
console.log(JSON.stringify(stats,null,2))
