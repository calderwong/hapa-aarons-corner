// Build the print edition from the same markup and arithmetic as the web guide.
// Intercept all requests at the final address so links also work offline in a PDF reader.
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import fs from 'node:fs'
import {bind} from '../../scripts/model.mjs'
import {learningFile,learningAssets} from '../../scripts/learning-assets.mjs'
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_ROOT||'playwright')
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,timeout:15000,env:{HOME:process.env.HOME,PATH:'/usr/bin:/bin',TMPDIR:process.env.TMPDIR||'/tmp'}})
try{
  fs.mkdirSync('.runtime/architecture',{recursive:true})
  const dest='.runtime/architecture/'
  const p=await browser.newPage({viewport:{width:794,height:1123}})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
  p.setDefaultTimeout(12000)
  await p.route('**/*',r=>{
    const url=r.request().url()
    const file=url===bind.pages+'architecture/'?'architecture/index.html':url.slice(bind.pages.length)
    if(!url.startsWith(bind.pages)||!learningAssets.has(file)){
      errors.push('Unknown resource '+url)
      return r.abort()
    }
    return r.fulfill({body:learningFile(file),contentType:learningAssets.get(file)+'; charset=utf-8'})
  })
  await p.goto(bind.pages+'architecture/')
  await p.waitForSelector('#networkLab')
  await p.evaluate(async()=>{
    await document.fonts.ready
    await Promise.all([...document.images].map(img=>img.decode()))
  })
  await p.emulateMedia({media:'print'})
  const layout=await p.evaluate(()=>[...document.querySelectorAll('.chapter')].map(el=>({
    chapter:el.id,height:el.clientHeight,
    clear:Math.floor(el.querySelector('.folio').getBoundingClientRect().top-el.querySelector('.wrap').getBoundingClientRect().bottom)
  })))
  console.log('Print clearance',layout.map(l=>l.chapter+' '+l.clear+'px / '+l.height+'px').join(', '))
  assert.deepEqual(errors,[])
  assert.equal(layout.length,10)
  assert(layout.every(ch=>ch.clear>8&&ch.height<=1124),'Review page height before publishing')
  await p.pdf({path:dest+'architecture.pdf',preferCSSPageSize:true,printBackground:true,tagged:true,outline:true})
  console.log('Inspect .runtime/architecture/architecture.pdf before copying to web/architecture/.')
}finally{await browser.close()}
