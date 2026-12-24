// Reminder timestamps belong to the saved brew, so they travel with the journal.
const tasteDelays=[['30','30 minutes'],['60','1 hour'],['120','2 hours'],['evening','Evening · 7:00 PM']]
function defaultDelay(){
 return tasteDelays.some(([v])=>v===localStorage.brewTasteDelay)?localStorage.brewTasteDelay:'60'
}
function tastingTime(delay,now=Date.now()){
 if(delay==='evening'){
  const at=new Date(now)
  at.setHours(19,0,0,0)
  if(at.getTime()<=now)at.setDate(at.getDate()+1)
  return at.getTime()
 }
 return now+([30,60,120].includes(Number(delay))?Number(delay):60)*60000
}
function tastedByMe(x){
 return recipient(x)==='others'?num(x.drankMl)>0:recipient(x)==='me'||num(x.portion)>0
}
function planTasting(x,editing,now){
 if(!tastedByMe(x)||x.brewRating){
  delete x.tastingDue
  delete x.tasteDraft
 }else if(!editing)x.tastingDue=tastingTime(defaultDelay(),now)
 return x
}
function pendingTastings(){
 return logs.filter(x=>Number.isFinite(x.tastingDue)&&!x.brewRating&&tastedByMe(x)).sort((a,b)=>a.tastingDue-b.tastingDue)
}
function tastingClock(at){
 const date=new Date(at),time=clock12(date)
 return date.toDateString()===new Date().toDateString()?time:date.toLocaleDateString(brewLocale.locale(),{month:'short',day:'numeric'})+' · '+time
}
function tastingSettings(){
 return '<h3>Tasting reminders</h3><label>Default delay on this device<select id="tasteDefault">'+options(tasteDelays,defaultDelay())+'</select></label><p>Reminders appear in Brew while it’s open or when you return. No reminder is scheduled if you drank none of the brew.</p>'
}
function updateTasteBadge(){
 const btn=$('nav button:nth-child(2)')
 if(!btn)return
 btn.querySelector('.tasteBadge')?.remove()
 const n=pendingTastings().length
 if(n)btn.insertAdjacentHTML('beforeend','<span class=tasteBadge aria-label="'+n+' pending tastings">'+n+'</span>')
}
function pendingPanel(){
 const list=pendingTastings()
 if(!list.length)return ''
 return '<section class="card pendingTaste"><h2>'+icon('cup')+'Pending tastings <small>'+list.length+'</small></h2><div>'+list.map(x=>'<button type=button onclick="openTasting('+x.id+')"><span><b>'+esc(x.name||x.country||'Coffee')+'</b><small>'+joined([x.vessel,tastingClock(addedTime(x)||x.id)])+'</small></span><strong data-taste-time="'+x.tastingDue+'">'+esc(dueLabel(x.tastingDue))+'</strong></button>').join('')+'</div></section>'
}
function dueLabel(at){return at<=Date.now()?'Rate now':tastingClock(at)}
function tasteSummary(x){
 const minutes=Math.max(0,Math.floor((Date.now()-(addedTime(x)||Date.now()))/60000))
 const elapsed=minutes<1?'Just saved':minutes<60?minutes+' min ago':minutes<1440?Math.floor(minutes/60)+' h ago':dateText(x.date)
 return '<div class="tasteSummary"><strong>'+esc(x.name||x.country||'Coffee')+'</strong><small>'+joined([x.vessel,x.dose+' g',elapsed])+'</small></div>'
}
function tastingFields(x){
 return ratingMarkup('brewRating','Overall rating',ratingValue(x.brewRating))+
 '<div class="wide extra sensory"><p>Intensity · 1–5. Leave at 0 to skip.</p>'+tastes.map(k=>'<label class=taste>'+k+'<input type=range data-trait="'+k+'" min=0 max=5 value="'+(ratingValue(x[k])||0)+'"><output>'+(ratingValue(x[k])||'–')+'</output></label>').join('')+'</div>'+
 '<label>Tasting notes<textarea data-note="brewNotes" placeholder="What did you taste?">'+esc(x.brewNotes)+'</textarea></label>'+
 '<label>Next time<textarea data-note="nextTime" placeholder="What would you change?">'+esc(x.nextTime)+'</textarea></label>'
}
function wireTastingFields(root,model,changed){
 wireRatings(root,(k,v)=>{model[k]=v;changed()})
 root.querySelectorAll('[data-trait]').forEach(el=>el.oninput=()=>{
  const v=ratingValue(el.value)
  el.nextElementSibling.textContent=v||'–'
  model[el.dataset.trait]=v
  changed()
 })
 root.querySelectorAll('[data-note]').forEach(el=>el.oninput=()=>{model[el.dataset.note]=el.value;changed()})
}
function finishTasting(x,patch){
 const current=logs.find(row=>row.id===x.id)
 if(!current||current.tastingDue!==x.tastingDue){
  modal.close();alert('This tasting changed on another device. Check Brews for the latest entry.');return
 }
 const next={...current,...patch}
 if(!commit(logs.map(row=>row.id===x.id?next:row)))return
 if(d.id===x.id){Object.assign(d,patch);store()}
 modal.close()
 if(page===1||page===3||page===2&&!$('#bagForm'))render()
 else updateTasteBadge()
}
function tasteDelayPicker(label){
 return '<label>'+label+'<select id=tasteDelay>'+options(tasteDelays,defaultDelay())+'</select></label>'
}
function afterBrew(x){
 show('Brew saved', '<div class="tastePrompt">'+tasteSummary(x)+tasteDelayPicker('Remind me in')+'<small id=tasteWhen></small><button class=primary id=remindTaste>Remind me later</button><div class=row><button class=soft id=rateTaste>Rate now</button><button id=skipTaste>Skip tasting</button></div></div>')
 const when=()=>$('#tasteWhen').textContent='In Brew at '+tastingClock(tastingTime($('#tasteDelay').value,x.addedAt))+' or when you next open it.'
 when();$('#tasteDelay').onchange=when
 $('#remindTaste').onclick=()=>finishTasting(x,{tastingDue:tastingTime($('#tasteDelay').value,x.addedAt)})
 $('#rateTaste').onclick=()=>openTasting(x.id)
 $('#skipTaste').onclick=()=>finishTasting(x,{tastingDue:null,tasteDraft:null})
}
const seenTastings=new Set()
function openTasting(id){
 const x=pendingTastings().find(row=>row.id===id)
 if(!x)return
 seenTastings.add(x.id+'-'+x.tastingDue)
 const model=Object.fromEntries(['brewRating','brewNotes','nextTime',...tastes].map(k=>[k,x.tasteDraft?.[k]??x[k]??null]))
 show('How was your coffee?', '<div class="detailSheet tasteForm">'+tasteSummary(x)+tastingFields(model)+tasteDelayPicker('Snooze for')+'<button id=skipTaste>Skip tasting</button></div><div class=detailActions><button class=soft id=snoozeTaste>Snooze</button><button class=primary id=saveTaste>Save tasting</button></div>')
 wireTastingFields(modal,model,()=>{})
 $('#saveTaste').onclick=()=>{
  if(!model.brewRating&&!model.brewNotes?.trim()&&!model.nextTime?.trim()&&!tastes.some(k=>model[k]))return alert('Add a rating, tasting note or flavour score first.')
  finishTasting(x,{...model,tasteDraft:null,tastingDue:null})
 }
 $('#snoozeTaste').onclick=()=>finishTasting(x,{tasteDraft:model,tastingDue:tastingTime($('#tasteDelay').value)})
 $('#skipTaste').onclick=()=>finishTasting(x,{tastingDue:null,tasteDraft:null})
}
function checkTastings(){
 if(document.hidden||modal.open||$('#bagForm')||d.id||document.activeElement?.matches('input,textarea,select,[contenteditable=true]'))return
 document.querySelectorAll('[data-taste-time]').forEach(el=>el.textContent=dueLabel(Number(el.dataset.tasteTime)))
 const due=pendingTastings().find(x=>x.tastingDue<=Date.now()&&!seenTastings.has(x.id+'-'+x.tastingDue))
 if(due)openTasting(due.id)
}
function startTastings(){
 setTimeout(checkTastings,1000)
 setInterval(checkTastings,15000)
 document.addEventListener('visibilitychange',checkTastings)
 window.addEventListener('pageshow',checkTastings)
}
