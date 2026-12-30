'use strict';
function experiment69(signal){
 const N=6,P=6,INF=1e9,eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),assert=(x,m)=>{if(!x)throw Error(m)},range=n=>Array.from({length:n},(_,i)=>i),union=a=>[...new Set(a.flat())].sort((a,b)=>a-b),matrix=(n,p,v)=>range(n).map(()=>Array(p).fill(v)),change=(p,q)=>Number(p!==q);
 function solve(A){
  let n=A.length,p=A[0].length,F=matrix(n,p,INF),B=matrix(n,p,INF),D=range(n).map(()=>range(p).map(()=>Array(n).fill(0)));
  for(let q=0;q<p;q++)if(A[0][q].length){F[0][q]=0;D[0][q][0]=1}
  for(let j=1;j<n;j++)for(let q=0;q<p;q++)if(A[j][q].length)for(let r=0;r<p;r++){
   let c=change(r,q);F[j][q]=Math.min(F[j][q],F[j-1][r]+c);for(let k=c;k<n;k++)D[j][q][k]+=D[j-1][r][k-c];
  }
  for(let q=0;q<p;q++)if(A[n-1][q].length)B[n-1][q]=0;
  for(let j=n-2;j>=0;j--)for(let q=0;q<p;q++)if(A[j][q].length)for(let r=0;r<p;r++)B[j][q]=Math.min(B[j][q],B[j+1][r]+change(q,r));
  let min=Math.min(...F[n-1]),hist=range(n).map(k=>D[n-1].reduce((a,x)=>a+x[k],0)),bounds=[];
  for(let k=0;k<n;k++){
   let policies=range(n).map(j=>range(p).filter(q=>F[j][q]+B[j][q]<=k)),sources=policies.map((qs,j)=>union(qs.map(q=>A[j][q]))),edges=range(n-1).map(j=>{let z=[];for(let q=0;q<p;q++)for(let r=0;r<p;r++)if(F[j][q]+change(q,r)+B[j+1][r]<=k)z.push(q*p+r);return z}),counts=hist.slice(0,k+1).reduce((a,b)=>a+b,0);
   bounds.push({k,count:counts,policies,sources,edges,possibleCuts:edges.flatMap((e,j)=>e.some(x=>Math.floor(x/p)!==x%p)?[j+1]:[]),forcedCuts:edges.flatMap((e,j)=>e.length&&e.every(x=>Math.floor(x/p)!==x%p)?[j+1]:[])});
  }return {min:min>=INF?null:min,hist,bounds};
 }
 function oracle(A,tuples=false){let n=A.length,p=A[0].length,by=range(n).map(()=>({count:0,policies:range(n).map(()=>new Set()),sources:range(n).map(()=>new Set()),edges:range(n-1).map(()=>new Set()),tuples:new Set()})),visited=0,path=[];
  function walk(j,k){if(j===n){let x=by[k];visited++;x.count++;path.forEach((q,l)=>{x.policies[l].add(q);A[l][q].forEach(i=>x.sources[l].add(i));if(l)x.edges[l-1].add(path[l-1]*p+q)});if(tuples){let t=[];function product(l){if(l===n){x.tuples.add(t.join(','));return}for(let i of A[l][path[l]]){t.push(i);product(l+1);t.pop()}}product(0)}return}
   for(let q=0;q<p;q++)if(A[j][q].length){let c=j?change(path[j-1],q):0;path.push(q);walk(j+1,k+c);path.pop()}}
  walk(0,0);let hist=by.map(x=>x.count),bounds=range(n).map(k=>{let z=by.slice(0,k+1),join=(key,j)=>union(z.map(x=>[...x[key][j]])),policies=range(n).map(j=>join("policies",j)),sources=range(n).map(j=>join("sources",j)),edges=range(n-1).map(j=>join("edges",j));return {k,count:z.reduce((a,x)=>a+x.count,0),policies,sources,edges,possibleCuts:edges.flatMap((e,j)=>e.some(x=>Math.floor(x/p)!==x%p)?[j+1]:[]),forcedCuts:edges.flatMap((e,j)=>e.length&&e.every(x=>Math.floor(x/p)!==x%p)?[j+1]:[])}});
  let min=hist.findIndex(x=>x),tupleCounts=tuples?range(n).map(k=>new Set(by.slice(0,k+1).flatMap(x=>[...x.tuples])).size):null;
  return {min:min===-1?null:min,hist,bounds,visited,tupleCounts};}
 // Independent tuple-first DP: constrain each position to one source, solve a different recurrence.
 function tupleFirst(A,ind){let n=A.length,counts=Array(n).fill(0),tested=0,tuple=[],p=A[0].length;
  function walk(j){if(j<n){for(let i of ind[j]){tuple.push(i);walk(j+1);tuple.pop()}return}tested++;let prev=range(p).map(q=>A[0][q].includes(tuple[0])?0:INF);for(let l=1;l<n;l++)prev=range(p).map(q=>A[l][q].includes(tuple[l])?Math.min(...prev.map((v,r)=>v+change(r,q))):INF);let min=Math.min(...prev);for(let k=min;k<n;k++)counts[k]++}
  walk(0);return {counts,tested};}
 let small={cases:0,bounds:0,errors:0,paths:0};for(let a=0;a<8;a++)for(let b=0;b<8;b++)for(let c=0;c<8;c++){let A=[a,b,c].map((mask,j)=>range(3).map(q=>(mask>>q)&1?[q,(q+j+1)%4]:[])),x=solve(A),y=oracle(A);small.cases++;small.bounds+=3;small.paths+=y.visited;small.errors+=Number(!eq(x,{min:y.min,hist:y.hist,bounds:y.bounds}))}
 assert(!small.errors,"small exhaustive oracle");
 const metric=()=>({messages:0,truth:0,uniqueCorrect:0,falseUnique:0,ambiguous:0,conflict:0,policyTruth:0,policyUniqueCorrect:0,paths:0,exactPathRetained:0,batches:0,cutTP:0,cutFP:0,cutFN:0,possibleCutMiss:0,unmodeledTruth:0});
 function add(z,b,bound){z.batches++;z.paths+=bound.count;let retain=b.messages.every((m,j)=>bound.policies[j].includes(b.path[j])&&m.by[b.path[j]].includes(m.i))&&b.cuts.length<=bound.k;z.exactPathRetained+=Number(retain);for(let j=0;j<b.messages.length;j++){let m=b.messages[j],a=bound.sources[j],p=bound.policies[j];z.messages++;z.truth+=Number(a.includes(m.i));z.uniqueCorrect+=Number(a.length===1&&a[0]===m.i);z.falseUnique+=Number(a.length===1&&a[0]!==m.i);z.ambiguous+=Number(a.length>1);z.conflict+=Number(!a.length);z.policyTruth+=Number(p.includes(b.path[j]));z.policyUniqueCorrect+=Number(p.length===1&&p[0]===b.path[j]);z.unmodeledTruth+=Number(!m.by[b.path[j]].includes(m.i))}
  z.cutTP+=bound.forcedCuts.filter(x=>b.cuts.includes(x)).length;z.cutFP+=bound.forcedCuts.filter(x=>!b.cuts.includes(x)).length;z.cutFN+=b.cuts.filter(x=>!bound.forcedCuts.includes(x)).length;z.possibleCutMiss+=b.cuts.filter(x=>!bound.possibleCuts.includes(x)).length;
 }
 let audit={batches:0,bounds:0,pathEnumeration:0,oracleErrors:0,incidenceChecks:0,incidenceErrors:0,monotoneChecks:0,monotoneErrors:0,tupleBatches:0,tupleCandidates:0,tupleErrors:0,projectionProductExcess:0,supportTraces:0,supportExact:0},logs=[],counterexamples={},tupleModes={};
 for(let b of signal.batches){let A=b.messages.map(m=>m.by);for(let m of b.messages){audit.supportTraces+=m.obs.length;audit.supportExact+=m.exact;for(let p=0;p<P;p++)for(let i=0;i<8;i++){let a=m.F[i].some(x=>x.every((v,k)=>v<=signal.policies[p].budgets[i][k]));audit.incidenceChecks++;audit.incidenceErrors+=Number(a!==m.by[p].includes(i))}}
  let x=solve(A),ind=x.bounds[N-1].sources,prod=ind.reduce((a,v)=>a*v.length,1),testTuple=(tupleModes[b.mode]??0)<8&&prod<=4096,y=oracle(A,testTuple);audit.batches++;audit.bounds+=N;audit.pathEnumeration+=y.visited;audit.oracleErrors+=Number(!eq(x,{min:y.min,hist:y.hist,bounds:y.bounds}));
  for(let k=1;k<N;k++)for(let j=0;j<N;j++){audit.monotoneChecks++;audit.monotoneErrors+=Number(!x.bounds[k-1].sources[j].every(i=>x.bounds[k].sources[j].includes(i)))}
  let tuples=null;if(testTuple){let t=tupleFirst(A,ind);audit.tupleBatches++;tupleModes[b.mode]=(tupleModes[b.mode]??0)+1;audit.tupleCandidates+=t.tested;audit.tupleErrors+=Number(!eq(t.counts,y.tupleCounts));let projectionProducts=x.bounds.map(z=>z.sources.reduce((a,v)=>a*v.length,1));let excess=projectionProducts.map((v,k)=>v-t.counts[k]);assert(excess.every(v=>v>=0),"tuple subset");audit.projectionProductExcess+=excess.reduce((a,v)=>a+v,0);tuples={...t,projectionProducts,excess};if(excess.some(v=>v>0)&&!counterexamples.tuple)counterexamples.tuple={mode:b.mode,t:b.t,phase:b.phase,tuples}}
  let fixed=x.bounds[0],min=x.bounds[x.min??0],robust=x.bounds[2],free=x.bounds[N-1];
  if(!counterexamples.fixed&&b.cuts.length&&fixed.sources.some((s,j)=>!s.includes(b.messages[j].i))&&robust.sources.every((s,j)=>s.includes(b.messages[j].i)))counterexamples.fixed={mode:b.mode,t:b.t,phase:b.phase,path:b.path,truth:b.messages.map(m=>m.i),fixed:fixed.sources,robust:robust.sources,minimum:x.min};
  if(!counterexamples.parsimony&&min.sources.some((s,j)=>s.length===1&&s[0]!==b.messages[j].i)&&robust.sources.every((s,j)=>s.includes(b.messages[j].i)))counterexamples.parsimony={mode:b.mode,t:b.t,phase:b.phase,truth:b.messages.map(m=>m.i),path:b.path,minimum:x.min,minSources:min.sources,robust:robust.sources};
  logs.push({mode:b.mode,phase:b.phase,t:b.t,path:b.path,cuts:b.cuts,truth:b.messages.map(m=>m.i),result:x,tuples});
 }
 assert(!audit.oracleErrors&&!audit.incidenceErrors&&!audit.monotoneErrors&&!audit.tupleErrors,"regression");
 // Predeclared training rule: smallest K with no missing true source in calibration for stable/1/2-change.
 const calibration=range(N).map(k=>{let z=metric();for(let i=0;i<logs.length;i++){let l=logs[i];if(l.phase==="calibration"&&["stable","one-change","two-change"].includes(l.mode))add(z,signal.batches[i],l.result.bounds[k])}return z});
 let chosen=calibration.findIndex(z=>z.truth===z.messages);assert(chosen>=0,"calibration no feasible bound");
 let summaries=[];for(let mode of ["stable","one-change","two-change","three-change","out-width"])for(let phase of ["calibration","holdout"]){let z={mode,phase,bounds:range(N).map(()=>metric()),parsimony:metric(),calibrated:metric(),local:{messages:0,truth:0,uniqueCorrect:0,falseUnique:0,ambiguous:0,conflict:0}};for(let i=0;i<logs.length;i++){let l=logs[i],b=signal.batches[i];if(l.mode!==mode||l.phase!==phase)continue;for(let k=0;k<N;k++)add(z.bounds[k],b,l.result.bounds[k]);add(z.parsimony,b,l.result.bounds[l.result.min??0]);add(z.calibrated,b,l.result.bounds[chosen]);for(let m of b.messages){let a=m.free;z.local.messages++;z.local.truth+=Number(a.includes(m.i));z.local.uniqueCorrect+=Number(a.length===1&&a[0]===m.i);z.local.falseUnique+=Number(a.length===1&&a[0]!==m.i);z.local.ambiguous+=Number(a.length>1);z.local.conflict+=Number(!a.length)}}summaries.push(z)}
 // Scope predicates: bound K=0 feasible, K=2 feasible, K=2 has forced cut, K=2 has possible but not forced cut, forced cut at slot 3, K=2 any unique source, greater than fixed coverage, minimum>0; no-pulse/no-context unknown.
 let contexts=logs.map(l=>{let a=l.result.bounds[0],b=l.result.bounds[2];return {mode:l.mode,phase:l.phase,t:l.t,context:[Number(a.count>0),Number(b.count>0),b.count?Number(b.forcedCuts.length>0):2,b.count?Number(b.possibleCuts.length>b.forcedCuts.length):2,b.count?Number(b.forcedCuts.includes(3)):2,b.count?Number(b.sources.some(s=>s.length===1)):2,Number(b.sources.some((s,j)=>s.length>a.sources[j].length)),l.result.min===null?2:Number(l.result.min>0)]}});contexts.push({context:Array(8).fill(2)});
 return {small,audit,tupleModes,calibration,chosen,summaries,counterexamples,contexts,logs};
}
module.exports=experiment69;