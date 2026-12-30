'use strict'
// Compare the archived cumulative export with its own prefix of the register.
// Later additions must not change the result for this edition.
const read=p=>require('node:fs').readFileSync(p,'utf8')
const ledger=JSON.parse(read('research/Undamakna-075-Results.json')).ledger
const archive=read('research/Undamakna-075-Dictionary.jsonl').trimEnd().split('\n').map(s=>JSON.parse(s))
const register=read('dictionary.tsv').trimEnd().split('\n').slice(1).map(s=>s.split('\t')).filter(r=>Number(r[2])<=75)
function check(ok,msg){if(!ok)throw Error(msg)}
const words=new Map(register.map(([word,meaning,n])=>[word,{meaning,record:Number(n)}]))
check(words.size===register.length,'duplicate headword')
const short={zan:['add','add the two quantities'],ket:['subtract','subtract the second quantity from the first'],mur:['multiply','multiply the two quantities'],es:['equals','assert equality or report an outcome']}
const selectors={
 din:['onset of the selected @','onset of the @'],
 kog:['temporal midpoint of the selected @','temporal midpoint of the @'],
 yafn:['endpoint of the selected @','end of the @'],
 nuv:['duration of the selected @','duration of the @'],
 hes:['delay from the reference trigger to the selected @ onset','delay from the reference trigger to the onset of the @'],
 zel:['time between the selected @ onset and the next onset of its kind','interval between this @ onset and the next'],
 rev:['immediately preceding @ of the same kind','previous @'],
 suv:['immediately following @ of the same kind','next @']
}
for(const stem of ['pav','kiv','som','lir','tun','vekh','dap','ril']){
 const event=words.get(stem).meaning.replace(/\.$/,'')
 for(const [suffix,pair] of Object.entries(selectors))short[stem+suffix]=pair.map(s=>s.replace('@',event))
}
const norm=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'')
const seen=new Set()
let variants=0,compounds=0
for(const [word,gloss,n,kind] of archive){
 const row=words.get(word)
 check(row&&row.record===n&&!seen.has(word),'identity '+word)
 seen.add(word)
 check(kind==='compound'||kind==='base','classification '+word)
 if(kind==='compound')compounds++
 if(norm(gloss)!==norm(row.meaning)){
  const pair=short[word]
  check(pair&&pair[0]===gloss&&pair[1]===row.meaning,'review gloss '+word)
  variants++
 }
}
check(seen.size===words.size&&seen.size===register.length&&seen.size===ledger.active,'coverage')
check(compounds===ledger.lexicalizedCompounds&&seen.size-compounds===ledger.base,'classes')
check(variants===Object.keys(short).length,'review variant list')
console.log(JSON.stringify({edition:'075',headwords:seen.size,compounds,normalizedMatches:seen.size-variants,documentedVariants:variants}))
