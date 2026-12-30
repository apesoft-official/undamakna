'use strict'
// Guided enumeration of two measured signals between separated reference events.
const read=p=>require('node:fs').readFileSync(p,'utf8').trimEnd().split('\n').slice(1).map(s=>s.split('\t'))
const check=(ok,why)=>{if(!ok)throw Error(why)}
const norm=s=>s.normalize('NFC').toLowerCase().replace(/[^a-z0-9]/g,'')
const old=['dictionary.tsv',...['intervals','timing','order','witness','gap'].map(x=>'proposals/'+x+'.tsv')]
const prior=old.flatMap((path,i)=>read(path).map(r=>[r[0],r[[1,1,3,3,2,3][i]]]))
const names=new Set(prior.map(r=>norm(r[0]))),defs=new Set(prior.map(r=>norm(r[1])))
const inventory=read('proposals/handoff.tsv')
const meanings={
 "B": "B covers the whole gap and D covers only part of it.",
 "D": "D covers the whole gap and B covers only part of it.",
 "both": "B and D each cover the whole gap.",
 "meet": "Together B and D cover the gap by meeting at one boundary, with neither spanning it alone.",
 "overlap": "Together B and D cover the gap with a positive overlap, with neither spanning it alone.",
 "L": "Silence remains only before the first signal in the gap.",
 "M": "Silence remains only between the two signals in the gap.",
 "R": "Silence remains only after the last signal in the gap.",
 "LM": "Silence remains before and between the signals, but not after them.",
 "LR": "Silence remains before and after the signals, but not between them.",
 "MR": "Silence remains between and after the signals, but not before them.",
 "LMR": "Silence remains before, between and after the signals.",
 "shared": "B and D sound together for a positive duration inside the gap."
}
const spellings='zothkar zothkel zothkum zothnel zothmar zothven zothrim zothsan zothver zothvas zothris zothvos zothpel'.split(' ')
const labels=new Map(),cases=new Map()
check(inventory.length===13&&['kev','nim','roz'].every(w=>names.has(w)),'inventory')
for(const row of inventory){
 const [word,id,gloss]=row
 check(row.length===3&&word===spellings[Object.keys(meanings).indexOf(id)]&&Object.hasOwn(meanings,id)&&meanings[id]===gloss&&!labels.has(id),'definition '+id)
 check(/^[a-z]+$/.test(word)&&!names.has(norm(word))&&!defs.has(norm(gloss)),'collision '+word)
 names.add(word);defs.add(norm(gloss));labels.set(id,word);cases.set(word,id)
}
for(const [w] of inventory)for(let i=1;i<w.length;i++)
 check(!(names.has(w.slice(0,i))&&names.has(w.slice(i))),'ambiguous split '+w)

// Compare the six source tables with the alphabetical proposal index.
const tables=old.slice(1).concat('proposals/handoff.tsv')
const draftRows=tables.flatMap((path,i)=>{
 const key=path.slice(10,-4)
 return read(path).map(r=>'| '+r[0]+' | '+r[[1,3,3,2,3,2][i]]+' | ['+key+']('+key+'.md) | [TSV]('+key+'.tsv) |')
}).sort()
// Later studies also use this index. Keep the original six-study comparison reproducible.
const index=require('node:fs').readFileSync('proposals/index.md','utf8').split('\n').filter(s=>/^\| [a-z]+ \|/.test(s)&&tables.some(p=>s.endsWith('[TSV]('+p.slice(10)+') |')))
check(draftRows.length===index.length&&index.every((s,i)=>s===draftRows[i]),'draft index')
check(names.size===prior.length+inventory.length,'duplicate proposal or registered spelling')

// A and C are the references. B and D have fixed roles, independent of onset order.
function measure(A,B,C,D){
 for(const span of [A,B,C,D])check(Array.isArray(span)&&span.length===2&&
  Number.isFinite(span[0])&&Number.isFinite(span[1])&&span[0]<span[1],'invalid span')
 const l=A[1],r=C[0]
 check(l<r,'empty gap')
 const clip=([a,b])=>[Math.max(l,a),Math.min(r,b)]
 const [a,b]=clip(B),[c,d]=clip(D)
 check(a<b&&c<d,'signal outside gap')
 const shared=Math.max(a,c)<Math.min(b,d)
 const holes=(Math.min(a,c)>l?'L':'')+(Math.min(b,d)<Math.max(a,c)?'M':'')+(Math.max(b,d)<r?'R':'')
 const fullB=a===l&&b===r,fullD=c===l&&d===r
 const id=holes||(fullB?(fullD?'both':'B'):fullD?'D':shared?'overlap':'meet')
 return {id,shared}
}
function parse(line){
 const tokens=line.trim().split(/\s+/)
 function clause(depth){
  check(depth<=8,'test parser depth')
  const op=tokens.shift()
  if(op==='nim'){const f=clause(depth+1);return x=>!f(x)}
  if(op==='kev'||op==='roz'){
   const f=clause(depth+1),g=clause(depth+1)
   return op==='kev'?x=>f(x)&&g(x):x=>f(x)||g(x)
  }
  check(cases.has(op),'unknown or missing clause')
  return cases.get(op)==='shared'?x=>x.shared:x=>x.id===cases.get(op)
 }
 const fn=clause(0)
 check(tokens.length===0,'trailing input')
 return fn
}
const claims=inventory.filter(r=>r[1]!=='shared').map(([word,id])=>
 [id,parse('kev '+word+' zothpel'),parse('kev '+word+' nim zothpel')])
const relay=parse('roz zothnel zothmar')
const complete=parse('roz roz zothkar zothkel roz zothkum roz zothnel zothmar')

// Independent integer-grid check. Read one unit of sound at a time, including silence.
function listen(l,r,B,D){
 let sequence='',bAll=true,dAll=true,shared=false
 for(let t=l;t<r;t++){
  const b=B[0]<=t&&t<B[1],d=D[0]<=t&&t<D[1]
  bAll&&=b;dAll&&=d;shared||=b&&d
  sequence+=b||d?'1':'0'
 }
 const holes=(sequence.startsWith('0')?'L':'')+(/10+1/.test(sequence)?'M':'')+(sequence.endsWith('0')?'R':'')
 const full=!sequence.includes('0')
 const id=full?(bAll&&dAll?'both':bAll?'B':dAll?'D':shared?'overlap':'meet'):holes
 return {id,shared,full,relay:full&&!bAll&&!dAll}
}

// Reconstruct each three-event label and its coverage bit from the earlier tables.
const gap=read('proposals/gap.tsv'),pairs=read('proposals/intervals.tsv')
const relation=(A,B)=>{
 const v={a:A[0],b:A[1],c:B[0],d:B[1]}
 const matches=pairs.filter(([, ,chain])=>chain.split(' ').every((op,i,t)=>{
  if(i%2===0)return true
  const x=v[t[i-1]],y=v[t[i+1]]
  return op==='<'?x<y:op==='>'?x>y:op==='='&&x===y
 }))
 check(matches.length===1,'pairwise partition')
 return matches[0][0]
}
const spans=[]
for(let a=0;a<8;a++)for(let b=a+1;b<=8;b++)spans.push([a,b])
const rel=spans.map(A=>spans.map(B=>relation(A,B)))
function earlier(i,j,k){
 let x=({fusveth:'gap',fusthal:'touch',fuskel:'inside',fusner:'total',fusmir:'total'})[rel[i][j]]
 let y=({fusveth:'gap',fusthal:'touch',fuskel:'inside',fusrith:'total',fusmar:'total'})[rel[j][k]]
 check(x&&y,'earlier scope')
 const full=x!=='gap'&&y!=='gap'
 if(x==='total'&&y!=='total')y='notTotal'
 if(y==='total'&&x!=='total')x='notTotal'
 const row=gap.find(r=>r[1]===x&&r[2]===y)
 check(row,'earlier label')
 return row[0]+(full?'+':'-')
}
const groups=new Map(),refined=new Map(),coarse=new Map(),binary=[new Map(),new Map(),new Map()],patterns=new Set()
const stats=Object.fromEntries(claims.map(([id])=>[labels.get(id),{shared:0,separate:0}]))
let accepted=0,relays=0
function add(map,key,result){
 const group=map.get(key)||{n:0,answers:new Set()}
 group.n++;group.answers.add(result);map.set(key,group)
}
const shift=s=>s.map(t=>t*2-7)
for(const [i,A] of spans.entries())for(const [k,C] of spans.entries()){
 if(A[1]>=C[0])continue
 const signals=spans.map((s,j)=>({s,j})).filter(({s})=>s[0]<C[0]&&s[1]>A[1])
 for(const {s:B,j} of signals)for(const {s:D,j:h} of signals){
  const m=measure(A,B,C,D),o=listen(A[1],C[0],B,D)
  check(m.id===o.id&&m.shared===o.shared,'grid')
  const swap=measure(A,D,C,B),scaled=measure(...[A,B,C,D].map(shift))
  check(swap.id===(m.id==='B'?'D':m.id==='D'?'B':m.id)&&swap.shared===m.shared,'swap')
  check(scaled.id===m.id&&scaled.shared===m.shared,'clock')
  for(const [id,yes,no] of claims){
   check(yes(m)===(id===o.id&&o.shared)&&no(m)===(id===o.id&&!o.shared),'scope')
  }
  check(relay(m)===o.relay&&complete(m)===o.full,'disjunction')
  const key=earlier(i,j,k)+'/'+earlier(i,h,k),out=m.id+'/'+m.shared
  add(groups,key,out);add(refined,key+'/'+rel[j][h],out)
  const code=rel[j][h]
  const category=['fusveth','fusvath'].includes(code)?0:['fusthal','fusthel'].includes(code)?1:2
  add(coarse,key+'/'+category,out)
  binary.forEach((map,index)=>add(map,key+'/'+(category===index),out))
  patterns.add(out);stats[labels.get(m.id)][m.shared?'shared':'separate']++
  accepted++;if(o.relay)relays++
 }
}
function summary(map){
 const ties=[...map.values()].filter(g=>g.answers.size>1)
 return {signatures:map.size,ambiguous:ties.length,affected:ties.reduce((n,g)=>n+g.n,0)}
}
check(Object.values(stats).every(x=>x.shared+x.separate>0),'unobserved case')
const examples=[
 [[2,4],[5,6],'zothrim'],
 [[2,4],[4,6],'kev zothnel nim zothpel'],
 [[2,5],[4,6],'kev zothmar zothpel'],
 [[3,4],[4,5],'kev zothvas nim zothpel'],
 [[3,5],[4,5],'kev zothvas zothpel'],
 [[1,7],[3,4],'kev zothkar nim zothkum'],
 [[2,6],[1,7],'zothkum']
]
for(const [B,D,line] of examples)check(parse(line)(measure([0,2],B,[6,8],D)),'example '+line)
let invalidRejected=0
function reject(fn){try{fn()}catch{invalidRejected++;return}throw Error('accepted invalid input')}
for(const bad of [[2,2],[4,2],[1,Infinity],[NaN,2],[0,2],[6,7],[1],[1,2,3],null])
 reject(()=>parse('nim zothnel')(measure([0,2],bad,[6,8],[3,4])))
for(const start of [1,2])reject(()=>measure([0,2],[2,4],[start,7],[4,6]))
for(const line of ['','nim','kev zothnel','roz zothkar','zothnel nim','zothpel zothnel','nim zethvak','kev zothkel unknown'])
 reject(()=>parse(line))
console.log(JSON.stringify({indexedDrafts:index.length,draftWords:inventory.length,exclusiveLabels:claims.length,grid:spans.length**4,
 accepted,rejected:spans.length**4-accepted,relays,patterns:patterns.size,qualifiedChecks:accepted*claims.length*2,
 disjunctionChecks:accepted*2,earlier:summary(groups),binary:binary.map(summary),threeWay:summary(coarse),withPair:summary(refined),examples:examples.length,invalidRejected,stats}))
