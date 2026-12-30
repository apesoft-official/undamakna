// Guided topology marker study, known framing and candidate laws, no blind materials.
module.exports=function(){
const P=[0,1,2,3,4,5,6],mod=x=>((x%7)+7)%7,inv=a=>P.find(b=>mod(a*b)===1),eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),assert=(x,m)=>{if(!x)throw Error(m)};
const pairs=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)pairs.push([[i,j],...P.slice(0,4).filter(k=>k!==i&&k!==j).map(k=>[k])]);
const N=5,V=P.slice(0,6),code=k=>[k,mod(k+1),mod(k+2)],mask=k=>1<<k,hard=k=>code(k).map(mask);
const val=(a,b,i)=>[b,mod(a+b),mod(b*b),mod((b-1)**2)][i];
const refs=(a,b)=>P.slice(0,4).map(i=>mask(val(a,b,i)));
function profile(a,b,k,r,m){
 let g=pairs[k].filter(z=>z.some(i=>r[i]!==null&&!(r[i]&mask(val(a,b,i))))).length;
 let h=code(k).filter((z,i)=>m[i]!==null&&!(m[i]&mask(z))).length;
 return {g,h,admitted:g<=1&&h<=1};
}
function oracle(a,b,k,r,m){let groupMiss=new Set(),markerMiss=0;for(let i=0;i<4;i++)if(r[i]!==null&&!P.filter(z=>r[i]&mask(z)).includes(val(a,b,i)))groupMiss.add(pairs[k].findIndex(g=>g.includes(i)));
 for(let i=0;i<3;i++)if(m[i]!==null&&!P.filter(z=>m[i]&mask(z)).includes(mod(k+i)))markerMiss++;
 return {g:groupMiss.size,h:markerMiss,admitted:groupMiss.size<=1&&markerMiss<=1}}
let checks=0,fail=0;
function decode(a,r,m){let out={joint:[],unmarked:[],nominal:[],first:[],marker:[],pairs:[]};
 out.marker=V.filter(k=>code(k).filter((v,i)=>m[i]!==null&&!(m[i]&mask(v))).length<=1);
 for(let b of P){let ps=V.map(k=>{let p=profile(a,b,k,r,m);checks++;fail+=!eq(p,oracle(a,b,k,r,m));if(p.admitted)out.pairs.push([b,k]);return p});
 if(ps.some(p=>p.admitted))out.joint.push(b);
 if(ps.some(p=>p.g<=1))out.unmarked.push(b);
 if(ps[N].g<=1)out.nominal.push(b);
 if(V.some(k=>m[0]!==null&&(m[0]&mask(k))&&ps[k].g<=1))out.first.push(b)}
 return out}
const empty=()=>({n:0,retained:0,correct:0,wrong:0,ambiguous:0,empty:0}),score=(o,t,F)=>{o.n++;o.retained+=Number(F.includes(t));o[F.length===0?'empty':F.length>1?'ambiguous':F[0]===t?'correct':'wrong']++};
function tally(obj,b,k,F){for(let key of ["joint","unmarked","nominal","first","marker"]){score(obj[key]??=empty(),key==="marker"?k:b,F[key])}}
let markers=[],markerSummary={};for(let k of V)for(let x=-1;x<7;x++)for(let y=-1;y<7;y++)for(let z=-1;z<7;z++){let raw=[x,y,z],m=raw.map(v=>v<0?null:mask(v)),e=raw.filter((v,i)=>v>=0&&v!==code(k)[i]).length,s=raw.filter(v=>v<0).length,F=V.filter(j=>code(j).filter((v,i)=>m[i]!==null&&!(m[i]&mask(v))).length<=1);
 let key=e+","+s;score(markerSummary[key]??=empty(),k,F);markers.push({k,raw,e,s,F})}
let min=3;for(let k of V)for(let l of V)if(k!==l)min=Math.min(min,code(k).filter((x,i)=>x!==code(l)[i]).length);
assert(min===3&&markerSummary["1,0"].correct===markerSummary["1,0"].n&&markerSummary["0,1"].correct===markerSummary["0,1"].n,"marker distance");
let layouts=V.map(k=>{let min=3;for(let a of P.slice(1))for(let b of P)for(let c of P)if(b<c)min=Math.min(min,pairs[k].filter(g=>g.some(i=>val(a,b,i)!==val(a,c,i))).length);return min});
const modes=["clean","oneMarker","twoMarker","commonMarker","markerErasure","faultErasure","noMarker","softMarker","twoReference"];
function mk(k,l,mode){let m=hard(k),alt=hard(l);if(mode==="oneMarker"||mode==="faultErasure")m[0]=alt[0];if(mode==="twoMarker"||mode==="commonMarker"){m[0]=alt[0];m[1]=alt[1]}if(mode==="commonMarker")m[2]=alt[2];if(mode==="markerErasure"||mode==="faultErasure")m[1]=null;if(mode==="noMarker")m=[null,null,null];if(mode==="softMarker")m=m.map((v,i)=>v|alt[i]);return m}
let hardSummary={},hardRows=[];for(let a of P.slice(1))for(let b of P)for(let c of P)if(c!==b)for(let k of V)for(let g=0;g<3;g++){
 let l=(k+1+(c%5))%6;assert(l!==k,"rival");let r=refs(a,b),rival=refs(a,c);for(let i of pairs[k][g])r[i]=rival[i];
 for(let mode of modes){let rr=r.slice();if(mode==="twoReference")for(let i of pairs[k][(g+1)%3])rr[i]=rival[i];let m=mk(k,l,mode),F=decode(a,rr,m),key=mode+(k===N?":strong":":weak");tally(hardSummary[key]??={},b,k,F);hardRows.push({a,b,c,k,g,l,mode,r:rr,m,F})}}
let seed=83083;const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/2**32);
let captures=0,soft=0,detectorErrors=0;function cap(m){if(m===null)return null;captures++;soft+=Number((m&(m-1))!==0);let gain=.55+.4*rnd(),means=P.map(i=>Array.from({length:6},()=>((m&mask(i))?gain:0)+.16*rnd()-.08).reduce((s,x)=>s+x,0)/6),d=means.reduce((n,x,i)=>x>=.3?n|mask(i):n,0);detectorErrors+=Number(d!==m);return {m,d,gain,means}}
let C=Array.from({length:2401},(_,id)=>{let c=P.slice(0,4).map((_,i)=>Math.floor(id/7**i)%7);return {id,y:P.map(t=>mod(c[0]+c[1]*t+c[2]*t*t+c[3]*t*t*t))}}),I=new Map(C.map(x=>[x.y.join(","),x.id])),S=C.filter(x=>new Set(x.y).size>1);for(let i=S.length-1;i>0;i--){let j=Math.floor(rnd()*(i+1));[S[i],S[j]]=[S[j],S[i]]}S=S.slice(0,40);
let wave={},logs=[];for(let src of S){let a=1+Math.floor(rnd()*6),b=Math.floor(rnd()*7),c=mod(b+1+Math.floor(rnd()*6)),l=0;
 for(let mode of [...modes,"weakLayout","weakOneMarker"]){let k=mode.startsWith("weak")?0:N,g=mode.startsWith("weak")?0:Math.floor(rnd()*3);l=k===N?0:N;let r=refs(a,b),alt=refs(a,c);for(let i of pairs[k][g])r[i]=alt[i];if(mode==="twoReference")for(let i of pairs[k][(g+1)%3])r[i]=alt[i];
 let m=mk(k,l,mode==="weakOneMarker"?"oneMarker":mode),rc=r.map(cap),mc=m.map(cap),q1c=P.map(t=>cap(mask(src.y[mod(a*t+b)]))),q2c=P.map(t=>cap(mask(src.y[mod(a*t+b+1)]))),q1=q1c.map(x=>P.find(i=>x.d&mask(i))),q2=q2c.map(x=>P.find(i=>x.d&mask(i))),slopes=P.slice(1).filter(s=>eq(q2,P.map(t=>q1[mod(t+inv(s))])));assert(eq(slopes,[a]),"slope");
 let rr=rc.map(x=>x?.d??null),mm=mc.map(x=>x?.d??null),F=decode(a,rr,mm),pay={};for(let key of ["joint","unmarked","nominal","first"])pay[key]=[...new Set(F[key].map(j=>I.get(P.map(t=>q1[mod(inv(a)*(t-j))]).join(","))))];
 let W=wave[mode]??={};for(let key of Object.keys(pay))score(W[key]??=empty(),src.id,pay[key]);score(W.marker??=empty(),k,F.marker);
 logs.push({source:src.id,a,b,c,k,l,g,mode,r:rr,m:mm,rc,mc,q1c,q2c,F,pay})}}
assert(!fail&&!detectorErrors,"oracle/detector");return {stats:{markerRows:markers.length,markerSummary,markerMinDistance:min,layoutMinDistance:layouts,hardSummary,hardRows:hardRows.length,wave,captures,soft,detectorErrors,checks,fail,modes:Object.keys(wave)},markers,hardRows,logs,profile,oracle,pairs,code,val,decode};
};
