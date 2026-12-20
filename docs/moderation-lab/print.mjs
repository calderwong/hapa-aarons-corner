// Render the same HTML used on Pages. Route to the allowlist locally so the
// printed links resolve to Pages even when regenerating before publication.
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import fs from 'node:fs'
import {bind} from '../../scripts/model.mjs'
import {learningFile,learningAssets} from '../../scripts/learning-assets.mjs'
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_ROOT||'playwright')
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,timeout:15000,env:{HOME:process.env.HOME,PATH:'/usr/bin:/bin',TMPDIR:process.env.TMPDIR||'/tmp'}})
try{
  const p=await browser.newPage({viewport:{width:794,height:1123}})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  p.setDefaultTimeout(10000)
  await p.route('**/*',r=>{
    const url=r.request().url()
    const file=url===bind.pages+'learn/'?'learn/index.html':url.slice(bind.pages.length)
    if(!url.startsWith(bind.pages)||!learningAssets.has(file)){
      errors.push('Unknown resource '+url)
      return r.abort()
    }
    return r.fulfill({body:learningFile(file),contentType:learningAssets.get(file)+'; charset=utf-8'})
  })
  await p.emulateMedia({media:'print'})
  await p.goto(bind.pages+'learn/')
  await p.waitForSelector('.rank')
  const layout=await p.evaluate(async()=>{
    await document.fonts.ready
    await Promise.all([...document.images].map(img=>img.decode()))
    return [...document.querySelectorAll('.chapter')].map(el=>({
      chapter:el.id,
      height:el.clientHeight,
      clear:el.querySelector('.folio').getBoundingClientRect().top-el.querySelector('.wrap').getBoundingClientRect().bottom
    }))
  })
  assert.equal(layout.length,10)
  assert(layout.every(ch=>ch.clear>8&&ch.height<=1124),JSON.stringify(layout))
  assert.deepEqual(errors,[])
  fs.mkdirSync('.runtime',{recursive:true})
  await p.pdf({path:'.runtime/field-guide.pdf',preferCSSPageSize:true,printBackground:true,tagged:true,outline:true})
  console.log('Review .runtime/field-guide.pdf before copying it to web/learn/field-guide.pdf')
}finally{await browser.close()}
