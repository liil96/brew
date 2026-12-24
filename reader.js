// Character trigram nearest-neighbour classifier. Keep the training examples
// local so the exact same model can run in the browser and the Worker.
const fieldExamples={
 farmer:'producer|grower|produced by|grown by|grower name|farmer|producer name|coffee farmer|washing station|cooperative|estate|farm|المزارع|المنتج|المزرعة',
 region:'region|growing region|zone|district|province|location|subregion|municipality|المنطقة',
 country:'origin|origin country|country of origin|country|المنشأ|الدولة',
 variety:'variety|varieties|varietal|varietals|cultivar|botanical variety|coffee varieties|cultivars|السلالة|الصنف',
 method:'process|processing|process type|processing method|post harvest process|fermentation|طريقة المعالجة|المعالجة',
 notes:'tasting notes|taste notes|cup profile|flavor profile|flavour notes|flavor notes|notes|tastes like|in the cup|we taste|we find|aroma|sensory notes|flavours|flavors|cup notes|الإيحاءات|النكهات',
 roastLevel:'roast|roast style|roast level|roast profile|roast degree|درجة التحميص',
 roast:'roasted on|date roasted|roast date|تاريخ التحميص',
 roaster:'roaster|roasted by|roastery|المحمصة',
 name:'coffee name|coffee lot|lot name|product name|اسم القهوة'
}
const valueExamples={
 method:'Washed|Natural|Honey|Fully washed|Anaerobic|Anaerobic natural|Anaerobic washed|Carbonic maceration|Wet hulled|Double washed|Thermal shock|Pulped natural|Red honey|Black honey|Sun dried|Dry process|مغسول|مجفف',
 variety:'Gesha|Geisha|Pink Bourbon|Bourbon|Yellow Bourbon|SL28|SL34|Caturra|Castillo|Heirloom|Ethiopian Landrace|Wush Wush|Typica|Sidra|Catuai|Pacamara|Chiroso|74158|Ruiru 11|Batian|Java|Field blend|جیشا|بوربون',
 roastLevel:'Light|Light roast|Medium roast|Dark roast|Medium dark|Medium light|Light medium|Extra light|Omni roast|Medium|Dark|فاتح|متوسط|غامق',
 country:'Ethiopia|Kenya|Colombia|Brazil|Peru|Guatemala|Rwanda|Indonesia|Panama|Costa Rica|Honduras|Mexico|Ecuador|Burundi|Tanzania|Yemen|India|Uganda|El Salvador|Bolivia|Nicaragua|China|Thailand|Vietnam|Papua New Guinea|Saudi Arabia|Oman|إثيوبيا|كولومبيا|كينيا|اليمن|البرازيل',
 region:'Yirgacheffe|Guji|Sidama|Sidamo|Oromia|Huila|Antioquia|Cauca|Nariño|Nyeri|Kirinyaga|Bensa|Tarrazú|Boquete|Minas Gerais|Gedeb|Gedeo|Santa Ana',
 notes:'jasmine|berries|blueberry|orange blossom|citrus|chocolate|cocoa|peach|bergamot|caramel|floral|lemon|tropical fruit|strawberry|grape|lime|honeycomb|raspberry|mango|red apple|hazelnut|cherry|plum|vanilla|brown sugar|ياسمين|شوكولاتة|توت|خوخ'
}
const normField=s=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/[^\p{L}\d]+/gu,' ').trim()
function trainFields(examples){
 const index=new Map(),points=[]
 function grams(s){
 const w=' '+normField(s)+' '
 return new Set(Array.from({length:w.length-2},(_,i)=>w.slice(i,i+3)))
 }
 for(const [key,values] of Object.entries(examples))for(const value of new Set(values.split('|'))){
 const features=grams(value)
 if(!features.size)continue
 const n=points.push({key,value,size:features.size})-1
 for(const f of features){if(!index.has(f))index.set(f,[]);index.get(f).push(n)}
 }
 return (text,threshold=.76)=>{
 const features=grams(text),hits=new Map()
 for(const f of features)for(const n of index.get(f)||[])hits.set(n,(hits.get(n)||0)+1)
 let best
 for(const [i,count] of hits){
 const p=points[i],score=count/Math.sqrt(features.size*p.size)
 if(score>=threshold){threshold=score;best=p}
 }
 return best
 }
}
let identifyLabel,identifyValue
function readCoffee(raw,h={}){
 const text=decodeText(raw).slice(0,18000)
 if(!identifyLabel){
 identifyLabel=trainFields(fieldExamples)
 const training={...valueExamples}
 if(typeof seyCatalog!=='undefined')for(const item of Object.values(seyCatalog)){
 for(const k of ['region','variety','method'])if(item[k])training[k]+='|'+item[k]
 for(const word of (item.notes||'').split(/, | and /))if(word.length>=4&&word.length<23)training.notes+='|'+word
 }
 identifyValue=trainFields(training)
 }
 const lines=text.split(/[\n\r|•]+/).map(x=>x.trim()).filter(Boolean).slice(0,350)
 const predicted={},labels={},origins=[],flavours=[]
 for(let i=0;i<lines.length;i++){
 const line=lines[i]
 if(line.length>210)continue
 const parts=line.split(/\s*[:：=]\s*|\s+[-–—]\s+/)
 const key=parts[0].length<34&&identifyLabel(parts[0],.71)?.key
 if(key){
 const v=parts.slice(1).join(' - ')||lines[i+1]
 if(v&&v.length<=(key==='notes'?185:82)&&!identifyLabel(v,.92)&&!labels[key])labels[key]=v
 continue
 }
 if(line.length>108)continue
 if(/\b(?:roasters?|roastery|coffee roasters)\b$/i.test(line)&&line.length<48)predicted.roaster??=line
 for(const v of line.split(/\s*[,·/;+&]\s*|\s+[-–—]\s+|\s+and\s+/i)){
 if(v.length>40||v.length<3)continue
 const match=identifyValue(v,.79)
 if(!match)continue
 if(match.key==='notes'){flavours.push(v);continue}
 if(match.key==='country')origins.push(match.value)
 else if(match.key==='variety'&&predicted.variety&&!predicted.variety.includes(v)&&predicted.variety.length<40)predicted.variety+=', '+v
 else predicted[match.key]??=match.value
 }
 }
 const distinct=[...new Set(origins)]
 if(distinct.length===1)predicted.country=distinct[0]
 if(flavours.length>=2)predicted.notes=[...new Set(flavours)].slice(0,7).join(', ')
 const cup=seyNotes(text)||text.match(/(?:we taste|tastes like|notes of|flavou?rs of|reminds us of)\s+([^\n.!?]{4,155})/i)?.[1]
 if(cup)predicted.notes=cup
 const data=coffeeFields(text,h)
 for(const k of Object.keys(fieldExamples))if(k!=='roast'&&!data[k])data[k]=labels[k]||predicted[k]||''
 if(!data.roast&&labels.roast){
 const m=labels.roast.match(/^(\d\d?)[./-](\d\d?)[./-](20\d\d)$/)
 if(m&&(+m[1]>12||m[1]===m[2])&&+m[2]<=12)data.roast=m[3]+'-'+m[2].padStart(2,'0')+'-'+m[1].padStart(2,'0')
 }
 if(!h.title&&!labels.name&&lines[0]&&(data.name===data.roaster||identifyValue(lines[0],.9)||/^(?:coffee|specialty coffee|arabica|100% arabica)$/i.test(lines[0]))){
 data.name=lines.slice(1,5).find(v=>v.length<60&&!identifyValue(v)&&!identifyLabel(v.split(':')[0])&&!sizeInGrams(v)&&!v.includes(':'))||''
 }
 return data
}
