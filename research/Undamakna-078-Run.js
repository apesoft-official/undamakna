'use strict';
const fs=require('node:fs'),path=require('node:path'),read=n=>fs.readFileSync(path.join(__dirname,n),'utf8'),parse=n=>JSON.parse(read(n)),rows=n=>read(n).trimEnd().split('\n').map(JSON.parse),eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),check=(x,m)=>{if(!x)throw Error(m)},p='Undamakna-078-',pad=n=>String(n).padStart(2,'0');
const e=require('./'+p+'Experiment.js')(),g=require('./'+p+'Grammar.js')(e),w=parse(p+'Words.json'),prior=rows('Undamakna-077-Dictionary.jsonl'),v=require('./'+p+'Lexicon.js')(prior,w,g.grammarScenes),r=parse(p+'Results.json');
const {logs,...summary}=e;
check(eq(summary,r.experiment),'experiment');check(eq(g,r.grammar),'grammar');check(eq(v,r.wire),'wire');
for(let i=0;i<logs.length;i+=20)check(eq(logs.slice(i,i+20),rows(p+'Wave-Log-'+pad(i/20+1)+'.jsonl')),'wave log');
check(eq(rows(p+'Dictionary.jsonl'),[...prior,...w.map(([n,d])=>[n,d,78,'base'])]),'dictionary');check(eq(g.grammarScenes,parse(p+'Statements.json')),'statements');
console.log(JSON.stringify({active:v.active,freshCaptures:e.audit.freshCaptures,pairedCases:logs.length,hardCounterexamples:e.hardCounterexamples.length,candidateTrials:e.audit.candidateTrials,grammar:g.structures,evaluations:g.evaluations,wireDigits:v.digits,allResultsAndLogsMatch:true}));
