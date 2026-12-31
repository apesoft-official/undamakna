// Causal-domain calibration and adaptive distance under explicit hard/soft support models.
module.exports=function(){
const V=[0,1,2,3,4,5],F=[...V,6],S=[0,1,2,3,4],mod=x=>((x%7)+7)%7,inv=a=>F.find(b=>mod(a*b)===1),bit=x=>1<<x,eq=(x,y)=>JSON.stringify(x)===JSON.stringify(y),assert=(x,m)=>{if(!x)throw Error(m)},code=k=>S.map(i=>mod(k+i));
let partitions=[];function rec(i,g){if(i===5){partitions.push(g.map(x=>x.slice()));return}for(let j=0;j<g.length;j++){g[j].push(i);rec(i+1,g);g[j].pop()}g.push([i]);rec(i+1,g);g.pop()}rec(0,[]);
const rows=g=>S.map(i=>g.find(x=>x.includes(i)).reduce((m,j)=>m|bit(j),0));
function infer(p){if(p.some(x=>x===null))return null;for(let i of S){if(!(p[i]&bit(i))||p[i]>>5)return null;for(let j of S)if((p[i]&bit(j))&&p[i]!==p[j])return null}return [...new Set(p)].map(m=>S.filter(i=>m&bit(i)))}
function oracleInfer(p){let match=partitions.filter(g=>eq(rows(g),p));return match.length===1?match[0]:null}
const hist={},probeLog=[];let probeChecks=0,probeMismatch=0;
function probe(g,flips){let p=rows(g);for(let i of flips)p[Math.floor(i/5)]^=bit(i%5);let a=infer(p),b=oracleInfer(p);probeChecks++;probeMismatch+=Number(!eq(a,b));let o=hist[flips.length]??={total:0,correct:0,wrong:0,rejected:0};o.total++;o[a===null?'rejected':eq(a,g)?'correct':'wrong']++;probeLog.push({g,flips,p,inferred:a})}
for(let g of partitions){probe(g,[]);for(let i=0;i<25;i++){probe(g,[i]);for(let j=i+1;j<25;j++)probe(g,[i,j])}}
function acquired(g,m){return g.filter(h=>h.some(i=>m[i]!==null))}
function misses(g,m,k){return acquired(g,m).filter(h=>h.some(i=>m[i]!==null&&!(m[i]&bit(mod(k+i))))).length}
function radius(d){return d?Math.floor((d-1)/2):0}
function decode(g,m,r){if(!g)return V.slice();return V.filter(k=>misses(g,m,k)<=r)}
const single=S.map(i=>[i]);function outcome(o,k,set){o.n++;o.retained+=Number(set.includes(k));o[set.length===0?'empty':set.length!==1?'ambiguous':set[0]===k?'correct':'wrong']++}
const blank=()=>({n:0,retained:0,correct:0,wrong:0,ambiguous:0,empty:0});
function methods(g,m){let d=g?acquired(g,m).length:0;return {slotFixed:decode(single,m,1),groupFixed:decode(g,m,1),adaptive:decode(g,m,radius(d)),capped:decode(g,m,Math.min(1,radius(d))),guardedOne:d>=3?decode(g,m,1):V.slice(),guardedTwo:d>=5?decode(g,m,2):V.slice(),d,r:radius(d)}}
const stat={},hard=[];let comparisons=0,mismatch=0,guaranteed=0,guaranteeFailures=0,guardedOneCases=0,guardedOneLosses=0,guardedTwoCases=0,guardedTwoLosses=0;
// Independent oracle: reject a group id once per mismatching nonerased position.
function oracle(g,m,k){let bad=new Set();for(let i of S)if(m[i]!==null&&!F.filter(x=>m[i]&bit(x)).includes(mod(k+i)))bad.add(g.findIndex(h=>h.includes(i)));return bad.size}
for(let g of partitions)for(let k of V)for(let l of V)if(l!==k)for(let fault of [[],...g,...g.flatMap((h,i)=>g.slice(i+1).map(j=>[...h,...j]))])for(let er=0;er<32;er++){
 let m=code(k).map((v,i)=>er&bit(i)?null:bit(fault.includes(i)?code(l)[i]:v)),e=misses(g,m,k),{d,r,...sets}=methods(g,m),key=d+','+e,st=stat[key]??={};
 for(let [name,s] of Object.entries(sets))outcome(st[name]??=blank(),k,s);
 for(let c of V){comparisons++;mismatch+=Number(misses(g,m,c)!==oracle(g,m,c))}
 if(d&&2*e<d){guaranteed++;guaranteeFailures+=Number(!eq(sets.adaptive,[k]))}
 if(e<=1){guardedOneCases++;guardedOneLosses+=Number(!sets.guardedOne.includes(k))}if(e<=2){guardedTwoCases++;guardedTwoLosses+=Number(!sets.guardedTwo.includes(k))}
 hard.push({g,k,l,fault,er,d,e,r,sets});
}
assert(!probeMismatch&&!mismatch&&!guaranteeFailures&&!guardedOneLosses&&!guardedTwoLosses,'oracle or theorem');
const pair=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)pair.push([[i,j],...S.slice(0,4).filter(k=>k!==i&&k!==j).map(k=>[k])]);
const val=(a,b,i)=>[b,mod(a+b),mod(b*b),mod((b-1)**2)][i],refMiss=(a,b,k,m)=>pair[k].filter(g=>g.some(i=>m[i]!==null&&!(m[i]&bit(val(a,b,i))))).length;
let seed=84084;const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
let captures=0,soft=0,detectorErrors=0;function cap(m){if(m===null)return null;captures++;soft+=Number((m&(m-1))!==0);let gain=.55+.4*rnd(),means=F.map(i=>Array.from({length:6},()=>((m&bit(i))?gain:0)+.16*rnd()-.08).reduce((s,x)=>s+x,0)/6),d=means.reduce((n,x,i)=>x>=.3?n|bit(i):n,0);detectorErrors+=Number(d!==m);return {m,d,gain,means}}
let C=Array.from({length:2401},(_,id)=>{let c=S.slice(0,4).map((_,i)=>Math.floor(id/7**i)%7);return {id,y:F.map(t=>mod(c[0]+c[1]*t+c[2]*t*t+c[3]*t*t*t))}}),I=new Map(C.map(x=>[x.y.join(","),x.id])),src=C.filter(x=>new Set(x.y).size>1);for(let i=src.length-1;i>0;i--){let j=Math.floor(rnd()*(i+1));[src[i],src[j]]=[src[j],src[i]]}src=src.slice(0,40);
const group3=[[0,1],[2,3],[4]],group2=[[0,1,2],[3,4]],same=[[0,1,2,3,4]];
const modes=[
 ['single',single,single,[0],[],[],false],
 ['double',single,single,[0,1],[],[],false],
 ['twoErased',single,single,[0],[3,4],[],false],
 ['threeErased',single,single,[],[2,3,4],[],false],
 ['group3',group3,group3,[0,1],[],[],false],
 ['group2',group2,group2,[0,1,2],[],[],false],
 ['sameDomain',same,same,[0,1,2,3,4],[],[],false],
 ['hiddenBridge',single,[[0,1,2],[3],[4]],[0,1,2],[],[],false],
 ['probeOneFlip',group3,group3,[0,1],[],[1],false],
 ['probeFalseSplit',group3,group3,[0,1],[],[1,5],false],
 ['probeErased',single,single,[0],[],[],false],
 ['soft',single,single,[],[],[],true]
];
let wave={},logs=[];for(let source of src){let a=1+Math.floor(rnd()*6),b=Math.floor(rnd()*7),c=mod(b+1+Math.floor(rnd()*6)),k=5,l=0,refg=Math.floor(rnd()*3);
 for(let [mode,training,actual,fault,eras,flip,softMode] of modes){let p=rows(training);for(let z of flip)p[Math.floor(z/5)]^=bit(z%5);if(mode==='probeErased')p[4]=null;let pc=p.map(cap),det=pc.map(x=>x?.d??null),inferred=infer(det),m=code(k).map((v,i)=>eras.includes(i)?null:bit(fault.includes(i)?code(l)[i]:v)|(softMode?bit(code(l)[i]):0)),mc=m.map(cap),mm=mc.map(x=>x?.d??null);
 let r=S.slice(0,4).map(i=>bit(val(a,pair[k][refg].includes(i)?c:b,i))),rc=r.map(cap),rr=rc.map(z=>z.d);
 let q1c=F.map(t=>cap(bit(source.y[mod(a*t+b)]))),q2c=F.map(t=>cap(bit(source.y[mod(a*t+b+1)]))),q1=q1c.map(x=>F.find(i=>x.d&bit(i))),q2=q2c.map(x=>F.find(i=>x.d&bit(i))),slopes=F.slice(1).filter(s=>eq(q2,F.map(t=>q1[mod(t+inv(s))])));assert(eq(slopes,[a]),'slope');
 let res=methods(inferred,mm),sets={slotFixed:res.slotFixed,groupFixed:res.groupFixed,adaptive:res.adaptive,capped:res.capped,guardedOne:res.guardedOne,guardedTwo:res.guardedTwo,oracleDomain:methods(actual,mm).adaptive};
 let payloads={};let W=wave[mode]??={probeCorrect:0,probeWrong:0,probeRejected:0,marker:{},payload:{}};W[inferred===null?'probeRejected':eq(inferred,actual)?'probeCorrect':'probeWrong']++;
 for(let [name,set] of Object.entries(sets)){outcome(W.marker[name]??=blank(),k,set);let offsets=F.filter(o=>set.some(j=>refMiss(a,o,j,rr)<=1));let payload=[...new Set(offsets.map(o=>I.get(F.map(t=>q1[mod(inv(a)*(t-o))]).join(","))))];payloads[name]=payload;outcome(W.payload[name]??=blank(),source.id,payload)}
 logs.push({source:source.id,a,b,c,k,l,mode,training,actual,fault,eras,flip,pc,inferred,mc,rc,q1c,q2c,sets,payloads,d:res.d,r:res.r})
 }}
assert(!detectorErrors,'capture errors');
return {stats:{partitions:partitions.length,probeChecks,probeMismatch,probeHist:hist,hardRows:hard.length,comparisons,mismatch,guaranteed,guaranteeFailures,guardedOneCases,guardedOneLosses,guardedTwoCases,guardedTwoLosses,stat,wave,captures,soft,detectorErrors,waveRows:logs.length},partitions,probeLog,hard,logs,infer,oracleInfer,rows,acquired,misses,radius,methods,code,bit};
};
