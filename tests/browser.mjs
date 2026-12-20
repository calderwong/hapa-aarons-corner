import {read} from '../scripts/model.mjs'
import {project} from '../scripts/data.mjs'
import {makeServer} from '../scripts/server.mjs'
import {createRequire} from 'node:module'
import assert from 'node:assert/strict'
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_ROOT||'playwright')
const server=makeServer()
await new Promise(r=>server.listen(0,'127.0.0.1',r))
const url='http://127.0.0.1:'+server.address().port
let browser
try{
 browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,timeout:15000,env:{HOME:process.env.HOME,PATH:'/usr/bin:/bin',TMPDIR:process.env.TMPDIR||'/tmp'}})
 const page=await browser.newPage({viewport:{width:1460,height:940}})
 page.setDefaultTimeout(8500)
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 page.on('console',m=>{if(m.type()==='error'&&!m.text().includes('401'))errors.push(m.text().slice(0,200))})
 await page.goto(url)
 await page.waitForSelector('.cover')
 console.log('overview',await page.locator('#mode').innerText(),await page.locator('#page article').innerText().then(s=>s.slice(0,65)))
 assert.equal(await page.locator('#count').innerText(),'400')
 if(process.env.AC_PREVIEW)await page.screenshot({path:'.runtime/overview.png'})
 await page.fill('#query','VT-CHR-004')
 await page.locator('#nav a.hit').first().click()
 await page.waitForSelector('#ac-chr-004',{state:'attached'})
 if(process.env.AC_PREVIEW)await page.screenshot({path:'.runtime/catalog.png'})
 assert.equal(await page.locator('article button.badge').count(),203)
 await page.locator('[data-key="AC-CHR-004"]').first().click()
 assert.match(await page.locator('#record').innerText(),/VT-CHR-004/)
 assert.match(await page.locator('#record a').nth(1).getAttribute('href'),/hapa-board\/README\.md#ac-/)
 await page.keyboard.press('Escape')
 await page.goto(url+'/#task/AC-CHR-004')
 await page.waitForSelector('#detail[open]')
 assert.match(await page.locator('#record').innerText(),/VT-CHR-004/)
 await page.click('#source')
 await page.waitForSelector('article [data-key="AC-CHR-004"]')
 // This page-only fixture never touches the owner ledger.
 await page.route('**/v1/board',async route=>{
   const json=project(JSON.parse(read('.hapa/snapshot.json')),'snapshot')
   const t=json.tasks.find(t=>t.key==='AC-CHR-004')
   json.requirements[t.column]--
   json.requirements.review++
   t.column='review'
   await route.fulfill({json})
 },{times:1})
 await page.click('#refresh')
 await page.waitForSelector('article [data-key="AC-CHR-004"].review')
 assert.match(await page.locator('article [data-key="AC-CHR-004"]').innerText(),/In review/)
 await page.click('#work')
 await page.selectOption('#type','decision')
 assert.equal(await page.locator('#rows .row').count(),26)
 await page.selectOption('#type','allAC')
 assert.equal(await page.locator('#rows .row').count(),203)
 await page.fill('#search','AC-STO-003')
 await page.locator('#rows .row').first().click()
 await page.click('#source')
 await page.waitForSelector('#ac-sto-003',{state:'attached'})
 for(const [hash,count] of [['appendix-b-proposal-concordance',70],['appendix-a-scenario-plan',38],['4-decisions-and-alternatives',26],['6-delivery-and-acceptance',19]]){
   await page.goto(url+'/#'+hash)
   await page.waitForSelector('article [id="'+hash+'"]')
   assert.equal(await page.locator('article button.badge').count(),count,hash)
 }
 await page.setViewportSize({width:390,height:840})
 await page.goto(url+'/#aarons-corner')
 await page.waitForSelector('.cover')
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 if(process.env.AC_PREVIEW)await page.screenshot({path:'.runtime/phone.png'})
 await page.click('#menu')
 await page.fill('#query','TRN-004')
 await page.locator('#nav a.hit').first().click()
 await page.locator('article [data-key="TRN-004"]').first().click()
 assert.match(await page.locator('#record').innerText(),/training/i)
 await page.keyboard.press('Escape')
 await page.click('#docs')
 await page.waitForSelector('article h1')
 await page.context().clearCookies()
 await page.click('#refresh')
 await page.waitForFunction(()=>!document.getElementById('refresh').disabled)
 assert(!['Stale','Offline'].includes(await page.locator('#mode').innerText()))
 assert.equal(await page.evaluate(()=>document.cookie),'')
 assert.deepEqual(errors,[])
 console.log('PASS desktop, mobile, search, direct links, filters, all catalog and appendix badges, session recovery')
}finally{await browser?.close();server.close();server.closeAllConnections()}
