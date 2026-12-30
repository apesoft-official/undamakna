'use strict'
// Compare only the public edition 070 simulation logs with the public summary.
const read=p=>require('node:fs').readFileSync('research/Undamakna-070-'+p,'utf8')
const check=(ok,why)=>{if(!ok)throw Error(why)}
const summary=JSON.parse(read('Results.json')).inference.summaries
const logs=kind=>Array.from({length:5},(_,i)=>read(kind+'-Log-0'+(i+1)+'.jsonl').trim().split('\n').map(x=>JSON.parse(x))).flat()
const waves=logs('Wave'),inferences=logs('Inference')
const tally={},seen=new Set()
let messages=0,captures=0,rows=0,checks=0
check(waves.length===100&&waves.length===inferences.length,'batch count')
for(const [idx,w] of waves.entries()){
 const r=inferences[idx],key=w.mode+'/'+w.t
 check(r.mode===w.mode&&r.t===w.t&&!seen.has(key)&&w.messages.length===6,'alignment')
 seen.add(key)
 const group=tally[w.mode]??={}
 check(r.rows.length===22&&new Set(r.rows.map(x=>x.h)).size===22&&
  r.rows.every(x=>Number.isInteger(x.h)&&x.h>=0&&x.h<64&&x.h.toString(2).split('1').length<=3&&
   Number.isInteger(x.count)&&x.count>=0&&x.sources.length===6),'mask count')
 rows+=r.rows.length
 for(const [j,m] of w.messages.entries()){
  check(m.i===r.truth[j]&&m.emit===r.emitted[j]&&m.pi===r.path[j]&&m.contaminated===r.bad.includes(j),'message')
  captures+=m.obs.length;messages++
 }
 for(const method of ['strict','min1','cap1','min2','cap2']){
  const cap=method==='strict'?0:Number(method.at(-1))
  const size=x=>x.h.toString(2).split('1').length-1
  let pool=r.rows.filter(x=>x.count>0&&size(x)<=cap)
  if(method.startsWith('min')){
   const least=Math.min(...pool.map(size))
   pool=pool.filter(x=>size(x)===least)
  }
  const z=group[method]??={messages:0,cleanCorrect:0,cleanFalseUnique:0,cleanAbstained:0,contaminatedAsserted:0,contaminatedOriginalCorrect:0,contaminatedFalseUnique:0,possibleClean:0,possibleBad:0}
  const out=r.results[method]
  check(pool.length===out.masks.length&&pool.every(x=>out.masks.includes(x.h)),'mask choice')
  for(const [j,m] of w.messages.entries()){
   const sources=pool.reduce((a,x)=>a|x.sources[j],0)
   const optional=pool.some(x=>!!(x.h&(1<<j)))
   check(sources===out.sources[j]&&optional===!!(out.possible&(1<<j)),'projection')
   const decide=!optional&&sources!==0&&(sources&(sources-1))===0
   const correct=sources===(1<<m.i)
   z.messages++
   if(optional)z[m.contaminated?'possibleBad':'possibleClean']++
   if(m.contaminated){
    if(decide){z.contaminatedAsserted++;z[correct?'contaminatedOriginalCorrect':'contaminatedFalseUnique']++}
   }else z[!decide?'cleanAbstained':correct?'cleanCorrect':'cleanFalseUnique']++
  }
 }
}
for(const [mode,group] of Object.entries(tally))for(const [method,result] of Object.entries(group))
 for(const [field,value] of Object.entries(result)){
  check(summary[mode][method][field]===value,mode+'/'+method+'/'+field)
  checks++
 }
check(rows===2200&&messages===600&&captures===1500&&checks===225,'coverage')
console.log(JSON.stringify({edition:'070',batches:seen.size,messages,captures,rows,checks,tally}))

