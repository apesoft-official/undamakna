'use strict'
// Run node edges.cjs from the root. This is a guided grid experiment.
const read=p=>require('node:fs').readFileSync(p,'utf8')
const check=(ok,label)=>{if(!ok)throw Error(label)}
const rows=p=>read(p).trimEnd().split('\n').slice(1).map(s=>s.split('\t'))
const norm=s=>s.normalize('NFC').toLowerCase().replace(/[^a-z0-9]/g,'')
const reg=rows('dictionary.tsv'),lex=new Map(reg)
for(const [w,g] of Object.entries({dap:'flash.',pav:'pulse.',kivdin:'onset of the tone',kev:'and.',roz:'inclusive or.',nim:'not.'}))
 check(lex.get(w)===g,w)
const names=new Set(reg.map(r=>norm(r[0]))),defs=new Set(reg.map(r=>norm(r[1])))
const index=read('proposals/index.md').split('\n').filter(s=>/^\| [a-z]+ \|/.test(s))
for(const row of index){
 if(row.includes('[edges]'))continue
 const [w,g]=row.split(' | ')
 names.add(norm(w));defs.add(norm(g))
}
const states=['neither signal','the flash alone','the pulse alone','both signals']
const parts=['nul','fes','pul','dar'],change=['fen','pon','sim']
const relations=['the flash changes first','the pulse changes first','both change together']
const map=new Map(),counts={}
for(const [word,a,b,definition] of rows('proposals/edges.tsv')){
 const i=parts.indexOf(a),j=change.indexOf(b)
 check(i>=0&&j>=0&&word==='zod'+a+b&&!names.has(norm(word))&&!defs.has(norm(definition)),word)
 check(definition==='At tone onset observe '+states[i]+'. At the next change '+relations[j]+'.','meaning '+word)
 check(index.includes('| '+word+' | '+definition+' | [edges](edges.md) | [TSV](edges.tsv) |'),'index '+word)
 map.set(word,[i,j+1]);counts[word]=0
 names.add(norm(word));defs.add(norm(definition))
}
check(map.size===12,'matrix')
function parse(s){
 const q=s.split(' ')
 function clause(){
  const w=q.shift()
  if(w==='nim'){const a=clause();return v=>!a(v)}
  if(w==='kev'||w==='roz'){
   const a=clause(),b=clause()
   return v=>w==='kev'?a(v)&&b(v):a(v)||b(v)
  }
  check(map.has(w),'unknown word')
  return v=>v===w
 }
 const test=clause()
 check(!q.length,'extra tokens')
 return v=>map.has(v)?test(v):undefined
}
const lines=['zodfessim','nim zodfesfen','roz zodfesfen zodfespon','kev nim zodfesfen nim zodfespon']
const tests=lines.map(parse)
for(const s of ['zodfes','kev zodfespon','nim','zodfessim zodfesfen']){
 let rejected=false
 try{parse(s)}catch{rejected=true}
 check(rejected,'accepted '+s)
}
function next(f,p,t){
 if(![...f,...p,t].every(Number.isFinite)||f[0]>=f[1]||p[0]>=p[1]||t>=f[1]||t>=p[1])return
 const x=t>=f[0],y=t>=p[0],a=f[+x],b=p[+y]
 return 'zod'+parts[Number(x)+2*Number(y)]+change[a<b?0:b<a?1:2]
}
for(const t of [undefined,2,3])check(tests.every(test=>test(next([0,2],[1,3],t))===undefined),'unavailable')
const intervals=[]
for(let a=0;a<6;a++)for(let b=a+1;b<=6;b++)intervals.push([a,b])
let eligible=0,excluded=0,evaluations=0,secondSamples=0
const possibilities=new Map(),timed=new Map(),timedSummary={}
for(const f of intervals)for(const p of intervals){
 const slots=Array(7).fill(0)
 for(let i=f[0];i<f[1];i++)slots[i]|=1
 for(let i=p[0];i<p[1];i++)slots[i]|=2
 for(let t=0;t<6;t++){
  const word=next(f,p,t),i=slots[t]
  const future=slots.slice(t).reduce((v,x)=>v|x,0)
  if(future!==3){check(word===undefined,'out of scope');excluded++;continue}
  const later=slots.slice(t+1).find(x=>x!==i),mask=i^later
  const [state,changed]=map.get(word)
  check(state===i&&changed===mask,'direct observation '+word)
  eligible++;counts[word]++
  const expected=[i===1&&mask===3,i!==1||mask!==1,i===1&&mask!==3,i!==1||mask===3]
  tests.forEach((test,n)=>{check(test(word)===expected[n],'scope');evaluations++})
  for(let u=t+1;u<=6;u++){
   const key='zom'+parts[i]+parts[slots[u]]
   if(!possibilities.has(key))possibilities.set(key,new Set())
   possibilities.get(key).add(word)
   const stamp=t+','+u+','+key
   if(!timed.has(stamp))timed.set(stamp,new Set())
   timed.get(stamp).add(word)
   secondSamples++
  }
 }
}
check(Object.values(counts).every(n=>n>0),'coverage')
const byReadings={}
for(const [w] of rows('proposals/probes.tsv'))byReadings[w]=[...(possibilities.get(w)||[])].sort()
check(possibilities.size===16&&Object.values(byReadings).every(v=>v.length),'pair coverage')
for(const [key,words] of timed){
 const [t,u,w]=key.split(','),gap=Number(u)-Number(t)
 const group=timedSummary[gap]??={one:0,two:0,three:0}
 group[['one','two','three'][words.size-1]]++
 if(gap===1&&w.slice(3,6)!==w.slice(6))check(words.size===1,'adjacent change')
}
check(timed.get('1,4,zomfespul').size===3,'worked ambiguity')
check(timed.get('1,2,zomfesfes').size===3,'unchanged samples')
const grammar=read('GRAMMAR.md').split('### The next change (draft)')[1].split('\n### ')[0]
const example=next([0,2],[2,5],1)
lines.forEach((s,i)=>check(grammar.includes('| `'+s+'` |')&&tests[i](example)===(i!==2),'example '+s))
const matrix=read('proposals/edges.md')
states.forEach((label,i)=>check(matrix.includes('| '+label+' | '+change.map(c=>'zod'+parts[i]+c).join(' | ')+' |'),'lookup '+label))
for(const [end,start,code] of [[2,3,'fen'],[3,2,'pon'],[2,2,'sim']])
 check(next([0,end],[start,5],1)==='zodfes'+code,'handoff '+code)
console.log(JSON.stringify({draftWords:map.size,eligible,excluded,evaluations,counts,secondSamples,timedSummary,byReadings},null,2))
