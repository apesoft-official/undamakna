function asym67(cal){
const {shapes,settings,ss,frames,shared}=cal, cap=[2,2,2,2], key=JSON.stringify, eq=(a,b)=>key(a)===key(b), le=(a,b)=>a.every((x,i)=>x<=b[i]), plus=(a,b)=>a.map((x,i)=>x+b[i]), assert=(x,m)=>{if(!x)throw Error(m)}, zero=[0,0,0,0], S=[2,3,4];
function support(y,W){let c=[];for(let i=0;i<y.length;i++){let t=y[i],w=W[i],z=c.at(-1);if(z&&t<=z[0]+z[1])z[1]=Math.max(z[1],t+w-z[0]);else c.push([t,w])}return c}
function pareto(rows){let z=[...new Map(rows.map(x=>[x.v.join(','),x])).values()];return z.filter(x=>!z.some(y=>y!==x&&le(y.v,x.v)))}
const audit={oracleMaps:0,oracleEmissionAssignments:0,oracleOutputKeys:0,oraclePairs:0,oracleMismatch:0,localCalls:0,localSteps:0,stateVisits:0,matchingTransitions:0,witnessChecks:0,witnessErrors:0,calibrationWitnessChecks:0,calibrationWitnessErrors:0};
function witness(A,B,row,S){let va=[A.filter(x=>!row.a.y.includes(x)).length,row.a.y.filter(x=>!A.includes(x)).length],vb=[B.filter(x=>!row.b.y.includes(x)).length,row.b.y.filter(x=>!B.includes(x)).length];return eq([...va,...vb],row.v)&&A.length-va[0]>=2&&B.length-vb[0]>=2&&row.a.W.every(x=>S.includes(x))&&row.b.W.every(x=>S.includes(x))&&eq(support(row.a.y,row.a.W),row.C)&&eq(support(row.b.y,row.b.W),row.C)}

function local(A,B,S){audit.localCalls++;let M=Math.max(...S),as=new Set(A),bs=new Set(B),eligible=new Set(),ticks=new Set();for(let x of [...A,...B])for(let t=Math.max(0,x-cap[1]*M);t<=x+cap[1]*M;t++){eligible.add(t);for(let j=0;j<M;j++)ticks.add(t+j)}let ts=[...ticks].sort((a,b)=>a-b),dp=new Map([[0,{r:0,s:0,v:zero,a:null,b:null}]]),prev=null;
function opts(ideal,canInsert,remaining,d,e){let out=[];if(!ideal||d<cap[0])out.push([remaining,Number(ideal),0,0]);if(ideal||canInsert&&e<cap[1])for(let w of S)out.push([Math.max(remaining,w),0,Number(!ideal),w]);return out}
for(let t of ts){audit.localSteps++;let next=new Map();if(prev!==null&&t>prev+1)assert([...dp.values()].every(q=>q.r===0&&q.s===0),'unflushed gap');prev=t;let ai=as.has(t),bi=bs.has(t),can=eligible.has(t);for(let q of dp.values()){audit.stateVisits++;for(let x of opts(ai,can,q.r,q.v[0],q.v[1]))for(let y of opts(bi,can,q.s,q.v[2],q.v[3])){if(!!x[0]!==!!y[0])continue;let v=[q.v[0]+x[1],q.v[1]+x[2],q.v[2]+y[1],q.v[3]+y[2]],r=Math.max(0,x[0]-1),s=Math.max(0,y[0]-1);if(!le(v,cap)||A.length-v[0]<2||B.length-v[2]<2)continue;audit.matchingTransitions++;let z=((((r*M+s)*3+v[0])*3+v[1])*3+v[2])*3+v[3];if(!next.has(z))next.set(z,{r,s,v,a:x[3]?{t,w:x[3],prev:q.a}:q.a,b:y[3]?{t,w:y[3],prev:q.b}:q.b})}}dp=next;if(!dp.size)break}
function unpack(q){let y=[],W=[];for(;q;q=q.prev){y.push(q.t);W.push(q.w)}return {y:y.reverse(),W:W.reverse()}}
let rows=pareto([...dp.values()].filter(q=>q.r===0&&q.s===0).map(q=>{let a=unpack(q.a),b=unpack(q.b);return {v:q.v,A,B,a,b,C:support(a.y,a.W)}}));for(let row of rows){audit.witnessChecks++;audit.witnessErrors+=Number(!witness(A,B,row,S))}return rows}


// Full-window independent oracle: select deletion and insertion subsets, enumerate every width vector as a binary support mask.
function subset2(a){let z=[[]];for(let x of a)z.push([x]);for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++)z.push([a[i],a[j]]);return z}
function oracle(A,S,hi){let out=new Map(),extra=Array.from({length:hi+1},(_,i)=>i).filter(t=>!A.includes(t));for(let d of subset2(A)){let kept=A.filter(x=>!d.includes(x));if(kept.length<2)continue;for(let e of subset2(extra)){let y=[...kept,...e].sort((a,b)=>a-b),b=1<<(3*d.length+e.length);function visit(k,m){if(k===y.length){out.set(m,(out.get(m)||0)|b);audit.oracleEmissionAssignments++;return}for(let w of S)visit(k+1,m|(((1<<w)-1)<<y[k]))}visit(0,0)}}audit.oracleMaps++;audit.oracleOutputKeys+=out.size;return out}
function oracleFront(a,b){let costs=new Set();for(let [m,x]of a){let y=b.get(m);if(!y)continue;for(let i=0;i<9;i++)if(x&(1<<i))for(let j=0;j<9;j++)if(y&(1<<j))costs.add(i*9+j)}return pareto([...costs].map(k=>({v:[Math.floor(k/27),Math.floor(k/9)%3,Math.floor((k%9)/3),k%3]})))}
function ck(r){return r.map(x=>x.v.join('')).sort().join(',')}

function run(){
let sets=[[3,4,5],[3,5,7],[4,6,7],[3,4,6,7],[4,5,6],[3,7]],widths=[2,4],maps=sets.map(A=>oracle(A,widths,15)),oracleAsym=0,oracleAsymErrors=0,oracleFrontErrors=0,profiles=[];
for(let da=0;da<=2;da++)for(let ia=0;ia<=2;ia++)for(let db=0;db<=2;db++)for(let ib=0;ib<=2;ib++)profiles.push([da,ia,db,ib]);
for(let i=0;i<sets.length;i++)for(let j=0;j<sets.length;j++){let p=oracleFront(maps[i],maps[j]),q=local(sets[i],sets[j],widths);oracleFrontErrors+=Number(ck(p)!==ck(q));for(let b of profiles){oracleAsym++;oracleAsymErrors+=Number(p.some(x=>le(x.v,b))!==q.some(x=>le(x.v,b)))}}
audit.oraclePairs=sets.length**2;audit.oracleMismatch=oracleFrontErrors;
let pairs=[];for(let i=0;i<shapes.length;i++)for(let j=i+1;j<shapes.length;j++)pairs.push([i,j]);let memo=new Map();function get(A,B){let k=key([A,B]);if(!memo.has(k))memo.set(k,local(A,B,S));return memo.get(k)}
let g=pairs.map(([i,j])=>[0,1,2,3].map(k=>pareto(frames[i][k].flatMap(a=>frames[j][k].flatMap(b=>get(a.y,b.y).map(q=>({...q,setting:k,parameters:{a:{u:a.u.map(String),v:a.v.map(String)},b:{u:b.u.map(String),v:b.v.map(String)}}})))))));
function countvectors(n){let a=[];for(let x=0;x<=n;x++)for(let y=0;y<=n-x;y++)for(let z=0;z<=n-x-y;z++)a.push([x,y,z,n-x-y-z]);return a}
let cache=new Map(),scheduleLog=[],judgments=0,perProfile=profiles.map(b=>({budget:b,levels:[]})),policies=[['alternating-clean-double',shapes.map((_,i)=>i%2?[2,2]:[0,0])],['alternating-deletion-insertion',shapes.map((_,i)=>i%2?[0,2]:[2,0])],['ramp',shapes.map((_,i)=>[i%3,Math.floor(i/3)%3])]].map(([name,budgets])=>({name,budgets,levels:[]}));
function front(C,j){let k=C.join(',')+':'+j;if(cache.has(k))return cache.get(k);let t=C.findIndex(x=>x>0),ans;if(t<0)ans=[{v:zero,rows:[]}];else{let p=C.slice();p[t]--;ans=pareto(front(p,j).flatMap(x=>g[j][t].map(y=>({v:plus(x.v,y.v),rows:[...x.rows,y]}))).filter(x=>le(x.v,cap)))}cache.set(k,ans);return ans}
for(let n=0;n<=5;n++){
 let vectors=countvectors(n),scores=perProfile.map(()=>[]),ps=policies.map(()=>[]);
 for(let C of vectors){
  let fronts=pairs.map((_,j)=>front(C,j)),costs=fronts.map(q=>q.map(x=>x.v));scheduleLog.push({C,costs});
  for(let h=0;h<profiles.length;h++){let budget=profiles[h],cnt=costs.filter(v=>!v.some(x=>le(x,budget))).length;scores[h].push(cnt);judgments+=pairs.length}
  for(let h=0;h<policies.length;h++){let p=policies[h],cnt=costs.filter((v,j)=>!v.some(x=>le(x,[...p.budgets[pairs[j][0]],...p.budgets[pairs[j][1]]]))).length;ps[h].push(cnt);judgments+=pairs.length}
 }
 function level(a){let best=Math.max(...a);return {n,tested:vectors.length,best,optima:a.flatMap((v,i)=>v===best?[vectors[i]]:[]),complete:a.flatMap((v,i)=>v===pairs.length?[vectors[i]]:[])}}
 perProfile.forEach((p,h)=>p.levels.push(level(scores[h])));policies.forEach((p,h)=>p.levels.push(level(ps[h])));
}
for(let p of [...perProfile,...policies]){let l=p.levels.find(x=>x.complete.length);p.min=l?.n??null;p.chosen=l?.complete[0]??null}
let hist={};for(let p of perProfile)hist[p.min]=(hist[p.min]||0)+1;
// For a meaningful heterogeneous policy, certify every unresolved pair at its selected length-minus-one schedule.
let policy=policies[1],K=policy.chosen.flatMap((x,k)=>Array(x).fill(k)),Cprev=policy.chosen.slice();Cprev[Cprev.findIndex(x=>x>0)]--;
let counterexamples=[];for(let j=0;j<pairs.length;j++){let [i,k]=pairs[j],budget=[...policy.budgets[i],...policy.budgets[k]],q=front(Cprev,j).find(x=>le(x.v,budget));if(q){for(let z of q.rows){let rat=x=>x.map(BigInt),A=cal.vector(shapes[i],[ss[z.setting]],rat(z.parameters.a.u),rat(z.parameters.a.v))[0],B=cal.vector(shapes[k],[ss[z.setting]],rat(z.parameters.b.u),rat(z.parameters.b.v))[0];audit.calibrationWitnessChecks+=2;audit.calibrationWitnessErrors+=Number(!eq(A,z.A))+Number(!eq(B,z.B));audit.witnessChecks++;audit.witnessErrors+=Number(!witness(A,B,z,S))}counterexamples.push({pair:pairs[j],budget,C:Cprev,witness:q})}}
let contexts=[];for(let p of perProfile){let b=p.budget,l=p.levels[p.min];contexts.push({budget:b,context:[Number(b[0]<b[2]),Number(b[1]<b[3]),Number(b[0]===b[2]&&b[1]===b[3]),Number(p.min<5),Number(p.min===1),Number(l.complete.length===1),Number(l.complete.some(C=>C.filter(x=>x>0).length===1)),Number(l.complete.some(C=>C.filter(x=>x>0).length>1))]})}contexts.push({context:Array(8).fill(2)});
assert(!oracleAsymErrors&&!oracleFrontErrors&&!audit.witnessErrors&&!audit.calibrationWitnessErrors,'audit mismatch');
return {audit,oracleAsym,oracleAsymErrors,oracleFrontErrors,profiles:perProfile,policies,hist,judgments,pairs,distinctSignatures:memo.size,cacheSize:cache.size,contexts,K,Cprev,counterexamples,scheduleLog}
}
return run()
}
module.exports=asym67;