function grammar56(){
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

const F=comb(11,3).map(a=>[0,...a.map(i=>i+1),12]),B=[R(12),R(40)],eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),valid=a=>Array.isArray(a)&&a.every((v,i)=>Number.isSafeInteger(v)&&(!i||v>a[i-1]));
const clean={J:0,D:0,E:0,m:5},mild={J:2,D:1,E:1,m:4},heavy={J:2,D:2,E:1,m:3};
const cache=new Map();
function pairs(N,M,D,E,m){let key=[N,M,D,E,m].join(","),q=cache.get(key);if(q)return q;q=[];for(let k=Math.min(N,M);k>=Math.max(m,N-D,M-E);k--)for(let xi of comb(N,k))for(let yi of comb(M,k))q.push([xi,yi]);cache.set(key,q);return q}
function compatible(x,y,c){if(!valid(y))return "invalid";if(y.length>x.length+c.E)return "conflict";if(Math.min(x.length,y.length)<c.m)return "unresolved";for(let [xi,yi] of pairs(x.length,y.length,c.D,c.E,c.m))if(proj(yi.map(j=>y[j]),xi.map(i=>x[i]),c.J,B))return "valid";return "conflict"}
function search(obs,c,start=F.map((_,i)=>i)){let s=start.slice(),sizes=[],informed=0,examined=0,unknown=0;for(let y of obs){if(!valid(y))return {state:"invalid",s:[],sizes,informed,examined,unknown};if(y.length<c.m){unknown++;sizes.push(s.length);continue}informed++;s=s.filter(i=>{examined++;return compatible(F[i],y,c)==="valid"});sizes.push(s.length)}return {state:!informed?"unresolved":!s.length?"conflict":s.length===1?"unique":"ambiguous",s,sizes,informed,examined,unknown}}
function held(s,obs,c){if(s.state!=="unique")return 2;let z=obs.map(y=>compatible(F[s.s[0]],y,c));return z.some(v=>v==="conflict"||v==="invalid")?0:z.every(v=>v==="valid")?1:2}
const features=x=>[...x.slice(1,-1),...x.slice(1).map((v,i)=>v-x[i])];
function featureConsensus(s){if(!["unique","ambiguous"].includes(s.state))return [];return features(F[s.s[0]]).map((v,i)=>s.s.every(j=>features(F[j])[i]===v)?v:null)}
function membership(s,i,v){if(!["unique","ambiguous"].includes(s.state))return [2,2];let k=s.s.map(j=>features(F[j])[i]===v);return [Number(k.every(Boolean)),Number(k.some(Boolean)&&!k.every(Boolean))]}
function context(train,test,c,fi,v){let s=search(train,c),end=search([...train,...test],c),known=["unique","ambiguous","conflict"].includes(s.state),q=membership(s,fi,v);return [known?Number(s.s.length>0):2,known?Number(s.state==="unique"):2,known?Number(s.state==="ambiguous"):2,known?Number(s.state==="conflict"):2,held(s,test,c),known&&["unique","ambiguous","conflict"].includes(end.state)?Number(s.state==="ambiguous"&&end.state==="unique"):2,...q]}
const signal=(x,a=20,b=11)=>x.map(v=>b+a*v),X=[0,2,5,9,12],Z=[0,2,5,10,12],Y=[0,1,4,7,12],sub=[0,2,5,12];
const fixtures=[
{train:[signal(X)],test:[signal(X,30,19)],c:clean,fi:0,v:2},
{train:[signal(sub)],test:[signal(sub,30,19)],c:mild,fi:0,v:2},
{train:[signal(sub)],test:[signal(X)],c:{J:0,D:1,E:0,m:4},fi:2,v:9},
{train:[signal(X),signal(Y)],test:[signal(X)],c:clean,fi:0,v:2},
{train:[signal(X)],test:[signal(Y)],c:clean,fi:0,v:1},
{train:[[17,41]],test:[signal(X)],c:mild,fi:1,v:5},
{train:[[17,16,40,90]],test:[signal(X)],c:mild,fi:1,v:5},
{train:[signal([0,1.5,5.25,8.75,12],20,11)],test:[signal(X)],c:clean,fi:0,v:2},
{train:[signal(X)],test:[[17,41]],c:clean,fi:0,v:2},
{train:[signal([0,2,5,9])],test:[signal(X)],c:mild,fi:1,v:5},
];
// Independent direct geometric witness: feasible polygon in scale-offset plane has vertex on scale bound or pair of residual-bound lines.
function vertexOracle(X,Y,J){let L=X.flatMap((x,i)=>[[x,Y[i]-J],[x,Y[i]+J]]),T=[B[0],B[1]];for(let i=0;i<L.length;i++)for(let j=0;j<i;j++)if(L[i][0]!==L[j][0])T.push(R(L[i][1]-L[j][1],L[i][0]-L[j][0]));for(let t of T){if(cmp(t,B[0])<0||cmp(t,B[1])>0)continue;for(let [x,b] of L){let o=b*t[1]-x*t[0];if(X.every((v,i)=>Math.abs(Y[i]*t[1]-v*t[0]-o)<=J*t[1]))return true}}return false}
function direct(x,y,c){if(!valid(y))return "invalid";if(y.length>x.length+c.E)return "conflict";if(Math.min(x.length,y.length)<c.m)return "unresolved";function dfs(i,j,xx,yy,d,e){if(d>c.D||e>c.E)return false;if(i===x.length&&j===y.length)return xx.length>=c.m&&vertexOracle(xx,yy,c.J);if(i<x.length&&j<y.length&&dfs(i+1,j+1,[...xx,x[i]],[...yy,y[j]],d,e))return true;if(i<x.length&&dfs(i+1,j,xx,yy,d+1,e))return true;return j<y.length&&dfs(i,j+1,xx,yy,d,e+1)}return dfs(0,0,[],[],0,0)?"valid":"conflict"}
function normalize(x){return x.map(v=>R(v-x[0],x.at(-1)-x[0]))}
function capture(x,a,shape,del,spur,J,kind,rnd,ri){let b=ri(10,50),ids=x.map((_,i)=>i);if(kind==="persistent")ids.splice(3,1);else for(let i=0;i<del;i++)ids.splice(ri(0,ids.length-1),1);let truth=ids.map(i=>Math.round(b+a*x[i])+ri(-J,J)),raw=truth.slice();if(spur){let z=ri(3,raw.at(-1)+10);while(raw.some(t=>Math.abs(t-z)<6))z=ri(3,raw.at(-1)+10);raw.push(z);raw.sort((a,b)=>a-b)}let pulse=kind==="merged"?Array.from({length:32},()=>1):shape,gain=kind==="noisy"?.08+.17*rnd():.28+.72*rnd(),noise=kind==="noisy"?.18:.04,y=new Float64Array(raw.at(-1)+pulse.length+8);for(let t of raw)for(let j=0;j<pulse.length;j++)y[t+j]+=gain*pulse[j];let det=[];for(let i=0;i<y.length;i++){y[i]+=(2*rnd()-1)*noise;if(y[i]>.1&&(i===0||y[i-1]<=.1))det.push(i)}return {raw,det}}

const A=["naskvar","naskmek","naskshun","naskkor","naskfen","naskbir","naskgak","naskpaz"],AND='varkor',OR='varkal',NOT='krevneg';
const C=fixtures.map(z=>context(z.train,z.test,z.c,z.fi,z.v)),not=x=>x===2?2:1-x,and=(x,y)=>x===0||y===0?0:x===1&&y===1?1:2,or=(x,y)=>x===1||y===1?1:x===0&&y===0?0:2;
function parse(s){let a=s.split(" "),i=0;function f(){let t=a[i++];if(A.includes(t))return t;if(t===NOT)return [t,f()];if(t===AND||t===OR)return [t,f(),f()];throw Error("bad token")}let q=f();if(i!==a.length)throw Error("trailing token");return q}
function serial(t){return typeof t==="string"?t:t.map(serial).join(" ")}
function ev(t,c){if(typeof t==="string")return c[A.indexOf(t)];let x=ev(t[1],c);return t[0]===NOT?not(x):t[0]===AND?and(x,ev(t[2],c)):or(x,ev(t[2],c))}
const possibilities=v=>v===2?[false,true]:[!!v];function truthOracle(t,c){if(typeof t==="string")return c[A.indexOf(t)];let a=possibilities(truthOracle(t[1],c)),b=t[0]===NOT?[]:possibilities(truthOracle(t[2],c)),out=new Set();if(t[0]===NOT)a.forEach(x=>out.add(!x));else for(let x of a)for(let y of b)out.add(t[0]===AND?x&&y:x||y);return out.size===2?2:Number([...out][0])}
let levels=[A],all=A.slice();for(let d=1;d<=3;d++){let l=[];for(let t of levels[d-1])for(let op of [AND,OR])for(let a of A)l.push([op,t,a]);levels.push(l);all.push(...l)}all.push(...A.map(x=>[NOT,x]));let tested=0,errors=0,roundtrip=0,profiles=new Set();for(let t of all){let x=parse(serial(t));if(serial(x)!==serial(t))roundtrip++;let p=[];for(let c of C){let y=ev(x,c);p.push(y);tested++;if(y!==truthOracle(t,c))errors++}profiles.add(p.join(""))}
let bad=["","naskvar naskmek","varkor naskvar","krevneg","badword","varkal naskvar naskmek naskshun","naskvar  naskmek","varkor badword naskkor"],rejected=0;for(let x of bad)try{parse(x)}catch{rejected++}
const ex=[AND,"naskmek","naskfen"],ex2=[AND,"naskshun","naskpaz"];let scenes=levels.flatMap((a,i)=>{let n=[8,16,20,20][i];return Array.from({length:n},(_,j)=>a[Math.floor(j*a.length/n)])}).map(serial);
return {contexts:C,depthCounts:levels.map(x=>x.length),unary:8,structures:all.length,uniqueSyntax:new Set(all.map(serial)).size,roundtripFailures:roundtrip,evaluations:tested,errors,truthProfiles:profiles.size,malformed:bad.length,rejected,examples:[[serial(ex),ev(ex,C[0])],[serial(ex2),ev(ex2,C[1])]],grammarScenes:scenes}

}
console.log(JSON.stringify(grammar56(),null,2));