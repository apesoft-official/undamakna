function grammar57(){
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


const grids=[8,10,12],L=120,B=[R(3,2),R(5)],eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),valid=a=>Array.isArray(a)&&a.every((v,i)=>Number.isSafeInteger(v)&&(!i||v>a[i-1]));
let fam=new Map(),gridRaw=0;for(let g of grids)for(let n=4;n<=6;n++)for(let ids of comb(g-1,n-2)){let x=[0,...ids.map(i=>(i+1)*L/g),L],k=x.join(",");gridRaw++;if(!fam.has(k))fam.set(k,{x,grids:[]});fam.get(k).grids.push(g)}const F=[...fam.values()],all=F.map((_,i)=>i),oldGrid=all.filter(i=>F[i].grids.includes(12)),lookup=new Map(F.map((z,i)=>[z.x.join(","),i]));
const clean={J:0,D:0,E:0,m:3},mild={J:2,D:1,E:1,m:3},heavy={J:2,D:2,E:1,m:3};
const cache=new Map();function pairs(N,M,D,E,m){let key=[N,M,D,E,m].join(","),q=cache.get(key);if(q)return q;q=[];for(let k=Math.min(N,M);k>=Math.max(m,N-D,M-E);k--)for(let xi of comb(N,k))for(let yi of comb(M,k))q.push([xi,yi]);cache.set(key,q);return q}
function compatible(x,y,c){if(!valid(y))return "invalid";if(y.length>x.length+c.E)return "conflict";if(Math.min(x.length,y.length)<c.m)return "unresolved";for(let [xi,yi] of pairs(x.length,y.length,c.D,c.E,c.m))if(proj(yi.map(j=>y[j]),xi.map(i=>x[i]),c.J,B))return "valid";return "conflict"}
function search(obs,c,start=all){let s=start.slice(),sizes=[],informed=0,examined=0;for(let y of obs){if(!valid(y))return {state:"invalid",s:[],sizes,informed,examined};if(y.length<c.m){sizes.push(s.length);continue}informed++;s=s.filter(i=>{examined++;return compatible(F[i].x,y,c)==="valid"});sizes.push(s.length)}let state=!informed?"unresolved":!s.length?"conflict":s.length===1?"unique":"ambiguous";return {state,s,sizes,informed,examined,counts:informed?[...new Set(s.map(i=>F[i].x.length))].sort():[]}}
function held(s,obs,c){if(s.state!=="unique")return 2;let z=obs.map(y=>compatible(F[s.s[0]].x,y,c));return z.some(v=>v==="conflict"||v==="invalid")?0:z.every(v=>v==="valid")?1:2}
function allPairs(n){let a=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)a.push([i,j]);return a}
function featureBound(y,J,i,j){let n=y.length-1;if(!valid(y)||y.length<2||!Number.isSafeInteger(J)||J<0||y.some((v,k)=>k&&v-y[k-1]<=2*J)||i<0||j>n||i>=j)return null;if(i===0&&j===n)return [R(1),R(1)];let span=y[n]-y[0],gap=y[j]-y[i];if(i===0||j===n)return [R(gap-2*J,span),R(gap+2*J,span)];return [R(gap-2*J,span+2*J),R(gap+2*J,span-2*J)]}
function cornerBound(y,J,i,j){let lo=null,hi=null;for(let m=0;m<2**y.length;m++){let x=y.map((v,k)=>v+((m>>k)&1?J:-J)),a=R(x[j]-x[i],x.at(-1)-x[0]);lo=lo?mn(lo,a):a;hi=hi?mx(hi,a):a}return [lo,hi]}
function fullOuter(obs,J,adjacentOnly=false){if(!obs.length||obs.some(y=>y.length!==obs[0].length||!valid(y)||y.length<2))return {state:"unresolved",bounds:[]};let n=obs[0].length,p=adjacentOnly?allPairs(n).filter(([i,j])=>i===0||j===i+1):allPairs(n),bounds=[];for(let [i,j] of p){let lo=R(0),hi=R(1);for(let y of obs){let q=featureBound(y,J,i,j);if(!q)return {state:"unresolved",bounds:[]};lo=mx(lo,q[0]);hi=mn(hi,q[1])}bounds.push({i,j,lo,hi});if(cmp(lo,hi)>0)return {state:"conflict",bounds}}return {state:"outer",bounds}}
function outerMember(x,o){return o.state==="outer"&&o.bounds.every(({i,j,lo,hi})=>{let r=R(x[j]-x[i],x.at(-1)-x[0]);return cmp(lo,r)<=0&&cmp(r,hi)<=0})}
function fullFit(x,y,J){let span=y.at(-1)-y[0],d=x.at(-1)-x[0];return x.length===y.length&&span>2*J&&!!proj(y,x,J,[R(span-2*J,d),R(span+2*J,d)])}
function context(obs,c,chosen,feature){let s=search(obs,c),known=["unique","ambiguous","conflict"].includes(s.state),counts=s.counts||[],o=fullOuter(obs,c.J,true),inside=o.state==="outer"&&chosen.length===obs[0]?.length,ratio=inside?R(chosen[feature[1]]-chosen[feature[0]],L):null,r=o.bounds.find(b=>b.i===feature[0]&&b.j===feature[1]);return [known&&s.s.length?Number(counts.length===1):2,known&&s.s.length?Number(counts.length>1):2,known&&s.s.length?Number(counts.length===1&&s.s.length>1):2,known?Number(s.state==="conflict"):2,inside?Number(outerMember(chosen,o)):2,inside?Number(outerMember(chosen,o)&&!obs.every(y=>fullFit(chosen,y,c.J))):2,ratio&&r?Number(cmp(r.lo,ratio)<=0&&cmp(r.hi,ratio)>=0):2,ratio&&r?Number(cmp(r.lo,ratio)===0&&cmp(r.hi,ratio)===0):2]}
const X=[0,30,60,90,120],Y=[0,20,40,60,80,120],Z=[0,40,60,120],sig=(x,a=3,b=13)=>x.map(v=>Math.round(b+a*v)); 
function vertexOracle(X,Y,J){let L=X.flatMap((x,i)=>[[x,Y[i]-J],[x,Y[i]+J]]),T=[B[0],B[1]];for(let i=0;i<L.length;i++)for(let j=0;j<i;j++)if(L[i][0]!==L[j][0])T.push(R(L[i][1]-L[j][1],L[i][0]-L[j][0]));for(let t of T){if(cmp(t,B[0])<0||cmp(t,B[1])>0)continue;for(let [x,b] of L){let o=b*t[1]-x*t[0];if(X.every((v,i)=>Math.abs(Y[i]*t[1]-v*t[0]-o)<=J*t[1]))return true}}return false}
function direct(x,y,c){if(!valid(y))return "invalid";if(y.length>x.length+c.E)return "conflict";if(Math.min(x.length,y.length)<c.m)return "unresolved";function dfs(i,j,xx,yy,d,e){if(d>c.D||e>c.E)return false;if(i===x.length&&j===y.length)return xx.length>=c.m&&vertexOracle(xx,yy,c.J);if(i<x.length&&j<y.length&&dfs(i+1,j+1,[...xx,x[i]],[...yy,y[j]],d,e))return true;if(i<x.length&&dfs(i+1,j,xx,yy,d+1,e))return true;return j<y.length&&dfs(i,j+1,xx,yy,d,e+1)}return dfs(0,0,[],[],0,0)?"valid":"conflict"}
function capture(x,a,shape,del,spur,J,kind,rnd,ri){let b=ri(10,50),ids=x.map((_,i)=>i);if(kind==="persistent")ids.splice(3,1);else for(let i=0;i<del;i++)ids.splice(ri(0,ids.length-1),1);let truth=ids.map(i=>Math.round(b+a*x[i])+ri(-J,J)),raw=truth.slice();if(spur){let z=ri(3,raw.at(-1)+10);while(raw.some(t=>Math.abs(t-z)<6))z=ri(3,raw.at(-1)+10);raw.push(z);raw.sort((a,b)=>a-b)}let pulse=kind==="merged"?Array.from({length:32},()=>1):shape,gain=kind==="noisy"?.08+.17*rnd():.28+.72*rnd(),noise=kind==="noisy"?.18:.04,y=new Float64Array(raw.at(-1)+pulse.length+8);for(let t of raw)for(let j=0;j<pulse.length;j++)y[t+j]+=gain*pulse[j];let det=[];for(let i=0;i<y.length;i++){y[i]+=(2*rnd()-1)*noise;if(y[i]>.1&&(i===0||y[i-1]<=.1))det.push(i)}let widths=det.map(t=>{let j=t;while(j<y.length&&y[j]>.1)j++;return j-t});return {raw,det,widths}}


function polyConstraints(obs,J){
if(!obs.length||obs.some(y=>!valid(y)||y.length!==obs[0].length||y.length<3||y.some((v,i)=>i&&v-y[i-1]<=2*J))||!Number.isSafeInteger(J)||J<0)return null;
let n=obs[0].length,P=allPairs(n),d=n-2,C=[];
function gap(i,j){let a=Array(d).fill(0),k=0;if(j===n-1)k+=L;else if(j>0)a[j-1]++;if(i===n-1)k-=L;else if(i>0)a[i-1]--;return {a,k}}
let G=P.map(([i,j])=>gap(i,j));for(let i=0;i<n-1;i++){let {a,k}=gap(i,i+1);C.push({a:a.map(v=>-v),b:k})}
for(let y of obs)for(let p=0;p<P.length;p++)for(let q=0;q<P.length;q++){let [i,j]=P[p],[h,k]=P[q],u=y[k]-y[h]-2*J,v=y[j]-y[i]+2*J,g=G[p],f=G[q];C.push({a:g.a.map((z,l)=>u*z-v*f.a[l]),b:v*f.k-u*g.k})}
let uniq=new Map();for(let {a,b} of C){let g=0;for(let v of [...a,b]){let u=Math.abs(v);while(u){let t=g%u;g=u;u=t}}if(!g)continue;let z={a:a.map(x=>x/g),b:b/g};uniq.set([...z.a,z.b].join(","),z)}return {n,C:[...uniq.values()]}}
function inPoly(x,p,den=1){return !!p&&x.length===p.n&&x[0]===0&&x.at(-1)===L*den&&p.C.every(({a,b})=>a.reduce((s,v,i)=>s+v*x[i+1],0)<=b*den)}
function vertices(p){if(!p||p.n!==4)throw Error("only 2D");let C=p.C,out=new Map();for(let i=0;i<C.length;i++)for(let j=0;j<i;j++){let [a,b]=C[i].a,[c,d]=C[j].a,e=C[i].b,f=C[j].b,det=a*d-b*c;if(!det)continue;let u=e*d-b*f,v=a*f-e*c;if(det<0){det=-det;u=-u;v=-v}let x=[0,u,v,L*det];if(inPoly(x,p,det))out.set(JSON.stringify([R(u,det),R(v,det)]),{x,den:det})}return [...out.values()]}
function polyBounds(V){if(!V.length)return [];let result=[];for(let [i,j] of allPairs(4)){let lo=null,hi=null;for(let v of V){let z=R(v.x[j]-v.x[i],L*v.den);lo=lo?mn(lo,z):z;hi=hi?mx(hi,z):z}result.push({i,j,lo,hi})}return result}

function context57(obs,c,chosen,feature){let s=search(obs,c),known=["unique","ambiguous","conflict"].includes(s.state),counts=s.counts||[],o=fullOuter(obs,c.J),inside=o.state==="outer"&&chosen.length===obs[0]?.length,ratio=inside?R(chosen[feature[1]]-chosen[feature[0]],L):null,r=o.bounds.find(b=>b.i===feature[0]&&b.j===feature[1]),p=inside?polyConstraints(obs,c.J):null;return [known&&s.s.length?Number(counts.length===1):2,known&&s.s.length?Number(counts.length>1):2,known&&s.s.length?Number(counts.length===1&&s.s.length>1):2,known?Number(s.state==="conflict"):2,inside?Number(outerMember(chosen,o)):2,inside?Number(outerMember(chosen,o)&&!inPoly(chosen,p)):2,ratio&&r?Number(cmp(r.lo,ratio)<=0&&cmp(r.hi,ratio)>=0):2,ratio&&r?Number(cmp(r.lo,ratio)===0&&cmp(r.hi,ratio)===0):2]}
const fixtures=[
{obs:[sig(X),sig(X,2,19)],c:clean,x:X,f:[0,1]},
{obs:[sig(Z)],c:mild,x:Z,f:[0,1]},
{obs:[[11,41,71,101,131,191,251]],c:heavy,x:Y,f:[0,1]},
{obs:[[0,60,180,300,420]],c:clean,x:X,f:[0,1]},
{obs:[[30,83,134,217,271],[19,70,122,207,260]],c:{...clean,J:2},x:[0,25,50,94,120],f:[0,1]},
{obs:[sig(X)],c:clean,x:[0,20,60,90,120],f:[0,1]},
{obs:[[15,14,28,35]],c:mild,x:Z,f:[0,1]},
{obs:[[11,22]],c:mild,x:Z,f:[0,1]},
{obs:[sig(X),sig(X,2,17)],c:{...clean,J:2},x:X,f:[1,2]},
{obs:[sig(X),sig([0,20,60,90,120])],c:clean,x:X,f:[0,1]},
{obs:[sig(Z)],c:clean,x:[0,30,60,120],f:[1,2]},
{obs:[sig(Y,2,30)],c:clean,x:Y,f:[0,5]}];
const A=["vrenvak","vrenmek","vrenshun","vrenkor","vrenfen","vrenbir","vrengak","vrenpaz"],AND='varkor',OR='varkal',NOT='krevneg';
const C=fixtures.map(z=>context57(z.obs,z.c,z.x,z.f)),not=x=>x===2?2:1-x,and=(x,y)=>x===0||y===0?0:x===1&&y===1?1:2,or=(x,y)=>x===1||y===1?1:x===0&&y===0?0:2;
function parse(s){let a=s.split(" "),i=0;function f(){let t=a[i++];if(A.includes(t))return t;if(t===NOT)return [t,f()];if(t===AND||t===OR)return [t,f(),f()];throw Error("bad token")}let q=f();if(i!==a.length)throw Error("trailing token");return q}
function serial(t){return typeof t==="string"?t:t.map(serial).join(" ")}
function ev(t,c){if(typeof t==="string")return c[A.indexOf(t)];let x=ev(t[1],c);return t[0]===NOT?not(x):t[0]===AND?and(x,ev(t[2],c)):or(x,ev(t[2],c))}
const possibilities=v=>v===2?[false,true]:[!!v];function truthOracle(t,c){if(typeof t==="string")return c[A.indexOf(t)];let a=possibilities(truthOracle(t[1],c)),b=t[0]===NOT?[]:possibilities(truthOracle(t[2],c)),out=new Set();if(t[0]===NOT)a.forEach(x=>out.add(!x));else for(let x of a)for(let y of b)out.add(t[0]===AND?x&&y:x||y);return out.size===2?2:Number([...out][0])}
let levels=[A],forms=A.slice();for(let d=1;d<=3;d++){let l=[];for(let t of levels[d-1])for(let op of [AND,OR])for(let a of A)l.push([op,t,a]);levels.push(l);forms.push(...l)}forms.push(...A.map(x=>[NOT,x]));let tested=0,errors=0,roundtrip=0,profiles=new Set();for(let t of forms){let x=parse(serial(t));if(serial(x)!==serial(t))roundtrip++;let p=[];for(let c of C){let y=ev(x,c);p.push(y);tested++;if(y!==truthOracle(t,c))errors++}profiles.add(p.join(""))}
let bad=["","vrenvak vrenmek","varkor vrenvak","krevneg","badword","varkal vrenvak vrenmek vrenshun","vrenvak  vrenmek","varkor badword vrenkor"],rejected=0;for(let x of bad)try{parse(x)}catch{rejected++}
const ex=[AND,"vrenvak","vrenpaz"],ex2=[AND,"vrenfen","vrenbir"];let scenes=levels.flatMap((a,i)=>{let n=[8,16,20,20][i];return Array.from({length:n},(_,j)=>a[Math.floor(j*a.length/n)])}).map(serial);
return {contexts:C,depthCounts:levels.map(x=>x.length),unary:8,structures:forms.length,uniqueSyntax:new Set(forms.map(serial)).size,roundtripFailures:roundtrip,evaluations:tested,errors,truthProfiles:profiles.size,malformed:bad.length,rejected,examples:[[serial(ex),ev(ex,C[0])],[serial(ex2),ev(ex2,C[4])]],grammarScenes:scenes}

}
console.log(JSON.stringify(grammar57(),null,2));