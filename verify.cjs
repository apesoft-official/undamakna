'use strict'
// Run with Node from the repository root. No network or dependencies.
const read=path=>require('node:fs').readFileSync(path,'utf8')
function check(ok,reason){if(!ok)throw Error(reason)}
const rows=read('dictionary.tsv').trimEnd().split('\n').slice(1)
const dict=new Map(rows.map(row=>row.split('\t').slice(0,2)))
check(dict.size===rows.length,'duplicate spelling')
const paths=Array.from(read('README.md').matchAll(/\]\((dictionary\/[^)]+\.md)\)/g),m=>m[1])
const pages=paths.flatMap(path=>Array.from(read(path).matchAll(/^\| ([a-z]+) \| (.+) \| (\d+) \|$/gm),m=>m.slice(1).join('\t')))
// The cumulative TSV is alphabetical. Pages are grouped by edition.
const pageRows=new Set(pages)
check(pages.length===rows.length&&rows.every(v=>pageRows.has(v)),'Markdown and TSV diverge')
for(const file of ['README.md','GRAMMAR.md','RESEARCH.md']){
 for(const m of read(file).matchAll(/\]\(([^)#]+)(?:#[^)]*)?\)/g))if(!m[1].includes('://'))read(m[1])
}
const proposed=read('proposals/intervals.tsv').trimEnd().split('\n').slice(1).map(s=>s.split('\t'))
const words=proposed.map(p=>p[0])
const norm=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'')
const glosses=new Set([...dict.values()].map(norm))
check(words.length===13&&new Set(words).size===13,'inventory')
for(const [word,gloss] of proposed){
 check(/^[a-z]+$/.test(word)&&!dict.has(word)&&!glosses.has(norm(gloss)),word)
 glosses.add(norm(gloss))
 for(let i=1;i<word.length;i++)check(!(dict.has(word.slice(0,i))&&dict.has(word.slice(i))),'ambiguous split '+word)
}
for(const w of ['sela','daro','nim','kev','ven','torf','sen','lum','fus','buk','hen'])check(dict.has(w),w)
function valid([a,b]){return Number.isFinite(a)&&Number.isFinite(b)&&a<b}
function relation(A,B){
 if(!valid(A)||!valid(B))throw Error('positive finite extent required')
 const [a,b]=A,[c,d]=B
 if(b<c)return 0
 if(b===c)return 1
 if(a>d)return 12
 if(a===d)return 11
 if(a===c)return b===d?6:b<d?3:9
 if(b===d)return a<c?7:5
 return a<c?(b<d?2:8):(b<d?4:10)
}
// Independently evaluate each inequality chain printed in the register.
function holds(s,env){
 const fields=s.split(' ')
 check(fields.length%2===1&&fields.every((v,i)=>i%2?['<','>','='].includes(v):Object.hasOwn(env,v)),s)
 for(let i=1;i<fields.length;i+=2){
  const x=env[fields[i-1]],y=env[fields[i+1]]
  if(!(fields[i]==='<'?x<y:fields[i]==='>'?x>y:x===y))return false
 }
 return true
}
function evaluate(line,env){
 const tokens=line.split(' ')
 function clause(depth){
  if(depth>8)throw Error('depth')
  const w=tokens.shift()
  if(w==='nim')return !clause(depth+1)
  if(w==='kev'){const x=clause(depth+1),y=clause(depth+1);return x&&y}
  const op=words.indexOf(tokens.shift()),rhs=tokens.shift()
  if(op<0||!['sela','daro'].includes(w)||!['sela','daro'].includes(rhs)||w===rhs)throw Error('clause')
  return relation(env[w],env[rhs])===op
 }
 const result=clause(0)
 check(tokens.length===0,'trailing input')
 return result
}
const spans=[],counts=Array(13).fill(0),groups=new Map()
for(let a=0;a<8;a++)for(let b=a+1;b<=8;b++)spans.push([a,b])
let ambiguous=0,examples=0
for(const [a,b] of spans)for(const [c,d] of spans){
 const A=[a,b],B=[c,d],r=relation(A,B)
 const hits=proposed.map((p,i)=>holds(p[2],{a,b,c,d})?i:-1).filter(i=>i>=0)
 check(hits.length===1&&hits[0]===r,'partition')
 check(relation(B,A)===12-r,'inverse')
 const env={sela:A,daro:B}
 const x='sela '+words[r]+' daro',y='daro '+words[12-r]+' sela'
 check(evaluate('kev '+x+' '+y,env)&&!evaluate('nim '+x,env),'composition')
 counts[r]++; examples+=2
 const key=[a-c,b-d,(b-a)-(d-c)].map(Math.sign).join(',')
 if(!groups.has(key))groups.set(key,[])
 groups.get(key).push(r)
}
for(const g of groups.values())if(new Set(g).size>1)ambiguous+=g.length
check(counts.every(x=>x>0),'unwitnessed relation')
function rejects(fn){try{fn()}catch{return}throw Error('accepted invalid input')}
for(const bad of [[1,1],[2,1],[0,NaN],[1,Infinity]])rejects(()=>relation(bad,[1,2]))
for(const bad of ['sela fuskel','sela fuskel sela','sela buk daro','kev sela fuskel daro','sela fuskel daro nim'])
 rejects(()=>evaluate(bad,{sela:[0,2],daro:[1,3]}))
console.log(JSON.stringify({active:rows.length,pages:paths.length,proposals:words.length,orderedPairs:spans.length**2,counts,examples,invalidRejected:9,comparisonSignatures:groups.size,ambiguousPairs:ambiguous}))
