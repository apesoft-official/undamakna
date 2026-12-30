function wave67(cal,design){
const {shapes,settings,ss,R,P,frames,shared,vector}=cal,key=JSON.stringify,eq=(a,b)=>key(a)===key(b),assert=(v,m)=>{if(!v)throw Error(m)},rat=(a,b=1)=>[BigInt(a),BigInt(b)],S=[2,3,4],B=[2,2],m=2,seed=67037;
let state=seed;const rand=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/2**32),ri=(a,b)=>a+Math.floor(rand()*(b-a+1));
function support(y,W){let c=[];for(let i=0;i<y.length;i++){let t=y[i],w=Array.isArray(W)?W[i]:W,z=c.at(-1);if(z&&t<=z[0]+z[1])z[1]=Math.max(z[1],t+w-z[0]);else c.push([t,w])}return c}
function valid(C,S){return S.length>0&&S.every(w=>Number.isInteger(w)&&w>0)&&C.every(([s,w],i)=>Number.isInteger(s)&&Number.isInteger(w)&&s>=0&&w>=Math.min(...S)&&(!i||s>C[i-1][0]+C[i-1][1]))}
function maxFit(t,e,S){return Math.max(0,...S.filter(w=>t+w<=e))}
function local(A,s,e,S){let compatible=A.filter(t=>t>=s&&maxFit(t,e,S)>0),must=new Set(compatible),dp=new Map([[s,{e:0,y:[],W:[]}]]);let states=0;
for(let t=s;t<e;t++){let next=new Map(),w=maxFit(t,e,S);function put(f,z){let p=next.get(f);if(!p||z.e<p.e)next.set(f,z)}for(let [f,z] of dp){states++;if(f<t)continue;if(!must.has(t)&&f>t)put(f,z);if(w>0)put(Math.max(f,t+w),{e:z.e+Number(!must.has(t)),y:[...z.y,t],W:[...z.W,w]})}dp=next;if(!dp.size)return null}
let z=dp.get(e);return z?{...z,matched:compatible.length,states}:null}
function formula(A,C,S,floor=m){if(!valid(C,S))return null;let matched=0,e=0,y=[],W=[],states=0;for(let [s,w] of C){let z=local(A,s,s+w,S);if(!z)return null;matched+=z.matched;e+=z.e;y.push(...z.y);W.push(...z.W);states+=z.states}if(matched<floor)return null;return {d:A.length-matched,e,matched,y,W,states}}

function fit(opts,budget=B){let z=[[0,0]];for(let p of opts){z=z.flatMap(a=>p.filter(Boolean).map(b=>[a[0]+b.d,a[1]+b.e])).filter(a=>a[0]<=budget[0]&&a[1]<=budget[1]);z=[...new Map(z.map(a=>[a.join(','),a])).values()];if(!z.length)return false}return true}
function decode(obs,clock='independent',widths=S,indices=obs.map((_,i)=>i),budget=B,constant=false){let out=[];for(let i=0;i<shapes.length;i++){let fun=(A,C)=>constant?widths.map(w=>formula(A,C,[w])):[formula(A,C,widths)],pass=clock==='shared'?shared[i].some(q=>fit(obs.map((c,k)=>fun(q.ys[indices[k]],c)),budget)):fit(obs.map((c,k)=>frames[i][indices[k]].flatMap(q=>fun(q.y,c))),budget);if(pass)out.push(i)}return out}
function metrics(){return {n:0,truth:0,uniqueCorrect:0,ambiguous:0,conflict:0,falseUnique:0}}
function add(z,o,i){z.n++;z.truth+=Number(o.includes(i));z.uniqueCorrect+=Number(o.length===1&&o[0]===i);z.ambiguous+=Number(o.length>1);z.conflict+=Number(!o.length);z.falseUnique+=Number(o.length===1&&o[0]!==i)}

function render(y,W,shape){let v=new Float64Array(Math.max(...y.map((t,i)=>t+W[i]))+5);for(let j=0;j<y.length;j++){let g=.28+.72*rand(),w=W[j];for(let k=0;k<w;k++)v[y[j]+k]+=g*(shape&&(k===0||k===w-1)?.8:1)}for(let i=0;i<v.length;i++)v[i]+=(2*rand()-1)*.04;let c=[];for(let i=0;i<v.length;i++)if(v[i]>.1&&(!i||v[i-1]<=.1)){let j=i;while(j<v.length&&v[j]>.1)j++;c.push([i,j-i])}return c}



function decodePolicy(obs,ix,budgets,widths=S){let out=[];for(let i=0;i<shapes.length;i++)if(fit(obs.map((c,k)=>frames[i][ix[k]].map(q=>formula(q.y,c,widths))),budgets[i]))out.push(i);return out}
let summary=[],log=[],subsetViolations=0,truthUnder=0;
for(let p of design.policies){let ix=p.chosen.flatMap((x,k)=>Array(x).fill(k)),max=[Math.max(...p.budgets.map(x=>x[0])),Math.max(...p.budgets.map(x=>x[1]))],min=[Math.min(...p.budgets.map(x=>x[0])),Math.min(...p.budgets.map(x=>x[1]))],uniformMax=shapes.map(()=>max),uniformMin=shapes.map(()=>min),swapped=p.budgets.slice().reverse();
 for(let mode of ['in-model','out-width']){if(mode==='out-width'&&p.name!=='ramp')continue;let z={policy:p.name,mode,ix,traces:0,supportExact:0,merged:0,correct:metrics(),envelope:metrics(),core:metrics(),swapped:metrics(),prefix:metrics(),envelopeAdded:0,coreRemoved:0,subsetViolations:0};for(let i=0;i<shapes.length;i++)for(let t=0;t<12;t++){
 let n=ix.length,[D,I]=p.budgets[i],ds=Array.from({length:D},()=>ri(0,n-1)),es=Array.from({length:I},()=>ri(0,n-1)),bad=ri(0,n-1),obs=[],emission=[],params=[],edits=[];
 for(let j=0;j<n;j++){let k=ix[j],u=rat(ri(-100*R,100*R),100),v=rat(ri(-100*P,100*P),100),ideal=vector(shapes[i],[ss[k]],u,v)[0],y=ideal.slice(),deleted=[],inserted=[];
 for(let h of ds.filter(x=>x===j)){let pos=ri(0,y.length-1);deleted.push(y[pos]);y.splice(pos,1)}
 for(let h of es.filter(x=>x===j)){let q=y[ri(0,y.length-1)]+ri(-8,8);while(ideal.includes(q)||y.includes(q)||q<0)q=y[ri(0,y.length-1)]+ri(-8,8);y.push(q);y.sort((a,b)=>a-b);inserted.push(q)}
 let W=y.map(()=>ri(2,4));if(mode==='out-width'&&j===bad)W[ri(0,y.length-1)]=t%2?1:5;
 let c=support(y,W),o=render(y,W,t%2);z.traces++;z.supportExact+=Number(eq(c,o));z.merged+=Number(o.length<y.length);obs.push(o);emission.push({ideal,y,W});params.push([u.map(String),v.map(String)]);edits.push({deleted,inserted})}
 let correct=decodePolicy(obs,ix,p.budgets),envelope=decodePolicy(obs,ix,uniformMax),core=decodePolicy(obs,ix,uniformMin),swap=decodePolicy(obs,ix,swapped),prefix=decodePolicy(obs.slice(0,-1),ix.slice(0,-1),p.budgets);
 for(let [k,v] of Object.entries({correct,envelope,core,swapped:swap,prefix}))add(z[k],v,i);
 z.envelopeAdded+=envelope.filter(x=>!correct.includes(x)).length;z.coreRemoved+=correct.filter(x=>!core.includes(x)).length;z.subsetViolations+=Number(core.some(x=>!correct.includes(x))||correct.some(x=>!envelope.includes(x)));
 log.push({p:p.name,mode,i,t,ix,budget:p.budgets[i],params,emission,edits,obs,correct,envelope,core,swap,prefix})}summary.push(z)}
}
let p=design.policies[1],rivals={pairs:0,sideSchedules:0,prefixBoth:0,fullUniqueCorrect:0,traces:0,supportExact:0};for(let q of design.counterexamples){rivals.pairs++;for(let side of ['a','b']){let i=q.pair[side==='a'?0:1],obs=[],ix=[];for(let z of q.witness.rows){let a=z[side],c=render(a.y,a.W,1);rivals.traces++;rivals.supportExact+=Number(eq(c,z.C));obs.push(c);ix.push(z.setting)}let before=decodePolicy(obs,ix,p.budgets);let k=p.chosen.findIndex((x,j)=>x>q.C[j]),y=vector(shapes[i],[ss[k]],rat(0),rat(0))[0],W=y.map(()=>ri(2,4)),c=render(y,W,1);rivals.traces++;rivals.supportExact+=Number(eq(c,support(y,W)));let full=decodePolicy([...obs,c],[...ix,k],p.budgets);rivals.sideSchedules++;rivals.prefixBoth+=Number(q.pair.every(x=>before.includes(x)));rivals.fullUniqueCorrect+=Number(full.length===1&&full[0]===i);log.push({mode:'certified-asym-rival',pair:q.pair,source:i,ix:[...ix,k],obs:[...obs,c],extra:{y,W},before,full})}}
return {summary,rivals,log}
}
module.exports=wave67;