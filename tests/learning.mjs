import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import fs from 'node:fs'
import {learningFile,learningAssets} from '../scripts/learning-assets.mjs'
import {budget,compareDOI,evaluate} from '../web/learn/checker.js'
import {ordered} from '../scripts/model.mjs'

const hash=data=>createHash('sha256').update(data).digest('hex')
const get=file=>learningFile('learn/'+file)
const guide=get('index.html').toString()
const record=JSON.parse(get('record.json'))
const results=JSON.parse(get('results.json'))
const inputs=JSON.parse(get('inputs.json'))
assert.equal(hash(get('inputs.json')),results.inputsSHA256)
assert.equal(hash(fs.readFileSync('docs/moderation-lab/replay.py')),results.scriptSHA256)
assert.equal(results.sha256['model.safetensors'],'53aa51172d142c89d9012cce15ae4d6cc0ca6895895114379cacb4fab128d9db')
assert.equal(results.revision,'1110a243fdf4706b3f48f1d95db1a4f5529b4d41')
assert.equal(inputs.source,record.observable.linkedDiscussion.url)
assert.equal(record.unresolved.firstOver100,null)
assert.equal(record.rule.revisionAtEvent,null)
assert.equal(record.observable.linkedDiscussion.independentlyVerifiedPaperDOI,null)
assert.deepEqual(record.identifierChecks.map(item=>compareDOI(record.observable.notice.paperDOI,item.publicationDOI)),['unknown','equal','equal','distinct'])
assert.equal(compareDOI(null,null),'unknown')
assert.equal(compareDOI('',''),'unknown')
const {july,omitFirst,later,exactTitle}=results.rankings
assert.deepEqual(july.slice(0,2),[{id:'2406.15136',cosine:0.528552},{id:'2607.14326',cosine:0.440203}])
assert.deepEqual(july.slice(1),omitFirst)
assert.deepEqual(later.filter(x=>x.id!=='2608.19120'),july)
assert.equal(later[2].id,'2607.14326')
assert.deepEqual(exactTitle[0],{id:'2607.14326',cosine:1})
for(const set of Object.values(results.rankings)){
  assert.equal(new Set(set.map(p=>p.id)).size,set.length)
  for(const [i,{id,cosine}] of set.entries()){
    assert(inputs.papers.some(p=>p.arxiv===id))
    assert(cosine>=0&&cosine<=1&&(!i||set[i-1].cosine>=cosine))
  }
}
const fields=[...guide.matchAll(/<select name="(\w+)">([\s\S]*?)<\/select>/g)].map(([,name,options])=>[name,[...options.matchAll(/<option value="(\w+)"/g)].map(m=>m[1])])
assert.equal(fields.length,4)
const combinations=fields.reduce((rows,[name,choices])=>rows.flatMap(row=>choices.map(v=>({...row,[name]:v}))),[{}])
assert.equal(combinations.length,240)
assert.deepEqual(combinations.filter(row=>evaluate(row).allowed),[{identity:'same',order:'first',trace:'complete',grant:'active'}])
assert.equal(evaluate({}).allowed,false)
assert.equal(evaluate({...combinations[0],identity:'constructor'}).allowed,false)
const start={gross:100,refund:5,cost:15,reserve:10,hold:10}
assert.equal(budget(start).net,60)
assert.equal(budget({...start,gross:0}).net,-40)
assert.equal(budget({...start,gross:40}).net,0)
for(const invalid of [-1,0.5,Infinity,NaN,10001,'10'])assert.equal(budget({...start,cost:invalid}),null)
for(let gross=0;gross<=250;gross++){
  const {items,net}=budget({...start,gross})
  assert.equal(items.reduce((a,b)=>a+b,0)+Math.min(0,net),gross)
}
const chapters=[...guide.matchAll(/<section id="([^"]+)" class="chapter/g)].map(m=>m[1])
assert.deepEqual(chapters,['overview','openness','audit','case','search','rules','rights','value','teams','questions'])
const overview=guide.slice(guide.indexOf('<main>'),guide.indexOf('</section>'))
assert.match(overview,/Aaron’s Corner is a proposed global forum/)
assert.doesNotMatch(overview,/r\/science|Rule 2c|LHS 1140b/)
assert.equal(guide.match(/<details name="review"/g).length,5)
assert(guide.indexOf('id="checks"')<guide.indexOf('id="case"'))
assert.equal([...learningAssets.keys()].filter(p=>p.startsWith('learn/')&&p.endsWith('.flowcraft.json')).length,5)
const ids=[...guide.matchAll(/ id="([^"]+)"/g)].map(m=>m[1])
assert.equal(ids.length,new Set(ids).size)
for(const [,href] of guide.matchAll(/href="([^"]+)"/g)){
  if(href.startsWith('#'))assert(ids.includes(href.slice(1)),href)
  if(href.startsWith('./'))assert(learningAssets.has('learn/'+href.slice(2)),href)
  const task=href.match(/^\.\.\/#(?:task\/)?((?:ac-|adr-)[\w-]+|[A-Z]+)$/)
  if(task)assert(ordered.some(t=>t.key===task[1].toUpperCase()),href)
}
for(const [file] of learningAssets){
  assert(learningFile(file).length>0)
  if(!file.endsWith('.flowcraft.json'))continue
  const flow=JSON.parse(learningFile(file))
  const svg=learningFile(file.replace('.flowcraft.json','.svg')).toString()
  const ids=new Set(flow.nodes.map(n=>n.id))
  assert.equal(flow.format,'flowcraft')
  assert.equal(flow.version,6)
  assert.equal(ids.size,flow.nodes.length)
  assert.doesNotMatch(svg,/<script|foreignObject|\shref=/i)
  assert(svg.includes('<desc id="desc">'))
  assert(flow.edges.every(e=>ids.has(e.from)&&ids.has(e.to)))
  assert(flow.nodes.every(n=>n.notes&&svg.includes(n.label.split('\n')[1])))
}
assert.throws(()=>learningFile('learn/../../.git/config'))
assert.equal(get('field-guide.pdf').subarray(0,5).toString(),'%PDF-')
console.log('PASS guide references, 4 DOI comparisons, retrieval provenance, 240 policy combinations, budget conservation and 5 Flowcraft sources')
