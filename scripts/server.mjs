import http from 'node:http'
import {randomBytes,timingSafeEqual} from 'node:crypto'
import {pathToFileURL} from 'node:url'
import {learningAssets,learningFile} from './learning-assets.mjs'
import {read} from './model.mjs'
import {board,health,documents,capabilities,io,observe} from './data.mjs'
const assets={'/':['index.html','text/html'],'/app.js':['app.js','text/javascript'],'/style.css':['style.css','text/css'],'/vendor/marked.js':['vendor/marked.js','text/javascript'],'/vendor/purify.js':['vendor/purify.js','text/javascript']}
export function makeServer(token=process.env.AC_API_TOKEN){
 const sessions=new Map()
 const server=http.createServer(async(req,res)=>{
  const start=performance.now(), path=req.url.split('?')[0],host='127.0.0.1:'+server.address().port
  res.setHeader('Cache-Control','no-store')
  res.setHeader('Content-Security-Policy',"default-src 'none'; script-src 'self'; style-src 'self'; connect-src 'self'; img-src 'self' data:; frame-ancestors 'none'; base-uri 'none'; form-action 'none'")
  res.setHeader('X-Content-Type-Options','nosniff')
  res.setHeader('Referrer-Policy','no-referrer')
  function send(code,value,mime='application/json'){
    const body=mime==='application/json'&&!Buffer.isBuffer(value)?JSON.stringify(value):value
    res.writeHead(code,{'Content-Type':mime+(['application/pdf','image/png','image/jpeg'].includes(mime)?'':'; charset=utf-8')})
    res.end(body)
    if(code===200&&path!=='/v1/io'&&path.startsWith('/v1/'))observe('Reader → client · '+path.split('/').slice(0,3).join('/'),Buffer.byteLength(body),performance.now()-start,'response issued')
  }
  try{
    if(req.headers.host!==host||req.socket.remoteAddress!=='127.0.0.1'||(req.headers.origin&&req.headers.origin!=='http://'+host))return send(403,{error:'origin'})
    const sid=req.headers.cookie?.match(/(?:^|; *)ac_seed=([a-f0-9]{64})(?:;|$)/)?.[1]
    for(const [key,end] of sessions)if(end<Date.now())sessions.delete(key)
    if(path==='/session'&&req.method==='POST'){
      if(req.headers.origin!=='http://'+host||req.headers['sec-fetch-site']!=='same-origin'||req.headers['x-seed-intent']!=='read'||req.headers['transfer-encoding']||Number(req.headers['content-length']||0)!==0)return send(403,{error:'session_denied'})
      const key=sessions.has(sid)?sid:randomBytes(32).toString('hex')
      if(sessions.size>=64)sessions.delete(sessions.keys().next().value)
      sessions.set(key,Date.now()+1800000)
      res.setHeader('Set-Cookie','ac_seed='+key+'; HttpOnly; SameSite=Strict; Path=/; Max-Age=1800')
      return send(200,{ok:true})
    }
    if(req.method!=='GET')return send(405,{error:'read_only'})
    if(path==='/health')return send(200,health)
    if(path==='/learn'||path==='/architecture'||path==='/prototype'){
      res.writeHead(308,{Location:path+'/'+req.url.slice(path.length)})
      return res.end()
    }
    const guide=path==='/learn/'||path==='/architecture/'||path==='/prototype/'?path.slice(1)+'index.html':path.slice(1)
    if(learningAssets.has(guide)){
      // Only the lab host can embed a frame. Each reviewed edition also pins
      // its own inline scripts by hash and forbids network access in its HTML.
      if(guide==='prototype/index.html'){
        res.setHeader('Content-Security-Policy',res.getHeader('Content-Security-Policy')+"; frame-src 'self'")
      }else if(guide.startsWith('prototype/lab-')&&guide.endsWith('.html')){
        res.setHeader('Content-Security-Policy',"frame-ancestors 'self'; sandbox allow-scripts allow-downloads allow-forms allow-popups; connect-src 'none'; base-uri 'none'; form-action 'none'")
      }
      return send(200,learningFile(guide),learningAssets.get(guide))
    }
    if(Object.hasOwn(assets,path)){
      const [file,mime]=assets[path]
      return send(200,read('web/'+file),mime)
    }
    const a=Buffer.from(req.headers.authorization||''),b=Buffer.from('Bearer '+token)
    const bearer=token&&token.length>=24&&a.length===b.length&&timingSafeEqual(a,b)
    if(!bearer&&!(sessions.has(sid)&&req.headers['sec-fetch-site']==='same-origin'))return send(401,{error:'session_required'})
    if(path==='/capabilities')return send(200,capabilities)
    if(path==='/v1/docs')return send(200,documents())
    if(path==='/v1/board')return send(200,await board())
    if(path==='/v1/io')return send(200,io)
    if(/^\/v1\/task\/[A-Za-z0-9-]+$/.test(path)){
      const view=await board(),task=view.tasks.find(t=>t.key===path.slice(9)||t.id===path.slice(9))
      return task?send(200,{task,mode:view.mode,checked:view.checked}):send(404,{error:'unknown_task'})
    }
    send(404,{error:'not_found'})
  }catch{send(500,{error:'source_unavailable'})}
 })
 server.requestTimeout=8000
 return server
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const server=makeServer()
 server.listen(Number(process.env.AC_PORT||8787),'127.0.0.1',()=>console.log('Project Seed · http://127.0.0.1:'+server.address().port))
 for(const signal of ['SIGINT','SIGTERM'])process.once(signal,()=>{server.close();server.closeAllConnections()})
}
