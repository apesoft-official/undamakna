'use strict'
// Run after refreshing the dictionary pages and validation reports.
const read=p=>require('node:fs').readFileSync(p,'utf8')
const json=p=>JSON.parse(read(p))
const check=(ok,msg)=>{if(!ok)throw Error('Publication mismatch in '+msg)}
const rows=read('dictionary.tsv').trimEnd().split('\n').slice(1).map(s=>s.split('\t'))
const edition=rows.map(r=>r[2]).sort().at(-1)
const home=read('README.md'),research=read('RESEARCH.md'),grammar=read('GRAMMAR.md'),records=read('RECORDS.md')
const active=new Set(rows.map(r=>r[0])).size
const pages=new Set(Array.from(home.matchAll(/\]\((dictionary\/[^)]+\.md)\)/g),m=>m[1])).size
const guide=json('guide-'+edition+'-results.json'),register=json('register-'+edition+'-results.json')
const intervals=json('proposals/interval-results.json')
const studies=Array.from(records.split('## Unnumbered studies').at(-1).matchAll(/\| (\d+) \| \[[^\]]+\]\((proposals\/[^)]+-results\.json)\)/g))
const drafts=read('proposals/index.md').split('\n').filter(l=>/^\| [a-z]+ \|/.test(l)).length
const count=String(active).replace(/\B(?=(\d{3})+(?!\d))/g,',')
check(rows.length===active&&/^\d{3}$/.test(edition),'dictionary.tsv')
check(home.includes('Public edition '+edition+' ·')&&home.includes(count+' distinct provisional headwords'),'README heading')
const summary=home.split('\n').find(s=>s.startsWith('[Edition '+edition+' guide check](guide-'+edition+'-results.json)'))
check(summary&&summary.includes(count+' definitions on '+pages+' pages'),'README guide')
check(summary.includes(guide.examples+' early examples, '+guide.later+' later record totals')&&
 summary.includes('archived '+guide.archivedDraftCount+' drafts')&&
 summary.includes('node check-guide-'+edition+'.cjs'),'guide details')
check(research.includes('- [Undamakna '+edition+' ')&&research.includes('](research/Undamakna-'+edition+'.md)'),'research navigation')
check(home.includes('](register-'+edition+'-results.json)')&&home.includes('](dictionary/sweep-'+edition+'.md)'),'README links')
check(grammar.split('\n')[0].endsWith('· '+edition)&&grammar.includes('Undamakna-'+edition+'-Dictionary.jsonl'),'grammar')
check(research.split('\n')[0].endsWith('· '+edition)&&research.includes('Numbered continuation 050–'+edition),'research')
check(records.split('\n')[0].endsWith('001–'+edition)&&records.includes('](guide-'+edition+'-results.json)'),'records')
check(guide.active===active&&guide.pages===pages&&guide.archivedDraftCount<=drafts,'guide')
check(home.includes('['+drafts+' current timing proposals](proposals/index.md)')&&
 records.includes('indexes '+drafts+' written proposals')&&
 read('proposals/index.md').includes('· '+drafts+' written proposals across')&&
 studies.reduce((n,m)=>n+Number(m[1]),0)===drafts&&json(studies.at(-1)[2]).indexedDrafts===drafts,'current draft count')
check(register.headwords===active&&register.edition===edition,'register')
check(intervals.active===active&&intervals.pages===pages,'interval report')
console.log(JSON.stringify({edition,active,pages,drafts}))
