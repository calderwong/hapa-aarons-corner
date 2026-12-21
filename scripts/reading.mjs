// The master document is the index. Never infer a product obligation or status from a figure.
import assert from 'node:assert/strict'
import {md,bind,byKey} from './model.mjs'
import {learningAssets,learningFile} from './learning-assets.mjs'

export function readingPaths(source=md){
  const rows=source.split('\n### Illustrated reading paths\n')[1]?.split('\n### ')[0]
  assert(rows,'Missing illustrated reading paths')
  const refs=new Map()
  for(const line of rows.split('\n').filter(s=>s.startsWith('| ['))){
    const [,question,links]=line.split('|').map(x=>x.trim())
    const keys=[...links.matchAll(/\[([A-Z0-9-]+)\]\(#([a-z0-9-]+)\)/g)]
    assert(keys.length&&new Set(keys.map(m=>m[1])).size===keys.length,question)
    assert.equal(keys.map(m=>m[0]).join(' · '),links,'Malformed reference in '+question)
    for(const [,key,id] of keys){
      const task=byKey.get(key)
      assert(task&&(task.anchor||key.toLowerCase())===id,'Broken task reference '+key)
    }
    assert(!refs.has(question),question)
    refs.set(question,keys.map(k=>k[1]))
  }
  const topics=[]
  const groups=new Set()
  for(const m of source.matchAll(/^> \*\*(\[(.+?)\]\((https:\/\/[^)]+)\))\*\*\n>\n> (.+)\n>\n(?:> !\[(.+)\]\(\.\.\/web\/([a-z/-]+\.svg)\)\n>\n)?> (.+)$/gm)){
    const [,question,title,url,detail,alt,asset,footer]=m
    const route=url.slice(bind.pages.length)
    assert(url.startsWith(bind.pages)&&/^(learn|architecture)\/#[a-z-]+$/.test(route),url)
    const [guide,id]=route.split('/#')
    assert(!groups.has(id)&&refs.has(question),title)
    groups.add(id)
    assert(learningFile(guide+'/index.html').toString().includes('id="'+id+'"'),route)
    const keys=refs.get(question)
    const readerLink='[Open in Project Seed]('+bind.pages+'#visual-'+id+') · '
    assert(footer.startsWith(readerLink),'Broken reader link for '+id)
    const links=footer.slice(readerLink.length)
    const related=[...links.matchAll(/\[([A-Z0-9-]+)\]\(#([a-z0-9-]+)\)/g)]
    assert.equal(related.map(m=>m[0]).join(' · '),links,'Malformed callout reference in '+title)
    assert(related.length&&related.every(([,key,anchor])=>keys.includes(key)&&anchor===key.toLowerCase()),links)
    const trail=related.map(m=>m[1])
    const topic={id,title,detail,guide,keys,trail}
    if(asset){
      assert(asset.startsWith(guide+'/')&&learningAssets.get(asset)==='image/svg+xml',asset)
      assert(alt&&alt.trim().length>0,'Missing illustration description')
      const svg=learningFile(asset).toString()
      const [,width,height]=svg.match(/viewBox="0 0 (\d+) (\d+)"/)
      topic.picture={asset,alt,width:+width,height:+height}
      if(asset.includes('/flows/')){
        const flow=JSON.parse(learningFile(asset.replace('.svg','.flowcraft.json')))
        // Some source files store the lower row in drawing order, right to left.
        const nodes=flow.nodes.map(n=>{
          const [label,title,caption]=n.label.split('\n')
          return {id:n.id,marker:label.split('/')[0].trim(),title,caption,note:n.notes}
        })
        if(nodes.every(n=>/^\d+$/.test(n.marker)))nodes.sort((a,b)=>Number(a.marker)-Number(b.marker))
        topic.picture.notes=nodes.map(n=>[n.title,n.note])
        assert(nodes.length&&nodes.every(n=>n.marker&&n.title&&n.note),asset)
        if(topic.picture.width>800){
          assert(nodes.every(n=>n.caption),asset)
          const next=key=>nodes.find(n=>n.id===key)?.title
          topic.picture.stages=nodes.map(({id,marker,title,caption})=>{
            const branches=flow.edges.filter(e=>e.from===id)
            const routes=branches.map(e=>[e.label,next(e.to)])
            assert(routes.every(([,destination])=>destination),asset)
            return {marker,title,caption,routes}
          })
        }
      }
    }
    topics.push(topic)
  }
  assert(groups.size===refs.size&&topics.length>0,'Each question needs its own reading path')
  return topics
}
export const illustrations=readingPaths()
