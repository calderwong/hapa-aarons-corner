import {capacity,files,plan,Tabletop,target} from './model.js'
const byId=id=>document.getElementById(id)
const all=selector=>Array.from(document.querySelectorAll(selector))
function make(tag,text,cls){
  const el=document.createElement(tag)
  if(text!==undefined)el.textContent=text
  if(cls)el.className=cls
  return el
}
const n=value=>value.toLocaleString('en-US',{maximumFractionDigits:2})
const quantity=(value,one,many=one+'s')=>n(value)+' '+(value===1?one:many)
function choose(key){
  for(const b of all('[data-case]'))b.setAttribute('aria-pressed',String(b.dataset.case===key))
  for(const row of all('[data-item]'))row.hidden=row.dataset.item!==key
}
for(const b of all('[data-case]'))b.addEventListener('click',()=>choose(b.dataset.case))
choose('write')
byId('actions').hidden=false

function setup(form,run){
  form.hidden=false
  form.addEventListener('submit',e=>e.preventDefault())
  form.addEventListener('input',run)
  form.addEventListener('reset',()=>setTimeout(run,0))
  run()
}
const volume=byId('capacityForm')
function storage(){
  const values=Object.fromEntries(Array.from(new FormData(volume),([k,v])=>[k,Number(v)]))
  const output=byId('sizeResult')
  const valid=volume.matches(':valid')
  const {free,pool,unique,short,gross}=valid?capacity(values):{}
  const {common,overhead,hosts,copies}=values
  const over=valid&&short>0
  for(const [k,v] of Object.entries({common,overhead,assigned:free})){
    byId(k+'Label').textContent=valid?v+' GB':'—'
    byId(k+'Bar').style.width=(valid?100*v/Math.max(10,common+overhead):0)+'%'
  }
  output.classList.toggle('warning',!valid||over||copies>hosts||!free)
  output.textContent=!valid?'Use whole numbers. Choose 1–10,000 nodes, 0–10 GB for each reserve and 1–10 copies.':
    over?'Over budget by '+short+' GB per node. Change the package or working reserve before assigning records.':
    !free?'All 10 GB are already committed. No space remains for assigned records.':
    copies>hosts?'A different host is needed for each copy. '+quantity(hosts,'host')+' cannot meet a target of '+copies+'.':
    quantity(hosts,'machine')+' × 10 GB = '+n(gross)+' GB. After shared data and overhead, '+n(pool)+' GB remains. At '+quantity(copies,'copy','copies')+' per record, the upper bound is '+n(unique)+' GB of distinct assigned data.'
}
setup(volume,storage)

let network,working=false
const lab=byId('networkLab')
const buttons=all('#networkLab button')
async function openLab(){
  network=await Tabletop.open(async f=>{
    const response=await fetch('../learn/'+f.file,{credentials:'omit',referrerPolicy:'no-referrer'})
    if(!response.ok)throw Error('Unavailable example')
    return new Uint8Array(await response.arrayBuffer())
  })
  byId('fileList').replaceChildren(...files.map(f=>{
    const line=make('p')
    line.append(make('strong',f.label+' · SHA-256 '),make('code',f.hash))
    return line
  }))
  lab.hidden=false
  byId('exampleHosts').classList.add('illustrationOnly')
  draw('Both holders of R are available. Take A offline, then try reading R from B.')
}
function draw(note,moves=[]){
  const transfers=byId('transfers')
  transfers.hidden=!moves.length
  transfers.replaceChildren(...moves.map(m=>{
    const route=make('div')
    route.append(make('b',m.key,'key '+m.key.toLowerCase()),make('span','Node '+m.from+' → Node '+m.to),make('span',n(m.bytes)+' bytes checked'))
    return route
  }))
  const ages=[]
  for(const h of network.hosts){
    const here=byId('host'+h.name)
    here.classList.toggle('offline',!h.online)
    here.querySelector('.shared').textContent=h.online?'Common checks':'Offline · retained'
    const btn=here.querySelector('button')
    btn.textContent=h.online?'Take '+h.name+' offline':'Reconnect '+h.name
    here.querySelector('.pieces').replaceChildren(...Array.from(h.copies,([key,c])=>{
      const badge=make('b',key,'key '+key.toLowerCase())
      badge.title=key+' · checked in round '+c.last
      if(c.last<network.round)ages.push(h.name+' / '+key+' last verified '+quantity(network.round-c.last,'round')+' ago')
      return badge
    }))
    here.querySelector('.usage').textContent=n(network.used(h))+' of 9,000 bytes'
  }
  const gaps=[]
  byId('coverage').replaceChildren(...files.map(f=>{
    const count=network.available(f.key).length
    const box=make('div',undefined,count<target?'deficit':'')
    const result=count===0?'No source':count<target?'Below target':count>target?'Extra copy':'At target'
    box.append(make('strong',f.key+' · '+count+' verified'),make('span',result+' · target '+target))
    if(count<target)gaps.push(f.key+(count? ' below target':' unavailable'))
    return box
  }))
  byId('outageResult').textContent=note+(gaps.length?' Current gaps — '+gaps.join(', ')+'.':'')
  byId('clock').textContent='Round '+network.round+'. Online copies were checked this round. '+(ages.length?ages.join('. ')+'. ':'')+'One browser simulates all operators.'
}
async function act(button){
  if(working)return
  working=true
  buttons.forEach(b=>b.setAttribute('aria-disabled','true'))
  try{
    const host=button?.dataset.host
    if(!button||button.id==='resetHosts'){await openLab();return}
    if(host){
      const on=await network.switch(host)
      draw(host+(on?' reconnected. Its files were checked again.':' went offline. Its copies cannot answer a request.'))
    }else if(button.id==='lose'){
      for(const h of network.hosts)if(h.name==='A'||h.name==='B')h.online=false
      await network.check()
      draw(network.available('R').length?'A and B are offline. A replacement can still serve R.':'Both original holders are offline. Knowing the fingerprint cannot restore R.')
    }else if(button.id==='repairNow'){
      const moves=await network.repair()
      const bytes=moves.reduce((v,x)=>v+x.bytes,0)
      draw(moves.length?'Verified '+n(bytes)+' transferred bytes. '+moves.map(m=>m.key+' went from '+m.from+' to '+m.to+'.').join(' '):
        files.every(f=>network.available(f.key).length>=target)?'Every file meets its target. No transfer needed.':'No further transfer fits. A file needs a reachable source and a willing node with space.',moves)
    }else{
      await network.check()
      const {from,bytes,failed}=await network.read('R',button.id==='damage')
      const head=failed.length?'Rejected the altered transfer from '+failed[0]+'. ':''
      draw(head+(from?'Read R from '+from+'. All '+n(bytes)+' bytes matched the expected fingerprint.':
        failed.length?'No second source answered. Retry the original transfer or reconnect a holder.':'No reachable copy of R. Try reconnecting a holder.'))
    }
  }catch{
    lab.hidden=true
    byId('exampleHosts').classList.remove('illustrationOnly')
    if(!byId('unavailable')){
      const msg=make('p','The files could not be verified here. The worked example is shown below. Reload the guide over HTTPS to retry.','warning')
      msg.id='unavailable'
      byId('exampleHosts').prepend(msg)
    }
  }finally{
    buttons.forEach(b=>b.removeAttribute('aria-disabled'))
    working=false
  }
}
for(const button of buttons)button.addEventListener('click',()=>act(button))
act()

const form=byId('planForm')
const planning=byId('planning')
const warning=make('p','','warning')
warning.setAttribute('role','status')
planning.before(warning)
function redraw(){
  const valid=form.matches(':valid')
  warning.hidden=valid
  planning.hidden=!valid
  if(!valid){warning.textContent='Use 1–6 hosts, 0–32 units of funding and a cost of 1–6 units per paid slot. Enter whole numbers.';return}
  const input=new FormData(form)
  const params={hosts:+input.get('hosts'),funds:+input.get('funds'),ask:+input.get('ask'),trace:input.get('trace'),boost:input.has('boost')}
  const result=plan(params)
  const two=plan({...params,fixed:2}),three=plan({...params,fixed:3})
  const {slots,rows,floorGap}=result
  const {hosts,ask,funds}=params
  const free=Math.min(4,slots)
  const heading=byId('allocation')
  heading.classList.toggle('warning',floorGap>0)
  heading.textContent=quantity(hosts,'host')+' × 2 slots. Budget of '+quantity(funds,'unit')+' per period at '+quantity(ask,'unit')+' per paid slot. '+free+' voluntary + '+(slots-free)+' paid = '+quantity(slots,'slot')+' available. '+
    (floorGap?'Short by '+quantity(floorGap,'copy','copies')+' against the six-copy minimum. ':'The six-copy minimum fits. ')+
    'Parent '+rows[0].parent+' of 2 · appeal '+rows[0].appeal+' of 2 · reply up to '+Math.min(hosts,slots-rows[0].parent-rows[0].appeal)+'.'
  for(const [i,bar] of all('#history svg').entries()){
    const row=rows[i]
    for(const [cls,value] of [['assigned',row.reads],['overhead',row.forecast]]){
      const rect=bar.querySelector('.'+cls)
      rect.setAttribute('height',value)
      rect.setAttribute('y',62-value)
    }
    bar.querySelector('.limit').setAttribute('d','M3 '+(62-row.copies*10)+'H69')
  }
  for(const [i,k] of ['reads','forecast','wanted','copies','missed'].entries()){
    all('#numbers tr:nth-child('+(i+1)+') td').forEach((td,j)=>{td.textContent=rows[j][k]})
  }
  for(const [i,record] of [result,two,three].entries()){
    all('#outcomes tr:nth-child('+(i+1)+') td').forEach((td,j)=>{td.textContent=record[['served','missed','reserved','unused'][j]]})
  }
  const cost=three.reserved-result.reserved
  const ahead=result.served-three.served
  const story=params.trace==='burst'?'Period 3 jumps to 50 requests. The forecast of 13 comes from earlier demand. By period 5 demand has fallen to 24 while the forecast is 50. ':
    params.trace==='quiet'?'Demand stays low. Extra copies can sit idle while protecting availability. ':'Rising demand puts a forecast based on earlier periods behind the curve. '
  byId('finding').textContent=story+'The forecast plan serves '+result.served+' of '+result.reads+' reads. Compared with aiming for three copies, it serves '+(ahead===0?'the same number':Math.abs(ahead)+(ahead>0?' more':' fewer'))+' and reserves '+(cost===0?'the same budget':quantity(Math.abs(cost),'unit')+(cost>0?' fewer':' more'))+'.'
}
byId('cut').addEventListener('click',()=>{form.elements.funds.value=0;redraw()})
byId('pull').addEventListener('click',()=>{form.elements.hosts.value=2;redraw()})
setup(form,redraw)

for(const a of document.links)if(a.protocol==='https:'&&a.origin!==location.origin){a.target='_blank';a.rel='noreferrer'}
const chapters=all('section.chapter')
for(const [index,chapter] of chapters.entries()){
  const foot=make('div',undefined,'folio print')
  const link=make('a','Aaron’s Corner    /    Network guide    ·    20 Dec 2026')
  link.href='https://calderwong.github.io/hapa-aarons-corner/architecture/#'+chapter.id
  foot.append(link,make('span',String(index+1).padStart(2,'0')+'    /    '+chapters.length))
  chapter.append(foot)
}
