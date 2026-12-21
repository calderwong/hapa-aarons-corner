// Two independent teaching exercises. Neither speaks a peer protocol or pays anyone.
// Change this manifest only after reviewing the source objects in web/learn.
export const files=[
  {key:'R',file:'record.json',label:'Case record',size:5066,hash:'09ac908dacbdecaec9f4e7333ffa0918dd7a6a28e8f593f0833538820459c045'},
  {key:'P',file:'inputs.json',label:'Paper list',size:1346,hash:'4a0f932cfc0445bbc9fd333fa9d205b5de508a92538f5e056008191fd8e96eb2'},
  {key:'E',file:'results.json',label:'Experiment',size:2995,hash:'6bc239f3a2b597499aa521e8d293fe29ff08cd667e931f7aff71d155b3637a24'}
]
export const layout={A:'RP',B:'RE',C:'P',D:'E'}
export const target=2
export const bytesLimit=9000

export async function verify(file,bytes){
  if(!(bytes instanceof Uint8Array)||bytes.byteLength!==file.size)return false
  const digest=new Uint8Array(await globalThis.crypto.subtle.digest('SHA-256',bytes))
  return Array.from(digest,x=>x.toString(16).padStart(2,'0')).join('')===file.hash
}

export class Tabletop{
  static async open(read){
    const book=new Tabletop()
    book.round=0
    book.hosts=Object.entries(layout).map(([name])=>({name,online:true,copies:new Map()}))
    for(const file of files){
      const raw=await read(file)
      if(!await verify(file,raw))throw Error('Unverified example file')
      for(const h of book.hosts)if(layout[h.name].includes(file.key)){
        h.copies.set(file.key,{bytes:Uint8Array.from(raw),last:0})
      }
    }
    // Only the four simulated hosts retain the working copies.
    await book.check()
    return book
  }
  used(host){return [...host.copies.values()].reduce((n,v)=>n+v.bytes.length,0)}
  available(key){
    return this.hosts.filter(h=>h.online&&h.copies.get(key)?.last===this.round)
  }
  room(file){
    return this.hosts.filter(h=>h.online&&!h.copies.has(file.key)&&h.copies.size<2&&this.used(h)+file.size<=bytesLimit)
  }
  async check(){
    this.round++
    for(const host of this.hosts)if(host.online){
      for(const f of files){
        const c=host.copies.get(f.key)
        if(c&&await verify(f,c.bytes))c.last=this.round
      }
    }
  }
  async switch(name){
    const host=this.hosts.find(h=>h.name===name)
    if(!host)throw Error('Unknown host')
    host.online=!host.online
    await this.check()
    return host.online
  }
  async read(key,damage=false){
    const f=files.find(f=>f.key===key)
    if(!f)throw Error('Unknown object')
    const failed=[]
    for(const host of this.available(key)){
      const response=host.copies.get(key).bytes.slice()
      if(damage&&failed.length===0)response[0]^=1
      if(await verify(f,response))return {from:host.name,bytes:response.length,failed}
      failed.push(host.name)
    }
    return {from:null,bytes:0,failed}
  }
  async repair(){
    await this.check()
    const moved=[]
    // Prefer constrained placements. Only a verified, reachable source can be read.
    for(let i=0;i<files.length*target;i++){
      const candidates=files.filter(f=>{
        const n=this.available(f.key).length
        return n>0&&n<target&&this.room(f).length>0
      }).sort((a,b)=>this.room(a).length-this.room(b).length)
      const f=candidates[0]
      if(!f)break
      const src=this.available(f.key)[0],dest=this.room(f)[0]
      const bytes=src.copies.get(f.key).bytes.slice()
      if(!await verify(f,bytes))throw Error('Replication failed')
      dest.copies.set(f.key,{bytes,last:this.round})
      moved.push({key:f.key,from:src.name,to:dest.name,bytes:f.size})
    }
    return moved
  }
}

// A small deterministic planning model. These constants are hypotheses, not defaults.
// Six willing hosts can each offer two slots. One host can hold at most one copy of
// an item. Three distinct items each need two copies before the reply gets extras.
export const traces={
  burst:[10,15,50,50,24,10,10,10],
  steady:[10,15,20,25,30,35,40,45],
  quiet:[8,5,6,3,5,2,3,4]
}
export function plan({hosts=6,funds=18,ask=3,boost=false,trace='burst',fixed=0}={}){
  if(!Number.isInteger(hosts)||hosts<1||hosts>6||!Number.isInteger(funds)||funds<0||funds>32||
    !Number.isInteger(ask)||ask<1||ask>6||!Object.hasOwn(traces,trace)||
    typeof boost!=='boolean'||![0,2,3].includes(fixed))throw Error('Invalid planning inputs')
  const slots=Math.min(hosts*2,4+Math.floor(funds/ask))
  const parent=Number(slots>=1)+Number(slots>=4)
  const appeal=Number(slots>=2)+Number(slots>=5)
  const history=[10,10]
  const rows=traces[trace].map((reads,i)=>{
    const forecast=Math.round((history.at(-2)+2*history.at(-1))/3)
    const wanted=fixed||Math.min(6,Math.max(2,Math.ceil(forecast/10))+Number(boost))
    const copies=Math.min(wanted,hosts,slots-parent-appeal)
    const used=parent+appeal+copies
    const reserved=Math.max(0,used-4)*ask
    const served=Math.min(reads,copies*10)
    const gap=wanted-copies
    const floorGap=6-parent-appeal-Math.min(copies,2)
    history.push(reads)
    return {period:i+1,reads,forecast,wanted,copies,gap,parent,appeal,used,reserved,served,missed:reads-served,unused:copies*10-served,floorGap}
  })
  const sum=name=>rows.reduce((a,row)=>a+row[name],0)
  return {slots,rows,reads:sum('reads'),served:sum('served'),missed:sum('missed'),reserved:sum('reserved'),unused:sum('unused'),floorGap:rows[0].floorGap,copyPeriods:sum('used')}
}

export function capacity({hosts,common,overhead,copies}){
  if(![hosts,common,overhead,copies].every(n=>Number.isSafeInteger(n)&&n>=0)||
     hosts<1||hosts>10000||copies<1||copies>10||common>10||overhead>10)throw Error('Invalid capacity')
  const free=Math.max(0,10-common-overhead)
  return {free,short:Math.max(0,common+overhead-10),gross:hosts*10,pool:free*hosts,unique:copies>hosts?0:Math.floor(100*free*hosts/copies)/100}
}
