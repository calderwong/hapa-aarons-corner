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
  await p.waitForSelector('.network-guide')
  assert.equal(await p.locator('.guide-pair a').count(),2)
  const fetches=[]
  p.on('request',r=>{
    if(r.url().startsWith(base+'learn/')&&r.url().endsWith('.json'))fetches.push(r.url().split('/').pop())
  })
  await p.click('.network-guide')
  assert.equal(p.url(),base+'architecture/')
  await p.waitForSelector('#networkLab')
  assert.equal(await p.locator('section.chapter').count(),10)
  assert.equal(await p.locator('h1').count(),1)
  assert.deepEqual(fetches,['record.json','inputs.json','results.json'])
  assert(await p.evaluate(()=>document.images.length===7&&[...document.images].every(i=>i.naturalWidth>0&&i.alt.length>40)))
  const hrefs=await p.evaluate(()=>Array.from(new Set(Array.from(document.links,a=>a.getAttribute('href')))).filter(h=>h?.startsWith('../#')))
  const send=async(sel,re)=>{
    await p.click(sel)
    await p.waitForFunction(({expr})=>new RegExp(expr).test(document.querySelector('#outageResult').innerText)&&!document.querySelector('#read').hasAttribute('aria-disabled'),{expr:re.source})
  }
  const screenshot=async(sel,name)=>{
    if(picture)await p.locator(sel).screenshot({path:'.runtime/'+name+'-'+mode+'.png'})
  }
  for(const key of ['write','read','host','exit']){
    await p.locator('[data-case="'+key+'"]').press('Enter')
    assert.equal(await p.locator('[data-item]:visible').count(),1)
    assert.equal(await p.locator('[data-item]:visible').getAttribute('data-item'),key)
    assert.equal(await p.locator('[data-case][aria-pressed=true]').count(),1)
  }
  await p.locator('.jobList summary').press('Enter')
  assert.equal(await p.locator('.jobList tbody tr').count(),5)
  for(const item of await p.locator('.steps').all()){
    await item.locator('summary').click()
    assert.equal(await item.locator('li:visible').count(),6)
    const file=await item.evaluate(el=>el.parentNode.querySelector('a[download]').getAttribute('href'))
    const doc=JSON.parse(learningFile('architecture/'+file.slice(2)))
    assert.equal(await item.locator('li').count(),doc.nodes.length)
    await item.locator('summary').click()
  }
  assert.match(await p.innerText('#sizeResult'),/14 GB of distinct/)
  const reserve=async(name,num)=>p.fill('#capacityForm [name="'+name+'"]',String(num))
  await reserve('copies',5)
  assert.match(await p.innerText('#sizeResult'),/different host/)
  await reserve('hosts',10)
  await reserve('common',10)
  assert.match(await p.innerText('#sizeResult'),/Over budget by 1 GB/)
  await reserve('common',9)
  assert.match(await p.innerText('#sizeResult'),/No space remains/)
  await reserve('common',2.5)
  assert.match(await p.innerText('#sizeResult'),/whole numbers/)
  await p.click('#capacityForm [type="reset"]')
  await p.waitForFunction(()=>document.querySelector('#sizeResult').textContent.includes('14 GB'))
  await p.click('.contents a[href="#copies"]')
  assert.equal(p.url(),base+'architecture/#copies')
  assert.equal(await p.locator('#coverage .deficit').count(),0)
  await send('#damage',/altered transfer from A\. Read R from B/)
  await send('[data-host=A]',/A went offline/)
  assert.match(await p.innerText('#clock'),/A \/ R last verified 1 round ago/)
  assert.equal(await p.locator('#coverage .deficit').count(),2)
  await send('#read',/Read R from B\. All 5,066/)
  await send('#damage',/No second source/)
  await send('#repairNow',/Verified 6,412 transferred/)
  assert.deepEqual(await p.locator('#transfers div span:first-of-type').allTextContents(),['Node C → Node D','Node B → Node C'])
  assert.equal(await p.locator('#coverage .deficit').count(),0)
  await screenshot('#outage','architecture-repair')
  await send('[data-host=B]',/B went offline/)
  await send('#read',/Read R from C/)
  assert.equal(fetches.length,3,'reading and repairing must use the copies in the exercise')
  await send('#resetHosts',/Both holders of R/)
  assert.equal(fetches.length,6)
  await send('#lose',/Knowing the fingerprint cannot restore R/)
  await send('#repairNow',/R unavailable/)
  assert.match(await p.innerText('#coverage'),/R · 0 verified/)
  await send('#read',/No reachable copy/)
  await send('[data-host=A]',/A reconnected/)
  await send('#read',/Read R from A/)
  assert.equal(fetches.length,6)
  await p.click('#networkLab summary')
  assert.equal(await p.locator('#fileList code').count(),3)
  await p.click('.contents a[href="#forecast"]')
  const outcomes=async()=>p.locator('#outcomes tr').evaluateAll(rows=>rows.map(tr=>Array.from(tr.querySelectorAll('td'),td=>Number(td.textContent))))
  const target=async()=>p.locator('#numbers tr:nth-child(3) td').evaluateAll(cells=>cells.map(td=>Number(td.textContent)))
  assert.deepEqual(await outcomes(),[[139,40,69,91],[115,64,48,45],[139,40,72,101]])
  assert.deepEqual(await target(),[2,2,2,4,5,4,2,2])
  await screenshot('#forecast','architecture-forecast')
  await p.check('[name=boost]')
  assert.deepEqual(await target(),[3,3,3,5,6,5,3,3])
  assert.deepEqual((await outcomes()).slice(1),[[115,64,48,45],[139,40,72,101]])
  await p.click('#cut')
  assert.match(await p.innerText('#allocation'),/Short by 2 copies/)
  assert((await outcomes()).every(([,,cost])=>cost===0))
  await p.fill('[name=funds]','32')
  await p.click('#pull')
  assert.equal(await p.inputValue('#planForm [name=hosts]'),'2')
  assert.match(await p.innerText('#allocation'),/Short by 2 copies/)
  await p.fill('#planForm [name=hosts]','1')
  assert.match(await p.innerText('#allocation'),/Short by 4 copies/)
  assert((await outcomes()).every(([served])=>served===0))
  await p.fill('[name=ask]','0')
  assert(await p.locator('#planning').isHidden())
  await p.fill('[name=ask]','1')
  await p.selectOption('[name=trace]','steady')
  assert.match(await p.innerText('#finding'),/Rising demand/)
  await p.selectOption('[name=trace]','quiet')
  assert.match(await p.innerText('#finding'),/Demand stays low/)
  await p.click('#planForm [type=reset]')
  await p.waitForFunction(()=>document.querySelector('#finding').innerText.includes('139 of 179'))
  await p.click('#forecast summary')
  for(const w of [320,360,375,390,540,600,768,820,1024,1080,1440]){
    await p.setViewportSize({width:w,height:905})
    const over=await p.evaluate(()=>[...document.querySelectorAll('html,.wrap,.host,.nodeDiagram,.dataWrap,.readout,.fields,.panel,.coverage')].filter(el=>el.scrollWidth>el.clientWidth+1).map(el=>el.id||el.className||el.nodeName))
    assert.deepEqual(over,[],'overflow at '+w+'px in '+over)
    assert.equal(await p.locator('.phoneFlow:visible li').count(),w<=700?30:0)
    assert.equal(await p.locator('.map>a.full:visible').count(),w>700?5:0)
    if(w===375){
      await screenshot('.jobList','architecture-jobs-phone')
      await screenshot('#forecast','architecture-phone')
      await screenshot('#repair','architecture-replication-phone')
      await p.click('#planForm #cut')
      assert.match(await p.innerText('#allocation'),/Short by 2 copies/)
      await p.click('#planForm [type=reset]')
    }
  }
  for(const type of ['svg','png']){
    const path='comparison.'+type
    const poster=p.waitForEvent('download')
    await p.click('.posterLinks a[href="./'+path+'"]')
    assert(fs.readFileSync(await (await poster).path()).equals(learningFile('architecture/'+path)))
  }
  const download=p.waitForEvent('download')
  await p.click('.download')
  assert(fs.readFileSync(await (await download).path()).equals(learningFile('architecture/architecture.pdf')))
  await p.click('.mast a[href="../learn/"]')
  await p.waitForSelector('.rank')
  await p.click('.start a[href="../architecture/"]')
  await p.waitForSelector('#networkLab')
  if(mode!=='local'){
    await p.goto(base+'board/')
    await p.click('.purpose a[href="../architecture/"]')
    await p.waitForSelector('#networkLab')
  }
  if(mode==='built'){
    const off=await browser.newPage({javaScriptEnabled:false,viewport:{width:375,height:840}})
    await off.goto(base+'architecture/')
    assert(await off.locator('#exampleHosts').isVisible())
    assert.match(await off.innerText('#exampleHosts'),/6,412 bytes/)
    assert.match(await off.innerText('#finding'),/139 of 179/)
    assert.equal(await off.locator('.compareRow:visible').count(),4)
    assert.equal(await off.locator('button:visible').count(),0)
    await off.close()
    const bad=await browser.newPage()
    await bad.route(base+'learn/record.json',r=>r.fulfill({body:'{}',contentType:'application/json'}))
    await bad.goto(base+'architecture/')
    await bad.waitForSelector('#unavailable')
    assert(await bad.locator('#networkLab').isHidden())
    assert(await bad.locator('#exampleHosts').isVisible())
    assert(await bad.locator('#planForm').isVisible())
    await bad.close()
  }
  await p.click('.brand')
  await p.waitForSelector('.network-guide')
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
  console.log('PASS '+mode+' architecture, '+hrefs.length+' reader links, 7 diagrams, poster, outage, verified repair, forecast controls, PDF, keyboard, mobile and request isolation')
  await p.close()
 }
}finally{await browser?.close();if(!remote)for(const s of [local,built]){s.close();s.closeAllConnections()}}
