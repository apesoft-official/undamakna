const core60=require('./Undamakna-060-Core.js');
const core59=require('./Undamakna-059-Core.js');
const fs=require('fs');
function audit60(oldSource,record){
const C=core60(),{base:B,clean,norm,pk,fc,line,hk,solve,support,centroid,project,inI,ratio,fixed,rng,coords,synth,wave,vertexOracle,combinations,branchInterval,summ,sjson}=C;
let oldFunc=oldSource.slice(oldSource.indexOf("function rounding59"),oldSource.lastIndexOf("\nconsole.log")),out=eval("("+oldFunc+")")(),same=JSON.stringify({...out,logs:undefined})===JSON.stringify(record.rounding);
let oldEval=oldFunc.slice(0,oldFunc.indexOf("let rand=rng"))+"return anyRate;\n}",oldAny=eval("("+oldEval+")")(),rand=rng(60091),ri=(a,b)=>a+Math.floor(rand()*(b-a+1));let full=0,fullErr=0,cal=0,calErr=0,bound=0,boundErr=0,endpoint=0,endpointErr=0,branchWitness=null;
function gen(n){let a=[0,1200];while(a.length<n){let x=ri(80,1120);if(a.every(t=>Math.abs(t-x)>=80))a.push(x)}return norm([...a.sort((x,y)=>x-y).slice(1,-1),10])}
function calOracle(n,p,obs,c,a,b){let y=synth(p,a,b);for(let k=Math.max(c.m,n-c.D,obs.length-c.E);k<=Math.min(n,obs.length);k++)for(let i of combinations(n,k))for(let j of combinations(obs.length,k))if(i.every((v,z)=>y[v]===obs[j[z]]))return true;return false}
for(let i=0;i<360;i++){let n=3+i%3,p=gen(n),a=norm([ri(4,10),2]),b=norm([ri(1000,5000),100]),y=synth(p,a,b);if(i%2)y[ri(0,n-1)]+=ri(-2,2);full++;fullErr+=Number(fixed(n,p,[y],clean)!==oldAny(p,y));let c={...clean,D:1,E:1},q=wave(p,a,b,ri(0,1),ri(0,1),i%3===0?1:0,0,rand).det;cal++;calErr+=Number(fixed(n,p,[q],c,"known",[{a,b}])!==calOracle(n,p,q,c,a,b))}
for(let i=0;i<12;i++){let n=3+i%3,p=gen(n),c={...clean,D:i%2,E:0},obs=[wave(p,norm([ri(4,10),2]),norm([ri(1000,5000),100]),ri(0,c.D),0,0,0,rand).det],s=solve(obs,c,[n]);if(s.state!=="valid")continue;for(let P of s.ar[0].P.slice(0,2)){let pts=[...P.V.slice(0,4),centroid(P.V)];for(let q of pts){bound++;boundErr+=Number(support(s,n,q)!==fixed(n,q,obs,c,"oracle"));if(!branchWitness&&support(s,n,q,true)&&!support(s,n,q))branchWitness={n,obs,c,q,oracle:fixed(n,q,obs,c,"oracle")}}
for(let j=1;j<n-1;j++){let I=branchInterval(P,n,0,j);for(let [r,want] of [[I.lo,I.lc],[I.hi,I.hc]]){let h=B.gap(n,0,j).map(v=>v*r[1]);h[h.length-1]-=120n*r[0];let V=vertexOracle([...P.H,h,h.map(v=>-v)],n-2),got=V.length>0&&P.S.every(h=>V.some(v=>line(h,v)<0n));endpoint++;endpointErr+=Number(got!==want)}}}}
return JSON.parse(sjson({seed:60091,priorRoundingSame:same,full,fullErr,cal,calErr,bound,boundErr,endpoint,endpointErr,branchWitness}))
}
console.log(JSON.stringify(audit60(fs.readFileSync('Undamakna-059-Rounding.js','utf8'),JSON.parse(fs.readFileSync('Undamakna-059-Results.json','utf8'))),null,2));