function family53(){
const R=(n,d=1)=>{if(!d)throw Error("zero");if(d<0){n=-n;d=-d}let a=Math.abs(n),b=d;while(b){let c=a%b;a=b;b=c}return [n/a,d/a]},cmp=(a,b)=>Math.sign(a[0]*b[1]-b[0]*a[1]),mx=(a,b)=>cmp(a,b)>=0?a:b,mn=(a,b)=>cmp(a,b)<=0?a:b,div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),con=(I,t)=>I.some(([a,b])=>cmp(a,t)<=0&&cmp(b,t)>=0);
function union(q){let o=[];for(let [a,b] of q.slice().sort((x,y)=>cmp(x[0],y[0])||cmp(x[1],y[1]))){let l=o.at(-1);if(l&&cmp(l[1],a)>=0)l[1]=mx(l[1],b);else o.push([a,b])}return o}
function indices(m,N){let o=[];function f(a){if(a.length===m){o.push(a);return}for(let i=a.at(-1)+1;i<=N-m+a.length;i++)f([...a,i])}f([0]);return o}
function subsets(t,e,min,N){let a=[];if(t.length>=min&&t.length<=N)a.push({v:t,discard:-1});if(e>=1&&t.length-1>=min&&t.length-1<=N)for(let i=0;i<t.length;i++)a.push({v:t.filter((_,j)=>i!==j),discard:i});return a}
function proj(t,I,J,B){let l=B[0],h=B[1];for(let j=1;j<t.length;j++)for(let i=0;i<j;i++){let delta=t[j]-t[i],n=I[j]-I[i];l=mx(l,R(delta-2*J,n));h=mn(h,R(delta+2*J,n));if(cmp(l,h)>0)return null}return [l,h]}
function infer(t,J,cal,N=11,min=8,e=1,B=[R(8),R(180)]){if(!t.every(Number.isSafeInteger)||t.some((x,i)=>i&&x<=t[i-1])||!Number.isSafeInteger(J)||J<0||cmp(cal[0],R(0))<=0||cmp(cal[0],cal[1])>0)return {status:"unknown",intervals:[],branches:0,discardChoices:[]};let q=[],disc=new Set(),n=0;for(const {v,discard} of subsets(t,e,min,N))for(let I of indices(v.length,N)){n++;let a=proj(v,I,J,B);if(a){q.push([div(a[0],cal[1]),div(a[1],cal[0])]);disc.add(discard)}}return {status:q.length?"valid":"unknown",intervals:union(q),branches:q.length,examined:n,discardChoices:[...disc]}}
function pair(a,b){if(a.status!=="valid"||b.status!=="valid")return 2;return Number(a.intervals.some(([l,h])=>b.intervals.some(([x,y])=>cmp(l,y)<=0&&cmp(x,h)<=0)))}

const unit=[R(1),R(1)],domain=[[R(1),R(300)]],locBound=[R(8),R(220)];
function meet(A,B){let q=[];for(let [a,b] of A)for(let [c,d] of B){let l=mx(a,c),h=mn(b,d);if(cmp(l,h)<=0)q.push([l,h])}return union(q)}
function quotient(I,C){return union(I.map(([a,b])=>[div(a,C[1]),div(b,C[0])]))}
function grouped(P,G,C,D=domain){if(P.length!==G.length||!P.length||G.some(g=>!Number.isInteger(g)||g<0||!C[g])||C.some(c=>!c||cmp(c[0],R(0))<=0||cmp(c[0],c[1])>0))return {status:2,intervals:[],reason:"invalid calibration or assignment"};let all=D,unknown=false,groups=[];for(let g of new Set(G)){let ix=G.map((v,i)=>v===g?i:-1).filter(i=>i>=0),known=ix.filter(i=>P[i].status==="valid");unknown ||= known.length!==ix.length;if(!known.length)continue;let I=P[known[0]].intervals;for(let i of known.slice(1))I=meet(I,P[i].intervals);groups.push({g,known,local:I});all=meet(all,quotient(I,C[g]));if(!all.length)return {status:0,intervals:[],groups}}return {status:unknown?2:1,intervals:all,groups}}
function independent(P,G,C,D){return grouped(P,P.map((_,i)=>i),G.map(g=>C[g]),D)}
// Independently ask whether a particular proposed nominal period T has some shared scale in each group.
// Enumerate one interval component per resolved pilot and test maximum lower/minimum upper ratios as integers/rationals.
function oracle(P,G,C,T){for(let g of new Set(G)){let K=P.filter((p,i)=>G[i]===g&&p.status==="valid");function go(i,lo,hi){if(cmp(lo,hi)>0)return false;if(i===K.length)return true;return K[i].intervals.some(([a,b])=>go(i+1,mx(lo,div(a,T)),mn(hi,div(b,T))))}if(!go(0,C[g][0],C[g][1]))return false}return true}

const support=m=>m===0?{status:"unknown",intervals:[]}:{status:"valid",intervals:[0,1,2].filter(i=>m&(1<<i)).map(i=>[R(2+2*i),R(2+2*i)])};
const parts=[[0,0,0],[0,0,1],[0,1,0],[0,1,1],[0,1,2]],C=Array.from({length:3},()=>[R(1,2),R(3,2)]);
function family(P,G,C){if(!G.length)return {status:"invalid",possible:[],necessary:[]};let X=G.map(g=>grouped(P,g,C));if(X.some(x=>x.reason))return {status:"invalid",possible:[],necessary:[]};let possible=union(X.flatMap(x=>x.intervals)),necessary=domain;for(let x of X)necessary=meet(necessary,x.intervals);return {status:"valid",possible,necessary}}
let tests=0,errors=0,partitionDependent=0,independentDominanceFailures=0,dominanceChecks=0;
for(let a=0;a<8;a++)for(let b=0;b<8;b++)for(let c=0;c<8;c++){let P=[a,b,c].map(support),verdict=Array.from({length:12},(_,i)=>parts.map(g=>oracle(P,g,C,R(i+1))));for(let mask=1;mask<32;mask++){let select=parts.map((_,i)=>i).filter(i=>mask&(1<<i)),f=family(P,select.map(i=>parts[i]),C);for(let i=1;i<=12;i++){let v=select.map(k=>verdict[i-1][k]),any=Number(v.some(Boolean)),every=Number(v.every(Boolean)),A=Number(con(f.possible,R(i))),E=Number(con(f.necessary,R(i)));tests++;if(A!==any||E!==every)errors++;partitionDependent+=Number(A&&!E);if(mask&16){dominanceChecks++;independentDominanceFailures+=Number(A!==Number(verdict[i-1][4]))}}}}
return {tests,errors,partitionDependent,dominanceChecks,independentDominanceFailures,emptyFamily:family([support(1)],[],C)}

}
console.log(JSON.stringify(family53(),null,2));