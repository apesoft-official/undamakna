function inference73(signal){
const assert=(x,m)=>{if(!x)throw Error(m)},eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),mod=(x,q)=>((x%q)+q)%q,pop=m=>m.toString(2).replace(/0/g,"").length,has=(m,i)=>!!(m&(1<<i)),mask=a=>a.reduce((m,x)=>m|(1<<x),0),id=(x,q)=>x.reduce((a,b)=>a*q+b,0),decode=(i,q,n)=>{let a=Array(n);for(let j=n-1;j>=0;j--){a[j]=i%q;i=Math.floor(i/q)}return a},tuples=(q,n)=>Array.from({length:q**n},(_,i)=>decode(i,q,n)),checks=(x,q)=>[mod(x.reduce((a,b)=>a+b,0),q),mod(x.reduce((a,b,i)=>a+(i+1)*b,0),q)],code=(x,q)=>[...x,...checks(x,q)],ix=[0,1,2,3,4,5],alls=Object.fromEntries([7,8].map(q=>[q,tuples(q,4).map(x=>code(x,q))]));
const summary=()=>({cases:0,truthRetained:0,uniqueCorrect:0,falseUnique:0,ambiguous:0,empty:0,candidateSum:0});
function measure(z,r,truth){z.cases++;z.truthRetained+=r.includes(truth);z.uniqueCorrect+=r.length===1&&r[0]===truth;z.falseUnique+=r.length===1&&r[0]!==truth;z.ambiguous+=r.length>1;z.empty+=!r.length;z.candidateSum+=r.length;}
function hard(q){
 let all=alls[q],rows=[],by={},oracleCases=0,oracleErrors=0,fullOriginCases=0,fullOriginErrors=0,witnesses={};
 for(let M=0;M<64;M++){let e=pop(M);if(e>3)continue;let keep=ix.filter(j=>!has(M,j)),eras=ix.filter(j=>has(M,j)),map=new Map(),dist=Array(7).fill(0);
  for(let k=0;k<all.length;k++){let a=keep.map(j=>all[k][j]),v=id(a,q);if(!map.has(v))map.set(v,[]);map.get(v).push(k);if(k)dist[a.filter(Boolean).length]++}
  let d=dist.findIndex(Boolean),fiber=map.get(0).length;
  function repair(y,cap){let found=new Set(map.get(id(y,q))||[]);if(cap===1)for(let j=0;j<y.length;j++){let z=y.slice();for(let v=0;v<q;v++)if(v!==y[j]){z[j]=v;for(let k of map.get(id(z,q))||[])found.add(k)}}return [...found].sort((a,b)=>a-b)}
  let offsets=[{t:0,y:Array(keep.length).fill(0)}];for(let j=0;j<keep.length;j++)for(let a=1;a<q;a++){let y=Array(keep.length).fill(0);y[j]=a;offsets.push({t:1,y});for(let k=j+1;k<keep.length;k++)for(let b=1;b<q;b++){let z=y.slice();z[k]=b;offsets.push({t:2,y:z})}}
  for(let {t,y} of offsets){for(let cap of [0,1]){let r=repair(y,cap),z=[];for(let k=0;k<all.length;k++){let n=0;for(let h=0;h<keep.length;h++){n+=all[k][keep[h]]!==y[h];if(n>cap)break}if(n<=cap)z.push(k)}oracleCases++;oracleErrors+=!eq(r,z);let tag=[e,t,cap].join("/");if(!by[tag])by[tag]=summary();measure(by[tag],r,0);if((r.length===1&&r[0]!==0||r.length>1)&&!witnesses[tag])witnesses[tag]={erased:eras,received:y,original:all[0],candidates:r.slice(0,8).map(k=>all[k]),count:r.length};
   if(t===cap&&2*cap+e<(q===7?3:2)){for(let k=0;k<all.length;k++){let r=repair(keep.map((j,h)=>mod(all[k][j]+y[h],q)),cap);fullOriginCases++;fullOriginErrors+=r.length!==1||r[0]!==k}}
  }}
  rows.push({erased:eras,retained:keep.length,minimumProjectedNonzeroDistance:d,kernelSize:fiber,distinctProjected:map.size,differenceHistogram:dist});
 }
 assert(!oracleErrors&&!fullOriginErrors,"hard mismatch");return {q,rows,by,oracleCases,oracleErrors,fullOriginCases,fullOriginErrors,witnesses}
}
let hardResults={7:hard(7),8:hard(8)};
const methods={strict:0,total1:1,total2:2,emptyAsMissing:0};
function family(S,q,cap,collapse=false){let ids=[],P=Array(6).fill(0),all=alls[q];for(let k=0;k<all.length;k++){let x=all[k],n=0;for(let j=0;j<6;j++)if(S[j]!==null&&!(collapse&&S[j]===0)&&!has(S[j],x[j]))n++;if(n<=cap){ids.push(k);for(let j=0;j<6;j++)P[j]|=1<<x[j]}}return {ids,projection:P,count:ids.length}}
function oracle(S,q,cap,collapse=false){let ids=[],P=Array(6).fill(0);function visit(j,x,k,s,w,n){if(j===4){let d=n;for(let [h,v] of [[4,s],[5,w]])if(S[h]!==null&&!(collapse&&S[h]===0)&&!has(S[h],v))d++;if(d<=cap){ids.push(k);[...x,s,w].forEach((v,h)=>P[h]|=1<<v)}return}for(let v=0;v<q;v++){let m=n+Number(S[j]!==null&&!(collapse&&S[j]===0)&&!has(S[j],v));if(m<=cap)visit(j+1,[...x,v],k*q+v,mod(s+v,q),mod(w+(j+1)*v,q),m)}}visit(0,[],0,0,0,0);return {ids,projection:P,count:ids.length}}
let audit={batches:0,captures:0,exact:0,observedSlots:0,missingSlots:0,invalidSlots:0,emittedSupportErrors:0,oracleCases:0,tupleTrials:0,oracleErrors:0,monotone:0,monotoneErrors:0},summaries={},logs=[],contexts=[],witnesses={};
const blank=()=>({...summary(),dataPositions:0,dataCorrect:0,dataWrong:0,dataAmbiguous:0,dataConflict:0,erasedPositions:0,erasedCorrect:0,erasedWrong:0,erasedAmbiguous:0,erasedConflict:0,changedPositions:0,changedCorrect:0,changedWrong:0});
function counts(z,r,b,q){let truth=code(b.truth,q);measure(z,r.ids,id(b.truth,q));for(let j=0;j<6;j++){let n=pop(r.projection[j]),yes=has(r.projection[j],truth[j]);if(j<4){z.dataPositions++;z.dataCorrect+=n===1&&yes;z.dataWrong+=n===1&&!yes;z.dataAmbiguous+=n>1;z.dataConflict+=!n}if(b.erased.includes(j)){z.erasedPositions++;z.erasedCorrect+=n===1&&yes;z.erasedWrong+=n===1&&!yes;z.erasedAmbiguous+=n>1;z.erasedConflict+=!n}if(b.bad.includes(j)){z.changedPositions++;z.changedCorrect+=n===1&&yes;z.changedWrong+=n===1&&!yes}}}
for(let b of signal.batches){audit.batches++;let M=[...b.data,...b.branches[7].messages,...b.branches[8].messages];for(let m of M){if(m===null){audit.missingSlots++;continue}audit.observedSlots++;audit.captures+=m.obs.length;audit.exact+=m.exact;if(m.invalid)audit.invalidSlots++;else audit.emittedSupportErrors+=!m.free.includes(m.i)}
 if(!summaries[b.mode])summaries[b.mode]=Object.fromEntries([7,8].map(q=>[q,Object.fromEntries(Object.keys(methods).map(k=>[k,blank()]))]));
 let r={};for(let q of [7,8]){let S=[...b.data,...b.branches[q].messages].map(m=>m===null?null:mask(m.free)&((1<<q)-1)),m={};for(let [k,cap] of Object.entries(methods)){let a=family(S,q,cap,k==="emptyAsMissing"),z=oracle(S,q,cap,k==="emptyAsMissing");audit.oracleCases++;audit.tupleTrials+=alls[q].length;audit.oracleErrors+=!eq(a,z);m[k]=a;counts(summaries[b.mode][q][k],a,b,q)}for(let [a,z] of [["strict","total1"],["total1","total2"],["strict","emptyAsMissing"]]){let l=new Set(m[z].ids);audit.monotone++;audit.monotoneErrors+=m[a].ids.some(v=>!l.has(v))}r[q]={S,m}}
 let a=r[7].m,S=r[7].S,er=b.erased,ed=er.filter(j=>j<4),c=[Number(er.length>0),Number(a.strict.count>0),ed.length&&a.strict.count?Number(ed.some(j=>pop(a.strict.projection[j])===1)):2,er.length&&a.strict.count?Number(er.every(j=>pop(a.strict.projection[j])===1)):2,Number(a.total1.count>0),Number(S.some(v=>v===0)),Number(S.some(v=>v===0)&&!a.strict.count&&a.total1.count>0),Number(a.emptyAsMissing.count>a.strict.count)];
 contexts.push({mode:b.mode,t:b.t,context:c});
 let log={mode:b.mode,t:b.t,truth:b.truth,emit:b.emit,bad:b.bad,erased:er,invalidAt:b.invalidAt,branches:Object.fromEntries([7,8].map(q=>[q,{supports:r[q].S,methods:Object.fromEntries(Object.entries(r[q].m).map(([k,v])=>[k,{count:v.count,projection:v.projection,truth:v.ids.includes(id(b.truth,q)),singleton:v.count===1?v.ids[0]:null}]))}])),context:c};logs.push(log);
 if(er.length&&a.strict.count&&er.every(j=>pop(a.strict.projection[j])===1)&&!witnesses.erased)witnesses.erased=log;
 if(b.mode==="observed-invalid"&&c[6]&&!witnesses.invalid)witnesses.invalid=log;
 if(b.mode==="mixed"&&a.total1.count&&!a.total1.ids.includes(id(b.truth,7))&&!witnesses.mixedWrong)witnesses.mixedWrong=log;
}
contexts.push({context:Array(8).fill(2)});assert(!audit.oracleErrors&&!audit.monotoneErrors&&!audit.emittedSupportErrors&&audit.captures===audit.exact,"wave mismatch");
return {hardResults,audit,summaries,witnesses,contexts,logs};
}
module.exports=inference73;