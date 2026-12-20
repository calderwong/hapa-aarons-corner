import {readFileSync} from 'node:fs'

// The guide is public and self-contained. Do not publish runtime directories,
// model binaries, experiments in progress or additional files by wildcard.
export const learningAssets=new Map([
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
