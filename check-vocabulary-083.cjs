'use strict';
const read=p=>require('node:fs').readFileSync(p,'utf8'),norm=s=>s.toLowerCase().replace(/[^a-z0-9]/g,''),check=(x,m)=>{if(!x)throw Error(m)};
const prior=read('research/Undamakna-082-Dictionary.jsonl').trimEnd().split('\n').map(JSON.parse),added=JSON.parse(read('research/Undamakna-083-Words.json')),drafts=[];
for(let study of ['intervals','timing','order','witness','gap','handoff','reliability','direction','duration','starter','joint','silence','pause','returns','shares','probes']){const [h,...rows]=read('proposals/'+study+'.tsv').trimEnd().split('\n').map(s=>s.split('\t'));const i=h.indexOf('definition');check(i>0,'draft definition column');for(let r of rows)drafts.push([r[0],r[i]])}
let names=new Set([...prior,...drafts].map(x=>x[0])),defs=new Set([...prior,...drafts].map(x=>norm(x[1])));check(added.length===64&&prior.length===5140&&drafts.length===208,'counts');for(let [n,d] of added){check(/^[a-z]+$/.test(n)&&d.trim()&&!names.has(n)&&!defs.has(norm(d)),'collision '+n);names.add(n);defs.add(norm(d))}
console.log(JSON.stringify({previous:prior.length,draftsExcluded:drafts.length,additions:added.length,headwordCollisions:0,exactNormalizedDefinitionCollisions:0}));
