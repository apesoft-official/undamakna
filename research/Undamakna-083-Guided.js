// Guided candidate-rule selection only: supplied topology alphabet, phase convention and candidate set.
module.exports=function(){
const P=[0,1,2,3,4,5],mod=x=>((x%7)+7)%7,eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const miss=(raw,k,shift)=>raw.filter((x,i)=>x>=0&&x!==mod(k+(shift?i:0))).length;
const rules={shiftedRadiusOne:r=>P.filter(k=>miss(r,k,true)<=1),unshiftedRadiusOne:r=>P.filter(k=>miss(r,k,false)<=1),shiftedExact:r=>P.filter(k=>miss(r,k,true)===0),first:r=>P.filter(k=>r[0]===k),all:r=>P,none:r=>[]};
let rows=[];for(let a=-1;a<7;a++)for(let b=-1;b<7;b++)for(let c=-1;c<7;c++){let raw=[a,b,c],target=P.filter(k=>raw.filter((x,i)=>x<0||mod(x-i)===k).length>=2);rows.push({raw,target,predictions:Object.fromEntries(Object.entries(rules).map(([k,f])=>[k,f(raw)]))})}
let train=rows.filter(x=>eq(x.raw,[4,4,5])||eq(x.raw,[-1,-1,-1])),held=rows.filter(x=>!train.includes(x)),survivors=Object.keys(rules).filter(k=>train.every(x=>eq(x.target,x.predictions[k]))),correct=held.filter(x=>eq(x.target,x.predictions[survivors[0]])).length;
if(!eq(survivors,['shiftedRadiusOne'])||correct!==held.length)throw Error("guided");
return {train,candidates:Object.keys(rules),survivors,held:held.length,correct}
}
