'use strict'
// Reconcile the public lesson index with the edition 084 register.
const read=p=>require('node:fs').readFileSync(p,'utf8')
const check=(ok,msg)=>{if(!ok)throw Error(msg)}
const rows=read('dictionary.tsv').trimEnd().split('\n').slice(1).map(s=>s.split('\t')).filter(r=>Number(r[2])<=84)
const byRecord=new Map(),words=new Set()
for(const [word,gloss,id] of rows){
 check(/^[a-z]+$/.test(word)&&gloss.trim()&&!words.has(word),'headword '+word)
 words.add(word)
 if(!byRecord.has(id))byRecord.set(id,new Set())
 byRecord.get(id).add(word)
}
const guide=read('RECORDS.md')
let total=0,examples=0,first48=0
function compare(id,n,sum){
 const items=byRecord.get(id)
 check(items&&items.size===Number(n),'record '+id)
 total+=items.size
 check(total===Number(sum.replaceAll(',','')),'running total '+id)
 byRecord.delete(id)
 return items
}
for(const [,id,n,sum,w,path] of guide.matchAll(/^\| (\d{3}) \| (\d+) \| (\d+) \| \[(\w+)\]\(([^)]+)\)/gm)){
 const items=compare(id,n,sum)
 check(items.has(w)&&read(path).includes('| '+w+' |'),'example '+id)
 examples++
}
first48=total
check(examples===48&&first48===3028&&!byRecord.has('049'),'early coverage')
let later=0
for(const [,id,path,n,sum] of guide.matchAll(/^- \[(\d{3})\]\(([^)]+)\): (\d+) additions, ([\d,]+) active/gm)){
 if(Number(id)>84)continue
 check(read(path).trim()&&path==='research/Undamakna-'+id+'.md','link '+id)
 compare(id,n,sum);later++
}
check(!byRecord.size&&later===35&&total===words.size,'missing record')
const ledger=JSON.parse(read('research/Undamakna-084-Results.json')).ledger
check(total===ledger.active&&ledger.base+ledger.lexicalizedCompounds===total,'ledger')
const drafts=new Set()
for(const study of ['intervals','timing','order','witness','gap','handoff','reliability','direction','duration','starter','joint','silence','pause','returns','shares','probes','edges']){
 for(const line of read('proposals/'+study+'.tsv').trimEnd().split('\n').slice(1)){
  const [w]=line.split('\t')
  check(!words.has(w)&&!drafts.has(w),'draft collision '+w)
  drafts.add(w)
 }
}
const indexed=JSON.parse(read('proposals/probes-results.json')).indexedDrafts+JSON.parse(read('proposals/edges-results.json')).draftWords
check(drafts.size===indexed&&indexed===ledger.draftsExcluded,'draft index')
// Check the definition and record alongside each example, not just its spelling.
const definitions=new Map(rows.map(([w,g,id])=>[w,'| '+w+' | '+g+' | '+id+' |']))
const seen=new Set()
let pages=0
for(const [,path] of read('README.md').matchAll(/\]\((dictionary\/[^)]+\.md)\)/g)){
 let included=0
 for(const line of read(path).split('\n')){
  const r=/^\| ([a-z]+) \| .+ \| (\d{3}) \|$/.exec(line)
  if(!r||Number(r[2])>84)continue
  check(!seen.has(r[1])&&definitions.get(r[1])===line,'page '+path+' '+r[1])
  seen.add(r[1]);included++
 }
 if(included)pages++
}
check(seen.size===words.size,'page coverage')
console.log(JSON.stringify({edition:'084',pages,examples,first48,later,active:total,base:ledger.base,compounds:ledger.lexicalizedCompounds,
 archivedDraftCount:ledger.draftsExcluded,seventeenStudyDraftCount:drafts.size,activeDraftOverlap:0}))
