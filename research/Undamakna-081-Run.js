'use strict';
const fs=require('node:fs'),path=require('node:path'),read=n=>fs.readFileSync(path.join(__dirname,n),'utf8'),parse=n=>JSON.parse(read(n)),rows=n=>read(n).trimEnd().split('\n').map(JSON.parse),eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),check=(x,m)=>{if(!x)throw Error(m)},p='Undamakna-081-',pad=n=>String(n).padStart(2,'0');
const e=require('./'+p+'Experiment.js')(),g=require('./'+p+'Grammar.js')(e),w=parse(p+'Words.json'),prior=rows('Undamakna-080-Dictionary.jsonl'),v=require('./'+p+'Lexicon.js')(prior,w,g.grammarScenes),r=parse(p+'Results.json');
check(eq(e.stats,r.experiment),'experiment');check(eq(g,r.grammar),'grammar');check(eq(v,r.wire),'wire');
for(let i=0;i<e.logs.length;i+=10)check(eq(e.logs.slice(i,i+10),rows(p+'Wave-Log-'+pad(i/10+1)+'.jsonl')),'wave log');
check(eq(rows(p+'Dictionary.jsonl'),[...prior,...w.map(([n,d])=>[n,d,81,'base'])]),'dictionary');check(eq(g.grammarScenes,parse(p+'Statements.json')),'statements');
check(e.stats.oracleFailures===0&&e.stats.detectionErrors===0&&e.stats.hard.strong.singleFault.correctUnique===756&&e.stats.hard.weak.singleFault.ambiguous===72&&e.stats.hard.strong.singleFaultErasure.ambiguous===1512&&e.stats.hard.strong.softPair.bothRetained===126,'hard controls');
console.log(JSON.stringify({active:v.active,freshCaptures:e.stats.captures,pairedCases:e.logs.length,candidateTrials:e.stats.oracleChecks,grammar:g.structures,evaluations:g.evaluations,wireDigits:v.digits,allResultsAndLogsMatch:true}));
