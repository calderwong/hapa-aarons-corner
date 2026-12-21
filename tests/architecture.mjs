import assert from 'node:assert/strict'
import {learningAssets,learningFile} from '../scripts/learning-assets.mjs'
import {bind,ordered,md} from '../scripts/model.mjs'
import {comparison} from '../docs/architecture/comparison.mjs'
import {bytesLimit,capacity,files,layout,plan,Tabletop,target,traces,verify} from '../web/architecture/model.js'

const read=key=>learningFile('architecture/'+key)
const html=read('index.html').toString()
assert.deepEqual([...html.matchAll(/<section class="chapter[^"]*" id="([^"]+)"/g)].map(m=>m[1]),
  ['compare','company','node','journey','copies','repair','funding','forecast','changes','evidence'])
const ids=[...html.matchAll(/ id="([^"]+)"/g)].map(m=>m[1])
assert.equal(new Set(ids).size,ids.length)
const assets=[...learningAssets.keys()].filter(k=>k.startsWith('architecture/'))
assert.equal(assets.length,19)
assert.equal(read('comparison.svg').toString(),comparison())
const poster=read('comparison.png')
assert.equal(poster.subarray(1,4).toString(),'PNG')
assert.equal(poster.readUInt32BE(16),2448)
assert.equal(poster.readUInt32BE(20),1688)
const charts=assets.filter(k=>k.endsWith('.flowcraft.json'))
assert.equal(charts.length,5)
assert.equal(read('architecture.pdf').subarray(0,5).toString(),'%PDF-')
assert.throws(()=>read('../learn/record.json'))
for(const [,path] of html.matchAll(/\b(?:href|src)="([^"]+)"/g)){
  if(path.startsWith('#'))assert(ids.includes(path.slice(1)),path)
  if(path.startsWith('./'))assert(assets.includes('architecture/'+path.slice(2)),path)
  if(path.startsWith(bind.pages+'architecture/#'))assert(ids.includes(path.split('#')[1]))
  if(path.startsWith('../#')){
    const name=path.slice(4)
    const key=name.replace(/^task\//,'').toUpperCase()
    assert(ordered.some(t=>t.key===key),path)
    if(!name.startsWith('task/'))assert(md.includes('id="'+name+'"'),name)
  }
  if(path.startsWith('../learn/')&&path.length>9&&!path.includes('#'))assert(learningAssets.has(path.slice(3)),path)
}
assert.doesNotMatch(html,/<(?:img|script|link)\b[^>]*(?:src|href)="(?:https?:)?\/\//i)
for(const file of assets.filter(k=>k.endsWith('.svg'))){
  const svg=learningFile(file).toString()
  assert.match(svg,/<title id="title">/)
  assert.match(svg,/<desc id="desc">/)
  assert.doesNotMatch(svg,/<script|foreignObject|\shref=/i)
}
for(const file of charts){
  const doc=JSON.parse(learningFile(file))
  assert.equal(doc.format,'flowcraft')
  assert.equal(doc.version,6)
  assert.equal(doc.nodes.length,6)
  const nodes=new Set(doc.nodes.map(n=>n.id))
  const svg=learningFile(file.replace('.flowcraft.json','.svg')).toString()
  assert.equal(nodes.size,6)
  for(const node of doc.nodes){
    assert(html.includes(node.notes)&&svg.includes(node.notes),node.id)
    assert(svg.includes(node.label.split('\n')[1]))
    assert(html.includes('<b>'+node.label.split('\n')[1]+'</b><small>'+node.label.split('\n')[2]+'</small>'))
  }
  for(const edge of doc.edges)assert(nodes.has(edge.from)&&nodes.has(edge.to))
  if(['updates','funding','repair'].includes(doc.id)){
    assert(doc.edges.some(e=>e.to===doc.nodes[0].id&&e.dashed))
  }
}

const size={hosts:4,common:2,overhead:1,copies:2}
assert.deepEqual(capacity(size),{free:7,short:0,gross:40,pool:28,unique:14})
assert.equal(capacity({...size,common:9}).unique,0)
assert.equal(capacity({...size,copies:5}).unique,0)
assert.equal(capacity({...size,common:10,overhead:2}).short,2)
for(const patch of [{copies:0},{hosts:0},{hosts:1.2},{hosts:10001},{common:11},{overhead:-1}])assert.throws(()=>capacity({...size,...patch}))

const raw=f=>learningFile('learn/'+f.file)
const network=()=>Tabletop.open(raw)
assert.equal(files.reduce((n,f)=>n+f.size,0),9407)
for(const f of files){
  const b=raw(f)
  assert(await verify(f,b))
  assert(!await verify(f,b.subarray(1)))
  b[0]^=1
  assert(!await verify(f,b))
  await assert.rejects(Tabletop.open(k=>k===f?b:raw(k)),/Unverified/)
}
const demo=await network()
assert.equal(demo.hosts.reduce((v,h)=>v+demo.used(h),0),18814)
assert.deepEqual(await demo.read('R',true),{from:'B',bytes:5066,failed:['A']})
assert.equal((await demo.read('R')).from,'A')
assert.deepEqual(await demo.repair(),[])
await demo.switch('A')
assert.deepEqual(await demo.read('R',true),{from:null,bytes:0,failed:['B']})
assert.equal((await demo.read('R')).from,'B')
assert.deepEqual(await demo.repair(),[
  {key:'P',from:'C',to:'D',bytes:1346},{key:'R',from:'B',to:'C',bytes:5066}
])
await demo.switch('B')
assert.equal((await demo.read('R')).from,'C')
await demo.switch('A')
assert.equal(demo.available('R').length,2)
await demo.switch('B')
assert.equal(demo.available('R').length,3)
const changed=await network()
changed.hosts[0].copies.get('R').bytes[0]^=1
await changed.check()
assert.deepEqual(changed.available('R').map(h=>h.name),['B'])
for(let mask=0;mask<16;mask++){
  const net=await network()
  for(const [i,h] of net.hosts.entries())h.online=Boolean(mask&(1<<i))
  await net.check()
  const source=new Map(files.map(f=>[f.key,net.available(f.key).length]))
  for(const {from,to,key,bytes} of await net.repair()){
    assert(net.hosts.some(h=>h.online&&h.name===from&&layout[from].includes(key)))
    assert(net.hosts.some(h=>h.online&&h.name===to&&!layout[to].includes(key)))
    assert.equal(bytes,files.find(f=>f.key===key).size)
  }
  for(const host of net.hosts){
    assert(host.copies.size<=2&&net.used(host)<=bytesLimit)
    if(!host.online)assert.equal([...host.copies.keys()].join(''),layout[host.name])
  }
  for(const file of files){
    const n=net.available(file.key).length
    assert(n>=source.get(file.key)&&n<=target)
    if(!source.get(file.key))assert.equal(n,0)
    if(net.hosts.filter(h=>h.online).length>=3)assert.equal(n,target)
    assert.equal((await net.read(file.key)).bytes,n?file.size:0)
  }
  assert.deepEqual(await net.repair(),[])
}

const baseline=plan()
assert.deepEqual(baseline.rows.map(r=>r.forecast),[10,10,13,38,50,33,15,10])
assert.deepEqual(baseline.rows.map(r=>r.copies),[2,2,2,4,5,4,2,2])
const summary=x=>[x.served,x.missed,x.reserved,x.unused]
assert.deepEqual([0,2,3].map(fixed=>summary(plan({fixed}))),[[139,40,69,91],[115,64,48,45],[139,40,72,101]])
assert.equal(plan({funds:0}).floorGap,2)
assert.equal(plan({hosts:1}).floorGap,4)
for(const patch of [{hosts:7},{hosts:0},{ask:0},{ask:1.1},{funds:-1},{funds:33},{trace:'constructor'},{fixed:7},{boost:1}])assert.throws(()=>plan(patch))
let count=0
for(const trace of Object.keys(traces))for(const boost of [false,true])for(const fixed of [0,2,3])
for(let hosts=1;hosts<=6;hosts++)for(let ask=1;ask<=6;ask++)for(let funds=0;funds<=32;funds++){
  const sim=plan({trace,boost,fixed,hosts,ask,funds})
  assert.equal(sim.slots,Math.min(2*hosts,4+Math.floor(funds/ask)))
  assert.equal(sim.floorGap,Math.max(0,6-sim.slots))
  assert.equal(sim.served+sim.missed,sim.reads)
  let last=10,earlier=10
  for(const row of sim.rows){
    assert.equal(row.forecast,Math.round((last*2+earlier)/3))
    earlier=last
    last=row.reads
    assert.equal(row.wanted,fixed||Math.min(6,Math.max(2,Math.ceil(row.forecast/10))+(boost?1:0)))
    assert.equal(row.used,row.parent+row.appeal+row.copies)
    assert(row.used<=sim.slots&&row.reserved<=funds&&row.reserved===Math.max(0,row.used-4)*ask)
    assert([row.parent,row.appeal,row.copies].every(n=>n>=0&&n<=hosts))
    assert.equal(row.floorGap,sim.floorGap)
    if(sim.floorGap)assert(row.copies<=2)
    else assert(row.parent===2&&row.appeal===2&&row.copies>=2)
    assert.equal(row.served,Math.min(row.copies*10,row.reads))
    assert.equal(row.unused+row.served,10*row.copies)
    assert.equal(row.served+row.missed,row.reads)
  }
  count++
}
assert.equal(count,21384)
console.log('PASS architecture guide, 7 diagrams, comparison poster, 3 verified files, 16 outage patterns, '+count+' plans, protected minimums, budget and demand accounting')
