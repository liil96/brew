const tastes=['Aroma','Acidity','Sweetness','Clarity','Uniformity','Mouthfeel','Finish']
const pours=[['bloom','Bloom (sec)'],['pours','Number of pours'],['agitation','Agitation']]
function extras(){
 return '<details class="wide extra" '+(d.bloom||d.pours||d.agitation?'open':'')+'><summary>Pour structure</summary><div class=fields>'+pours.map(([k,v],i)=>entry(k,v,['30','4','Swirl or stir'][i],i===2?'text':'num',i===2)).join('')+'</div></details>'
}
function radar(list){
 const scores=tastes.map(k=>{const vals=list.map(x=>ratingValue(x[k])).filter(Boolean);return vals.length?fmt(vals.reduce((a,b)=>a+b,0)/vals.length):0})
 const previous=list.length===1?detailGroup('Previous scores',['Bitterness','Body','Aftertaste'].map(k=>[k,ratingValue(list[0][k])])):''
 if(!scores.some(Boolean))return previous
 const point=(i,r)=>[185+Math.sin(i*2*Math.PI/tastes.length)*r,129-Math.cos(i*2*Math.PI/tastes.length)*r]
 const ring=values=>values.map((v,i)=>point(i,17*v).join(',')).join(' ')
 return '<section><h3>Tasting profile</h3><svg class=radar viewBox="0 0 370 266" role=img aria-label="'+tastes.map((k,i)=>brewLocale.tr(k)+' '+(scores[i]||brewLocale.tr('Unrated'))).join(', ')+'">'+
 [1,2,3,4,5].map(v=>'<polygon points="'+ring(tastes.map(()=>v))+'" fill="none" stroke="var(--edge)"/>').join('')+
 (scores.every(Boolean)?'<polygon points="'+ring(scores)+'" fill="var(--soft)" stroke="var(--accent)" stroke-width="2"/>':'')+
 tastes.map((k,i)=>{const label=brewLocale.tr(k)
 const lines=label.length>13&&label.includes(' ')?[label.slice(0,label.indexOf(' ')),label.slice(label.indexOf(' ')+1)]:[label]
 const [x,y]=point(i,i===5||i===2?122:114),[cx,cy]=point(i,scores[i]*17);return (scores[i]?'<circle cx="'+cx+'" cy="'+cy+'" r="4" fill="var(--accent)"/>':'')+'<text translate="no" x="'+x+'" y="'+(y-7*(lines.length-1))+'">'+lines.map((l,j)=>'<tspan style="fill:var(--secondary)" x="'+x+'" dy="'+(j*15)+'">'+esc(l)+'</tspan>').join('')+'<tspan x="'+x+'" dy="15">'+(scores[i]||'–')+'</tspan></text>'}).join('')+'</svg></section>'+previous
}
function bagOptions(b){
 return '<details class="wide extra" '+(b.target||b.cafType&&b.cafType!=='Regular'?'open':'')+'><summary>Resting target &amp; caffeine</summary>'+
 entry('target','Resting target (days)','Optional','num',true,b)+
 '<label>Coffee type<select id=cafType>'+['Regular','Low caffeine','Decaf'].map(k=>'<option '+(b.cafType===k?'selected':'')+'>'+k+'</option>').join('')+'</select></label>'+
 entry('cafRate','Estimated caffeine (mg per gram)','Optional','num',true,b)+
 '<p>Illustrative defaults per gram of dry coffee are 10 mg for regular, 5 mg for low caffeine and 0.3 mg for decaf. Adjust to match your coffee. These are estimates.</p></details>'
}
function targetText(b){
 if(!num(b.target))return ''
 if(!b.roast)return 'Add roast date for countdown'
 const left=Math.ceil((Date.parse(shiftDay(b.roast,num(b.target)))-Date.parse(today()))/86400000)
 return left>0?count(left,'day')+' to target':'Rest target reached'
}
function remainingText(b,a){
 if(!b.bagSize||a.done)return ''
 const doses=a.list.length?a.list:logs
 const typical=doses.length?doses.reduce((s,x)=>s+num(x.dose),0)/doses.length:26.5
 if(!(typical>0))return ''
 return 'About '+count(Math.floor(Math.max(0,b.bagSize-a.used)/typical),'brew')+' left at '+fmt(typical)+' g'
}
function frozenWeight(b){return fmt((b.lots||[]).reduce((s,l)=>s+l.grams*l.qty,0))}
function freezeInfo(b,a){
 const lots=b.lots||[],full=b.frozen
 if(a.done&&!lots.length&&!full)return ''
 return '<section><h3>Freezer</h3>'+
 (full?'<p>Whole bag frozen on '+dateText(full)+'</p><button class=soft onclick="freezer('+b.id+',-2)">Thaw bag</button>':
 lots.map((l,i)=>'<div class="row lot"><span>'+esc(l.qty)+' × '+esc(l.grams)+' g<small>'+dateText(l.date)+'</small></span><button class=soft onclick="freezer('+b.id+','+i+')">Thaw one</button></div>').join('')+
 (!a.done?'<button class=soft onclick="freezeForm('+b.id+')">Freeze coffee</button>':''))+'</section>'
}
function freezeForm(id){
 const b=inventory.find(x=>x.id===id)
 show('Freeze coffee','<form class=extra id=freezeForm><label>Freeze<select id=freezeKind>'+(!b.lots?.length?'<option>Whole bag</option>':'')+'<option>Individual doses</option></select></label><label>Frozen on<input type=date id=frozenOn required max="'+today()+'" value="'+today()+'"></label><div id=doseFields><label>Grams per dose<input type=number min=0.1 step=0.1 id=freezeGrams value="20"></label><label>Number of doses<input type=number min=1 id=freezeCount value="1"></label></div><div class=detailActions><button type=button onclick="openCoffee('+id+')">Back</button><button class=primary>Freeze</button></div></form>')
 const kind=$('#freezeKind')
 kind.onchange=()=>$('#doseFields').hidden=kind.value==='Whole bag'
 kind.onchange()
 $('#freezeForm').onsubmit=e=>{
 e.preventDefault()
 const date=$('#frozenOn').value
 if(b.roast&&date<b.roast)return alert('Check the freezing date.')
 if(kind.value==='Whole bag')freezer(id,-1,{frozen:date})
 else{
 const grams=+$('#freezeGrams').value,qty=+$('#freezeCount').value
 if(!(grams>0&&Number.isSafeInteger(qty)&&qty>0))return alert('Enter dose weight and count.')
 if(b.bagSize&&fmt(grams*qty+stats(b).used+frozenWeight(b))>b.bagSize)return alert('These doses exceed the remaining weight.')
 freezer(id,-1,{lots:[...b.lots||[],{date,grams,qty}]})
 }
 }
}
function freezer(id,i,changes={}){
 const b=inventory.find(x=>x.id===id)
 if(i===-2)changes={frozen:null}
 if(i>=0)changes={lots:b.lots.map((l,j)=>j===i?{...l,qty:l.qty-1}:l).filter(l=>l.qty)}
 const updated={...b,...changes}
 if(commit(logs,inventory.map(x=>x.id===id?updated:x))){
 bagView=updated.frozen||updated.lots?.length?'Freezer':stats(updated).state
 render();openCoffee(id)
 }
}
function bestBrew(a){
 const best=a.list.filter(b=>ratingValue(b.brewRating)).sort((x,y)=>y.brewRating-x.brewRating)[0]
 return best?'<section><h3>Best brew</h3><button class=bagBrew onclick="edit('+best.id+')"><span>'+esc(best.vessel)+'<small>'+joined([madeLabel(best),'1:'+best.ratio,best.setting])+'</small></span><strong>★ '+esc(best.brewRating)+'</strong>›</button></section>':''
}
function options(values,selected){
 return values.map(([id,title])=>'<option value="'+esc(id)+'" '+(String(id)===String(selected)?'selected':'')+'>'+esc(title)+'</option>').join('')
}
function searchTools(list,bag=false){
 const fields=bag?['country','roaster','method']:['vessel','country','roaster','brewRating']
 const labels={country:'Origin',roaster:'Roaster',method:'Process',vessel:'Method',brewRating:'Rating'}
 return '<div class=searchTools><input type=search id=searchLog aria-label="Search" placeholder="Search '+(bag?'bags':'brews')+'"><select aria-label="Filter" id=filterLog><option value="">All filters</option>'+fields.map(k=>'<optgroup label="'+labels[k]+'">'+options([...new Set(list.map(x=>x[k]).filter(Boolean))].sort().map(v=>[k+'|'+v,k==='brewRating'?v+' stars':v]))+'</optgroup>').join('')+'</select></div>'
}
function matches(x){
 const q=$('#searchLog').value.trim().toLowerCase(),filter=$('#filterLog').value,idx=filter.indexOf('|')
 return (!filter||String(x[filter.slice(0,idx)])===filter.slice(idx+1))&&(!q||Object.values(x).some(v=>String(v).toLowerCase().includes(q)||brewLocale.tr(v).toLowerCase().includes(q)))
}
let calendarMonth='',dayFilter=''
function renderJournal(){
 const list=[...logs].sort(newestMade)
 main.insertAdjacentHTML('beforeend',pendingPanel()+searchTools(list)+'<div class="row tools"><button class=soft id=calendar>Calendar</button><button class=soft id=compare '+(list.length<2?'disabled':'')+'>Compare brews</button></div><div id=monthView></div><div id=journalRows></div>')
 const paint=()=>{
 const found=list.filter(matches),visible=found.filter(x=>dayFilter?x.date===dayFilter:!calendarMonth||x.date.startsWith(calendarMonth))
 $('#journalRows').innerHTML=visible.map(brewRow).join('')||'<p>No matching brews.</p>'
 $('#compare').onclick=()=>compareDialog(found.length>1?found:list)
 $('#calendar').textContent=calendarMonth?'Show all dates':'Calendar'
 const area=$('#monthView')
 if(!calendarMonth){area.innerHTML='';return}
 const start=calendarMonth+'-01',date=new Date(start+'T12:00:00Z'),days=new Date(Date.UTC(date.getUTCFullYear(),date.getUTCMonth()+1,0)).getUTCDate()
 area.innerHTML='<div class=card><div class=row><button id=prior aria-label="Previous month">‹</button><b>'+date.toLocaleDateString(brewLocale.locale(),{month:'long',year:'numeric',timeZone:'UTC'})+'</b><button id=later aria-label="Next month">›</button></div><div class=calendarGrid>'+['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(t=>'<span>'+t+'</span>').join('')+'<span></span>'.repeat(date.getUTCDay())+Array.from({length:days},(_,i)=>{
 const day=shiftDay(start,i),n=found.filter(x=>x.date===day).length
 return '<button data-day="'+day+'" aria-label="'+dateText(day)+', '+count(n,'brew')+'" aria-pressed="'+(day===dayFilter)+'">'+(i+1)+'<small>'+(n||'')+'</small></button>'
 }).join('')+'</div></div>'
 for(const [id,step] of [['prior',-1],['later',1]])$('#'+id).onclick=()=>{date.setUTCMonth(date.getUTCMonth()+step);calendarMonth=date.toISOString().slice(0,7);dayFilter='';paint()}
 area.querySelectorAll('[data-day]').forEach(el=>el.onclick=()=>{dayFilter=dayFilter===el.dataset.day?'':el.dataset.day;paint()})
 }
 $('#calendar').onclick=()=>{calendarMonth=calendarMonth?'':(list[0]?.date||today()).slice(0,7);dayFilter='';paint()}
 $('#searchLog').oninput=$('#filterLog').onchange=paint
 paint()
}
function compareDialog(list){
 const opts=list.map((x,i)=>[x.id,(i+1)+'. '+(x.name||x.country)+' · '+madeLabel(x)+' · '+x.vessel])
 show('Compare brews','<div class=detailSheet><div class=comparePick>'+['A','B'].map((k,i)=>'<label>Brew '+k+'<select id="brew'+k+'">'+options(opts,list[i].id)+'</select></label>').join('')+'</div><div id=differences></div></div>')
 function compare(){
 const pair=['A','B'].map(k=>list.find(b=>b.id===+$('#brew'+k).value))
 const fields=[['name','Coffee'],['date','Brew date'],['vessel','Method'],['filterType','Filter'],['dose','Coffee (g)'],['water','Water (g)'],['ratio','Ratio'],['tempC','Temp (°C)'],['waterRecipe','Water recipe'],['grinder','Grinder'],['setting','Grind setting'],['seconds','Time'],['rest','Bean rest'],...pours,['brewRating','Rating'],...tastes.map(k=>[k,k]),['brewNotes','Notes']]
 $('#differences').innerHTML=pair[0]===pair[1]?'<p>Select two different brews.</p>':'<p>Changed values are highlighted.</p>'+fields.map(([k,label])=>{
 const vals=pair.map(x=>k==='rest'?x.roast&&restLabel(x):k==='seconds'?x.seconds&&parts(x.seconds).join(':'):k==='ratio'?'1:'+x.ratio:x[k])
 return vals.some(Boolean)?'<div class="diff '+(String(vals[0]||'')!==String(vals[1]||'')?'changed':'')+'"><small>'+label+'</small>'+vals.map(v=>'<span>'+esc(v||'—')+'</span>').join('')+'</div>':''
 }).join('')
 }
 $('#brewA').onchange=$('#brewB').onchange=compare;compare()
}
function lastBrew(){
 const x=logs.filter(b=>{const bag=inventory.find(y=>forCoffee(b,y));return bag&&!bag.frozen&&!stats(bag).done&&!stats(bag).resting}).sort(newestMade)[0]
 return x?'<button class="soft quick" onclick="reuse('+x.id+')">'+icon('reset')+'Repeat last · '+esc(x.name||x.country)+'</button>':''
}
function groups(list,key){
 const by=new Map()
 for(const x of list){
 const k=key(x)
 if(k!==undefined&&k!==null&&String(k).trim()){
 if(!by.has(k))by.set(k,[])
 by.get(k).push(x)
 }
 }
 return [...by]
}
