const fs=require('fs');
const schedule=require('./Undamakna-061-Schedule.js'),grammar=require('./Undamakna-061-Grammar.js'),wire=require('./Undamakna-061-Lexicon.js');
const prior=fs.readFileSync('Undamakna-060-Dictionary.jsonl','utf8').trimEnd().split('\n').map(JSON.parse),added=JSON.parse(fs.readFileSync('Undamakna-061-Words.json','utf8'));
const r=schedule(),g=grammar(r),w=wire(prior,added,g.grammarScenes);
fs.writeFileSync('Undamakna-061-Wave-Log.jsonl',r.log.map(JSON.stringify).join('\n'));
console.log(JSON.stringify({schedule:{...r,log:undefined},grammar:g,wire:w},null,2));
// Regression: node Undamakna-060-Audit.js && node Undamakna-060-Signed-Rounding.js