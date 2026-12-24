function swipeCard(kind,id,content){
 const brew=kind==='brew'
 return '<div class="swipeCard" data-kind="'+kind+'" data-key="'+id+'"><div class=swipeTrack>'+
 (brew?'<span aria-hidden=true class=swipeRepeat>'+icon('reset')+'Repeat<br>recipe</span>':'')+content+
 '<button type=button class=swipeDelete disabled aria-label="Delete '+kind+'"><svg viewBox="0 0 24 24" fill=none stroke=currentColor stroke-width="1.8" stroke-linecap=round aria-hidden=true><path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7"/></svg>Delete</button></div></div>'
}
function swipeOutcome(kind,dx,opened){
 if(opened)return dx>28?'close':'delete'
 if(dx<=-42)return 'delete'
 return kind==='brew'&&dx>=72?'repeat':'close'
}
function wireSwipes(){
 let opened=null,drag=null,suppress=null
 function settle(row,reveal=false){
  row.classList.remove('swiping')
  row.style.removeProperty('--slide')
  row.classList.toggle('revealed',reveal)
  row.querySelector('.swipeDelete').disabled=!reveal
  opened=reveal?row:null
 }
 function repeat(row){
  const id=Number(row.dataset.key)
  if(logs.some(x=>x.id===id))reuse(id)
 }
 document.addEventListener('pointerdown',e=>{
  if(e.isPrimary===false||e.button!==0)return
  suppress=null
  const row=e.target.closest('.swipeCard')
  if(opened&&opened!==row)settle(opened)
  if(!row||e.target.closest('.swipeDelete'))return
  drag={row,id:e.pointerId,x:e.clientX,y:e.clientY,opened:row===opened}
 })
 document.addEventListener('pointermove',e=>{
  if(!drag||drag.id!==e.pointerId)return
  const {row,x,y,opened:wasOpen}=drag,dx=e.clientX-x,dy=e.clientY-y
  if(!drag.active){
   if(Math.max(Math.abs(dx),Math.abs(dy))<9)return
   if(Math.abs(dx)<Math.abs(dy)*1.25){drag=null;return}
   drag.active=true
   row.classList.add('swiping')
   if(row.hasPointerCapture?.(e.pointerId)===false&&row.isConnected)row.setPointerCapture(e.pointerId)
  }
  const limit=wasOpen||row.dataset.kind==='bag'?0:96
  const offset=Math.max(-96,Math.min(limit,dx-(wasOpen?96:0)))
  row.style.setProperty('--slide',offset+'px')
  if(e.cancelable)e.preventDefault()
 },{passive:false})
 function finish(e){
  if(!drag||drag.id!==e.pointerId)return
  const {row,x,active,opened:wasOpen}=drag
  drag=null
  if(!active)return
  suppress=row
  const result=e.type==='pointerup'?swipeOutcome(row.dataset.kind,e.clientX-x,wasOpen):(wasOpen?'delete':'close')
  settle(row,result==='delete')
  if(result==='repeat')repeat(row)
 }
 document.addEventListener('pointerup',finish)
 document.addEventListener('pointercancel',finish)
 document.addEventListener('click',e=>{
  const row=e.target.closest('.swipeCard')
  if(!row)return
  if(row===suppress&&e.detail!==0){
   suppress=null;e.preventDefault();e.stopPropagation();return
  }
  if(row!==opened)return
  e.preventDefault();e.stopPropagation()
  const deleting=e.target.closest('.swipeDelete')
  settle(row)
  if(!deleting)return
  const id=Number(row.dataset.key)
  if(row.dataset.kind==='bag'){
   const b=inventory.find(x=>x.id===id)
   if(b)askDeleteBag(b,true)
  }else removeBrew(id)
 },true)
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&opened){settle(opened);return}
  const row=e.target.closest('.swipeCard')
  if(!row||!['ArrowLeft','ArrowRight'].includes(e.key)||e.repeat)return
  e.preventDefault()
  if(opened&&opened!==row)settle(opened)
  if(e.key==='ArrowLeft'){
   settle(row,true)
   row.querySelector('.swipeDelete').focus({preventScroll:true})
  }else if(row===opened){
   settle(row)
   row.querySelector('.card button,.bagCard').focus({preventScroll:true})
  }else if(row.dataset.kind==='brew')repeat(row)
 })
}
