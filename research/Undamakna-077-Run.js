'use strict';
const fs=require('node:fs'),path=require('node:path'),read=n=>fs.readFileSync(path.join(__dirname,n),'utf8'),parse=n=>JSON.parse(read(n)),rows=n=>read(n).trimEnd().split('\n').map(JSON.parse),eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),check=(x,m)=>{if(!x)throw Error(m)},p='Undamakna-077-',pad=n=>String(n).padStart(2,'0');
const e=require('./'+p+'Experiment.js')(),g=require('./'+p+'Grammar.js')(e),w=parse(p+'Words.json'),prior=rows('Undamakna-076-Dictionary.jsonl'),v=require('./'+p+'Lexicon.js')(prior,w,g.grammarScenes),r=parse(p+'Results.json');
const {baseLogs,logs,...summary}=e;
check(eq(summary,r.experiment),'experiment');check(eq(g,r.grammar),'grammar');check(eq(v,r.wire),'wire');
for(let i=0;i<baseLogs.length;i+=10)check(eq(baseLogs.slice(i,i+10),rows(p+'Base-Wave-'+pad(i/10+1)+'.jsonl')),'base log');
for(let i=0;i<logs.length;i+=20)check(eq(logs.slice(i,i+20),rows(p+'Probe-Wave-'+pad(i/20+1)+'.jsonl')),'probe log');
check(eq(rows(p+'Dictionary.jsonl'),[...prior,...w.map(([n,d])=>[n,d,77,'base'])]),'dictionary');check(eq(g.grammarScenes,parse(p+'Statements.json')),'statements');
console.log(JSON.stringify({active:v.active,hardDotPairs:e.audit.hardDotPairs,baseCaptures:e.audit.baseCaptures,responseCaptures:e.audit.responseCaptures,pairedCases:logs.length,grammar:g.structures,evaluations:g.evaluations,wireDigits:v.digits,allResultsAndLogsMatch:true}));
