import {createRequire} from 'node:module'
import fs from 'node:fs'
import http from 'node:http'
import assert from 'node:assert/strict'
import {learningAssets} from '../scripts/learning-assets.mjs'
import {illustrations} from '../scripts/reading.mjs'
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
  await p.goto(base)

  const capture=async name=>{
    if(!picture)return
    fs.mkdirSync('.runtime/reader-guides',{recursive:true})
    await p.screenshot({path:'.runtime/reader-guides/'+mode+'-'+name+'.png'})
  }
  const go=async (id,selector)=>{
    await p.goto(base+'#'+id)
    await p.waitForSelector(selector||'#'+id+'.selected')
  }
  const bounds=async (selector,top=true)=>{
    const m=await p.locator(selector).first().evaluate(el=>{
      const b=el.getBoundingClientRect()
      return [b.x,b.right,b.top,document.body.scrollWidth,innerWidth,b.bottom,innerHeight,document.documentElement.scrollHeight-scrollY-innerHeight]
    })
    assert(m[0]>=-1&&m[1]<=m[4]+1&&m[3]<=m[4]+1,selector+' width '+m)
    // A short final section can already be fully visible at the end of the page.
    if(top)assert(m[2]>=55&&(m[2]<145||(m[7]<=1&&m[5]<=m[6])),selector+' position '+m)
  }
  const guideRoundTrip=async (selector,from,target,returned)=>{
    const a=p.locator(selector).first()
    const href=await a.evaluate(el=>el.href)
    assert.equal(new URL(href).searchParams.get('from'),from)
    assert.equal(new URL(href).hash,'#'+target)
    await a.click()
    const back=p.locator('.seedReturn')
    await back.waitFor()
    assert.equal(await back.evaluate(a=>a.href),base+'#'+from)
    await back.click()
    await p.waitForSelector(returned)
    assert.equal(p.url(),base+'#'+from)
  }
  const suspect=[]
  p.on('request',r=>{if(/\/learn\/(record|inputs|results)\.json/.test(r.url()))suspect.push(r.url())})
  await p.waitForSelector('.rg-walk')
  assert.equal(await p.locator('.rg-objective a').count(),8)
  await capture('overview')
  const stages=['follow-a-reply','reply-availability','reply-moderation','reply-appeal']
  for(const [i,id] of stages.entries()){
    const button=p.locator('.rg-walk>.rg-options button').nth(i)
    await button.focus()
    await p.keyboard.press('Enter')
    assert.equal(await button.getAttribute('aria-pressed'),'true')
    assert.equal(await p.locator('.rg-walk').getAttribute('data-step'),String(i+1))
    assert.equal(p.url(),base+'#'+id)
    assert.equal(await p.locator('.rg-walk .rg-ref').count(),2)
  }
  await p.reload()
  await p.waitForSelector('.rg-walk[data-step="4"] .rg-appeal')
  await bounds('.rg-walk')
  await capture('appeal')
  await p.click('.rg-appeal a[href="#task/APPEAL"]')
  await p.waitForSelector('#detail[open] .rg-near')
  assert.equal(await p.locator('#record .rg-guide').count(),2)
  await p.keyboard.press('Escape')
  await go('reply-availability','.rg-walk[data-step="2"]')
  assert.deepEqual(suspect,[])
  await guideRoundTrip('.rg-walk .rg-guide','reply-availability','copies','.rg-walk[data-step="2"]')
  suspect.length=0
  await p.click('.rg-walk .rg-routes a:first-child')
  await p.waitForSelector('#visual-copies.selected')
  await p.click('#visual-copies .rg-resume')
  await p.waitForSelector('.rg-walk[data-step="2"]')
  await go('development-objectives')
  assert.equal(await p.locator('td .rg-objective a').count(),8)
  await capture('objectives')
  await go('4-decisions-and-alternatives','article ol li .rg-objective')
  assert.equal(await p.locator('article ol li .rg-objective a').count(),5)
  const expected=new Set(illustrations.flatMap(t=>t.keys))
  await go('illustrated-reading-paths')
  assert.equal(await p.locator('.rg-index-row').count(),20)
  const refs=await p.locator('.rg-index-row .rg-ref').evaluateAll(a=>a.map(x=>[x.textContent,x.getAttribute('href')]))
  assert.equal(refs.length,183)
  assert.deepEqual(new Set(refs.map(([id])=>id)),expected)
  for(const [key,href] of refs)assert.equal(href,key.includes('-')?'#'+key.toLowerCase():'#task/'+key)
  for(const directory of ['architecture','moderation-lab']){
    const src='https://github.com/'+bind.repository+'/blob/main/docs/'+directory+'/README.md'
    assert.equal(await p.locator('article a[href="'+src+'"]').count(),1)
  }
  await p.locator('.rg-index-row summary').first().click()
  await capture('directory')
  const covered=new Set()
  for(const [hash,k,n] of [['ac-sto-003','AC',104],['at-35','AT',19],['adr-21','ADR',11],['ep-18','EP',8]]){
    await go(hash,'[data-for="'+hash.toUpperCase()+'"][open] .rg-example')
    await bounds('[data-ref="'+hash.toUpperCase()+'"]')
    const items=await p.locator('article .rg-supplement').evaluateAll(nodes=>nodes.map(el=>{
      let cursor=el.previousElementSibling
      const result=[]
      while(cursor?.matches('p')){result.push(cursor.textContent);cursor=cursor.previousElementSibling}
      return [el.dataset.for,cursor?.dataset.ref,result.join(' ')]
    }))
    assert.equal(items.length,n)
    for(const [key,heading,prose] of items){
      assert(expected.has(key)&&key.startsWith(k+'-'),key)
      assert.equal(heading,key)
      if(k==='AC')assert(prose.includes(key.replace('AC-','VT-')),key+' missing acceptance check')
      covered.add(key)
    }
    if(k==='AC')assert.equal(await p.locator('article h4 button.badge').count(),203)
  }
  assert.equal(covered.size,142)
  for(const id of ['ben-humanagent-benchmark','mod-public-moderation','val-learning-and-value','sto-storage-transport-and-replication']){
    await go(id)
    assert(await p.locator('#'+id+'+.rg-objective a').count()>=2)
  }
  assert.deepEqual(suspect,[])
  await go('2-participant-journeys','article .rg-tools')
  await p.click('.rg-tools button')
  assert.equal(await p.locator('.rg-tease:visible').count(),11)
  await p.click('.rg-tease[href="#visual-rules"]')
  await p.waitForSelector('#visual-rules.selected .rg-figure')
  assert.equal(await p.locator('.rg-tease:visible').count(),10)
  await p.locator('.rg-tools button').press('Enter')
  assert.equal(await p.locator('.rg-tease:visible').count(),0)
  for(const q of ['AC-MOD-003','VT-MOD-003']){
    await p.fill('#query',q)
    assert.equal(await p.locator('#nav a').first().getAttribute('href'),'#ac-mod-003')
    assert(await p.locator('#nav .rg-match[href="#visual-audit"]').count())
  }
  await p.fill('#query','bribery')
  await p.click('#nav .rg-match[href="#visual-audit"]')
  await p.waitForSelector('#visual-audit.selected')
  assert.equal(await p.inputValue('#query'),'')
  await go('ac-mod-003','[data-for="AC-MOD-003"][open] .rg-lab')
  await guideRoundTrip('[data-for="AC-MOD-003"] .rg-guide','ac-mod-003','audit','[data-for="AC-MOD-003"][open]')
  await go('task/AC-STO-003','#detail[open] .rg-near')
  await capture('task')
  await guideRoundTrip('#record .rg-guide[href$="#forecast"]','task/AC-STO-003','forecast','#detail[open] .rg-near')
  await p.click('#source')
  await p.waitForSelector('[data-for="AC-STO-003"][open]')
  assert.equal(p.url(),base+'#ac-sto-003')
  await go('doc/readme','article a[href="#reply-appeal"]')
  assert(await p.locator('article a[href="#illustrated-reading-paths"]').count()>=2)
  await p.goto(base+'learn/?from='+encodeURIComponent('https://example.invalid/')+'#audit')
  assert.equal(await p.locator('.seedReturn').count(),0)
  const results={
    audit:[/Local fold eligible/,/private override/,/approved revision/,/missing retrieval/,/no valid mandate/],
    case:[/cannot establish a match/,/identifiers match/,/identifiers match/,/distinct publications/],
    search:[/Cadieux/,/Cherubim/,/Cadieux/],
    value:[/60 units available/,/0 units available/,/40 units short/],
    copies:[/Either A or B/,/only reachable source/,/Read R from C/,/No reachable copy/],
    capacity:[/28 GB of distinct/,/14 GB of distinct/,/9\.33 GB of distinct/,/another host/],
    forecast:[/139 served · 69 units/,/205 served · 66 units/,/36 served · 48 units/,/99 reads/]
  }
  results.rules=results.audit
  let exercised=0
  for(const t of illustrations){
    const id='visual-'+t.id,sel='#'+id
    await go(id)
    await bounds(sel)
    const card=p.locator(sel)
    assert.equal(await card.locator('.rg-question').textContent(),t.title)
    const route=new URL(await card.locator('.rg-guide').evaluate(a=>a.href))
    assert.equal(route.searchParams.get('from'),id)
    assert.equal(route.hash,'#'+t.id)
    assert.equal(route.pathname,new URL(base+t.guide+'/').pathname)
    if(t.picture){
      await card.locator('.rg-zoom img').evaluate(el=>el.decode())
      assert.equal(await card.locator('.rg-zoom img').getAttribute('alt'),t.picture.alt)
      await card.locator('.rg-notes summary').click()
      assert((await card.locator('.rg-notes li').first().textContent()).length>20)
      await card.locator('.rg-notes summary').click()
    }
    assert.equal(await card.locator('.rg-launch').count(),results[t.id]?1:0)
    if(results[t.id]){
      await card.locator('.rg-launch').click()
      await card.locator('.rg-result strong').waitFor()
      if(t.id==='case'){
        const records=await card.locator('.rg-experiment a').evaluateAll(links=>links.map(a=>[a.hostname,a.rel,a.target]))
        assert.equal(records.length,3)
        assert(records.every(([host,rel,target])=>host==='www.reddit.com'&&rel==='noreferrer'&&target==='_blank'))
      }
      const controls=card.locator('.rg-options button')
      assert.equal(await controls.count(),results[t.id].length)
      for(const [i,expectedText] of results[t.id].entries()){
        await controls.nth(i).click()
        await p.waitForFunction(([sel,re])=>new RegExp(re).test(document.querySelector(sel+' .rg-result')?.textContent),[sel,expectedText.source])
        assert.equal(await controls.nth(i).getAttribute('aria-pressed'),'true')
        exercised++
      }
      if(['forecast','copies','audit'].includes(t.id))await capture(t.id)
    }
  }
  assert.equal(exercised,32)
  await go('ac-mod-003','[data-for="AC-MOD-003"][open] .rg-launch')
  const example=p.locator('[data-for="AC-MOD-003"]')
  await example.locator('.rg-launch').click()
  await example.locator('.rg-result strong').waitFor()
  await example.locator('.rg-options button').nth(2).click()
  await p.click('#refresh')
  await p.waitForSelector('#refresh:enabled')
  assert.match(await example.locator('.rg-result').textContent(),/approved revision/)
  await capture('in-context')
  for(const width of [320,375,390,760,768,1120,1121,1280]){
    await p.setViewportSize({width,height:884})
    if([390,760,1121].includes(width)){
      await go('development-objectives')
      const overflow=await p.locator('.rg-objective-table').evaluate(el=>el.scrollWidth-el.parentElement.clientWidth)
      assert(overflow<=1,'Objective table overflow at '+width+'px')
      if(width===390)await capture('objectives-phone')
      for(const t of illustrations.filter(t=>t.picture?.stages)){
        await go('visual-'+t.id)
        const current=p.locator('#visual-'+t.id+' .rg-figure')
        if((await current.boundingBox()).width<=555){
          await current.locator('.rg-stages').waitFor()
          assert.equal(await current.locator('.rg-stages li').count(),6)
          if(width===390&&t.id==='rules')await capture('rules-phone')
        }
      }
    }
    for(const [target,selector] of [['reply-appeal','.rg-walk[data-step="4"]'],['visual-compare','#visual-compare.selected'],['ac-sto-003','[data-for="AC-STO-003"][open]'],['visual-audit','#visual-audit.selected'],['visual-forecast','#visual-forecast.selected']]){
      await go(target,selector)
      if(target==='ac-sto-003')await bounds('[data-ref="AC-STO-003"]')
      else await bounds(selector)
      const launch=p.locator(selector+' .rg-launch')
      if(await launch.count()){
        await launch.click()
        await p.waitForSelector(selector+' .rg-result strong')
        await bounds(selector+' .rg-result',false)
      }
      if(width===390&&target==='visual-compare'){
        const images=p.locator(selector+' .rg-phone img')
        assert.equal(await images.count(),2)
        await images.evaluateAll(list=>Promise.all(list.map(el=>el.decode())))
      }
      if(width===390)await capture(target+'-phone')
    }
  }
  if(mode==='built'){
    // An unverified teaching file must never block access to the specification.
    await p.route('**/learn/record.json',route=>route.fulfill({status:200,body:'{}',contentType:'application/json'}))
    await go('ac-mod-001','[data-for="AC-MOD-001"][open] .rg-launch')
    await p.click('[data-for="AC-MOD-001"] .rg-launch')
    await p.waitForSelector('[data-for="AC-MOD-001"] .rg-lab .rg-note')
    assert.match(await p.locator('[data-for="AC-MOD-001"] .rg-note').textContent(),/unverified/)
    assert.equal(await p.locator('article h4 button.badge').count(),203)
  }
  if(mode==='local')assert.deepEqual(session.slice(0,2),[401,200])
  assert.deepEqual(errors,[])
  console.log('PASS '+mode+' reader, 4 walkthrough steps, 20 questions, 183 links, 142 inline supplements, 4 decision records, 32 exercise states, return paths and responsive layouts')
  await p.close()
 }
}finally{await browser?.close();if(!remote)for(const s of [local,built]){s.close();s.closeAllConnections()}}
