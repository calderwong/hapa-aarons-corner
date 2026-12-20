import fs from 'node:fs'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
export const read = p => fs.readFileSync(new URL('../'+p, import.meta.url),'utf8')
export const bind = JSON.parse(read('.hapa/board.json'))
export const md = read(bind.document)
export const digest = s=>createHash('sha256').update(s).digest('hex')
assert.equal(digest(md),bind.digest,'Review document changes and update the edition before synchronization')
const refs=s=>[...new Set(s.match(/\b(?:AC-[A-Z]+-\d{3}|EP-\d\d)\b/g)||[])]
const records=[]
const add=(key,title,type,gate,description,acceptance,extra={})=>{
  assert(key && title && type && gate && description && acceptance, key)
  records.push({key,title,type,gate,description,acceptance,depends:[],related:[],...extra})
}
export const seed='ac-c92ac189-3cb3-4693-9db4-ade31047e869'
add('SEED','Project Seed · ship the linked requirements reader','delivery','G0','Build the reader and board connections.','Check local reader, mapping and GitHub publication.')
for(const [key,title,question,options] of [
  ['SIGNALS','Vote and replication semantics','Which explicit action increases replication priority without authorizing a spend?',['Separate preservation request','Combined signal with disclosed weighting']],
  ['SERVICE','Service and governance','What influence may verified service earn without converting hardware or wealth into control?',['Resource priorities only','Capped service vote with independent eligibility']],
  ['RIGHTS','Publication and training','Can someone decline training terms and still publish?',['Separate non-training route','Propose amendment requiring reciprocity']],
  ['APPEAL','Independent review','Who may review charter appeals, handle conflicts and hear escalations?',['Rotating local panel','Independent cross-Corner review']]
]) add(key,title,'decision','G0',question,'Record alternatives, affected parties, explicit owner disposition, evidence, appeal route and effective scope.',{decision:{question,options:[...options,'Revise alternatives'],outcome:null},anchor:'4-decisions-and-alternatives'})
export const objectives=JSON.parse(read('.hapa/objectives.json'))
add('OBJECTIVES','Publish the development objectives and traceability views','delivery','G0','Integrate the three owner objectives into the master catalog, reader and linked boards. Preserve all issued IDs.','Verify catalog links, fork packet, objective filters, published snapshot and regression checks. No product acceptance is implied.',{anchor:'development-objectives'})
let stage
for (const m of md.matchAll(/^### (G\d) .*$|^#### ((?:AC-[A-Z]+-\d{3}|ADR-\d+|AT-\d+|EP-\d+)) · (.+)$/gm)){
  if(m[1]){stage=m[1];continue}
  const [, ,key,title]=m
  const lines=md.slice(m.index+m[0].length).split(/\n(?:<a id=|##|\*\*Exit scenarios)/)[0].trim().split('\n').map(x=>x.trim()).filter(Boolean)
  const field=name=>lines.find(s=>s.startsWith('**'+name+'** — '))?.split('** — ')[1]
  if(key.startsWith('AC-')){
    const [gate,priority,origin,role]=lines[0].slice(1,-1).split(' · ')
    const vt=key.replace('AC-','VT-')
    const depends=refs(lines[3]?.split('Requires ')[1]?.split(' · ')[0]||'')
    const choice={'AC-STO-003':'SIGNALS','AC-GOV-004':'SERVICE','AC-CHR-004':'APPEAL','AC-SUP-004':'RIGHTS'}[key]
    if(choice)depends.push(choice)
    assert(field(vt),key)
    add(key,title,priority==='RESEARCH'?'research':'requirement',gate,lines[1],vt+' · '+field(vt),{origin,role,vt,depends})
  }else if(key.startsWith('ADR-')){
    const question=field('Open')
    add(key,title,'decision',lines[0].slice(2,4),lines[1]+' '+question,field('Decision evidence'),{related:refs(lines.at(-1)),decision:{question,options:['Adopt proposal','Revise proposal','Reject proposal'],outcome:null}})
  }else if(key.startsWith('EP-')){
    const related=refs(lines[2])
    add(key,title,'epic',stage,lines[1],key==='EP-02'?'Record compatibility and gaps for each referenced contract without changing source data.':'Show pass evidence for every scoped requirement, plus unresolved risks and release status.',{related,depends:[...refs(lines[0]),...(key==='EP-02'?[]:related)]})
  }else{
    const related=refs(lines.at(-1))
    add(key,title,'test',stage,field('Setup')+' '+field('Exercise'),field('Pass'),{related,depends:related.filter(k=>records.find(r=>r.key===k)?.gate<=stage)})
  }
}
for(const line of md.split('\n').filter(l=>/^\| <a id=/.test(l))){
  const [,tag,status,links,description]=line.split('|').map(v=>v.trim())
  const key=tag.split('</a>')[1],related=refs(links)
  const gate=related.map(k=>records.find(x=>x.key===k).gate).sort().at(-1)
  const choice={'UX2-003':'SIGNALS','TRN-004':'RIGHTS','TRN-010':'RIGHTS'}[key]
  add(key,description.split('. ')[0].slice(0,100),'proposal',gate,description,'Record a scoped disposition and evidence against '+related.join(', ')+'. Preserve the baseline and document the checked behavior or reason for deferral.',{origin:status,related,depends:choice?[choice]:[]})
}
export const standardDir='docs/standards/base-hapa-node/0.1.0-draft.1'
const catalog=JSON.parse(read(standardDir+'/conformance-catalog.json'))
for(const r of catalog.requirements){
  add(r.id,r.pillar+' · '+r.requirement.split('.')[0].slice(0,85),'standard','Hapa',r.requirement,r.acceptance_cases.map(c=>c.case_id+' · '+c.expected).join(' '),{role:r.pillar})
}
export const byKey=new Map(records.map(r=>[r.key,r]))
export const objectiveFor=key=>objectives.find(o=>key.startsWith('AC-'+o.code+'-')||[o.epic,o.decision,...o.scenarios].includes(key))
for(const o of objectives){
  assert(o.foundation.every(k=>byKey.has(k)))
  for(const k of [o.epic,o.decision,...o.scenarios])assert(byKey.has(k))
  const epic=byKey.get(o.epic)
  epic.depends.push(o.decision,...o.scenarios)
  const scoped=records.filter(r=>objectiveFor(r.key)===o)
  assert.equal(scoped.length,10)
  for(const r of scoped){
    r.objective=o.code
    if(r.type==='requirement'){
      r.related=[o.epic,o.decision]
      if(['AC-BEN-002','AC-MOD-002','AC-VAL-004'].includes(r.key))r.depends.push(o.decision)
    }
    if(r.type==='decision')r.decision.options=['Adopt proposal within reviewed scope','Revise proposal','Reject proposal']
  }
}
assert.equal(byKey.size,400)
for(const [prefix,n] of Object.entries({'AC-':203,'UX2-':16,'UX3-':16,'UX4-':18,'TRN-':20,'ADR-':22,'AT-':38,'EP-':19,'HN-':42}))assert.equal(records.filter(r=>r.key.startsWith(prefix)).length,n)
export const ordered=[]
const active=new Set(), seen=new Set()
function visit(r){
  if(seen.has(r.key))return
  assert(!active.has(r.key),'cycle '+r.key)
  active.add(r.key)
  for(const k of r.depends)visit(byKey.get(k))
  active.delete(r.key)
  seen.add(r.key)
  ordered.push(r)
}
records.forEach(visit)
export function target(r){
  if(r.type==='standard')return standardDir+'/conformance-catalog.json'
  return r.key==='SEED'?'README.md':bind.document+'#'+(r.anchor||r.key.toLowerCase())
}
