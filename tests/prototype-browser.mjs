import {createRequire} from 'node:module'
import fs from 'node:fs'
import http from 'node:http'
import assert from 'node:assert/strict'
import {learningAssets} from '../scripts/learning-assets.mjs'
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
  p.setDefaultTimeout(remote?20000:7000)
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
  const capture=async name=>{
    if(!picture||remote)return
    fs.mkdirSync('.runtime/interface-reference',{recursive:true})
    await p.screenshot({path:'.runtime/interface-reference/'+mode+'-'+name+'.jpg',quality:85,type:'jpeg'})
  }
  const widthOK=async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),p.url())
  const go=async(hash,selector)=>{
    await p.goto(base+'#'+hash)
    await p.locator(selector).first().waitFor()
    await widthOK()
  }
  const screen=async (s,v='0.5')=>{
    const src='./lab-'+v+'.html#'+s.hash
    await p.locator('iframe[src="'+src+'"]').waitFor()
    await p.frameLocator('iframe').locator('#main').waitFor()
    const handle=await p.locator('iframe').elementHandle()
    const f=await handle.contentFrame()
    assert.equal(f.url(),base+'prototype/'+src.slice(2))
    const snap=await f.evaluate(()=>{
      const v=window.AC_UI.getView()
      let isolated=false
      try{void parent.document}catch{isolated=true}
      return {isolated,route:v.route,mode:v.mode,feed:v.feed,agent:v.explorer?.tab,training:v.trainingTab,width:innerWidth,scroll:document.body.scrollWidth}
    })
    assert(snap.isolated,'lab must have an opaque origin')
    const [tab,section,part]=s.hash.split('/')
    const route={discussion:'thread',mobile:'commons',quests:'commons'}[tab]||tab
    assert.equal(snap.route,route,s.id+' '+v)
    if(s.id==='node')assert.equal(snap.mode,'full')
    if(s.id==='mobile')assert.equal(snap.mode,'light')
    if(s.id==='quests')assert.equal(snap.feed,s.id)
    if(part)assert.equal(snap.agent,part)
    if(tab==='training')assert.equal(snap.training,section)
    assert(snap.scroll<=snap.width+1,JSON.stringify([v,s.id,snap.width,snap.scroll]))
    await widthOK()
    return f
  }
  await p.goto(base)
  await p.locator('.lab-quick').waitFor()
  const screens=await p.evaluate(()=>interfaceLab.screens)
  assert.equal(screens.length,22)
  const byId=id=>screens.find(s=>s.id===id)
  await p.click('.lab-quick')
  let f=await screen(byId('commons'))
  assert.equal(await p.locator('#back').evaluate(a=>a.href),base+'#aarons-corner')
  await f.locator('[data-action="feed-tab"][data-feed="quests"]:visible').first().click()
  assert.equal(await f.evaluate(()=>window.AC_UI.getView().feed),'quests')
  await p.click('#browse')
  assert.equal(await p.locator('#list a').count(),22)
  await p.keyboard.press('Escape')
  assert(!await p.locator('dialog').isVisible())
  await p.click('#back')
  await go('5-requirements-catalog','.lab-promo')
  assert.equal(await p.locator('article h4 .lab-link').count(),58)
  assert.equal(await p.locator('article h4 button.badge').count(),203)
  await capture('catalog')
  await p.click('.lab-promo a[href="#interface-prototype"]')
  await p.locator('.lab-gallery').waitFor()
  await p.locator('.lab-screenshot img').evaluate(i=>i.decode())
  await capture('gallery')
  for(const s of screens){
    await p.selectOption('.lab-controls select',s.id)
    const gallery=p.locator('.lab-gallery#prototype-'+s.id)
    await gallery.waitFor()
    await gallery.locator('.lab-screenshot img').evaluate(i=>i.decode())
    assert.equal(await gallery.locator('.lab-open').evaluate(a=>a.href),base+'prototype/?from=prototype-'+s.id+'#'+s.id)
    const refs=await gallery.locator('a.rg-ref').evaluateAll(a=>a.map(x=>[x.textContent,x.hash]))
    assert.deepEqual(refs,s.keys.map(k=>[k,'#'+k.toLowerCase()]))
  }
  await p.selectOption('.lab-controls select','memory')
  await p.click('.lab-open')
  await screen(byId('memory'))
  await p.click('#back')
  await p.waitForSelector('#prototype-memory.selected')
  assert.equal(await p.inputValue('.lab-controls select'),'memory')
  await p.click('.lab-controls button[aria-label="Previous screen"]')
  assert.equal(await p.inputValue('.lab-controls select'),'prompt')
  await p.click('.lab-controls button[aria-label="Next screen"]')
  await p.click('.lab-gallery a[href="#ac-agt-006"]')
  await p.waitForSelector('.selected[data-ref="AC-AGT-006"]')
  await p.click('[data-ref="AC-AGT-006"] .lab-link')
  await screen(byId('memory'))
  assert.equal(await p.locator('#back').evaluate(a=>a.href),base+'#ac-agt-006')
  await p.click('#back')
  await p.waitForSelector('.selected[data-ref="AC-AGT-006"]')
  await p.click('[data-key="AC-AGT-006"]')
  await p.click('#record .lab-link')
  await screen(byId('memory'))
  assert.equal(await p.locator('#back').evaluate(a=>a.href),base+'#task/AC-AGT-006')
  await p.click('#back')
  await p.waitForSelector('#detail[open] .lab-link')
  await p.click('#source')
  await go('ux4-005','tr[data-ref="UX4-005"].selected')
  assert.equal(await p.locator('article tr .lab-link').count(),70)
  await p.click('tr[data-ref="UX4-005"] .lab-link')
  await screen(byId('memory'))
  await p.click('#back')
  await p.waitForSelector('tr[data-ref="UX4-005"].selected')
  await go('at-23','h4[data-ref="AT-23"].selected')
  assert.equal(await p.locator('article h4 .lab-link').count(),3)
  await go('doc/readme','article a[href*="prototype/"]')
  assert(await p.locator('article a[href*="./prototype/"]').count()>0)
  assert.equal(await p.locator('.lab-readme').count(),1)
  await p.fill('#query','VT-AGT-006')
  assert.equal(await p.locator('#nav a').first().getAttribute('href'),'#ac-agt-006')
  await p.click('#nav a[href="#prototype-memory"]')
  await p.waitForSelector('#prototype-memory.selected')
  if(mode!=='local'){
    await p.goto(base+'board/')
    await p.click('a[href="../#interface-prototype"]')
    await p.waitForSelector('#interface-prototype.selected')
  }
  for(const [name,section,ids] of [
    ['learn','audit',['prompt','memory','model']],
    ['learn','rights',['dossiers','contributions']],
    ['architecture','node',['node','mobile']],
    ['architecture','copies',['connection']]
  ]){
    const start=base+name+'/#'+section
    await p.goto(start)
    for(const id of ids){
      await p.click('a[href="../prototype/?from='+name+'-'+section+'#'+id+'"]')
      await screen(byId(id))
      assert.equal(await p.locator('#back').evaluate(a=>a.href),start)
      await p.click('#back')
      await p.waitForURL(start)
    }
  }
  const requests=[]
  p.on('request',r=>{
    if(r.frame()!==p.mainFrame()||r.frame().url().startsWith(base+'prototype/')&&!r.isNavigationRequest())requests.push(r.url())
  })
  for(const width of [1280,375]){
    await p.setViewportSize({width,height:844})
    await go('prototype-mobile','#prototype-mobile.selected')
    await p.locator('.lab-screenshot img').evaluate(i=>i.decode())
    if(width===375)await capture('phone-guide')
    await p.goto(base+'prototype/')
    await screen(byId('commons'))
    for(const s of screens){
      await p.click('#browse')
      await p.click('#list a[href="#'+s.id+'"]')
      f=await screen(s)
      if(width===375&&['commons','node','memory'].includes(s.id))await capture('phone-'+s.id)
      if(s.id==='node'){
        const initial=await f.evaluate(()=>window.AC_UI.getState().node.hosting)
        await f.locator('button[data-action="hosting"]').first().click()
        assert.equal(await f.evaluate(()=>window.AC_UI.getState().node.hosting),!initial)
        await p.reload()
        f=await screen(s)
        assert.equal(await f.evaluate(()=>window.AC_UI.getState().node.hosting),initial)
      }
    }
    for(const [v,id,n] of [['0.4.1','memory',18],['0.3','quests',10],['0.2','node',9],['0.5','training',22]]){
      await p.selectOption('#edition',v)
      await p.waitForURL(url=>url.searchParams.get('v')===v||v==='0.5'&&!url.searchParams.has('v'))
      await p.waitForSelector('iframe[src*="lab-'+v+'.html"]')
      assert.equal(await p.locator('#list a').count(),n)
      await p.click('#browse')
      await p.click('#list a[href="#'+id+'"]')
      await screen(byId(id),v)
    }
  }
  assert(requests.length>0&&requests.every(u=>u.startsWith(base+'prototype/')))
  await p.goto(base+'prototype/?v=99&from=https%3A%2F%2Fexample.invalid%2F#unknown')
  await screen(byId('commons'))
  assert.equal(await p.locator('#back').evaluate(a=>a.href),base+'#interface-prototype')
  assert.equal(await p.inputValue('#edition'),'0.5')
  assert.deepEqual(await p.evaluate(()=>Object.keys(localStorage)),[])
  if(mode==='local')assert.deepEqual(session.slice(0,2),[401,200])
  assert.deepEqual(errors,[])
  console.log('PASS '+mode+' prototype viewer, 4 editions, all 22 desktop and phone screens, original interactions, sandbox, volatile edits, screen guide, requirement, task and proposal links')
  if(!remote){
    const bare=await browser.newPage()
    const failures=[]
    bare.on('pageerror',e=>failures.push(e.message))
    await bare.route('**/prototype/screens.js',r=>r.fulfill({status:200,body:'',contentType:'text/javascript'}))
    await bare.goto(base+'#ac-agt-006')
    await bare.waitForSelector('h4[data-ref="AC-AGT-006"].selected')
    assert.equal(await bare.locator('article button.badge').count(),203)
    await bare.click('button[data-key="AC-AGT-006"]')
    await bare.waitForSelector('#detail[open] a#source')
    assert.deepEqual(failures,[])
    await bare.close()
  }
  await p.close()
 }
}finally{await browser?.close();if(!remote)for(const s of [local,built]){s.close();s.closeAllConnections()}}
