'use strict'
// Unnumbered written proposal. Inputs are nonempty sets of interval relations.
const read=p=>require('node:fs').readFileSync(p,'utf8').trimEnd().split('\n').slice(1).map(s=>s.split('\t'))
const check=(ok,msg)=>{if(!ok)throw Error(msg)}
const norm=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'')
const atoms=read('proposals/intervals.tsv'),timing=read('proposals/timing.tsv'),draft=read('proposals/order.tsv')
const prior=read('dictionary.tsv').concat(atoms,timing.map(r=>[r[0],r[3]]))
const labels=new Set(prior.map(r=>r[0])),glosses=new Set(prior.map(r=>norm(r[1])))
check(atoms.length===13&&labels.has('nim')&&labels.has('kev'),'source inventory')
const directions={startBefore:'A starts before B',startAfter:'A starts after B',endBefore:'A ends before B',endAfter:'A ends after B'}
const modes={some:'at least one admissible timing',every:'every admissible timing',mixed:'some but not all admissible timings'}
for(const [word,mode,key,meaning] of draft){
 check(/^[a-z]+$/.test(word)&&!labels.has(word)&&!glosses.has(norm(meaning)),word)
 check(directions[key]&&modes[mode]&&meaning===directions[key]+' in '+modes[mode]+'.','definition '+word)
 labels.add(word);glosses.add(norm(meaning))
}
for(const [word] of draft)for(let i=1;i<word.length;i++)check(!labels.has(word.slice(0,i))||!labels.has(word.slice(i)),'split '+word)
const rows=timing.concat(draft),tokens=new Map(rows.map(([word,mode,key])=>[word,{mode,key}]))
check(tokens.size===24&&draft.length===12,'size')
// Bits follow the printed table from the least significant bit.
const bits={gap:4097,touch:2050,shared:2044,equal:64,startBefore:391,startAfter:7216,endBefore:31,endAfter:7936}
function parse(s){
 const words=s.split(' ')
 function expr(depth){
  check(depth<=8,'depth')
  const w=words.shift()
  if(w==='nim'){const a=expr(depth+1);return m=>!a(m)}
  if(w==='kev'){const a=expr(depth+1),b=expr(depth+1);return m=>a(m)&&b(m)}
  check(tokens.has(w),'predicate')
  const {mode,key}=tokens.get(w)
  return m=>{const h=m&bits[key];return mode==='some'?h!==0:mode==='every'?h===m:h!==0&&h!==m}
 }
 const fn=expr(0)
 check(!words.length,'trailing input')
 return m=>{check(Number.isInteger(m)&&m>0&&m<=8191,'set');return fn(m)}
}
// Independent oracle from printed inequalities and endpoint comparisons.
const witnesses=new Map()
let gridPairs=0
for(let a=0;a<6;a++)for(let b=a+1;b<=6;b++)for(let c=0;c<6;c++)for(let d=c+1;d<=6;d++){
 const v={a,b,c,d},match=[]
 atoms.forEach(([, ,chain],i)=>{
  const parts=chain.split(' ')
  if(parts.every((op,j)=>{
   if(j%2===0)return true
   const x=v[parts[j-1]],y=v[parts[j+1]]
   return op==='<'?x<y:op==='>'?x>y:op==='='&&x===y
  }))match.push(i)
 })
 check(match.length===1,'partition')
 const overlap=Math.min(b,d)-Math.max(a,c)
 const state={gap:overlap<0,touch:overlap===0,shared:overlap>0,equal:a===c&&b===d,startBefore:a<c,startAfter:a>c,endBefore:b<d,endAfter:b>d}
 const id=1<<match[0]
 if(witnesses.has(id))check(JSON.stringify(witnesses.get(id))===JSON.stringify(state),'variable relation')
 witnesses.set(id,state);gridPairs++
}
check(witnesses.size===13,'missing relation')
const tests=rows.map(([word])=>parse(word)),columns=rows.map(()=>[])
const before=new Set(),after=new Set()
const possible=parse('kev zuvladaf zuvlavok'),certain=parse('kev zuvmadaf zuvmavok'),neither=parse('kev nim zuvladaf nim zuvladov')
let splitOnly=0,possibleBoth=0,guaranteed=0
for(let m=1;m<=8191;m++){
 const states=[...witnesses].filter(([b])=>m&b).map(([,s])=>s)
 const answers=tests.map((fn,i)=>{
  const [,mode,key]=rows[i],hits=states.filter(s=>s[key]).length
  const expected=mode==='some'?hits>0:mode==='every'?hits===states.length:hits>0&&hits<states.length
  const result=fn(m)
  check(result===expected,'predicate '+i)
  columns[i].push(+result)
  return +result
 })
 before.add(answers.slice(0,12).join(''));after.add(answers.join(''))
 check(possible(m)===(states.some(s=>s.startBefore)&&states.some(s=>s.endAfter)),'separate witnesses')
 check(certain(m)===states.every(s=>s.startBefore&&s.endAfter),'every witness')
 check(neither(m)===states.every(s=>!s.startBefore&&!s.startAfter),'equal starts')
 if(possible(m)){possibleBoth++;if(!states.some(s=>s.startBefore&&s.endAfter))splitOnly++}
 if(certain(m))guaranteed++
}
const distinct=new Set(columns.map(c=>c.join(''))).size
check(distinct===24&&guaranteed===1&&possibleBoth-splitOnly===4096,'independent totals')
check(possible(1028)&&!certain(1028)&&!neither(1028),'two displaced flashes')
check(possible(256)&&certain(256)&&!neither(256),'enclosing flash')
check(neither(8)&&!possible(8),'same start')
const invalid=[[0,'zuvladaf'],[8192,'zuvladaf'],[1.5,'zuvladaf'],[1,'nim'],[1,'kev zuvladaf'],[1,'zuvladaf zuvlavok'],[1,'nim '.repeat(9)+'zuvladaf'],[1,'sela ven daro'],[1,'unknown']]
for(const [m,s] of invalid){let rejected=false;try{parse(s)(m)}catch{rejected=true}check(rejected,'invalid accepted')}
console.log(JSON.stringify({draftWords:draft.length,gridPairs,sets:8191,orderChecks:8191*draft.length,earlierChecks:8191*timing.length,compositionChecks:8191*3,distinct,oldPatterns:before.size,expandedPatterns:after.size,possibleBoth,splitOnly,guaranteed,invalidRejected:invalid.length}))
