import assert from 'node:assert/strict'
import {randomBytes,randomUUID} from 'node:crypto'
import fs from 'node:fs'
import {ordered,read,bind,digest,standardDir} from '../scripts/model.mjs'
import {board,project} from '../scripts/data.mjs'
import {makeServer} from '../scripts/server.mjs'
const steps_results=[],started=Date.now()
async function check(name,fn){const t=Date.now();await fn();steps_results.push({name,ok:true,ms:Date.now()-t})}
const snapshot=JSON.parse(read('.hapa/snapshot.json')), view=project(snapshot,'snapshot')
await check('Complete and unique work mapping',()=>{
  assert.equal(view.missing,0)
  assert.equal(view.total,400)
  assert.equal(new Set(view.tasks.map(t=>t.id)).size,400)
  for(const t of view.tasks){
    const item=snapshot.tasks.find(x=>x.id===t.id)
    assert(item.workTracks.includes(t.type),t.key)
    assert(item.acceptance.length&&item.description&&item.nextAction)
    if(t.vt)assert(item.acceptance[0].startsWith(t.vt))
    assert(item.dependsOn.every(id=>snapshot.tasks.some(x=>x.id===id)))
    assert(!item.decision?.outcome)
  }
})
await check('Objective scope, milestone gates and traceability',()=>{
 const md=read(bind.document)
 assert.equal(view.objectives.length,3)
 assert.equal(view.tasks.filter(t=>t.vt).length,203)
 for(const o of view.objectives){
   const tasks=view.tasks.filter(t=>t.objective===o.code)
   assert.equal(tasks.length,10)
   assert.equal(tasks.filter(t=>t.vt).length,6)
   const ep=tasks.find(t=>t.key===o.epic)
   assert.equal(ep.depends.length,9)
   for(const t of tasks){
     assert.equal(md.split('<a id="'+t.anchor+'">').length,2)
     if(t.vt)assert.equal(md.split('**'+t.vt+'**').length,2)
     assert(t.depends.every(id=>view.tasks.find(src=>src.id===id).gate<=t.gate))
   }
   assert(tasks.find(t=>t.key===o.decision)?.decision)
   assert(o.scenarios.every(id=>tasks.find(t=>t.key===id)?.type==='test'))
   assert(o.foundation.every(k=>view.tasks.find(t=>k===t.key)?.vt))
 }
})
await check('Pinned standard and source',()=>{
 const release=read(standardDir+'/release.json'),pin=JSON.parse(read('hapa-standard.json'))
 assert.equal(pin.node.definition_id,bind.node)
 assert.equal(digest(release),pin.standard.release_sha256)
 for(const f of JSON.parse(release).files)assert.equal(digest(fs.readFileSync(standardDir+'/'+f.path)),f.sha256)
 assert.equal(digest(read(bind.document)),bind.digest)
})
await check('Safe outage and partial readings',async()=>{
 const off=await board(async()=>{throw Error('fixture')})
 assert.equal(off.mode,'snapshot')
 assert.equal(off.missing,0)
 const cut=structuredClone(snapshot)
 const t=cut.tasks.find(x=>x.title.startsWith('AC-CST-001'))
 t.column='done'
 assert.equal(project(cut).verified,0)
 t.verification={status:'passed',evidence:['case']}
 assert.equal(project(cut).verified,1)
 cut.tasks=cut.tasks.filter(x=>x!==t)
 assert.equal(project(cut).requirements.unknown,1)
 assert.throws(()=>project({...cut,project:{id:'other'}}))
 cut.tasks.push(cut.tasks[0])
 assert.throws(()=>project(cut))
})
const token=randomBytes(32).toString('hex'),server=makeServer(token)
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
const origin='http://127.0.0.1:'+server.address().port
const headers={authorization:'Bearer '+token}
try{
 await check('Local session boundaries',async()=>{
   assert.equal((await fetch(origin+'/health')).status,200)
   assert.equal((await fetch(origin+'/v1/board')).status,401)
   assert.equal((await fetch(origin+'/session',{method:'POST'})).status,403)
   assert.equal((await fetch(origin+'/session',{method:'POST',headers:{origin:'https://example.invalid','x-seed-intent':'read','sec-fetch-site':'same-origin'}})).status,403)
   assert.equal((await fetch(origin+'/v1/docs',{headers})).status,200)
   assert.equal((await fetch(origin+'/v1/board',{method:'POST',headers})).status,405)
   assert.equal((await fetch(origin+'/.hapa/tasks.json',{headers})).status,404)
 })
 await check('One reading across board, task and document',async()=>{
   const state=await (await fetch(origin+'/v1/board',{headers})).json()
   assert.equal(state.missing,0)
   const one=await (await fetch(origin+'/v1/task/AC-CHR-004',{headers})).json()
   assert.equal(one.task.id,state.tasks.find(t=>t.key==='AC-CHR-004').id)
   const doc=await (await fetch(origin+'/v1/docs',{headers})).json()
   assert.equal(digest(doc.requirements),state.edition)
 })
 console.log(JSON.stringify({ok:true,run_id:randomUUID(),steps_results,duration:Date.now()-started,tasks:ordered.length,provenance:bind.digest,errors:[]}))
}finally{server.close();server.closeAllConnections()}
