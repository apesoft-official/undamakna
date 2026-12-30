function experiment75(replay){
const q=7,N=2401,ix=[0,1,2,3,4,5],assert=(x,m)=>{if(!x)throw Error(m)},eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),has=(s,x)=>(s&(1<<x))!==0,pop=s=>s.toString(2).replace(/0/g,"").length;
const digits=k=>[Math.floor(k/343),Math.floor(k/49)%7,Math.floor(k/7)%7,k%7],code=x=>[...x,x.reduce((a,b)=>a+b,0)%7,x.reduce((a,b,j)=>a+(j+1)*b,0)%7],all=Array.from({length:N},(_,k)=>code(digits(k))),id=x=>x.reduce((a,b)=>7*a+b,0);
let seed=75031,state=seed,rand=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/2**32),ri=(a,b)=>a+Math.floor(rand()*(b-a+1)),other=v=>(v+ri(1,6))%7;
function pick(a,n){let b=a.slice();for(let i=0;i<n;i++){let j=ri(i,b.length-1);[b[i],b[j]]=[b[j],b[i]]}return b.slice(0,n)}
function capture(mask){let gains=Array.from({length:7},()=>.55+.4*rand()),samples=Array.from({length:7},(_,j)=>Array.from({length:6},()=>((has(mask,j)?gains[j]:0)+(rand()-.5)*.16))),measured=samples.reduce((m,x,j)=>m|(x.reduce((a,b)=>a+b,0)/6>.3?1<<j:0),0);return {mask,measured,samples}}
let source=[],audit={freshCaptures:0,observedSlots:0,absentSlots:0,thresholdErrors:0,intersectionErrors:0,oracleCases:0,oracleErrors:0,subsetChecks:0,subsetErrors:0,projectionChecks:0,projectionErrors:0,tupleTrials:0};
function batch(mode,t,cal){
 let truth=Array.from({length:4},()=>ri(0,6)),original=code(truth),emit=original.slice(),erased=pick(ix,mode==="coherent"?0:mode==="two-erasure"?2:1),keep=ix.filter(j=>!erased.includes(j)),flag=keep[ri(0,keep.length-1)],bad=[];
 if(mode==="aligned")bad=[flag];
 if(mode==="reversed")bad=pick(keep.filter(j=>j!==flag),1);
 if(mode==="two-error")bad=pick(keep,2);
 if(mode==="three-error")bad=pick(keep,3);
 if(mode==="two-erasure")bad=pick(keep,1);
 if(mode==="coherent"){emit=code([(truth[0]+ri(1,6))%7,...truth.slice(1)]);bad=ix.filter(j=>emit[j]!==original[j])}else for(let j of bad)emit[j]=other(emit[j]);
 let loss=mode==="support-loss"?pick(keep,2):[],captures=ix.map(j=>{
  if(erased.includes(j)){audit.absentSlots++;return null}
  audit.observedSlots++;let v=loss.includes(j)?other(emit[j]):emit[j],shared=rand()<(cal?.18:.38)?1<<other(v):0,m0=(1<<v)|shared,m1=m0;
  if(rand()<.25)m0|=1<<other(v);if(rand()<.25)m1|=1<<other(v);
  let a=capture(m0),b=capture(m1);audit.freshCaptures+=2;audit.thresholdErrors+=Number(a.measured!==m0)+Number(b.measured!==m1);audit.intersectionErrors+=Number((a.measured&b.measured)!==(m0&m1));return [a,b]
 });
 return {phase:cal?"calibration":"holdout",mode,t,truth,original,emit,erased,flag,bad,loss,captures,supports:captures.map(c=>c===null?null:c[0].measured&c[1].measured)}
}
for(let [m,n] of [["clean",48],["aligned",48],["reversed",24]])for(let t=0;t<n;t++)source.push(batch(m,t,true));
for(let m of ["clean","aligned","reversed","two-error","three-error","support-loss","two-erasure","coherent"])for(let t=0;t<30;t++)source.push(batch(m,t,false));
function scan(S,flag){
 let F=[[],[],[]],rank=[],best=Infinity,minimum=Infinity;
 for(let k=0;k<N;k++){let misses=ix.filter(j=>S[j]!==null&&!has(S[j],all[k][j])),n=misses.length;if(n>2)continue;for(let r=n;r<=2;r++)F[r].push(k);
 if(n<=1){let c=n?(misses[0]===flag?1:2):0;if(c<best){best=c;rank=[]}if(c===best)rank.push(k);minimum=Math.min(minimum,n)}}
 return {F,rank,best:Number.isFinite(best)?best:null,minimum:Number.isFinite(minimum)?minimum:null}
}
function oracle(S){
 let F=[[],[],[]];function visit(j,k,s,w,n){if(n>2)return;if(j===4){let m=n+Number(S[4]!==null&&!has(S[4],s))+Number(S[5]!==null&&!has(S[5],w));for(let r=m;r<=2;r++)F[r].push(k);return}for(let x=0;x<q;x++)visit(j+1,k*q+x,(s+x)%q,(w+(j+1)*x)%q,n+Number(S[j]!==null&&!has(S[j],x)))}visit(0,0,0,0,0);return F
}
const project=F=>{let P=Array(6).fill(0);for(let k of F)for(let j of ix)P[j]|=1<<all[k][j];return P};
const policies=["full0","full1","full2","rank","rank-amb0","rank-amb1","rank-amb2","rank-zero","rank-zero-amb1"];
function decisions(a,amb){let s=F=>F.length===1?F[0]:null,r=s(a.rank);return [s(a.F[0]),s(a.F[1]),s(a.F[2]),r,amb===0?r:null,amb<=1?r:null,amb<=2?r:null,a.minimum===0?r:null,a.minimum===0&&amb<=1?r:null]}
let logs=[],contexts=[],witnesses={},summaries={},stats=()=>({cases:0,decided:0,wrong:0,abstain:0}),blank=()=>({cases:0,within:0,retained:0,unique:0,wrong:0,empty:0,coordinates:0,wrongCoordinates:0,inContractWrong:0});
function group(k){return summaries[k]??=( {cases:0,actualMisses:{},families:[blank(),blank(),blank()],policies:Object.fromEntries(policies.map(p=>[p,stats()]))} )}
function examine(b){
 let S=b.supports,a=scan(S,b.flag),o=oracle(S),orig=b.original??b.code,k=id(b.truth),miss=ix.filter(j=>S[j]!==null&&!has(S[j],orig[j])).length,amb=S.filter(s=>s!==null&&pop(s)>1).length,P=a.F.map(project),D=decisions(a,amb),g=group(b.phase+"-"+b.mode);
 audit.oracleCases++;audit.tupleTrials+=N;audit.oracleErrors+=!eq(a.F,o);g.cases++;g.actualMisses[miss]=(g.actualMisses[miss]??0)+1;
 for(let r=0;r<3;r++){
  let f=a.F[r],z=g.families[r];z.cases++;z.within+=miss<=r;z.retained+=f.includes(k);z.unique+=f.length===1;z.wrong+=f.length===1&&f[0]!==k;z.empty+=!f.length;assert(f.includes(k)===(miss<=r),"contract retention");
  for(let j of ix){let forced=pop(P[r][j])===1,wrong=forced&&!has(P[r][j],orig[j]);z.coordinates+=forced;z.wrongCoordinates+=wrong;z.inContractWrong+=wrong&&miss<=r}
  if(r){audit.subsetChecks++;audit.subsetErrors+=a.F[r-1].some(x=>!f.includes(x));for(let j of ix){audit.projectionChecks++;audit.projectionErrors+=Number(a.F[r-1].length>0&&pop(P[r][j])===1&&P[r-1][j]!==P[r][j])}}
 }
 for(let i=0;i<policies.length;i++){let z=g.policies[policies[i]],v=D[i];z.cases++;z.decided+=v!==null;z.wrong+=v!==null&&v!==k;z.abstain+=v===null}
 const l={phase:b.phase,mode:b.mode,t:b.t,truth:b.truth,original:orig,supports:S,flag:b.flag,miss,amb,counts:a.F.map(f=>f.length),families:a.F,projections:P,rank:a.rank,best:a.best,decisions:D};
 logs.push(l);
 if(!witnesses.radiusLoss&&a.F[1].length===1&&a.F[2].length>1)witnesses.radiusLoss={phase:b.phase,mode:b.mode,t:b.t,counts:l.counts,truth:b.truth,supports:S};
 if(!witnesses.falseRank&&a.rank.length===1&&a.rank[0]!==k&&a.F[1].includes(k))witnesses.falseRank={phase:b.phase,mode:b.mode,t:b.t,truth:b.truth,supports:S,rank:a.rank,counts:l.counts};
 return l
}
for(let b of source)examine(b);
let calibration=Object.fromEntries(policies.map(p=>[p,stats()]));for(let [key,g] of Object.entries(summaries).filter(([k])=>k.startsWith("calibration-")))for(let p of policies)for(let a of Object.keys(calibration[p]))calibration[p][a]+=g.policies[p][a];
let eligible=policies.filter(p=>calibration[p].decided>=10&&20*calibration[p].wrong<=calibration[p].decided).sort((a,b)=>calibration[b].decided-calibration[a].decided||policies.indexOf(a)-policies.indexOf(b)),selected=eligible[0]??null;
let holdout={};for(let [key,g] of Object.entries(summaries).filter(([k])=>k.startsWith("holdout-")))holdout[key]=selected?g.policies[selected]:{cases:g.cases,decided:0,wrong:0,abstain:g.cases};
for(let b of replay)examine({...b,phase:"replay"});
assert(!audit.thresholdErrors&&!audit.intersectionErrors&&!audit.oracleErrors&&!audit.subsetErrors&&!audit.projectionErrors,"audit");
assert(Object.values(summaries).every(g=>g.families.every(f=>f.inContractWrong===0)),"conditional assertion");
return {seed,policies,audit,summaries,calibration,eligible,selected,holdout,witnesses,source,logs}
}
module.exports=experiment75;