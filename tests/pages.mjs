import {createRequire} from 'node:module'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import http from 'node:http'
import {bind} from '../scripts/model.mjs'
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_ROOT||'playwright')
const prefix=new URL(bind.pages).pathname
const remote=process.argv.includes('--public')
const server=http.createServer((req,res)=>{
 const p=req.url.split('?')[0]
 const file='.runtime/pages/'+p.slice(prefix.length)+(p.endsWith('/')?'index.html':'')
 if(!p.startsWith(prefix)||p.includes('..')||!fs.existsSync(file)){res.writeHead(404);res.end();return}
 const type={css:'text/css',js:'text/javascript',html:'text/html',json:'application/json'}[file.split('.').at(-1)]
 res.writeHead(200,{'Content-Type':type+'; charset=utf-8'})
 res.end(fs.readFileSync(file))
})
if(!remote)await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
const base=remote?bind.pages:'http://127.0.0.1:'+server.address().port+prefix
let browser
try{
 browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,timeout:15000,env:{HOME:process.env.HOME,PATH:'/usr/bin:/bin',TMPDIR:process.env.TMPDIR||'/tmp'}})
 const page=await browser.newPage({viewport:{width:1440,height:920}})
 page.setDefaultTimeout(12000)
 const errors=[]
 page.on('pageerror',e=>{console.error(e.message);errors.push(e.message)})
 page.on('request',r=>{if(!r.url().startsWith(base))errors.push(r.url())})
 page.on('response',r=>{if(r.status()>=400)errors.push([r.status(),r.url()])})
 await page.goto(base)
 await page.waitForSelector('.cover')
 assert.equal(await page.innerText('#mode'),'Snapshot')
 assert.equal(await page.locator('.repo').getAttribute('href'),'https://github.com/'+bind.repository)
 const expectScope=async (scope,status,n)=>{
  const selector='#stats [data-scope="'+scope+'"]'+(status===null?':not([data-status])':'[data-status="'+status+'"]')
  await page.click(selector)
  await page.waitForFunction(n=>document.querySelectorAll('#rows .row').length===n,n)
  assert.equal(await page.inputValue('#type'),scope)
  assert.equal(await page.inputValue('#status'),status||'')
 }
 assert(await page.locator('#stats').evaluate(el=>el.scrollWidth<=el.clientWidth))
 if(process.env.AC_PREVIEW)await page.locator('#stats').screenshot({path:'.runtime/counts.png'})
 await expectScope('allAC','backlog',185)
 await expectScope('','backlog',368)
 await expectScope('','done',1)
 assert.equal(await page.locator('#rows .row').getAttribute('data-key'),'SEED')
 await expectScope('other',null,184)
 assert.equal(await page.locator('#rows [data-key^="AC-"]').count(),0)
 await page.fill('#search','SEED')
 await expectScope('',null,369)
 assert.equal(await page.inputValue('#search'),'')
 await page.goto(base)
 await page.waitForSelector('.cover')
 await page.goto(base+'#ac-chr-004')
 await page.waitForSelector('article [data-key="AC-CHR-004"]')
 assert.equal(await page.locator('article button.badge').count(),185)
 await page.click('article [data-key="AC-CHR-004"]')
 const boardLink=await page.getByText('Board card',{exact:false}).first().evaluate(a=>a.href)
 assert.equal(boardLink,base+'board/#AC-CHR-004')
 await page.goto(boardLink)
 await page.waitForSelector('a.task.selected')
 assert.equal(await page.locator('.task').count(),369)
 assert.equal(await page.locator('.github').getAttribute('href'),'https://github.com/'+bind.repository)
 assert.equal(await page.locator('.lane').count(),6)
 if(process.env.AC_PREVIEW)await page.screenshot({path:'.runtime/board.png'})
 await page.click('a.task.selected')
 await page.waitForSelector('#detail[open]')
 assert.match(await page.innerText('#record'),/VT-CHR-004/)
 await page.click('#source')
 await page.waitForSelector('article [data-key="AC-CHR-004"]')
 await page.click('#kanban')
 await page.waitForSelector('.task')
 await page.selectOption('#type','decision')
 assert.equal(await page.locator('.task').count(),23)
 await page.click('#clear')
 await page.setViewportSize({width:375,height:812})
 await page.fill('#query','AC-CHR-004')
 assert(await page.locator('#AC-CHR-004').count())
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'mobile board overflow')
 await page.getByText('Reader',{exact:true}).click()
 await page.waitForSelector('.cover')
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'mobile reader overflow')
 await expectScope('allAC','backlog',185)
 await expectScope('',null,369)
 assert.equal(await page.locator('a[href*="127.0.0.1"]').count(),0)
 assert.deepEqual(errors,[])
 console.log('PASS',base,'reader, board, GitHub links, anchors, filters, task details, mobile and request isolation')
}finally{await browser?.close();server.close();server.closeAllConnections()}
