// Assemble the same two comparison plates into a stand-alone, portable figure.
// Run from the project root. Pass --png to produce a 2x image in addition to SVG.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {createRequire} from 'node:module'
import {fileURLToPath} from 'node:url'

export function comparison(){
  const plate=(id,x)=>{
    const source=fs.readFileSync(new URL('../../web/architecture/'+id+'.svg',import.meta.url),'utf8')
    assert(source.includes('viewBox="0 0 560 410"'))
    return '<g transform="translate('+x+' 160)">'+source.slice(source.indexOf('<defs>'),source.lastIndexOf('</svg>'))
      .replaceAll('id="','id="'+id+'-').replaceAll('url(#','url(#'+id+'-')+'</g>'
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1224 844" width="1224" height="844" role="img" aria-labelledby="title desc">
<title id="title">Who keeps a reply online?</title>
<desc id="desc">On the left, one company controls both copies of reply R and the servers that deliver it. On the right, four people run the same app. Computers A and B both keep R, A and C keep P, and B and D keep E. The proposed design depends on surviving copies that other readers can find, fetch and verify.</desc>
<rect width="1224" height="844" fill="#fcfaf4"/>
<g fill="#103d35" font-family="Arial, sans-serif">
<g font-family="monospace" font-size="16" letter-spacing="1.6" font-weight="bold" fill="#a24419">
<text x="36" y="41">AARON’S CORNER   /   NETWORK ARCHITECTURE</text>
<text x="1188" text-anchor="end" y="41">PROPOSED DESIGN</text>
</g>
<text x="34" y="99" font-family="Georgia, serif" font-weight="bold" font-size="53" letter-spacing="-1.8">Who keeps a reply online?</text>
<text x="36" y="135" font-size="22">Both designs store two copies of the same reply, marked <tspan font-weight="bold" fill="#9b440e">R</tspan>. Who could serve it if the first host left?</text>
${plate('operator',36)}
${plate('peers',628)}
<g font-size="26" font-family="Georgia, serif" font-weight="bold" letter-spacing="-.5">
<text x="36" y="612">Centralized · one operator</text>
<text x="628" y="612">Decentralized · independent operators</text>
</g>
<g font-size="21">
<text x="36" y="648">The company routes requests and stores copies</text>
<text x="36" y="677">across its own systems. It can replace a failed</text>
<text x="36" y="706">machine. If it closes the service, readers may</text>
<text x="36" y="735">lose access to both copies at once.</text>
<text x="628" y="648">Each computer runs the app, keeps the shared</text>
<text x="628" y="677">rules and stores a share of the archive. If A leaves,</text>
<text x="628" y="706">B can serve R to C. C can check the reply and</text>
<text x="628" y="735">keep another copy for future readers.</text>
</g>
<rect x="36" y="766" width="1152" height="56" rx="12" fill="#e1ecde"/>
<text x="56" y="801" font-size="20" font-weight="bold">A reply stays available only while readers can find a surviving copy, retrieve it and verify it.</text>
</g>
</svg>\n`
}

if(process.argv[1]===fileURLToPath(import.meta.url)){
  const target='.runtime/architecture/comparison'
  fs.mkdirSync('.runtime/architecture',{recursive:true})
  const svg=comparison()
  fs.writeFileSync(target+'.svg',svg)
  if(process.argv.includes('--png')){
    const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_ROOT||'playwright')
    const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,env:{HOME:process.env.HOME,PATH:'/usr/bin:/bin',TMPDIR:process.env.TMPDIR||'/tmp'}})
    try{
      const p=await browser.newPage({viewport:{width:1224,height:844},deviceScaleFactor:2})
      await p.route('**/*',r=>r.abort())
      await p.setContent('<!doctype html><body style="margin:0">'+svg+'</body>')
      await p.evaluate(()=>document.fonts.ready)
      assert.equal(await p.locator('svg').count(),1)
      const overflow=await p.evaluate(()=>Array.from(document.querySelectorAll('svg>g>g>text')).filter(t=>{
        const r=t.getBoundingClientRect()
        return r.left<0||r.right>1190||(r.top>=580&&r.top<750&&r.left<610&&r.right>599)
      }).map(t=>t.textContent))
      assert.deepEqual(overflow,[],'Check text fit')
      await p.locator('svg').screenshot({path:target+'.png'})
    }finally{await browser.close()}
  }
  console.log('Review the generated figure in .runtime/architecture before copying to web/architecture.')
}
