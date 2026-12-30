function witness68(cal){
const {shapes,settings,ss,frames,shared}=cal, cap=[2,2,2,2], key=JSON.stringify, eq=(a,b)=>key(a)===key(b), le=(a,b)=>a.every((x,i)=>x<=b[i]), plus=(a,b)=>a.map((x,i)=>x+b[i]), assert=(x,m)=>{if(!x)throw Error(m)}, zero=[0,0,0,0], S=[2,3,4];
function support(y,W){let c=[];for(let i=0;i<y.length;i++){let t=y[i],w=W[i],z=c.at(-1);if(z&&t<=z[0]+z[1])z[1]=Math.max(z[1],t+w-z[0]);else c.push([t,w])}return c}
function pareto(rows){let z=[...new Map(rows.map(x=>[x.v.join(','),x])).values()];return z.filter(x=>!z.some(y=>y!==x&&le(y.v,x.v)))}
const audit={oracleMaps:0,oracleEmissionAssignments:0,oracleOutputKeys:0,oraclePairs:0,oracleMismatch:0,localCalls:0,localSteps:0,stateVisits:0,matchingTransitions:0,witnessChecks:0,witnessErrors:0,calibrationWitnessChecks:0,calibrationWitnessErrors:0};
function witness(A,B,row,S){let va=[A.filter(x=>!row.a.y.includes(x)).length,row.a.y.filter(x=>!A.includes(x)).length],vb=[B.filter(x=>!row.b.y.includes(x)).length,row.b.y.filter(x=>!B.includes(x)).length];return eq([...va,...vb],row.v)&&A.length-va[0]>=2&&B.length-vb[0]>=2&&row.a.W.every(x=>S.includes(x))&&row.b.W.every(x=>S.includes(x))&&eq(support(row.a.y,row.a.W),row.C)&&eq(support(row.b.y,row.b.W),row.C)}

function local(A,B,S){audit.localCalls++;let M=Math.max(...S),as=new Set(A),bs=new Set(B),eligible=new Set(),ticks=new Set();for(let x of [...A,...B])for(let t=Math.max(0,x-cap[1]*M);t<=x+cap[1]*M;t++){eligible.add(t);for(let j=0;j<M;j++)ticks.add(t+j)}let ts=[...ticks].sort((a,b)=>a-b),dp=new Map([[0,{r:0,s:0,v:zero,a:null,b:null}]]),prev=null;
function opts(ideal,canInsert,remaining,d,e){let out=[];if(!ideal||d<cap[0])out.push([remaining,Number(ideal),0,0]);if(ideal||canInsert&&e<cap[1])for(let w of S)out.push([Math.max(remaining,w),0,Number(!ideal),w]);return out}
for(let t of ts){audit.localSteps++;let next=new Map();if(prev!==null&&t>prev+1)assert([...dp.values()].every(q=>q.r===0&&q.s===0),'unflushed gap');prev=t;let ai=as.has(t),bi=bs.has(t),can=eligible.has(t);for(let q of dp.values()){audit.stateVisits++;for(let x of opts(ai,can,q.r,q.v[0],q.v[1]))for(let y of opts(bi,can,q.s,q.v[2],q.v[3])){if(!!x[0]!==!!y[0])continue;let v=[q.v[0]+x[1],q.v[1]+x[2],q.v[2]+y[1],q.v[3]+y[2]],r=Math.max(0,x[0]-1),s=Math.max(0,y[0]-1);if(!le(v,cap)||A.length-v[0]<2||B.length-v[2]<2)continue;audit.matchingTransitions++;let z=((((r*M+s)*3+v[0])*3+v[1])*3+v[2])*3+v[3];if(!next.has(z))next.set(z,{r,s,v,a:x[3]?{t,w:x[3],prev:q.a}:q.a,b:y[3]?{t,w:y[3],prev:q.b}:q.b})}}dp=next;if(!dp.size)break}
function unpack(q){let y=[],W=[];for(;q;q=q.prev){y.push(q.t);W.push(q.w)}return {y:y.reverse(),W:W.reverse()}}
let rows=pareto([...dp.values()].filter(q=>q.r===0&&q.s===0).map(q=>{let a=unpack(q.a),b=unpack(q.b);return {v:q.v,A,B,a,b,C:support(a.y,a.W)}}));for(let row of rows){audit.witnessChecks++;audit.witnessErrors+=Number(!witness(A,B,row,S))}return rows}



let i=0,j=3,k=3,localFront=pareto(frames[i][k].flatMap(a=>frames[j][k].flatMap(b=>local(a.y,b.y,S).map(q=>({...q,setting:k,parameters:{a:{u:a.u.map(String),v:a.v.map(String)},b:{u:b.u.map(String),v:b.v.map(String)}}}))))),joint=pareto(localFront.flatMap(a=>localFront.map(b=>({v:plus(a.v,b.v),rows:[a,b]}))).filter(q=>le(q.v,cap)));
let picked=joint.find(q=>le(q.v,[2,2,2,2]));assert(picked&&!joint.some(q=>le(q.v,[0,0,2,2])||le(q.v,[2,2,0,0])),"cross-only witness not found");
for(let z of picked.rows){let r=x=>x.map(BigInt),A=cal.vector(shapes[i],[ss[k]],r(z.parameters.a.u),r(z.parameters.a.v))[0],B=cal.vector(shapes[j],[ss[k]],r(z.parameters.b.u),r(z.parameters.b.v))[0];assert(eq(A,z.A)&&eq(B,z.B)&&witness(A,B,z,S),"invalid witness")}
return {pair:[i,j],C:[0,0,0,2],costs:joint.map(q=>q.v),picked,checks:2,audit}
}
module.exports=witness68;