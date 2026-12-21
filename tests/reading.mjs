import assert from 'node:assert/strict'
import {md,bind,byKey,ordered,digest} from '../scripts/model.mjs'
import {documents} from '../scripts/data.mjs'
import {illustrations,readingPaths} from '../scripts/reading.mjs'
import {learningAssets,learningFile} from '../scripts/learning-assets.mjs'

assert.equal(digest(md),bind.digest)
assert.equal(ordered.length,400)
const edition=documents()
assert.equal(edition.requirements,md)
assert.deepEqual(edition.illustrations,illustrations)
assert.equal(illustrations.length,20)
assert.equal(new Set(illustrations.map(t=>t.title)).size,20)
const links=illustrations.flatMap(t=>t.keys),keys=[...new Set(links)]
assert.equal(links.length,183)
assert.equal(keys.length,146)
assert.deepEqual(['AC-','ADR-','AT-','EP-'].map(k=>keys.filter(key=>key.startsWith(k)).length),[104,11,19,8])
assert.deepEqual(keys.filter(key=>!key.includes('-')).sort(),['APPEAL','RIGHTS','SERVICE','SIGNALS'])
const pictures=illustrations.filter(t=>t.picture)
assert.equal(pictures.length,12)
assert.equal(pictures.filter(t=>t.picture.notes).length,10)
const wide=pictures.filter(t=>t.picture.stages)
assert.equal(wide.length,8)
for(const {picture:{stages}} of wide){
  assert.equal(stages.length,6)
  for(const part of stages)for(const [,name] of part.routes)assert(stages.some(stage=>stage.title===name))
}
assert.deepEqual(wide.find(t=>t.id==='teams').picture.stages.map(x=>x.marker),['01','02','03','04','05','06'])
for(const t of illustrations){
  assert(t.trail.length>=2&&t.trail.every(k=>t.keys.includes(k)))
  for(const key of t.keys){
    assert(byKey.has(key))
    if(!byKey.get(key).anchor)assert(md.includes('<a id="'+key.toLowerCase()+'"></a>'),key)
  }
  const chapter=learningFile(t.guide+'/index.html').toString()
  assert.equal(chapter.split('id="'+t.id+'"').length,2,t.id)
  assert(chapter.includes('../reader-return.js'))
  if(!t.picture)continue
  const {alt,asset,width,height,notes}=t.picture
  assert(alt.length>50&&width>0&&height>0)
  assert.equal(learningAssets.get(asset),'image/svg+xml')
  assert(md.includes('!['+alt+'](../web/'+asset+')'))
  if(notes)assert(notes.every(parts=>parts.length===2&&parts.every(Boolean)))
}
for(const [id,key] of [['copies','AC-MOD-001'],['forecast','AC-STO-003'],['audit','AC-MOD-003'],['case','AC-MOD-004'],['rules','AT-35'],['checks','APPEAL'],['funding','SERVICE'],['rights','RIGHTS']]){
  assert(illustrations.find(t=>t.id===id)?.keys.includes(key),key)
}
const split=md.indexOf('### Illustrated reading paths')
const pre=md.slice(0,split),index=md.slice(split)
const ref='[AC-MOD-003](#ac-mod-003)'
assert(index.includes(ref)&&pre.includes(ref))
for(const bad of [
  pre,
  pre+index.replace(ref,'[AC-MOD-003](#ac-mod-004)'),
  md.replace(bind.pages+'#visual-audit',bind.pages+'#visual-missing'),
  pre+index.replace(ref,'[AC-MOD-003](ac-mod-003)'),
  pre+index.replace(ref,ref+' · '+ref),
  md.replace('../web/architecture/peers.svg','../web/architecture/unknown.svg'),
  md.replaceAll(bind.pages+'learn/#audit',bind.pages+'learn/#unknown'),
  md.replaceAll(bind.pages+'learn/#audit','https://example.invalid/learn/#audit')
])assert.throws(()=>readingPaths(bad))
console.log('PASS illustrated edition, 20 questions, 12 diagrams, 183 links to 146 distinct records, invalid references rejected')
