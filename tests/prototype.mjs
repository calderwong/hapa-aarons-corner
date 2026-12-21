import assert from 'node:assert/strict'
import fs from 'node:fs'
import {md,bind,byKey,ordered} from '../scripts/model.mjs'
import {learningFile,learningAssets} from '../scripts/learning-assets.mjs'
import {editions,verifyLab} from '../scripts/prototype.mjs'

const file=name=>learningFile('prototype/'+name).toString()
const guide=fs.readFileSync('docs/prototype/README.md','utf8')
const host=file('index.html'),viewer=file('reference.js')
const source=file('screens.js')
const screens=JSON.parse(source.split('const screens=')[1].split('\n  const available=')[0])
const versions=JSON.parse(source.split('const versions=')[1].split('\n')[0])
assert.deepEqual(versions,editions.map(({v,title})=>({v,title})))
assert.equal(screens.length,22)
assert.equal(new Set(screens.map(s=>s.id)).size,screens.length)
assert.equal(new Set(screens.map(s=>s.hash)).size,screens.length)
assert.equal([...learningAssets.keys()].filter(k=>k.startsWith('prototype/')).length,30)
const published=fs.readdirSync('web/prototype').sort()
assert.deepEqual(published,[...learningAssets.keys()].filter(k=>k.startsWith('prototype/')).map(k=>k.slice('prototype/'.length)).sort())
assert.match(host,/frame-src 'self'/)
assert.match(viewer,/frame\.sandbox='allow-scripts allow-downloads allow-forms allow-popups'/)
assert.doesNotMatch(viewer,/allow-same-origin|allow-top-navigation|postMessage|\.innerHTML/)
for(const edition of editions){
  const html=file('lab-'+edition.v+'.html')
  assert(verifyLab(html,edition))
  assert.throws(()=>verifyLab(html.replace('const STORE=','const STORE ='),edition))
  assert(guide.includes(edition.name)&&guide.includes(edition.sha))
  assert(html.includes("connect-src 'none'")&&html.includes("form-action 'none'"))
  assert.doesNotMatch(html,/https?:\/\/(?:chatgpt\.com|localhost|127\.0\.0\.1)|libfile_|file:\/\/|\/Users\/|\.innerHTML\s*=\s*location\./i)
}
const chapter=md.split('\n### Interface prototype\n')[1].split('\n### ')[0]
const rows=chapter.split('\n').filter(l=>l.startsWith('| ['))
assert.equal(rows.length,screens.length)
const keys=new Set()
for(const [i,s] of screens.entries()){
  assert(/^[a-z]+$/.test(s.id))
  assert(versions.some(e=>e.v===s.since))
  const img='prototype/'+s.id+'.jpg'
  assert.equal(learningAssets.get(img),'image/jpeg')
  assert.equal(learningFile(img).subarray(0,3).toString('hex'),'ffd8ff')
  const references=s.keys.map(k=>'['+k+'](#'+k.toLowerCase()+')').join(' · ')
  assert.equal(rows[i],'| ['+s.label+']('+bind.pages+'prototype/#'+s.id+') | '+s.question+' | '+references+' |')
  for(const key of s.keys){
    assert(!keys.has(key)&&byKey.has(key),key)
    assert(md.includes('<a id="'+key.toLowerCase()+'"></a>'),key)
    keys.add(key)
  }
}
const proposals=ordered.filter(t=>t.type==='proposal')
assert.equal(proposals.length,70)
assert(proposals.every(t=>keys.has(t.key)))
assert.equal([...keys].filter(k=>k.startsWith('AC-')).length,58)
assert.equal([...keys].filter(k=>k.startsWith('AT-')).length,3)
assert.equal(keys.size,131)
for(const doc of [md,guide,fs.readFileSync('README.md','utf8')]){
  for(const [,href] of doc.matchAll(/\]\((https:\/\/[^)\s]+)\)/g)){
    if(!href.startsWith(bind.pages+'prototype/'))continue
    const url=new URL(href)
    assert.equal(url.pathname,new URL(bind.pages+'prototype/').pathname)
    const i=versions.findIndex(e=>e.v===(url.searchParams.get('v')||'0.5'))
    const screen=screens.find(s=>s.id===(url.hash.slice(1)||'commons'))
    assert(i>=0&&screen&&i<=versions.findIndex(e=>e.v===screen.since),href)
  }
}
console.log('PASS verified 4 original HTML digests, 22 screen captures, 58 requirements, all 70 proposals and 3 scenarios')
