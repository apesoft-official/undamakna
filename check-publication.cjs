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
// The guide freezes the draft count at export. Rebuild today's index separately.
const tables=records.split('## Unnumbered studies').at(-1).split('\n').filter(s=>s.startsWith('| ['))
const indexed=read('proposals/index.md').trimEnd().split('\n').filter(s=>/^\| [a-z]+ \|/.test(s))
const expected=[],names=new Set(rows.map(r=>r[0]))
for(const line of tables){
 const m=/^\| \[[^\]]+\]\(proposals\/([a-z]+)\.md\) \| (\d+) \| \[[^\]]+\]\((proposals\/[a-z]+-results\.json)\) \|$/.exec(line)
 check(m,'study row')
 const [,study,countText,path]=m,count=Number(countText)
 const result=json(path)
 check(path==='proposals/'+(study==='intervals'?'interval':study)+'-results.json','report '+study)
 check(read('proposals/'+study+'.md').trim(),'lesson '+study)
 const [header,...data]=read('proposals/'+study+'.tsv').trimEnd().split('\n').map(s=>s.split('\t'))
 const column=header.indexOf('definition')
 check(header[0]==='proposal'&&column>0&&data.length===count&&(result.draftWords??result.proposals)===count,'table '+study)
 for(const row of data){
  const w=row[0],definition=row[column]
  check(row.length===header.length&&/^[a-z]+$/.test(w)&&definition.trim()&&!names.has(w),'draft '+w)
  names.add(w)
  expected.push('| '+w+' | '+definition+' | ['+study+']('+study+'.md) | [TSV]('+study+'.tsv) |')
 }
 if(result.indexedDrafts!==undefined)check(result.indexedDrafts===expected.length,'historical count '+study)
}
const drafts=expected.length
check(tables.length>0&&expected.sort().join('\n')===indexed.join('\n'),'draft index contents')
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
 read('proposals/index.md').includes('· '+drafts+' written proposals across'),'current draft count')
check(register.headwords===active&&register.edition===edition,'register')
check(intervals.active===active&&intervals.pages===pages,'interval report')
console.log(JSON.stringify({edition,active,pages,drafts}))
