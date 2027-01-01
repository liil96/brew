// All calculations and recap rendering run on this device.
const dashboard=(()=>{
 const pages={
  Overview:['atlas','pulse','stock','calendar','records','changes','recap'],
  Explore:['atlas','origins','regions'],
  Brewing:['patterns','compare','volume','intake','hours','servings'],
  Taste:['dna','flavours','preferences'],
  Spending:['wallet','timeline','roasters','value','costs']
 }
 const titles={atlas:'Coffee atlas',pulse:'At a glance',stock:'Coffee inventory',calendar:'Brew activity',records:'Personal records',changes:'Month on month',recap:'Monthly recap',origins:'Countries',regions:'Regions',patterns:'Brewing insights',compare:'Recipe comparisons',volume:'Coffee by month',intake:'Estimated caffeine',hours:'Caffeine by time of day',servings:'Who you brewed for',dna:'Coffee DNA',flavours:'Tasting notes',preferences:'Coffee preferences',wallet:'Spending overview',timeline:'Purchases & brew cost',roasters:'Spend by roaster',value:'Value for money',costs:'Cost per brew'}
 const spans={'Week':7,'Month':30,'3 months':90,'Year':365,'All time':0,'Custom':-1}
 const read=(k,f)=>{try{return JSON.parse(localStorage[k]||'null')??f}catch{return f}}
 function remember(k,v){try{localStorage[k]=JSON.stringify(v)}catch{}}
 let tab='Overview',range=read('brewWindow','Month'),custom=read('brewDates',[]),layout=read('brewLayout',{}),mapType='Consumption',dimension='Rest',pref='Variety',grinder='',bag='',month=''
 if(!Object.hasOwn(spans,range)||range==='Custom'&&!custom[0])range='Month'
 const sum=(rows,fn)=>rows.reduce((n,x)=>n+(Number(fn(x))||0),0)
 const grams=rows=>sum(rows,x=>num(x.dose))
 const g=n=>fmt(n)+' g'
 const rated=rows=>rows.filter(x=>ratingValue(x.brewRating))
 const average=rows=>rows.length?sum(rows,x=>ratingValue(x.brewRating))/rows.length:null
 const stars=n=>n==null?'—':fmt(n)+' ★'
 const cash=n=>n==null?'—':money(n)
 const bagTotal=p=>p.bags.length&&!p.bags.some(priceKnown)?"—":cash(p.spend)+(p.bags.some(b=>!priceKnown(b))?" +":"")
 const note=s=>'<p class=dsNote>'+esc(s)+'</p>'
 const empty=(s='No entries in this period.')=>'<p class=dsEmpty>'+esc(s)+'</p>'
 const label=x=>x.name||x.country||'Coffee'
 const paid=rows=>sum(rows.filter(priceKnown),x=>num(x.price))
 const priced=rows=>rows.filter(x=>doseCost(x,x.dose)!=null)
 const used=rows=>sum(rows,x=>doseCost(x,x.dose))
 const monthName=m=>new Date(m+'-01T12:00').toLocaleDateString(brewLocale.locale(),{month:'short',year:'numeric'})
 const nDays=(from,to)=>Math.round((Date.parse(to)-Date.parse(from))/86400000)+1
 function data(from,to){
  const inside=s=>s&&s>=from&&s<=to
  const list=logs.filter(x=>inside(x.date)),bags=inventory.filter(x=>inside(x.purchased)),known=priced(list),scores=rated(list)
  return {list,bags,known,scores,from,to,days:nDays(from,to),weight:grams(list),spend:paid(bags),cost:used(known),score:average(scores),caf:sum(list,mg)}
 }
 function period(){
  let to=today(),from
  if(range==='Custom')[from,to]=custom
  else if(range==='All time')from=[to,...logs.map(x=>x.date),...inventory.map(x=>x.purchased)].filter(s=>/^\d{4}-\d\d-\d\d$/.test(s||'')&&s<='9999-12-31'&&s>='1900-01-01').sort()[0]
  else from=shiftDay(to,1-spans[range])
  return data(from,to)
 }
 function metrics(pairs){
  return '<div class=dsMetrics>'+pairs.map(([k,v,sub])=>'<div><small>'+esc(k)+'</small><b>'+esc(v)+'</b>'+(sub?'<small>'+esc(sub)+'</small>':'')+'</div>').join('')+'</div>'
 }
 function fold(html,n=5){
  return html.slice(0,n).join('')+(html.length>n?'<details><summary>Show '+(html.length-n)+' more</summary>'+html.slice(n).join('')+'</details>':'')
 }
 function ranking(rows,format=fmt,max=0){
  if(!rows.length)return empty('Add more details to your brews to see this breakdown.')
  const top=max||Math.max(1,...rows.map(r=>r[1]))
  return fold(rows.map(([key,value,sub])=>'<div class=dsRank><span>'+esc(key)+'</span><strong>'+esc(format(value))+'</strong><i style="--fill:'+Math.min(100,100*value/top)+'%"></i><small>'+esc(sub)+'</small></div>'))
 }
 function switches(key,values,active){
  return '<div class=dsSegments>'+values.map(v=>'<button data-switch="'+key+'" data-value="'+esc(v)+'" aria-pressed="'+(active===v)+'">'+esc(v)+'</button>').join('')+'</div>'
 }
 function select(id,title,values,active){
  return '<label class=dsSelect>'+title+'<select id="'+id+'">'+options(values.map(o=>Array.isArray(o)?o:[o,o]),active)+'</select></label>'
 }
 const scoreRows=(list,key)=>groups(rated(list),key).map(([name,set])=>[name,average(set),count(set.length,'rating'),set]).sort((a,b)=>b[1]-a[1]||b[3].length-a[3].length)
 function leader(rows){
  const enough=rows.filter(r=>r[3].length>=3)
  return enough.length>=2&&enough[0][1]>enough[1][1]?enough[0]:null
 }
 function pulse(p){
  return metrics([['Brews',p.list.length],['Average rating',stars(p.score),count(p.scores.length,'rating')],['Coffee brewed',g(p.weight)],['Spent on bags',bagTotal(p)],['Est. caffeine / day',mgLabel(p.caf/p.days)],['Cost per brew',p.known.length?cash(p.cost/p.known.length):'—',count(p.known.length,'priced brew')]])
 }
 function stockInfo(){
  const open=inventory.map(b=>({b,a:stats(b)})).filter(x=>!x.a.done)
  const known=open.filter(x=>num(x.b.bagSize)>0)
  const left=x=>Math.max(0,num(x.b.bagSize)-x.a.used)
  const remaining=sum(known,left),ice=sum(known,x=>x.b.frozen?left(x):Math.min(left(x),frozenWeight(x.b)))
  const worth=sum(known,x=>doseCost(x.b,left(x)))
  const recent=logs.filter(x=>x.date>=shiftDay(today(),-29)&&x.date<=today())
  const sample=recent.length?recent:logs
  const typical=sample.length?grams(sample)/sample.length:26.5
  return {open,known,left,remaining,ice,worth,typical,days:grams(recent)>0?Math.floor(remaining*30/grams(recent)):null}
 }
 function stock(){
  const {open,known,left,remaining,ice,worth,typical,days}=stockInfo()
  if(!open.length)return empty('No bags in stock. Add a bag in Bags.')
  const states=['Open','Resting','Freezer']
  return note('Current stock · all unfinished bags')+metrics([...states.map((state,i)=>[i===2?'Frozen bags':state,open.filter(x=>x.a.state===state).length]),['Beans left',g(remaining)],['Est. brews',typical?Math.floor(remaining/typical):'—'],['Supply',days==null?'—':days+' days'],['Frozen weight',g(ice)],['Est. value',known.some(x=>priceKnown(x.b))?cash(worth):'—']])+
  note('Includes resting beans and frozen doses. Supply uses the last 30 days of brewing. Estimated dose '+g(typical)+'. Weights known for '+known.length+'/'+open.length+' bags, prices for '+known.filter(x=>priceKnown(x.b)).length+'/'+open.length+'.')+
  '<details><summary>Remaining by bag</summary>'+open.map(x=>'<button class=dsLine onclick="openCoffee('+x.b.id+')"><span>'+esc(label(x.b))+'<small>'+x.a.state+'</small></span>'+ (known.includes(x)?g(left(x)):'—')+'</button>').join('')+'</details>'
 }
 function atlasCard(p){
  const series=mapType==='Spending'?p.bags.filter(priceKnown):mapType==='Rating'?p.scores:p.list
  const by=groups(series,originName).map(([name,rows])=>[name,mapType==='Spending'?paid(rows):mapType==='Rating'?average(rows):grams(rows),rows]).sort((a,b)=>b[1]-a[1])
  const format=mapType==='Spending'?cash:mapType==='Rating'?stars:g
  const known=by.filter(([name])=>name!=='Unknown origin')
  const max=mapType==='Rating'?5:Math.max(1,...by.map(x=>x[1]))
  const values=new Map(by.map(([n,v])=>[n,v]))
  const shade=n=>Math.round(27+73*values.get(n)/max)
  const countries=Object.entries(atlas).map(([n,[path,x,y]])=>{
   const active=values.has(n)
   return '<path d="'+path+'" '+(active?'data-place="'+esc(n)+'" style="fill:color-mix(in srgb,var(--accent) '+shade(n)+'%,var(--ink))"':'')+'><title>'+esc(n+(active?' · '+format(values.get(n)):''))+'</title></path>'
  }).join('')
  const dots=known.filter(([n])=>Object.hasOwn(atlas,n)).map(([n,v])=>'<circle data-place="'+esc(n)+'" cx="'+atlas[n][1]+'" cy="'+atlas[n][2]+'" r="'+(4+4*v/max)+'" style="fill:color-mix(in srgb,var(--accent) '+shade(n)+'%,var(--ink));stroke:var(--text)"/>').join('')
  return '<div class=dsMap>'+switches('map',['Consumption','Rating','Spending'],mapType)+
   '<div class=dsFrame><div class=viewport><svg class=world viewBox="0 0 1080 435" aria-label="Coffee origins">'+countries+dots+'</svg></div><div class=dsZoom><button aria-label="Zoom out" data-zoom=".5">−</button><button aria-label="Zoom in" data-zoom="2">+</button></div></div>'+
   '<div class=dsKey><span>'+known.length+' '+(known.length===1?'country':'countries')+'</span><i></i><span>'+esc(by.length?format(max):'No data')+'</span></div>'+
   (by.length?'<div class=dsCountries>'+by.map(([name,v])=>'<button data-place="'+esc(name)+'">'+esc(name)+' <b>'+esc(format(v))+'</b></button>').join('')+'</div>':empty(mapType==='Rating'?'Rate a brew to see its origin here.':mapType==='Spending'?'Add a price and purchase date to a bag.':'Log a brew to explore its origin.'))+
   '<small>Natural Earth · World Atlas</small></div>'
 }
 function bindMap(root){
  const map=root.querySelector('.world')
  if(!map)return
  const box=map.parentElement
  let zoom=1,pinch=null,ignoreTap=false
  function scaleTo(next,from,to){
   next=Math.min(6,Math.max(1,next))
   const ratio=next/zoom
   const left=(box.scrollLeft+from.x)*ratio-to.x
   const top=(box.scrollTop+from.y)*ratio-to.y
   if(next!==zoom)map.style.width=next*100+'%'
   zoom=next
   box.scrollLeft=left
   box.scrollTop=top
  }
  function track(e){
   if(e.touches.length!==2){
    pinch=null
    return
   }
   e.preventDefault()
   ignoreTap=true
   const [a,b]=e.touches,r=box.getBoundingClientRect()
   const center={x:(a.clientX+b.clientX)/2-r.left-box.clientLeft,y:(a.clientY+b.clientY)/2-r.top-box.clientTop}
   const distance=Math.max(1,Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY))
   // Spreading the fingers magnifies the region under their midpoint.
   if(pinch)scaleTo(pinch.zoom*distance/pinch.distance,pinch.center,center)
   else pinch={zoom,distance}
   pinch.center=center
  }
  box.addEventListener('touchstart',e=>{
   if(e.touches.length===1)ignoreTap=false
   track(e)
  },{passive:false})
  box.addEventListener('touchmove',track,{passive:false})
  for(const type of ['touchend','touchcancel']){
   box.addEventListener(type,e=>{
    if(pinch&&e.cancelable)e.preventDefault()
    pinch=null
   },{passive:false})
  }
  box.addEventListener('click',e=>{
   if(ignoreTap&&e.detail){e.preventDefault();e.stopPropagation();ignoreTap=false}
  },true)
  return factor=>{
   const center={x:box.clientWidth/2,y:box.clientHeight/2}
   scaleTo(zoom*factor,center,center)
  }
 }
 function place(n,p){
  const list=p.list.filter(x=>originName(x)===n)
  const bags=new Map([...list,...p.bags.filter(x=>mapType==='Spending'&&originName(x)===n)].map(x=>[x.bagId,x]))
  show(esc(n),'<div class=detailSheet>'+note((p.days===1?dateText(p.from):dateText(p.from)+' – '+dateText(p.to)))+[...bags.values()].map(x=>{
   const b=inventory.find(y=>forCoffee(y,x)),set=list.filter(y=>forCoffee(y,x))
   return '<section><h2>'+esc(label(x))+'</h2>'+note([x.region,x.roaster,x.variety,x.method].filter(Boolean).join(' · '))+note([count(set.length,'brew'),stars(average(rated(set))),priceLabel(x)].filter(Boolean).join(' · '))+(b?'<button class=soft onclick="openCoffee('+b.id+')">View bag</button>':'')+set.map(recipe).join('')+'</section>'
  }).join('')+'</div>')
 }
 function origins(p,regional=false){
  const key=x=>regional?(x.region?x.region+' · '+originName(x):''):originName(x)
  const frequency=groups(p.list,key).map(([n,l])=>[n,l.length,g(grams(l))]).sort((a,b)=>b[1]-a[1])
  return '<h3>Most brewed</h3>'+ranking(frequency,n=>count(n,'brew'))+'<h3>Highest rated</h3>'+ranking(scoreRows(p.list,key),stars,5)
 }
 function records(p){
  const first=p.scores.slice().sort((a,b)=>b.brewRating-a.brewRating||b.id-a.id)[0]
  if(!first)return empty('Rate a brew to start your personal records.')
  const best=scoreRows(p.list,x=>x.bagId)[0],coffee=best[3][0]
  return '<button class=dsLine onclick="edit('+first.id+')"><span><small>Highest-rated brew</small>'+esc(label(first))+'<small>'+joined([first.vessel,madeLabel(first)])+'</small></span><b>'+stars(first.brewRating)+'</b></button>'+
   '<div class=dsLine><span><small>Highest bag average</small>'+esc(label(coffee))+'<small>'+best[2]+'</small></span><b>'+stars(best[1])+'</b></div>'
 }
 let activityMonth=''
 function calendar(p){
  const m=activityMonth||p.to.slice(0,7),start=m+'-01'
  const first=new Date(start+'T00:00:00Z')
  const adjacent=step=>{
   const date=new Date(first)
   date.setUTCMonth(date.getUTCMonth()+step)
   return date.toISOString().slice(0,7)
  }
  const next=adjacent(1),end=shiftDay(next+'-01',-1),now=today()
  const rows=logs.filter(x=>x.date>=start&&x.date<=end)
  const days=new Map(groups(rows,x=>x.date).map(([day,set])=>[day,set.length]))
  const high=Math.max(1,...days.values())
  const nav=(target,label,glyph,disabled)=>'<button aria-label="'+label+'" data-activity-month="'+target+'" '+(disabled?'disabled':'')+'>'+glyph+'</button>'
  const title=first.toLocaleDateString(brewLocale.locale(),{month:'long',year:'numeric',timeZone:'UTC'})
  const heading='<div class=dsWeeks>'+nav(adjacent(-1),'Previous month','‹',m<='0001-01')+'<b aria-live="polite">'+esc(title)+'</b>'+nav(next,'Next month','›',next>now.slice(0,7))+'</div>'
  const cells=Array.from({length:nDays(start,end)},(_,i)=>{
   const day=shiftDay(start,i),n=days.get(day)||0
   const state=day>now?' disabled style="--power:0%;opacity:.65"':(day===now?' aria-current="date"':'')+' style="--power:'+100*n/high+'%;'+(day===now?'outline:2px solid var(--accent);outline-offset:1px':'')+'"'
   return '<button'+state+' data-daypick="'+day+'" aria-label="'+dateText(day)+' · '+count(n,'brew')+'">'+(i+1)+'</button>'
  }).join('')
  return '<div class=dsActivity>'+heading+note(count(days.size,'active day')+' · '+count(rows.length,'brew'))+'<div class=dsHeat>'+brewLocale.weekHeader(first)+cells+'</div>'+note('Brighter days have more brews. Tap a date to see them.')+'</div>'
 }
 function monthData(m){
  const start=m+'-01',last=new Date(Date.parse(start))
  last.setUTCMonth(last.getUTCMonth()+1)
  const end=shiftDay(last.toISOString().slice(0,10),-1)
  return data(start,end>today()?today():end)
 }
 function changes(p){
  const now=monthData(p.to.slice(0,7)),before=monthData(shiftDay(now.from,-1).slice(0,7))
  const prev=now.to===today()?data(before.from,shiftDay(before.from,Math.min(before.days,now.days)-1)):before
  return note(monthName(now.from.slice(0,7))+' vs '+monthName(prev.from.slice(0,7))+(now.to===today()?' · month to date':''))+
   [['Spent',now.spend,prev.spend,cash],['Brewed',now.weight,prev.weight,g],['Rating',now.score,prev.score,stars]].map(([title,a,b,f])=>'<div class=dsLine><span>'+title+'<small>'+esc(f(b))+' → '+esc(f(a))+'</small></span><b>'+(a==null||b==null?'—':(a>b?'+':a<b?'−':'')+f(Math.abs(a-b)))+'</b></div>').join('')
 }
 const factors={
  Method:x=>x.vessel,Ratio:x=>num(x.ratio)>0?'1:'+fmt(num(x.ratio)):'',
  Temperature:x=>String(x.tempC??'').trim()!==''&&Number.isFinite(num(x.tempC))?num(x.tempC)+' °C':'',
  Water:x=>x.waterRecipe,
  Rest:x=>{
   const days=nDays(x.roast,x.date)-1
   if(!Number.isFinite(days)||days<0)return ''
   const low=Math.floor(days/7)*7
   return low+'–'+(low+6)+' days'
  },
  'Brew time':x=>x.seconds>0?parts(Math.floor(x.seconds/30)*30).join(':')+'–'+parts(Math.floor(x.seconds/30)*30+29).join(':'):'',
  Grind:x=>x.setting
 }
 const traits={Variety:x=>x.variety,Process:x=>x.method,'Roast level':x=>x.roastLevel,Roaster:x=>x.roaster,Origin:x=>originName(x)}
 function patterns(p){
  const wins=Object.entries(factors).filter(([k])=>k!=='Grind').map(([name,fn])=>[name,leader(scoreRows(p.list,fn))]).filter(x=>x[1])
  return (wins.length?wins.map(([name,[key,v,n]])=>'<div class=dsLine><span><small>'+name+'</small>'+esc(key)+'</span><b>'+stars(v)+'<small>'+n+'</small></b></div>').join(''):empty('No clear leaders yet. Compare your ratings below.'))+note('A leader needs a higher average than at least one alternative, with 3+ ratings per group. These are associations across your coffees.')
 }
 function comparisons(p){
  const choices=select('dsFactor','Compare ratings by',Object.keys(factors),dimension)
  let list=p.scores,filters=''
  if(dimension==='Grind'){
   const models=[...new Set(list.filter(x=>x.setting&&x.grinder).map(x=>x.grinder))]
   if(!models.length)return choices+empty('Rate a brew with a grinder and grind setting.')
   if(!models.includes(grinder))grinder=models[0]
   filters=select('dsGrinder','Grinder',models,grinder)
   list=list.filter(x=>x.grinder===grinder)
  }
  if(dimension==='Rest'){
   const items=groups(list.filter(x=>x.roast),x=>x.bagId).map(([id,l])=>[id,label(l[0])+' · '+bagName(l[0])])
   if(!items.some(x=>x[0]===bag))bag=''
   filters=select('dsBag','Coffee bag',[['','All bags'],...items],bag)
   if(bag)list=list.filter(x=>x.bagId===bag)
  }
  const fn=dimension==='Rest'?x=>factors.Rest(x)?(nDays(x.roast,x.date)-1)+' d':'':factors[dimension]
  const rows=scoreRows(list,fn)
  if(!['Water','Method'].includes(dimension))rows.sort((a,b)=>String(a[0]).localeCompare(String(b[0]),'en',{numeric:true}))
  return choices+filters+interactive(rows)
 }
 let detailRows=[]
 function interactive(rows){
  if(!rows.length)return empty('No rated brews with this detail in the selected period.')
  return note('Average out of 5 · select a bar to see the brews.')+fold(rows.map(([key,v,n,l])=>{
   const i=detailRows.push([key,l])-1
   return '<button class=dsRank data-group="'+i+'"><span>'+esc(key)+'</span><strong>'+stars(v)+'</strong><i style="--fill:'+v*20+'%"></i><small>'+esc(n)+'</small></button>'
  }),10)
 }
 function months(p){
  const bins=new Map()
  const bucket=m=>{if(!bins.has(m))bins.set(m,{rows:[],bags:[]});return bins.get(m)}
  p.list.forEach(x=>bucket(x.date.slice(0,7)).rows.push(x))
  p.bags.forEach(x=>bucket(x.purchased.slice(0,7)).bags.push(x))
  return [...bins].sort((a,b)=>b[0].localeCompare(a[0]))
 }
 function volume(p){
  return ranking(months(p).filter(([,b])=>b.rows.length).map(([m,b])=>[monthName(m),grams(b.rows),count(b.rows.length,'brew')]),g)
 }
 function intake(p){
  const {buckets,monthly,step}=graphData(p.from,p.to,p.list)
  const high=Math.max(1,...buckets.map(b=>b.amount))
  const positives=new Set(p.list.filter(x=>mg(x)>0).map(x=>x.date))
  const logged=new Set(p.list.map(x=>x.date))
  return metrics([['Total',mgLabel(p.caf)],['Daily average',mgLabel(p.caf/p.days)],['Caffeine-free days',logged.size-positives.size,'Of '+logged.size+' days logged'],['Unlogged days',p.days-logged.size]])+
   note((monthly?'Monthly':step===7?'Weekly':'Daily')+' estimates · tap a bar to inspect')+
   '<div class=dsScroll><div class=dsChart>'+buckets.map((b,i)=>{
    const detail=dateText(b.start)+(b.start===b.end?'':' – '+dateText(b.end))+' · '+mgLabel(b.amount)+' · '+count(b.brews,'brew')
    return '<button data-bininfo="'+esc(detail)+'" aria-label="'+esc(detail)+'"><i style="height:'+Math.max(2,100*b.amount/high)+'%"></i><small>'+(monthly?monthName(b.start.slice(0,7)).slice(0,3):b.start.slice(8))+'</small></button>'
   }).join('')+'</div></div><p id=binInfo class=dsNote aria-live=polite></p>'+intakeSummary()
 }
 function hours(p){
  const entries=p.list.filter(x=>madeMinute(x)!=null&&mg(x)>0)
  const slots=['12–6 AM','6 AM–12 PM','12–6 PM','6 PM–12 AM']
  return note('Based on brew time. Older entries use the time they were added.')+ranking(slots.map((title,i)=>{
   const rows=entries.filter(x=>Math.floor(madeMinute(x)/360)===i)
   return [title,sum(rows,mg),count(rows.length,'brew')]
  }),mgLabel)
 }
 function servings(p){
  return ranking(groups(p.list,x=>recipient(x)==='me'?'For me':recipient(x)==='legacy'?'Older entries':num(x.drankMl)>0?'Shared with me':'Only for others').map(([k,l])=>[k,l.length,g(grams(l))+' · '+mgLabel(sum(l,mg))+' for me']),n=>count(n,'brew'))
 }
 const favourites=p=>p.scores.filter(x=>x.brewRating>=4)
 function dna(p){
  const good=favourites(p),sensory=good.filter(x=>tastes.some(k=>ratingValue(x[k])))
  const wins=Object.entries(traits).map(([k,fn])=>[k,leader(scoreRows(p.list,fn))]).filter(([k,v])=>v&&v[1]>=4)
  const counts=tastes.map(k=>[k,good.filter(x=>ratingValue(x[k]))])
  const strong=counts.filter(([,l])=>l.length>=3).map(([k,l])=>[k,sum(l,x=>ratingValue(x[k]))/l.length]).filter(([,v])=>v>=4).sort((a,b)=>b[1]-a[1])
  return note(count(good.length,'brew')+' rated 4 or 5 stars · '+sensory.length+' with sensory scores')+
   (wins.length?'<p>Your higher ratings favour '+esc(wins.map(([k,r])=>r[0]+' ('+k.toLowerCase()+', '+r[2]+')').join(', '))+'.</p>':note('More ratings are needed to identify preferences. Each comparison requires two groups with 3+ ratings each.'))+
   (strong.length?'<p>Your top brews often show high '+esc(strong.map(([k])=>brewLocale.tr(k)).join(', '))+'.</p>':'')+
   (radar(good)||empty('Add sensory scores when tasting your favourite coffees.'))+
   (sensory.length?'<details><summary>Scores by trait</summary>'+ranking(counts.filter(([,l])=>l.length).map(([k,l])=>[k,sum(l,x=>ratingValue(x[k]))/l.length,count(l.length,'score')]),fmt,5)+'</details>':'')
 }
 function flavours(p){
  const tagged=favourites(p).flatMap(x=>[...new Set(String(x.notes||'').split(/[,;·|•\n]+/).map(t=>t.toLowerCase().trim()).filter(Boolean))])
  const rows=groups(tagged,x=>x).sort((a,b)=>b[1].length-a[1].length)
  return note('Bag notes on brews rated 4–5 stars. Each note counts once per brew.')+(rows.length?'<div class=dsTags>'+rows.slice(0,18).map(([k,l])=>'<span>'+esc(k)+' <b>×'+l.length+'</b></span>').join('')+'</div>':empty('Add tasting notes to your bags, separated by commas.'))+
  '<details><summary>Your tasting journal</summary>'+ (favourites(p).filter(x=>x.brewNotes).map(x=>'<button class=recipe onclick="edit('+x.id+')">'+esc(label(x))+'<small>'+esc(x.brewNotes)+'</small></button>').join('')||note('No tasting notes on top-rated brews yet.'))+'</details>'
 }
 function preferences(p){return select('dsPref','Rank by',Object.keys(traits),pref)+interactive(scoreRows(p.list,traits[pref]))}
 function wallet(p){
  const weighed=p.bags.filter(x=>priceKnown(x)&&num(x.bagSize)>0)
  const weight=sum(weighed,x=>num(x.bagSize))
  return metrics([['Bag purchases',bagTotal(p),count(p.bags.filter(priceKnown).length,'priced bag')],['Brew cost',p.known.length?cash(p.cost):'—',count(p.known.length,'priced brew')],['Average / 100 g',weight?cash(paid(weighed)*100/weight):'—'],['Average / brew',p.known.length?cash(p.cost/p.known.length):'—'],['Bought',g(sum(p.bags,x=>num(x.bagSize)))],['Brewed',g(p.weight)]])+
   note('Purchases use the purchase date. Brew cost uses the dose and bag price. These amounts overlap.')+spendSummary()
 }
 function timeline(p){
  const rows=months(p).map(([m,b])=>[m,paid(b.bags),used(b.rows)])
  const max=Math.max(.001,...rows.flatMap(r=>r.slice(1)))
  return note('Monthly totals within the selected dates · OMR')+(rows.length?fold(rows.map(([m,a,b])=>'<div class=dsPair><strong>'+monthName(m)+'</strong>'+['Purchases','Brew cost'].map((k,i)=>'<div><small>'+k+'</small><i style="width:'+100*[a,b][i]/max+'%"></i><b>'+[a,b][i].toFixed(3)+'</b></div>').join('')+'</div>'),6):empty())
 }
 function roasters(p){return ranking(groups(p.bags.filter(priceKnown),x=>x.roaster||'Unspecified').map(([k,l])=>[k,paid(l),count(l.length,'bag')]).sort((a,b)=>b[1]-a[1]),cash)}
 function value(p){
  const rows=groups(rated(p.known),x=>x.bagId).filter(([,l])=>used(l)>0).map(([,l])=>[label(l[0]),average(l)*l.length/used(l),stars(average(l))+' · '+count(l.length,'rating')+' · '+cash(used(l)/l.length)+'/brew']).sort((a,b)=>b[1]-a[1])
  return note('Average rating divided by average brew cost. Higher means more stars per OMR.')+ranking(rows,x=>fmt(x)+' ★ / OMR')+'<h3>Rating by brew cost</h3>'+interactive(scoreRows(p.known,x=>money(doseCost(x,x.dose))).sort((a,b)=>parseFloat(a[0])-parseFloat(b[0])))
 }
 function costs(p){
  return fold(p.list.slice().sort(newestMade).map(x=>'<button class=dsLine onclick="edit('+x.id+')"><span>'+esc(label(x))+'<small>'+joined([madeLabel(x),x.vessel,g(num(x.dose))])+'</small></span><b>'+cash(doseCost(x,x.dose))+'</b></button>'),8)||empty()
 }
 function recapStats(m){
  const p=monthData(m)
  const top=groups(p.list,x=>x.vessel).sort((a,b)=>b[1].length-a[1].length)[0]
  return [['Brews',String(p.list.length)],['Coffee brewed',g(p.weight)],['Average rating',stars(p.score)],['Countries',String(new Set(p.list.map(originName).filter(n=>n!=='Unknown origin')).size)],['Most used method',top?.[0]||'—'],['Spent on coffee',bagTotal(p)]]
 }
 function recap(p){
  const monthsAvailable=[...new Set([p.to.slice(0,7),...months(p).map(([m])=>m)])].sort().reverse()
  if(!monthsAvailable.includes(month))month=monthsAvailable[0]
  return select('dsMonth','Calendar month',monthsAvailable.map(m=>[m,monthName(m)]),month)+
   '<div class=dsRecap><small>BREW   /   '+esc(monthName(month).toUpperCase())+'</small><h2>'+recapStats(month)[0][1]+' brews</h2>'+recapStats(month).slice(1).map(([k,v])=>'<div class=dsLine>'+k+'<b>'+esc(v)+'</b></div>').join('')+'</div>'+
   '<div class=dsActions><button class=primary id=shareMonth>Share recap</button><button class=soft id=downloadMonth>Save PNG</button></div>'+note('Full calendar month through today. Only these totals and your most used method appear on the image.')
 }
 function report(m){
  const p=monthData(m),prior=monthData(shiftDay(p.from,-1).slice(0,7))
  const length=new Date(Date.UTC(+m.slice(0,4),+m.slice(5),0)).getUTCDate()
  const previous=p.days<length&&prior.days>p.days?data(prior.from,shiftDay(prior.from,p.days-1)):prior
  const days=Array.from({length},(_,i)=>shiftDay(p.from,i))
  const totals=days.map(d=>p.list.filter(x=>x.date===d).length),max=Math.max(1,...totals)
  const active=totals.filter(Boolean).length,delta=p.list.length-previous.list.length
  const coffees=groups(p.list,x=>x.bagId).sort((a,b)=>b[1].length-a[1].length)
  const chart='<div class=monthBars dir=ltr>'+totals.map((n,i)=>'<i title="'+esc(dateText(days[i])+' · '+count(n,'brew'))+'" style="height:'+Math.max(3,n*100/max)+'%;opacity:'+(n?1:days[i]>p.to ? .09 : .3)+'"></i>').join('')+'</div>'
  const monthsAvailable=[...new Set([today().slice(0,7),m,...logs.map(x=>x.date?.slice(0,7)),...inventory.map(x=>x.purchased?.slice(0,7)),...Array.from({length:12},(_,i)=>new Date(Date.UTC(+today().slice(0,4),+today().slice(5,7)-1-i,1)).toISOString().slice(0,7))])].filter(s=>s&&/^\d{4}-(0[1-9]|1[012])$/.test(s)&&s<=today().slice(0,7)).sort().reverse()
  show('Monthly coffee report','<div class="detailSheet reportSheet">'+select('reportMonth','Calendar month',monthsAvailable.map(k=>[k,monthName(k)]),m)+
   '<div class=monthHero><b>'+count(p.list.length,'brew')+'</b><small>'+(p.days===1?dateText(p.from):dateText(p.from)+' – '+dateText(p.to))+'</small>'+chart+'<small>'+brewLocale.tr('Days brewed')+' · '+active+'</small><small>'+(active?maxLabel(totals,days):'')+'</small></div>'+
   detailMetrics([['Coffee brewed',g(p.weight)],['Average rating',stars(p.score)],['Spent on bags',bagTotal(p)]])+
   detailGroup('Month on month',[[(previous.days===prior.days?monthName(previous.from.slice(0,7)):previous.days===1?dateText(previous.from):dateText(previous.from)+' – '+dateText(previous.to)),count(previous.list.length,'brew')],['Change',(delta>0?'+':'')+delta]])+
   detailGroup('Brewing insights',[...recapStats(m).slice(3,5),['Est. caffeine',mgLabel(p.caf)],['Est. caffeine / day',mgLabel(p.caf/p.days)],['Cost per brew',p.known.length?cash(p.cost/p.known.length):'—'],['Bags',count(p.bags.length,'bag')]])+
   (coffees.length?'<section><h3>Your coffees</h3>'+coffees.map(([id,rows])=>{
    const b=inventory.find(b=>b.bagId===id)
    return journalRow(label(rows[0]),[rows[0].roaster,count(rows.length,'brew'),g(grams(rows))].filter(Boolean).join(' · '),starMean(rows),b?'openCoffee('+b.id+')':'edit('+rows[0].id+')')
   }).join('')+'</section>':'')+radar(p.list)+'</div><div class=detailActions><button class=soft id=reportSave>Save PNG</button><button class=primary id=reportShare>Share recap</button></div>')
  $('#reportMonth').onchange=e=>report(e.target.value)
  $('#reportSave').onclick=()=>shareMonth(true,m)
  $('#reportShare').onclick=()=>shareMonth(false,m)
 }
 function maxLabel(totals,days){
  return brewLocale.tr('Busiest day')+' · '+dateText(days[totals.indexOf(Math.max(...totals))])+' · '+count(Math.max(...totals),'brew')
 }
 async function shareMonth(download,m=month){
  const canvas=document.createElement('canvas')
  canvas.width=1080;canvas.height=1350
  const c=canvas.getContext('2d'),accent=getComputedStyle(document.documentElement).getPropertyValue('--accent').trim()||'#8de2bd'
  c.fillStyle='#101516';c.fillRect(0,0,1080,1350)
  c.strokeStyle=accent;c.lineWidth=4;c.globalAlpha=.28
  for(let r=130;r<490;r+=25){c.beginPath();c.arc(960,64,r,0,Math.PI*2);c.stroke()}
  c.globalAlpha=1
  function text(t,x,y,size,col,right=false){
   c.fillStyle=col;c.font='600 '+size+'px -apple-system, sans-serif';c.textAlign=right?'right':'left'
   c.fillText(brewLocale.tr(t),x,y,right?510:920)
  }
  const stats=recapStats(m)
  text('BREW   /   '+monthName(m).toUpperCase(),76,115,42,accent)
  text(count(stats[0][1],'brew'),76,360,135,'white')
  stats.slice(1).forEach(([k,v],i)=>{
   const y=560+i*145
   c.fillStyle='#ffffff28';c.fillRect(76,y-84,928,2)
   text(k,76,y,41,'#d0d8d6');text(v,1004,y,49,accent,true)
  })
  const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'))
  if(!blob)return alert('Could not create your image.')
  const file=new File([blob],'Brew-'+m+'.png',{type:'image/png'})
  if(!download&&navigator.canShare?.({files:[file]})){
   try{await navigator.share({files:[file]});return}catch(e){if(e.name==='AbortError')return}
  }
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 }
 function order(){
  const valid=pages[tab]
  return [...new Set([...(layout[tab]?.order||[]),...valid])].filter(k=>valid.includes(k))
 }
 function customise(){
  const ids=order(),hidden=new Set(layout[tab]?.hidden||[])
  show('Customise '+tab,'<div class=dsLayout>'+ids.map((id,i)=>'<div><label><input type=checkbox data-visible="'+id+'" '+(!hidden.has(id)?'checked':'')+'>'+titles[id]+'</label>'+[-1,1].map(dir=>'<button class=soft data-index="'+i+'" data-dir="'+dir+'" aria-label="Move '+titles[id]+(dir<0?' up':' down')+'" '+(!ids[i+dir]?'disabled':'')+'>'+(dir<0?'↑':'↓')+'</button>').join('')+'</div>').join('')+'</div><div class=dsActions><button id=resetLayout>Reset</button><button class=primary id=doneLayout>Done</button></div>')
  function save(){layout[tab]={order:ids,hidden:[...hidden]};remember('brewLayout',layout);paint()}
  modal.querySelectorAll('[data-visible]').forEach(el=>el.onchange=()=>{if(el.checked)hidden.delete(el.dataset.visible);else hidden.add(el.dataset.visible);save()})
  modal.querySelectorAll('[data-dir]').forEach(el=>el.onclick=()=>{
   const i=+el.dataset.index,j=i+Number(el.dataset.dir),top=modal.scrollTop
   ;[ids[i],ids[j]]=[ids[j],ids[i]]
   save();customise();modal.scrollTop=top
  })
  $('#resetLayout').onclick=()=>{delete layout[tab];remember('brewLayout',layout);paint();customise()}
  $('#doneLayout').onclick=()=>modal.close()
 }
 function dates(){
  const p=period()
  show('Custom period','<form id=dsDates><label>From<input type=date required value="'+p.from+'" max="'+today()+'"></label><label>To<input type=date required value="'+p.to+'" max="'+today()+'"></label><button class=primary>Apply dates</button></form>')
  $('#dsDates').onsubmit=e=>{
   e.preventDefault()
   const [a,b]=[...e.target.querySelectorAll('input')].map(x=>x.value)
   if(a>b||nDays(a,b)>3660)return alert('Choose a valid period of up to ten years.')
   custom=[a,b];range='Custom';month='';activityMonth=''
   remember('brewDates',custom);remember('brewWindow',range);modal.close();paint()
  }
 }
 const cards={atlas:atlasCard,pulse,stock,calendar,records,changes,recap,origins,regions:p=>origins(p,true),patterns,compare:comparisons,volume,intake,hours,servings,dna,flavours,preferences,wallet,timeline,roasters,value,costs}
 function paint(){
  const root=$('#dashboard'),p=period()
  detailRows=[]
  const visible=order().filter(k=>!layout[tab]?.hidden?.includes(k))
  root.innerHTML='<div class=dsToolbar>'+switches('tab',Object.keys(pages),tab)+'<div class=dsRange><button id=dsPeriod>'+icon('cal')+'<span>'+range+'<small>'+(p.days===1?dateText(p.from):dateText(p.from)+' – '+dateText(p.to))+'</small></span>⌄</button><button class=soft id=dsLayout>Customise</button></div><button class=soft id=fullReport>Monthly coffee report</button></div>'+
   (visible.map(k=>'<section data-card="'+k+'" class="card dsCard '+(k==='atlas'?'atlas':'')+'"><h2>'+titles[k]+'</h2>'+cards[k](p)+'</section>').join('')||empty('All cards are hidden. Choose Customise to show them.'))
  root.querySelectorAll('.dsSegments').forEach(box=>{
   const active=box.querySelector('[aria-pressed=true]')
   if(active&&document.dir!=="rtl")box.scrollLeft=Math.max(0,active.offsetLeft-(box.clientWidth-active.offsetWidth)/2)
  })
  root.querySelectorAll('.dsScroll').forEach(el=>el.scrollLeft=el.scrollWidth)
  $('#dsPeriod').onclick=()=>{
   show('Summary period','<div class="scroll options">'+Object.entries(spans).map(([k,n])=>'<button data-range="'+k+'">'+k+'<small>'+(n>0?'Last '+n+' days':n===0?'From your first record':'Choose dates')+'</small></button>').join('')+'</div>')
   modal.querySelectorAll('[data-range]').forEach(el=>el.onclick=()=>{
    if(el.dataset.range==='Custom')return dates()
    range=el.dataset.range;month='';activityMonth='';remember('brewWindow',range);modal.close();paint()
   })
  }
  $('#fullReport').onclick=()=>report(today().slice(0,7))
  $('#dsLayout').onclick=customise
  for(const [id,change] of Object.entries({dsFactor:v=>dimension=v,dsGrinder:v=>grinder=v,dsBag:v=>bag=v,dsPref:v=>pref=v,dsMonth:v=>month=v})){
   const el=$('#'+id)
   if(el)el.onchange=()=>{change(el.value);paint()}
  }
  const bins=root.querySelectorAll('[data-bininfo]')
  if(bins.length)$('#binInfo').textContent=bins[bins.length-1].dataset.bininfo
  const zoomMap=bindMap(root)
  root.onclick=e=>{
   const el=e.target.closest('button,[data-place]')
   if(!el)return
   const a=el.dataset
   if(a.switch){
    if(a.switch==='tab')tab=a.value
    else mapType=a.value
    paint()
   }else if(a.place)place(a.place,p)
   else if(a.zoom)zoomMap(Number(a.zoom))
   else if(a.bininfo){
    bins.forEach(b=>b.setAttribute('aria-pressed',b===el))
    $('#binInfo').textContent=a.bininfo
   }else if(a.activityMonth){
    activityMonth=a.activityMonth
    el.closest('.dsActivity').outerHTML=calendar(p)
   }else if(a.daypick||a.group!=null){
    const [name,list]=a.daypick?[dateText(a.daypick),logs.filter(x=>x.date===a.daypick).sort(newestMade)]:detailRows[+a.group]
    show(esc(name),'<div class=detailSheet>'+(list.map(recipe).join('')||empty('No brews logged on this day.'))+'</div>')
   }else if(['shareMonth','downloadMonth'].includes(el.id))shareMonth(el.id==='downloadMonth').catch(()=>alert('Unable to create the recap. Try Save PNG.'))
  }
 }
 function renderBoard(){
  main.innerHTML='<div id=dashboard></div>'
  paint()
 }
 return {renderBoard,period,data,stockInfo,leader,scoreRows,monthData,recapStats}
})()
