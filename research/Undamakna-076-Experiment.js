function experiment76(){
const N=2401,ix=[0,1,2,3,4,5],eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),assert=(v,m)=>{if(!v)throw Error(m)},has=(s,x)=>(s&(1<<x))!==0,pop=s=>s.toString(2).replace(/0/g,"").length;
const digits=k=>[Math.floor(k/343),Math.floor(k/49)%7,Math.floor(k/7)%7,k%7],code=x=>[...x,x.reduce((a,b)=>a+b,0)%7,x.reduce((a,b,j)=>a+(j+1)*b,0)%7],all=Array.from({length:N},(_,k)=>code(digits(k))),id=x=>x.reduce((a,b)=>7*a+b,0);
let seed=76031,state=seed,rand=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/2**32),ri=(a,b)=>a+Math.floor(rand()*(b-a+1)),other=v=>(v+ri(1,6))%7;
let audit={freshCaptures:0,absentSlots:0,copiedReports:0,thresholdErrors:0,oracleBatches:0,reportOracleChecks:0,reportOracleErrors:0,tupleTrials:0,fusionChecks:0,fusionErrors:0,premiseChecks:0,premiseErrors:0,permutationChecks:0,permutationErrors:0,counterfactualChecks:0,counterfactualChanges:0};
function capture(mask){let gains=Array.from({length:7},()=>.55+.4*rand()),means=gains.map((g,j)=>Array.from({length:6},()=> (has(mask,j)?g:0)+(rand()-.5)*.16).reduce((a,b)=>a+b,0)/6),measured=means.reduce((m,x,j)=>m|(x>.3?1<<j:0),0);audit.freshCaptures++;audit.thresholdErrors+=measured!==mask;return {mask,measured,means}}
function makeReport(emit,mode,shared){
 let erased=ri(0,5),x=emit.slice(),bad=[];
 if(mode==="single"){let keep=ix.filter(j=>j!==erased),j=keep[ri(0,keep.length-1)];x[j]=other(x[j]);bad=[j]}
 if(mode==="shared-loss"){for(let [j,v] of shared){x[j]=v;bad.push(j)}}
 let captures=x.map((v,j)=>{if(j===erased){audit.absentSlots++;return null}let m=1<<v;if(rand()<.32)m|=1<<other(v);return capture(m)});
 return {emit,actual:x,bad,erased,captures,supports:captures.map(c=>c===null?null:c.measured)}
}
let fresh=[],hard=[];
for(let mode of ["clean","independent-single","one-coherent","two-common","two-divergent","all-common","shared-loss","cloned-coherent"])for(let t=0;t<30;t++){
 let truth=Array.from({length:4},()=>ri(0,6)),original=code(truth),d=ri(1,6),d2=(d+ri(1,5)-1)%6+1,alt=code([(truth[0]+d)%7,...truth.slice(1)]),alt2=code([(truth[0]+d2)%7,...truth.slice(1)]),shared=[],j=ri(0,5),k=(j+ri(1,5))%6;shared=[[j,other(original[j])],[k,other(original[k])]];
 let emissions=mode==="one-coherent"?[alt,original,original]:mode==="two-common"||mode==="cloned-coherent"?[alt,alt,original]:mode==="two-divergent"?[alt,alt2,original]:mode==="all-common"?[alt,alt,alt]:[original,original,original];
 let origins=mode==="cloned-coherent"?[0,0,1]:[0,1,2],reports=[];for(let r=0;r<3;r++)if(r&&origins[r]===origins[r-1]){reports.push(reports[r-1]);audit.copiedReports++}else reports.push(makeReport(emissions[r],mode==="independent-single"?"single":mode==="shared-loss"?"shared-loss":"clean",shared));
 fresh.push({phase:"wave",mode,t,truth,original,origins,reports});
}
for(let d=1;d<7;d++)for(let h=1;h<7;h++)if(h!==d){
 let truth=[0,0,0,0],original=code(truth),alt=code([d,0,0,0]),alt2=code([h,0,0,0]);
 for(let [mode,seq,origins] of [["clean",[original,original,original],[0,1,2]],["one-coherent",[alt,original,original],[0,1,2]],["two-common",[alt,alt,original],[0,1,2]],["two-divergent",[alt,alt2,original],[0,1,2]],["all-common",[alt,alt,alt],[0,1,2]],["cloned-coherent",[alt,alt,original],[0,0,1]]])hard.push({phase:"hard",mode,t:(d-1)*6+h,truth,original,origins,reports:seq.map(c=>({supports:c.map(v=>1<<v)}))});
}
function scan(S){let out=[];for(let k=0;k<N;k++){let n=0;for(let j of ix)if(S[j]!==null&&!has(S[j],all[k][j]))n++;if(n<=1)out.push(k)}return out}
function oracle(S){let out=[];function visit(j,k,s,w,n){if(n>1)return;if(j===4){let m=n+Number(S[4]!==null&&!has(S[4],s))+Number(S[5]!==null&&!has(S[5],w));if(m<=1)out.push(k);return}for(let v=0;v<7;v++)visit(j+1,k*7+v,(s+v)%7,(w+(j+1)*v)%7,n+Number(S[j]!==null&&!has(S[j],v)))}visit(0,0,0,0,0);return out}
const names=["union","majority","origin2","unanimous"],project=F=>{let P=Array(6).fill(0);for(let k of F)for(let j of ix)P[j]|=1<<all[k][j];return P};
function fuse(sets,origins){let out=Object.fromEntries(names.map(s=>[s,[]])),mask=new Uint8Array(N),hist=[0,0,0,0],originHist=[0,0,0,0];for(let j=0;j<3;j++)for(let k of sets[j])mask[k]|=1<<j;for(let k=0;k<N;k++){let v=mask[k],n=pop(v),g=new Set(origins.filter((_,r)=>v&(1<<r))).size;hist[n]++;originHist[g]++;if(n)out.union.push(k);if(n>=2)out.majority.push(k);if(g>=2)out.origin2.push(k);if(n===3)out.unanimous.push(k)}return {out,hist,originHist}}
let summaries={},logs=[],witnesses={};const blank=()=>({cases:0,premise:0,retained:0,uniqueCorrect:0,falseUnique:0,empty:0,ambiguous:0,forcedCoordinates:0,wrongCoordinates:0,inPremiseWrong:0,correctGain:0,falseGain:0});
function test(b){
 let sets=b.reports.map(r=>scan(r.supports));audit.oracleBatches++;for(let i=0;i<3;i++){let z=oracle(b.reports[i].supports);audit.reportOracleChecks++;audit.tupleTrials+=N;audit.reportOracleErrors+=!eq(sets[i],z)}
 let a=fuse(sets,b.origins),F=a.out,member=sets.map(s=>new Set(s)),k=id(b.truth),orig=b.original,v=member.map(s=>s.has(k)),n=v.filter(Boolean).length,g=new Set(b.origins.filter((_,r)=>v[r])).size,premises=[n>=1,n>=2,g>=2,n===3],key=b.phase+"-"+b.mode,z=summaries[key]??=(Object.fromEntries(names.map(p=>[p,blank()])));
 // Independent set-based fusion identities.
 let ref={union:[],majority:[],origin2:[],unanimous:[]};for(let k=0;k<N;k++){let [A,B,C]=member.map(s=>s.has(k));if(A||B||C)ref.union.push(k);if(A&&B||A&&C||B&&C)ref.majority.push(k);if(A&&B&&b.origins[0]!==b.origins[1]||A&&C&&b.origins[0]!==b.origins[2]||B&&C&&b.origins[1]!==b.origins[2])ref.origin2.push(k);if(A&&B&&C)ref.unanimous.push(k)}
 for(let name of names){audit.fusionChecks++;audit.fusionErrors+=!eq(F[name],ref[name])}
 // Permute labels and their provenance together.
 let p=fuse([sets[2],sets[0],sets[1]],[b.origins[2],b.origins[0],b.origins[1]]);audit.permutationChecks+=4;audit.permutationErrors+=names.filter(n=>!eq(p.out[n],F[n])).length;
 if(b.origins[0]===b.origins[1]){let c=fuse(sets,[0,1,2]);audit.counterfactualChecks++;audit.counterfactualChanges+=!eq(c.out.origin2,F.origin2)}
 let projections=Object.fromEntries(names.map(s=>[s,project(F[s])]));
 for(let i=0;i<names.length;i++){let name=names[i],f=F[name],m=z[name],ret=f.includes(k),unique=f.length===1,good=unique&&f[0]===k,bad=unique&&!good;
 audit.premiseChecks++;audit.premiseErrors+=ret!==premises[i];m.cases++;m.premise+=premises[i];m.retained+=ret;m.uniqueCorrect+=good;m.falseUnique+=bad;m.empty+=!f.length;m.ambiguous+=f.length>1;m.correctGain+=good&&sets.every(s=>s.length>1);m.falseGain+=bad&&sets.every(s=>s.length>1);
 for(let j of ix){let single=pop(projections[name][j])===1,wrong=single&&!has(projections[name][j],orig[j]);m.forcedCoordinates+=single;m.wrongCoordinates+=wrong;m.inPremiseWrong+=wrong&&premises[i]}}
 let l={phase:b.phase,mode:b.mode,t:b.t,truth:b.truth,original:orig,origins:b.origins,supports:b.reports.map(r=>r.supports),individual:sets,actualMisses:b.reports.map(r=>ix.filter(j=>r.supports[j]!==null&&!has(r.supports[j],orig[j])).length),truthLabels:n,truthOrigins:g,fused:F,projections,hist:a.hist,originHist:a.originHist};
 logs.push(l);if(!witnesses[b.phase+"-"+b.mode])witnesses[b.phase+"-"+b.mode]={phase:b.phase,mode:b.mode,t:b.t,truth:b.truth,origins:b.origins,supports:l.supports,individualCounts:sets.map(s=>s.length),fusedCounts:Object.fromEntries(names.map(n=>[n,F[n].length])),singletons:Object.fromEntries(names.map(n=>[n,F[n].length===1?digits(F[n][0]):null]))};
}
for(let b of [...hard,...fresh])test(b);assert(!audit.thresholdErrors&&!audit.reportOracleErrors&&!audit.fusionErrors&&!audit.premiseErrors&&!audit.permutationErrors,"regression");assert(Object.values(summaries).every(z=>names.every(n=>z[n].inPremiseWrong===0)),"premise coordinate");return {seed,audit,summaries,witnesses,fresh,hard,logs}
}
module.exports=experiment76;