import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'
import {learningAssets,learningFile} from './learning-assets.mjs'
import {read,bind,md,digest} from './model.mjs'
import {documents,project} from './data.mjs'

// No network, live owner access, history, settings or credentials during build.
const dest=path.resolve('.runtime/pages')
assert(!fs.existsSync(dest),'Build into a fresh .runtime/pages directory')
const cut=JSON.parse(read('.hapa/snapshot.json'))
assert.equal(cut.repository,bind.repository)
assert.equal(bind.visibility,'public')
assert.equal(digest(md),bind.digest)
const view=project(cut,'snapshot')
assert.equal(view.missing+view.additional,0)
assert.equal(view.total,Object.keys(JSON.parse(read('.hapa/tasks.json'))).length)
view.checked=cut.provenance.sourceUpdatedAt
view.publication='reviewed snapshot'
const docs=documents()
delete docs.binding.live
const clean=s=>s.replace(/\[([^\]\n]+)\]\(http:\/\/127\.0\.0\.1:\d+[^)]*\)/g,'$1 (local only)')
for(const key in docs)if(typeof docs[key]==='string')docs[key]=clean(docs[key])
assert.equal(digest(docs.requirements),bind.digest)
function put(file,contents){
 assert(!/chatgpt\.com\/(c\/|library)|libfile_|\/Users\/|@gmail\.com|\.local\b|github_pat_|gh[pousr]_[\w-]{20,}|BEGIN .*PRIVATE KEY/i.test(contents),file)
 const target=path.join(dest,file)
 fs.mkdirSync(path.dirname(target),{recursive:true})
 fs.writeFileSync(target,contents,{flag:'wx'})
}
for(const file of learningAssets.keys())put(file,learningFile(file))
put('.nojekyll','')
put('edition.json',JSON.stringify(docs))
put('tasks.json',JSON.stringify(view))
put('index.html',read('web/index.html').replace('<html lang="en">','<html lang="en" data-pages="true">')
 .replaceAll('src="/','src="./').replaceAll('href="/','href="./')
 .replace(bind.publicBoard,'./board/').replace(/<details id="io">.*?<\/details>/,'<details id="io" hidden></details>'))
for(const file of ['style.css','app.js','board/index.html','board/board.js','board/board.css','vendor/marked.js','vendor/purify.js','vendor/marked.LICENSE.md','vendor/purify.LICENSE'])put(file,read('web/'+file))
console.log('Built '+view.total+' tasks and '+Object.values(view.requirements).reduce((n,x)=>n+x)+' requirements from '+cut.provenance.sourceSha256)
