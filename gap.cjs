'use strict'
// Guided comparison of three measured intervals, independent of wall-clock units.
const read=p=>require('node:fs').readFileSync(p,'utf8').trimEnd().split('\n').slice(1).map(l=>l.split('\t'))
const check=(ok,why)=>{if(!ok)throw Error(why)}
const norm=s=>s.normalize('NFC').toLowerCase().replace(/[^a-z0-9]/g,'')
const prior=['dictionary.tsv','proposals/intervals.tsv','proposals/timing.tsv','proposals/order.tsv','proposals/witness.tsv']
 .flatMap((p,i)=>read(p).map(r=>[r[0],r[[1,1,3,3,2][i]]]))
const words=new Set(prior.map(r=>r[0])),glosses=new Set(prior.map(r=>norm(r[1])))
const pair=read('proposals/intervals.tsv'),inventory=read('proposals/gap.tsv')
const rows=inventory.filter(r=>r[1]!=='coverage')
check(inventory.length===13&&words.has('kev')&&words.has('nim')&&rows.length===12&&pair.length===13,'inventory')
const starts={inside:'B starts strictly inside A',touch:'B starts as A ends',gap:'B starts after A ends'}
const ends={inside:'ends strictly inside C',touch:'ends as C starts',gap:'ends before C starts'}
const wide={
 'total/notTotal':'B covers all of A but does not cover all of C.',
 'notTotal/total':'B covers all of C but does not cover all of A.',
 'total/total':'B covers all of A and all of C.'
}
const labels=new Map()
for(const [word,left,right,gloss] of inventory){
 const key=left+'/'+right
 check(/^[a-z]+$/.test(word)&&!words.has(word)&&!glosses.has(norm(gloss)),'collision '+word)
 if(left==='coverage'){
  check(word==='zethvak'&&right==='coverage'&&gloss==='B covers the entire gap from the end of A to the start of C.','coverage row')
  words.add(word);glosses.add(norm(gloss));continue
 }
 check(!labels.has(key)&&(wide[key]||(starts[left]&&ends[right])),'case '+key)
 check(gloss===(wide[key]||starts[left]+' and '+ends[right]+'.'),'gloss '+word)
 labels.set(key,word);words.add(word);glosses.add(norm(gloss))
}
for(const [w] of inventory)for(let i=1;i<w.length;i++)check(!(words.has(w.slice(0,i))&&words.has(w.slice(i))),'ambiguous split '+w)
function classify(A,B,C){
 for(const x of [A,B,C])check(Array.isArray(x)&&x.length===2&&x.every(Number.isFinite)&&x[0]<x[1],'invalid span')
 const [a,b]=A,[c,d]=B,[e,f]=C
 check(b<e&&c<e&&d>b,'outside scope')
 if(c<=a||d>=f)return labels.get((c<=a?'total':'notTotal')+'/'+(d>=f?'total':'notTotal'))
 return labels.get((c<b?'inside':c===b?'touch':'gap')+'/'+(d>e?'inside':d===e?'touch':'gap'))
}
// Independent comparison via both earlier pairwise clauses, then the outer gap.
function relation(A,B){
 const v={a:A[0],b:A[1],c:B[0],d:B[1]}
 const match=pair.filter(([, ,chain])=>{
  const t=chain.split(' ')
  return t.every((op,j)=>{
   if(j%2===0)return true
   const x=v[t[j-1]],y=v[t[j+1]]
   return op==='<'?x<y:op==='>'?x>y:op==='='&&x===y
  })
 })
 check(match.length===1,'pair coverage')
 return match[0][0]
}
const leftMap={fusveth:'gap',fusthal:'touch',fuskel:'inside',fusner:'total',fusmir:'total'}
const rightMap={fusveth:'gap',fusthal:'touch',fuskel:'inside',fusrith:'total',fusmar:'total'}
// Each parsed expression is evaluated against one classification and coverage flag.
function parse(s){
 const tokens=s.split(' ')
 function expr(depth){
  check(depth<=8,'depth')
  const op=tokens.shift()
  if(op==='nim'){const f=expr(depth+1);return (w,full)=>!f(w,full)}
  if(op==='kev'){const f=expr(depth+1),g=expr(depth+1);return (w,full)=>f(w,full)&&g(w,full)}
  if(op==='zethvak')return (w,full)=>full
  check(rows.some(r=>r[0]===op),'unknown word')
  return w=>w===op
 }
 const fn=expr(0)
 check(!tokens.length,'trailing input')
 return fn
}
const positive=rows.map(r=>parse(r[0])),negative=rows.map(r=>parse('nim '+r[0]))
const both=parse('kev nim zethnelum nim zethvosan')
const qualified=rows.map(([w])=>[parse('kev '+w+' zethvak'),parse('kev '+w+' nim zethvak')])
const answers=new Set()
const spans=[]
for(let i=0;i<8;i++)for(let j=i+1;j<=8;j++)spans.push([i,j])
const pairs=spans.map(a=>spans.map(b=>relation(a,b)))
const stats=Object.fromEntries(rows.map(([w])=>[w,{filled:0,unfilled:0}]))
const cases=new Set(),observed=new Set()
let accepted=0,rejected=0
for(const [i,A] of spans.entries())for(const [j,B] of spans.entries())for(const [k,C] of spans.entries()){
 const left=leftMap[pairs[i][j]],right=rightMap[pairs[j][k]]
 const valid=pairs[i][k]==='fusveth'&&left!==undefined&&right!==undefined
 if(!valid){
  let failed=false
  try{classify(A,B,C)}catch{failed=true}
  check(failed,'scope mismatch');rejected++;continue
 }
 const w=classify(A,B,C)
 const expected=rows.filter(([,l,r])=>(l==='notTotal'?left!=='total':l===left)&&(r==='notTotal'?right!=='total':r===right))
 check(expected.length===1&&expected[0][0]===w,'relation mismatch')
 cases.add(left+'/'+right);observed.add(pairs[i][j]+'/'+pairs[j][k])
 const fills=B[0]<=A[1]&&B[1]>=C[0]
 const full=left!=='gap'&&right!=='gap'
 check(fills===full,'coverage from old pairwise clauses')
 const matching=qualified.flatMap(([yes,no],index)=>[yes(w,full)?index+'+':null,no(w,full)?index+'-':null]).filter(Boolean)
 check(matching.length===1&&matching[0]===rows.findIndex(r=>r[0]===w)+(fills?'+':'-'),'qualified reading')
 answers.add(matching[0])
 stats[w][fills?'filled':'unfilled']++
 check(positive.filter(test=>test(w)).length===1&&negative.filter(test=>test(w)).length===11,'polarity')
 check(both(w)===(w!=='zethnelum'&&w!=='zethvosan'),'composition')
 const move=s=>s.map(x=>3*x-7)
 check(classify(move(A),move(B),move(C))===w,'clock scale')
 accepted++
}
const ambiguous=Object.keys(stats).filter(w=>stats[w].filled&&stats[w].unfilled)
check(answers.size===14&&cases.size===16&&Object.values(stats).every(x=>x.filled+x.unfilled>0),'missing witness')
check(ambiguous.join(',')==='zethkar,zethkel','coverage ambiguity')
const examples=[[[2,6],'zethnelum'],[[3,5],'zethvosan'],[[1,7],'zethmarik'],[[0,4],'zethkar'],[[0,6],'zethkar']]
for(const [B,w] of examples)check(classify([0,2],B,[6,8])===w,'worked example')
for(const [B,word] of examples.slice(-2)){
 const full=B[0]<=2&&B[1]>=6
 check(parse('kev zethkar zethvak')(word,full)===(B[1]===6),'full example')
 check(parse('kev zethkar nim zethvak')(word,full)===(B[1]===4),'short example')
}
const invalid=['','kev zethkar','zethkar zethkel','nim','nim '.repeat(9)+'zethkar','fuskel','zuvlek']
for(const s of invalid){let failed=false;try{parse(s)}catch{failed=true}check(failed,'accepted '+s)}
for(const B of [null,[2,2],[3,2],[1,NaN],[2,Infinity],[1,2,3]]){
 let failed=false;try{classify([0,2],B,[6,8])}catch{failed=true}check(failed,'invalid interval')
}
console.log(JSON.stringify({draftWords:inventory.length,exclusiveLabels:rows.length,qualifiedPatterns:answers.size,qualifiedChecks:accepted*qualified.length*2,gridTriples:spans.length**3,accepted,rejected,pairCombinations:observed.size,boundaryCases:cases.size,examples:examples.length,invalidRejected:invalid.length+6,ambiguous,stats}))
