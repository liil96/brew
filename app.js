
const $=s=>document.querySelector(s),main=$('main'),modal=$('dialog'),paths={
cup:'M3 8h14v6a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6ZM17 9h2a3 3 0 0 1 0 6h-2M6 2v2m4-2v2m4-2v2',
book:'M6 3h14v18H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3ZM3 18q0-3 3-3h14M8 8h7',
bean:'M5 6C16-5 29 8 18 18S-5 16 5 6ZM18 3C9 7 15 16 6 21',
gear:'M10 2h4l1 3 3 1 3 0 1 4-2 2 1 3-2 4-3-1-2 2-1 2H9l-1-3-3-1-2 0-1-4 2-2-1-3 2-4 3 1ZM16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
cal:'M3 5h18v16H3ZM7 3v4m10-4v4M3 10h18',
cone:'M2 4h20l-7 13H9ZM5 20h14M8 7l3 7m4-7-2 7',
time:'M20 14a8 8 0 1 1-16 0 8 8 0 1 1 16 0M10 2h4m-2 0v4m0 4v4l3 1M18 7l2-2',
reset:'M3 10a9 9 0 1 1 1 7M3 4v6h6',check:'M4 12l5 5L20 6',plus:'M12 4v16M4 12h16',play:'M6 3v18l14-9Z'}
const icon=k=>'<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[k]+'"/></svg>'
const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const today=()=>{let d=new Date();return new Date(d-d.getTimezoneOffset()*60000).toISOString().slice(0,10)}
const db=JSON.parse(localStorage.cremaJournalV4||'null')
let logs=db?.brews||JSON.parse(localStorage.cremaLogs||'[]'),d=JSON.parse(localStorage.cremaDraft||'null')||fresh(),page=0
function fresh(){
 const lists=JSON.parse(localStorage.brewMenus||'{}'),last=JSON.parse(localStorage.brewEquipment||'{}').last||''
 const grinder=lists.grinder&&!lists.grinder.some(o=>o.value===last&&!o.hidden)?'':last
 const vessel=lists.vessel?lists.vessel.find(o=>!o.hidden)?.value||'':'Hario V60'
 return {grinder,date:today(),vessel,ratio:17,dose:26.5,water:450.5,seconds:0}}
function store(){try{localStorage.cremaDraft=JSON.stringify(d)}catch{alert('Browser storage unavailable. Export a backup before closing.')}}
let wishlist=db?.wishlist||[]
function commit(next,catalog=inventory,wishesNext=wishlist){
 try{
 const byId=new Map(catalog.map(x=>[x.bagId,x]))
 const brews=next.map(x=>({...x,...metaFrom(byId.get(x.bagId)||x)}))
 saveRecords(catalog,brews,wishesNext);queueMicrotask(checkRest);return true
 }catch{alert('Unable to save. Check browser storage.');return false}
}
const tabs=['New brew','Brews','Bags','Summary'],methods=['Washed','Natural','Honey','Anaerobic natural','Anaerobic washed','Carbonic maceration','Wet hulled','Pulped natural','Semi-washed','Thermal shock','Co-fermented','Experimental'],vessels=['Orea V4','Hario V60','Hario Neo','CAFEC Flower','NextLevel Pulsar','Hario Mugen','Chemex','AeroPress','Kalita Wave','Origami','French press','Espresso machine','Moka pot','Timemore cold brewer','Cold brew','Cezve']
const beanKeys=['name','country','region','farmer','method','roast']
const profile=x=>[x.variety&&'Variety: '+x.variety,x.roastLevel&&'Roast: '+x.roastLevel]
const roasterLabel=x=>x.roaster&&'Roasted by '+x.roaster
const metaFields=[...beanKeys,'productUrl','roaster','variety','roastLevel','price','purchased','bagSize','notes','closed','cafType','cafRate','bagId']
const oldKey=x=>JSON.stringify(beanKeys.map(k=>String(x[k]??'').trim()))
function migrate(list){
 const ids=new Map()
 for(const x of list)if(!x.bagId){const key=oldKey(x);ids.set(key,Math.min(ids.get(key)??Infinity,x.id))}
 return list.map(x=>({...x,bagId:x.bagId||'legacy-'+ids.get(oldKey(x))}))
}
logs=migrate(logs)
if(d.id&&!d.bagId)d.bagId=logs.find(x=>x.id===d.id)?.bagId
const coffeeKey=x=>x.bagId
const forCoffee=(a,b)=>a.bagId===b.bagId
paths.globe='M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-9 10 0 20q9-10 0-20'
const ratingValue=x=>Number.isInteger(+x)&&+x>=1&&+x<=5?+x:null
const bagValue=x=>Number.isFinite(+x)&&+x>0?+x:null
const metaFrom=x=>Object.fromEntries(metaFields.map(k=>[k,x[k]]))
function coffeeMeta(x){return metaFrom(logs.find(y=>forCoffee(x,y))||x)}
function catalogFrom(list){
 const seen=new Set();return list.filter(x=>{if(seen.has(x.bagId))return false;seen.add(x.bagId);return true}).map(x=>({...metaFrom(x),id:x.id}))
}
let inventory=db?.bags||catalogFrom(logs)
function beans(){return [...inventory]}
function selectedBag(){
 return inventory.find(b=>forCoffee(d,b))||logs.find(x=>x.id===d.id&&forCoffee(d,x))
}
function reconcileDraft(){
 if(d.id&&deleted[d.id]&&!logs.some(x=>x.id===d.id)){d=fresh();store()}
 else if(d.bagId&&!selectedBag()){Object.assign(d,metaFrom({}));store()}
}
if(d.started){d.seconds+=Math.max(0,Math.floor((Date.now()-d.started)/1000));delete d.started;store()}

function ratingMarkup(k,title,value){
 return '<div class="wide rating"><div class="label">'+title+'</div><div class="rating-controls" role="group" aria-label="'+title+'" data-rating="'+k+'">'+
 [1,2,3,4,5].map(n=>'<button type=button class="star'+(n<=value?' lit':'')+'" data-score="'+n+'" aria-label="'+n+' '+(n===1?'star':'stars')+'" aria-pressed="'+(n===value)+'"><span aria-hidden=true>★</span></button>').join('')+
 '<button type=button class="rating-clear" data-score="" aria-label="Clear '+title.toLowerCase()+'">Clear</button></div>'+
 '<div class=rating-note aria-live=polite>'+ratingLabel(value)+'</div></div>'
}
const ratingLabel=v=>v?v+' / 5':'Not rated'
function paintRatings(group,v){
 group.querySelectorAll('.star').forEach(b=>{b.classList.toggle('lit',+b.dataset.score<=v);b.setAttribute('aria-pressed',String(+b.dataset.score===v))})
 group.nextElementSibling.textContent=ratingLabel(v)
}
function wireRatings(root,update){
 root.querySelectorAll('[data-rating]').forEach(group=>group.querySelectorAll('[data-score]').forEach(b=>b.onclick=()=>{
  const v=ratingValue(b.dataset.score);update(group.dataset.rating,v);paintRatings(group,v)
 }))
}
function show(title,html){modal.innerHTML='<div class=row><h2>'+title+'</h2><button aria-label="Close" onclick="modal.close()">✕</button></div>'+html;if(!modal.open)modal.showModal();modal.scrollTop=0}





function entry(k,title,ph='',type='text',wide=false,model=d){return '<label class="'+(wide?'wide':'')+'">'+title+'<input id="'+k+'" data-field="'+k+'" value="'+esc(model[k])+'" placeholder="'+ph+'" '+(type==='num'?'inputmode=decimal':'type='+type)+' '+(type==='date'?'max="'+today()+'"':'')+'></label>'}

function dateText(x){return new Date(x+'T12:00').toLocaleDateString(brewLocale.locale(),{day:'numeric',month:'short',year:'numeric'})}
function go(i){page=i;render();scrollTo(0,0)}
// Keep the local wall clock separate from the immutable save timestamp.
function localMinute(stamp){
 const at=new Date(stamp)
 return at.getHours()*60+at.getMinutes()
}
function madeMinute(x){
 if(Number.isInteger(x.brewMinute)&&x.brewMinute>=0&&x.brewMinute<1440)return x.brewMinute
 const at=addedTime(x)
 return at?localMinute(at):null
}
function madeClock(x){
 const n=madeMinute(x)
 return n==null?'':clock12(new Date(2000,0,1,0,n))
}
function madeLabel(x){return [dateText(x.date),madeClock(x)].filter(Boolean).join(' · ')}
function newestMade(a,b){
 return b.date.localeCompare(a.date)||(madeMinute(b)??-1)-(madeMinute(a)??-1)||b.id-a.id
}
function canSetTime(x,now=Date.now()){
 const stamp=x&&addedTime(x)
 return !!stamp&&now>=stamp&&now<stamp+86400000
}
function savedBrew(){return d.id&&logs.find(x=>x.id===d.id)}
function timeLocked(){return !!d.id&&!canSetTime(savedBrew())}
function syncLockedTime(){
 const original=savedBrew()
 if(!original||!timeLocked())return
 d.date=original.date
 if(original.brewMinute==null)delete d.brewMinute
 else d.brewMinute=original.brewMinute
}
let expiryTimer
function madeHeader(){
 const value=icon('cal')+'<span>'+esc(madeLabel(d))+'</span>'
 if(timeLocked())return '<span class=date>'+value+'</span>'
 return '<button type=button id=whenToggle class="date whenToggle" aria-controls=whenPanel aria-expanded="'+!!(d.id||d.customClock)+'">'+value+'<span aria-hidden=true>⌄</span></button>'
}
function madeFields(){
 if(timeLocked())return '<small class="wide whenInfo">Date and time locked 24 hours after saving.</small>'
 const n=madeMinute(d)??localMinute(Date.now())
 function picker(id,title,start,length,selected,pad){
  return '<select id="'+id+'" aria-label="'+title+'">'+Array.from({length},(_,i)=>'<option value="'+(start+i)+'"'+(selected===start+i?' selected':'')+'>'+String(start+i).padStart(pad,'0')+'</option>').join('')+'</select>'
 }
 return '<div id=whenPanel class="wide whenPanel"'+(d.id||d.customClock?'':' hidden')+'>'+
 '<label>Brew date<input type=date id=date max="'+today()+'" value="'+esc(d.date)+'"></label>'+
 '<div><div class=label>Time of day</div><div class=whenClock dir=ltr>'+
 picker('madeHour','Hour',1,12,Math.floor(n/60)%12||12,1)+'<span>:</span>'+picker('madeMinute','Minute',0,60,n%60,2)+
 '<select id=madePeriod aria-label="AM or PM"><option value="0">AM</option><option value="720"'+(n>=720?' selected':'')+'>PM</option></select></div></div>'+
 '<small class=wide>Editable for 24 hours after the first save.</small></div>'
}
function wireWhen(){
 const toggle=$('#whenToggle')
 if(!toggle)return
 const panel=$('#whenPanel')
 const refresh=()=>{toggle.querySelector('span').textContent=madeLabel(d);store()}
 const change=()=>{
  if(timeLocked())return expire()
  d.brewMinute=(+$('#madeHour').value%12)*60+Number($('#madeMinute').value)+Number($('#madePeriod').value)
  if(!d.id)d.customClock=true
  refresh()
 }
 function expire(){
  if(page!==0||!panel.isConnected)return
  if(timeLocked()){syncLockedTime();store();render()}
  else if(d.id)arm()
 }
 function arm(){expiryTimer=setTimeout(expire,Math.max(1,addedTime(savedBrew())+86400000-Date.now()))}
 if(d.id)arm()
 toggle.onclick=()=>{
  if(timeLocked())return expire()
  panel.hidden=!panel.hidden
  toggle.setAttribute('aria-expanded',String(!panel.hidden))
  if(!panel.hidden&&!d.id&&d.brewMinute==null){
   const n=localMinute(Date.now())
   $('#madeHour').value=Math.floor(n/60)%12||12
   $('#madeMinute').value=n%60
   $('#madePeriod').value=n>=720?720:0
  }
 }
 panel.querySelectorAll('select').forEach(el=>el.onchange=change)
 $('#date').onchange=e=>{
  if(timeLocked())return expire()
  const day=e.target.value
  if(!day||day>today()){e.target.value=d.date;return}
  d.date=day
  change()
  const row=$('#bagIdPick')?.parentElement?.nextElementSibling
  if(row?.classList.contains('doseCost'))row.outerHTML=restRow(selectedBag(),d.date)
 }
}
function render(){
checkRest()
clearTimeout(expiryTimer)
if(!page)syncLockedTime()
$('nav').innerHTML=tabs.map((t,i)=>'<button class="'+(page===i?'active':'')+'" '+(page===i?'aria-current=page ':'')+'onclick="go('+i+')">'+icon(['cup','book','bean','globe'][i])+t+'</button>').join('')
updateTasteBadge()
main.innerHTML='<div class=hero><h1>'+(page?tabs[page]:d.id?'Edit brew':d.repeatOf?'New brew':'Let’s brew!')+'</h1>'+(page?'<div>'+ (page===1?logs.length+(logs.length===1?' brew logged':' brews logged'):count(beans().length,'bag')+' · '+count(logs.length,'brew'))+'</div>':madeHeader())+'</div>'
$('.hero').insertAdjacentHTML('beforeend',ripple)
if(page===3){summary();return}
if(page===2){renderBags();return}
if(page===1){renderJournal();return}
main.innerHTML+=(!d.id&&!d.repeatOf?lastBrew():'')+'<div class=brewing>'+
'<section class=card><h2>'+icon('cone')+(d.repeatOf?'Repeat recipe':'Start')+'</h2><div class=fields>'+madeFields()+menuField('bagId')+restRow(selectedBag(),d.date)+menuField('vessel')+menuField('filterType')+menuField('waterRecipe')+entry('tempC','Water temp (°C)','e.g. 93','num')+'<div class="wide trio">'+entry('dose','Coffee (g)','','num')+entry('ratio','Ratio (1 : x)','','num')+entry('water','Water (g)','','num')+'</div><div class="wide doseCost" id=doseCost aria-live=polite>'+liveCost()+'</div>'+menuField('grinder')+entry('setting','Grind setting','e.g. 24 clicks')+
timeFields()+extras()+intakeFields()+(d.id?'<div class="wide tasteForm">'+tastingFields(d)+'</div>':'')+'</div></section></div>'+
'<div class="foot brewfoot">'+(d.id?'<button class=danger onclick="removeBrew()">Delete</button><button onclick="clearDraft()">Cancel</button>':d.repeatOf?'<button onclick="clearDraft()">Cancel</button>':'<button onclick="if(confirm(\'Clear this brew?\'))clearDraft()">Clear</button>')+'<button class=primary onclick="save()">'+icon('check')+(d.repeatOf?'Create new brew':'Save brew')+'</button></div>'
wireWhen()

wirePortion()
if(d.id)wireTastingFields(main,d,store)
document.querySelectorAll('[data-field]').forEach(el=>el.oninput=()=>{let k=el.id;d[k]=el.value
if(tastes.includes(k)){el.nextElementSibling.textContent=+el.value||'–';if(!+el.value)delete d[k]}
if(k==='yieldMl'||k==='drankMl'){
 d.recipient='others'
 if(k==='yieldMl')d.autoYield=false
 refreshEstimate()
}
if(k==='dose')$('#doseCost').innerHTML=liveCost()
if(['dose','ratio','water'].includes(k)){let target=k==='water'?'ratio':'water',v=k==='water'?num(d.water)/num(d.dose):num(d.dose)*num(d.ratio)
d[target]=$('#'+target).value=v>0&&isFinite(v)?+v.toFixed(3):'';refreshEstimate()}store()})
for(const key of ['min','sec']){
 const el=$('#'+key)
 el.onfocus=()=>el.select()
 el.oninput=()=>{d[key]=el.value;el.setCustomValidity('');store()}
 el.onblur=()=>{if(key==='sec'&&/^\d$/.test(el.value))el.value=el.value.padStart(2,'0')}
}
}
function num(v){return Number(String(v).replace(',','.'))}
function parts(t){return [Math.floor(t/60),t%60].map(v=>String(v).padStart(2,'0'))}
function clearDraft(){
 const previous=d.previousDraft
 d=previous&&(!previous.id||logs.some(x=>x.id===previous.id))?previous:fresh()
 if(d===previous){reconcileDraft();store()}
 else localStorage.removeItem('cremaDraft')
 go(0)
}
function save(){
const original=savedBrew()
if(d.id&&!original)return
if(timeLocked()&&(d.date!==original.date||madeMinute(d)!==madeMinute(original))){
 syncLockedTime();store();render();return alert('Date and time locked 24 hours after saving.')
}
const bag=selectedBag()
if(!d.vessel)return menuPicker('vessel')
if(bag?.frozen&&!d.id){alert('Thaw this bag before brewing.');return openCoffee(bag.id)}
if(bag?.lots?.length&&bag.bagSize&&fmt(logs.filter(y=>forCoffee(bag,y)&&y.id!==d.id).reduce((s,x)=>s+num(x.dose),0)+num(d.dose)+frozenWeight(bag))>bag.bagSize)return alert('Thaw a frozen dose first in Bags → Freezer.')
if(d.bloom&&!(num(d.bloom)>=0&&isFinite(num(d.bloom)))||d.pours&&!(Number.isInteger(num(d.pours))&&num(d.pours)>0))return alert('Check bloom seconds and number of pours.')
if(bag&&stats(bag).resting){bagView='Resting';go(2);return openCoffee(bag.id)}
if(!bag){if(!inventory.length)addFromBrew();else menuPicker('bagId');return}
Object.assign(d,metaFrom(bag))
const m=$('#min'),s=$('#sec')
for(const [el,re,msg] of [[m,/^\d{0,5}$/,'Enter whole minutes.'],[s,/^\d{0,2}$/,'Enter seconds from 0 to 59.']]){
 if(!re.test(el.value)||(el===s&&+el.value>59)){el.setCustomValidity(msg);el.reportValidity();return}
}
d.seconds=Number(m.value)*60+Number(s.value)
if(d.roast>d.date)return alert('Roast date must be on or before the brew date.')
if(['dose','water','ratio'].some(k=>!(num(d[k])>0&&isFinite(num(d[k])))))return alert('Enter a positive dose, ratio and water weight.')
for(const [key,message] of [['tempC','Enter a water temperature from 0 to 100 °C.']]){
 const raw=String(d[key]??'').trim()
 if(raw&&(!Number.isFinite(num(raw))||num(raw)<0||key==='tempC'&&num(raw)>100)){alert(message);$('#'+key).focus();return}
 d[key]=raw
}
const problem=volumeError(d)
if(problem){alert(problem[1]);$('#'+problem[0]).focus();return}
const {min,sec,started,coffeeOverrides,previousDraft,repeatOf,customClock,...draft}=d
const who=recipient(d)
if(who!=='legacy'){
 draft.recipient=who
 delete draft.portion;delete draft.byVolume;delete draft.intake
 if(who==='me'||!num(d.drankMl)){delete draft.yieldMl;delete draft.drankMl;delete draft.autoYield}
}
const now=Date.now()
if(original&&!canSetTime(original,now)){
 draft.date=original.date
 if(original.brewMinute==null)delete draft.brewMinute
 else draft.brewMinute=original.brewMinute
}else{
 draft.brewMinute=madeMinute(d)??localMinute(now)
 if(draft.date>today()||(draft.date===today()&&draft.brewMinute>localMinute(now)))return alert('Choose a brew date and time that is not in the future.')
}
const x={...draft,id:d.id||now,addedAt:original?addedTime(original):now,brewRating:ratingValue(d.brewRating)}
const isNew=!d.id
planTasting(x,!isNew,now)
if(commit([x,...logs.filter(y=>y.id!==x.id)])){clearDraft();go(1);if(isNew&&x.tastingDue)afterBrew(x)}
}
function removeBrew(id=d.id){
 const brew=logs.find(x=>x.id===id)
 if(!brew||!confirm('Delete this brew of '+(brew.name||brew.country||'coffee')+' from '+dateText(brew.date)+'?'))return
 if(commit(logs.filter(x=>x.id!==id))){
  if(d.id===id)clearDraft()
  go(1)
 }
}
function replaceDraft(x){if((d.id||d.bagId||d.seconds||d.min||d.sec||d.filterType||d.waterRecipe||d.tempC||d.setting||d.recipient==='others'||d.intake||d.portion!=null||d.byVolume||d.brewRating||d.brewNotes)&&!confirm('Replace the current draft?'))return;modal.close();d=x;store();go(0)}
function detailGroup(title,rows){
 const filled=rows.filter(([,v])=>v!==false&&v!=null&&String(v).trim())
 if(!filled.length)return ''
 return '<section><h3>'+esc(title)+'</h3><dl>'+filled.map(([label,value])=>'<div><dt>'+esc(label)+'</dt><dd>'+esc(value)+'</dd></div>').join('')+'</dl></section>'
}
function detailMetrics(rows){
 const metrics=rows.filter(([,v])=>v)
 return metrics.length?'<div class=detailMetrics style="grid-template-columns:repeat('+metrics.length+',minmax(0,1fr))">'+metrics.map(([k,v])=>'<div><span>'+esc(k)+'</span><b>'+esc(v)+'</b></div>').join('')+'</div>':''
}
function brewDetails(x){
 const a=stats(x),who=recipient(x)
 const metrics=[['Coffee',x.dose+' g'],['Water',x.water+' g'],['Ratio','1:'+x.ratio]]
 const recipeRows=[['Method',x.vessel],['Brew time',x.seconds>0&&parts(x.seconds).join(':')],['Filter',x.filterType],['Water recipe',x.waterRecipe],['Temperature',String(x.tempC??'').trim()&&x.tempC+' °C'],['Grinder',x.grinder],['Grind setting',x.setting],['Cost',doseCost(x,x.dose)!==null&&costLabel(x)]]
 const personal=[['Brewed for',who==='me'?'Me':who==='others'?'Others':''],['I drank',who==='others'?(num(x.drankMl)||0)+' mL':''],['Finished brew',who==='others'&&x.yieldMl?x.yieldMl+' mL':''],[hasOverride(x)?'Caffeine logged':'Est. caffeine',mgLabel(mg(x))]]
 const bagRows=[['Roaster',x.roaster],['Origin',[x.region,x.country].filter(Boolean).join(', ')],['Producer',x.farmer],['Variety',x.variety],['Process',x.method],['Roast level',x.roastLevel],['Roast date',x.roast&&dateText(x.roast)],['Bean rest',x.roast&&restLabel(x)],['Bag size',x.bagSize&&x.bagSize+' g'],[bagName(x),a.state+' · '+count(a.list.length,'brew')],['Bag rating',a.rated?a.score:'']]
 return '<div class=detailSheet tabindex="0" role=region aria-label="Brew details">'+
 '<div class=detailDate>'+icon('cal')+esc(madeLabel(x))+(x.brewRating?'<strong>★ '+esc(x.brewRating)+' / 5</strong>':'')+'</div>'+
 detailMetrics(metrics)+
 detailGroup('Recipe',recipeRows)+detailGroup('Pour structure',pours.map(([k,v])=>[v,x[k]]))+detailGroup('My intake',personal)+radar([x])+
 (x.brewNotes?'<section><h3>Brew notes</h3><p class=brewNote>'+esc(x.brewNotes)+'</p></section>':'')+
 detailGroup('Next time',[['Change',x.nextTime]])+detailGroup('Coffee bag',bagRows)+'<small>'+esc(addedLabel(x))+'</small></div>'+
 '<div class=detailActions><button class=soft id=makeCard>Share brew card</button><button class=primary id=edit>Edit brew</button></div>'
}
function edit(id){
 const x=logs.find(x=>x.id===id)
 show(esc(x.name||x.country||'Coffee'),brewDetails(x))
 $('#makeCard').onclick=()=>brewCard(x)
 $('#edit').onclick=()=>replaceDraft({...x,...coffeeMeta(x)})
}
function mergeBackups(data,current){
 const all=[...new Map([...migrate(data),...current].map(x=>[x.id,x])).values()]
 return all.map(x=>{
  const local=current.find(y=>forCoffee(x,y)&&metaFields.some(k=>Object.hasOwn(y,k)))
  const any=all.find(y=>forCoffee(x,y)&&metaFields.some(k=>Object.hasOwn(y,k)))
  return local||any?{...x,...metaFrom(local||any)}:x
 })
}
$('#settings').innerHTML=icon('gear')
$('#settings').onclick=()=>{show('Settings',brewLocale.panel()+'<button class="soft customise" onclick="manageAll()">Customise menus</button>'+appearancePanel()+restSettings()+tastingSettings()+devicePanel()+'<button class=soft id=export>Export backup</button><p><label>Restore backup<input type=file accept=".json" id=restore></label></p>')
brewLocale.wire()
wireAppearance()
$('#tasteDefault').onchange=e=>{localStorage.brewTasteDelay=e.target.value}
$('#export').onclick=()=>downloadCopy(localCopy(inventory,logs),today())
$('#restore').onchange=async e=>{try{let data=JSON.parse(await e.target.files[0].text());const importedMenus=data.menus,extra=data.wishlist||[]
if(!Array.isArray(extra)||extra.some(x=>!x||typeof x.wid!=='string'||!x.wid||typeof x.name!=='string'||!x.name))throw Error()
const combined=[...new Map([...extra,...wishlist].map(w=>[w.wid,w])).values()]
const incoming=Array.isArray(data)?null:data.bags,imported=Array.isArray(data.grinders)?data.grinders:[]
data=Array.isArray(data)?data:data.brews
if(incoming&&(!Array.isArray(incoming)||!incoming.every(x=>Number.isSafeInteger(x.id)&&typeof x.bagId==='string'&&x.bagId)))throw Error()
if(!Array.isArray(data)||!data.every(x=>x&&Number.isSafeInteger(x.id)&&Number.isInteger(x.seconds)&&/^\d{4}-\d\d-\d\d$/.test(x.date)&&!x.started&&x.vessel&&x.ratio))throw Error()
const merged=mergeBackups(data,logs)
const catalog=[...new Map([...(incoming?[]:catalogFrom(migrate(data))),...(incoming||[]),...inventory].map(b=>[b.bagId,b])).values()]
if(confirm((extra.length?brewLocale.tr('Shopping wishlist')+' · '+extra.length+'\n':'')+'Merge saved bags and '+count(data.length,'brew')+'? Existing entries will be kept.')&&commit(merged,catalog,combined)){saveEquipment(uniqueNames([...equipment.names,...imported,...merged.map(x=>x.grinder)]),equipment.last);restoreMenus(importedMenus);modal.close();go(2)}}catch{alert('Choose a valid Brew or older Crema backup.')}}}
const count=brewLocale.quant
const fmt=v=>+v.toFixed(2)
const joined=xs=>esc(xs.filter(Boolean).join(' · '))
const bagName=x=>"Bag "+String(x.bagId||"").slice(-5).toUpperCase()
function first(id){return Math.min(...logs.filter(y=>y.bagId===id).map(y=>y.id))}
function stats(x){
 const list=logs.filter(y=>forCoffee(x,y)).sort(newestMade)
 const used=fmt(list.reduce((s,b)=>s+num(b.dose),0)),rated=list.map(b=>ratingValue(b.brewRating)).filter(Boolean)
 const average=rated.length?(rated.reduce((a,b)=>a+b,0)/rated.length).toFixed(2):''
 const score=average?'★ '+average+' / 5':'Unrated'
 const done=x.closed??!!(x.bagSize&&used>=num(x.bagSize))
 const resting=!!x.unopened&&!list.length&&!done
 return {list,used,rated:rated.length,average,score,done,resting,state:done?'Finished':x.frozen?'Freezer':resting?'Resting':'Open'}
}
function notesField(x){return '<label class=wide>Tasting notes<textarea data-field="notes" id="notes" placeholder="Jasmine, peach, honey…">'+esc(x.notes)+'</textarea></label>'}
function reuse(id){
 const x=logs.find(y=>y.id===id)
 if(!x)return
 const bag=inventory.find(b=>forCoffee(b,x))
 const previousDraft=d.repeatOf?d.previousDraft:d
 // Copy recipe inputs only. Keep the prior draft separate from the new log.
 const recipe={}
 for(const k of ['vessel','filterType','dose','water','ratio','tempC','waterRecipe','grinder','setting','bloom','pours','agitation']){
  if(x[k]!=null)recipe[k]=x[k]
 }
 modal.close()
 d={...fresh(),...metaFrom(bag||{}),...recipe,repeatOf:id,previousDraft,id:null,addedAt:null,recipient:'me',seconds:0,brewRating:null,autoYield:true,brewNotes:'',nextTime:''}
 store();go(0)
}
function recipe(x){return '<button class=recipe onclick="edit('+x.id+')"><span>'+joined([madeLabel(x),addedLabel(x),portionSummary(x),restLabel(x),x.vessel,costLabel(x),x.brewRating?'★ '+x.brewRating+'/5':'Unrated'])+'</span><small>'+joined([x.dose+' g coffee',x.water+' g water','1:'+x.ratio,x.grinder,x.setting,...waterInfo(x),parts(x.seconds).join(':')])+'</small>'+(x.brewNotes?'<small class=brewNote>'+esc(x.brewNotes)+'</small>':'')+'</button>'}
function overview(x){
 const a=stats(x)
 return productLink(x)+'<p>'+joined([bagName(x),priceLabel(x),x.purchased&&'Purchased '+dateText(x.purchased),x.region,x.country,x.farmer,roasterLabel(x),x.method,...profile(x),x.roast&&'Roasted '+dateText(x.roast)])+'</p>'+(a.resting?'<div class=summarybox><strong>'+restLabel({roast:x.roast,date:today()})+'</strong><p>Unopened · Open this bag when you’re ready to brew.</p></div>':'<div class=summarybox><strong>'+a.score+'</strong> · '+a.rated+' of '+count(a.list.length,'brew')+' rated<p>'+joined([a.state,a.used+' g used',bagCostInfo(x,a),x.bagSize&&x.bagSize+' g bag',!a.done&&x.bagSize&&fmt(Math.max(0,x.bagSize-a.used))+' g left'])+'</p>'+(x.bagSize?'<progress max="100" value="'+(a.done?100:Math.min(100,100*a.used/num(x.bagSize)))+'"></progress>':'')+'</div>')
}
// Compare calendar days in UTC so a daylight-saving change never shifts bean age.
function bagAgeChart(bag,rows){
 const lang=document.documentElement.lang.split('-')[0]
 const [title,axis,best,change,missing,empty,more,average]=({
  en:['Rating By Bean Age','Days Since Roast','Highest Average','First To Latest','Add a roast date to see how your ratings change.','Rate a brew to start tracking this coffee.','Rate another day to see the trend.','Daily Average'],
  ar:['التقييم حسب عمر البن','الأيام منذ التحميص','أعلى متوسط','من الأول إلى الأحدث','أضف تاريخ التحميص لعرض تغيّر التقييمات.','قيّم تحضيرًا لبدء المتابعة.','قيّم تحضيرًا في يوم آخر لعرض التغيّر.','المتوسط اليومي'],
  es:['Valoración Por Edad Del Café','Días desde el tueste','Mejor media','Del primero al último','Añade la fecha de tueste para ver la evolución.','Valora una preparación para empezar.','Valora otro día para ver la evolución.','Media diaria'],
  it:['Voto Per Età Del Caffè','Giorni dalla tostatura','Media migliore','Dal primo voto a oggi','Aggiungi la data di tostatura per vedere i voti nel tempo.','Valuta una preparazione per iniziare.','Valuta un altro giorno per vedere la tendenza.','Media giornaliera'],
  pt:['Avaliação Por Idade Do Café','Dias desde a torra','Maior média','Da primeira à última','Adicione a data da torra para ver a evolução.','Avalie um preparo para começar.','Avalie outro dia para ver a evolução.','Média diária']
 })[lang]||[]
 const section=body=>'<section class="ageChart" translate="no"><h3>'+title+'</h3>'+body+'</section>'
 const roast=Date.parse(bag.roast)
 if(!Number.isFinite(roast))return section('<small>'+missing+'</small>')
 const grouped=new Map()
 for(const x of rows){
  const age=(Date.parse(x.date)-roast)/86400000,rating=ratingValue(x.brewRating)
  if(!rating||age<0||!Number.isInteger(age))continue
  if(!grouped.has(age))grouped.set(age,{age,date:x.date,n:0,sum:0})
  const g=grouped.get(age)
  g.n++;g.sum+=rating
 }
 const points=[...grouped.values()].sort((a,b)=>a.age-b.age)
 if(!points.length)return section('<small>'+empty+'</small>')
 const first=points[0],last=points.at(-1),mean=p=>p.sum/p.n
 const peak=Math.max(...points.map(mean)),delta=mean(last)-mean(first)
 const number=n=>n.toLocaleString(brewLocale.locale(),{maximumFractionDigits:2})
 const X=p=>points.length===1?175:34+282*(p.age-first.age)/(last.age-first.age)
 const Y=n=>16+(5-n)*32
 const ticks=points.filter((p,i)=>!i||p===last||(X(p)-X(last)<-38&&X(p)-X(first)>38))
 let prev=-100
 const ages=ticks.map(p=>{
  if(X(p)-prev<38)return ''
  prev=X(p)
  return '<text x="'+X(p)+'" y="166">'+p.age+'</text>'
 }).join('')
 const svg='<svg dir="ltr" viewBox="0 0 342 176" role="img" aria-label="'+title+'">'+
 [1,2,3,4,5].map(n=>'<text x="11" y="'+(Y(n)+4)+'">'+n+'</text><path d="M26 '+Y(n)+'H326" stroke="var(--edge)"/>').join('')+
 '<polyline points="'+points.map(p=>X(p)+','+Y(mean(p))).join(' ')+'" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linejoin="round"/>'+
 points.map(p=>'<circle cx="'+X(p)+'" cy="'+Y(mean(p))+'" r="4.5" fill="var(--accent)" stroke="var(--glass)" data-age="'+p.age+'"><title>'+count(p.age,'day')+' · '+number(mean(p))+' ★</title></circle>').join('')+ages+'</svg>'
 const text=p=>count(p.age,'day')+' · '+number(mean(p))+' ★ · '+count(p.n,'brew')
 const choices=points.map(p=>'<option value="'+p.age+'" '+(p===last?'selected':'')+'>'+text(p)+' · '+dateText(p.date)+'</option>').join('')
 const peaks=points.filter(p=>mean(p)===peak)
 const stats=points.length>1?'<div class="ageStats"><div>'+best+'<b>'+number(peak)+' ★'+(peaks.length===1?' · '+count(peaks[0].age,'day'):'')+'</b></div><div>'+change+'<b><bdi>'+(delta>0?'+':'')+number(delta)+' ★</bdi></b></div></div>':''
 return section(stats+svg+'<div class="ageAxis">'+axis+'</div><label>'+average+'<select aria-label="'+average+'">'+choices+'</select></label>'+(points.length===1?'<small>'+more+'</small>':''))
}
function wireAgeChart(){
 const svg=$('.ageChart svg')
 if(!svg)return
 const select=$('.ageChart select'),dots=[...svg.querySelectorAll('[data-age]')]
 const highlight=()=>dots.forEach(dot=>{
  const chosen=dot.dataset.age===select.value
  dot.setAttribute('r',chosen?6:4.5)
  dot.setAttribute('stroke',chosen?'var(--text)':'var(--glass)')
  dot.setAttribute('stroke-width',chosen?2:1)
 })
 select.onchange=highlight
 svg.onclick=e=>{
  const pos=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse())
  const distance=d=>Math.abs(d.cx.baseVal.value-pos.x)
  select.value=dots.reduce((a,b)=>distance(a)<=distance(b)?a:b).dataset.age
  highlight()
 }
 highlight()
}
function bagDetails(x,a){
 const size=bagValue(num(x.bagSize)),n=a.list.length
 const metrics=a.resting?[['Bag size',size&&size+' g'],['Price',priceLabel(x)]]:
 [['Brews',String(n)],['Used',a.used+' g'],[a.done?'Bag size':'Left',size&&(a.done?size:fmt(Math.max(0,size-a.used)))+' g']]
 const origin=[['Roaster',x.roaster],['Country',x.country],['Region',x.region],['Producer',x.farmer],['Variety',x.variety],['Process',x.method]]
 const roast=[['Resting target',targetText(x)],['Caffeine',x.cafType],['Roast level',x.roastLevel],['Roast date',x.roast&&dateText(x.roast)],['Bean rest',!a.done&&x.roast&&restLabel({roast:x.roast,date:today()})]]
 const cost=n&&size&&priceKnown(x)?a.list.reduce((s,b)=>s+doseCost(x,b.dose),0):null
 const purchase=[['Purchased',x.purchased&&dateText(x.purchased)],['Bag size',!a.done&&!a.resting&&size&&size+' g'],['Bag price',!a.resting&&priceLabel(x)],['Cost brewed',cost!==null&&money(cost)],['Avg. per brew',cost!==null&&money(cost/n)]]
 const history=a.list.map(b=>'<button type=button class=bagBrew onclick="edit('+b.id+')"><span><b>'+esc(b.vessel)+'</b><small>'+joined([madeLabel(b),b.dose&&b.dose+' g',b.ratio&&'1:'+b.ratio,b.seconds&&parts(b.seconds).join(':')])+'</small></span><strong>'+(b.brewRating?'★ '+esc(b.brewRating):'')+'</strong><span aria-hidden=true>›</span></button>').join('')
 return '<div class="detailSheet bagSheet" tabindex="0" role=region aria-label="Coffee bag details">'+
 '<div class=detailDate>'+icon('bean')+joined([a.state,bagName(x)])+(a.rated?'<strong>'+esc(a.score)+'</strong>':'')+'</div>'+
 detailMetrics(metrics)+(size&&!a.resting?'<progress aria-label="Bag used" max="100" value="'+(a.done?100:Math.min(100,100*a.used/size))+'"></progress>':'')+
 restTools(x,a)+forecast(x,a)+
 (n?bagAgeChart(x,a.list):'')+
 (x.notes?'<section><h3>Tasting notes</h3><p class=brewNote>'+esc(x.notes)+'</p></section>':'')+
 detailGroup('Coffee',origin)+detailGroup('Roast',roast)+detailGroup('Purchase',purchase)+productLink(x)+
 freezeInfo(x,a)+bestBrew(a)+radar(a.list)+
 (n?'<section><h3>Brews</h3><div class=ratingCount>'+a.rated+' of '+count(n,'brew')+' rated</div>'+history+'</section>':'')+deleteBagButton()+'</div>'+
 '<div class="detailActions bagActions"><button class=soft id=update>Edit bag</button><button class=soft id=status '+(a.resting||x.frozen||x.lots?.length?'hidden':'')+'>'+(a.done?'Reopen bag':'Finish bag')+'</button><button class=primary id=next '+(x.frozen?'hidden':'')+'>'+(a.resting?'Open bag':a.done?'Start another bag':n?'Brew again':'New brew')+'</button></div>'
}
function deleteBagButton(){
 return '<button class="deleteBag danger" type=button>Delete bag</button>'
}
function askDeleteBag(b,editing=false){
 const related=logs.filter(x=>forCoffee(b,x))
 const n=related.length
 show('Delete bag?', '<p>Remove <strong>'+esc(b.name||b.country||bagName(b))+'</strong> from Bags and coffee purchases? This also removes any frozen doses.</p>'+
 (n?'<p>Your '+count(n,'brew')+' will stay in Brews unless you select the option below.</p><label class="deleteLinked"><input type="checkbox" id="removeLinked"> Also delete '+count(n,'linked brew')+'</label>':'')+
 '<div class="foot"><button id=cancelDelete>Cancel</button><button class="danger" id=confirmDelete>Delete bag</button></div>')
 $('#cancelDelete').onclick=()=>{modal.close();if(!editing)openCoffee(b.id)}
 $('#cancelDelete').focus()
 const check=$('#removeLinked'),approve=$('#confirmDelete')
 if(check)check.onchange=()=>{approve.textContent=check.checked?'Delete bag and '+count(n,'brew'):'Delete bag'}
 approve.onclick=()=>{
  const remove=!!check?.checked
  if(!inventory.some(x=>forCoffee(x,b))){modal.close();go(2);return}
  const ids=new Set(related.map(x=>x.id))
  const keep=remove?logs.filter(x=>!forCoffee(x,b)||!ids.has(x.id)):logs
  if(!commit(keep,inventory.filter(x=>!forCoffee(x,b))))return
  reconcileDraft()
  modal.close();go(2)
 }
}
function openCoffee(id){
 const x=inventory.find(y=>y.id===id)
 if(!x)return go(2)
 const a=stats(x)
 show(esc(x.name||x.country),bagDetails(x,a))
 wireAgeChart()
 modal.scrollTop=0
 $('#status').onclick=()=>{if(commit(logs,inventory.map(b=>b===x?{...b,closed:!a.done}:b))){bagView=a.done?'Open':'Finished';render();openCoffee(id)}}
 $('.bagSheet .deleteBag').onclick=()=>askDeleteBag(x)
 $('#update').onclick=()=>{modal.close();editBag(x)}
 $('#next').onclick=()=>{
 if(a.resting)return openRested(id)
 if(a.done){modal.close();editBag({...x,id:null,bagId:null,roast:'',price:null,purchased:null,closed:null,notes:x.notes,frozen:null,lots:[]})}else if(a.list.length)reuse(a.list[0].id);else replaceDraft({...fresh(),...metaFrom(x)})}
}
const normal=s=>String(s||'').trim().normalize('NFD').toLowerCase().replace(/[^a-z]/g,'')
const countries=new Map(Object.keys(atlas).map(n=>[normal(n),n]))
for(const [k,v] of Object.entries({drc:'Dem. Rep. Congo',democraticrepublicofthecongo:'Dem. Rep. Congo',ivorycoast:"Côte d'Ivoire",dominicanrepublic:'Dominican Rep.',usa:'United States of America',unitedstates:'United States of America',burma:'Myanmar',columbia:'Colombia',timorleste:'Timor-Leste',easttimor:'Timor-Leste',png:'Papua New Guinea',hawaii:'United States of America',southsudan:'S. Sudan',vietname:'Vietnam'}))countries.set(k,v)
const originName=x=>brewLocale.country(x.country)||countries.get(normal(x.country))||String(x.country||'').trim()||'Unknown origin'
function summary(){dashboard.renderBoard()}
function timeFields(){
 const [mm,ss]=parts(d.seconds||0)
 return '<fieldset class="wide duration"><legend>Total brew time</legend><div class=units><label><input aria-label="Minutes" inputmode=numeric id=min maxlength=5 placeholder="0" value="'+esc(d.min??(d.seconds?Number(mm):''))+'"> min</label><label><input aria-label="Seconds" inputmode=numeric id=sec maxlength=2 placeholder="00" value="'+esc(d.sec??(d.seconds?ss:''))+'"> sec</label></div></fieldset>'
}
let bagView='Open'
function bagMore(){
 show('More options','<div class=bagMoreList><button class=soft onclick="directory()">Roaster directory</button><button class=soft onclick="wishes()"><span>Shopping wishlist</span><b>'+wishlist.length+'</b></button></div>')
}
function forecast(b,a){
 if(a.state!=='Open'||!bagValue(num(b.bagSize)))return ''
 const left=Math.max(0,fmt(num(b.bagSize)-a.used-frozenWeight(b)))
 const doses=(a.list.length?a.list:logs).map(x=>num(x.dose)).filter(n=>Number.isFinite(n)&&n>0)
 const dose=doses.length?doses.reduce((s,n)=>s+n,0)/doses.length:26.5
 const n=Math.floor(left/dose+1e-8),date=finishEstimate(b,a)
 return '<span class=forecast><strong><span translate=no>'+esc(count(n,'brew')+' '+brewLocale.tr('remaining'))+'</span></strong><small dir=auto>≈ '+fmt(dose)+' g / '+count(1,'brew').slice(2)+'</small></span>'+
 (date?'<span class=finishLine><span>Estimated finish date</span> · '+date+'</span>':'')
}
function restRing(b){
 const due=readyDate(b)
 if(!due)return ''
 const age=Math.max(0,(Date.parse(today())-Date.parse(b.roast))/86400000)
 const ready=today()>=due,fraction=ready?1:Math.min(.99,age/Math.max(1,num(b.target)))
 const dash=Array.from({length:24},(_,i)=>{
  const n=Math.max(0,Math.min(1,24*fraction-i))
  const arc=(r,color)=>'<circle cx="36" cy="36" r="31" pathLength="240" transform="rotate('+(i*15-88)+' 36 36)" stroke="'+color+'" stroke-dasharray="'+r+' 240"/>'
  return arc(4,'var(--edge)')+(n?arc(4*n,'currentColor'):'')
 }).join('')
 const center=ready?'<path d="M25 36l8 8 15-17" stroke-width="4.5" stroke="currentColor" stroke-linejoin="round"/>':''
 const tag=ready?'button':'span'
 return '<'+tag+' class="restRing'+(ready?' complete':'')+'" '+(ready?'type=button aria-label="'+esc(brewLocale.tr('Open bag')+' · '+labelBag(b))+'" onclick="openRested('+b.id+')"':'role=img aria-label="'+esc(targetText(b))+'"')+'><svg viewBox="0 0 72 72" stroke-width="3.25" stroke-linecap="round" fill="none" aria-hidden=true>'+dash+center+'</svg>'+(ready?'':'<small dir=ltr>'+Math.floor(100*fraction)+'%</small>')+'</'+tag+'>'
}
function openRested(id){
 const x=inventory.find(b=>b.id===id)
 if(!x||stats(x).state!=='Resting')return
 if(commit(logs,inventory.map(b=>b===x?{...b,unopened:false}:b))){
  bagView='Open';go(2);openCoffee(id)
 }
}
function refreshRest(){
 checkRest()
 if(lastRestDay===today())return
 lastRestDay=today()
 if($('#bagList'))$('#'+bagView.toLowerCase()+'Tab')?.click()
 const id=$('.restInfo')?.dataset.id
 if(id&&modal.open)openCoffee(Number(id))
}
let lastRestDay=today()
function renderBags(){
 const rows=beans().map(b=>({b,a:stats(b)}))
 const states=['Open','Resting','Freezer','Finished']
 const inTab=(r,state)=>r.a.state===state||state==='Freezer'&&r.b.lots?.length
 const empty=['No open bags. Check Resting for unopened coffees.','No unopened bags. Add a bag and choose Resting.','Open a bag’s details to freeze it or store individual doses.','No finished bags yet.']
 main.innerHTML+='<div class="row coffeeHeading"><h2>Your coffees</h2><button class=primary onclick="editBag()">+ Add bag</button><button class=soft id=bagMore aria-label="More options" onclick="bagMore()">•••</button></div>'+searchTools(inventory,true)+'<div class=ranges role=tablist aria-label="Coffee bags">'+states.map(state=>'<button role=tab id="'+state.toLowerCase()+'Tab" aria-controls=bagList>'+state+' ('+rows.filter(r=>inTab(r,state)).length+')</button>').join('')+'</div><div id=bagList role=tabpanel></div>'
 const tabs=states.map(state=>$('#'+state.toLowerCase()+'Tab'))
 function select(i){
 bagView=states[i]
 tabs.forEach((t,j)=>{t.setAttribute('aria-selected',i===j);t.tabIndex=i===j?0:-1})
 const panel=$('#bagList')
 panel.setAttribute('aria-labelledby',tabs[i].id)
 const visible=rows.filter(r=>inTab(r,bagView)&&matches(r.b))
 if(bagView==='Resting')visible.sort((x,y)=>(x.b.roast||'9999').localeCompare(y.b.roast||'9999'))
 panel.innerHTML=visible.map(({b,a})=>bagCard(b,a)).join('')||'<p>'+(rows.some(r=>inTab(r,bagView))?'No matching bags.':empty[i])+'</p>'
 }
 tabs.forEach((t,i)=>{
 t.onclick=()=>select(i)
 t.onkeydown=e=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();const j=e.key==='Home'?0:e.key==='End'?3:(i+(e.key==='ArrowLeft'?3:1))%4;select(j);tabs[j].focus()}}
 })
 $('#searchLog').oninput=$('#filterLog').onchange=()=>select(states.indexOf(bagView))
 select(states.indexOf(bagView))
}
function restLine(b){
 const now=today(),age=(Date.parse(now)-Date.parse(b.roast))/86400000
 const left=(Date.parse(readyDate(b))-Date.parse(now))/86400000
 const lang=document.documentElement.lang.split('-')[0]
 const elapsed=({ar:age+' يوم منذ التحميص',es:age+' d desde el tueste',pt:age+' d desde a torra',it:age+' g dalla tostatura'})[lang]||restLabel({roast:b.roast,date:now})
 const target=left<=0?brewLocale.tr('Ready to brew'):({ar:'باقي '+left,es:'faltan '+left,pt:'faltam '+left,it:'mancano '+left})[lang]||left+' till target'
 return elapsed+(lang==='ar'?'، ':', ')+target
}
function bagCard(b,a){
 const weight=bagValue(num(b.bagSize)),remaining=weight?fmt(Math.max(0,weight-a.used)):null
 const ring=a.state==='Resting'?restRing(b):''
 const place=[b.region,b.name&&b.country].filter(Boolean).join(', ')
 const origin=joined([b.roaster,place])
 const roasted=b.roast&&dateText(b.roast)
 const facts=a.resting?
 [['Roasted',roasted],['Bag size',weight&&weight+' g'],['Price',priceLabel(b)]]:
 [['Brews',String(a.list.length)],[a.done||!weight?'Used':'Remaining',(a.done||!weight?a.used:remaining)+' g'],['Roasted',roasted]]
 const badge=b.frozen?'Frozen':a.resting?(b.roast?restLabel({roast:b.roast,date:today()}):'Unopened'):a.rated?'★ '+a.average:''
 const bar=weight&&!a.done&&!a.resting?'<span class=bagTrack aria-hidden=true><span style="width:'+Math.min(100,remaining/weight*100)+'%"></span></span>':''
 return swipeCard('bag',b.id,'<button type=button class="card bagCard" onclick="openCoffee('+b.id+')">'+
 '<span class="'+(ring?'ringHead':'')+'"><span class=bagHead><b>'+esc(b.name||b.country||bagName(b))+'</b>'+(ring?'<strong class=restLine translate=no>'+esc(restLine(b))+'</strong>':badge?'<strong>'+esc(badge)+'</strong>':'')+'</span>'+
 (origin?'<span class=bagOrigin>'+origin+'</span>':'')+
 '</span>'+(b.notes?'<span class=bagFlavour>'+esc(b.notes)+'</span>':'')+
 '<span class=bagFacts>'+facts.filter(([,v])=>v).map(([label,v])=>'<span><small>'+label+'</small><b>'+esc(v)+'</b></span>').join('')+'</span>'+bar+
 forecast(b,a)+'<span class=bagHint>'+joined([b.frozen?'Frozen '+dateText(b.frozen):b.lots?.length?frozenWeight(b)+' g frozen':'',a.resting&&!b.frozen&&!ring&&targetText(b)])+'</span></button>'+ring)

}
function addFromBrew(){editBag(!d.bagId&&!d.id?metaFrom(d):{},true)}
function editBag(b={},back=false,wid=null){
 go(2)
 const bagInput=(k,t,p,type,wide)=>entry(k,t,p,type,wide,b)
 const canRest=!b.id||(!stats(b).done&&!stats(b).list.length)
 const resting=b.id?b.unopened:!back
 const statusField=canRest?'<fieldset class="wide bagState"><legend>Bag status</legend><label><input type=radio name=bagStatus id=unopened '+(resting?'checked':'')+'>Resting</label><label><input type=radio name=bagStatus '+(!resting?'checked':'')+'>Open</label><small>Resting bags stay out of the brew menu until opened.</small></fieldset>':''
 const fields=statusField+importBox(b)+bagOptions(b)+bagInput('name','Coffee name','e.g. Halo Beriti','text',true)+bagInput('roaster','Roaster','Roaster name','text',true)+bagInput('country','Country','Ethiopia')+bagInput('region','Region','Yirgacheffe')+bagInput('farmer','Farmer / producer','Farmer or washing station','text',true)+bagInput('variety','Variety','e.g. SL28, SL34','text',true)+menuField('method',b)+menuField('roastLevel',b)+bagInput('roast','Roast date','','date')+bagInput('bagSize','Bag size (g)','e.g. 250','num')+bagInput('price','Bag price (OMR)','e.g. 5.500','num')+entry('purchased','Purchase date','','date',false,{purchased:b.id?b.purchased:today()})+notesField(b)
 main.innerHTML='<div class="card editor"><h2>'+icon('bean')+(b.id?'Edit bag':'Add bag')+'</h2><form id=bagForm><div class=fields>'+fields+'</div><div class=foot><button type=button id=cancel>Cancel</button><button type=button id=saveBag class=primary>Save bag</button></div>'+(b.id?deleteBagButton():'')+'</form></div>'
 if(b.id)$('#bagForm .deleteBag').onclick=()=>askDeleteBag(b,true)
 wireImport(b)
 wireHistory(!b.id)
 $('#cancel').onclick=()=>go(back?0:2)

 // Return accepts a completion without implicitly saving and navigating away.
 $('#bagForm').onsubmit=e=>e.preventDefault()
 $('#saveBag').onclick=()=>{
 if(!$('#bagForm').reportValidity())return
 const x={...b,unopened:!!$('#unopened')?.checked,productUrl:publicLink($('#productUrl').value),bagId:b.bagId||crypto.randomUUID(),id:b.id||Date.now()}
 for(const k of [...beanKeys,'roaster','variety','roastLevel','price','purchased','notes','bagSize'])x[k]=$('#'+k).value.trim()

 x.target=$('#target').value.trim()
 x.cafType=$('#cafType').value;x.cafRate=$('#cafRate').value.trim()
 if(x.target&&(!Number.isInteger(num(x.target))||num(x.target)<0||num(x.target)>3650))return alert('Set a resting target of 0 to 3650 whole days.')
 if(x.cafRate&&!(num(x.cafRate)>=0&&isFinite(num(x.cafRate))))return alert('Enter a non-negative caffeine rate.')
 if(x.lots?.length&&x.bagSize&&num(x.bagSize)<stats(x).used+frozenWeight(x))return alert('Check the bag size against the frozen and used weights.')
 if(!x.name&&!x.country){alert('Enter a coffee name or country.');$('#name').focus();return}
 if(x.bagSize&&!bagValue(num(x.bagSize)))return alert('Enter a positive weight in grams.')
 if(x.price!==''&&(!/^(?:[0-9]+(?:[.,][0-9]{0,3})?|[.,][0-9]{1,3})$/.test(x.price)||!Number.isSafeInteger(Math.round(num(x.price)*1000)))){alert('Enter a non-negative OMR amount with up to three decimal places.');$('#price').focus();return}
 x.price=x.price===''?null:num(x.price)
 x.bagSize=bagValue(num(x.bagSize))
 if(x.roast&&logs.some(y=>forCoffee(x,y)&&x.roast>y.date))return alert('The roast date must be on or before the first brew.')
 if(!commit(logs,[x,...inventory.filter(y=>!forCoffee(x,y))],wid?wishlist.filter(w=>w.wid!==wid):wishlist))return
 if(x.roaster&&customMenus.roaster&&!customMenus.roaster.some(o=>o.value.toLowerCase()===x.roaster.toLowerCase()))persistMenu('roaster',[{value:x.roaster},...customMenus.roaster])
 if(x.unopened||x.frozen){
 if(forCoffee(d,x)){Object.assign(d,metaFrom({}));store()}
 }else if(back||forCoffee(d,x)||(!d.bagId&&!d.id&&!b.id)){Object.assign(d,metaFrom(x));store()}
 bagView=stats(x).state
 go(back&&!x.unopened?0:2)
 }
}




const ripple='<svg class=ripple aria-hidden="true" viewBox="0 0 440 110" preserveAspectRatio="none">'+Array.from({length:27},(_,i)=>'<path d="M0 '+(67+2*i)+' C100 '+(140-i*4)+' 134 '+(-76+i*6)+' 246 '+(38+2*i)+' S380 '+(136-i*6)+' 454 '+(4+i*3)+'"/>').join('')+'</svg>'
const presetGrinders=['Comandante C40','1Zpresso ZP6 Special','1Zpresso K-Ultra','1Zpresso Q2','Fellow Ode Gen 2','Fellow Opus','Timemore C3','Timemore Sculptor 078','Baratza Encore','Baratza Encore ESP','Kingrinder K6','Mahlkönig EK43','Niche Zero','DF64 Gen 2']
function uniqueNames(list){
 const seen=new Set()
 return list.filter(v=>typeof v==='string').map(v=>v.trim()).filter(v=>{const k=v.toLowerCase();if(!k||seen.has(k))return false;seen.add(k);return true})
}
let equipment=JSON.parse(localStorage.brewEquipment||'null')||{names:uniqueNames([d.grinder,...logs.map(x=>x.grinder)]),last:''}
function saveEquipment(names,last){
 try{localStorage.brewEquipment=JSON.stringify({names,last});equipment={names,last};changedSettings();return true}
 catch{alert('Could not save your grinders. Check browser storage.');return false}
}




































const palettes={Mint:'#8de2bd',Sky:'#91caff',Lilac:'#c5adff',Rose:'#ffaac6',Apricot:'#ffb784',Gold:'#f1d378'}
function validHex(value){
 const digits=String(value??'').trim().replace(/^#/,'')
 if(!/^(?:[a-f0-9]{3}|[a-f0-9]{6})$/i.test(digits))return ''
 return '#'+(digits.length===3?[...digits].map(c=>c+c).join(''):digits).toLowerCase()
}
function readAppearance(saved){
 const custom=validHex(saved?.custom)
 const colour=Object.hasOwn(palettes,saved?.colour)||saved?.colour==='Custom'&&custom?saved.colour:'Mint'
 return {mode:saved?.mode==='oled'?'oled':'dark',colour,custom:custom||palettes[colour]}
}
let prefs=readAppearance(JSON.parse(localStorage.brewTheme||'null'))
if(localStorage.brewTheme)try{localStorage.brewTheme=JSON.stringify(prefs)}catch{}
function accentTones(hex){
 const rgb=hex.slice(1).match(/../g).map(x=>parseInt(x,16))
 function luminance(values){
  return values.reduce((total,v,i)=>{
   const c=v/255
   return total+[.2126,.7152,.0722][i]*(c<=.04045?c/12.92:((c+.055)/1.055)**2.4)
  },0)
 }
 // Keep the chosen fill exact. Use a lighter tint where text sits on dark glass.
 const l=luminance(rgb)
 let ink=rgb
 for(let step=1;luminance(ink)<.36&&step<=20;step++)ink=rgb.map(c=>Math.round(c+(255-c)*step/20))
 return {accent:'#'+ink.map(c=>c.toString(16).padStart(2,'0')).join(''),on:l<.18?'#ffffff':l<.26?'#000000':'#0c1916'}
}
function applyTheme(){
 const root=document.documentElement,hex=palettes[prefs.colour]||prefs.custom
 const tones=accentTones(hex)
 root.dataset.mode=prefs.mode;root.dataset.colour=prefs.colour
 root.style.setProperty('--chosen',hex)
 root.style.setProperty('--accent',tones.accent)
 root.style.setProperty('--on',tones.on)
 document.querySelector('meta[name="theme-color"]').content=prefs.mode==='oled'?'#000000':'#101314'
}
function changeTheme(key,value){
 if(key==='custom'){
  const hex=validHex(value)
  if(!hex)return
  prefs.custom=hex;prefs.colour='Custom'
 }else prefs[key]=value
 applyTheme()
 try{localStorage.brewTheme=JSON.stringify(prefs)}catch{alert('Colour changed for this session only.')}
 modal.querySelectorAll('[data-pref]').forEach(el=>el.setAttribute('aria-pressed',prefs[el.dataset.pref]===el.value))
 const custom=$('#customAccent'),hex=$('#accentHex')
 if(custom&&hex){
  custom.value=prefs.custom
  if(document.activeElement!==hex)hex.value=prefs.custom.toUpperCase()
  $('#customRow').classList.toggle('chosen',prefs.colour==='Custom')
 }
}
function appearancePanel(){
 const control=(k,v,label,extra='')=>'<button type=button data-pref="'+k+'" value="'+v+'" aria-pressed="'+(prefs[k]===v)+'" onclick="changeTheme(this.dataset.pref,this.value)" '+extra+'>'+label+'</button>'
 return '<h3>Background</h3><div class=modes>'+control('mode','dark','<i></i>Dark')+control('mode','oled','<i></i>OLED black')+'</div><h3>Accent colour</h3><div class=colours>'+Object.entries(palettes).map(([n,c])=>control('colour',n,'<span></span>'+n,'class=swatch style="--swatch:'+c+'"')).join('')+'</div>'+
 '<div id=customRow class="'+(prefs.colour==='Custom'?'chosen':'')+'"><input type=color id=customAccent aria-label="Pick any accent colour" value="'+prefs.custom+'">'+control('colour','Custom','Custom')+'<input id=accentHex aria-label="Custom hex colour" spellcheck=false autocomplete=off maxlength=7 value="'+prefs.custom.toUpperCase()+'"></div>'
}
function wireAppearance(){
 const picker=$('#customAccent'),field=$('#accentHex')
 let edited=false
 picker.oninput=picker.onchange=()=>changeTheme('custom',picker.value)
 field.oninput=()=>{
  edited=true;field.setCustomValidity('')
  if(/^#?[a-f0-9]{6}$/i.test(field.value))changeTheme('custom',field.value)
 }
 field.onblur=()=>{
  if(edited&&validHex(field.value))changeTheme('custom',field.value)
  edited=false
  field.value=prefs.custom.toUpperCase()
 }
 field.onkeydown=e=>{
  if(e.key==='Escape'){e.preventDefault();field.value=prefs.custom.toUpperCase()}
  if(e.key==='Enter'){
   e.preventDefault()
   if(validHex(field.value))field.blur()
   else{field.setCustomValidity('Enter a colour such as #8DE2BD.');field.reportValidity()}
  }
 }
}
applyTheme()
function waterInfo(x){return [x.filterType,x.waterRecipe,String(x.tempC??'').trim()&&x.tempC+' °C']}
function brewRow(x){
 const method=esc(x.vessel)
 const duration=x.seconds>0?'<span class=brewDuration title="'+esc(brewLocale.tr('Total brew time'))+'">'+icon('time')+'<bdi>'+parts(x.seconds).join(':')+'</bdi></span>':''
 const restDays=(Date.parse(x.date)-Date.parse(x.roast))/86400000
 const rest=x.roast&&Number.isInteger(restDays)&&restDays>=0?'<span class=brewRest><span>'+esc(restLabel(x))+'</span><span>'+esc(count(restDays,'day'))+'</span></span>':''
 const facts=[x.dose&&x.dose+' g','1:'+x.ratio].filter(Boolean).map(v=>'<span>'+esc(v)+'</span>').join('')+rest+(doseCost(x,x.dose)!==null?'<span>'+esc(costLabel(x))+'</span>':'')
 const shortWho=recipient(x)==='others'&&num(x.drankMl)?'<span>'+esc(portionSummary(x))+'</span><span><span>For others</span> · '+esc(num(x.drankMl))+' mL</span>':esc(portionSummary(x))
 return swipeCard('brew',x.id,'<article class="card brewRow"><button type=button class=brewMain onclick="edit('+x.id+')">'+
 '<span class=brewTop><b>'+esc(x.name||x.country||'Coffee')+'</b><time>'+esc(dateText(x.date))+'<span>'+esc(madeClock(x))+'</span></time></span>'+
 '<span class=brewMethod>'+icon('cone')+'<span>'+method+'</span><span class=brewWho>'+shortWho+'</span>'+(x.brewRating?'<strong>★ '+esc(x.brewRating)+'</strong>':'')+'</span>'+
 '<span class=brewFacts>'+facts+'</span></button>'+
 '<div class=brewBottom><span>'+esc(addedLabel(x))+'</span>'+duration+'</div></article>')
}
function hasOverride(x){return String(x.intake??'').trim()!==''&&Number.isFinite(num(x.intake))&&num(x.intake)>=0}
function addedTime(x){
 const stamp=x.addedAt??x.id
 return Number.isSafeInteger(stamp)&&stamp>=946684800000&&stamp<4102444800000?stamp:null
}
function clock12(value){
 return new Date(value).toLocaleTimeString(brewLocale.locale(),{hour:'numeric',minute:'2-digit',hour12:true}).replace(/\s+/g,' ')
}
function dateAndTime(value){
 return new Date(value).toLocaleDateString(brewLocale.locale(),{day:'numeric',month:'short',year:'numeric'})+' at '+clock12(value)
}
function addedLabel(x){
 const stamp=addedTime(x)
 return stamp?'Added '+dateAndTime(stamp):'Added time unavailable'
}
function recipient(x){
 if(x.recipient==='me'||x.recipient==='others')return x.recipient
 if(hasOverride(x))return 'legacy'
 if(x.byVolume)return num(x.drankMl)===num(x.yieldMl)?'me':'others'
 if(x.portion===0)return 'others'
 if(Number.isFinite(x.portion)&&x.portion>0&&x.portion<100)return 'legacy'
 return 'me'
}
function syncYield(x){
 // Preserve measured volumes from older entries.
 if(x.autoYield==null)x.autoYield=!String(x.yieldMl??'').trim()
 if(!x.autoYield)return
 const water=num(x.water)
 x.yieldMl=Number.isFinite(water)&&water>0?String(water):''
}
function volumeError(x){
 if(recipient(x)!=='others')return null
 const valid=v=>/^\d+(?:[.,]\d+)?$/.test(String(v??'').trim())&&Number.isFinite(num(v))
 if(!String(x.drankMl??'').trim())return null
 if(!valid(x.drankMl))return ['drankMl','Enter your serving in mL.']
 if(!num(x.drankMl))return null
 if(!valid(x.yieldMl)||num(x.yieldMl)<=0)return ['yieldMl','Enter the finished brew volume in mL.']
 if(num(x.drankMl)>num(x.yieldMl))return ['drankMl','Your serving exceeds the finished brew volume.']
 return null
}
function mg(x){
 const who=recipient(x),whole=Math.max(0,num(x.dose)||0)*(String(x.cafRate??'').trim()?num(x.cafRate):x.cafType==='Decaf'?0.3:x.cafType==='Low caffeine'?5:10)
 if(who==='legacy')return hasOverride(x)?num(x.intake):whole*x.portion/100
 if(who==='me')return whole
 return volumeError(x)||!num(x.drankMl)?0:whole*num(x.drankMl)/num(x.yieldMl)
}
function mgLabel(n){return Math.round(n).toLocaleString(brewLocale.locale())+' mg'}
function portionSummary(x){
 const who=recipient(x)
 if(who==='legacy')return 'Saved intake · '+mgLabel(mg(x))
 if(who==='me')return 'For me'
 return 'For others · '+(num(x.drankMl)?'I drank '+num(x.drankMl)+' mL':'None for me')
}
function intakeFields(){
 return '<div class="wide serving"><b>Who was this coffee for?</b>'+
 '<div class=ranges role=group aria-label="Brewed for"><button type=button id=forMe>For me</button><button type=button id=forOthers>For others</button></div>'+
 '<div id=mlFields>'+entry('drankMl','I drank (mL)','0','num')+'<div id=yieldWrap>'+entry('yieldMl','Finished brew (mL)','e.g. 400','num')+'</div><small>Leave your serving blank if you had none. Finished volume uses 1 mL per gram of water. Edit it if you measured the coffee.<button type=button class=soft id=resetYield hidden>Use water amount</button></small></div>'+
 '<div id=estimate aria-live=polite></div></div>'
}
function refreshEstimate(){
 const who=recipient(d),shared=who==='others'
 $('#mlFields').hidden=!shared
 if(shared){
 syncYield(d)
 if(d.autoYield)$('#yieldMl').value=d.yieldMl
 $('#resetYield').hidden=d.autoYield
 }
 $('#forMe').setAttribute('aria-pressed',String(who==='me'))
 $('#forOthers').setAttribute('aria-pressed',String(shared))
 $('#estimate').textContent=who==='legacy'?portionSummary(d)+' · Choose a recipient to replace this amount.':volumeError(d)?.[1]||((shared?'Your share':'Whole brew')+' · Est. '+mgLabel(mg(d))+' caffeine')
}
function wirePortion(){
 function choose(who){
 if(recipient(d)===who)return
 d.recipient=who
 delete d.portion;delete d.byVolume;delete d.intake
 refreshEstimate();store()
 }
 $('#resetYield').onclick=()=>{d.autoYield=true;refreshEstimate();store()}
 $('#forMe').onclick=()=>choose('me')
 $('#forOthers').onclick=()=>choose('others')
 refreshEstimate()
}
function periodStats(list,days,end=today()){
 const start=new Date(end+'T00:00:00Z')
 start.setUTCDate(start.getUTCDate()-days+1)
 const from=start.toISOString().slice(0,10)
 const rows=list.filter(x=>x.date>=from&&x.date<=end)
 return {count:rows.length,total:rows.reduce((n,x)=>n+mg(x),0)}
}
function intakeSummary(){
 const ranges=[['Week',7],['Month',30],['Year',365]]
 return '<div class=totals><details class=compare><summary>Compare periods</summary><table><thead><tr><th>Period</th><th>Brews</th><th>Est. caffeine</th></tr></thead><tbody>'+ranges.map(([name,days])=>{
 const a=periodStats(logs,days)
 return '<tr><th scope=row>'+name+'<small>Last '+days+' days</small></th><td>'+a.count+'</td><td>'+mgLabel(a.total)+'</td></tr>'
 }).join('')+'</tbody></table></details><details class=intake><summary>How caffeine is estimated</summary><p>Totals include today and count each saved brew once. For me counts the whole brew. For others counts only the mL you drank divided by the finished brew volume. The bag’s caffeine rate is used when specified. Regular coffee defaults to about 10 mg of caffeine per gram of dry coffee, based on a <a href="https://pubmed.ncbi.nlm.nih.gov/30716922/" target="_blank" rel="noopener">V60 study</a>. Beans, decaf processing and brewing methods can change the amount substantially.</p><p>For others, leave your serving blank to count zero caffeine. It still counts as a brew and uses the full dose for cost and inventory. Older entries keep their recorded intake until you change the recipient.</p></details></div>'
}
const filters=['V60 paper','CAFEC Abaca','CAFEC T-90','CAFEC T-92','CAFEC T-83','Orea flat paper','Kalita Wave paper','NextLevel Pulsar paper','Bleached paper','Unbleached paper','Metal mesh','Cloth','No filter']
const bagMenu=k=>k==='method'||k==='roastLevel'
function displayBagChoice(k,value){
 const button=$('#'+k+'Pick')
 button.textContent=value||(k==='method'?'Select method':'Select roast level')
 button.classList.toggle('muted',!value)
}
const menus={bagId:'Coffee',vessel:'Method',filterType:'Filter type',waterRecipe:'Water recipe / brand',grinder:'Grinder',method:'Processing method',roastLevel:'Roast level',roaster:'Roaster suggestions',country:'Country suggestions'}
let customMenus=JSON.parse(localStorage.brewMenus||'{}')
function defaults(k){
 if(k==='bagId')return beans().sort((a,b)=>stats(a).done-stats(b).done).map(x=>x.bagId)
 const source={vessel:vessels,filterType:filters,waterRecipe:['Filtered water','Lotus','Third Wave Water','Bottled water','Tap water','Reverse osmosis'],grinder:[...equipment.names,...presetGrinders],method:methods,roastLevel:['Ultra light','Light','Medium light','Medium','Medium dark','Dark'],roaster:[],country:Object.keys(atlas)}
 return uniqueNames([...source[k],...(bagMenu(k)||k==='country'||k==='roaster'?inventory:logs).map(x=>x[k])])
}
function menuOptions(k){
 const base=defaults(k),options=customMenus[k]||[]
 if(!customMenus[k])return base.map(value=>({value}))
 if(k==='bagId')return [...base.filter(id=>!options.some(o=>o.value===id)).map(value=>({value})),...options.filter(o=>base.includes(o.value))]
 return options
}
function persistMenu(k,list){
 const next={...customMenus,[k]:list}
 try{localStorage.brewMenus=JSON.stringify(next);customMenus=next;changedSettings();return true}
 catch{alert('Unable to save menus. Check browser storage.');return false}
}
function restoreMenus(data){
 for(const k of Object.keys(menus)){
 const rows=data?.[k]
 if(!Array.isArray(rows)||!rows.every(o=>typeof o?.value==='string'&&o.value.trim()&&(!o.label||typeof o.label==='string')))continue
 const values=new Set(rows.map(o=>o.value))
 persistMenu(k,[...rows,...(customMenus[k]||[]).filter(o=>!values.has(o.value))])
 }
}
function optionName(k,o){
 if(k!=='bagId')return o.value
 const x=inventory.find(b=>b.bagId===o.value)
 return o.label||x?.name||x?.country||(d.id&&d.bagId===o.value?((d.name||d.country||'Coffee')+' · Deleted bag'):'Coffee')
}
function bagDetail(id){
 const b=inventory.find(x=>x.bagId===id)
 return b?joined([roasterLabel(b),b.country,b.region,...profile(b),b.bagSize&&b.bagSize+' g',bagName(b),stats(b).state]):''
}
function menuField(k,model=d){
 const label=menus[k],value=model[k]||'',row=menuOptions(k).find(o=>o.value===value)
 const prompt={bagId:'Choose coffee',vessel:'Select method',filterType:'Select filter',waterRecipe:'Select water',grinder:'Select grinder',method:'Select method',roastLevel:'Select roast level'}
 const half=k==='grinder'||k==='waterRecipe'
 return '<div class="'+(half?'':'wide')+'"><div class=row><div class=label id="'+k+'Label">'+label+'</div>'+(k==='bagId'?'<button class="small soft" type=button onclick="addFromBrew()">+ Add bag</button>':'')+'</div>'+(bagMenu(k)?'<input type=hidden id="'+k+'" value="'+esc(value)+'">':'')+'<button type=button id="'+k+'Pick" aria-haspopup=dialog aria-labelledby="'+k+'Label '+k+'Pick" class="pick '+(value?'':'muted')+'" onclick="menuPicker(\''+k+'\')">'+esc(value?optionName(k,row||{value}):prompt[k])+'</button></div>'
}
function chooseOption(k,value){
 if(bagMenu(k)){
 $('#'+k).value=value;$('#'+k).dispatchEvent(new Event('input',{bubbles:true}));displayBagChoice(k,value);modal.close();return
 }
 if(k==='bagId'){const x=inventory.find(b=>b.bagId===value);if(x)Object.assign(d,metaFrom(x))}
 else d[k]=value
 if(k==='grinder')saveEquipment(uniqueNames([value,...equipment.names]),value)
 store();modal.close();render()
}
function menuPicker(k){
 const list=menuOptions(k).filter(o=>!o.hidden&&(k!=='bagId'||inventory.some(b=>b.bagId===o.value&&!b.frozen&&!stats(b).resting))),current=bagMenu(k)?$('#'+k).value:d[k]
 show(menus[k],'<div class="row tools"><button class=soft id=addOption>'+(k==='bagId'?'+ Add bag':'+ Add option')+'</button><button id=manage>Customise</button></div><div class="scroll options">'+list.map((o,i)=>'<button type=button data-index="'+i+'" class="'+(current===o.value?'active':'')+'"><span>'+esc(optionName(k,o))+(k==='bagId'?'<small>'+bagDetail(o.value)+'</small>':'')+'</span>'+(current===o.value?icon('check'):'')+'</button>').join('')+(!list.length?k==='bagId'&&inventory.some(b=>stats(b).resting)?'<button onclick="modal.close();bagView=&#39;Resting&#39;;go(2)">View resting bags</button>':'<p>No visible options yet.</p>':'')+'</div>'+(current&&!['bagId','vessel'].includes(k)?'<button id=clearOption>Clear selection</button>':''))
 $('#addOption').onclick=()=>{if(k==='bagId'){modal.close();addFromBrew()}else editOption(k,-1,true)}
 $('#manage').onclick=()=>manageMenu(k,true)
 modal.querySelectorAll('[data-index]').forEach(b=>b.onclick=()=>chooseOption(k,list[b.dataset.index].value))
 if($('#clearOption'))$('#clearOption').onclick=()=>chooseOption(k,'')
}
function manageAll(){
 show('Customise menus','<div class="scroll options">'+Object.entries(menus).map(([k,v])=>'<button onclick="manageMenu(\''+k+'\')">'+v+'<small>'+menuOptions(k).filter(o=>!o.hidden).length+' shown</small></button>').join('')+'</div><button onclick="document.querySelector(\'#settings\').click()">Back to settings</button>')
}
function manageMenu(k,fromPicker=false,pos=0){
 const list=menuOptions(k)
 show(menus[k],'<div class="row tools"><button id=returnMenu>Back</button><button id=addChoice class=soft>'+(k==='bagId'?'+ Add bag':'+ Add option')+'</button></div><p class=help>Tap a name to rename it. Move options or hide them from the list.'+(k==='bagId'?' Names here are menu labels only.':' Past brews keep their original values.')+'</p><div class="scroll organise">'+list.map((o,i)=>'<div data-row="'+i+'" class="manageRow '+(o.hidden?'dim':'')+'"><button class=name data-action=edit>'+esc(optionName(k,o))+(k==='bagId'?'<small>'+bagDetail(o.value)+'</small>':'')+'</button><button data-action=up aria-label="Move up" '+(i?'':'disabled')+'>↑</button><button data-action=down aria-label="Move down" '+(i===list.length-1?'disabled':'')+'>↓</button><button data-action=hide>'+(o.hidden?'Show':'Hide')+'</button></div>').join('')+'</div><button class=small id=resetOptions>Restore defaults</button>')
 const box=$('.organise');box.scrollTop=pos
 $('#returnMenu').onclick=()=>fromPicker?menuPicker(k):manageAll()
 $('#addChoice').onclick=()=>{if(k==='bagId'){modal.close();addFromBrew()}else editOption(k,-1,false,fromPicker,box.scrollTop)}
 $('#resetOptions').onclick=()=>{if(confirm('Reset this menu to its original order and options? Saved records will stay unchanged.')&&persistMenu(k,undefined))manageMenu(k,fromPicker)}
 box.onclick=e=>{
 const b=e.target.closest('button');if(!b)return
 const i=+b.parentElement.dataset.row,op=b.dataset.action
 if(op==='edit')return editOption(k,i,false,fromPicker,box.scrollTop)
 const next=list.map(o=>({...o}));let dest=i
 if(op==='hide')next[i].hidden=!next[i].hidden
 else{dest=i+(op==='up'?-1:1);[next[i],next[dest]]=[next[dest],next[i]]}
 if(persistMenu(k,next)){
 if(op==='hide'&&next[i].hidden&&['grinder','vessel'].includes(k)&&!d.id&&d[k]===next[i].value){
 d[k]=k==='vessel'?next.find(o=>!o.hidden)?.value||'':'';store();if(!page)render()
 }
 manageMenu(k,fromPicker,box.scrollTop);$('.organise').children[dest].scrollIntoView({block:'nearest'})}
 }
}
function editOption(k,i,select=false,fromPicker=false,pos=0){
 const list=menuOptions(k),prev=list[i],old=prev?optionName(k,prev):''
 const back=()=>select?menuPicker(k):manageMenu(k,fromPicker,pos)
 show(prev?'Rename option':'Add option','<form id=optionForm><label>'+menus[k]+'<input id=optionName required maxlength=160 value="'+esc(old)+'"></label><div class=foot><button type=button id=cancelOption>Cancel</button><button class=primary>'+(select?'Save & select':'Save')+'</button></div></form>')
 $('#cancelOption').onclick=back
 $('#optionForm').onsubmit=e=>{
 e.preventDefault();const name=$('#optionName').value.trim()
 if(!name)return
 if(k!=='bagId'&&list.some((o,j)=>j!==i&&o.value.toLowerCase()===name.toLowerCase()))return alert('This option already exists. You can show it in Customise.')
 const next=list.slice()
 if(prev)next[i]={...prev,[k==='bagId'?'label':'value']:name}
 else next.unshift({value:name})
 if(!persistMenu(k,next))return
 if(k==='grinder')saveEquipment(uniqueNames([name,...equipment.names.filter(n=>n!==old)]),prev&&equipment.last===old?name:equipment.last)
 if(select)return chooseOption(k,name)
 if(prev&&bagMenu(k)&&$('#'+k)?.value===old){$('#'+k).value=name;displayBagChoice(k,name)}
 if(prev&&k!=='bagId'&&k!=='country'&&k!=='roaster'&&!bagMenu(k)&&!d.id&&d[k]===old){d[k]=name;store()}
 if(!page)render()
 back()
 }
 $('#optionName').select()
}
const shiftDay=(s,n)=>new Date(Date.parse(s)+86400000*n).toISOString().slice(0,10)
function graphData(from,to,records){
 const days=Math.round((Date.parse(to)-Date.parse(from))/86400000)+1
 const monthly=days>90,step=days>31?7:1
 let buckets=[],start=from,total=0,n=0
 while(start<=to){
 let next
 if(monthly){const dt=new Date(start);dt.setUTCDate(1);dt.setUTCMonth(dt.getUTCMonth()+1);next=dt.toISOString().slice(0,10)}
 else next=shiftDay(start,step)
 const end=next>to?to:shiftDay(next,-1)
 buckets.push({start,end,amount:0,brews:0});start=next
 }
 for(const x of records){
 if(x.date<from||x.date>to)continue
 const b=buckets.find(b=>x.date>=b.start&&x.date<=b.end)
 if(b){b.amount+=mg(x);b.brews++;total+=mg(x);n++}
 }
 return {buckets,total,n,monthly,step}
}
function priceKnown(b){
 return b!=null && b.price!=null && String(b.price).trim()!=='' && Number.isFinite(num(b.price)) && num(b.price)>=0
}
function money(amount){return brewLocale.money(amount)}
function priceLabel(b){return priceKnown(b)?money(num(b.price)):''}
function doseCost(b,dose){
 if(!priceKnown(b)||!bagValue(num(b.bagSize))||!bagValue(num(dose)))return null
 return num(b.price)*num(dose)/num(b.bagSize)
}
function costLabel(x){
 const amount=doseCost(x,x.dose)
 return amount===null?'Cost unavailable':money(amount)
}
function liveCost(){
 const b=selectedBag()
 if(!b)return ''
 const amount=doseCost(b,d.dose)
 const hint=!priceKnown(b)||!bagValue(num(b.bagSize))?'Add bag price and weight in Bags':'Enter a coffee dose'
 return '<span>Cost per brew</span><strong>'+(amount===null?hint:money(amount))+'</strong>'
}
function bagCostInfo(x,a){
 if(!priceKnown(x)||!bagValue(num(x.bagSize)))return ''
 const total=a.list.reduce((sum,b)=>sum+(doseCost(x,b.dose)??0),0)
 return a.list.length?money(total)+' brewed · '+money(total/a.list.length)+' avg. per brew':''
}
function spending(bags,brews,days,end=today()){
 const start=shiftDay(end,1-days)
 const inPeriod=date=>date>=start&&date<=end
 const purchased=bags.filter(b=>inPeriod(b.purchased)&&priceKnown(b))
 const brewed=brews.filter(x=>inPeriod(x.date))
 const costs=brewed.map(x=>doseCost(x,x.dose)).filter(c=>c!==null)
 return {paid:purchased.reduce((sum,b)=>sum+num(b.price),0),bags:purchased.length,
 used:costs.reduce((sum,c)=>sum+c,0),priced:costs.length,brews:brewed.length}
}
function spendSummary(){
 const missing=inventory.filter(b=>!priceKnown(b)||!b.purchased||!bagValue(num(b.bagSize)))
 return '<div class="totals spending"><details class=compare><summary>Compare spending periods</summary><table><thead><tr><th>Period</th><th>Spent on bags</th><th>Brew cost</th></tr></thead><tbody>'+
 [['Month',30],['3 months',90],['Year',365]].map(([title,n])=>{
 const a=spending(inventory,logs,n)
 return '<tr><th scope=row>'+title+'<small>Last '+n+' days</small></th><td>'+money(a.paid)+'<small>'+count(a.bags,'bag')+'</small></td><td>'+(a.brews&&!a.priced?'—':money(a.used))+'<small>'+a.priced+' of '+count(a.brews,'brew')+'</small></td></tr>'
 }).join('')+'</tbody></table><p>Spending counts each bag once on its purchase date. Brew cost uses the grams brewed during each period. These amounts overlap, so don’t add them together.</p></details>'+
 (missing.length?'<details class=compare><summary>Missing details · '+count(missing.length,'bag')+'</summary><p>Spending excludes bags without a price or purchase date. Brew costs need a price and bag weight.</p>'+missing.map(b=>'<button class=recipe onclick="editBag(inventory.find(b=>b.id==='+b.id+'))">'+esc(b.name||b.country)+'<small>'+joined([bagName(b),!priceKnown(b)&&'Add price',!b.purchased&&'Add purchase date',!bagValue(num(b.bagSize))&&'Add weight'])+'</small></button>').join('')+'</details>':'')+'</div>'
}
// Bag forecasts use calendar days, including days without a brew.
function finishEstimate(b,a){
 if(a.state!=='Open'||!b.bagSize)return ''
 const end=today(),start=shiftDay(end,-29)
 const rows=a.list.filter(x=>x.date>=start&&x.date<=end&&num(x.dose)>0)
 const days=new Set(rows.map(x=>x.date))
 const left=num(b.bagSize)-a.used-frozenWeight(b)
 if(days.size<2||left<=0)return ''
 const span=1+(Date.parse(end)-Date.parse([...days].sort()[0]))/86400000
 const rate=rows.reduce((s,x)=>s+num(x.dose),0)/span
 const n=Math.ceil(left/rate)
 return n>0&&n<36500?dateText(shiftDay(end,n)):''
}
function readyDate(b){
 const n=num(b.target)
 return String(b.target??'').trim()&&Number.isInteger(n)&&n>=0&&n<=3650&&Number.isFinite(Date.parse(b.roast))?shiftDay(b.roast,n):''
}
function restTools(b,a){
 if(a.state!=='Resting')return ''
 const due=readyDate(b)
 return '<section class=restInfo data-id="'+b.id+'">'+restRing(b)+'<h3>Resting reminder</h3><small>'+esc(restLabel({roast:b.roast,date:today()}))+'</small>'+(due?'<b>'+dateText(due)+'</b>'+(due>today()?'<button class="soft journalWide" onclick="calendarRest('+b.id+')">Add to calendar</button>':''):'<p>Add a roast date and resting target to set a reminder.</p>')+'</section>'
}
function saveFile(blob,name){
 const link=document.createElement('a')
 link.href=URL.createObjectURL(blob);link.download=name;link.click()
 setTimeout(()=>URL.revokeObjectURL(link.href),60000)
}
function calendarRest(id){
 const b=inventory.find(x=>x.id===id),date=readyDate(b).replaceAll('-','')
 const name=Array.from(b.name||b.country||'Coffee').slice(0,45).join('').replace(/[\\;,]/g,'\\$&').replace(/[\r\n]/g,' ')
 const stamp=new Date().toISOString().replace(/[-:]/g,'').split('.')[0]+'Z'
 const title=brewLocale.tr('Ready to brew')+' · '+name
 const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Brew//Rest//EN','BEGIN:VEVENT','UID:brew-'+id+'@brew.local','DTSTAMP:'+stamp,'DTSTART:'+date+'T090000','DTEND:'+date+'T091500','SUMMARY:'+title,'BEGIN:VALARM','ACTION:DISPLAY','TRIGGER:PT0S','DESCRIPTION:'+title,'END:VALARM','END:VEVENT','END:VCALENDAR','']
 saveFile(new Blob([lines.join('\r\n')],{type:'text/calendar;charset=utf-8'}),'Brew-'+date+'.ics')
}
function restSettings(){
 return '<h3>Resting reminders</h3><select aria-label="Resting reminders" onchange="localStorage.brewRestMode=this.value;checkRest()">'+options([['on','In Brew'],['off','Off']],localStorage.brewRestMode||'on')+'</select><p>Alerts appear when Brew is open. For a 9 AM calendar alert, open a resting bag and add it to your calendar.</p>'
}
function checkRest(){
 const seen=JSON.parse(localStorage.brewRestSeen||'{}')
 const due=localStorage.brewRestMode==='off'?[]:inventory.filter(b=>b.unopened&&!b.frozen&&readyDate(b)&&readyDate(b)<=today()&&seen[b.bagId]!==readyDate(b)&&stats(b).state==='Resting')
 let box=$('#restAlert')
 if(!due.length){box?.remove();return}
 if(!box){box=document.createElement('aside');box.id='restAlert';box.setAttribute('role','status');main.before(box)}
 const first=due[0],key=JSON.stringify(due.map(b=>[b.id,b.name,readyDate(b)]))
 if(box.dataset.key===key)return
 box.dataset.key=key
 box.innerHTML='<button class=soft><span>Ready to brew</span><b translate=no>'+esc(first.name||first.country)+(due.length>1?' +'+(due.length-1):'')+'</b></button><button class=soft aria-label="Dismiss">×</button>'
 box.firstChild.onclick=()=>openCoffee(first.id)
 box.lastChild.onclick=()=>{seen[first.bagId]=readyDate(first);localStorage.brewRestSeen=JSON.stringify(seen);checkRest()}
}
const labelBag=b=>b.name||b.country||bagName(b)
function journalRow(title,sub,value,action){
 return '<button class=journalRow onclick="'+action+'"><span><b translate=no>'+esc(title)+'</b><small>'+esc(sub)+'</small></span><strong>'+esc(value)+'</strong> ›</button>'
}
function directory(){
 const groups=new Map()
 for(const b of inventory){
  const name=String(b.roaster||'').trim().replace(/\s+/g,' '),key=name.toLowerCase()
  if(!key)continue
  if(!groups.has(key))groups.set(key,{name,bags:[]})
  groups.get(key).bags.push(b)
 }
 show('Roaster directory','<div class=detailSheet><input type=search id=findRoaster placeholder="Roaster"><div id=roasterResults></div></div>')
 const draw=()=>{
  const q=$('#findRoaster').value.trim().toLowerCase()
  $('#roasterResults').innerHTML=[...groups.values()].sort((a,b)=>a.name.localeCompare(b.name)).filter(g=>g.name.toLowerCase().includes(q)||g.bags.some(b=>labelBag(b).toLowerCase().includes(q))).map(({name,bags})=>{
   const rows=bags.flatMap(b=>stats(b).list),prices=bags.filter(priceKnown)
   const cost=prices.length?money(prices.reduce((s,b)=>s+num(b.price),0))+(prices.length<bags.length?' +':''):'—'
   return '<details class=journalFold '+(q?'open':'')+'><summary><b translate=no>'+esc(name)+'</b><small>'+joined([count(bags.length,'bag'),count(rows.length,'brew'),starMean(rows),cost])+'</small></summary>'+bags.map(b=>{
    const a=stats(b)
    return journalRow(labelBag(b),[b.country,a.state,count(a.list.length,'brew'),priceLabel(b)].filter(Boolean).join(' · '),a.rated?'★ '+a.average:'','openCoffee('+b.id+')')
   }).join('')+'</details>'
  }).join('')||'<p>'+(groups.size?'No matching bags.':'Add a roaster to a coffee bag to start your directory.')+'</p>'
 }
 $('#findRoaster').oninput=draw;draw()
}
function starMean(rows){
 const scores=rows.map(x=>ratingValue(x.brewRating)).filter(Boolean)
 return scores.length?'★ '+fmt(scores.reduce((s,n)=>s+n,0)/scores.length):'—'
}
const wishFields=[['name','Coffee name'],['roaster','Roaster'],['country','Country'],['bagSize','Bag size (g)'],['price','Bag price (OMR)'],['productUrl','Coffee link'],['notes','Tasting notes']]
function wishes(){
 show('Shopping wishlist','<div class=detailSheet><button class="primary journalWide" onclick="wishEditor()">+ <span>Add coffee</span></button>'+ (wishlist.map((x,i)=>journalRow(x.name,[x.roaster,x.country,x.bagSize&&x.bagSize+' g'].filter(Boolean).join(' · '),priceLabel(x),'wishEditor('+i+')')).join('')||'<p>Save coffees here before buying them.</p>')+'</div>')
}
function wishEditor(i=-1){
 const item=wishlist[i]||{}
 show('Shopping wishlist','<form id=wishForm class=detailSheet>'+wishFields.map(([k,t])=>'<label>'+t+'<input name="'+k+'" '+(k==='name'?'required':'')+' value="'+esc(item[k])+'" '+(['bagSize','price'].includes(k)?'inputmode=decimal':'')+'></label>').join('')+productLink(item)+'<div class=journalTools><button type=button class=soft onclick="wishes()">Cancel</button><button class=primary>Save</button></div>'+(i>=0?'<button class="soft journalWide" type=button id=buyWish>Move to bags</button><button class="danger journalWide" type=button id=dropWish>Delete</button>':'')+'</form>')
 const form=$('#wishForm')
 function read(){
  if(!form.reportValidity())return
  const x=Object.fromEntries([...new FormData(form)].map(([k,v])=>[k,v.trim()]))
  if(!x.name||x.bagSize&&!bagValue(num(x.bagSize))||x.price&&!/^([0-9]+([.,][0-9]{1,3})?|[.,][0-9]{1,3})$/.test(x.price)||x.productUrl&&!publicLink(x.productUrl))return alert(brewLocale.tr('Check the coffee name, weight, price and link.'))
  x.productUrl=publicLink(x.productUrl)
  return x
 }
 form.onsubmit=e=>{
  e.preventDefault()
  const x=read()
  if(!x)return
  x.wid=item.wid||crypto.randomUUID()
  if(commit(logs,inventory,[x,...wishlist.filter(w=>w!==item)])){render();wishes()}
 }
 if(i>=0){
  $('#dropWish').onclick=()=>{if(confirm(brewLocale.tr('Delete')+' '+item.name+'?')&&commit(logs,inventory,wishlist.filter(w=>w!==item))){render();wishes()}}
  $('#buyWish').onclick=()=>{const x=read();if(x){modal.close();editBag(x,false,item.wid)}}
 }
}
function storyEditor(title,name,paint,download=false){
 const canvas=document.createElement('canvas')
 canvas.width=1080;canvas.height=1920;canvas.id='recipeImage'
 const c=canvas.getContext('2d'),accent=getComputedStyle(document.documentElement).getPropertyValue('--accent').trim()||'#8de2bd'
 let photo=null,revision=0,request=0
 if(!download){
  show(title,'<div class="detailSheet storyPreview"><div id=storyFrame></div><div class=storyTools><input type=file id=storyFile accept="image/*" hidden><button class=soft id=choosePhoto>Background photo</button><button class=soft id=removePhoto hidden>Reset</button></div><small role=status id=storyStatus></small></div><div class=detailActions><button class=soft id=saveImage disabled>Save PNG</button><button class=primary hidden id=shareImage>Share</button></div>')
  $('#storyFrame').append(canvas)
  const input=$('#storyFile'),reset=$('#removePhoto'),status=$('#storyStatus'),choose=$('#choosePhoto')
  choose.onclick=()=>input.click()
  reset.onclick=()=>{request++;photo=null;reset.hidden=true;status.textContent='';renderImage()}
  input.onchange=async()=>{
   const file=input.files[0]
   if(!file)return
   input.value=''
   const token=++request,img=new Image(),url=URL.createObjectURL(file)
   status.textContent='…'
   choose.disabled=true
   try{
    img.src=url;await img.decode()
    if(!canvas.isConnected||token!==request)return
    photo=img;reset.hidden=false;status.textContent='';renderImage()
   }catch{if(token===request)status.textContent=brewLocale.tr('Try a JPEG or PNG photo.')}
   finally{URL.revokeObjectURL(url);choose.disabled=false}
  }
 }
 function renderImage(){
  const version=++revision
  if(!download){$('#saveImage').disabled=true;$('#shareImage').hidden=true}
  c.fillStyle='#101516';c.fillRect(0,0,1080,1920)
  if(photo){
   const scale=Math.max(1080/photo.naturalWidth,1920/photo.naturalHeight)
   const w=photo.naturalWidth*scale,h=photo.naturalHeight*scale
   c.drawImage(photo,(1080-w)/2,(1920-h)/2,w,h)
   const shade=c.createLinearGradient(0,0,0,1920)
   for(const [offset,opacity] of [[0,.6],[.13,.55],[.23,.08],[.34,.72],[.55,.84],[1,.91]])shade.addColorStop(offset,'rgba(6,11,14,'+opacity+')')
   c.fillStyle=shade;c.fillRect(0,0,1080,1920)
  }else{
   const glow=c.createRadialGradient(890,350,0,890,350,1300)
   glow.addColorStop(0,accent);glow.addColorStop(1,'#101516')
   c.globalAlpha=.26;c.fillStyle=glow;c.fillRect(0,0,1080,1920)
   c.strokeStyle=accent;c.lineWidth=3
   for(let r=130;r<850;r+=24){c.beginPath();c.ellipse(948,110,r,r*.58,-.43,0,2*Math.PI);c.stroke()}
   c.globalAlpha=1
  }
  function draw(s,left,y,width,size,color='#f4faf8',bold=600,right=false){
   c.fillStyle=color;c.textAlign=right?'right':'left'
   do{c.font=bold+' '+size--+'px -apple-system, sans-serif'}while(c.measureText(s).width>width&&size>32)
   c.fillText(s,left,y,width)
  }
  paint(c,draw,accent)
  canvas.toBlob(blob=>{
   if(version!==revision||(!download&&!canvas.isConnected))return
   if(!blob)return alert(brewLocale.tr('Could not create your image.'))
   const file=new File([blob],name,{type:'image/png'})
   if(download)return saveFile(file,name)
   const save=$('#saveImage'),share=$('#shareImage')
   save.disabled=false;save.onclick=()=>saveFile(file,name)
   if(navigator.canShare?.({files:[file]})){
    share.hidden=false
    share.onclick=async()=>{try{await navigator.share({files:[file]})}catch(e){if(e.name!=='AbortError')saveFile(file,name)}}
   }
  },'image/png')
 }
 renderImage()
}
function brewCard(x){
 storyEditor('Share brew card','Brew-recipe.png',(c,draw,accent)=>{
  draw('Brew',76,248,400,64,accent)
  if(ratingValue(x.brewRating))draw('★ '+x.brewRating+' / 5',1004,248,230,50,accent,600,true)
  draw(labelBag(x),76,672,928,95)
  draw([x.roaster,x.region,x.country].filter(Boolean).join(' · '),76,742,928,44,'#e2eae9',400)
  c.fillStyle='#ffffff18';c.beginPath();c.roundRect(64,818,952,204,38);c.fill()
  ;[['Coffee',x.dose+' g'],['Ratio','1:'+x.ratio],['Water',x.water+' g']].forEach(([k,v],i)=>{
   draw(brewLocale.tr(k),105+i*310,890,264,36,'#e2eae9',400)
   draw(v,105+i*310,968,264,58,accent)
  })
  const pairs=[['Method',x.vessel],['Filter',x.filterType],['Grinder',[x.grinder,x.setting].filter(Boolean).join(' · ')],['Water recipe',[x.waterRecipe,x.tempC&&x.tempC+' °C'].filter(Boolean).join(' · ')],['Brew time',x.seconds>0&&parts(x.seconds).join(':')],['Bean rest',x.roast&&brewLocale.tr(restLabel(x))]].filter(r=>r[1])
  pairs.forEach(([k,v],i)=>{
   const y=1116+i*100
   c.fillStyle='#ffffff36';c.fillRect(76,y+32,928,2)
   draw(brewLocale.tr(k),76,y,315,38,'#e2eae9',400);draw(v,1004,y,594,44,'#f4faf8',600,true)
  })
 })
}
setInterval(refreshRest,60000)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshRest()})
wireSwipes()
startLocal()
render()
startTastings()
function productLink(b){
 const url=publicLink(b.productUrl)
 return url?'<a class=productPage href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">Reorder at '+esc(new URL(url).hostname)+'</a>':''
}
function importBox(b){
 return '<div class="wide importBox"><div class="scanTitle">AI autofill</div><label for=productUrl>Coffee link</label><div class=row><input id=productUrl inputmode=url autocapitalize=none autocomplete=off spellcheck=false placeholder="Paste a product link" value="'+esc(b.productUrl)+'"><button class=soft type=button id=lookup>Autofill</button></div><div class=feedback role=status id=feedback>Offline matching uses saved coffees and the link text. You can also scan a label or paste product details.</div><div id=packChoices></div><div class="row scanActions"><button type=button id=scanPhoto class=soft>Scan photo</button><label><input type=checkbox id=arabicScan> Include Arabic</label></div><input hidden type=file id=photoInput accept="image/*"><small>Photos are read on this device. Review details before saving.</small><details id=alternative><summary>Review or paste text</summary><textarea id=productText placeholder="Paste the name and coffee details from the shop page"></textarea><button class=soft type=button id=parseText>Fill from text</button></details></div>'
}
// Capture at the instant of each update, never when a network request starts.
function keepBagPosition(form,update){
 if(!form.isConnected)return
 const y=window.scrollY
 const active=document.activeElement
 const anchor=Array.from(form.querySelectorAll('input:not([type=hidden]),textarea,.pick,button')).find(el=>{
  const r=el.getBoundingClientRect()
  return r.height&&r.bottom>80&&r.top<window.innerHeight
 })
 const top=anchor?.getBoundingClientRect().top
 update()
 if(!form.isConnected)return
 const delta=anchor?.isConnected?(anchor.getBoundingClientRect().top+window.scrollY)-(top+y):0
 const goal=Math.max(0,Math.round(y+delta))
 const restore=()=>window.scrollTo({top:goal,left:window.scrollX,behavior:'instant'})
 if(Math.abs(window.scrollY-goal)>1)restore()
 // WebKit can reveal the selection one frame after updating an input.
 if(goal>1)requestAnimationFrame(()=>{
  if(form.isConnected&&document.activeElement===active&&window.scrollY===0&&!modal.open)restore()
 })
}
function wireImport(b){
 const link=$('#productUrl'),btn=$('#lookup'),msg=$('#feedback'),alt=$('#alternative'),form=$('#bagForm')
 form.keepPosition=update=>keepBagPosition(form,update)
 let controller,timer
 const originals=new Map();let suggestion=false
 const choices=$('#packChoices')
 function sizes(data){
 const options=(data.sizes||[]).filter(g=>Number.isFinite(g)&&g>0)
 choices.replaceChildren()
 if(options.length<2)return
 const label=document.createElement('span')
 label.textContent='Bag size'
 choices.append(label)
 const input=$('#bagSize')
 function mark(){choices.querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',el.value===input.value))}
 for(const g of options){
 const button=document.createElement('button')
 button.type='button';button.className='soft';button.value=String(g);button.textContent=g+' g'
 button.onclick=()=>{input.value=button.value;input.dispatchEvent(new Event('input',{bubbles:true}));mark();msg.textContent='Selected '+g+' g. Check your price in OMR and roast date.'}
 choices.append(button)
 }
 input.oninput=mark;mark()
 }
 function apply(data){form.keepPosition(()=>fillFields(data))}
 function fillFields(data){
 form.historyRelease?.()
 const inferred=[...countries.entries()].find(([k,n])=>n.length>3&&String(data.name).toLowerCase().split(/[,|·–—/ -]/).includes(n.toLowerCase()))
 const origin=String(data.country||'').trim()
 data.country=countries.get(normal(origin))||origin||inferred?.[1]||''
 if(data.method)data.method=methods.find(m=>m.toLowerCase()===data.method.toLowerCase())||data.method
 let filled=0
 for(const key of ['name','roaster','country','region','farmer','method','variety','roastLevel','notes','price','bagSize','roast']){
 const el=$('#'+key),value=String(data[key]??'').trim()
 if(!value&&!data.replace)continue
 if(document.activeElement===el)continue
 if(el.value.trim()&&(!data.replace&&!suggestion||originals.get(key)!==el.value))continue
 if(key==='roast'&&value>today())continue
 el.value=value
 if(bagMenu(key))displayBagChoice(key,value)
 if(value&&el.value){originals.set(key,value);filled++;el.classList.add('autoField')}else{el.classList.remove('autoField');originals.delete(key)}
 }
 msg.textContent=(filled?'Filled '+count(filled,'field')+'. Review before saving.':'No new details found. Try pasting the product text.')+(data.multiple?' Multiple options found. Check the weight and price.':'')+(data.foreign?' Price is in another currency. Enter OMR manually.':'')
 sizes(data)
 if(data.cached)msg.textContent='Matched saved product details. Review them before saving.'
 if(data.sizes?.length>1)msg.textContent='Coffee details found. Check your bag size, OMR price and roast date.'
 form.historyRefresh?.()
 if(filled<2&&!data.sizes?.length)alt.open=true
 }
 function stop(){clearTimeout(timer);controller?.abort();btn.disabled=false;btn.textContent='Autofill'}
 async function lookup(){
 stop()
 const url=publicLink(link.value)
 if(!url){msg.textContent='Enter a public coffee product link.';return}
 const cached=savedProduct(url)
 if(cached){
 apply({...cached,replace:true,cached:true})
 return
 }
 let guess=''
 try{guess=decodeURIComponent(new URL(url).pathname.split('/').filter(Boolean).pop()||'').replace(/\.html?$/i,'').replace(/[-_]+/g,' ').trim()}catch{}
 const useful=guess.length>4&&guess.length<130&&/\p{L}/u.test(guess)&&!/^([a-z]*\d+|products?|coffee|shop|collections?|index|details|catalog)$/i.test(guess)
 if(useful){
 const fields=coffeeFields(guess)
 if(seyHandle(url)){
 fields.roaster='SEY Coffee'
 fields.name=guess.replace(/^\d{4} /,'').replace(/\b\w/g,c=>c.toUpperCase())
 }
 apply({...fields,replace:true,price:''});suggestion=true
 }
 form.keepPosition(()=>{msg.textContent=(useful?'Suggestions from the link. ':'')+'Offline mode. Paste product details or scan a label for more information.';alt.open=true})
 }
 const photo=$('#photoInput'),scan=$('#scanPhoto'),arabic=$('#arabicScan'),rawBox=$('#productText')
 scan.onclick=()=>photo.click()
 photo.onchange=async()=>{
 const file=photo.files[0]
 if(!file)return
 photo.value=''
 stop()
 const request=controller=new AbortController()
 const current=()=>form.isConnected&&controller===request
 const progress=v=>{if(current())form.keepPosition(()=>{msg.textContent=v})}
 const timeout=setTimeout(()=>request.abort(),90000)
 scan.disabled=true;scan.textContent='Scanning…'
 progress('Preparing photo…')
 try{
 const raw=await Promise.race([scanLabel(file,arabic.checked,progress,request.signal),new Promise((_,reject)=>request.signal.addEventListener('abort',()=>reject(Error('timeout')),{once:true}))])
 if(!current())return
 rawBox.value=raw
 const fields=readCoffee(raw)
 apply({...fields,replace:suggestion})
 suggestion=false
 progress('Photo read. '+msg.textContent)
 }catch(e){
 if(!current())return
 form.keepPosition(()=>{alt.open=true})
 progress(e.message==='empty'?'No text found. Try a closer photo in brighter light.':'Couldn’t read this image. Try a cropped screenshot or paste the text below.')
 }finally{clearTimeout(timeout);scan.disabled=false;scan.textContent='Scan photo'}
 }
 btn.onclick=lookup
 link.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();lookup()}}
 link.oninput=e=>{stop();controller=null;suggestion=false;choices.replaceChildren();msg.textContent='Paste a public link or tap Autofill.';if(publicLink(link.value))timer=setTimeout(lookup,e.inputType==='insertFromPaste'?80:950)}
 link.onchange=()=>{if(link.value.trim()&&!publicLink(link.value))msg.textContent='Invalid link. Only valid public links will be saved.'}
 $('#parseText').onclick=()=>{
 const raw=$('#productText').value.trim()
 if(!raw)return $('#productText').focus()
 stop();controller=null;const parsed=readCoffee(raw)
 if(publicLink(link.value)&&seyHandle(publicLink(link.value))){
 parsed.notes=seyNotes(raw)||parsed.notes
 const header=raw.match(/^([^\n]{1,65}) +[-–—] +([A-Z ]{3,32}) *$/m)
 if(header){parsed.method=header[2].trim();parsed.variety=parsed.variety||header[1].trim()}
 }
 apply(parsed);suggestion=false
 }
 form.addEventListener('input',e=>{originals.delete(e.target.id);e.target.classList.remove('autoField')})
}
