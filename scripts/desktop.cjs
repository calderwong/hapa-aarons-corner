const {app,BrowserWindow,shell}=require('electron')
const smoke=process.argv.includes('--smoke')
if(smoke){
 app.dock?.hide()
 setTimeout(()=>{console.error('Desktop timeout');app.exit(1)},20000).unref()
}
let server,win
app.whenReady().then(async()=>{
 const {ordered}=await import('./model.mjs')
 const {makeServer}=await import('./server.mjs')
 server=makeServer()
 server.listen(0,'127.0.0.1',()=>{
   const origin='http://127.0.0.1:'+server.address().port
   win=new BrowserWindow({show:!smoke,width:1440,height:960,title:'Aaron’s Corner · Project Seed',webPreferences:{sandbox:true,nodeIntegration:false,contextIsolation:true}})
   win.webContents.on('will-navigate',(e,url)=>{if(new URL(url).origin!==origin)e.preventDefault()})
   win.webContents.setWindowOpenHandler(({url})=>{
     const u=new URL(url)
     if(u.protocol==='https:'||['http://127.0.0.1:5181','http://127.0.0.1:8768'].includes(u.origin))shell.openExternal(url)
     return {action:'deny'}
   })
   win.loadURL(origin).then(async()=>{
     if(!smoke)return
     for(let i=0;i<80;i++){
       const ready=await win.webContents.executeJavaScript("!!document.querySelector('.cover') && document.getElementById('count').textContent==='"+ordered.length+"'")
       if(ready){console.log('Desktop reader loaded '+ordered.length+' items');app.quit();return}
       await new Promise(r=>setTimeout(r,160))
     }
     throw Error('No reader')
   }).catch(error=>{console.error(error);app.exit(1)})
 })
})
app.on('window-all-closed',()=>app.quit())
app.on('before-quit',()=>{server?.close();server?.closeAllConnections()})
