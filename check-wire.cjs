'use strict'
// Historical lookup only. Run node check-wire.cjs from the repository root.
const read=p=>require('node:fs').readFileSync(p,'utf8')
function check(ok,why){if(!ok)throw Error(why)}
const table=p=>read(p).trimEnd().split('\n').slice(1).map(s=>s.split('\t'))
const records=table('dictionary.tsv').filter(r=>Number(r[2])<=48)
const words=new Map(records)
const archived=new Map(read('research/Undamakna-082-Dictionary.jsonl').trimEnd().split('\n').map(s=>JSON.parse(s)))
const lookup=new Map(),root={},lengths={}
let hyphens=0,articles=0,exact=0
for(const [word,gloss,symbols,...extra] of table('research/wire-048.tsv')){
 check(!extra.length&&words.has(word)&&!lookup.has(word)&&gloss,'identity '+word)
 const later=archived.get(word)
 if(later===gloss)exact++
 else if(later===gloss.replaceAll('-',' '))hyphens++
 else if(later==='the '+gloss)articles++
 else throw Error('review historical gloss '+word)
 check(/^\d+( \d+)+$/.test(symbols),'symbols '+word)
 const code=symbols.split(' ')
 lookup.set(word,code)
 lengths[code.length]=(lengths[code.length]||0)+1
 let node=root
 for(const symbol of code){
  check(!node.word,'shorter prefix '+node.word)
  node=node[symbol]??={}
 }
 check(!Object.keys(node).length,'duplicate or prefix '+word)
 node.word=word
}
check(lookup.size===3028&&records.length===lookup.size,'record count')
function decode(sequence){
 const out=[]
 let node=root
 for(const symbol of sequence){
  node=node[symbol]
  if(!node)return undefined
  if(node.word){out.push(node.word);node=root}
 }
 return node===root?out:undefined
}
const all=[...lookup.keys()]
for(const words of [all,[...all].reverse(),['nek','div','tov','es','kis']]){
 const decoded=decode(words.flatMap(w=>lookup.get(w)))
 check(decoded?.join(' ')===words.join(' '),'round trip')
}
check(!decode(['?'])&&!decode(lookup.get('nek').slice(0,-1)),'invalid stream')
console.log(JSON.stringify({edition:'048',words:lookup.size,lengths,exact,hyphens,articles,roundTrips:3},null,2))
