// The only additions inside the recovered lab are a volatile storage adapter,
// entry points for existing views, a phone layout fix and a policy for inline assets.
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'

export const editions=[
  {
    "v": "0.5",
    "name": "Aarons_Corner_Open_Training_Lab_v0.5.html",
    "sha": "523073d83086957479cd4ba7b5c5a0003c36fe5ade73917fd6e88845e59b5957",
    "title": "Open Training"
  },
  {
    "v": "0.4.1",
    "name": "Aarons_Corner_Agent_Transparency_Lab_v0.4.1.html",
    "sha": "c534c06d24ee162a6822c6566f770e64a4802128e8989a2180f6b8eb793c5e6a",
    "title": "Public agents"
  },
  {
    "v": "0.3",
    "name": "Aarons_Corner_UI_Lab_Phase_2.html",
    "sha": "03887bf0d7a089ee54011d0bdf8ea01749eedf2b352dde7416d97baeb7b2a2c1",
    "title": "Editorial Commons"
  },
  {
    "v": "0.2",
    "name": "Aarons_Corner_UI_Lab.html",
    "sha": "7a81382a992670f7ee73915279b0508ad68d1d5ba31aa426d901a8bd27c52710",
    "title": "Original UI Lab"
  }
]

const storage=`// Project Seed reference. All edits live in this in-memory scenario.
const referenceStorage={getItem(){return null},setItem(){throw new Error('Memory-only reference')}};
`
const landing=`// Project Seed links enter existing screens. No action, submission or grant is simulated on entry.
persist=false;
{
 const entry=location.hash.slice(1);
 if(['frames','dossiers','connection','watchers','library'].includes(entry))ui.route=entry;
 if(entry==='discussion'){ui.route='thread';ui.postId='p2';}
 if(entry==='mobile')ui.mode='light';
 if(entry==='node'){ui.mode='full';ui.route='node';}
 if(entry==='quests'&&'feed' in ui)ui.feed='quests';
}
`
const narrow=`<style>
/* Keep desktop controls reachable when opening a Full Node link on a phone. */
@media(max-width:719px){
  body:not(.light-mode) .app-header{padding:0 12px;gap:6px;height:66px}
  body:not(.light-mode) .editorial-brand{font-size:clamp(15px,4.7vw,23px);letter-spacing:-.6px}
  body:not(.light-mode) .header-end{gap:1px}
  body:not(.light-mode) .header-end .icon-btn{width:clamp(30px,9vw,40px);height:40px}
  body:not(.light-mode) .page-heading{flex-wrap:wrap;align-items:flex-start}
  body:not(.light-mode) .page-heading h1{font-size:clamp(28px,8.8vw,41px)}
  body:not(.light-mode) .metric-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
}
</style>`
const hash=(text,encoding='hex')=>createHash('sha256').update(text).digest(encoding)
const marker='<meta charset="utf-8">'
function policy(html){
  const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>"'sha256-"+hash(m[1],'base64')+"'")
  assert([2,3].includes(scripts.length))
  return '<meta name="referrer" content="no-referrer"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src '+scripts.join(' ')+'; style-src \'unsafe-inline\'; img-src data:; connect-src \'none\'; base-uri \'none\'; form-action \'none\'">'
}

export function reviewedLab(source,edition){
  assert.equal(hash(source),edition.sha)
  const body=source.replaceAll('localStorage.','referenceStorage.')
    .replaceAll(/\bp\.local\b/g,"p['local']")
    .replace('const STORE=',storage+'const STORE=')
    .replace('\nrender();\n','\n'+landing+'render();\n')
  return body.replace(marker,marker+policy(body)).replace('</head>',narrow+'</head>')
}

// Reverse every transformation and check against the original file hash.
// Never write the private source directory or a session export into the site.
export function verifyLab(html,edition){
  const body=html.replace(marker+policy(html),marker)
  const original=body.replace(storage,'').replace(landing,'').replace(narrow,'')
    .replaceAll('referenceStorage.','localStorage.').replaceAll("p['local']",'p.local')
  assert.equal(hash(original),edition.sha,edition.name)
  assert.equal(hash(html),hash(reviewedLab(original,edition)),edition.v)
  assert(!/\blocalStorage\b|\bsessionStorage\b|navigator\.serviceWorker|\bfetch\(|\bXMLHttpRequest\b|\bWebSocket\b|<iframe\b|<script\s|\son\w+=/i.test(html))
  return true
}
