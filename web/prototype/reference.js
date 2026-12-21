'use strict'
const {versions,available,back,route}=interfaceLab
const el=id=>document.getElementById(id)
const params=new URLSearchParams(location.search)
const from=back(params.get('from'))
const version=versions.find(x=>x.v===params.get('v'))||versions[0]
const choices=available(version.v)
const supported=id=>choices.find(s=>s.id===id)
const current=()=>supported(location.hash.slice(1))||choices[0]
const target=el('back')
target.href='../#'+from
const key=from.replace(/^task\//,'').toUpperCase()
if(interfaceLab.related(key)||from.startsWith('task/'))target.textContent='← '+key
else if(from==='5-requirements-catalog')target.textContent='← Catalog'
else if(from==='interface-prototype'||from.startsWith('prototype-'))target.textContent='← Screen guide'
const guide=interfaceLab.guides.get(from)
if(guide){target.href=guide.href;target.textContent='← '+guide.label}
const select=el('edition')
const compact=matchMedia('(max-width:1090px)')
function options(){
  select.replaceChildren()
  for(const {v,title} of versions){
    select.add(new Option('v'+v+(compact.matches?'':' · '+title),v,false,v===version.v))
  }
}
options()
compact.addEventListener('change',options)
select.addEventListener('change',()=>{
  const id=available(select.value).some(s=>s.id===current().id)?current().id:'commons'
  location.href='./'+route(id,from,select.value)
})
window.addEventListener('pageshow',()=>{select.value=version.v})
el('terms').hidden=el('consent').hidden=version.v!=='0.5'
el('context').textContent='1 October 2026 · v'+version.v+' · '+version.title+'. Choose a starting screen below or continue inside the lab.'
const dialog=el('choices')
el('browse').onclick=()=>{dialog.showModal();dialog.scrollTop=0}
el('close').onclick=()=>dialog.close()
for(const group of new Set(choices.map(s=>s.group))){
  const title=document.createElement('h2')
  title.textContent=group
  const row=document.createElement('div')
  for(const s of choices.filter(s=>s.group===group)){
    const a=document.createElement('a')
    a.textContent=s.label
    a.href='#'+s.id
    a.addEventListener('click',e=>{
      if(e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
      dialog.close()
      if(a.hash===location.hash){e.preventDefault();openLab()}
    })
    row.append(a)
  }
  el('list').append(title,row)
}
function openLab(){
  const screen=current()
  const frame=document.createElement('iframe')
  frame.title='Aaron’s Corner · Interface Lab v'+version.v
  frame.sandbox='allow-scripts allow-downloads allow-forms allow-popups'
  frame.referrerPolicy='no-referrer'
  frame.src='./lab-'+version.v+'.html#'+screen.hash
  el('host').replaceChildren(frame)
  document.title=frame.title
}
window.addEventListener('hashchange',openLab)
openLab()
