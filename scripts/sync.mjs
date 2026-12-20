import fs from 'node:fs'
import path from 'node:path'
import {randomUUID} from 'node:crypto'
import assert from 'node:assert/strict'
import {bind as b,seed,ordered,byKey,read,target,digest} from './model.mjs'
const K=process.env.HAPA_OVERWATCH_KANBAN_ROOT
assert(K && path.isAbsolute(K),'Set HAPA_OVERWATCH_KANBAN_ROOT to the registered Overwatch checkout')
const engine=await import(path.join(K,'src/overwatch-core.mjs'))
assert.equal(engine.ROOT_DIR,K)
const p=b.project, config=await engine.readProjectConfig(p)
assert.equal(config.repository,b.repository)
assert.equal(config.protocol.questKeeper.nodeId,b.node)
assert.equal(config.workflowVersion,b.workflow)
assert(fs.existsSync(engine.projectEventsPath(p)),'Missing owner ledger. Restore before reconciling.')
const events=await engine.readEvents(p)
assert(events[0].task_id===seed && !events.some(e=>e.id.startsWith('parse_error_')))
const file='.hapa/tasks.json',apply=process.argv.includes('--apply')
const ids=fs.existsSync(file)?JSON.parse(read(file)):null
if(!ids)assert.equal(events.length,1,'Restore the issued task mapping')
const mapping=ids||Object.fromEntries(ordered.map(r=>[r.key,r.key==='SEED'?seed:'ac-'+randomUUID()]))
assert.equal(new Set(Object.values(mapping)).size,ordered.length)
assert.equal(mapping.SEED,seed)
const prior=new Map(events.filter(e=>e.type==='task_created').map(e=>[e.task_id,e]))
const todo=[]
for(const r of ordered){
  const id=mapping[r.key]
  assert(id)
  if(prior.has(id)){
    if(id!==seed)assert.equal(prior.get(id).payload.sourceDigest,digest(JSON.stringify(r)),'Review source drift for '+r.key)
    continue
  }
  assert(![...prior.values()].some(e=>e.payload.sourceKey===r.key),'ID conflict '+r.key)
  const dependsOn=r.depends.map(k=>mapping[k])
  const nextAction={delivery:'Verify the published requirements, task mappings and reader before recording technical delivery.',decision:'Collect options and evidence for owner review. Leave the outcome open until recorded.',test:'Run the stated scenario and attach environment, observation and limitations.',proposal:'Compare the proposed behavior with the referenced obligations before adoption.',standard:'Map implementation evidence and gaps to the pinned conformance cases.',epic:'Review scoped work and evidence for the delivery gate.',research:'Define the comparison and report both positive and negative results.'}[r.type]||'Implement the scoped behavior and record the named acceptance check.'
  const payload={title:r.key+' · '+r.title,description:r.description,sourceKey:r.key,sourceDigest:digest(JSON.stringify(r)),taskType:r.type,workTracks:[r.type],column:'backlog',owner:'Unassigned',priority:r.gate==='G0'?'P0':r.gate==='G1'?'P1':'P2',lane:r.type,node:b.node,milestone:r.gate,epic:r.role||r.type,tags:['type:'+r.type,r.key,r.gate,r.origin,r.objective&&'objective:'+r.objective].filter(Boolean),nextAction,acceptance:[r.acceptance],evidenceRequirements:[r.vt||'Scoped evidence, exact revision and limitations'],dependsOn,dependencyGates:r.depends.map(k=>({taskId:mapping[k],requires:'verified',reason:'Check '+k+' · '+byKey.get(k).title})),verification:{status:'pending',evidence:[],note:''},...(r.decision?{decision:r.decision}:{})}
  todo.push({type:'task_created',task_id:id,actor:'Codex',payload,protocol:{source:b.document,truthStatus:'planned'},links:[{label:r.key,href:'https://github.com/'+b.repository+'/blob/main/'+target(r)}]})
}
if(apply){
  if(!ids)fs.writeFileSync(file,JSON.stringify(mapping,null,2)+'\n',{flag:'wx',mode:0o600})
  for(const [i,event] of todo.entries()){
    await engine.appendEvent(p,event)
    if((i+1)%80===0)console.log(JSON.stringify({appended:i+1,total:todo.length}))
  }
}
const state=await engine.getProjectState(p)
if(apply||!todo.length){
  assert(Object.values(mapping).every(id=>state.tasks.filter(t=>t.id===id).length===1))
  assert(!state.roadmap.dependencyHealth.unknown.length && !state.roadmap.dependencyHealth.cycles.length)
}
console.log(JSON.stringify({apply,project:p,changes:todo.length,observed:state.tasks.length,types:state.workflow?.tracks?.map(t=>[t.id,t.total])}))
