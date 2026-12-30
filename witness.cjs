'use strict'
// Unnumbered written experiment. No signal or pronunciation assignments.
const read=p=>require('node:fs').readFileSync(p,'utf8').trimEnd().split('\n').slice(1).map(l=>l.split('\t'))
const check=(ok,m)=>{if(!ok)throw Error(m)}
const norm=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'')
const atoms=read('proposals/intervals.tsv'),prior=read('proposals/timing.tsv').concat(read('proposals/order.tsv'))
const rows=read('proposals/witness.tsv')
const old=read('dictionary.tsv').concat(atoms,prior.map(r=>[r[0],r[3]]))
const names=new Set(old.map(r=>r[0])),defs=new Set(old.map(r=>norm(r[1])))
const labels=new Map([['fuszun','zuvlek']])
check(atoms.length===13&&rows.length===12&&prior.some(([w,q,k])=>w==='zuvlek'&&q==='some'&&k==='equal'),'inventory')
for(const [w,r,g] of rows){
 const atom=atoms.find(a=>a[0]===r)
 check(atom&&!labels.has(r)&&w==='zuvla'+r.slice(3)&&!names.has(w),'label '+w)
 check(g==='In at least one admissible timing, '+atom[1]+'.'&&!defs.has(norm(g)),'gloss '+w)
 labels.set(r,w);names.add(w);defs.add(norm(g))
}
for(const [w] of rows)for(let i=1;i<w.length;i++)check(!names.has(w.slice(0,i))||!names.has(w.slice(i)),'split '+w)
// Reconstruct possible relations directly from the published inequalities.
const observed=new Map()
let gridPairs=0
for(let a=0;a<6;a++)for(let b=a+1;b<=6;b++)for(let c=0;c<6;c++)for(let d=c+1;d<=6;d++){
 const v={a,b,c,d},ok=atoms.filter(([, ,chain])=>{
  const t=chain.split(' ')
  return t.every((op,j)=>{
   if(!(j%2))return true
   const x=v[t[j-1]],y=v[t[j+1]]
   return op==='<'?x<y:op==='>'?x>y:op==='='&&x===y
  })
 })
 check(ok.length===1,'partition')
 const r=ok[0][0],overlap=Math.min(b,d)-Math.max(a,c)
 const facts={gap:overlap<0,touch:overlap===0,shared:overlap>0,equal:a===c&&b===d,startBefore:a<c,startAfter:a>c,endBefore:b<d,endAfter:b>d}
 if(observed.has(r))check(JSON.stringify(observed.get(r))===JSON.stringify(facts),'inconsistent '+r)
 observed.set(r,facts);gridPairs++
}
check(observed.size===13,'grid coverage')
const terms=new Map(prior.map(([w,q,k])=>[w,[q,atoms.reduce((m,[r],i)=>m|(observed.get(r)[k]?1<<i:0),0)]]))
atoms.forEach(([r],i)=>terms.set(labels.get(r),['some',1<<i]))
function compile(s){
 const t=s.split(' ')
 function parse(d){
  check(d<=8,'depth')
  const w=t.shift()
  if(w==='nim'){const f=parse(d+1);return m=>!f(m)}
  if(w==='kev'){const a=parse(d+1),b=parse(d+1);return m=>a(m)&&b(m)}
  check(terms.has(w),'predicate')
  const [q,flag]=terms.get(w)
  return m=>{const h=m&flag;return q==='some'?!!h:q==='every'?h===m:!!h&&h!==m}
 }
 const f=parse(0)
 check(!t.length,'extra input')
 return m=>{check(Number.isInteger(m)&&m>0&&m<8192,'set');return f(m)}
}
const earlier=prior.map(([w])=>compile(w)),tests=atoms.map(([r])=>compile(labels.get(r)))
const split=compile('kev kev zuvladaf zuvlavok nim zuvlamar'),joint=compile('kev zuvlamar nim zuvlek')
const oldPatterns=new Set(),patterns=new Set(),loss=tests.map(()=>new Set())
let splitOnly=0
for(let m=1;m<=8191;m++){
 const subset=atoms.filter((_,i)=>m&(1<<i)).map(r=>r[0])
 const prev=earlier.map(f=>+f(m)).join('')
 oldPatterns.add(prev)
 const answer=tests.map((f,i)=>{check(f(m)===subset.includes(atoms[i][0]),'membership');return +f(m)}).join('')
 patterns.add(answer)
 loss.forEach((bucket,i)=>bucket.add(prev+answer.slice(0,i)+answer.slice(i+1)))
 const some=k=>subset.some(r=>observed.get(r)[k])
 check(split(m)===(some('startBefore')&&some('endAfter')&&!subset.includes('fusmar')),'scope')
 check(joint(m)===(subset.includes('fusmar')&&!subset.includes('fuszun')),'negation')
 if(split(m))splitOnly++
}
check(split(1028)&&!split(256)&&joint(256)&&!joint(320),'examples')
check(patterns.size===8191&&oldPatterns.size===128&&splitOnly===3600,'totals')
const invalid=[[0,'zuvlamar'],[8192,'zuvlamar'],[1.5,'zuvlamar'],[1,'zuvlazun'],[1,'fusmar'],[1,'kev zuvlamar'],[1,'nim'],[1,'zuvlamar zuvlek'],[1,'nim '.repeat(9)+'zuvlamar']]
for(const [m,line] of invalid){let rejected=false;try{compile(line)(m)}catch{rejected=true}check(rejected,'invalid accepted')}
console.log(JSON.stringify({draftWords:rows.length,gridPairs,sets:8191,membershipChecks:8191*13,compositionChecks:8191*2,previousPatterns:oldPatterns.size,patterns:patterns.size,splitOnly,patternsWithout:Object.fromEntries(atoms.map(([r],i)=>[labels.get(r),loss[i].size]).filter(([w])=>w!=='zuvlek')),invalidRejected:invalid.length}))
