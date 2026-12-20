'use strict'
const pages=document.documentElement.dataset.pages==='true'
const $=id=>document.getElementById(id)
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const external=(href,name)=>'<a rel="noreferrer" target="_blank" href="'+esc(href)+'">'+esc(name)+' ↗</a>'
const slug=s=>s.toLowerCase().replace(/[^a-z0-9 -]/g,'').replaceAll(' ','-')
const labels={backlog:'Backlog',ready:'Ready',in_progress:'In progress',blocked:'Blocked',review:'In review',done:'Done',unknown:'Unknown'}
const date=s=>s?new Date(s).toLocaleString([], {month:'short',day:'numeric',hour:'numeric',minute:'2-digit'}):'No reading'
const root='aarons-corner'
let docs,data,chapters,byId,byKey,locations={},terms=[],active,scope,detailKey,pending=false
const emptyFilters=()=>({search:'',type:'',status:'',gate:''})
let filters=emptyFilters()
const names={readme:'Repository guide',adoption:'Hapa standard',operations:'Operations',provenance:'Attribution',agents:'Agent guide'}
async function get(path){
  if(pages){
    const resource={'/v1/docs':'edition.json','/v1/board':'tasks.json'}[path]
    if(!resource)throw Error('Unavailable on Pages')
    const response=await fetch('./'+resource,{cache:'no-cache'})
    if(!response.ok)throw Error('Missing public snapshot')
    const result=await response.json()
    if(path==='/v1/board'&&result.edition!==docs.binding.digest)throw Error('Edition changed. Reload the page.')
    return result
  }
  let r=await fetch(path)
  if(r.status===401){
    const session=await fetch('/session',{method:'POST',headers:{'X-Seed-Intent':'read'}})
    if(!session.ok)throw Error('Session denied')
    r=await fetch(path)
  }
  if(!r.ok)throw Error('Read unavailable')
  return r.json()
}
function parse(src){
  const html=DOMPurify.sanitize(marked.parse(src),{ALLOWED_TAGS:['a','h1','h2','h3','h4','h5','strong','em','p','br','hr','ul','li','ol','table','thead','tbody','tr','td','th','code','pre','blockquote','del'],ALLOWED_ATTR:['id','href'],ALLOW_DATA_ATTR:false})
  const el=document.createElement('article')
  el.innerHTML=html
  el.querySelectorAll('a[href]').forEach(a=>{
    let url=a.getAttribute('href')
    if(url.startsWith('#'))return
    if(url===docs.binding.publicBoard&&pages){a.href='./board/';return}
    if(pages&&url.startsWith('http://')){a.removeAttribute('href');return}
    if(location.hash==='#doc/operations'&&url==='PUBLISHING.md')url='docs/'+url
    if(url.startsWith('docs/Aarons_Corner_Full')){a.href='#'+root;return}
    if(!/^https:\/\//.test(url)){
      if(location.hash==='#doc/adoption'||location.hash==='#doc/provenance')url=url.startsWith('../')?url.slice(3):/^(http|#)/.test(url)?url:'docs/'+url
      if(/^https?:/.test(url)&&!url.startsWith('http://127.0.0.1:')){a.removeAttribute('href');return}
      if(!/^http:/.test(url)){
        if(url.includes('Review_2026')){a.removeAttribute('href');a.textContent+=' (owner-local)';return}
        if(url.startsWith('Aarons_Corner_Full')){a.href='#'+root;return}
        url='https://github.com/'+docs.binding.repository+'/blob/main/'+url
      }
    }
    a.href=url;a.target='_blank';a.rel='noreferrer'
  })
  for(const t of el.querySelectorAll('table')){const wrap=document.createElement('div');wrap.className='scroll';wrap.tabIndex=0;t.before(wrap);wrap.append(t)}
  return el
}
function indexDoc(){
  chapters=docs.requirements.split(/(?=^## [^#])/m).map((source,i)=>{
    const title=i?source.split('\n')[0].slice(3):'Overview'
    const key=i?slug(title):root
    const domains=[]
    let last=key
    locations[key]=i
    for(const line of source.split('\n')){
      if(line.startsWith('### ')){
        const s=line.slice(4)
        last=slug(s);locations[last]=i
        if(i===5)domains.push([last,s])
      }
      for(const a of line.matchAll(/<a id="([^"]+)">/g)){last=a[1];locations[last]=i}
      if(line.length>18&&!/^\||^<a |^####/.test(line))terms.push([last,line.replace(/\[([^\]]+)\]\([^)]+\)/g,'$1').replace(/[*#]/g,'')])
    }
    return {title,source,key,domains}
  })
}
const badge=t=>'<button class="badge '+t.column+'" data-key="'+t.key+'" aria-label="'+esc(t.key+' · '+labels[t.column]+' · Inspect task')+'">'+(t.anchor==='4-decisions-and-alternatives'?t.key+' · ':'')+labels[t.column]+(t.waiting.length?' · '+t.waiting.length+' waiting':'')+' ↗</button>'
const lookup=k=>byKey.get(k.toUpperCase())
function navigation(){
 const q=$('query').value.trim().toLowerCase()
 if(q){
   const hit=data.tasks.filter(t=>[t.key,t.vt,t.title,t.description,t.acceptance.join(' ')].join(' ').toLowerCase().includes(q))
   const lines=terms.filter(([k,l])=>l.toLowerCase().includes(q)&&!lookup(k)).slice(0,18)
   $('nav').innerHTML='<h3>'+hit.length+' task matches</h3>'+hit.slice(0,80).map(t=>'<a class="hit" href="#'+(locations[t.anchor]!==undefined?t.anchor:'task/'+t.key)+'"><span>'+t.key+' · '+labels[t.column]+'</span>'+esc(t.title)+'</a>').join('')+(hit.length>80?'<p class="muted">Refine to see more matches.</p>':'')+'<h3>In the text</h3>'+lines.map(([k,s])=>'<a class="hit" href="#'+k+'">'+esc(s.slice(Math.max(0,s.toLowerCase().indexOf(q)-30),s.toLowerCase().indexOf(q)+90))+'</a>').join('')
   if(!hit.length&&!lines.length)$('nav').innerHTML='<p>No matching records. Try an ID or a shorter phrase.</p>'
   return
 }
 const nav=(key,txt,n='',cls='')=>'<a class="'+cls+((active===key||scope>0&&chapters[scope]?.key===key)?' active':'')+'" href="#'+key+'">'+(n?'<span>'+n+'</span>':'')+esc(txt)+'</a>'
 $('nav').innerHTML='<h3>Requirements</h3>'+chapters.map((ch,i)=>(i===7?'<h3>Appendices</h3>':'')+nav(ch.key,ch.title.replace(/^([1-6]|Appendix [ABC]) /,''),i===0?'◉':i<7?'0'+i:'ABC'[i-7])+(i===5&&scope===5?ch.domains.map(([k,s])=>nav(k,s,'','domain')).join(''):'')).join('')+'<h3>Project documents</h3>'+Object.entries(names).map(([k,v])=>nav('doc/'+k,v)).join('')
}
function requirementTotal(){
 return Object.values(data.requirements).reduce((sum,n)=>sum+n,0)
}
function statusPanel(){
 const requirements=requirementTotal()
 const other=data.total-requirements
 const cell=(scope,state,n)=>`<td><button data-scope="${scope}" data-status="${state}" aria-label="${labels[state]||'Total'} · ${n} ${scope==='allAC'?'requirements':'tasks across all types'}">${n}</button></td>`
 const rows=Object.entries(data.counts).filter(([k,v])=>k!=='unknown'||v)
   .map(([k,n])=>`<tr><th scope="row"><span class="badge ${k}">${labels[k]}</span></th>${cell('allAC',k,data.requirements[k])}${cell('',k,n)}</tr>`).join('')
 return `<div class="label">Requirements</div>
   <div class="big">${data.verified} <span>/ ${requirements}</span></div>
   <p>Verified and done</p>
   <progress class="track" value="${data.verified}" max="${requirements}" aria-label="Verified requirements"></progress>
   <table class="breakdown" aria-label="Requirements compared with all project tasks">
    <thead><tr><th scope="col">Status</th><th scope="col">Requirements</th><th scope="col">All tasks</th></tr></thead>
    <tbody>${rows}</tbody>
    <tfoot><tr><th scope="row">Total</th>${cell('allAC','',requirements)}${cell('','',data.total)}</tr></tfoot>
   </table>
   <p>All tasks include <button class="subset" data-scope="allAC">${requirements} requirements</button> and <button class="subset" data-scope="other">${other} other tasks</button>.</p>
   <button class="cta" data-scope="">Browse all ${data.total} tasks →</button>`
}
function telemetry(){
 $('mode').textContent=data.mode==='live'?(data.missing?'Partial':'Live'):(data.mode==='snapshot'?'Snapshot':'Stale')
 $('mode').classList.toggle('warn',data.mode!=='live'||!!data.missing)
 $('notice').textContent=(data.error||(pages?'Published snapshot · '+new Date(data.checked).toLocaleDateString()+' · Read only':''))+(data.missing?' '+data.missing+' mapped tasks missing. Status unknown.':'')
 $('count').textContent=data.total
 $('stats').innerHTML=statusPanel()
 $('insight').innerHTML='<section><div class="label">Board source</div>'+external(pages?'./board/':docs.binding.publicBoard,'Public board')+external(docs.binding.url,'GitHub board')+(pages?external('https://github.com/'+docs.binding.repository,'Repository'):external(docs.binding.live,'Overwatch Kanban')+external('http://127.0.0.1:8768/','Quest Keeper'))+'<p>Last task update<br>'+date(data.updated)+'</p><p>'+(pages?'Snapshot':'Checked')+' '+date(data.checked)+'<br>Publication · '+esc(data.publication)+'</p></section><section><div class="label">Edition</div><p>185 requirements · 70 proposals<br>19 architecture decisions<br>32 scenarios · 16 epics</p><p>SHA-256 · '+data.edition.slice(0,12)+'</p></section>'
}
function select(id,title,choices){
 return '<select aria-label="'+title+'" id="'+id+'"><option value="">'+title+'</option>'+Object.entries(choices).map(([k,v])=>'<option value="'+k+'" '+(filters[id]===k?'selected':'')+'>'+esc(v)+'</option>').join('')+'</select>'
}
function showRows(){
 const q=filters.search.trim().toLowerCase()
 const rows=data.tasks.filter(t=>(!filters.status||t.column===filters.status)&&(!filters.type||(filters.type==='allAC'?t.key.startsWith('AC-'):filters.type==='other'?!t.key.startsWith('AC-'):t.type===filters.type))&&(!filters.gate||t.gate===filters.gate)&&(!q||[t.key,t.id,t.vt,t.title,t.description,...t.acceptance].join(' ').toLowerCase().includes(q)))
 $('found').textContent=rows.length+' of '+data.total+' mapped tasks'+(data.additional?' · '+data.additional+' additional owner items':'')
 $('rows').innerHTML=rows.map(t=>'<button class="row" data-key="'+t.key+'"><div><span class="key">'+t.key+' &nbsp; / &nbsp; '+t.gate+' · '+t.type+'</span><strong>'+esc(t.title)+'</strong></div><span class="badge '+t.column+'">'+labels[t.column]+(t.waiting.length?' · '+t.waiting.length+' waiting':'')+'</span></button>').join('')||'<p>No tasks match these filters.</p>'
}
function boardPage(){
 const values=k=>Object.fromEntries([...new Set(data.tasks.map(t=>t[k]))].sort().map(v=>[v,v[0].toUpperCase()+v.slice(1)]))
 $('page').innerHTML='<div class="label">Aaron’s Corner / Quest Keeper</div><h1>Project tasks</h1><p class="muted">Inspect a task to see its acceptance check, dependencies and source.</p><div class="tools"><label class="search"><input id="search" aria-label="Search tasks" placeholder="Find a task…" value="'+esc(filters.search)+'"></label>'+select('type','All types',{allAC:'All '+requirementTotal()+' requirements',other:'Other tasks',...values('type')})+select('status','All states',labels)+select('gate','All gates',values('gate'))+'<button id="clear">Reset</button></div><p class="muted" id="found"></p><div id="rows"></div>'
 for(const k of ['type','status','gate','search'])$(k).oninput=()=>{filters[k]=$(k).value;showRows()}
 $('clear').onclick=()=>{filters=emptyFilters();boardPage()}
 showRows()
}
function readerPage(i,hash){
 const ch=chapters[i]
 const src=i===0?ch.source.split('**Contents**')[0].split('\n').slice(5).join('\n'):ch.source
 const el=parse(src)
 for(const h of el.querySelectorAll('h2,h3'))h.id=slug(h.textContent)
 for(const a of el.querySelectorAll('a[id]')){
   const t=lookup(a.id)
   if(!t)continue
   const anchor=a.closest('tr')||(a.closest('p')||a).nextElementSibling
   if(!anchor)continue
   anchor.dataset.ref=t.key
   const spot=anchor.matches('tr')?anchor.children[0]:anchor
   spot.insertAdjacentHTML('beforeend',badge(t))
 }
 if(i===4)for(const [j,li] of [...el.querySelectorAll('ol>li')].entries()){
   for(const k of [['SIGNALS','SERVICE'],['RIGHTS'],['APPEAL']][j]||[]){
     li.insertAdjacentHTML('beforeend',badge(lookup(k)))
   }
 }
 $('page').replaceChildren(el)
 if(!i)$('page').prepend($('cover').content.cloneNode(true))
 const next=chapters[i+1],prev=chapters[i-1]
 $('page').insertAdjacentHTML('beforeend','<div class="pager">'+(prev?'<a href="#'+prev.key+'">← '+esc(prev.title)+'</a>':'<a href="#5-requirements-catalog">Open catalog ↗</a>')+(next?'<a href="#'+next.key+'">'+esc(next.title)+' →</a>':'<a href="#'+root+'">Back to overview ↑</a>')+'</div>')
 if(hash!==ch.key){
   const anchor=$(hash),target=anchor?.closest('tr')||(anchor?.closest('p')||anchor)?.nextElementSibling
   const dest=anchor?.tagName==='A'?target:anchor
   if(dest){dest.classList.add('selected');dest.scrollIntoView({block:'start'})}
 }
}
function route(){
 if(!data)return
 const hash=location.hash.slice(1)||root
 const task=hash.startsWith('task/')?hash.slice(5):''
 if(!task)$('detail').close()
 active=hash;scope=Object.hasOwn(locations,hash)?locations[hash]:0
 const section=task||hash==='board'?'work':hash.startsWith('doc/')||hash==='docs'?'docs':'reader'
 for(const id of ['reader','work','docs'])$(id).classList.toggle('active',id===section)
 $('left').classList.remove('open')
 navigation()
 window.scrollTo(0,0)
 if(section==='work'){boardPage();if(task)inspect(task)}
 else if(section==='docs'){
   const k=hash.split('/')[1]||'readme'
   $('page').replaceChildren(parse(docs[Object.hasOwn(names,k)?k:'readme']))
 }else readerPage(scope,hash)
}
function inspect(key){
 const t=byKey.get(key)
 if(!t)return
 detailKey=key
 const show=k=>{const v=byKey.get(k)||byId.get(k);return v?'<p><button class="cardlink" data-key="'+v.key+'">'+esc(v.key+' · '+v.title)+'</button> · '+labels[v.column]+'</p>':''}
 const anchor=t.type==='standard'?'doc/adoption':t.key==='SEED'?root:t.anchor
 $('record').innerHTML='<div class="label">'+t.key+' / '+t.gate+' · '+t.type+'</div><h2>'+esc(t.title)+'</h2><span class="badge '+t.column+'">'+labels[t.column]+'</span> &nbsp; '+esc(t.priority)+' · '+esc(t.owner||'Unknown')+'<p>'+esc(t.description)+'</p><div class="label">Acceptance</div>'+t.acceptance.map(a=>'<p>'+esc(a)+'</p>').join('')+(t.decision?'<div class="label">Decision · '+esc(t.decision.outcome||'Open')+'</div><p>'+esc(t.decision.options.join(' / '))+'</p>':'')+'<div class="label">Evidence · '+esc(t.verification)+' · '+t.evidence+' references</div><p>'+esc(t.next)+'</p>'+(t.depends.length?'<div class="label">Prerequisites · '+t.waiting.length+' waiting</div>'+t.depends.map(show).join(''):'')+(t.related.length?'<div class="label">Related work</div>'+t.related.map(show).join(''):'')+'<p class="muted">'+esc(t.id)+'<br>'+esc(data.mode)+' · '+date(t.updated)+'</p><div class="actions"><a href="#'+anchor+'" id="source">Read source</a>'+external('https://github.com/'+docs.binding.repository+'/blob/'+docs.binding.branch+'/README.md#'+t.id,'GitHub task')+external((pages?'./board/':docs.binding.publicBoard)+'#'+t.key,'Board card')+(pages?'':external(docs.binding.live,'Live board'))+external('#task/'+t.key,'Task link')+'</div>'
 $('source').onclick=()=>{$('detail').close();if(location.hash==='#'+anchor)route()}
 if(!$('detail').open)$('detail').showModal()
 $('detail').scrollTop=0
}
async function refresh(initial=false){
 if(pending)return
 pending=true;$('refresh').disabled=true;$('mode').textContent='Checking…'
 try{
   if(!docs){docs=await get('/v1/docs');indexDoc()}
   const previous=data
   data=await get('/v1/board')
   byKey=new Map(data.tasks.map(t=>[t.key,t]));byId=new Map(data.tasks.map(t=>[t.id,t]))
   telemetry()
   if(!previous||initial)route()
   else{
     if($('rows'))showRows()
     if($('query').value)navigation()
     document.querySelectorAll('button.badge[data-key]').forEach(b=>b.outerHTML=badge(byKey.get(b.dataset.key)))
     if($('detail').open)inspect(detailKey)
   }
 }catch{
   if(data){data.mode='stale';data.error='Refresh failed. Displaying the last successful reading.';telemetry()}
   else{$('page').textContent='Unable to read this edition. Use the refresh button to retry.';$('mode').textContent='Offline'}
 }finally{pending=false;$('refresh').disabled=false}
}
$('query').oninput=navigation
$('refresh').onclick=()=>refresh()
$('menu').onclick=()=>$('left').classList.toggle('open')
$('nav').onclick=e=>{if(e.target.closest('a')){$('left').classList.remove('open');$('query').value='';navigation()}}
$('detail').onclose=()=>{if(location.hash.startsWith('#task/'))history.replaceState(null,'','#board')}
$('io').ontoggle=async()=>{if($('io').open)try{$('log').innerHTML=(await get('/v1/io')).slice(0,8).map(x=>'<p>'+esc(x.route)+'<br>'+date(x.time)+' · '+Math.round(x.bytes/1024)+' KiB · '+x.ms+' ms · '+esc(x.state)+'</p>').join('')}catch{$('log').textContent='Traffic unavailable'}}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-key]'),s=e.target.closest('[data-scope]')
 if(b)inspect(b.dataset.key)
 if(s){
   filters={...emptyFilters(),type:s.dataset.scope,status:s.dataset.status||''}
   if(location.hash==='#board'){boardPage();window.scrollTo(0,0)}
   else location.hash='board'
 }
})
document.addEventListener('keydown',e=>{
 if(e.key==='/'&&!['INPUT','SELECT'].includes(e.target.tagName)&&!$('detail').open){e.preventDefault();$('left').classList.add('open');$('query').focus()}
 if(e.key==='Escape')$('left').classList.remove('open')
})
window.addEventListener('hashchange',route)
refresh(true)
setInterval(()=>{if(!pages&&!document.hidden&&!$('detail').open)refresh()},60000)
