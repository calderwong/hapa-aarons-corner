// A guide can return to the public section that sent the reader. No external URL is accepted.
;(()=>{
  const from=new URLSearchParams(location.search).get('from')
  if(!from||!/^([a-z0-9-]{1,100}|doc\/(?:readme|benchmark)|task\/[A-Z0-9-]{2,24})$/.test(from))return
  const key=from.replace(/^task\//,'')
  const text=/^(?:ac|adr|at|ep)-/i.test(key)||from.startsWith('task/')?key.toUpperCase():
    /^(?:follow-a-reply|reply-)/.test(key)?'the walkthrough':from.startsWith('visual-')?'the example':'the requirements'
  const article=document.getElementById(location.hash.slice(1))
  const title=article?.matches('section.chapter')?article.querySelector('.wrap'):article
  const brand=document.querySelector('.mast .brand')
  if(brand)brand.href='../#'+from
  if(!title||!title.matches('div,section'))return
  const link=document.createElement('a')
  link.className='seedReturn screen'
  link.href='../#'+from
  link.textContent='← Back to '+text
  title.prepend(link)
})()
