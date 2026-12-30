'use strict'
// From the repository root run node shares.cjs
const read=p=>require('node:fs').readFileSync(p,'utf8')
const check=(ok,label)=>{if(!ok)throw Error(label)}
const rows=p=>read(p).trimEnd().split('\n').slice(1).map(line=>line.split('\t'))
const studies=['intervals','timing','order','witness','gap','handoff','reliability','direction','duration','starter','joint','silence','pause','returns','shares']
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
  if(study==='shares')check(!glosses.has(norm(g)),'duplicate definition '+w)
  names.add(w);glosses.add(norm(g))
  index.push('| '+w+' | '+g+' | ['+study+']('+study+'.md) | [TSV]('+study+'.tsv) |')
 }
}
const listed=read('proposals/index.md').split('\n').filter(s=>/^\| [a-z]+ \|/.test(s)&&studies.some(k=>s.endsWith('[TSV]('+k+'.tsv) |')))
check(index.sort().join('\n')===listed.join('\n'),'historical index')

const glossary=new Map(register)
for(const [w,g] of Object.entries({kev:'and.',roz:'inclusive or.',nim:'not.',dapnuv:'duration of the flash',pavnuv:'duration of the pulse',deshnel:'overlap coefficient, intersection size divided by the smaller positive set size.'}))
 check(glossary.get(w)===g,w)
const parts=['ral','mir','vos','kun']
const labels=['all','majority','half','minority']
const descriptions=['all of','more than half but less than all of','exactly half of','less than half of']
const meanings=new Map()
for(const [w,a,b,g] of rows('proposals/shares.tsv')){
 const i=labels.indexOf(a),j=labels.indexOf(b)
 check(i>=0&&j>=0&&w==='zef'+parts[i]+parts[j],'spelling '+w)
 check(g==='In at least one admissible timing, the shared interval covers '+descriptions[i]+' the flash and '+descriptions[j]+' the pulse.','definition '+w)
 for(let k=1;k<w.length;k++)check(!names.has(w.slice(0,k))||!names.has(w.slice(k)),'split '+w)
 for(const v of names)if(v!==w&&v.length===w.length)check([...w].filter((c,k)=>v[k]!==c).length>1,'near spelling '+v)
 meanings.set(w,4*i+j)
}
check(meanings.size===16&&new Set(meanings.values()).size===16,'inventory')
function classify(a,b,c,d){
 check(arguments.length===4&&[a,b,c,d].every(Number.isSafeInteger)&&Math.min(a,b,c,d)>=0&&a<b&&c<d,'invalid timing')
 const h=Math.min(b,d)-Math.max(a,c)
 check(h>0,'no overlap')
 const band=t=>h===t?0:h>t-h?1:h===t-h?2:3
 return 4*band(b-a)+band(d-c)
}
// Count occupied unit slots independently of endpoint subtraction.
function slots(a,b,c,d){
 let both=0,f=0,p=0
 for(let i=0;i<Math.max(b,d);i++){
  const x=a<=i&&i<b,y=c<=i&&i<d
  if(x&&y)both++
  else if(x)f++
  else if(y)p++
 }
 const label=solo=>solo===0?0:solo<both?1:solo===both?2:3
 return both?4*label(f)+label(p):null
}
const counts=Array(16).fill(0),byLimit=[],pairs=[]
let excluded=0
for(let a=0;a<8;a++)for(let b=a+1;b<=8;b++)
 for(let c=0;c<8;c++)for(let d=c+1;d<=8;d++){
  const code=slots(a,b,c,d)
  if(code===null){excluded++;continue}
  check(classify(a,b,c,d)===code,'slot disagreement')
  check(classify(c,d,a,b)===4*(code%4)+Math.floor(code/4),'swap')
  check(classify(2*a+1,2*b+1,2*c+1,2*d+1)===code,'clock')
  counts[code]++;pairs.push([Math.max(b,d),code])
 }
for(let limit=1;limit<=8;limit++)
 byLimit.push(new Set(pairs.filter(([m])=>m<=limit).map(([,code])=>code)).size)
check(counts.every(n=>n>0),'unreachable class')
check(pairs.filter(([m])=>m<=6).length===JSON.parse(read('overlap-results.json')).pairs,'earlier grid')
const lesson=read('proposals/shares.md'),seen=new Set()
for(const [,w,a,b,c,d,h,f,k,p] of lesson.matchAll(/^\| `([a-z]+)` \| (\d+)–(\d+) \| (\d+)–(\d+) \| (\d+)\/(\d+) \| (\d+)\/(\d+) \|$/gm)){
 check(meanings.get(w)===classify(+a,+b,+c,+d)&&!seen.has(w),'example '+w)
 check(+h===Math.min(b,d)-Math.max(a,c)&&h===k&&+f===b-a&&+p===d-c,'fraction')
 seen.add(w)
}
check(seen.size===16,'examples')
for(let i=1;i<=3;i++)check(classify(0,4,i,i+4)===5*i,'fixed order')
function parse(line){
 const tokens=line.split(' ')
 function clause(){
  const w=tokens.shift()
  if(w==='nim'){const f=clause();return mask=>!f(mask)}
  if(w==='kev'||w==='roz'){
   const f=clause(),g=clause()
   return w==='kev'?m=>f(m)&&g(m):m=>f(m)||g(m)
  }
  check(meanings.has(w),'unknown word')
  return mask=>!!(mask&(1<<meanings.get(w)))
 }
 const fn=clause()
 check(!tokens.length,'extra token')
 return mask=>{check(Number.isInteger(mask)&&mask>0&&mask<65536,'empty or invalid set');return fn(mask)}
}
const lessonText=read('GRAMMAR.md').split('### Comparing shared time (draft)')[1].split('###')[0]
const tests=[...lessonText.matchAll(/`([a-z ]+)`/g)].map(m=>parse(m[1]))
check(tests.length===4,'grammar examples')
let splitWitness=0
for(let mask=1;mask<65536;mask++){
 const possible=new Set(Array.from({length:16},(_,i)=>i).filter(i=>mask&(1<<i)))
 const a=possible.has(8),b=possible.has(2),both=possible.has(0)
 const expected=[a&&b,a||b,!possible.has(10),a&&!b]
 tests.forEach((fn,i)=>check(fn(mask)===expected[i],'scope'))
 if(a&&b&&!both)splitWitness++
}
const example=(1<<classify(1,5,2,4))|(1<<classify(2,4,1,5))
check(tests.map(t=>+t(example)).join('')==='1110'&&!parse('zefralral')(example),'worked example')
let rejected=0
function reject(fn){try{fn()}catch{rejected++;return}throw Error('invalid input accepted')}
for(const args of [[0,1,1,2],[0,1,2,3],[1,1,0,2],[1,2,3,2],[null,2,1,2],[0,1,0],[0,1,0,1.5],[-1,1,0,1]])reject(()=>classify(...args))
for(const s of ['kev zefvosral','roz','nim','zefralral zefvosral','zef'])reject(()=>parse(s))
reject(()=>tests[0](0))
console.log(JSON.stringify({draftWords:meanings.size,indexedDrafts:index.length,pairs:pairs.length,excluded,byLimit,
 counts:Object.fromEntries([...meanings].map(([w,i])=>[w,counts[i]])),examples:seen.size,
 nonemptySets:65535,scopeChecks:65535*tests.length,splitWitness,rejected},null,2))
