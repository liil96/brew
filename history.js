// Only use the current journal. Never treat a generated value as fresh evidence.
const historyKeys=['roaster','country','region','variety']
function historyText(s){
 return String(s??'').normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim()
}
function historyURL(raw){
 try{
 const u=new URL(publicLink(raw))
 const host=u.hostname.replace(/^www\./,'')
 return {host,path:u.pathname==='/'?'':host+u.pathname.replace(/\/+$/,'')}
 }catch{return {host:'',path:''}}
}
function bagHistory(bags,input,hidden={}){
 const keys=['name','farmer',...historyKeys]
 const fields=x=>Object.fromEntries(keys.map(k=>[k,historyText(x[k])]))
 const q=fields(input),url=historyURL(input.productUrl)
 const rows=bags.map(b=>{
  const n=fields(b),link=historyURL(b.productUrl)
  const same=k=>Boolean(q[k]&&q[k]===n[k])
  const host=!!url.host&&link.host===url.host
  const product=!!url.path&&link.path===url.path
  const score=100*product+48*same('name')+24*same('farmer')+14*same('region')+10*host+7*same('country')+5*same('roaster')+2*same('variety')
  return {b,n,host,product,same,score}
 }).sort((a,b)=>b.score-a.score||b.b.id-a.b.id)
 const guesses={},choices={}
 for(const k of ['name',...historyKeys]){
  const allowed=r=>r.n[k]&&!hidden[k]?.has(r.n[k])
  const compatible=r=>['country','region','farmer'].every(j=>j===k||!q[j]||!r.n[j]||r.same(j))
  const usable=rows.filter(allowed)
  const ranked=new Map()
  for(const r of usable){
   const value=String(r.b[k]).trim(),id=r.n[k]
   if(q[k]&&!id.startsWith(q[k]))continue
   if(k==='region'&&q.country&&r.n.country&&!r.same('country'))continue
   const weight=(q[k]&&id.startsWith(q[k])?200:0)+r.score
   if(!ranked.has(id))ranked.set(id,{value,weight,count:0})
   ranked.get(id).count++
  }
  choices[k]=[...ranked.values()].sort((a,b)=>b.weight-a.weight||b.count-a.count).slice(0,10).map(item=>item.value)
  if(k==='name'||q[k])continue
  let matches=rows.filter(r=>{
   if(k==='roaster'&&url.host)return r.host
   if(!compatible(r))return false
   if(r.product||r.same('name'))return true
   if(k==='country')return r.same('region')||r.same('farmer')
   return k==='region'&&r.same('farmer')
  })
  // Narrow by matching details when possible. A different variety or
  // roaster on a new lot does not invalidate the farm's location.
  for(const hint of ['product','roaster','variety']){
   const subset=matches.filter(r=>hint==='product'?r.product:r.same(hint))
   if(subset.length)matches=subset
  }
  // Require agreement across matching bags, including hidden menu values.
  const ids=new Set(matches.map(r=>r.n[k]).filter(Boolean))
  const hit=matches.find(allowed)
  if(hit&&ids.size===1)guesses[k]=String(hit.b[k]).trim()
 }
 return {guesses,choices}
}

function inlineMatch(typed,values){
 const fold=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase()
 const prefix=fold(typed)
 if(!prefix.trim())return
 const found=values.filter(value=>fold(value).startsWith(prefix))
 return found.find(value=>fold(value)===prefix)||found[0]
}
function wireHistory(newBag){
 const form=$('#bagForm'),automatic=new Set(),manual=new Set()
 const keys=['name',...historyKeys],hidden={},extras={}
 for(const k of ['country','roaster']){
  const options=customMenus[k]||[]
  hidden[k]=new Set(options.filter(o=>o.hidden).map(o=>historyText(o.value)))
  extras[k]=options.filter(o=>!o.hidden).map(o=>o.value)
 }
 function release(){
  for(const k of automatic){
   const el=$('#'+k)
   el.value='';el.classList.remove('historyFill')
  }
  automatic.clear()
 }
 function refresh(target){
  release()
  const input=Object.fromEntries(['name','farmer','productUrl',...historyKeys].map(k=>[k,$('#'+k).value]))
  let history=bagHistory(inventory,input,hidden)
  if(target){
   const k=target.id,typed=target.value
   const match=inlineMatch(typed,[...history.choices[k],...(extras[k]||[])])
   if(match&&match.length>=typed.length){
    if(match!==typed)form.keepPosition(()=>{
     target.value=match
     target.setSelectionRange(typed.length,match.length)
    })
    target.completion={typed,match}
    input[k]=match
    if(newBag)history=bagHistory(inventory,input,hidden)
   }
  }
  if(!newBag)return
  for(const [k,value] of Object.entries(history.guesses)){
   const el=$('#'+k)
   if(manual.has(k)||el.value.trim()||document.activeElement===el)continue
   automatic.add(k);el.value=value;el.classList.add('historyFill')
  }
 }
 for(const k of keys){
  const el=$('#'+k)
  el.autocomplete='off';el.setAttribute('autocorrect','off')
  el.setAttribute('aria-autocomplete','inline');el.spellcheck=false
  el.addEventListener('blur',()=>{delete el.completion})
  el.addEventListener('keydown',e=>{
   const c=el.completion
   if(!c||el.value!==c.match||el.selectionStart!==c.typed.length||el.selectionEnd!==c.match.length||el.selectionStart===el.selectionEnd)return
   if(e.key==='Escape'||e.key==='Enter'){
    e.preventDefault()
    if(e.key==='Escape'){el.value=c.typed;refresh()}
    form.keepPosition(()=>el.setSelectionRange(el.value.length,el.value.length))
    delete el.completion
   }
  })
 }
 form.addEventListener('input',e=>{
  const el=e.target,k=el.id
  if(!['productUrl','farmer',...keys].includes(k))return
  manual.add(k);automatic.delete(k);el.classList.remove('historyFill')
  delete el.completion
  if(e.isComposing)return
  const insert=e.inputType==='insertText'||e.inputType==='insertReplacementText'
  refresh(keys.includes(k)&&insert&&el.selectionStart===el.value.length?el:null)
 })
 form.addEventListener('compositionend',e=>{
  if(keys.includes(e.target.id))refresh(e.target)
 })
 form.historyRelease=release
 form.historyRefresh=()=>refresh()
 refresh()
}
