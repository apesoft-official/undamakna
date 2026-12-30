function grammar69(record){
const A=["prazdren","prazmin","praztor","prazsek","prazpem","prazsol","prazmur","prazrel"],AND='varkor',OR='varkal',NOT='krevneg';
const contexts=[...new Map(record.contexts.map(z=>[z.context.join(''),z.context])).values()],not=x=>x===2?2:1-x,and=(x,y)=>x===0||y===0?0:x===1&&y===1?1:2,or=(x,y)=>x===1||y===1?1:x===0&&y===0?0:2;
function parse(s){let a=s.split(" "),i=0;function f(){let t=a[i++];if(A.includes(t))return t;if(t===NOT)return [t,f()];if(t===AND||t===OR)return [t,f(),f()];throw Error("bad token")}let q=f();if(i!==a.length)throw Error("trailing token");return q}
function serial(t){return typeof t==="string"?t:t.map(serial).join(" ")}
function ev(t,c){if(typeof t==="string")return c[A.indexOf(t)];let x=ev(t[1],c);return t[0]===NOT?not(x):t[0]===AND?and(x,ev(t[2],c)):or(x,ev(t[2],c))}
const possibilities=v=>v===2?[false,true]:[!!v];function truthOracle(t,c){if(typeof t==="string")return c[A.indexOf(t)];let a=possibilities(truthOracle(t[1],c)),b=t[0]===NOT?[]:possibilities(truthOracle(t[2],c)),out=new Set();if(t[0]===NOT)a.forEach(x=>out.add(!x));else for(let x of a)for(let y of b)out.add(t[0]===AND?x&&y:x||y);return out.size===2?2:Number([...out][0])}
let levels=[A],forms=A.slice();for(let d=1;d<=3;d++){let l=[];for(let t of levels[d-1])for(let op of [AND,OR])for(let a of A)l.push([op,t,a]);levels.push(l);forms.push(...l)}forms.push(...A.map(x=>[NOT,x]));let tested=0,errors=0,roundtrip=0,profiles=new Set();for(let t of forms){let x=parse(serial(t));if(serial(x)!==serial(t))roundtrip++;let p=[];for(let c of contexts){let y=ev(x,c);p.push(y);tested++;if(y!==truthOracle(t,c))errors++}profiles.add(p.join(""))}
let bad=["","prazdren prazmin","varkor prazdren","krevneg","badword","varkal prazdren prazmin praztor","prazdren  prazmin","varkor badword prazsek"],rejected=0;for(let x of bad)try{parse(x)}catch{rejected++}
const ex=[AND,"prazmin","prazrel"],ex2=[NOT,"praztor"];let scenes=levels.flatMap((a,i)=>{let n=[8,16,20,20][i];return Array.from({length:n},(_,j)=>a[Math.floor(j*a.length/n)])}).map(serial);
return {contexts,depthCounts:levels.map(x=>x.length),unary:8,structures:forms.length,uniqueSyntax:new Set(forms.map(serial)).size,roundtripFailures:roundtrip,evaluations:tested,errors,truthProfiles:profiles.size,malformed:bad.length,rejected,examples:[[serial(ex),ev(ex,contexts.find(x=>x[1]===1&&x[7]===1))],[serial(ex2),ev(ex2,contexts.find(x=>x.every(y=>y===2)))]],grammarScenes:scenes}

}
module.exports=grammar69;