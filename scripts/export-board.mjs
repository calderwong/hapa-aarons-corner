import fs from 'node:fs'
import assert from 'node:assert/strict'
import {bind as b,read} from './model.mjs'
import {project} from './data.mjs'
const root=process.env.HAPA_OVERWATCH_KANBAN_ROOT
assert(root?.startsWith('/'),'Set the absolute path to the trusted owner checkout')
const {exportRepositoryBoard}=await import(root+'/src/repository-board.mjs')
const {files,board}=await exportRepositoryBoard(b.project,b)
const view=project(board,'snapshot')
assert.equal(view.missing+view.additional,0)
assert.equal(view.total,Object.keys(JSON.parse(read('.hapa/tasks.json'))).length)
assert.equal(board.repository,b.repository)
// Replace the original private commit locator with its published baseline.
const baseline='8ec32c700228fb2771bcc8481765da09a306633b'
for(const file in files)files[file]=files[file].replace(/Private owner repository calderwong\/hapa-aarons-corner #1504790625\. Branch codex\/project-seed from [0-9a-f]{40}\./g,'Owner repository calderwong/hapa-aarons-corner #1504790625. Branch codex/project-seed from '+baseline+'.')
const groups=view.objectives.map(o=>{
 const keys=view.tasks.filter(t=>t.objective===o.code)
 assert.equal(keys.length,10)
 const linked=keys.map(t=>'['+t.key+'](#'+t.id+')').join(' · ')
 return '**['+o.name+']('+b.publicBoard+'#objective/'+o.code+')** — '+linked
}).join('\n\n')
const nav='[Project Seed]('+b.pages+') · [Public board]('+b.publicBoard+')'
files['README.md']=files['README.md'].replace('[Source repository]',nav+' · [Source repository]').replace('Published by the existing Overwatch owner after changes; GitHub refresh is required. Offline/paused owners cannot publish newer events.', 'Reviewed publication. Local changes require a new snapshot.')
files['board.html']=files['board.html'].replace('<h1></h1>','<nav><a href="'+b.pages+'">Project Seed</a><a href="'+b.publicBoard+'">Public board</a><a href="https://github.com/'+b.repository+'">GitHub repository</a></nav><h1></h1>')
files['README.md']=files['README.md'].replace('## Kanban','## Development objectives\n\nEach group links to its ten new tasks. Earlier foundations remain in the full board.\n\n'+groups+'\n\n## Kanban')
files['board.html']=files['board.html'].replace('<h1></h1>','<h1></h1><nav>'+view.objectives.map(o=>'<a href="'+b.publicBoard+'#objective/'+o.code+'">'+o.name+'</a>').join('')+'</nav>')
for(const o of view.objectives){
 const url=b.publicBoard+'#objective/'+o.code
 assert(files['README.md'].includes(url)&&files['board.html'].includes(url))
 for(const t of view.tasks.filter(t=>t.objective===o.code)){
  assert(files['README.md'].includes('['+t.key+'](#'+t.id+')'))
  assert(files['README.md'].includes('### '+t.id+'\n'))
 }
}
fs.mkdirSync('.runtime',{recursive:true,mode:0o700})
fs.mkdirSync('.runtime/board',{mode:0o700})
for(const file of ['board.json','README.md','board.html'])fs.writeFileSync('.runtime/board/'+file,files[file],{flag:'wx',mode:0o600})
console.log('Private candidate only. Review before disclosure.',view.total,board.provenance.sourceSha256)
