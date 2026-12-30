module.exports=function(e){
const A=["threkav","threkem","threkir","threkol","threkun","threkash","threkesh","threkish"],ALL="zulvar",ANY="zulkav",AND="varkor",OR="varkal",NOT="krevneg",ser=t=>typeof t==="string"?t:t.map(ser).join(" "),assert=(x,m)=>{if(!x)throw Error(m)};
function parse(s){let t=s.split(" "),i=0,q=t[i++];if(![ALL,ANY].includes(q))throw Error("scope");function expr(d=0){if(d>16)throw Error("depth");let w=t[i++];if(A.includes(w))return w;if(w===NOT)return [w,expr(d+1)];if([AND,OR].includes(w))return [w,expr(d+1),expr(d+1)];throw Error("token")}let x=expr();if(i!==t.length)throw Error("trailing");return [q,x]}
function atoms(p,k,m){return [p.g===0,p.h===0,p.g===1,p.h===1,p.admitted,k===5,m[0]===null,m.every(x=>x===null)]}
function independent(a,b,k,r,m){let p=e.oracle(a,b,k,r,m);return [p.g<1,p.h<1,p.g===1,p.h===1,p.g<2&&p.h<2,e.pairs[k][0].includes(2)&&e.pairs[k][0].includes(3),m[0]==null,m.filter(x=>x!==null).length===0]}
function point(t,v){if(typeof t==="string")return v[A.indexOf(t)];if(t[0]===NOT)return !point(t[1],v);return t[0]===AND?point(t[1],v)&&point(t[2],v):point(t[1],v)||point(t[2],v)}
function vector(x){let all=(1n<<BigInt(x.F.length))-1n,z=A.map(()=>0n);x.F.forEach(([b,k],j)=>atoms(e.profile(x.a,b,k,x.r,x.m),k,x.m).forEach((v,i)=>{if(v)z[i]|=1n<<BigInt(j)}));function evalBit(t){if(typeof t==="string")return z[A.indexOf(t)];let a=evalBit(t[1]);if(t[0]===NOT)return all^a;return t[0]===AND?a&evalBit(t[2]):a|evalBit(t[2])}return t=>x.F.length&&(x.r.some(v=>v!==null)||x.m.some(v=>v!==null))?Number(t[0]===ALL?evalBit(t[1])===all:evalBit(t[1])!==0n):2}
let contexts=[];
for(let mode of e.stats.modes){let l=e.logs.find(x=>x.mode===mode);contexts.push({label:mode+" admitted",a:l.a,r:l.r,m:l.m,F:l.F.pairs},{label:mode+" rival contexts",a:l.a,r:l.r,m:l.m,F:[[l.b,l.k],[l.c,l.l]]})}
// Distinct witnesses: one candidate fits marker exactly, a different candidate fits reference exactly.
let worked=null;
for(let h of e.hardRows){let A=[h.b,h.k],B=[h.c,h.l],p=e.profile(h.a,...A,h.r,h.m),q=e.profile(h.a,...B,h.r,h.m);if(p.h===0&&p.g!==0&&q.g===0&&q.h!==0){worked={label:"separate witnesses",a:h.a,r:h.r,m:h.m,F:[A,B]};break}}
// Some injected reference substitutions may not alter all reference slots; fixed constructed context remains available.
if(!worked){let a=1,r=[2,4,2,1],m=e.code(5).map(i=>1<<i);worked={label:"separate witnesses",a,r,m,F:[[0,5],[1,0]]}}
contexts.unshift(worked,{label:"empty",a:1,r:[1,2,1,2],m:[1,2,4],F:[]},{label:"all absent",a:1,r:[null,null,null,null],m:[null,null,null],F:[[0,0]]});
let forms=A.slice(),levels=[A];for(let d=1;d<=2;d++){let out=[];for(let x of levels[d-1])for(let op of [AND,OR])for(let a of A)out.push([op,x,a]);levels.push(out);forms.push(...out)}
forms.push(...A.map(a=>[NOT,a]),...A.flatMap(a=>[[AND,a,[NOT,a]],[OR,a,[NOT,a]]]));let S=forms.flatMap(x=>[[ALL,x],[ANY,x]]),evals=contexts.map(vector),D=contexts.map(x=>x.F.map(([b,k])=>independent(x.a,b,k,x.r,x.m))),errors=0,roundtrip=0,count=0,profiles=new Set();
for(let t of S){let p=parse(ser(t));roundtrip+=Number(ser(p)!==ser(t));let v=contexts.map((x,i)=>{let y=evals[i](p),z=x.F.length&&(x.r.some(v=>v!==null)||x.m.some(v=>v!==null))?Number(t[0]===ALL?D[i].every(v=>point(t[1],v)):D[i].some(v=>point(t[1],v))):2;errors+=Number(y!==z);count++;return y});profiles.add(v.join(""))}
let examples=["zulkav threkav","zulkav threkem","zulkav varkor threkav threkem","zulvar varkal threkav threkem","zulkav threkun","zulkav threkash","zulkav threkesh","zulkav threkish"].map(s=>[s,...evals.map(f=>f(parse(s)))]);assert(examples[0][1]===1&&examples[1][1]===1&&examples[2][1]===0,"worked example");
let malformed=["","threkav",ALL,ANY+" "+ALL+" threkav",ALL+" "+AND+" threkav",ALL+" threkav threkem",ANY+" badword",ANY+"  threkav"],rejected=0;for(let s of malformed)try{parse(s)}catch{rejected++}assert(!errors&&!roundtrip&&rejected===8,"grammar");
let chosen=new Set(examples.map(x=>x[0]));for(let j=0;j<S.length&&chosen.size<64;j++)chosen.add(ser(S[(j*73)%S.length]));return {contexts,depthCounts:levels.map(x=>x.length),structures:S.length,uniqueSyntax:new Set(S.map(ser)).size,evaluations:count,errors,roundtrip,profiles:profiles.size,malformed:8,rejected,examples,grammarScenes:[...chosen]}
};
