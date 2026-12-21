// The core reader, not Markdown, chooses which local figures and controls it can render.
function createReading(docs,taskFor){
  const topics=docs.illustrations||[]
  const get=id=>topics.find(t=>t.id===id)
  const forTask=key=>topics.filter(t=>t.keys.includes(key))
  const node=(tag,cls,text)=>{
    const el=document.createElement(tag)
    if(cls)el.className=cls
    if(text!=null)el.textContent=text
    return el
  }
  const link=(href,text,cls)=>{
    const a=node('a',cls,text)
    a.href=href
    return a
  }
  const action=(name,fn)=>{
    const b=node('button','',name)
    b.type='button'
    b.addEventListener('click',fn)
    return b
  }
  const label=t=>t.guide==='learn'?'Open moderation':'Network architecture'
  const canonical=t=>docs.binding.pages+t.guide+'/#'+t.id
  const guideURL=(t,from)=>'./'+t.guide+'/?from='+encodeURIComponent(from)+'#'+t.id
  const full=(t,from,text)=>link(guideURL(t,from),text||'Open guide →','rg-guide')
  function localLink(url,from){
    if(!url.startsWith(docs.binding.pages))return null
    const path=url.slice(docs.binding.pages.length)
    if(typeof interfaceLab!=='undefined'&&path.startsWith('prototype/')){
      const u=new URL(url)
      const v=u.searchParams.get('v')||'0.5'
      const id=u.hash.slice(1)||'commons'
      if(u.pathname===new URL(docs.binding.pages+'prototype/').pathname&&
         interfaceLab.versions.some(x=>x.v===v)&&interfaceLab.available(v).some(s=>s.id===id)){
        return './prototype/'+interfaceLab.route(id,from,v)
      }
    }
    if(/^(learn|architecture)\/(?:#[a-z0-9-]+|[a-z-]+\.(?:pdf|svg|png))?$/.test(path)){
      const topic=topics.find(t=>canonical(t)===url)
      return topic?guideURL(topic,from):'./'+path
    }
    if(/^#(?:[a-z0-9-]+|task\/[A-Z0-9-]+)$/.test(path))return path
    return null
  }

  // A task badge continues to mean board state. These are navigation links only.
  function decisionPaths(item,keys){
    const paths=node('div','rg-objective')
    paths.setAttribute('aria-label','Examples for this open decision')
    for(const t of topics.filter(t=>keys.some(k=>t.keys.includes(k)))){
      paths.append(link('#visual-'+t.id,t.title+' →'))
    }
    if(paths.childElementCount)item.append(paths)
  }
  function reference(task){
    const href=task.anchor==='4-decisions-and-alternatives'?'#task/'+task.key:'#'+task.anchor
    const a=link(href,task.key,'rg-ref')
    a.title=task.title
    a.setAttribute('aria-label',task.key+' · '+task.title)
    return a
  }
  function trail(topic,skip){
    const row=node('div','rg-links')
    for(const id of topic.trail){
      const t=taskFor(id)
      if(!t||t.anchor===skip)continue
      row.append(reference(t))
    }
    return row
  }
  function narrowFigure(t){
    const panel=node('div','rg-phone')
    if(t.id==='compare'){
      for(const [file,title,caption] of [
        ['operator','One provider','The company can replace a failed machine. If the whole service closes, both copies of R can become unreachable.'],
        ['peers','Independent providers','A and B both keep R. If A goes offline, B can serve R directly. The reader can check that it is the same record.']
      ]){
        const img=node('img')
        img.src='./architecture/'+file+'.svg'
        img.loading='lazy'
        img.width=560
        img.height=410
        img.alt=file==='operator'?'One operator controls access to both copies of R.':'A and B keep R. A and C keep P. B and D keep E.'
        panel.append(img,node('strong','',title),node('p','',caption))
      }
    }else{
      const list=node('ol','rg-stages')
      const {stages}=t.picture
      for(const [index,{marker,title,caption,routes}] of stages.entries()){
        const item=node('li')
        const lead=node('div')
        const tag=/^\d+$/.test(marker)?String(+marker):marker
        lead.append(node('span','',tag),node('strong','',title))
        item.append(lead,node('span','',caption))
        const followers=routes.filter(([,end])=>routes.length>1||end!==stages[index+1]?.title)
        for(const [name,dest] of followers){
          item.append(node('small','',(name?name+' ':'')+'→ '+dest))
        }
        if(routes.length===1&&routes[0][1]===stages[index+1]?.title)item.classList.add('rg-continue')
        list.append(item)
      }
      panel.append(list)
    }
    const zoom=link('./'+t.picture.asset,'Open the full diagram ↗','rg-original')
    zoom.target='_blank'
    zoom.rel='noreferrer'
    panel.append(zoom)
    return panel
  }
  function illustration(t){
    const {asset,alt,width,height,notes}=t.picture
    const fig=node('figure','rg-figure')
    const url='./'+asset
    const a=link(url,'','rg-zoom')
    a.target='_blank'
    a.rel='noreferrer'
    a.title='Open full-size diagram in a new tab'
    const img=node('img')
    img.alt=alt
    img.width=width
    img.height=height
    img.loading='lazy'
    img.src=url
    a.append(img)
    fig.append(a)
    if(t.id==='compare'||t.picture.stages)fig.append(narrowFigure(t))
    if(alt){
      const describe=node('details','rg-notes')
      describe.append(node('summary','','Read the diagram in words'))
      const list=node('ul')
      if(!notes)list.append(node('li','',alt))
      for(const [title,description] of notes||[]){
        const li=node('li')
        li.append(node('strong','',title+'. '),description)
        list.append(li)
      }
      describe.append(list)
      fig.append(describe)
    }
    return fig
  }
  function makeSelector(names,chosen,draw){
    const menu=node('div','rg-options')
    menu.setAttribute('role','group')
    menu.setAttribute('aria-label','Compare conditions')
    const select=i=>{
      Array.from(menu.children).forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)))
      draw(i)
    }
    names.forEach((text,i)=>menu.append(action(text,()=>select(i))))
    select(chosen)
    return menu
  }
  function card(name,description){
    const el=node('div','rg-experiment')
    el.append(node('strong','rg-title',name),node('p','',description))
    return el
  }
  function output(){
    const el=node('div','rg-result')
    el.setAttribute('role','status')
    el.setAttribute('aria-atomic','true')
    return el
  }
  function explain(box,title,body,problem=false){
    box.classList.toggle('rg-warn',problem)
    box.replaceChildren(node('strong','',title),node('span','',body))
  }
  const pretty=n=>n.toLocaleString('en-US',{maximumFractionDigits:2})
  const loadFile=async(file)=>{
    const response=await fetch('./learn/'+file,{credentials:'omit',referrerPolicy:'no-referrer'})
    if(!response.ok)throw Error('Example unavailable')
    return new Uint8Array(await response.arrayBuffer())
  }
  const verifyFile=async(key)=>{
    const {files,verify}=await import('./architecture/model.js')
    const file=files.find(f=>f.key===key),bytes=await loadFile(file.file)
    if(!await verify(file,bytes))throw Error('Changed example')
    return JSON.parse(new TextDecoder().decode(bytes))
  }

  async function authority(){
    const {evaluate}=await import('./learn/checker.js')
    const box=card('Would this action be allowed?','Suppose a community keeps the first discussion of a paper whose score passes 100 and collapses later repeats. Assume the paper and score history are confirmed. Change one condition before the AI acts.')
    const out=output()
    const menu=makeSelector(['Complete record','Private override','Different weights','Missing result','Expired grant'],1,i=>{
      const states=['complete','override','weights','missing','complete']
      const result=evaluate({identity:'same',order:'first',trace:states[i],grant:i===4?'expired':'active'})
      explain(out,result.title,(result.allowed?'An independent replay agrees. ':result.reasons.join(' ')+' ')+result.effect,!result.allowed)
    })
    box.append(menu,out,node('p','rg-note','The exercise assumes the change is visible to the checker. A hidden input may escape detection. This makes no finding about a real moderator.'))
    return box
  }
  async function citations(){
    const {compareDOI}=await import('./learn/checker.js')
    const record=await verifyFile('R')
    const doi=record.observable.notice.paperDOI
    const box=card('Do the sources identify the same paper?','A DOI is a publication’s permanent identifier. The r/science notice points to '+doi+'. Compare that identifier with the saved public references.')
    const out=output()
    const menu=makeSelector(['BBC link','PubMed','Cherubim','Damiano'],0,i=>{
      const entry=record.identifierChecks[i]
      const status=compareDOI(doi,entry.publicationDOI)
      explain(out,{unknown:'The link alone cannot establish a match',equal:'The publication identifiers match',distinct:'The identifiers name distinct publications'}[status],
        entry.label+' · '+(entry.publicationDOI||'No independently verified DOI')+'. A match alone cannot establish which discussion qualified first.',status==='unknown')
    })
    const sources=node('div','rg-routes')
    for(const [href,title] of [
      [record.observable.notice.url,'Removal notice'],
      [record.observable.linkedDiscussion.url,'Linked discussion'],
      ['https://www.reddit.com/r/science/wiki/rules/','Community rules']
    ]){
      const a=link(href,title+' ↗')
      a.target='_blank'
      a.rel='noreferrer'
      sources.append(a)
    }
    box.append(menu,out,node('p','rg-note','A real notice with incomplete evidence. No misconduct is inferred.'),sources)
    return box
  }
  async function retrieval(){
    const [input,result]=await Promise.all([verifyFile('P'),verifyFile('E')])
    const box=card('What changes when a paper is missing?','The same model searched for the headline “'+input.query+'”. Compare saved runs with different papers available.')
    const out=output()
    const menu=makeSelector(['Original set','Omit top match','Add later paper'],0,i=>{
      const first=result.rankings[['july','omitFirst','later'][i]][0]
      const record=input.papers.find(p=>p.arxiv===first.id)
      explain(out,record.author+' · '+first.cosine.toFixed(6),record.title+'. Similarity is a clue. It cannot verify a citation or justify collapsing a post.')
    })
    box.append(menu,out,node('p','rg-note','Saved experiment. No model runs or public posts change here.'))
    return box
  }
  async function allocation(){
    const {budget}=await import('./learn/checker.js')
    const box=card('What survives a funding cut?','Allow 5 units for refunds, 15 for costs, 10 for reserves and 10 for disputed claims. Vary the receipts from an authorized service.')
    const out=output()
    const menu=makeSelector(['100 units','40 units','No receipts'],0,i=>{
      const gross=[100,40,0][i]
      const {net}=budget({gross,refund:5,cost:15,reserve:10,hold:10})
      explain(out,pretty(Math.abs(net))+(net<0?' units short':' units available'),gross+' received − 40 in obligations. A payment gives the buyer no right to select a moderator or suppress an objection.',net<0)
    })
    box.append(menu,out,node('p','rg-note','Illustrative units. A Frame is separate from a commercial payment.'))
    return box
  }


  async function space(){
    const {capacity}=await import('./architecture/model.js')
    const box=card('How far do four computers go?','Each has 10 GB. This example reserves 2 GB for common data and 1 GB for indexes and working space on every machine. Choose a target for each public record.')
    const out=output()
    const menu=makeSelector(['1 copy','2 copies','3 copies','5 copies'],1,i=>{
      const copies=[1,2,3,5][i]
      const {pool,unique}=capacity({hosts:4,common:2,overhead:1,copies})
      explain(out,unique?pretty(unique)+' GB of distinct records at most':'The target needs another host',
        unique?pool+' GB available ÷ '+copies+' '+(copies===1?'copy':'copies')+'. '+(copies===1?'A single failure could make a record unreachable.':'This assumes perfect placement on distinct computers.'):'Four hosts cannot provide five independent copies.',!unique)
    })
    box.append(menu,out)
    return box
  }
  async function forecast(){
    const {plan}=await import('./architecture/model.js')
    const box=card('Do extra copies arrive in time?','The parent post, appeal and reply each need two copies. One policy adjusts copies of the reply based on recent demand. The other aims for three. Both have four donated slots and the same budget.')
    const out=output()
    const menu=makeSelector(['Sudden rush','Steady rise','Quiet','No funding'],0,i=>{
      const params={trace:['burst','steady','quiet','burst'][i],funds:i===3?0:18}
      const adaptive=plan(params),fixed=plan({...params,fixed:3})
      out.replaceChildren(node('strong','',adaptive.reads+' requests over eight periods'))
      for(const [name,row] of [['Forecast',adaptive],['Target 3',fixed]]){
        const bar=node('div','rg-bar')
        const meter=node('progress')
        meter.max=row.reads
        meter.value=row.served
        meter.setAttribute('aria-label',name+' · '+row.served+' reads served')
        bar.append(node('b','',name),meter,node('span','',row.served+' served · '+row.reserved+' units'))
        out.append(bar)
      }
      out.append(node('span','',[
        'The forecast misses the first rush. Both policies serve the same number of requests. The forecast reserves '+(fixed.reserved-adaptive.reserved)+' fewer units.',
        'Adding copies helps as demand grows. The forecast still misses '+adaptive.missed+' reads.',
        'The two-copy minimum already handles all the requests.',
        'Four donated slots leave '+adaptive.floorGap+' required copies uncovered. Both plans miss '+adaptive.missed+' reads.'
      ][i]))
    })
    box.append(menu,out,node('p','rg-note','Illustrative demand and costs. Placement is instantaneous in this model.'))
    return box
  }
  async function custody(){
    const {Tabletop,files,verify}=await import('./architecture/model.js')
    const samples=new Map()
    for(const file of files){
      const bytes=await loadFile(file.file)
      if(!await verify(file,bytes))throw Error('Changed example')
      samples.set(file.key,bytes)
    }
    const box=card('Can the reader retrieve R?','R is a copy of the public r/science case record. A and B both hold it. Compare losing both hosts at once with copying R to C before B leaves.')
    const out=output()
    let turn=0
    async function run(i){
      const current=++turn
      const net=await Tabletop.open(f=>samples.get(f.key))
      if(i>0)await net.switch('A')
      if(i===2)await net.repair()
      if(i>=2)await net.switch('B')
      const result=await net.read('R')
      if(turn!==current)return
      const row=node('div','rg-hosts')
      for(const h of net.hosts){
        const has=h.copies.has('R')
        const computer=node('div',!h.online?'rg-offline':has?'rg-copy':'')
        computer.append(node('b','','Node '+h.name),node('span','',!h.online?'Offline':has?'Holds R':'No R'))
        row.append(computer)
      }
      explain(out,result.from?'Read R from '+result.from+' · '+pretty(result.bytes)+' bytes verified':'No reachable copy of R',
        ['Either A or B can answer. The reader verifies the file against its expected fingerprint.',
         'B is the only reachable source of R. This is the moment to arrange a replacement.',
         'B sent a verified copy to C before disconnecting. C can now answer without the original two holders.',
         'A fingerprint cannot restore a file. A holder may still return.'][i],!result.from)
      out.prepend(row)
    }
    const menu=makeSelector(['All online','A leaves','Repair, then lose B','Lose both first'],1,i=>{
      run(i).catch(()=>explain(out,'Cannot verify this transfer','Open the full exercise or reload to try again.',true))
    })
    box.append(menu,out,node('p','rg-note','Real bytes from the public moderation guide. Four hosts are simulated in this tab. Each choice starts with the same copies.'))
    return box
  }

  const demos={case:citations,search:retrieval,audit:authority,rules:authority,value:allocation,copies:custody,capacity:space,forecast}
  const prompts={case:'Compare the citations',search:'Change the search evidence',audit:'Test a private override',rules:'Check the agent’s authority',value:'Remove a buyer’s revenue',copies:'Take a host offline',capacity:'Adjust the copy target',forecast:'Compare two storage policies'}
  function experiment(t){
    const slot=node('div','rg-lab')
    const button=action(prompts[t.id]+' ↓',async()=>{
      const focus=document.activeElement===button
      button.disabled=true
      button.textContent='Opening example…'
      try{
        const content=await demos[t.id]()
        const active=document.activeElement
        slot.replaceChildren(content)
        if(focus&&slot.isConnected&&(active===button||active===document.body)){
          content.querySelector('[aria-pressed=true]')?.focus({preventScroll:true})
          const rect=content.getBoundingClientRect()
          if(rect.bottom>innerHeight||rect.top<80)content.scrollIntoView({block:'nearest'})
        }
      }catch{
        slot.replaceChildren(node('p','rg-note','Example unavailable or unverified. The requirement and guide remain available.'))
      }
    })
    button.className='rg-launch'
    slot.append(button)
    return slot
  }

  function subject(t,from,{heading=true,skip,links=true}={}){
    const article=node('section','rg-example rg-'+t.guide)
    article.dataset.topic=t.id
    article.setAttribute('aria-label',t.title)
    if(heading)article.append(node('div','rg-kicker',label(t)),node('h4','rg-question',t.title))
    article.append(node('p','rg-detail',t.detail))
    if(t.picture)article.append(illustration(t))
    if(demos[t.id])article.append(experiment(t))
    const foot=node('div','rg-bottom')
    foot.append(full(t,from,t.picture?'Read the walkthrough →':'Open the full example →'))
    if(links)foot.append(trail(t,skip))
    const step=steps.findIndex(s=>s[4]===t.id)
    if(step!==-1&&heading)foot.append(link('#'+stepId(step),'← Follow one reply · '+steps[step][0],'rg-resume'))
    article.append(foot)
    const related={copies:'case',audit:'case',case:'search',search:'rules',rules:'case',forecast:'repair',repair:'forecast',funding:'value',value:'funding',compare:'copies',node:'capacity'}
    const next=get(related[t.id])
    if(next&&heading){
      const more=node('div','rg-more')
      more.append(link('#visual-'+next.id,next.title+' →'))
      article.append(more)
    }
    return article
  }


  function demoLink(s,from,caption){
    const a=link('./prototype/'+interfaceLab.route(s.id,from),caption||'Prototype · '+s.label+' →','lab-link')
    a.title='Open a simulation of '+s.label+' in Interface Lab v0.5'
    return a
  }
  function screenGuide(title,anchor){
    const {screens,shot}=interfaceLab
    const intro=title.nextElementSibling
    const notice=intro?.nextElementSibling
    const image=notice?.nextElementSibling
    const table=image?.nextElementSibling
    if(!table?.matches('.scroll')||table.querySelectorAll('tbody tr').length!==screens.length)return
    let index=Math.max(0,screens.findIndex(s=>'prototype-'+s.id===anchor))
    const gallery=node('section','lab-gallery')
    gallery.setAttribute('aria-label','Saved interface screens')
    const select=node('select')
    select.setAttribute('aria-label','Choose a prototype screen')
    for(const group of new Set(screens.map(s=>s.group))){
      const options=node('optgroup')
      options.label=group
      for(const s of screens.filter(s=>s.group===group))options.append(new Option(s.label,s.id))
      select.append(options)
    }
    const controls=node('div','lab-controls')
    const progress=node('span')
    const previous=action('←',()=>choose(index-1))
    const next=action('→',()=>choose(index+1))
    previous.setAttribute('aria-label','Previous screen')
    next.setAttribute('aria-label','Next screen')
    controls.append(select,progress,previous,next)
    const preview=node('div','lab-preview')
    const prompt=node('div','lab-question')
    prompt.setAttribute('aria-live','polite')
    const references=node('div','rg-links')
    const context=node('details','lab-note')
    context.append(node('summary','','How to use this reference'),intro,notice)
    gallery.append(controls,preview,prompt,node('span','lab-caption','Compare with the draft'),references,context)
    image.remove()
    table.replaceWith(gallery)
    function choose(n,remember=true){
      index=(n+screens.length)%screens.length
      const s=screens[index],id='prototype-'+s.id
      select.value=s.id
      progress.textContent=(index+1)+' / '+screens.length
      gallery.id=id
      if(remember)history.replaceState(null,'','#'+id)
      const screen=demoLink(s,id,'')
      screen.className='lab-screenshot'
      const img=node('img')
      img.alt='Open the interactive '+s.label+' screen. Preview from Interface Lab v0.5.'
      img.width=s.id==='mobile'?390:1280
      img.height=s.id==='mobile'?844:832
      img.src='./'+shot(s)
      screen.replaceChildren(img)
      preview.replaceChildren(screen)
      const open=demoLink(s,id,'Try this screen →')
      open.className='lab-open'
      prompt.replaceChildren(node('span','lab-caption',s.group+' · v0.5 simulation'),node('p','',s.question),open)
      references.replaceChildren(...s.keys.map(taskFor).filter(Boolean).map(reference))
    }
    select.onchange=()=>choose(screens.findIndex(s=>s.id===select.value))
    choose(index,false)
  }
  function connectLab(article,anchor){
    if(typeof interfaceLab==='undefined')return
    const title=article.querySelector('#interface-prototype')
    if(title)screenGuide(title,anchor)
    const catalog=article.querySelector('[id="5-requirements-catalog"]')
    if(catalog){
      const p=catalog.nextElementSibling
      if(p?.querySelector('strong')?.textContent==='Try the prototype.'){
        const promo=node('div','lab-promo')
        const thumb=demoLink(interfaceLab.screens[0],catalog.id)
        thumb.className='lab-thumb'
        const img=node('img')
        img.alt='Open the prototype Commons'
        img.src='./prototype/commons.jpg'
        img.width=1280
        img.height=832
        thumb.replaceChildren(img)
        p.replaceWith(promo)
        promo.append(thumb,p)
      }
    }
    for(const item of article.querySelectorAll('[data-ref]')){
      const key=item.dataset.ref
      const s=interfaceLab.related(key)
      if(!s)continue
      const spot=item.matches('tr')?item.lastElementChild:item
      spot.append(demoLink(s,key.toLowerCase()))
    }
  }
  function nearby(t){
    const nav=node('div','rg-near')
    nav.append(node('span','rg-kicker','Explore this task'))
    const screen=typeof interfaceLab!=='undefined'&&interfaceLab.related(t.key)
    if(screen)nav.append(demoLink(screen,'task/'+t.key))
    for(const topic of forTask(t.key))nav.append(full(topic,'task/'+t.key,topic.title+' →'))
    return nav
  }
  function sectionPaths(key){
    const az={
      BEN:['teams','forecast'],MOD:['openness','copies','audit'],VAL:['rights','funding','value'],
      STO:['capacity','repair','forecast'],INT:['compare','node','journey'],CHR:['case','rules','checks'],
      AGT:['audit','search'],GOV:['changes','checks'],SUP:['rights','value']
    }
    const labels={teams:'Compare releases',forecast:'Test a forecast',openness:'Compare views',copies:'Try an outage',audit:'Test for favoritism',rights:'Trace permission',funding:'Storage incentives',value:'Balance a budget',case:'Read an actual notice',rules:'Check authority',checks:'Compare treatment',capacity:'Budget disk space',repair:'Prioritize repairs',node:'Inside a node',journey:'Trace a reply',compare:'Compare architectures',search:'Change the evidence',changes:'Review an update'}
    const host=node('div','rg-objective')
    if(Object.hasOwn(az,key))for(const id of az[key])if(get(id))host.append(link('#visual-'+id,labels[id]+'\u00a0→'))
    return host
  }
  function attachRecord(title,anchor){
    const key=title.dataset.ref
    const related=forTask(key)
    if(!related.length)return
    const prefer={
      'AC-MOD-001':'copies','AC-MOD-003':'audit','AC-MOD-004':'rules','AC-MOD-005':'checks',
      'AC-STO-003':'forecast','AC-STO-002':'compare','AC-CHR-005':'rules',
      'AT-01':'copies','AT-05':'capacity','AT-14':'audit','AT-35':'rules','AT-38':'value'
    }
    const first=related.find(t=>t.id===prefer[key])||related[0]
    const from=key.toLowerCase()
    const details=node('details','rg-supplement')
    details.dataset.for=key
    const summary=node('summary')
    summary.append(node('span','','Explore'),node('strong','',first.title))
    details.append(summary)
    function reveal(){
      if(details.childElementCount>1)return
      const content=subject(first,from,{heading:false,skip:from})
      const next=related.filter(t=>t!==first)
      if(next.length){
        const more=node('div','rg-more')
        for(const t of next)more.append(link('#visual-'+t.id,t.title+' →'))
        content.append(more)
      }
      details.append(content)
    }
    details.addEventListener('toggle',()=>{if(details.open)reveal()})
    if(anchor===from){reveal();details.open=true}
    // Never insert between the stable ID, obligation and its verification wording.
    let end=title
    while(end.nextElementSibling?.matches('p:not(:has(a[id]))')&&!end.nextElementSibling.querySelector('a[href="#5-requirements-catalog"]')){
      end=end.nextElementSibling
    }
    end.after(details)
  }

  let compact=false
  function chapterOptions(article,count){
    const tools=node('div','rg-tools')
    const button=action('',()=>{
      compact=!compact
      render()
    })
    function render(){
      article.classList.toggle('rg-compact',compact)
      button.textContent=compact?'Show full examples':'Show questions only'
      button.setAttribute('aria-expanded',String(!compact))
    }
    render()
    tools.append(node('span','',count+' examples in this chapter'),button,link('#illustrated-reading-paths','All questions →'))
    article.querySelector('h2')?.after(tools)
  }
  function decorate(article,anchor){
    connectLab(article,anchor)
    const quotes=article.querySelectorAll('blockquote')
    for(const q of quotes){
      const t=topics.find(t=>t.title===q.querySelector('strong a')?.textContent)
      if(!t)continue
      const id='visual-'+t.id
      const card=subject(t,id)
      card.id=id
      card.append(link('#'+id,t.title+' →','rg-tease'))
      q.replaceWith(card)
    }
    const count=article.querySelectorAll('section.rg-example[id]').length
    if(count>1)chapterOptions(article,count)
    for(const h of article.querySelectorAll('h4[data-ref]'))attachRecord(h,anchor)
    for(const h of article.querySelectorAll('h3[id]')){
      const key=h.textContent.split(' ')[0]
      const paths=sectionPaths(key)
      if(paths.childElementCount)h.after(paths)
    }
    if(article.querySelector('#development-objectives')){
      for(const cell of article.querySelectorAll('tr td:first-child')){
        const heading=cell.querySelector('a[href^="#"]')
        const key=heading?.textContent.split(' ')[0]
        if(!['BEN','MOD','VAL'].includes(key))continue
        const table=cell.closest('table')
        table.classList.add('rg-objective-table')
        const cells=Array.from(cell.parentElement.cells)
        for(const [i,entry] of cells.entries())entry.dataset.label=table.tHead.rows[0].cells[i].textContent
        cells[1].append(sectionPaths(key))
      }
    }
    const directory=article.querySelector('#illustrated-reading-paths')
    if(directory&&topics.length){
      const table=directory.nextElementSibling?.nextElementSibling
      if(table?.matches('.scroll')){
        const grid=node('div','rg-directory')
        for(const [guide,title] of [['learn','Moderation, rights and accountability'],['architecture','Architecture, storage and incentives']]){
          const group=node('div')
          group.append(node('h4','rg-title',title))
          for(const t of topics.filter(t=>t.guide===guide)){
            const item=node('details','rg-index-row')
            const question=node('summary','',t.title)
            const links=node('div','rg-links')
            for(const key of t.keys){
              const task=taskFor(key)
              if(task)links.append(reference(task))
            }
            const routes=node('div','rg-routes')
            routes.append(link('#visual-'+t.id,'See in chapter →'),full(t,'illustrated-reading-paths','Full guide →'))
            item.append(question,node('p','',t.detail),routes,links)
            group.append(item)
          }
          grid.append(group)
        }
        table.replaceWith(grid)
      }
    }
  }
  const steps=[
    ['Original','Which words did you publish?','Your signed reply identifies the post you answered. Readers can compare the original thread with the version shown under their community’s rules, called its charter.','openness','openness','AC-CHR-003','AT-03'],
    ['Availability','Who still has a copy?','Two independent computers, A and B, both keep the reply marked R. If A disconnects, B can send the same reply. A reader can verify it and keep another copy.','node','copies','AC-MOD-001','AT-01'],
    ['Moderation','Did the AI follow the agreed rule?','An independent computer checks the charter, the agent’s public memory and the exact model weights used. A sponsor has no power to add a private exception. Auditors can look for undisclosed inputs and compare how the agent treats critics and supporters.',null,'audit','AC-MOD-004','AT-35'],
    ['Appeal','Who can put the reply back?','A reviewer needs the original and the complete decision record. If an appeal succeeds, the reply returns to its place in that view. Both decisions stay linked. The community still has to decide who may hear appeals.',null,'checks','AC-CHR-004','AT-36']
  ]
  const stepId=i=>i===0?'follow-a-reply':'reply-'+steps[i][0].toLowerCase()
  const storyIndex=anchor=>steps.findIndex((_,i)=>stepId(i)===anchor)
  function reviewFile(appeal){
    const file=node('div','rg-appeal')
    const records=node('ol')
    const entries=appeal?[
      ['ac-mod-001','Retrieve the original','Signed reply and parent from a second host'],
      ['ac-mod-003','Reconstruct the action','Charter, model, memory and decision'],
      ['ac-chr-004','Record the challenge','Evidence, reviewer and outcome']
    ]:[
      ['ac-mod-002','Find the rule','Who granted authority and for how long?'],
      ['ac-mod-003','Inspect the agent','Which weights, memory and inputs shaped the decision?'],
      ['ac-mod-004','Check the action','Withhold enforcement if the evidence is incomplete']
    ]
    for(const [id,name,detail] of entries){
      const item=node('li')
      const a=link('#'+id,name+' →')
      item.append(a,node('span','',detail))
      records.append(item)
    }
    file.append(node('div','rg-kicker',appeal?'What a reviewer needs':'Before the view can change'),records)
    file.append(appeal?link('#task/APPEAL','Open decision · Review authority →'):link('#visual-rules','See the full decision flow →'))
    return file
  }
  function walkthrough(anchor){
    if(!steps.every(s=>get(s[4])&&(!s[3]||get(s[3])?.picture)))return document.createDocumentFragment()
    const area=node('section','rg-walk')
    area.id='follow-a-reply'
    const inner=node('div','rg-story-body')
    inner.setAttribute('aria-live','polite')
    const menu=makeSelector(steps.map(([name],i)=>(i+1)+' · '+name),Math.max(0,storyIndex(anchor)),i=>{
      const [,title,copy,picture,guide,key,test]=steps[i]
      const t=get(guide)
      const words=node('div','rg-story-words')
      words.append(node('h3','',title),node('p','',copy))
      const route=node('div','rg-routes')
      route.append(link('#visual-'+guide,demos[guide]?'Try it in the reader →':'Explore in the reader →'),full(t,stepId(i),'Full guide →'))
      const refs=node('div','rg-links')
      for(const id of [key,test]){
        const task=taskFor(id)
        if(task)refs.append(reference(task))
      }
      words.append(route,refs)
      inner.replaceChildren(picture?illustration(get(picture)):reviewFile(i===3),words)
      area.dataset.step=String(i+1)
      if(area.isConnected)history.replaceState(null,'','#'+stepId(i))
    })
    menu.setAttribute('aria-label','Follow the reply through the proposed town hall')
    area.append(node('div','rg-kicker','Follow one reply · Proposed journey'),
      node('h2','','What protects a public discussion?'),
      node('p','rg-intro','People and AI agents should be free to discuss a subject under rules they understand and agree to. Imagine you criticize a sponsor. An AI moderator collapses your reply. Then the first computer holding it goes offline. How could you check what happened and challenge it?'),
      menu,inner)
    return area
  }

  function index(chapter,locations,i){
    for(const t of topics)if(chapter.includes('> **['+t.title+']('+canonical(t)+')**'))locations['visual-'+t.id]=i
    if(typeof interfaceLab!=='undefined'&&chapter.includes('### Interface prototype\n'))for(const s of interfaceLab.screens)locations['prototype-'+s.id]=i
    if(i===0)steps.forEach((_,n)=>{locations[stepId(n)]=0})
  }
  function search(q){
    const aliases={copies:'availability outage offline replica repair failover',audit:'bribery sponsor influence capture favoritism override bias weights memory',case:'reddit subreddit science doi notice',search:'model retrieval ranking paper',forecast:'economics demand cost budget upvote popular',rules:'mandate moderator charter bot authorization proof',compare:'centralized decentralized shard company database',checks:'bias biased bribery challenge appeal fairness',node:'hardware desktop phone light client',openness:'fold original charter disclosure censorship',funding:'storage service economics incentives reward frames'}
    return topics.filter(t=>[t.title,t.detail,label(t),aliases[t.id]||'',...t.keys].join(' ').toLowerCase().includes(q)).slice(0,5)
  }
  return {walkthrough,index,search,decorate,forTask,nearby,sectionPaths,localLink,storyIndex,decisionPaths}
}
