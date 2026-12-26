// Reminder timestamps belong to the saved brew, so they travel with the journal.
// A saved preference is resolved once into an absolute deadline for each brew.
const tasteDelays=['5','10','30']
const reminderStrings={
 default:['Default For New Brews','الإعداد الافتراضي للتحضيرات الجديدة','Predeterminado Para Nuevas Preparaciones','Predefinito Per Nuove Preparazioni','Padrão Para Novos Preparos'],
 choice:['Custom','مخصص','Personalizado','Personalizzato','Personalizado'],
 type:['Schedule','الجدولة','Programación','Programmazione','Programação'],
 short:['min','دقائق','min','min','min'],
 custom:['Custom Delay','مدة مخصصة','Intervalo Personalizado','Intervallo Personalizzato','Intervalo Personalizado'],
 clock:['Specific Time','وقت محدد','Hora Específica','Orario Specifico','Horário Específico'],
 off:['Off For New Brews','إيقاف للتحضيرات الجديدة','Desactivar Para Nuevas Preparaciones','Disattiva Per Nuove Preparazioni','Desativar Para Novos Preparos'],
 disabled:['New brews won’t have reminders. Existing reminders are unchanged.','لن تظهر تذكيرات للتحضيرات الجديدة. التذكيرات السابقة تبقى كما هي.','Sin recordatorios para nuevas preparaciones. Se mantienen los anteriores.','Nessun promemoria per le nuove preparazioni. Quelli esistenti restano attivi.','Sem lembretes para novos preparos. Os anteriores continuam ativos.'],
 hours:['Hours','ساعات','Horas','Ore','Horas'], minutes:['Minutes','دقائق','Minutos','Minuti','Minutos'],
 hour:['Hour','الساعة','Hora','Ora','Hora'], minute:['Minute','الدقيقة','Minuto','Minuto','Minuto'],
 period:['AM / PM','صباحًا / مساءً','AM / PM','AM / PM','AM / PM'],
 remind:['Remind Me','ذكّرني','Recordarme','Ricordamelo','Lembrar'],
 snooze:['Snooze','تأجيل','Posponer','Rinvia','Adiar'],
 preview:['If saved now','عند الحفظ الآن','Si guardas ahora','Salvando ora','Se salvar agora'],
 next:['Reminder','التذكير','Recordatorio','Promemoria','Lembrete']
}
function reminderText(key){
 const i=['en','ar','es','it','pt'].indexOf(document.documentElement.lang.split('-')[0])
 return reminderStrings[key][i]||reminderStrings[key][0]
}
function defaultDelay(){
 const mode=localStorage.brewTasteDelay
 // Retain explicit defaults from the earlier preset menu as custom times.
 if(['60','120','evening'].includes(mode)){
  const next=mode==='evening'?'clock':'custom'
  localStorage['brewReminder_'+next]=next==='clock'?'1140':mode
  localStorage.brewTasteDelay=next
  return next
 }
 return [...tasteDelays,'custom','clock','off'].includes(mode)?mode:'10'
}
function reminderValue(mode){
 const v=Number(localStorage['brewReminder_'+mode])
 return Number.isInteger(v)&&v<1440&&(mode==='clock'?v>=0:v>0)?v:mode==='clock'?1140:45
}
function tastingTime(delay,now=Date.now(),value=reminderValue(delay)){
 if(delay==='off')return null
 if(delay==='clock'){
  const minute=value
  const at=new Date(now)
  at.setHours(Math.floor(minute/60),minute%60,0,0)
  if(at.getTime()<=now)at.setDate(at.getDate()+1)
  return at.getTime()
 }
 return now+(delay==='custom'?value:tasteDelays.includes(String(delay))?Number(delay):10)*60000
}
function reminderPicker(kind,base=Date.now()){
 const settings=kind==='default'
 const mode=defaultDelay()==='off'&&!settings?'10':defaultDelay()
 const values=tasteDelays.map(n=>[n,n+' '+(n==='30'&&document.documentElement.lang==='ar'?'دقيقة':reminderText('short'))])
 values.push(['custom',reminderText('choice')])
 if(settings)values.push(['off',reminderText('off')])
 const id=settings?'tasteDefault':'tasteDelay'
 return '<div class="reminderPicker" style="margin:14px 0;min-width:0" data-kind="'+kind+'" data-base="'+base+'">'+
 '<label style="display:block;margin:0"><span translate=no>'+reminderText(kind)+'</span><select translate=no id="'+id+'">'+options(values,mode==='clock'?'custom':mode)+'</select></label>'+
 '<div class=reminderInputs style="display:grid;gap:4px;margin-top:8px">'+reminderInputs(mode)+'</div>'+
 '<small translate=no aria-live=polite style="display:block;margin:9px 0 0;color:var(--secondary);line-height:1.45" id=tasteWhen>'+reminderPreview(kind,mode,base)+'</small></div>'
}
function reminderInputs(mode){
 if(mode!=='clock'&&mode!=='custom')return ''
 const clock=mode==='clock',v=reminderValue(mode),h=Math.floor(v/60)
 function field(key,values,chosen){
  return '<label style="display:block;margin:0;min-width:0;font-size:13px" translate=no>'+reminderText(key)+'<select style="appearance:auto;background-image:none;width:100%;padding:0 6px;text-align:center;min-width:0" data-unit="'+key+'">'+options(values,chosen)+'</select></label>'
 }
 const nums=(start,n)=>Array.from({length:n},(_,i)=>[start+i,String(start+i).padStart(2,'0')])
 return field('type',[['custom',reminderText('custom')],['clock',reminderText('clock')]],mode)+
 '<div dir=ltr style="display:grid;grid-template-columns:repeat('+(clock?3:2)+',minmax(0,1fr));align-items:end;gap:8px;margin-top:12px">'+
 field(clock?'hour':'hours',clock?nums(1,12):nums(0,24),clock?h%12||12:h)+
 field(clock?'minute':'minutes',nums(0,60),v%60)+
 (clock?field('period',[[0,'AM'],[720,'PM']],v>=720?720:0):'')+'</div>'
}
function reminderPreview(kind,mode,base,value){
 if(mode==='off')return reminderText('disabled')
 return reminderText(kind==='default'?'preview':'next')+' · '+esc(tastingClock(tastingTime(mode,base,value)))
}
function pickerMode(root){
 return root.querySelector('[data-unit="type"]')?.value||root.querySelector('select').value
}
function readReminder(root){
 const mode=pickerMode(root)
 const part=key=>Number(root.querySelector('[data-unit="'+key+'"]').value)
 if(mode==='clock')return part('hour')%12*60+part('minute')+part('period')
 if(mode==='custom')return part('hours')*60+part('minutes')
}
function selectedReminder(base=Date.now()){
 const root=$('#tasteDelay').closest('.reminderPicker')
 return tastingTime(pickerMode(root),base,readReminder(root))
}
document.addEventListener('change',event=>{
 const select=event.target,root=select.closest('.reminderPicker')
 if(!root)return
 const main=root.querySelector('select'),mode=select===main?main.value:pickerMode(root),kind=root.dataset.kind
 if(main===select||select.dataset.unit==='type')root.querySelector('.reminderInputs').innerHTML=reminderInputs(mode)
 let value=readReminder(root)
 if(mode==='custom'&&value===0){
  root.querySelector('[data-unit="minutes"]').value='1'
  value=1
 }
 if(kind==='default'){
  localStorage.brewTasteDelay=mode
  if(value!=null)localStorage['brewReminder_'+mode]=String(value)
 }
 const base=kind==='remind'?Number(root.dataset.base):Date.now()
 root.querySelector('#tasteWhen').innerHTML=reminderPreview(kind,mode,base,value)
})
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
 return date.toDateString()===new Date().toDateString()?time:date.toLocaleDateString(typeof brewLocale==='undefined'?undefined:brewLocale.locale(),{month:'short',day:'numeric'})+' · '+time
}
function tastingSettings(){
 return '<h3>Tasting reminders</h3>'+reminderPicker('default')+'<p>Reminders appear in Brew while it’s open or when you return. No reminder is scheduled if you drank none of the brew.</p>'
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
function afterBrew(x){
 show('Brew saved', '<div class="tastePrompt">'+tasteSummary(x)+reminderPicker('remind',x.addedAt)+'<button class=primary id=remindTaste>Remind me later</button><div class=row><button class=soft id=rateTaste>Rate now</button><button id=skipTaste>Skip tasting</button></div></div>')
 $('#remindTaste').onclick=()=>finishTasting(x,{tastingDue:selectedReminder(x.addedAt)})
 $('#rateTaste').onclick=()=>openTasting(x.id)
 $('#skipTaste').onclick=()=>finishTasting(x,{tastingDue:null,tasteDraft:null})
}
const seenTastings=new Set()
function openTasting(id){
 const x=pendingTastings().find(row=>row.id===id)
 if(!x)return
 seenTastings.add(x.id+'-'+x.tastingDue)
 const model=Object.fromEntries(['brewRating','brewNotes','nextTime',...tastes].map(k=>[k,x.tasteDraft?.[k]??x[k]??null]))
 show('How was your coffee?', '<div class="detailSheet tasteForm">'+tasteSummary(x)+tastingFields(model)+reminderPicker('snooze')+'<button id=skipTaste>Skip tasting</button></div><div class=detailActions><button class=soft id=snoozeTaste>Snooze</button><button class=primary id=saveTaste>Save tasting</button></div>')
 wireTastingFields(modal,model,()=>{})
 $('#saveTaste').onclick=()=>{
  if(!model.brewRating&&!model.brewNotes?.trim()&&!model.nextTime?.trim()&&!tastes.some(k=>model[k]))return alert('Add a rating, tasting note or flavour score first.')
  finishTasting(x,{...model,tasteDraft:null,tastingDue:null})
 }
 $('#snoozeTaste').onclick=()=>finishTasting(x,{tasteDraft:model,tastingDue:selectedReminder()})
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
