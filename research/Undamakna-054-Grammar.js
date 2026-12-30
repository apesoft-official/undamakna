function grammar54(){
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

const prior=[R(9,10),R(11,10)],reference=[0,37,113,241,463],parts=[[0,0,0],[0,0,1],[0,1,0],[0,1,1],[0,1,2]];
function fit(x,y,J,B=prior){if(x.length!==y.length||!Number.isSafeInteger(J)||J<0||!x.every((v,i)=>Number.isSafeInteger(v)&&(!i||v>x[i-1]))||!y.every(Number.isSafeInteger)||cmp(B[0],R(0))<=0||cmp(B[0],B[1])>0)return {status:"invalid",interval:null};if(x.length<2)return {status:"unresolved",interval:B};let a=proj(y,x,J,B);return {status:a?"valid":"conflict",interval:a}}
function groupCal(F,G){if(F.length!==G.length||F.some(f=>!f.interval||["invalid","conflict"].includes(f.status)))return {status:"invalid"};let C=[];for(let i=0;i<F.length;i++){let g=G[i],a=F[i].interval;if(!C[g])C[g]=a;else C[g]=[mx(C[g][0],a[0]),mn(C[g][1],a[1])];if(cmp(C[g][0],C[g][1])>0)return {status:"excluded"}}return {status:"valid",C}}
function family(P,F,parts,D=domain){if(!parts.length||F.some(f=>!f.interval))return {status:"unresolved",possible:[],necessary:[],admitted:[],excluded:[]};let admitted=[],excluded=[],res=[];for(let G of parts){let c=groupCal(F,G);if(c.status==="invalid")return {status:"unresolved",possible:[],necessary:[],admitted:[],excluded:[]};if(c.status==="excluded"){excluded.push(G);continue}admitted.push(G);res.push(grouped(P,G,c.C,D))}if(!res.length)return {status:"unresolved",possible:[],necessary:[],admitted,excluded};let possible=union(res.flatMap(r=>r.intervals)),necessary=D;for(let r of res)necessary=meet(necessary,r.intervals);return {status:"evaluated",possible,necessary,admitted,excluded}}

const A=["vrelzak","vrelmek","vrelshun","vrelkor","vrelfen","vrelbir","vrelgak","vrelpaz"],AND="varkor",OR="varkal",NOT="krevneg",V=(...xs)=>({status:"valid",intervals:xs.map(x=>[R(x[0]),R(x[1])])}),U={status:"unknown",intervals:[]},anchor=[0,100,200],at=s=>[10,10+s,10+2*s];
const fixtures=[
{X:[anchor,anchor,anchor],Y:[at(100),at(100),at(110)],J:0,P:[V([30,30]),V([30,30]),V([33,33])],G:[0,0,0],T:R(30)},
{X:[anchor,anchor],Y:[at(100),at(100)],J:0,P:[V([30,30]),V([33,33])],G:[0,0],T:R(30)},
{X:[[0],anchor],Y:[[10],at(100)],J:2,P:[U,V([30,30])],G:[0,0],T:R(30)},
{X:[anchor,anchor,anchor],Y:[at(93),at(100),at(107)],J:0,P:[V([28,30]),V([30,30]),V([32,33])],G:[0,1,2],T:R(30)},
{X:[anchor,anchor],Y:[[10,110,270],at(100)],J:2,P:[V([30,30]),V([30,30])],G:[0,0],T:R(30)},
{X:[[0,100],[0]],Y:[[10],[10]],J:1,P:[V([30,30]),V([30,30])],G:[0,1],T:R(30)},
{X:[anchor,anchor],Y:[at(100),at(100)],J:0,P:[V([30,30]),V([30,30])],G:[0,0],T:R(30)},
{X:[anchor,anchor],Y:[at(90),at(110)],J:0,P:[V([27,27]),V([33,33])],G:[0,0],T:R(30)},
{X:[[0],[0],[0]],Y:[[10],[10],[10]],J:3,P:[U,U,U],G:[0,0,0],T:R(30)}];
function context(f){let {X,Y,J,P,G,T}=f,F=X.map((x,i)=>fit(x,Y[i],J)),first=F[0],H=P.length===3?parts:[[0,0],[0,1]],g=groupCal(F,G),fa=family(P,F,H),old=family(P,F.map(()=>({status:"unresolved",interval:prior})),H),bad=fa.status!=="evaluated",isValid=first.status==="invalid"?2:Number(first.status==="valid"),narrow=first.interval?Number(cmp(first.interval[0],prior[0])>0||cmp(first.interval[1],prior[1])<0):2;
return [isValid,first.status==="invalid"?2:Number(first.status==="conflict"),first.status==="invalid"?2:Number(first.status==="unresolved"),g.status==="invalid"?2:Number(g.status==="excluded"),bad?2:Number(con(old.possible,T)&&!con(fa.possible,T)),g.status==="invalid"?2:g.status==="excluded"?0:Number(!grouped(P,G,g.C).intervals.length),bad?2:Number(fa.admitted.length===1),narrow]}
const C=fixtures.map(context),not=x=>x===2?2:1-x,and=(x,y)=>x===0||y===0?0:x===1&&y===1?1:2,or=(x,y)=>x===1||y===1?1:x===0&&y===0?0:2;
function parse(s){let a=s.split(" "),i=0;function f(){let t=a[i++];if(A.includes(t))return t;if(t===NOT)return [t,f()];if(t===AND||t===OR)return [t,f(),f()];throw Error("bad token")}let q=f();if(i!==a.length)throw Error("trailing token");return q}
function serial(t){return typeof t==="string"?t:t.map(serial).join(" ")}
function ev(t,c){if(typeof t==="string")return c[A.indexOf(t)];let x=ev(t[1],c);return t[0]===NOT?not(x):t[0]===AND?and(x,ev(t[2],c)):or(x,ev(t[2],c))}
const possibilities=v=>v===2?[false,true]:[!!v];function truthOracle(t,c){if(typeof t==="string")return c[A.indexOf(t)];let a=possibilities(truthOracle(t[1],c)),b=t[0]===NOT?[]:possibilities(truthOracle(t[2],c)),out=new Set();if(t[0]===NOT)a.forEach(x=>out.add(!x));else for(let x of a)for(let y of b)out.add(t[0]===AND?x&&y:x||y);return out.size===2?2:Number([...out][0])}
let levels=[A],all=A.slice();for(let d=1;d<=2;d++){let l=[];for(let t of levels[d-1])for(let op of [AND,OR])for(let a of A)l.push([op,t,a]);levels.push(l);all.push(...l)}all.push(...A.map(x=>[NOT,x]));let tested=0,errors=0,roundtrip=0,profiles=new Set();for(let t of all){let x=parse(serial(t));if(serial(x)!==serial(t))roundtrip++;let p=[];for(let c of C){let y=ev(x,c);p.push(y);tested++;if(y!==truthOracle(t,c))errors++}profiles.add(p.join(""))}
let bad=["","vrelzak vrelmek","varkor vrelzak","krevneg","badword","varkal vrelzak vrelmek vrelshun","vrelzak  vrelmek","varkor badword vrelkor"],rejected=0;for(let x of bad)try{parse(x)}catch{rejected++}
const ex=[AND,"vrelkor",[NOT,"vrelgak"]],ex2=[AND,"vrelfen","vrelbir"];let scenes=all.filter((_,i)=>i%34===0).slice(0,64).map(serial);
return {fixtures,contexts:C,depthCounts:levels.map(x=>x.length),unary:8,structures:all.length,uniqueSyntax:new Set(all.map(serial)).size,roundtripFailures:roundtrip,evaluations:tested,errors,truthProfiles:profiles.size,malformed:bad.length,rejected,examples:[[serial(ex),ev(ex,C[0])],[serial(ex2),ev(ex2,C[1])]],grammarScenes:scenes}

}
console.log(JSON.stringify(grammar54(),null,2));