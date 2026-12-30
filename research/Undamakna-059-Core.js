function core59(){
const L=120,abs=n=>n<0n?-n:n,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t}return a};
const assert=(t,m)=>{if(!t)throw Error(m)},sjson=x=>JSON.stringify(x,(_,v)=>typeof v==="bigint"?String(v):v);
function norm(p){p=p.map(BigInt);let den=p.at(-1);assert(den!==0n,"zero denominator");if(den<0n)p=p.map(x=>-x);let g=p.reduce(gcd,0n);return p.map(v=>v/g)}
const pk=p=>p.join(","),frac=(a,b)=>norm([a,b]),fc=(a,b)=>a[0]*b[1]-b[0]*a[1],line=(h,p)=>h.reduce((v,a,i)=>v+a*p[i],0n);
function hk(h){let g=h.reduce(gcd,0n);return g?h.map(v=>v/g):h}
function combinations(n,k){let out=[];function rec(a,i){if(a.length===k){out.push(a);return}for(let j=i;j<=n-k+a.length;j++)rec([...a,j],j+1)}rec([],0);return out}
function positions(n,i){let a=Array(n-1).fill(0n);if(i===n-1)a[n-2]=120n;else if(i>0)a[i-1]=1n;return a}
function gap(n,i,j){let a=positions(n,i),b=positions(n,j);return b.map((v,k)=>v-a[k])}
function addConst(h,v){let a=h.slice();a[a.length-1]+=BigInt(v);return hk(a)}
function rank(rows,d){let A=rows.map(r=>r.slice(0,d)),r=0;for(let c=0;c<d&&r<A.length;c++){let a=A.findIndex((x,i)=>i>=r&&x[c]!==0n);if(a<0)continue;[A[r],A[a]]=[A[a],A[r]];for(let i=r+1;i<A.length;i++){let u=A[r][c],v=A[i][c];if(v!==0n)A[i]=hk(A[i].map((x,j)=>u*x-v*A[r][j]))}r++}return r}
function clip(P,h,stats){let val=P.V.map(p=>line(h,p));if(val.every(v=>v<=0n))return P;if(val.every(v=>v>0n))return null;let d=P.V[0].length-1,active=P.V.map(p=>P.H.map((a,i)=>line(a,p)===0n?i:-1).filter(i=>i>=0)),O=new Map();
for(let i=0;i<P.V.length;i++)if(val[i]<=0n)O.set(pk(P.V[i]),P.V[i]);
for(let i=0;i<P.V.length;i++)for(let j=0;j<i;j++){if(val[i]*val[j]>=0n)continue;stats.crossPairs++;let shared=active[i].filter(k=>active[j].includes(k)).map(k=>P.H[k]);if(rank(shared,d)<d-1)continue;let p=norm(P.V[j].map((v,k)=>v*val[i]-P.V[i][k]*val[j]));O.set(pk(p),p);stats.edgeCrosses++}
if(!O.size)return null;let V=[...O.values()],H=[...P.H,h];return {V,H}}
function initial(n,c,stats){let d=n-2,k=n-1,lo=BigInt(c.lo),hi=BigInt(c.hi);if(k*c.lo>L||k*c.hi<L)return null;
let H=Array.from({length:k},(_,i)=>addConst(gap(n,i,i+1).map(x=>-x),lo)),V=[];
for(let j=0;j<k;j++){let g=Array(k).fill(lo);g[j]+=120n-BigInt(k)*lo;let x=0n;V.push(norm([...g.slice(0,d).map(v=>x+=v),1n]))}
let P={V:[...new Map(V.map(p=>[pk(p),p])).values()],H};for(let i=0;i<k&&P;i++)P=clip(P,addConst(gap(n,i,i+1),-hi),stats);return P}
function constraints(n,xi,y,c){let G=[];for(let j=1;j<xi.length;j++)for(let i=0;i<j;i++)G.push({g:gap(n,xi[i],xi[j]),d:BigInt(y[j]-y[i])});let J=BigInt(c.J),H=new Map(),put=a=>{a=hk(a);if(a.some(x=>x!==0n))H.set(pk(a),a)};
for(let p of G){put(addConst(p.g.map(x=>3n*x),-2n*(p.d+2n*J)));put(addConst(p.g.map(x=>-5n*x),p.d-2n*J));for(let q of G)put(p.g.map((v,i)=>(q.d-2n*J)*v-(p.d+2n*J)*q.g[i]))}return [...H.values()]}
function branches(n,y,c){let out=[];for(let k=Math.max(c.m,n-c.D,y.length-c.E);k<=Math.min(n,y.length);k++)for(let a of combinations(n,k))for(let b of combinations(y.length,k))out.push(constraints(n,a,b.map(i=>y[i]),c));return out}
const validC=c=>c&&["lo","hi","D","E","J","m"].every(k=>Number.isSafeInteger(c[k]))&&c.lo>0&&c.hi>=c.lo&&c.hi<=120&&c.D>=0&&c.D<=2&&c.E>=0&&c.E<=2&&c.J>=0&&c.m>=2&&c.m<=5;
function solve(obs,c,ns=[3,4,5],cap=400){let stats={crossPairs:0,edgeCrosses:0,attempts:0,peak:0},ret=(state,ar=[],steps=[])=>({state,ar,steps,stats});if(!validC(c)||!Array.isArray(obs)||!ns.length||new Set(ns).size!==ns.length||ns.some(n=>![3,4,5].includes(n))||!Number.isSafeInteger(cap)||cap<1)return ret("invalid");if(obs.some(y=>!Array.isArray(y)||!y.every((v,i)=>Number.isSafeInteger(v)&&Math.abs(v)<=1000000&&(!i||v-y[i-1]>2*c.J))))return ret("invalid");
let ar=ns.map(n=>({n,P:initial(n,c,stats)})).filter(z=>z.P).map(z=>({n:z.n,P:[z.P]})),steps=[],info=0;
for(let y of obs){if(y.length<c.m){steps.push({skip:true,counts:ar.map(z=>[z.n,z.P.length])});continue}info++;let next=[];for(let z of ar){let map=new Map(),bs=branches(z.n,y,c);for(let P of z.P)for(let H of bs){stats.attempts++;let q=P;for(let h of H){q=clip(q,h,stats);if(!q)break}if(q){let key=q.V.map(pk).sort().join(";");map.set(key,q);if(map.size>cap){stats.peak=Math.max(stats.peak,map.size);return ret("resource",[],steps)}}}if(map.size)next.push({n:z.n,P:[...map.values()]});stats.peak=Math.max(stats.peak,map.size)}ar=next;steps.push({skip:false,counts:ar.map(z=>[z.n,z.P.length])})}
return ret(!info?"unresolved":ar.length?"valid":"conflict",ar,steps)}
function support(s,n,p){if(s.state!=="valid"||p.length!==n-1)return false;return !!s.ar.find(z=>z.n===n)?.P.some(P=>P.H.every(h=>line(h,p)<=0n))}
function singleton(s){if(s.state!=="valid"||s.ar.length!==1)return null;let {n,P}=s.ar[0],m=new Map(P.flatMap(p=>p.V.map(v=>[pk(v),v])));return m.size===1?{n,p:[...m.values()][0]}:null}
function ratio(n,p,i,j){let g=gap(n,i,j);return frac(line(g,p),120n*p.at(-1))}
function project(s,n,i,j){let z=s.state==="valid"?s.ar.find(z=>z.n===n):null;if(!z||i<0||j>=n||i>=j)return [];let a=z.P.map(P=>{let v=P.V.map(p=>ratio(n,p,i,j)).sort((x,y)=>Number(fc(x,y)));return [v[0],v.at(-1)]}).sort((x,y)=>Number(fc(x[0],y[0]))),out=[];for(let q of a){let p=out.at(-1);if(p&&fc(p[1],q[0])>=0n){if(fc(q[1],p[1])>0n)p[1]=q[1]}else out.push(q.slice())}return out}
const inI=(I,v)=>I.some(([a,b])=>fc(a,v)<=0n&&fc(v,b)<=0n);
function forward(n,p,obs,c){let den=p.at(-1),x=[0n,...p.slice(0,-1),120n*den],J=BigInt(c.J);if(x.some((v,i)=>i&&(v-x[i-1]<BigInt(c.lo)*den||v-x[i-1]>BigInt(c.hi)*den)))return false;
function strip(u,v){let lines=u.flatMap((a,i)=>[[a,BigInt(v[i])-J],[a,BigInt(v[i])+J]]),rates=[[3n,2n*den],[5n,den]];for(let i=0;i<lines.length;i++)for(let j=0;j<i;j++){let dx=lines[i][0]-lines[j][0],dy=lines[i][1]-lines[j][1];if(dx!==0n)rates.push(dx>0n?[dy,dx]:[-dy,-dx])}for(let [a,b] of rates){if(a*2n*den<3n*b||a*den>5n*b)continue;for(let [z,t] of lines){let off=t*b-z*a;if(u.every((q,i)=>abs(BigInt(v[i])*b-q*a-off)<=J*b))return true}}return false}
return obs.every(y=>{if(y.length<c.m)return true;function rec(i,j,u,v,D,E){if(D>c.D||E>c.E)return false;if(i===x.length&&j===y.length)return u.length>=c.m&&strip(u,v);return (i<x.length&&j<y.length&&rec(i+1,j+1,[...u,x[i]],[...v,y[j]],D,E))||(i<x.length&&rec(i+1,j,u,v,D+1,E))||(j<y.length&&rec(i,j+1,u,v,D,E+1))}return rec(0,0,[],[],0,0)})}
function determinant(A){if(A.length===1)return A[0][0];return A[0].reduce((s,x,j)=>s+(j%2?-x:x)*determinant(A.slice(1).map(r=>r.filter((_,k)=>k!==j))),0n)}
function vertexOracle(H,d){let M=new Map();for(let i of combinations(H.length,d)){let A=i.map(j=>H[j].slice(0,d)),b=i.map(j=>-H[j][d]),det=determinant(A);if(!det)continue;let p=norm([...Array.from({length:d},(_,k)=>determinant(A.map((r,j)=>r.map((x,l)=>l===k?b[j]:x)))),det]);if(H.every(h=>line(h,p)<=0n))M.set(pk(p),p)}return [...M.values()]}
const rng=seed=>()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/2**32);
function capture(x,a,P,del,ins,J,rand){const ri=(a,b)=>a+Math.floor(rand()*(b-a+1));let off=ri(10,50),v=x.map((_,i)=>i);for(let i=0;i<del;i++)v.splice(ri(0,v.length-1),1);let emit=v.map(i=>Math.round(off+a*x[i])+ri(-J,J));for(let i=0;i<ins;i++){let q=ri(3,emit.at(-1)+20);while(emit.some(t=>Math.abs(t-q)<6))q=ri(3,Math.max(...emit)+20);emit.push(q);emit.sort((a,b)=>a-b)}let amp=.28+.72*rand(),y=new Float64Array(emit.at(-1)+P.length+8);for(let t of emit)for(let j=0;j<P.length;j++)y[t+j]+=amp*P[j];let det=[],width=[];for(let i=0;i<y.length;i++)y[i]+=(2*rand()-1)*.04;for(let i=0;i<y.length;i++)if(y[i]>.1&&(i===0||y[i-1]<=.1)){det.push(i);let j=i;while(j<y.length&&y[j]>.1)j++;width.push(j-i)}return {emit,det,width}}
const clean={lo:8,hi:120,J:0,D:0,E:0,m:2},edit={...clean,D:1,E:1,J:2},del={...clean,D:1};
const point=x=>norm([...x.slice(1,-1),1n]),eq=(a,b)=>pk(a)===pk(b),sig=(x,a=3,b=10)=>x.map(t=>Math.round(b+a*t)),summ=s=>({state:s.state,counts:s.ar.map(z=>[z.n,z.P.length]),stats:s.stats});
return {L,abs,gcd,norm,pk,frac,fc,line,hk,rank,clip,initial,gap,constraints,branches,solve,support,singleton,project,inI,ratio,forward,vertexOracle,determinant,combinations,rng,capture,clean,edit,del,point,eq,sig,summ,sjson};
}
module.exports=core59;