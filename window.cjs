'use strict'
// Guided duration study. Run node window.cjs from the repository root.
const read=p=>require('node:fs').readFileSync(p,'utf8')
const rows=p=>read(p).trimEnd().split('\n').slice(1).map(s=>s.split('\t'))
function check(ok,why){if(!ok)throw Error(why)}
const norm=s=>s.normalize('NFC').toLowerCase().replace(/[^a-z0-9]/g,'')
const reg=rows('dictionary.tsv'),lex=new Map(reg)
for(const [w,g] of Object.entries({dap:'flash.',pav:'pulse.',kivdin:'onset of the tone',nim:'not.',kev:'and.',roz:'inclusive or.'}))
 check(lex.get(w)===g,w)
const names=new Set(reg.map(r=>norm(r[0]))),defs=new Set(reg.map(r=>norm(r[1])))
const index=read('proposals/index.md').split('\n').filter(s=>/^\| [a-z]+ \|/.test(s))
for(const line of index){
 if(line.includes('[window]'))continue
 const [w,g]=line.split(' | ')
 names.add(norm(w));defs.add(norm(g))
}
const states=['nul','fes','pul','dar'],bands=['kun','vos','gan']
const subject=['the state with neither signal present lasts for','the flash alone occupies',
 'the pulse alone occupies','both signals together occupy']
const compare=['less than half','exactly half','more than half']
const words=new Map(),counts={}
for(const [w,state,band,g] of rows('proposals/window.tsv')){
 const i=states.indexOf(state),j=bands.indexOf(band)
 check(i>=0&&j>=0&&w==='zov'+state+band,'form '+w)
 check(g==='Between the two tone onsets, '+subject[i]+' '+compare[j]+' of the time.','definition '+w)
 check(!names.has(norm(w))&&!defs.has(norm(g)),'collision '+w)
 check(index.includes('| '+w+' | '+g+' | [window](window.md) | [TSV](window.tsv) |'),'index '+w)
 names.add(norm(w));defs.add(norm(g));words.set(w,[i,j]);counts[w]=0
}
check(words.size===12,'incomplete table')
// Exact integer ticks. Limit the span so doubled durations remain safe.
const valid=x=>Array.isArray(x)&&x.length===2&&x.every(Number.isSafeInteger)&&x[0]<x[1]
function classify(f,p,w){
 if(![f,p,w].every(valid))return
 const [t,u]=w,n=u-t
 if(!Number.isSafeInteger(2*n))return
 const length=([a,b])=>Math.max(0,Math.min(u,b)-Math.max(t,a))
 const both=length([Math.max(f[0],p[0]),Math.min(f[1],p[1])])
 const a=length(f),b=length(p)
 return [n-a-b+both,a-both,b-both,both].map(d=>1+Math.sign(2*d-n))
}
function parse(line){
 const q=line.split(' ')
 function clause(){
  const w=q.shift()
  if(w==='nim'){const a=clause();return v=>!a(v)}
  if(w==='kev'||w==='roz'){
   const a=clause(),b=clause()
   return v=>w==='kev'?a(v)&&b(v):a(v)||b(v)
  }
  check(words.has(w),'unknown word '+w)
  const [i,j]=words.get(w)
  return v=>v[i]===j
 }
 const test=clause()
 check(!q.length,'trailing words')
 return v=>v===undefined?undefined:test(v)
}
const examples=['zovpulvos','nim zovdarkun','kev zovpulvos zovnulkun',
 'roz zovfesgan zovpulgan','kev nim zovpulkun nim zovpulgan']
const tests=examples.map(parse)
const section=read('GRAMMAR.md').split('### Time between readings (draft)')[1].split('\n### ')[0]
const lesson=read('proposals/window.md')
const observed=classify([0,2],[2,5],[0,6])
const printed=section.split('\n').filter(line=>line.startsWith('| `'))
check(printed.length===examples.length,'example count')
examples.forEach((s,i)=>{
 const truth=tests[i](observed)
 check(printed[i].startsWith('| `'+s+'` |')&&printed[i].endsWith(truth?'| True |':'| False |')&&truth===(i%2===0),s)
})
for(const a of states)check(lesson.includes('| '+bands.map(b=>'zov'+a+b).join(' | ')+' |'),'lookup '+a)
for(const s of ['kev zovpulkun','nim','zovpul','zovpulgan zovpulvos','roz zovpulvos zovpul']){
 let rejected=false
 try{parse(s)}catch{rejected=true}
 check(rejected,'bad expression '+s)
}
for(const args of [[[0,1],[1,2],[1,1]],[[0,2],[1,3],[2,1]],[[0,2],null,[1,3]],
 [[0,NaN],[1,2],[0,3]],[[1,1],[2,4],[0,5]],[[0,1],[2,4],[0,Infinity]]]){
 check(tests.every(fn=>fn(classify(...args))===undefined),'unknown under negation')
}
const intervals=[]
for(let a=0;a<6;a++)for(let b=a+1;b<=6;b++)intervals.push([a,b])
const probes=new Set(rows('proposals/probes.tsv').map(r=>r[0]))
const edges=new Set(rows('proposals/edges.tsv').map(r=>r[0]))
const levels=[new Map(),new Map(),new Map()]
const signatures=new Map([...words.keys()].map(w=>[w,[]]))
let windows=0,evaluations=0,eligible=0
for(const f of intervals)for(const p of intervals){
 const slots=Array(7).fill(0)
 for(let i=f[0];i<f[1];i++)slots[i]|=1
 for(let i=p[0];i<p[1];i++)slots[i]|=2
 for(const [t,u] of intervals){
  windows++
  const result=classify(f,p,[t,u]),n=u-t,d=[0,0,0,0]
  for(let i=t;i<u;i++)d[slots[i]]++
  for(const [w,[i,j]] of words){
   const expected=[d[i]<n/2,d[i]===n/2,d[i]>n/2][j]
   check((result[i]===j)===expected,w)
   if(expected){counts[w]++;signatures.get(w).push(windows)}
  }
  const expected=[d[2]===n/2,d[3]>=n/2,d[2]===n/2&&d[0]<n/2,
   Math.max(d[1],d[2])>n/2,d[2]===n/2]
  tests.forEach((fn,i)=>{check(fn(result)===expected[i],examples[i]);evaluations++})
  if(f[1]<=t||p[1]<=t)continue // same eligibility rule as edges.cjs
  eligible++
  const at=slots.findIndex((v,i)=>i>t&&v!==slots[t])
  const mask=slots[at]^slots[t]
  const probe='zom'+states[slots[t]]+states[slots[u]]
  const edge='zod'+states[slots[t]]+['','fen','pon','sim'][mask]
  check(probes.has(probe)&&edges.has(edge),'observation lookup')
  const info=[t,u,probe,edge,at]
  levels.forEach((table,i)=>{
   const k=info.slice(0,3+i).join(',')
   if(!table.has(k))table.set(k,{n:0,bands:new Set()})
   const group=table.get(k)
   group.n++;group.bands.add(result[2])
  })
 }
}
check(Object.values(counts).every(n=>n>0)&&new Set([...signatures.values()].map(x=>x.join(','))).size===12,'truth profiles')
check(eligible===JSON.parse(read('proposals/edges-results.json')).secondSamples,'common cases')
check(levels[2].get('0,6,zomfesnul,zodfessim,2').bands.size===3,'same exact handoff')
for(const [i,end] of [3,5,6].entries())check(classify([0,2],[2,end],[0,6])[2]===i,'example '+end)
check(classify([0,6],[2,4],[0,6])[1]===2,'split state')
const information=levels.map((table,i)=>{
 const totals=[0,0,0],groups=[0,0,0]
 for(const {n,bands} of table.values()){totals[bands.size-1]+=n;groups[bands.size-1]++}
 check(totals.reduce((a,b)=>a+b)===eligible,'partition')
 return {given:['timed samples','plus next change type','plus exact change tick'][i],
  groupsByPossibleBandCount:groups,casesByPossibleBandCount:totals}
})
console.log(JSON.stringify({draftWords:words.size,windows,counts,evaluations,eligible,information},null,2))
