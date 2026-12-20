'use strict'
const $=id=>document.getElementById(id)
const states={backlog:'Backlog',ready:'Ready',in_progress:'In progress',review:'In review',blocked:'Blocked',done:'Done'}
const add=(parent,tag,cls,content)=>{
 const el=document.createElement(tag)
 el.className=cls
 el.textContent=content
 parent.append(el)
 return el
}
async function start(){
 const r=await fetch('../tasks.json',{cache:'no-cache'})
 if(!r.ok)throw Error('No board')
 const {tasks,checked,verified,objectives}=await r.json()
 $('status').textContent='Read-only snapshot · '+new Date(checked).toLocaleString()+' · '+verified+' of '+tasks.filter(t=>t.vt).length+' requirements verified'
 for(const o of objectives)$('objective').add(new Option(o.name,o.code))
 for(const key of ['type','gate']){
   for(const v of [...new Set(tasks.map(t=>t[key]))].sort())$(key).add(new Option(v[0].toUpperCase()+v.slice(1),v))
 }
 for(const [k,name] of Object.entries(states))$('state').add(new Option(name,k))
 function render(){
   const query=$('query').value.trim().toLowerCase()
   const filtered=tasks.filter(t=>(!$('objective').value||t.objective===$('objective').value)&&(!$('type').value||t.type===$('type').value)&&(!$('gate').value||t.gate===$('gate').value)&&(!$('state').value||t.column===$('state').value)&&(!query||[t.title,t.id,t.key,t.vt,t.description,...t.acceptance].join(' ').toLowerCase().includes(query)))
   $('count').textContent=filtered.length+' of '+tasks.length+' tasks'
   $('lanes').replaceChildren()
   if(!filtered.length){add($('lanes'),'p','empty','No matches. Reset the filters or try another ID.');return}
   for(const [k,name] of Object.entries(states)){
     if($('state').value&&$('state').value!==k)continue
     const set=filtered.filter(t=>t.column===k)
     const lane=add($('lanes'),'section','lane','')
     const heading=add(lane,'h2','','')
     add(heading,'span','badge '+k,name)
     add(heading,'span','total',set.length)
     if(!set.length)add(lane,'p','empty','No tasks')
     for(const t of set){
       const card=add(lane,'a','task','')
       card.id=t.key
       card.href='../#task/'+t.key
       add(card,'span','key',t.key+' · '+t.gate+' · '+t.type)
       add(card,'strong','',t.title)
       add(card,'span','foot',t.waiting.length?t.waiting.length+' prerequisites pending':(t.owner||'Unassigned')+' · '+t.priority)
     }
   }
 }
 function jump(){
   for(const k of ['type','gate','query','state','objective'])$(k).value=''
   const group=objectives.find(o=>location.hash==='#objective/'+o.code)
   if(group)$('objective').value=group.code
   render()
   const card=$(location.hash.slice(1))
   if(card?.classList.contains('task')){card.classList.add("selected");card.focus({preventScroll:true});card.scrollIntoView({block:'center',inline:'center'})}
 }
 for(const k of ['type','gate','query','state','objective'])$(k).oninput=()=>{history.replaceState(null,'',$('objective').value?'#objective/'+$('objective').value:location.pathname);render()}
 $('clear').onclick=()=>{history.replaceState(null,'',location.pathname);jump()}
 window.addEventListener('hashchange',jump)
 jump()
}
start().catch(()=>{$('status').textContent='The board snapshot is unavailable. Open the source board below or reload.'})
