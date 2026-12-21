// Regenerate from the editable Flowcraft v6 documents using an existing Hapa
// Flowcraft engine. No build-time or runtime dependency is added to Project Seed.
import fs from 'node:fs'
import {pathToFileURL} from 'node:url'
import path from 'node:path'

if(!process.argv[2]) throw new Error('Pass a trusted path to Flowcraft src/app/engine.js')
await import(pathToFileURL(path.resolve(process.argv[2])))
const {normalize,route}=globalThis.FlowEngine
const architecture=process.argv[3]==='--architecture'
const charts=architecture?['platform','journey','repair','funding','updates']:['conversation','evidence','authority','rights','benchmark']
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const palette={
  teal:  ['#d3ecda','#164e43'],
  blue:  ['#d5e6f0','#254f6a'],
  amber: ['#ffe0b5','#823812'],
  slate: ['#18493f','#f6f7db']
}
for(const [index,key] of charts.entries()){
  const base=new URL('../../web/'+(architecture?'architecture':'learn')+'/flows/'+key,import.meta.url)
  const doc=normalize(JSON.parse(fs.readFileSync(new URL(base+'.flowcraft.json'),'utf8')))
  const dark=key==='evidence'||key==='conversation'
  const [width,height]=dark?[690,574]:[1064,496]
  const paper=dark?'#103d35':'#f6f4ea', ink=dark?'#d3e8d1':'#244c44'
  const arrow=dark?'#b7d4bc':'#33685e', gap=dark?'#f8bf83':'#ae5019'
  let svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-labelledby="title desc">
<title id="title">${escape(doc.title)}</title>
<desc id="desc">${escape(doc.description)} ${doc.nodes.map(n=>escape(n.notes)).join(' ')}</desc>
<defs>
<pattern id="grid" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="1" fill="${ink}" opacity=".15"/></pattern>
${[arrow,gap].map((fill,i)=>`<marker id="arrow${i}" viewBox="0 0 10 10" markerWidth="5" markerHeight="5" refX="10" refY="5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="${fill}"/></marker>`).join('')}
</defs>
<rect width="100%" height="100%" rx="18" fill="${paper}"/>
<rect width="100%" height="100%" rx="18" fill="url(#grid)"/>
<g font-family="Arial, sans-serif" fill="${ink}">
<text x="28" y="42" font-size="17" font-weight="bold" letter-spacing="1.6">${key==='conversation'?'AARON’S CORNER   /   PROPOSAL':dark?'R/SCIENCE   /   PUBLIC RECORD':escape(doc.title).toUpperCase()}</text>
<text x="${width-28}" y="42" text-anchor="end" font-family="monospace" font-size="16">FIG. 0${index+(architecture?2:1)}</text>\n`
  for(const edge of doc.edges){
    const {d,label:{x,y}}=route(edge,doc.nodes)
    const stroke=edge.dashed?gap:arrow
    svg+=`<path d="${d}" stroke="${stroke}" stroke-width="3.5" fill="none" stroke-linejoin="round"${edge.dashed?' stroke-dasharray="7 6"':''} marker-end="url(#arrow${+edge.dashed})"/>\n`
    if(edge.label)svg+=`<rect x="${x-(architecture?36:27)}" y="${y-15}" width="${architecture?72:54}" height="30" rx="7" fill="${paper}"/><text x="${x}" y="${y+6}" font-size="19" font-weight="bold" fill="${stroke}" text-anchor="middle">${edge.label}</text>\n`
  }
  for(const n of doc.nodes){
    const {x,y,w,h,type}=n, [fill,color]=palette[n.color]
    const [a,b,c]=n.label.split('\n').map(escape)
    const icon=type==='decision'?'<path d="M0 -9L9 0L0 9L-9 0Z"/>':
      type==='database'?'<ellipse cy="-6" rx="8" ry="3"/><path d="M-8 -6V6C-8 10 8 10 8 6V-6M-8 0C-8 5 8 5 8 0"/>':
      type==='data'?'<path d="M-6 -8H2L7 -3V8H-6ZM2 -8V-3H7M-3 1H4M-3 5H2"/>':
      type==='note'?'<circle r="9"/><path d="M0 -5V1M0 4V5"/>':
      type==='terminal'?'<circle r="8"/><circle r="3"/>':
      '<path d="M-8 -6H7M-8 0H7M-8 6H7"/><circle cx="-3" cy="-6" r="2"/><circle cx="3" r="2"/><circle cx="-3" cy="6" r="2"/>'
    svg+=`<g transform="translate(${x} ${y})" fill="${color}">
<rect x="${type==='data'?9:0}" y="0" width="${w-(type==='data'?18:0)}" height="${h}" rx="13" fill="${fill}" stroke="${dark?'none':color}" stroke-width="1.4"/>
<g transform="translate(${w-34} 26)" fill="none" stroke="${color}" stroke-width="1.8" stroke-linejoin="round">${icon}</g>
<text x="25" y="31" font-size="${architecture?13:14}" font-weight="700" letter-spacing="1.1">${a}</text>
<text x="25" y="${dark?65:72}" font-size="${architecture?25:n.id==='reader'?25:(dark&&n.id!=='unknown')?25:27}" font-family="Georgia, serif" font-weight="bold">${b}</text>
<text x="25" y="${dark?94:105}" font-size="${dark||architecture?18:19}">${c}</text></g>\n`
  }
  fs.writeFileSync(new URL(base+'.svg'),svg+'</g>\n</svg>\n')
}
