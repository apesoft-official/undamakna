'use strict';
function erasure70(signal){
const range=n=>Array.from({length:n},(_,i)=>i),eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),assert=(v,m)=>{if(!v)throw Error(m)},pop=x=>{let n=0;while(x){n+=x&1;x>>>=1}return n},INF=1000,mask=a=>a.reduce((n,x)=>n|(1<<x),0),bits=(m,n)=>range(n).filter(i=>(m>>i)&1);
function solve(A,K,E){
 const n=A.length,P=A[0].length,rows=[];
 for(let h=0;h<(1<<n);h++)if(pop(h)<=E){
  const allowed=(j,p)=>((h>>j)&1)||A[j][p].length, F=range(n).map(()=>Array(P).fill(INF)),B=range(n).map(()=>Array(P).fill(INF)),D=range(n).map(()=>range(P).map(()=>Array(K+1).fill(0)));
  for(let p=0;p<P;p++){if(allowed(0,p)){F[0][p]=0;D[0][p][0]=1}if(allowed(n-1,p))B[n-1][p]=0}
  for(let j=1;j<n;j++)for(let p=0;p<P;p++)if(allowed(j,p))for(let q=0;q<P;q++){let c=Number(p!==q);F[j][p]=Math.min(F[j][p],F[j-1][q]+c);for(let k=c;k<=K;k++)D[j][p][k]+=D[j-1][q][k-c]}
  for(let j=n-2;j>=0;j--)for(let p=0;p<P;p++)if(allowed(j,p))for(let q=0;q<P;q++)B[j][p]=Math.min(B[j][p],B[j+1][q]+Number(p!==q));
  let count=D[n-1].flat().reduce((a,b)=>a+b,0),policies=range(n).map(j=>mask(range(P).filter(p=>F[j][p]+B[j][p]<=K))),sources=range(n).map(j=>(h>>j)&1?0:bits(policies[j],P).reduce((a,p)=>a|mask(A[j][p]),0));
  rows.push({h,count,policies,sources});
 }return rows;
}
function oracle(A,K,E){
 const n=A.length,P=A[0].length,rows=range(1<<n).filter(h=>pop(h)<=E).map(h=>({h,count:0,policies:Array(n).fill(0),sources:Array(n).fill(0)}));let path=[],visited=0,assignments=0;
 function rec(j,k,missing){if(j===n){visited++;for(let r of rows)if((r.h&missing)===missing){r.count++;assignments++;for(let t=0;t<n;t++){r.policies[t]|=1<<path[t];if(!((r.h>>t)&1))r.sources[t]|=mask(A[t][path[t]])}}return}
  for(let p=0;p<P;p++){let c=j?Number(p!==path[j-1]):0,miss=missing|(A[j][p].length?0:1<<j);if(k+c>K||pop(miss)>E)continue;path.push(p);rec(j+1,k+c,miss);path.pop()}}
 rec(0,0,0);return {rows,visited,assignments};
}
function aggregate(rows,n,E,minimal){
 let R=rows.filter(r=>r.count&&pop(r.h)<=E),min=R.length?Math.min(...R.map(r=>pop(r.h))):null;if(minimal&&R.length)R=R.filter(r=>pop(r.h)===min);
 let possible=0,forced=R.length?(1<<n)-1:0,sources=Array(n).fill(0),policies=Array(n).fill(0),count=0;
 for(let r of R){possible|=r.h;forced&=r.h;count+=r.count;r.sources.forEach((v,j)=>sources[j]|=v);r.policies.forEach((v,j)=>policies[j]|=v)}
 return {count,min,masks:R.map(r=>r.h),possible,forced,sources,policies};
}
const tiny={inputs:0,capCases:0,maskCases:0,paths:0,assignments:0,errors:0};for(let a=0;a<8;a++)for(let b=0;b<8;b++)for(let c=0;c<8;c++){let A=[a,b,c].map((m,j)=>range(3).map(p=>(m>>p)&1?[p,(p+j+1)%4]:[]));tiny.inputs++;for(let K=0;K<=2;K++){let x=solve(A,K,2),y=oracle(A,K,2);tiny.capCases++;tiny.maskCases+=x.length;tiny.paths+=y.visited;tiny.assignments+=y.assignments;tiny.errors+=Number(!eq(x,y.rows))}}assert(!tiny.errors,"tiny mismatch");
let audit={batches:0,maskCases:0,paths:0,assignments:0,oracleErrors:0,incidenceChecks:0,incidenceErrors:0,monotoneChecks:0,monotoneErrors:0,trace:0,exact:0},logs=[],counterexamples={};
const allmodes=["local","strict","min1","cap1","min2","cap2"],metric=()=>({batches:0,emptyBatches:0,messages:0,clean:0,contaminated:0,cleanSupported:0,cleanCorrect:0,cleanFalseUnique:0,cleanAbstained:0,cleanConflict:0,contaminatedAsserted:0,contaminatedOriginalCorrect:0,contaminatedFalseUnique:0,forcedClean:0,forcedBad:0,possibleClean:0,possibleBad:0,conditionalFalseUnique:0,conditionalCorrect:0,worldRetained:0,explanations:0});
let summaries=Object.fromEntries(["clean","one-width","two-width","substitution","three-change"].map(m=>[m,Object.fromEntries(allmodes.map(x=>[x,metric()]))]));
function add(z,b,r,isLocal=false){z.batches++;z.emptyBatches+=Number(!r.count);z.explanations+=r.count;let actual=mask(b.bad),valid=b.cuts.length<=2&&b.messages.every((m,j)=>m.contaminated||m.by[b.path[j]].includes(m.i));z.worldRetained+=Number(!isLocal&&valid&&r.masks.includes(actual));
 for(let j=0;j<6;j++){let m=b.messages[j],bad=m.contaminated,s=r.sources[j],forced=Boolean(r.forced&(1<<j)),possible=Boolean(r.possible&(1<<j)),single=pop(s)===1,hit=Boolean(s&(1<<m.i)),assertion=single&&!possible;z.messages++;z.conditionalCorrect+=Number(single&&hit);z.conditionalFalseUnique+=Number(single&&!hit);
 if(bad){z.contaminated++;z.forcedBad+=Number(forced);z.possibleBad+=Number(possible);z.contaminatedAsserted+=Number(assertion);z.contaminatedOriginalCorrect+=Number(assertion&&hit);z.contaminatedFalseUnique+=Number(assertion&&!hit)}
 else{z.clean++;z.forcedClean+=Number(forced);z.possibleClean+=Number(possible);z.cleanSupported+=Number(hit);z.cleanCorrect+=Number(assertion&&hit);z.cleanFalseUnique+=Number(assertion&&!hit);z.cleanAbstained+=Number(!assertion);z.cleanConflict+=Number(!s&&!possible)}
 }
}
for(let b of signal.batches){let A=b.messages.map(m=>m.by),x=solve(A,2,2),y=oracle(A,2,2);audit.batches++;audit.maskCases+=x.length;audit.paths+=y.visited;audit.assignments+=y.assignments;audit.oracleErrors+=Number(!eq(x,y.rows));
 for(let m of b.messages){audit.trace+=m.obs.length;audit.exact+=m.exact;for(let p=0;p<6;p++)for(let i=0;i<8;i++){let a=m.F[i].some(v=>v.every((z,j)=>z<=signal.policies[p].budgets[i][j]));audit.incidenceChecks++;audit.incidenceErrors+=Number(a!==m.by[p].includes(i))}}
 let local={count:1,min:null,masks:[],possible:0,forced:0,sources:b.messages.map(m=>mask(m.free)),policies:[]},r={local,strict:aggregate(x,6,0,false),min1:aggregate(x,6,1,true),cap1:aggregate(x,6,1,false),min2:aggregate(x,6,2,true),cap2:aggregate(x,6,2,false)};
 for(let j=0;j<6;j++){audit.monotoneChecks+=2;audit.monotoneErrors+=Number((r.strict.sources[j]&r.cap1.sources[j])!==r.strict.sources[j])+Number((r.cap1.sources[j]&r.cap2.sources[j])!==r.cap1.sources[j])}
 for(let name of allmodes)add(summaries[b.mode][name],b,r[name],name==="local");
 let truth=b.messages.map(m=>m.i),base={mode:b.mode,t:b.t,bad:b.bad,cuts:b.cuts,truth,emitted:b.messages.map(m=>m.emit)};
 if(!counterexamples.rescue&&!r.strict.count&&r.min1.count&&b.messages.some((m,j)=>!m.contaminated&&pop(r.min1.sources[j])===1&&(r.min1.sources[j]&(1<<m.i))&&!(r.min1.possible&(1<<j))))counterexamples.rescue={...base,min1:r.min1};
 if(!counterexamples.hidden&&b.mode==="substitution"&&r.min1.count&&b.bad.some(j=>pop(r.min1.sources[j])===1&&!(r.min1.sources[j]&(1<<truth[j]))&&!(r.min1.possible&(1<<j))))counterexamples.hidden={...base,min1:r.min1,cap1:r.cap1};
 if(!counterexamples.vacuity&&r.strict.count&&r.cap1.possible===63)counterexamples.vacuity={...base,strict:r.strict,cap1:r.cap1};
 if(!counterexamples.overcap&&b.mode==="two-width"&&!r.cap1.count&&r.min2.count)counterexamples.overcap={...base,min2:r.min2};
 logs.push({...base,path:b.path,rows:x,results:r});
}
assert(!audit.oracleErrors&&!audit.incidenceErrors&&!audit.monotoneErrors,"actual regression");
let contexts=logs.map(l=>{let a=l.results.strict,b=l.results.cap1,m=l.results.min1,c=l.results.cap2;return {mode:l.mode,t:l.t,context:[Number(a.count>0),Number(b.count>0),b.count?Number(b.forced>0):2,b.count?Number((b.possible&~b.forced)!==0):2,b.count?Number(b.possible===63):2,m.count?Number(m.min===1):2,Number(c.count>0&&!b.count),b.count?Number(b.sources.some((s,j)=>pop(s)===1&&!(b.possible&(1<<j)))):2]}});contexts.push({context:Array(8).fill(2)});
return {tiny,audit,summaries,counterexamples,contexts,logs};
}
module.exports=erasure70;