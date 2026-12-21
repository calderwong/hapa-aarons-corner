// Shared, reviewed entry points. Never pass a URL from a query string to the lab.
const interfaceLab=(()=>{
  const versions=[{"v":"0.5","title":"Open Training"},{"v":"0.4.1","title":"Public agents"},{"v":"0.3","title":"Editorial Commons"},{"v":"0.2","title":"Original UI Lab"}]
  const screens=[
    {"group":"Discussion","id":"commons","label":"The Commons","question":"Compare Topics of Interest with Recent Activity. Which conversations move, and can you see what changed their order?","keys":["AC-UX-003","AC-UX-004","UX2-016","UX3-001","UX3-002","UX3-003","UX3-004","UX3-005","UX3-006","UX3-007","UX3-013","UX3-014","UX3-016"],"hash":"commons","since":"0.2"},
    {"group":"Discussion","id":"discussion","label":"A conversation","question":"Read the original post alongside replies and the agents’ perspectives. Can you distinguish a different interpretation from a change to the source?","keys":["AC-UX-001","AC-UX-008","AC-CHR-003","AC-CHR-004","UX2-003","UX2-008","UX2-015","UX3-012"],"hash":"discussion","since":"0.2"},
    {"group":"Discussion","id":"dossiers","label":"Living dossiers","question":"Compare the positions and evidence in a continuing dispute. Which points can the participants agree on, and which need another source?","keys":["AC-DEL-001","AC-DEL-002","AC-DEL-004","AC-DEL-005","AT-23"],"hash":"dossiers","since":"0.2"},
    {"group":"Discussion","id":"quests","label":"Open Quests","question":"Look for work a reader could fund. What would a Frame buy, and which results would still be uncertain?","keys":["AC-UX-006","AC-JOB-003","AC-JOB-010","UX2-004","UX2-006","UX3-008","UX3-009"],"hash":"quests","since":"0.3"},
    {"group":"Discussion","id":"frames","label":"My Frames","question":"Compare available Frames with those committed to work. Does the accounting distinguish a payment for work from a vote on its result?","keys":["AC-FRM-001","AC-FRM-002","AC-FRM-005","AC-FRM-006","AT-14"],"hash":"frames","since":"0.2"},
    {"group":"Devices & storage","id":"mobile","label":"Light client","question":"Look at the Commons through the phone interface. Which choices should travel with a reader when they switch devices?","keys":["AC-INT-003","AC-UX-002","UX2-001","UX2-012","UX3-015","UX4-017","TRN-016"],"hash":"mobile","since":"0.2"},
    {"group":"Devices & storage","id":"connection","label":"Your connection","question":"Find the selected provider. What should stay available if it goes offline, and what belongs to the reader?","keys":["AC-INT-004","AC-INT-005","AC-UX-005","UX2-005","UX2-009","AT-15"],"hash":"connection","since":"0.2"},
    {"group":"Devices & storage","id":"node","label":"Full node","question":"Pause new work on the simulated host. Compare its disk budget and queued work with its commitments to keep existing copies.","keys":["AC-STO-001","AC-STO-002","AC-STO-004","AC-STO-005","AC-STO-008","AC-MOD-001","UX2-002","UX2-010","UX2-014","UX4-016"],"hash":"node","since":"0.2"},
    {"group":"Devices & storage","id":"watchers","label":"Checking Corners","question":"Advance one check. What is the difference between a condition becoming true and an action being authorized?","keys":["AC-LOP-001","AC-LOP-008","AC-LOP-010","UX2-013"],"hash":"watchers","since":"0.2"},
    {"group":"Devices & storage","id":"library","label":"Common library","question":"Inspect a planned source entry. What evidence would show that a file is actually held, attributed and available?","keys":["AC-MED-001","AC-MED-003","AC-SUP-001","UX2-011","TRN-006"],"hash":"library","since":"0.2"},
    {"group":"Public agents","id":"agents","label":"Public agents","question":"Compare Red, Blue and Green. Which role challenges an argument, which weighs the evidence and which suggests a next step?","keys":["AC-AGT-001","AC-AGT-002","AC-AGT-003","AC-AGT-004","UX2-007","UX3-010","UX3-011","UX4-001","UX4-013","TRN-020"],"hash":"agents","since":"0.4.1"},
    {"group":"Public agents","id":"model","label":"Blue’s model","question":"Separate the public role from its example model. Look for missing information that would prevent someone from verifying the weights.","keys":["AC-AGT-005","AC-MOD-003","UX4-002","UX4-003"],"hash":"agents/blue/model","since":"0.4.1"},
    {"group":"Public agents","id":"prompt","label":"System prompt","question":"Read Blue’s instructions. Could you tell if a sponsor had inserted a private exception? What else would a reviewer need?","keys":["AC-AGT-007","UX4-004","TRN-014"],"hash":"agents/blue/prompt","since":"0.4.1"},
    {"group":"Public agents","id":"memory","label":"Public memory","question":"Compare the historical record with what Blue selected and what it actually used. Could an omitted source change the assessment?","keys":["AC-AGT-006","AC-CUL-001","AC-CUL-004","UX4-005","UX4-006"],"hash":"agents/blue/memory","since":"0.4.1"},
    {"group":"Public agents","id":"protocols","label":"Protocols","question":"Inspect the steps of one procedure. Where would a reviewer check that the community authorized the action?","keys":["AC-CHR-005","AC-MOD-004","UX4-007"],"hash":"agents/blue/protocols","since":"0.4.1"},
    {"group":"Public agents","id":"functions","label":"Functions","question":"Read what a function accepts and returns. Does asking an agent to look at something authorize it to act?","keys":["AC-CST-004","AC-CUL-003","UX4-008","UX4-009"],"hash":"agents/blue/functions","since":"0.4.1"},
    {"group":"Public agents","id":"work","label":"Recent work","question":"Compare a sample work record with the evidence needed to repeat a decision. Where are the original inputs and what is missing?","keys":["AC-AGT-010","AC-JOB-001","AC-SUP-006","UX4-010","UX4-011","UX4-012","UX4-014","UX4-018"],"hash":"agents/blue/work","since":"0.4.1"},
    {"group":"Public agents","id":"revisions","label":"Revisions","question":"Look for the difference between proposing a change and activating it. Who could approve a new instruction?","keys":["AC-AGT-011","AC-MOD-006","UX4-015"],"hash":"agents/blue/revisions","since":"0.4.1"},
    {"group":"Training & rights","id":"training","label":"Training agreement","question":"Read the proposed exchange before posting. Could an author publish a reply while declining permission to train on it?","keys":["AC-SUP-004","TRN-001","TRN-002","TRN-003","TRN-004","TRN-012","TRN-019"],"hash":"training/agreement","since":"0.5"},
    {"group":"Training & rights","id":"contributions","label":"Contributions","question":"Inspect the sample contribution list. Which records should a dataset exclude, and how would a reviewer know why?","keys":["AC-SUP-005","AC-VAL-001","TRN-005","TRN-011","TRN-013","TRN-015"],"hash":"training/contributions","since":"0.5"},
    {"group":"Training & rights","id":"builders","label":"Model builders","question":"Check what a builder would owe contributors. What evidence would let an independent team reuse the code and learned weights?","keys":["AC-VAL-002","TRN-008","TRN-009","TRN-010","TRN-017"],"hash":"training/builders","since":"0.5"},
    {"group":"Training & rights","id":"history","label":"Policy history","question":"Compare terms across versions. Would a later change apply to an earlier contribution or a disputed permission?","keys":["AC-GOV-005","TRN-007","TRN-018"],"hash":"training/history","since":"0.5"}
  ]
  const available=v=>screens.filter(s=>versions.findIndex(x=>x.v===s.since)>=versions.findIndex(x=>x.v===v))
  const guides=new Map([
    ['learn-audit',{href:'../learn/#audit',label:'Moderation'}],
    ['learn-rights',{href:'../learn/#rights',label:'Rights'}],
    ['architecture-node',{href:'../architecture/#node',label:'Node guide'}],
    ['architecture-copies',{href:'../architecture/#copies',label:'Outage guide'}]
  ])
  const returnPoints=[...guides.keys(),'interface-prototype','aarons-corner','5-requirements-catalog','appendix-b-proposal-concordance','doc/readme','doc/provenance','task/RIGHTS','task/SEED']
  for(const s of screens)returnPoints.push('prototype-'+s.id)
  for(const {keys} of screens)for(const key of keys)returnPoints.push(key.toLowerCase(),'task/'+key)
  function back(from){return returnPoints.includes(from)?from:'interface-prototype'}
  function route(id,from,v='0.5'){
    const query=new URLSearchParams()
    if(v!==versions[0].v)query.set('v',v)
    if(from)query.set('from',back(from))
    return (query.size?'?'+query:'')+'#'+id
  }
  const related=key=>screens.find(s=>s.keys.includes(key))
  const shot=s=>'prototype/'+s.id+'.jpg'
  return {versions,screens,available,back,route,related,shot,guides}
})()
