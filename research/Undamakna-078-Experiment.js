function experiment78(){
const N=2401,mod=x=>(x%7+7)%7,vec=k=>[Math.floor(k/343),Math.floor(k/49)%7,Math.floor(k/7)%7,k%7],id=x=>x.reduce((s,v)=>7*s+v,0),all=Array.from({length:N},(_,k)=>vec(k)),dot=(a,x)=>mod(a.reduce((s,v,i)=>s+v*x[i],0)),eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),assert=(x,m)=>{if(!x)throw Error(m)},inv=[0,1,4,5,2,3,6],has=(m,v)=>Boolean(m&(1<<v));
const basis=Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>Number(i===j))),V=Array.from({length:7},(_,t)=>[1,t,mod(t*t),mod(t*t*t)]);
function elim(rows){let a=rows.map(r=>r.slice()),r=0,pivots=[];for(let j=0;j<(a[0]?.length??0)&&r<a.length;j++){let p=a.findIndex((v,i)=>i>=r&&v[j]);if(p<0)continue;[a[p],a[r]]=[a[r],a[p]];a[r]=a[r].map(v=>mod(v*inv[a[r][j]]));for(let i=0;i<a.length;i++)if(i!==r){let c=a[i][j];a[i]=a[i].map((v,k)=>mod(v-c*a[r][k]))}pivots.push(j);r++}return {rank:r,a,pivots}}
const rank=a=>elim(a).rank;
function choose(a,n){if(n===0)return [[]];return a.flatMap((v,i)=>choose(a.slice(i+1),n-1).map(r=>[v,...r]))}
const indices=n=>Array.from({length:n},(_,i)=>i),hc={weights6:{},weights7:{},fourSubsetChecks:0,rankFailures:0};
for(let k=1;k<N;k++)for(let n of [6,7]){let w=V.slice(0,n).filter(a=>dot(a,all[k])!==0).length,H=hc["weights"+n];H[w]=(H[w]??0)+1}
for(let inds of choose(indices(7),4)){hc.fourSubsetChecks++;hc.rankFailures+=rank(inds.map(i=>V[i]))!==4}
assert(Math.min(...Object.keys(hc.weights6).map(Number))===3&&Math.min(...Object.keys(hc.weights7).map(Number))===4&&!hc.rankFailures,"distance");
let audit={freshCaptures:0,absentSlots:0,thresholdErrors:0,candidateTrials:0,oracleChecks:0,oracleErrors:0,premiseChecks:0,premiseErrors:0,inPremiseWrong:0,rankChecks:0,rankErrors:0,adaptiveRejected:0,adaptiveRankErrors:0,nestingChecks:0,nestingErrors:0};
let seed=78031,state=seed,rnd=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/2**32),ri=n=>Math.floor(n*rnd()),row=()=>Array.from({length:4},()=>ri(7)),other=v=>mod(v+1+ri(6));
function capture(mask){let means=Array.from({length:7},(_,j)=>{let g=.55+.4*rnd();return Array.from({length:6},()=> (has(mask,j)?g:0)+.16*(rnd()-.5)).reduce((a,b)=>a+b,0)/6});let decoded=means.reduce((m,v,j)=>m|(v>.3?1<<j:0),0);audit.freshCaptures++;audit.thresholdErrors+=decoded!==mask;return {mask,decoded,means}}
function scores(rows,S){return all.map(x=>rows.reduce((n,a,j)=>n+Number(S[j]!==null&&!has(S[j],dot(a,x))),0))}
function lagrange(inds,vals,x){let z=0;for(let i=0;i<4;i++){let term=vals[i];for(let j=0;j<4;j++)if(i!==j)term=mod(term*mod(x-inds[j])*inv[mod(inds[i]-inds[j])]);z=mod(z+term)}return z}
let modes=["random4","adaptive4","adaptive4bad","coded6clean","coded6single","coded7singleErase","coded7doubleErase","coded7substituted","coded7soft"],logs=[],summaries=Object.fromEntries(modes.map(m=>[m,{cases:0,rankHist:[0,0,0,0,0],exact:{correct:0,wrong:0,empty:0,ambiguous:0,retained:0},radius1:{correct:0,wrong:0,empty:0,ambiguous:0,retained:0}}]));
function oracle(rows,S,cap){let known=indices(rows.length).filter(j=>S[j]!==null),out=[];
 // For the structured rows, enumerate all four witnessed values, interpolate, then independently test all supports. For arbitrary rows enumerate the affine scalar assignments directly via repeated addition.
 if(rows.length>=6&&known.length>=4+cap){let seen=new Set();for(let inds of choose(known,4)){let values=inds.map(j=>indices(7).filter(v=>has(S[j],v)));function go(v){if(v.length===4){let evals=indices(rows.length).map(t=>lagrange(inds,v,t)),miss=known.filter(j=>!has(S[j],evals[j])).length;if(miss<=cap){let candidates=all.filter(x=>[0,1,2,3].every(t=>dot(V[t],x)===evals[t]));assert(candidates.length===1,"interpolation inverse");seen.add(id(candidates[0]))}return}for(let p of values[v.length])go([...v,p])}go([])}return [...seen].sort((a,b)=>a-b)}
 for(let k=0;k<N;k++){let n=0;for(let j of known){let v=0;for(let h=0;h<4;h++)for(let q=0;q<rows[j][h];q++)v=(v+all[k][h])%7;if(!has(S[j],v))n++}if(n<=cap)out.push(k)}return out
}
function classify(F,k,s){s.retained+=F.includes(k);s.correct+=F.length===1&&F[0]===k;s.wrong+=F.length===1&&F[0]!==k;s.empty+=!F.length;s.ambiguous+=F.length>1}
for(let t=0;t<40;t++){let x=row(),k=id(x),y=row();if(id(y)===k)y[0]=mod(y[0]+1);let alt=id(y),random=Array.from({length:4},row),good=[];for(let a of [...random,...basis]){if(good.length===4)break;if(rank([...good,a])>good.length)good.push(a);else audit.adaptiveRejected++}audit.adaptiveRankErrors+=rank(good)!==4;
 for(let mode of modes){let rows=mode==="random4"?random:mode.startsWith("adaptive")?good:V.slice(0,mode.startsWith("coded6")?6:7),values=rows.map(a=>dot(a,mode==="coded7substituted"?y:x)),erased=-1,changed=[];
 if(mode==="adaptive4bad"||mode==="coded6single"){changed=[ri(rows.length)];values[changed[0]]=other(values[changed[0]])}
 if(mode==="coded7singleErase"){erased=ri(7);changed=[(erased+1+ri(6))%7];values[changed[0]]=other(values[changed[0]])}
 if(mode==="coded7doubleErase"){erased=ri(7);let a=(erased+1+ri(6))%7,b=indices(7).filter(j=>j!==a&&j!==erased);changed=[a,b[ri(b.length)]];for(let j of changed)values[j]=other(values[j])}
 let captures=values.map((v,j)=>{if(j===erased){audit.absentSlots++;return null}return capture((1<<v)|(mode==="coded7soft"?1<<other(v):0))}),S=captures.map(c=>c===null?null:c.decoded),sc=scores(rows,S);audit.candidateTrials+=N;let f=[0,1].map(cap=>indices(N).filter(j=>sc[j]<=cap)),R=rank(rows.filter((_,j)=>j!==erased));audit.nestingChecks++;audit.nestingErrors+=!f[0].every(q=>f[1].includes(q));let z=summaries[mode];z.cases++;z.rankHist[R]++;
 for(let cap of [0,1]){let ref=oracle(rows,S,cap);audit.oracleChecks++;audit.oracleErrors+=!eq(ref,f[cap]);let premise=sc[k]<=cap; audit.premiseChecks++;audit.premiseErrors+=(f[cap].includes(k)!==premise);audit.inPremiseWrong+=premise&&f[cap].length===1&&f[cap][0]!==k;classify(f[cap],k,z[cap===0?"exact":"radius1"])}
 if(mode!=="coded7soft"){let aug=rank(rows.flatMap((a,j)=>j===erased?[]:[[...a,values[j]]]));audit.rankChecks++;audit.rankErrors+=f[0].length!==(aug===R?7**(4-R):0)}
 logs.push({t,mode,k,alt,rows,values,erased,changed,captures,supports:S,rank:R,exact:f[0],radius1:f[1],truthMisses:sc[k]});
 }
}
// Construct minimum-distance counterexamples. Erase one distinguishing coordinate, replace two of the remaining three by the alternate; remaining conflict is one.
let hard=[],d=indices(N).find(k=>k>0&&V.filter(a=>dot(a,all[k])!==0).length===4);
let diff=V.map(a=>dot(a,all[d])),D=indices(7).filter(j=>diff[j]!==0);
for(let erase of D)for(let rep of choose(D.filter(j=>j!==erase),2)){let S=indices(7).map(j=>j===erase?null:1<<(rep.includes(j)?diff[j]:0)),sc=scores(V,S),F=indices(N).filter(k=>sc[k]<=1);hard.push({erase,rep,alternate:d,supports:S,radius1:F,truthMisses:sc[0]});assert(eq(F,[d])&&sc[0]===2,"constructed false singleton")}
assert(!audit.thresholdErrors&&!audit.oracleErrors&&!audit.premiseErrors&&!audit.inPremiseWrong&&!audit.rankErrors&&!audit.adaptiveRankErrors&&!audit.nestingErrors,"regression");
return {seed,audit,hardDistance:hc,hardCounterexamples:hard,summaries,logs};
}
module.exports=experiment78;
