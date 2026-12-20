import {board,health,documents,capabilities,io} from './data.mjs'
const [cmd='health',key]=process.argv.slice(2)
try{
 let result
 if(cmd==='health')result=health
 else if(cmd==='capabilities')result=capabilities
 else if(cmd==='docs')result=documents()[key||'requirements']
 else if(cmd==='io'){
   if(!process.env.AC_API_TOKEN)throw Error('Configure AC_API_TOKEN for the running server')
   const r=await fetch('http://127.0.0.1:'+Number(process.env.AC_PORT||8787)+'/v1/io',{headers:{authorization:'Bearer '+process.env.AC_API_TOKEN},redirect:'error',signal:AbortSignal.timeout(3000)})
   if(!r.ok)throw Error('I/O inspection unavailable')
   result=await r.json()
 }else if(['board','summary','task'].includes(cmd)){
   const {tasks,...meta}=await board()
   if(cmd==='task'){
     const task=tasks.find(x=>x.key===key||x.id===key)
     if(task)result={task,...meta}
   }else result=cmd==='summary'?meta:{tasks,...meta}
 }
 if(!result)throw Error('Unknown command, task or document')
 console.log(JSON.stringify(result))
}catch(e){console.error(JSON.stringify({ok:false,error:e.message}));process.exitCode=1}
