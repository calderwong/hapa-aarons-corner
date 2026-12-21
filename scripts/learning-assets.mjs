import {readFileSync} from 'node:fs'

// The guide is public and self-contained. Do not publish runtime directories,
// model binaries, experiments in progress or additional files by wildcard.
export const learningAssets=new Map([
  ['prototype/index.html','text/html'],
  ['prototype/reference.js','text/javascript'],
  ['prototype/screens.js','text/javascript'],
  ['prototype/reference.css','text/css'],
  ...['0.5','0.4.1','0.3','0.2'].map(v=>['prototype/lab-'+v+'.html','text/html']),
  ...[
    'commons','discussion','dossiers','quests','frames','mobile','connection','node','watchers','library','agents','model','prompt','memory','protocols','functions','work','revisions','training','contributions','builders','history'
  ].map(screen=>['prototype/'+screen+'.jpg','image/jpeg']),
  ['reading.js','text/javascript'],
  ['reading.css','text/css'],
  ['reader-return.js','text/javascript'],
  ['architecture/index.html','text/html'],
  ['architecture/architecture.css','text/css'],
  ['architecture/architecture.js','text/javascript'],
  ['architecture/model.js','text/javascript'],
  ['architecture/operator.svg','image/svg+xml'],
  ['architecture/peers.svg','image/svg+xml'],
  ['architecture/comparison.svg','image/svg+xml'],
  ['architecture/comparison.png','image/png'],
  ['architecture/architecture.pdf','application/pdf'],
  ...['platform','journey','repair','funding','updates'].flatMap(name=>[
    ['architecture/flows/'+name+'.svg','image/svg+xml'],
    ['architecture/flows/'+name+'.flowcraft.json','application/json']
  ]),
  ['learn/index.html','text/html'],
  ['learn/guide.css','text/css'],
  ['learn/guide.js','text/javascript'],
  ['learn/checker.js','text/javascript'],
  ['learn/field-guide.pdf','application/pdf'],
  ...['inputs','results','record'].map(name=>['learn/'+name+'.json','application/json']),
  ...['conversation','evidence','authority','rights','benchmark'].flatMap(name=>[
    ['learn/flows/'+name+'.svg','image/svg+xml'],
    ['learn/flows/'+name+'.flowcraft.json','application/json']
  ])
])

export function learningFile(file){
  if(!learningAssets.has(file))throw new Error('Unknown field guide asset')
  return readFileSync(new URL('../web/'+file,import.meta.url))
}
