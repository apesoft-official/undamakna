'use strict'
// Read only the published simulation artifacts. Run from the repository root.
const read=p=>require('node:fs').readFileSync('research/Undamakna-069-'+p,'utf8')
const results=JSON.parse(read('Results.json'))
function check(ok,msg){if(!ok)throw Error(msg)}
function batches(name){
 const rows=[]
 for(let n=1;n<=6;n++)rows.push(...read(name+'-Log-0'+n+'.jsonl').trimEnd().split('\n').map(s=>JSON.parse(s)))
 return rows
}
const waves=batches('Wave'),logs=batches('Inference')
const seen=new Set(),groups=new Map()
const counts=()=>({messages:0,truth:0,uniqueCorrect:0,falseUnique:0,ambiguous:0,conflict:0})
const empty=()=>({calibrated:counts(),parsimony:counts(),local:counts()})
function add(z,mask,i){
 check(Number.isInteger(mask)&&mask>=0&&mask<256,'source set')
 z.messages++
 const kept=!!(mask&(1<<i))
 if(kept)z.truth++
 if(!mask)z.conflict++
 else if(mask&(mask-1))z.ambiguous++
 else if(kept)z.uniqueCorrect++
 else z.falseUnique++
}
const paired={unchanged:0,narrowed:0,resolvedCorrect:0,resolvedWrong:0,lostTruth:0}
let captures=0,messages=0
check(waves.length===logs.length&&waves.length===results.signal.batches,'batch count')
waves.forEach((w,index)=>{
 const r=logs[index],key=w.mode+'/'+w.phase,id=w.mode+'/'+w.t
 check(!seen.has(id)&&r.mode===w.mode&&r.phase===w.phase&&r.t===w.t,'paired batch '+id)
 seen.add(id)
 check(w.messages.length===6&&r.truth.length===6&&w.phase===(w.t<12?'calibration':'holdout'),'split '+id)
 if(!groups.has(key))groups.set(key,empty())
 const group=groups.get(key)
 w.messages.forEach((m,j)=>{
  check(m.i===r.truth[j]&&m.pi===r.path[j]&&m.i>=0&&m.i<8,'message alignment')
  captures+=m.obs.length;messages++
  const free=m.free.reduce((mask,i)=>mask|(1<<i),0)
  add(group.local,free,m.i)
  for(const [method,k] of [['calibrated',results.inference.chosen],['parsimony',r.min??0]]){
   const mask=r.bounds[k][2][j]
   check((mask&free)===mask,'candidate outside local set')
   if(method==='parsimony'&&w.phase==='holdout'&&['stable','one-change','two-change'].includes(w.mode)){
    const capped=r.bounds[results.inference.chosen][2][j]
    check((mask&capped)===mask,'minimum outside cap')
    if(mask===capped)paired.unchanged++
    else{
     paired.narrowed++
     if(!(mask&(1<<m.i)))paired.lostTruth++
     if(mask&&!(mask&(mask-1)))paired[mask&(1<<m.i)?'resolvedCorrect':'resolvedWrong']++
    }
   }
   add(group[method],mask,m.i)
  }
 })
})
const holdout=empty()
check(groups.size===10&&results.inference.summaries.length===10&&messages===results.signal.messages,'coverage')
const checked=new Set()
for(const row of results.inference.summaries){
 const key=row.mode+'/'+row.phase,g=groups.get(key)
 check(g&&!checked.has(key),'missing or duplicate summary')
 checked.add(key)
 for(const method of Object.keys(g))for(const [metric,value] of Object.entries(g[method])){
  check(row[method][metric]===value,key+' '+method+' '+metric)
  if(row.phase==='holdout'&&['stable','one-change','two-change'].includes(row.mode))holdout[method][metric]+=value
 }
}
console.log(JSON.stringify({edition:'069',batches:seen.size,messages,captures,groups:groups.size,cap:results.inference.chosen,holdout,paired}))
