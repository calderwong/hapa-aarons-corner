import {objectives,ordered,bind,read,md} from './model.mjs'
import {illustrations} from './reading.mjs'
const ids=JSON.parse(read('.hapa/tasks.json'))
const snapshot=JSON.parse(read('.hapa/snapshot.json'))
const columns=new Set(['backlog','ready','in_progress','review','blocked','done'])
export const capabilities={node:bind.node,contract_version:'aarons-corner.seed/1',stage:'Project Seed',owner:bind.owner,features:['reader','objectives','benchmark-template','board','task','io','docs','standards'],routes:['/health','/capabilities','/v1/docs','/v1/board','/v1/io','/v1/task/{key}']}
export const health={ok:true,service:bind.node,stage:capabilities.stage,version:'0.1.0'}
export function documents(){
  return {requirements:md,illustrations,benchmark:read('docs/BENCHMARK.md'),readme:read('README.md'),adoption:read('docs/HAPA_NODE.md'),operations:read('docs/OPERATIONS.md'),provenance:read('docs/UPSTREAM_PROVENANCE.md'),agents:read('AGENTS.md'),binding:bind}
}
export function project(cut,mode='live',error=null){
  if(cut?.project?.id!==bind.project||!Array.isArray(cut.tasks))throw Error('Wrong project or missing task list')
  const map=new Map(cut.tasks.map(t=>[t.id,t]))
  if(map.size!==cut.tasks.length)throw Error('Duplicate task IDs')
  const tasks=ordered.map(r=>{
    const t=map.get(ids[r.key])
    const column=columns.has(t?.column)?t.column:'unknown'
    return {id:ids[r.key],key:r.key,objective:r.objective,gate:r.gate,type:r.type,origin:r.origin,role:r.role,related:r.related,vt:r.vt,anchor:r.anchor||r.key.toLowerCase(),
      title:t?.title?.replace(r.key+' · ','')||r.title,column,description:t?.description||r.description,acceptance:t?.acceptance||[r.acceptance],
      owner:t?.owner,priority:t?.priority,next:t?.nextAction,decision:t?.decision||null,verification:t?.verification?.status||'unrecorded',
      evidence:t?.verification?.evidence?.length??t?.verification?.evidenceCount??0,depends:t?.dependsOn||[],updated:t?.updatedAt||null,
      waiting:(t?.workflow?.blockedBy||t?.blockedBy||[]).map(g=>g.taskId),holds:t?.workflow?.explicitBlocks?.length??t?.explicitHoldCount??0}
  })
  const ac=tasks.filter(t=>t.key.startsWith('AC-'))
  const count=list=>Object.fromEntries([...columns,'unknown'].map(c=>[c,list.filter(t=>t.column===c).length]))
  const missing=tasks.filter(t=>t.column==='unknown').length
  return {tasks,objectives,missing,mode,error,checked:new Date().toISOString(),updated:tasks.map(t=>t.updated).filter(Boolean).sort().at(-1),project:bind.project,
    edition:bind.digest,total:tasks.length,additional:map.size-tasks.length+tasks.filter(t=>!map.has(t.id)).length,counts:count(tasks),requirements:count(ac),
    verified:ac.filter(t=>t.column==='done'&&t.verification==='passed'&&t.evidence>0).length,
    publication:mode==='live'?cut.repositorySync?.status||'unknown':'snapshot'}
}
export const io=[]
export function observe(route,bytes,ms,state){
  io.unshift({time:new Date().toISOString(),route,bytes,ms:Math.round(ms),state})
  if(io.length>40)io.length=40
}
export async function board(fetcher=fetch){
  if(process.env.AC_SNAPSHOT_ONLY==='1'&&fetcher===fetch)return project(snapshot,'snapshot','Isolated run · using the saved board only.')
  const start=performance.now()
  try{
    const response=await fetcher('http://127.0.0.1:5181/v1/projects/'+bind.project+'/state',{redirect:'error',signal:AbortSignal.timeout(4000)})
    if(!response.ok)throw Error('Owner unavailable')
    const body=await response.text(), raw=JSON.parse(body)
    if(!raw.ok)throw Error('No owner reading')
    const view=project(raw.state)
    observe('Overwatch → reader',Buffer.byteLength(body),performance.now()-start,view.missing?'partial':'received')
    return view
  }catch{
    observe('Overwatch → reader',0,performance.now()-start,'unavailable')
    return project(snapshot,'snapshot','Live board unavailable. Showing the committed edition.')
  }
}
