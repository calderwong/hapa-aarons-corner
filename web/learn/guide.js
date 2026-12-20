import {evaluate,budget,compareDOI} from './checker.js'

const $=id=>document.getElementById(id)
const node=(tag,text,cls)=>{
  const el=document.createElement(tag)
  if(text!==undefined) el.textContent=text
  if(cls)el.className=cls
  return el
}
const svgns='http://www.w3.org/2000/svg'
function drawBar(value){
  const svg=document.createElementNS(svgns,'svg')
  svg.setAttribute('viewBox','0 0 1000 20')
  svg.setAttribute('aria-hidden','true')
  svg.setAttribute('preserveAspectRatio','none')
  const bar=document.createElementNS(svgns,'rect')
  bar.setAttribute('width',String(value*1000))
  bar.setAttribute('height','20')
  svg.append(bar)
  return svg
}
function setupSearch(inputs,results){
  const get=id=>inputs.papers.find(p=>p.arxiv===id)
  const cite=p=>{
    const a=node('a',p.author+' ('+p.submitted.slice(0,4)+')')
    a.href='https://arxiv.org/abs/'+p.arxiv+'v'+p.version
    a.rel='noreferrer'
    a.target='_blank'
    return a
  }
  const lessons={
    july:'Cadieux scores 0.528552. Cherubim scores 0.440203. The top match is a different paper. Omit Cadieux and Cherubim moves to first with the very same score.',
    omitFirst:'Only the candidate list changed. The 2026 paper now ranks first with 0.440203. A reviewer who saw only the winner would miss the omission.',
    later:'Gressier and colleagues submitted their paper in August 2026. Adding this later work pushes Cherubim to third. To check an earlier decision, use only information available at the time.',
    exactTitle:'The exact paper title matches itself at 1.000000. This is a simple check on the search. It supplies no evidence about the BBC citation or score order.'
  }
  function setRun(key){
    for(const b of $('scenarios').querySelectorAll('button')) b.setAttribute('aria-pressed',String(b.dataset.run===key))
    $('queryLabel').textContent=key==='exactTitle'?'Query / paper title':'Query / public headline'
    $('query').textContent=key==='exactTitle'?get('2607.14326').title:inputs.query
    $('scores').replaceChildren(...results.rankings[key].map(({id,cosine},i)=>{
      const row=node('div',undefined,'rank'+(id==='2607.14326'?' match':''))
      const name=node('div')
      name.append((i+1)+'. ',cite(get(id)))
      if(id==='2607.14326')name.append(node('span',' DOI match','tag'))
      row.append(name,node('strong',cosine.toFixed(6)),drawBar(cosine))
      return row
    }))
    $('lesson').textContent=lessons[key]
  }
  $('revision').textContent=results.revision
  $('digest').textContent=results.sha256['model.safetensors']
  for(const paper of inputs.papers){
    const p=node('p')
    p.append(cite(paper),' · ',paper.title)
    $('papers').append(p)
  }
  setRun('july')
  for(const b of $('scenarios').querySelectorAll('button')) b.addEventListener('click',()=>setRun(b.dataset.run))
}
function bind(form,fn){
  form.addEventListener('submit',e=>e.preventDefault())
  form.addEventListener('input',fn)
  form.addEventListener('reset',()=>setTimeout(fn,0))
  fn()
}
bind($('conditions'),()=>{
  const result=evaluate(Object.fromEntries(new FormData($('conditions'))))
  $('outcome').textContent=result.title
  $('outcome').parentElement.classList.toggle('hold',!result.allowed)
  $('reasons').replaceChildren(...result.reasons.map(reason=>node('li',reason)))
  $('effect').textContent=result.effect
})

$('complete').addEventListener('click',()=>{
  const form=$('conditions')
  for(const [name,value] of Object.entries({identity:'same',order:'first',trace:'complete',grant:'active'}))form.elements[name].value=value
  form.dispatchEvent(new Event('input'))
})
function balance(){
  const values=Object.fromEntries(Array.from($('budget').querySelectorAll('input'),el=>[el.name,el.valueAsNumber]))
  const result=budget(values)
  $('split').classList.toggle('invisible',!result||result.net<0||!result.gross)
  $('amount').classList.toggle('short',!!result&&result.net<0)
  if(!result){
    $('amount').textContent='—'
    $('caption').textContent='Check the entries'
    $('equation').textContent=''
    $('budgetNote').textContent='Use whole units from 0 to 10,000 in all five fields.'
    return
  }
  const {gross,net,items}=result
  $('amount').textContent=Math.abs(net)
  $('caption').textContent=net<0?'unit shortfall':'units available for allocation'
  $('equation').textContent=[gross,...items.slice(0,4)].join(' − ')+' = '+String(net).replace('-','−')
  $('budgetNote').textContent=net<0?
    'No units can be allocated. The proposed commitments exceed receipts. Identify additional funding or revise the plan before making any payment.':
    net===0?'No surplus remains. There is nothing to allocate in this period.':
    'The green remainder could cover verified contributions. The split between contributors and operators remains open. Count each unit once.'
  if(net<0||!gross)return
  $('split').setAttribute('aria-label',items.map((v,i)=>v+' '+['refunded','costs','reserved','disputed','available'][i]).join(', '))
  let x=0
  for(const [i,rect] of Array.from($('split').children).entries()){
    rect.setAttribute('x',x)
    const w=1000*items[i]/gross
    rect.setAttribute('width',w)
    x+=w
  }
}
bind($('budget'),balance)
$('loss').addEventListener('click',()=>{
  $('budget').elements.gross.value='0'
  balance()
})
async function json(path){
  const response=await fetch(path)
  if(!response.ok)throw new Error('Unavailable study file')
  return response.json()
}
async function identifierStudy(){
  const data=await json('./record.json')
  const base=data.observable.notice.paperDOI
  for(const entry of data.identifierChecks)$('reference').add(new Option(entry.label,entry.key))
  function display(){
    const e=data.identifierChecks.find(x=>x.key===$('reference').value)
    const result=compareDOI(base,e.publicationDOI)
    $('comparison').textContent={equal:'Same publication DOI',distinct:'Different publication DOI',unknown:'Cannot establish a DOI match'}[result]
    $('referenceText').textContent=base+' ↔ '+(e.publicationDOI||'unverified citation')
    const url=new URL(e.source)
    if(url.protocol!=='https:')throw new Error('Invalid publication link')
    $('referenceLink').href=url.href
  }
  $('reference').addEventListener('change',display)
  display()
  $('idtest').hidden=false
}
identifierStudy().catch(()=>{$('idtest').hidden=true})
Promise.all([json('./inputs.json'),json('./results.json')])
  .then(args=>setupSearch(...args))
  .catch(()=>{
    $('scenarios').hidden=true
    $('scores').textContent='Stored measurements unavailable. See the links below for the exact files.'
  })

for(const figure of document.querySelectorAll('figure')){
  const path=figure.querySelector('[download]').getAttribute('href')
  const details=node('details',undefined,'steps screen')
  details.append(node('summary','Read the diagram as steps'))
  figure.append(details)
  details.addEventListener('toggle',async()=>{
    if(!details.open||details.children.length>1)return
    const list=node('ol')
    details.append(list)
    try{
      const {nodes}=await json(path)
      for(const {label,notes} of nodes){
        const step=node('li')
        step.append(node('strong',label.split('\\n')[1]+'. '),notes)
        list.append(step)
      }
    }catch{
      list.replaceWith(node('p','Step notes are unavailable. The full diagram and captions remain above.'))
    }
  })
}
// The desktop reader opens external sources in the system browser.
for(const a of document.links){
  if(a.protocol==='https:'&&a.origin!==location.origin){
    a.target='_blank'
    a.rel='noreferrer'
  }
}
// Page numbering and absolute public URLs also work in a saved PDF.
for(const [i,section] of [...document.querySelectorAll('.chapter')].entries()){
  const footer=node('div',undefined,'folio print')
  const a=node('a','Aaron’s Corner    /    Field guide    ·    20 Dec 2026')
  a.href='https://calderwong.github.io/hapa-aarons-corner/learn/#'+section.id
  footer.append(a,node('span',String(i+1).padStart(2,'0')+'    /    '+String(document.querySelectorAll('.chapter').length).padStart(2,'0')))
  section.append(footer)
}
