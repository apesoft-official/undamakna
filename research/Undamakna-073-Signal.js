function signal73(cal,design){
const {shapes,settings,ss,R,P,frames,shared,vector}=cal,key=JSON.stringify,eq=(a,b)=>key(a)===key(b),assert=(v,m)=>{if(!v)throw Error(m)},rat=(a,b=1)=>[BigInt(a),BigInt(b)],S=[2,3,4],B=[2,2],m=2,seed=73031;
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




const le=(a,b)=>a.every((x,i)=>x<=b[i]),pair=(x,y)=>x[0]+','+x[1],pareto=v=>{let a=[...new Map(v.map(x=>[x.join(','),x])).values()];return a.filter(x=>!a.some(y=>y!==x&&le(y,x)))},caps=Array.from({length:9},(_,i)=>[Math.floor(i/3),i%3]),policies=design.families.find(f=>f.name==="all-six").P;
function front(obs,ix){return shapes.map((_,i)=>{let Z=[[0,0]];for(let j=0;j<obs.length;j++){let opts=frames[i][ix[j]].map(x=>formula(x.y,obs[j],S)).filter(Boolean).map(x=>[x.d,x.e]);Z=pareto(Z.flatMap(x=>opts.map(y=>[x[0]+y[0],x[1]+y[1]])).filter(x=>le(x,[2,2])))}return Z})}
const fits=(v,b)=>v.some(x=>le(x,b)),sources=(F,p)=>F.flatMap((v,i)=>fits(v,p.budgets[i])?[i]:[]),union=a=>[...new Set(a.flat())].sort((x,y)=>x-y);
function evalMessage(obs,ix){let F=front(obs,ix),by=policies.map(p=>sources(F,p)),free=union(by),allCaps=F.map(v=>caps.filter(b=>fits(v,b))),env=F.flatMap((v,i)=>v.length?[i]:[]);return {F,by,free,allCaps,env}}
function sample(i,budget,n,mode,t){let ix=Array(n).fill(3),[D,I]=budget,ds=Array.from({length:mode==="slack"?ri(0,D):D},()=>ri(0,n-1)),es=Array.from({length:mode==="slack"?ri(0,I):I},()=>ri(0,n-1)),obs=[],emission=[],params=[],edits=[],bad=ri(0,n-1),exact=0,merged=0;for(let j=0;j<n;j++){let k=ix[j],u=rat(ri(-100*R,100*R),100),v=rat(ri(-100*P,100*P),100),ideal=vector(shapes[i],[ss[k]],u,v)[0],y=ideal.slice(),deleted=[],inserted=[];for(let h of ds.filter(x=>x===j)){let pos=ri(0,y.length-1);deleted.push(y[pos]);y.splice(pos,1)}for(let h of es.filter(x=>x===j)){let q=y[ri(0,y.length-1)]+ri(-8,8);while(q<0||ideal.includes(q)||y.includes(q))q=y[ri(0,y.length-1)]+ri(-8,8);y.push(q);y.sort((a,b)=>a-b);inserted.push(q)}let W=y.map(()=>ri(2,4));if(mode==="out-width"&&j===bad)W[ri(0,W.length-1)]=t%2?1:5;let C=support(y,W),o=render(y,W,t%2);exact+=Number(eq(C,o));merged+=Number(o.length<y.length);obs.push(o);emission.push({ideal,y,W});params.push([u.map(String),v.map(String)]);edits.push({deleted,inserted})}return {ix,obs,emission,params,edits,exact,merged}}




const checks=(x,q)=>[x.reduce((a,b)=>a+b,0)%q,x.reduce((a,b,i)=>a+(i+1)*b,0)%q],batches=[];
function wave(i,t){let pi=ri(0,5),budget=policies[pi].budgets[i],s=sample(i,budget,2+t%2,t%3===0?"slack":"full",t),v=evalMessage(s.obs,s.ix);assert(v.free.includes(i),"emitted symbol outside candidate set");return {i,pi,budget,...s,...v}}
function invalid(i,t){let ix=Array(2+t%2).fill(3),obs=ix.map(()=>render([10],[1],t%2)),exact=obs.filter(x=>eq(x,[[10,1]])).length,v=evalMessage(obs,ix);assert(!v.free.length&&exact===ix.length,"invalid not empty");return {i,invalid:true,ix,obs,emission:ix.map(()=>({y:[10],W:[1]})),exact,...v}}
const modes=["clean","one-error","erase1data","erase2mixed","erase2checks","mixed","erase3","observed-invalid"];
for(let mode of modes)for(let t=0;t<20;t++){let truth=Array.from({length:4},()=>ri(0,6)),emit=truth.slice(),bad=[],erased=[],invalidAt=-1;let j=ri(0,3),k=(j+1+ri(0,2))%4;
 if(mode==="one-error"||mode==="mixed"){emit[j]=(emit[j]+ri(1,6))%7;bad=[j]}
 if(mode==="erase1data")erased=[j];
 if(mode==="erase2mixed")erased=[j,4+t%2];
 if(mode==="erase2checks")erased=[4,5];
 if(mode==="mixed")erased=[t%2?k:4+t%2];
 if(mode==="erase3")erased=[j,k,4+t%2];
 if(mode==="observed-invalid")invalidAt=j;
 let data=emit.map((v,h)=>erased.includes(h)?null:h===invalidAt?invalid(v,t):wave(v,t)),branches={};
 for(let q of [7,8]){let c=checks(truth,q);branches[q]={checks:c,messages:c.map((i,h)=>erased.includes(h+4)?null:wave(i,t))}}
 batches.push({mode,t,truth,emit,bad,erased,invalidAt,data,branches});
}return {seed,policies,batches};
}
module.exports=signal73;
