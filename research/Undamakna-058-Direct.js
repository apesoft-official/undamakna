function direct58(){
const R=(n,d=1)=>{if(!d)throw Error("zero");if(d<0){n=-n;d=-d}let a=Math.abs(n),b=d;while(b){let c=a%b;a=b;b=c}return [n/a,d/a]},cmp=(a,b)=>Math.sign(a[0]*b[1]-b[0]*a[1]),mx=(a,b)=>cmp(a,b)>=0?a:b,mn=(a,b)=>cmp(a,b)<=0?a:b,div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),con=(I,t)=>I.some(([a,b])=>cmp(a,t)<=0&&cmp(b,t)>=0);
function union(q){let o=[];for(let [a,b] of q.slice().sort((x,y)=>cmp(x[0],y[0])||cmp(x[1],y[1]))){let l=o.at(-1);if(l&&cmp(l[1],a)>=0)l[1]=mx(l[1],b);else o.push([a,b])}return o}
function proj(t,I,J,B){let l=B[0],h=B[1];for(let j=1;j<t.length;j++)for(let i=0;i<j;i++){let delta=t[j]-t[i],n=I[j]-I[i];l=mx(l,R(delta-2*J,n));h=mn(h,R(delta+2*J,n));if(cmp(l,h)>0)return null}return [l,h]}
const prior=[R(9,10),R(11,10)],reference=[0,37,113,241,463],parts=[[0,0,0],[0,0,1],[0,1,0],[0,1,1],[0,1,2]];
function fit(x,y,J,B=prior){if(x.length!==y.length||!Number.isSafeInteger(J)||J<0||!x.every((v,i)=>Number.isSafeInteger(v)&&(!i||v>x[i-1]))||!y.every(Number.isSafeInteger)||cmp(B[0],R(0))<=0||cmp(B[0],B[1])>0)return {status:"invalid",interval:null};if(x.length<2)return {status:"unresolved",interval:B};let a=proj(y,x,J,B);return {status:a?"valid":"conflict",interval:a}}

function comb(n,k){let out=[];function walk(a,start){if(a.length===k){out.push(a);return}for(let i=start;i<=n-k+a.length;i++)walk([...a,i],i+1)}walk([],0);return out}
function unlabel(x,y,J,D=2,E=1,B=prior,min=3){
const sorted=a=>Array.isArray(a)&&a.every((v,i)=>Number.isSafeInteger(v)&&(!i||v>a[i-1]));
if(!sorted(x)||!sorted(y)||![J,D,E,min].every(Number.isSafeInteger)||J<0||D<0||E<0||min<2||cmp(B[0],R(0))<=0||cmp(B[0],B[1])>0)return {status:"invalid",support:[],matches:[]};
if(Math.min(x.length,y.length)<min)return {status:"unresolved",support:[B],matches:[]};
let matches=[],examined=0;for(let k=Math.max(min,x.length-D,y.length-E);k<=Math.min(x.length,y.length);k++)for(let xi of comb(x.length,k))for(let yi of comb(y.length,k)){examined++;let q=fit(xi.map(i=>x[i]),yi.map(i=>y[i]),J,B);if(q.status==="valid")matches.push({xi,yi,interval:q.interval})}
return {status:matches.length?"valid":"conflict",support:union(matches.map(m=>m.interval)),matches,examined}}



const L=120,MIN=12,CAP=2000,B=[R(3,2),R(5)],clean={J:0,D:0,E:0,m:2},mild={J:2,D:1,E:1,m:2},persistent={J:0,D:1,E:0,m:2},valid=y=>Array.isArray(y)&&y.every((v,i)=>Number.isSafeInteger(v)&&(!i||v>y[i-1]));
const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t}return a};
function pt(x,y,d=1n){x=BigInt(x);y=BigInt(y);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){x=-x;y=-y;d=-d}let g=gcd(gcd(x,y),d);return [x/g,y/g,d/g]}
const key=p=>p.map(String).join(","),eqp=(p,q)=>key(p)===key(q),sgn=x=>x<0n?-1:x>0n?1:0,cmpP=(p,q)=>sgn(p[0]*q[2]-q[0]*p[2])||sgn(p[1]*q[2]-q[1]*p[2]),cross=(a,b,c)=>(b[0]*a[2]-a[0]*b[2])*(c[1]*a[2]-a[1]*c[2])-(b[1]*a[2]-a[1]*b[2])*(c[0]*a[2]-a[0]*c[2]);
function canon(P){let Q=[];for(let p of P)if(!Q.length||!eqp(p,Q.at(-1)))Q.push(p);if(Q.length>1&&eqp(Q[0],Q.at(-1)))Q.pop();Q=[...new Map(Q.map(p=>[key(p),p])).values()];if(Q.length<3)return Q.sort(cmpP);if(Q.every(p=>cross(Q[0],Q[1],p)===0n)){Q.sort(cmpP);return [Q[0],Q.at(-1)]}let changed=true;while(changed&&Q.length>2){changed=false;for(let i=0;i<Q.length;i++)if(cross(Q[(i+Q.length-1)%Q.length],Q[i],Q[(i+1)%Q.length])===0n){Q.splice(i,1);changed=true;break}}return Q}
const regionKey=P=>P.map(key).sort().join(";"),evalLine=(p,[a,b,c])=>a*p[0]+b*p[1]-c*p[2];
function clip(P,H){if(!P.length)return [];if(P.length===1)return evalLine(P[0],H)<=0n?P:[];let Q=[];for(let i=0;i<P.length;i++){let a=P[i],b=P[(i+1)%P.length],fa=evalLine(a,H),fb=evalLine(b,H);if(fa<=0n)Q.push(a);if((fa<0n&&fb>0n)||(fa>0n&&fb<0n))Q.push(pt(b[0]*fa-a[0]*fb,b[1]*fa-a[1]*fb,b[2]*fa-a[2]*fb))}return canon(Q)}
function contains(P,q){if(!P.length)return false;if(P.length===1)return eqp(P[0],q);if(P.length===2)return cross(P[0],P[1],q)===0n&&cmpP(P[0],q)<=0&&cmpP(q,P[1])<=0;return P.every((p,i)=>cross(p,P[(i+1)%P.length],q)>=0n)}
function baseRegion(n){return n===3?[pt(MIN,0),pt(L-MIN,0)]:[pt(MIN,2*MIN),pt(L-2*MIN,L-MIN),pt(MIN,L-MIN)]}
function positions(n,i){if(i===0)return [0,0,0];if(i===n-1)return [0,0,L];return i===1?[1,0,0]:[0,1,0]}
function gap(n,i,j){let a=positions(n,i),b=positions(n,j);return b.map((v,k)=>v-a[k])}
function relation(n,xi,y,J){let G=[];for(let i=0;i<xi.length;i++)for(let j=i+1;j<xi.length;j++)G.push({g:gap(n,xi[i],xi[j]),d:y[j]-y[i]});let H=[];function add(a,b,c){let g=gcd(gcd(BigInt(a),BigInt(b)),BigInt(c));if(!g)return;H.push([BigInt(a)/g,BigInt(b)/g,BigInt(c)/g])}
for(let p of G){let [a,b,k]=p.g;add(3*a,3*b,2*(p.d+2*J)-3*k);add(-5*a,-5*b,5*k-(p.d-2*J));for(let q of G){let u=q.d-2*J,v=p.d+2*J;add(u*a-v*q.g[0],u*b-v*q.g[1],v*q.g[2]-u*k)}}return [...new Map(H.map(h=>[h.map(String).join(","),h])).values()]}
function branches(n,y,c){let out=[];for(let k=Math.max(c.m,n-c.D,y.length-c.E);k<=Math.min(n,y.length);k++)for(let xi of comb(n,k))for(let yi of comb(y.length,k))out.push({xi,yi,H:relation(n,xi,yi.map(i=>y[i]),c.J)});return out}
function solve(obs,c,ns=[3,4],cap=CAP){let ar=ns.map(n=>({n,P:[baseRegion(n)]})),inform=0,steps=[],attempts=0,maxRegions=0;for(let y of obs){if(!valid(y)||y.some((v,i)=>i&&v-y[i-1]<=2*c.J))return {state:"invalid",ar:[],steps,attempts,maxRegions};if(y.length<c.m){steps.push({unknown:true,counts:ar.map(z=>[z.n,z.P.length])});continue}inform++;let next=[];for(let z of ar){let out=new Map(),bs=branches(z.n,y,c);for(let P of z.P)for(let b of bs){attempts++;let Q=P;for(let h of b.H){Q=clip(Q,h);if(!Q.length)break}if(Q.length)out.set(regionKey(Q),Q);if(out.size>cap)return {state:"resource",ar:[],steps,attempts,maxRegions:Math.max(maxRegions,out.size)}}if(out.size)next.push({n:z.n,P:[...out.values()]})}ar=next;maxRegions=Math.max(maxRegions,...ar.map(z=>z.P.length));steps.push({unknown:false,counts:ar.map(z=>[z.n,z.P.length])})}return {state:!inform?"unresolved":ar.length?"valid":"conflict",ar,steps,attempts,maxRegions}}
function support(s,n,q){return s.state==="valid"&&!!s.ar.find(z=>z.n===n)?.P.some(P=>contains(P,q))}
function pointEstimate(s){if(s.state!=="valid"||s.ar.length!==1)return null;let {n,P}=s.ar[0],V=new Map(P.flat().map(p=>[key(p),p]));return V.size===1?{n,p:[...V.values()][0]}:null}
function frac(n,p,i,j){let [a,b,k]=gap(n,i,j),u=BigInt(a)*p[0]+BigInt(b)*p[1]+BigInt(k)*p[2],v=BigInt(L)*p[2],g=gcd(u,v);return [u/g,v/g]}
const cmpF=(a,b)=>sgn(a[0]*b[1]-b[0]*a[1]),strF=a=>a.map(String).join("/");
function intervals(s,n,i,j){let z=s.ar.find(z=>z.n===n);if(s.state!=="valid"||!z||i<0||j>=n||i>=j)return [];let q=z.P.map(P=>{let f=P.map(p=>frac(n,p,i,j)).sort(cmpF);return [f[0],f.at(-1)]}).sort((a,b)=>cmpF(a[0],b[0]));let out=[];for(let a of q){let b=out.at(-1);if(b&&cmpF(b[1],a[0])>=0){if(cmpF(a[1],b[1])>0)b[1]=a[1]}else out.push(a.slice())}return out}
function intervalHas(I,r){return I.some(([a,b])=>cmpF(a,r)<=0&&cmpF(r,b)<=0)}
function mid(a,b){return pt(a[0]*b[2]+b[0]*a[2],a[1]*b[2]+b[1]*a[2],2n*a[2]*b[2])}
function oracle(n,q,obs,c){let d=Number(q[2]),x=n===3?[0,Number(q[0]),L*d]:[0,Number(q[0]),Number(q[1]),L*d];if(x.some((v,i)=>i&&v-x[i-1]<MIN*d))return false;let B=[R(3,2*d),R(5,d)];for(let y of obs){if(y.length<c.m)continue;let ok=false;function rec(i,j,xi,yi,dels,ins){if(dels>c.D||ins>c.E)return false;if(i===x.length&&j===y.length)return xi.length>=c.m&&!!proj(yi,xi,c.J,B);return (i<x.length&&j<y.length&&rec(i+1,j+1,[...xi,x[i]],[...yi,y[j]],dels,ins))||(i<x.length&&rec(i+1,j,xi,yi,dels+1,ins))||(j<y.length&&rec(i,j+1,xi,yi,dels,ins+1))}ok=rec(0,0,[],[],0,0);if(!ok)return false}return true}
function pointOracle(n,q,obs,c){let d=Number(q[2]),x=n===3?[0,Number(q[0]),L*d]:[0,Number(q[0]),Number(q[1]),L*d];return obs.every(y=>y.length<c.m||unlabel(x,y,c.J,c.D,c.E,[R(3,2*d),R(5,d)],c.m).status==="valid")}
const jstring=x=>JSON.stringify(x,(_,v)=>typeof v==="bigint"?String(v):v),sig=(x,a=3,b=13)=>x.map(v=>Math.round(b+a*v));
function capture(x,a,shape,del,spur,J,kind,rnd,ri){let b=ri(10,50),ids=x.map((_,i)=>i);if(kind==="persistent")ids.splice(3,1);else for(let i=0;i<del;i++)ids.splice(ri(0,ids.length-1),1);let truth=ids.map(i=>Math.round(b+a*x[i])+ri(-J,J)),raw=truth.slice();if(spur){let z=ri(3,raw.at(-1)+10);while(raw.some(t=>Math.abs(t-z)<6))z=ri(3,raw.at(-1)+10);raw.push(z);raw.sort((a,b)=>a-b)}let pulse=kind==="merged"?Array.from({length:32},()=>1):shape,gain=kind==="noisy"?.08+.17*rnd():.28+.72*rnd(),noise=kind==="noisy"?.18:.04,y=new Float64Array(raw.at(-1)+pulse.length+8);for(let t of raw)for(let j=0;j<pulse.length;j++)y[t+j]+=gain*pulse[j];let det=[];for(let i=0;i<y.length;i++){y[i]+=(2*rnd()-1)*noise;if(y[i]>.1&&(i===0||y[i-1]<=.1))det.push(i)}let widths=det.map(t=>{let j=t;while(j<y.length&&y[j]>.1)j++;return j-t});return {raw,det,widths}}



function oracleBig(n,q,obs,c){const x=n===3?[0n,q[0],120n*q[2]]:[0n,q[0],q[1],120n*q[2]],d=q[2],J=BigInt(c.J);if(x.some((v,i)=>i&&v-x[i-1]<12n*d))return false;
function feasible(u,v){let lines=u.flatMap((a,i)=>[[a,BigInt(v[i])-J],[a,BigInt(v[i])+J]]),slopes=[[3n,2n*d],[5n,d]];for(let i=0;i<lines.length;i++)for(let j=0;j<i;j++){let dx=lines[i][0]-lines[j][0],dy=lines[i][1]-lines[j][1];if(dx)slopes.push(dx>0n?[dy,dx]:[-dy,-dx])}for(let [a,b] of slopes){if(a*2n*d<3n*b||a*d>5n*b)continue;for(let [z,t] of lines){let off=t*b-z*a;
if(u.every((p,i)=>abs(BigInt(v[i])*b-p*a-off)<=J*b))return true}}return false}
return obs.every(y=>{if(y.length<c.m)return true;function rec(i,j,u,v,D,E){if(D>c.D||E>c.E)return false;if(i===x.length&&j===y.length)return u.length>=c.m&&feasible(u,v);return (i<x.length&&j<y.length&&rec(i+1,j+1,[...u,x[i]],[...v,y[j]],D,E))||(i<x.length&&rec(i+1,j,u,v,D+1,E))||(j<y.length&&rec(i,j+1,u,v,D,E+1))}return rec(0,0,[],[],0,0)})}
let seed=58089;const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/2**32),ri=(a,b)=>a+Math.floor(rnd()*(b-a+1));
let checks=0,errors=0,vertices=0,vertexErrors=0,orderChecks=0,orderErr=0;
for(let k=0;k<24;k++){let n=3+k%2,x=n===3?[0,ri(12,108),120]:[0,ri(12,80),0,120];if(n===4)x[2]=ri(x[1]+12,108);let c=k%2?mild:persistent,obs=Array.from({length:3},()=>capture(x,ri(2,4),[1,1,1],ri(0,c.D),ri(0,c.E),c.J?1:0,"ordinary",rnd,ri).det),s=solve(obs,c),rev=solve(obs.slice().reverse(),c);for(let N of [3,4]){for(let j=0;j<24;j++){let a=ri(120, N===3?1080:960),b=N===4?ri(a+120,1080):0,q=pt(a,b,10);let p=support(s,N,q);checks++;errors+=Number(p!==oracleBig(N,q,obs,c));orderChecks++;orderErr+=Number(p!==support(rev,N,q))}for(let P of s.ar.find(z=>z.n===N)?.P||[])for(let q of P){vertices++;vertexErrors+=Number(!oracleBig(N,q,obs,c));orderChecks++;orderErr+=Number(!support(rev,N,q))}}}
return {checks,errors,vertices,vertexErrors,orderChecks,orderErr,seed:58089}
}
console.log(JSON.stringify(direct58(),null,2));