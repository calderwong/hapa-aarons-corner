import {createRequire} from 'node:module'
import fs from 'node:fs'
import http from 'node:http'
import assert from 'node:assert/strict'
import {learningAssets,learningFile} from '../scripts/learning-assets.mjs'
import {bind} from '../scripts/model.mjs'
import {makeServer} from '../scripts/server.mjs'
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_ROOT||'playwright')
const remote=process.argv.includes('--public')
const picture=process.env.AC_PREVIEW==='1'
const local=makeServer()
const prefix=new URL(bind.pages).pathname
const built=http.createServer((req,res)=>{
  const path=req.url.split('?')[0]
  const rel=path.slice(prefix.length)+(path.endsWith('/')?'index.html':'')
  const file='.runtime/pages/'+rel
  if(!path.startsWith(prefix)||path.includes('..')||!fs.existsSync(file)||!fs.statSync(file).isFile()){
    res.writeHead(404);res.end();return
  }
  const mime=learningAssets.get(rel)||{css:'text/css',js:'text/javascript',html:'text/html',json:'application/json'}[file.split('.').at(-1)]
  res.writeHead(200,{'Content-Type':mime||'application/octet-stream'})
  res.end(fs.readFileSync(file))
})
let browser
process.env.AC_SNAPSHOT_ONLY='1'
if(!remote)for(const s of [local,built])await new Promise(ok=>s.listen(0,'127.0.0.1',ok))
try{
 browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,timeout:15000,env:{HOME:process.env.HOME,PATH:'/usr/bin:/bin',TMPDIR:process.env.TMPDIR||'/tmp'}})
 for(const mode of remote?['public']:['built','local']){
  const base=remote?bind.pages:mode==='local'?'http://127.0.0.1:'+local.address().port+'/':'http://127.0.0.1:'+built.address().port+prefix
  const p=await browser.newPage({viewport:{width:1400,height:980}})
  const errors=[],session=[]
  p.setDefaultTimeout(16000)
  p.on('pageerror',e=>errors.push(e.message))
  p.on('console',m=>{if(m.type()==='error'&&!(mode==='local'&&m.text().includes('401')&&m.location().url===base+'v1/docs'))errors.push(m.text())})
  p.on('request',r=>{if(!r.url().startsWith(base))errors.push('unexpected request '+r.url())})
  p.on('response',r=>{
    if(mode==='local'&&r.url()===base+'v1/docs'){
      session.push(r.status())
      if(r.status()===401&&session.length===1)return
    }
    if(r.status()>=400)errors.push(r.status()+' '+r.url())
  })
  await p.goto(base)
  await p.waitForSelector('.field-guide')
  if(picture)await p.screenshot({path:'.runtime/seed-guide-'+mode+'.png'})
  await p.click('.field-guide')
  assert.equal(p.url(),base+'learn/')
  await p.waitForSelector('#reference')
  await p.waitForSelector('.rank')
  assert.equal(await p.locator('h1').count(),1)
  assert.equal(await p.locator('section.chapter').count(),10)
  assert.equal(await p.locator('.steps').count(),5)
  assert.match(await p.innerText('h1'),/Why open\s+moderation\s+matters/)
  assert.match(await p.innerText('#overview'),/rules they understand and agree to/)
  await p.click('a.button[href="#openness"]')
  assert.equal(p.url(),base+'learn/#openness')
  await p.click('.contents a[href="#audit"]')
  assert.equal(p.url(),base+'learn/#audit')
  await p.goto(base+'learn/#checks')
  assert(await p.evaluate(()=>document.querySelector('#checks h3').getBoundingClientRect().top>document.querySelector('.contents').getBoundingClientRect().bottom))
  const questions=p.locator('#checks details')
  assert.equal(await questions.count(),5)
  for(const [i,key] of ['val-005','mod-002','mod-003','mod-003','mod-005'].entries()){
    const row=questions.nth(i)
    if(!(await row.locator('p').isVisible()))await row.locator('summary').press('Enter')
    assert(await row.locator('a[href="../#ac-'+key+'"]').isVisible())
    assert.equal(await p.locator('#checks details[open]').count(),1)
  }
  await p.click('#audit a[href="#rights"]')
  assert.equal(p.url(),base+'learn/#rights')
  await p.click('.contents a[href="#case"]')
  assert.equal(p.url(),base+'learn/#case')
  assert(await p.evaluate(()=>[...document.images].every(i=>i.naturalWidth>0&&i.alt.length>40)))
  for(const [id,word] of Object.entries({bbc:'Cannot',pubmed:'Same',cherubim:'Same',damiano:'Different'})){
    await p.selectOption('#reference',id)
    assert((await p.innerText('#comparison')).startsWith(word))
  }
  for(const [id,count,first] of [['july',4,'Cadieux'],['omitFirst',3,'Cherubim'],['later',5,'Cadieux'],['exactTitle',4,'Cherubim']]){
    await p.click('[data-run="'+id+'"]')
    assert.equal(await p.locator('.rank').count(),count)
    assert((await p.locator('.rank').first().innerText()).includes(first))
    assert.equal(await p.locator('.match strong').innerText(),id==='exactTitle'?'1.000000':'0.440203')
  }
  await p.click('.details summary')
  assert.equal(await p.locator('#papers a').count(),5)
  assert.match(await p.innerText('#digest'),/^53aa5117.{56}$/)
  for(const item of await p.locator('.steps').all()){
    await item.locator('summary').click()
    await item.locator('li').first().waitFor()
    const file=await item.evaluate(el=>el.parentNode.querySelector('a[download]').getAttribute('href'))
    const doc=JSON.parse(learningFile('learn/'+file.slice(2)))
    assert.equal(await item.locator('li').count(),doc.nodes.length)
  }
  assert.match(await p.innerText('#outcome'),/Withhold/)
  await p.click('#complete')
  assert.match(await p.innerText('#outcome'),/eligible/)
  for(const [name,value] of [['trace','weights'],['trace','missing'],['grant','wrong'],['order','boundary'],['order','tie'],['identity','different']]){
    await p.click('#complete')
    await p.selectOption('[name="'+name+'"]',value)
    assert.doesNotMatch(await p.innerText('#outcome'),/eligible/)
  }
  await p.click('#conditions [type="reset"]')
  await p.waitForSelector('#reasons li:nth-child(4)')
  assert.equal(await p.locator('#reasons li').count(),4)
  await p.click('#loss')
  assert.equal(await p.innerText('#amount'),'40')
  assert.match(await p.innerText('#caption'),/shortfall/)
  await p.fill('[name=gross]','40')
  assert.equal(await p.innerText('#amount'),'0')
  await p.fill('[name=cost]','-5')
  assert.equal(await p.innerText('#amount'),'—')
  await p.click('[form=budget]')
  await p.waitForFunction(()=>document.querySelector('#amount').textContent==='60')
  for(const w of [320,390,768,1024,1080,1440]){
    await p.setViewportSize({width:w,height:930})
    assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),w,'overflow at '+w)
  }
  const hrefs=await p.evaluate(()=>Array.from(new Set(Array.from(document.links,a=>a.getAttribute('href')))).filter(h=>h?.startsWith('../#')))
  const download=p.waitForEvent('download')
  await p.click('.download')
  const pdf=await download
  assert(fs.readFileSync(await pdf.path()).equals(learningFile('learn/field-guide.pdf')))
  for(const [asset] of learningAssets){
    if(mode==='built')assert(fs.readFileSync('.runtime/pages/'+asset).equals(learningFile(asset)),asset)
    else{
      const res=await p.request.get(base+asset)
      assert.equal(res.status(),200,asset)
      assert((await res.body()).equals(learningFile(asset)),asset)
    }
  }
  if(mode!=='local'){
    await p.goto(base+'board/')
    await p.waitForSelector('.purpose a[href="../learn/"]')
    if(picture)await p.screenshot({path:'.runtime/board-guide-'+mode+'.png'})
    await p.click('a[href="../learn/"]')
    await p.waitForSelector('.rank')
  }
  await p.click('.brand')
  await p.waitForSelector('.field-guide')
  for(const href of hrefs){
    const id=href.slice(4)
    await p.goto(base+'#'+id)
    if(id.startsWith('task/')){
      await p.waitForSelector('dialog[open]')
      assert((await p.innerText('#record')).includes(id.slice(5)))
    }else if(id.startsWith('objective/')){
      await p.waitForSelector('#objective')
      assert.equal(await p.inputValue('#objective'),id.slice(10))
    }else if(id==='doc/benchmark')await p.waitForSelector('article h1')
    else await p.waitForSelector('[id="'+id+'"]',{state:'attached'})
  }
  if(mode==='local')assert.deepEqual(session.slice(0,2),[401,200])
  assert.deepEqual(errors,[])
  console.log('PASS '+mode+' guide, '+hrefs.length+' reader anchors, '+learningAssets.size+' exact assets, 6 widths, 5 safeguards, DOI, search, decision, ledger, diagrams and outbound isolation')
  await p.close()
 }
}finally{await browser?.close();if(!remote)for(const s of [local,built]){s.close();s.closeAllConnections()}}
