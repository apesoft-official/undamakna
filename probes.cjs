'use strict'
// Run node probes.cjs from the repository root. Guided, written forms only.
const read=p=>require('node:fs').readFileSync(p,'utf8')
const check=(ok,msg)=>{if(!ok)throw Error(msg)}
const rows=p=>read(p).trimEnd().split('\n').slice(1).map(s=>s.split('\t'))
const norm=s=>s.normalize('NFC').toLowerCase().replace(/[^a-z0-9]/g,'')
const reg=rows('dictionary.tsv'),lex=new Map(reg)
for(const [w,g] of Object.entries({dap:'flash.',pav:'pulse.',kivdin:'onset of the tone',kev:'and.',roz:'inclusive or.',nim:'not.'}))
 check(lex.get(w)===g,w)
const names=new Set(reg.map(r=>norm(r[0]))),defs=new Set(reg.map(r=>norm(r[1])))
// Keep the original index size reproducible as later studies are added.
const studies=read('RECORDS.md').split('## Unnumbered studies').at(-1).split('](proposals/probes.md)')[0]
const historical=new Set([...studies.matchAll(/\]\(proposals\/([a-z]+)\.md\) \| \d+ \|/g)].map(m=>m[1]))
historical.add('probes')
const drafts=read('proposals/index.md').split('\n').filter(s=>/^\| [a-z]+ \|/.test(s)&&historical.has(s.split('[TSV](')[1].split('.')[0]))
for(const row of drafts){
 if(row.includes('[probes]'))continue
 const [w,g]=row.split(' | ')
 names.add(norm(w));defs.add(norm(g))
}
const parts=['nul','fes','pul','dar'],labels=['neither signal','the flash alone','the pulse alone','both signals']
const lookup=new Map(),counts={}
for(const [w,x,y,g] of rows('proposals/probes.tsv')){
 const i=parts.indexOf(x),j=parts.indexOf(y)
 check(i>=0&&j>=0&&w==='zom'+x+y&&!names.has(norm(w))&&!defs.has(norm(g)),w)
 check(g==='At the first tone onset observe '+labels[i]+' and at the second observe '+labels[j]+'.','definition '+w)
 check(drafts.includes('| '+w+' | '+g+' | [probes](probes.md) | [TSV](probes.tsv) |'),'index '+w)
 names.add(norm(w));defs.add(norm(g));lookup.set(w,i*4+j);counts[w]=0
}
check(lookup.size===16,'incomplete matrix')
const words=[...lookup.keys()]
function parse(line){
 const q=line.split(' ')
 function take(){
  const w=q.shift()
  if(w==='nim'){const a=take();return v=>!a(v)}
  if(w==='kev'||w==='roz'){
   const a=take(),b=take()
   return v=>w==='kev'?a(v)&&b(v):a(v)||b(v)
  }
  check(lookup.has(w),'unknown predicate')
  return v=>lookup.get(w)===v
 }
 const test=take()
 check(!q.length,'trailing tokens')
 return test
}
const expressions=['zomfespul','nim zomdardar','roz zomfespul zomdarpul','kev nim zomnulnul nim zomdardar']
const examples=expressions.map(parse)
const lesson=read('GRAMMAR.md').split('### Two tone onsets (draft)')[1].split('###')[0]
for(const s of expressions)check(lesson.includes('`'+s+'`'),s)
const matrix=read('proposals/probes.md').split('\n').filter(s=>/^\| (Neither|Flash alone|Pulse alone|Both) \|/.test(s))
check(matrix.length===4,'matrix rows')
matrix.forEach((line,i)=>{
 const cells=line.split('|').slice(2,-1).map(v=>v.trim())
 check(cells.length===4&&cells.every((w,j)=>lookup.get(w)===4*i+j),'matrix row '+i)
})
for(const bad of ['kev zomfespul','nim','zomfespul zomdardar','zomnulfesx']){
 let failed=false
 try{parse(bad)}catch{failed=true}
 check(failed,bad)
}
const intervals=[]
for(let a=0;a<6;a++)for(let b=a+1;b<=6;b++)intervals.push([a,b])
function observe(f,p,a,b){
 if(![...f,...p,a,b].every(Number.isFinite)||a>=b||f[0]>=f[1]||p[0]>=p[1])return
 const at=t=>Number(f[0]<=t&&t<f[1])+2*Number(p[0]<=t&&t<p[1])
 return 'zom'+parts[at(a)]+parts[at(b)]
}
check(examples.every(test=>test(lookup.get(observe([0,2],[2,4],1,2)))),'worked readings')
for(const times of [[2,2],[3,1],[1,undefined]])check(observe([0,2],[2,4],...times)===undefined,'invalid sample')
check(observe([0,2],[2,4],1,2)==='zomfespul','end excluded, start included')
const triples=new Set(),pairTypes=new Set()
let pairs=0,checks=0,hidden=0,threeSamples=0
for(const f of intervals)for(const p of intervals){
 // Independent oracle fills occupied slots directly.
 const states=Array(7).fill(0)
 for(let t=f[0];t<f[1];t++)states[t]|=1
 for(let t=p[0];t<p[1];t++)states[t]|=2
 for(const [a,b] of intervals){
  const w=observe(f,p,a,b),i=states[a],j=states[b]
  check(lookup.get(w)===4*i+j,'clock')
  counts[w]++;pairs++;pairTypes.add(i+','+j)
  if(!i&&!j&&states.slice(a+1,b).some(Boolean))hidden++
  const expected=[i===1&&j===2,i!==3||j!==3,(i===1||i===3)&&j===2,(i!==0||j!==0)&&(i!==3||j!==3)]
  examples.forEach((test,k)=>{check(test(i*4+j)===expected[k],'grammar');checks++})
  for(let c=b+1;c<=6;c++){triples.add([i,j,states[c]].join(','));threeSamples++}
 }
}
let impossible=0
for(let a=0;a<4;a++)for(let b=0;b<4;b++)for(let c=0;c<4;c++){
 const reentry=Boolean(a&c&~b)
 check(triples.has([a,b,c].join(','))===!reentry,'single interval')
 if(reentry)impossible++
}
check(pairTypes.size===16&&words.every(w=>counts[w]>0),'missing transition')
console.log(JSON.stringify({draftWords:words.length,indexedDrafts:drafts.length,pairs,counts,
 hiddenBetweenEmptyReadings:hidden,checks,threeSamples,observedTriples:triples.size,impossible},null,2))
