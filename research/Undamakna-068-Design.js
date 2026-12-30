function design68(old,logs){
const key=x=>x.join(','),le=(a,b)=>a.every((x,i)=>x<=b[i]),assert=(b,m)=>{if(!b)throw Error(m)},eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const pairs=old.design.pairs,base=old.design.policies.map(p=>({name:p.name,budgets:p.budgets})),P=base.flatMap(p=>[p,{name:p.name+"-reverse",budgets:p.budgets.slice().reverse()}]);
let families=[{name:"clean-double-or-reverse",P:P.slice(0,2)},{name:"deletion-insertion-or-reverse",P:P.slice(2,4)},{name:"ramp-or-reverse",P:P.slice(4,6)},{name:"all-six",P},{name:"all-uniform-rectangles",P:Array.from({length:9},(_,i)=>({name:"uniform-"+Math.floor(i/3)+"-"+i%3,budgets:Array.from({length:8},()=>[Math.floor(i/3),i%3])}))}];
const can=(V,b)=>V.some(v=>le(v,b));let judgments=0,crossOnly=0,envelopeOnly=0,inclusionErrors=0,regression=0,regressionErrors=0,table=[],triangle=[],contexts=[];
for(let F of families){F.rows=[];for(let L of logs){let C=L.C,detail=[];for(let j=0;j<pairs.length;j++){let [i,k]=pairs[j],V=L.costs[j],same=F.P.flatMap((p,a)=>can(V,[...p.budgets[i],...p.budgets[k]])?[a]:[]),cross=[];for(let a=0;a<F.P.length;a++)for(let b=0;b<F.P.length;b++){judgments++;if(can(V,[...F.P[a].budgets[i],...F.P[b].budgets[k]]))cross.push([a,b])}
let env=[0,1].map(t=>Math.max(...F.P.map(p=>p.budgets[i][t]))).concat([0,1].map(t=>Math.max(...F.P.map(p=>p.budgets[k][t])))),e=can(V,env);inclusionErrors+=Number((same.length&&!cross.length)||(cross.length&&!e))>0?1:0;crossOnly+=Number(!same.length&&!!cross.length);envelopeOnly+=Number(!cross.length&&e);detail.push({pair:[i,k],same,cross,envelope:e})}
F.rows.push({C,same:detail.filter(x=>!x.same.length).length,cross:detail.filter(x=>!x.cross.length).length,envelope:detail.filter(x=>!x.envelope).length});
table.push({family:F.name,C,detail});}
function min(kind){let rows=F.rows.filter(x=>x[kind]===28),n=Math.min(...rows.map(x=>x.C.reduce((a,b)=>a+b,0)));return {n,optima:rows.filter(x=>x.C.reduce((a,b)=>a+b,0)===n).map(x=>x.C)}}
F.minimum={same:min("same"),cross:min("cross"),envelope:min("envelope")};}
let triangleChecks=0,triangleRelaxationGaps=0,triangleInclusionErrors=0;
for(let a=0;a<=4;a++)for(let b=0;b<=4;b++){
 let rows=[];for(let L of logs){let exact=0,relax=0,diff=[];for(let j=0;j<pairs.length;j++){let V=L.costs[j],x=V.some(v=>v[0]+v[1]<=a&&v[2]+v[3]<=b),r=can(V,[Math.min(2,a),Math.min(2,a),Math.min(2,b),Math.min(2,b)]);triangleChecks++;triangleInclusionErrors+=Number(x&&!r);if(!x&&r){triangleRelaxationGaps++;diff.push(pairs[j])}exact+=!x;relax+=!r}rows.push({C:L.C,exact,relax,diff})}
 let min=k=>{let z=rows.filter(x=>x[k]===28),n=Math.min(...z.map(x=>x.C.reduce((a,b)=>a+b,0)));return {n,optima:z.filter(x=>x.C.reduce((a,b)=>a+b,0)===n).map(x=>x.C)}};
 triangle.push({caps:[a,b],rows,minimum:{exact:min("exact"),relax:min("relax")}})}
for(let p of base){let q=old.design.policies.find(x=>x.name===p.name);for(let n=0;n<=5;n++){let all=logs.filter(x=>x.C.reduce((a,b)=>a+b,0)===n),scores=all.map(L=>L.costs.filter((V,j)=>!can(V,[...p.budgets[pairs[j][0]],...p.budgets[pairs[j][1]]])).length),l=q.levels[n];regression++;regressionErrors+=Number(Math.max(...scores)!==l.best||!eq(all.filter((_,i)=>scores[i]===28).map(x=>x.C),l.complete))}}
for(let F of families){for(let row of F.rows)if(row.C.reduce((a,b)=>a+b,0)<=5){contexts.push({family:F.name,C:row.C,context:[Number(row.same===28),Number(row.cross===28),Number(row.envelope===28),Number(row.same>row.cross),Number(row.cross>row.envelope),Number(row.cross===0),2,2]})}}
for(let T of triangle){let x=T.minimum;contexts.push({caps:T.caps,context:[2,2,2,2,2,2,Number(x.exact.n<=3),Number(T.rows.some(r=>r.exact>r.relax))]})}contexts.push({context:Array(8).fill(2)});
let examples=[];for(let t of table){let hit=t.detail.find(x=>!x.same.length&&x.cross.length);if(hit&&examples.length<3)examples.push({family:t.family,C:t.C,...hit})}
let triExamples=triangle.filter(t=>t.minimum.exact.n<t.minimum.relax.n).map(t=>({caps:t.caps,minimum:t.minimum}));assert(!inclusionErrors&&!triangleInclusionErrors&&!regressionErrors,"inclusion or regression failure");
return {pairs,families,triangle,judgments,crossOnly,envelopeOnly,inclusionErrors,triangleChecks,triangleRelaxationGaps,triangleInclusionErrors,regression,regressionErrors,contexts,examples,triExamples,table}
}
module.exports=design68;