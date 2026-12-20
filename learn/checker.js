// Teaching logic only. These inputs describe checks that a real independent
// verifier would have to perform against records, grants and execution evidence.
const states={
  identity:{
    same:'The sources identify the same publication.',
    different:'The publications are distinct. They may share a subject.',
    unknown:'The underlying publication is unresolved.'
  },
  order:{
    first:'The complete record establishes a unique first crossing above 100.',
    boundary:'Exactly 100 does not clear a strict threshold above 100.',
    missing:'Without a score history we cannot establish the first crossing.',
    tie:'The record does not identify a unique first crossing.'
  },
  trace:{
    absent:'A public replay is unavailable.',
    complete:'The full public record agrees with an independent replay.',
    missing:'A missing retrieval result makes the public record incomplete.',
    weights:'The model files differ from the approved revision.',
    override:'A private override would bypass the agreed rule.'
  },
  grant:{
    none:'There is no delegated power for a Corner agent to act.',
    active:'The grant covers this view, operation, target and time.',
    expired:'There is no valid mandate for the event time.',
    wrong:'The requested operation exceeds the permitted scope.'
  }
}
const expected={identity:'same',order:'first',trace:'complete',grant:'active'}

export function evaluate(values){
  const errors=[],checks=[]
  for(const [field,options] of Object.entries(states)){
    const code=values[field]
    const known=typeof code==='string'&&Object.hasOwn(options,code)
    if(!known) errors.push('Missing or unrecognized check for '+field+'.')
    else if(code!==expected[field]) errors.push(options[code])
    else checks.push(options[code])
  }
  const allowed=!errors.length
  return {
    allowed,
    title:allowed?'Local fold eligible':values.identity==='different'?'Separate publications':'Withhold the fold',
    reasons:allowed?checks:errors,
    effect:allowed?
      'In this test, link the repeat to the first qualifying discussion. Keep the source accessible and publish a receipt with an appeal link.':
      'Leave the view unchanged. Record the attempted action and its result. No post is deleted.'
  }
}

export function budget(values){
  const entries=['gross','refund','cost','reserve','hold'].map(key=>values[key])
  if(entries.some(v=>!Number.isInteger(v)||v<0||v>10000)) return null
  const [gross,...deductions]=entries
  const net=deductions.reduce((total,v)=>total-v,gross)
  return {gross,net,items:[...deductions,Math.max(0,net)]}
}

// Compare the transcribed, bare publication identifiers in this teaching set.
// This is intentionally not a metadata resolver or a general work-identity test.
export function compareDOI(left,right){
  const valid=s=>typeof s==='string'&&/^10\.\d{4,9}\/\S+$/i.test(s)
  if(!valid(left)||!valid(right))return 'unknown'
  return left.toLowerCase()===right.toLowerCase()?'equal':'distinct'
}
