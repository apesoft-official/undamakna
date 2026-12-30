'use strict';
const fs=require('node:fs'),path=require('node:path'),read=n=>fs.readFileSync(path.join(__dirname,n),'utf8'),parse=n=>JSON.parse(read(n)),rows=n=>read(n).trimEnd().split('\n').map(JSON.parse),eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),check=(x,m)=>{if(!x)throw Error(m)},p='Undamakna-070-';
const cal=require('./Undamakna-063-Calibration.js')(),s=require('./'+p+'Signal.js')(cal,parse('Undamakna-068-Results.json').design),e=require('./'+p+'Inference.js')(s),g=require('./'+p+'Grammar.js')(e),w=parse(p+'Words.json'),prior=rows('Undamakna-069-Dictionary.jsonl'),v=require('./'+p+'Lexicon.js')(prior,w,g.grammarScenes),r=parse(p+'Results.json');
check(eq({seed:s.seed,policies:s.policies,batches:s.batches.length,messages:s.batches.reduce((n,x)=>n+x.messages.length,0)},r.signal),'signal summary');
check(eq(JSON.parse(JSON.stringify({...e,logs:undefined})),r.inference),'inference');check(eq(g,r.grammar),'grammar');check(eq(v,r.wire),'wire');
for(let j=0;j<5;j++){let n=String(j+1).padStart(2,'0');check(eq(s.batches.slice(j*20,j*20+20),rows(p+'Wave-Log-'+n+'.jsonl')),'wave log '+n);check(eq(e.logs.slice(j*20,j*20+20),rows(p+'Inference-Log-'+n+'.jsonl')),'inference log '+n)}
check(eq(rows(p+'Dictionary.jsonl'),[...prior,...w.map(([n,d])=>[n,d,70,'base'])]),'dictionary');check(eq(g.grammarScenes,parse(p+'Statements.json')),'statements');
console.log(JSON.stringify({active:v.active,policyPaths:e.audit.paths,maskCases:e.audit.maskCases,signalCaptures:e.audit.trace,grammar:g.structures,wireDigits:v.digits,allResultsAndLogsMatch:true}));
