'use strict'
// From the repository root run node returns.cjs
const read=p=>require('node:fs').readFileSync(p,'utf8')
const check=(ok,label)=>{if(!ok)throw Error(label)}
const rows=p=>read(p).trimEnd().split('\n').slice(1).map(line=>line.split('\t'))
const studies=['intervals','timing','order','witness','gap','handoff','reliability','direction','duration','starter','joint','silence','pause','returns']
const norm=s=>s.normalize('NFC').toLowerCase().replace(/[^a-z0-9]/g,'')
const register=rows('dictionary.tsv')
const names=new Set(register.map(r=>norm(r[0]))),glosses=new Set(register.map(r=>norm(r[1])))
const index=[]
for(const study of studies){
 const path='proposals/'+study+'.tsv'
 const col=read(path).split('\n')[0].split('\t').indexOf('definition')
 check(col>0,path)
 for(const r of rows(path)){
  const w=r[0],g=r[col]
  check(/^[a-z]+$/.test(w)&&!names.has(w)&&g.trim(),w)
  if(study==='returns')check(!glosses.has(norm(g)),'duplicate definition '+w)
  names.add(w);glosses.add(norm(g))
  index.push('| '+w+' | '+g+' | ['+study+']('+study+'.md) | [TSV]('+study+'.tsv) |')
 }
}
const listed=read('proposals/index.md').split('\n').filter(s=>/^\| [a-z]+ \|/.test(s)&&studies.some(k=>s.endsWith('[TSV]('+k+'.tsv) |')))
check(index.sort().join('\n')===listed.join('\n'),'historical index')

// A reading gives the selected and next onset of each signal, in one clock.
for(const [word,meaning,id] of [
 ['dapdin','onset of the flash','003'],['pavdin','onset of the pulse','003'],
 ['dapzel','interval between this flash onset and the next','003'],
 ['pavzel','interval between this pulse onset and the next','003'],
 ['ven','earlier than.','002'],['sen','longer than.','002'],
 ['kev','and.','002'],['nim','not.','002'],['roz','inclusive or.','002']
])check(register.some(([w,g,r])=>word===w&&meaning===g&&id===r),word)
const atoms=new Map(),inverse=new Map()
const orders=['flash','pulse','tie']
for(const [w,start,next,gap,g] of rows('proposals/returns.tsv')){
 for(let i=1;i<w.length;i++)check(!(names.has(w.slice(0,i))&&names.has(w.slice(i))),'split '+w)
 for(const other of names)if(other!==w&&w.length===other.length)
  check([...w].filter((x,i)=>x!==other[i]).length>=2,'near spelling '+w+' '+other)
 check(orders.includes(start)&&orders.includes(next),'order '+w)
 const tied=start==='tie'||next==='tie'
 check(tied?gap==='fixed':['narrower','equal','wider'].includes(gap),'comparison '+w)
 const a=start==='tie'?'the flash and pulse start together':'the '+start+' starts first'
 const b=next==='tie'?'both return together':'the '+next+' returns first'
 const c=tied?'':gap==='equal'?' with the same separation as at the start':' with a '+gap+' separation than at the start'
 check(g==='In at least one admissible timing, '+a+' and '+b+c+'.','definition '+w)
 const k=[start,next,gap].join('/')
 check(!inverse.has(k),'duplicate meaning')
 inverse.set(k,w)
 atoms.set(w,k)
}
check(atoms.size===17,'inventory')
const first=(f,p)=>f===p?'tie':f<p?'flash':'pulse'
function classify(f,F,p,P){
 check(arguments.length===4&&[f,F,p,P].every(t=>Number.isSafeInteger(t)&&t>=0)&&f<F&&p<P,'invalid observation')
 const a=Math.abs(f-p),b=Math.abs(F-P)
 const gap=!a||!b?'fixed':a===b?'equal':a<b?'wider':'narrower'
 return [first(f,p),first(F,P),gap].join('/')
}
// A second calculation uses the initial signed lead and the two recurrence intervals.
function byIntervals(f,F,p,P){
 const before=p-f,after=before+((P-p)-(F-f))
 const lead=d=>d===0?'tie':d>0?'flash':'pulse'
 const change=Math.sign(after*after-before*before)
 return [lead(before),lead(after),before*after===0?'fixed':['narrower','equal','wider'][change+1]].join('/')
}
const schedule=[]
for(let i=0;i<=6;i++)for(let j=i+1;j<=6;j++)schedule.push([i,j])
const counts=Object.fromEntries([...atoms.keys()].map(w=>[w,0]))
const constrained={flash:0,tie:0,pulse:0}
const profiles=new Map()
const originalGrid={flashFirst:0,pulseFirst:0,together:0}
for(const [f,F] of schedule)for(const [p,P] of schedule){
 const k=classify(f,F,p,P),w=inverse.get(k)
 check(w&&byIntervals(f,F,p,P)===k,'classification')
 check(classify(f+1,F+1,p+1,P+1)===k&&classify(2*f,2*F,2*p,2*P)===k,'origin or scale')
 counts[w]++
 const start=first(f,p),interval=first(F-f,P-p),next=first(F,P)
 const profile=start+'/'+interval
 if(!profiles.has(profile))profiles.set(profile,new Set())
 profiles.get(profile).add(next)
 if(f<p&&F-f>P-p)constrained[next]++
 if(F<5&&P<5&&f<p)originalGrid[next==='tie'?'together':next+'First']++
}
check(Object.values(counts).every(n=>n>0),'coverage')
check(Object.values(constrained).every(n=>n>0),'missing counterexample')
const old=JSON.parse(read('onset-results.json')).returnOrder
check(Object.keys(originalGrid).every(k=>originalGrid[k]===old[k]),'earlier five-tick grid')
const grouped=Object.fromEntries([...profiles].map(([k,v])=>[k,[...v].sort()]))
const lesson=read('proposals/returns.md'),grammar=read('GRAMMAR.md')
const seen=new Set()
for(const [,w,f,F,p,P,a,b,g] of lesson.matchAll(/^\| `([a-z]+)` \| (\d+), (\d+) \| (\d+), (\d+) \| (\w+) \| (\w+) \| (\w+|—) \|$/gm)){
 const k=classify(+f,+F,+p,+P)
 check(atoms.get(w)===k&&k===[a,b,g==='—'?'fixed':g].join('/')&&!seen.has(w),'example '+w)
 seen.add(w)
}
check(seen.size===17,'lesson coverage')
// Every draft predicate takes its own existential scope over admissible readings.
function parse(line){
 const tokens=line.split(' ')
 function clause(){
  const word=tokens.shift()
  if(word==='nim'){const a=clause();return m=>!a(m)}
  if(word==='kev'||word==='roz'){
   const a=clause(),b=clause()
   return word==='kev'?m=>a(m)&&b(m):m=>a(m)||b(m)
  }
  check(atoms.has(word),'unknown predicate')
  const bit=1<<[...atoms.keys()].indexOf(word)
  return m=>!!(m&bit)
 }
 const fn=clause()
 check(tokens.length===0,'trailing words')
 return m=>{check(Number.isInteger(m)&&m>0&&m<2**atoms.size,'invalid set');return fn(m)}
}
const examples=[
 ['kev zokdarkanul zokdarvutul',s=>s.has('flash/flash/narrower')&&s.has('flash/pulse/narrower')],
 ['roz zokdarsilom zokpelsilom',s=>s.has('flash/tie/fixed')||s.has('pulse/tie/fixed')],
 ['kev zokdarkanul nim zokdarsilom',s=>s.has('flash/flash/narrower')&&!s.has('flash/tie/fixed')],
 ['nim roz zokdarvutul zokdarvutin',s=>!s.has('flash/pulse/narrower')&&!s.has('flash/pulse/equal')]
]
const checks=examples.map(([s])=>{
 check(grammar.includes('`'+s+'`'),'grammar '+s)
 return parse(s)
})
const three=[3,4,5].map(F=>inverse.get(classify(0,F,2,4)))
const positions=[...atoms.keys()]
const worked=three.reduce((m,w)=>m|(1<<positions.indexOf(w)),0)
check(three.join(' ')==='zokdarkanul zokdarsilom zokdarvutul'&&
 checks.every((fn,i)=>fn(worked)===(i<2)),'worked example')
check(profiles.size===9&&[...profiles].every(([k,v])=>{
 const [start,shorter]=k.split('/')
 if(start!=='tie'&&shorter!=='tie'&&start!==shorter)return v.size===3
 return v.size===1&&v.has(start==='tie'?shorter:start)
}),'which comparisons settle the order')
const keys=[...atoms.values()],totals=checks.map(()=>0),families=2**keys.length-1
for(let mask=1;mask<=families;mask++){
 const S=new Set(keys.filter((k,i)=>mask&(1<<i)))
 checks.forEach((fn,i)=>{
  const actual=fn(mask)
  check(actual===examples[i][1](S),'composition')
  if(actual)totals[i]++
 })
}
let invalidRejected=0
function reject(fn){
 try{fn()}catch(e){invalidRejected++;return}
 throw Error('invalid input accepted')
}
for(const r of [[0,1,2],[0,1,2,null],[0,0,1,2],[0,2,2,1],[-1,2,1,3],[0,2,1,1.5]])reject(()=>classify(...r))
for(const s of ['nim','kev zokdarkanul','roz zokdarsilom','zokdarsilom zokpelsilom','unknown'])reject(()=>parse(s))
for(const m of [0,-1,families+1])reject(()=>checks[0](m))
console.log(JSON.stringify({draftWords:atoms.size,indexedDrafts:index.length,pairs:schedule.length**2,
 counts,originalGrid,constrained,possibleReturns:grouped,lessonExamples:seen.size,families,
 compositionChecks:families*checks.length,trueCases:Object.fromEntries(examples.map(([s],i)=>[s,totals[i]])),invalidRejected},null,2))
