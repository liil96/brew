function publicLink(raw){
 try{
 let s=String(raw||'').trim()
 if(!s||s.length>2048||/\s/.test(s))return ''
 if(!/^[a-z]+:\/\//i.test(s))s='https://'+s
 const u=new URL(s)
 if(!/^https?:$/.test(u.protocol)||u.username||u.password||u.port)return ''
 u.protocol='https:';u.hash=''
 const h=u.hostname
 if(!/^(?:[a-z0-9-]+\.)+[a-z]{2,63}$/i.test(h)||/(^|\.)(localhost|local|internal|invalid|test|home|lan|arpa|onion|localdomain|example|nip\.io|sslip\.io|chatgpt\.site)$/.test(h))return ''
 for(const k of [...u.searchParams.keys()])if(/^(utm_|gclid|fbclid|_pos|_sid|_ss)/i.test(k))u.searchParams.delete(k)
 return u.href
 }catch{return ''}
}
function decodeText(v){
 return String(v??'').replace(/&(#x[\da-f]+|#\d+|amp|quot|apos|lt|gt|nbsp|ndash|mdash|rsquo);/gi,(_,key)=>{
 if(key[0]==='#'){const n=key[1]==='x'?parseInt(key.slice(2),16):+key.slice(1);return n>0&&n<=1114111?String.fromCodePoint(n):''}
 return ({amp:'&',quot:'"',apos:"'",lt:'<',gt:'>',nbsp:' ',ndash:'–',mdash:'—',rsquo:'’'})[key]||' '
 }).replace(/[٠-٩۰-۹]/g,n=>String(n.charCodeAt(0)&15)).replace(/٫/g,'.').replace(/[\u200e\u200f]/g,'')
}
function cleanText(v){
 return decodeText(String(v??'').replace(/<\s*\/?(?:p|div|h[1-6]|li|tr|dt|dd|br|section|article)\b[^>]*>/gi,'\n').replace(/<[^>\n]{1,1500}>/g,' ')).replace(/[ \t\r]+/g,' ').split('\n').map(s=>s.trim()).filter(Boolean).join('\n')
}
function productData(html,variant,url){
 const meta={},items=[]
 for(const [tag] of html.matchAll(/<meta\b[^>]{1,5000}>/gi)){
 const a={}
 for(const m of tag.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g))a[m[1].toLowerCase()]=m[2]??m[3]??m[4]
 if(a.content)meta[String(a.property||a.name||a.itemprop).toLowerCase()]=decodeText(a.content)
 }
 function visit(obj,depth=0){
 if(!obj||depth>6||items.length>80)return
 if(Array.isArray(obj)){obj.slice(0,90).forEach(x=>visit(x,depth+1));return}
 if(typeof obj!=='object')return
 if(/(^|\/|,)Product(Group)?(,|$)/i.test(String(obj['@type'])))items.push(obj)
 for(const key of ['@graph','mainEntity','hasVariant'])visit(obj[key],depth+1)
 }
 for(const m of html.matchAll(/<script\b([^>]{0,1500})>([\s\S]*?)<\/script\s*>/gi)){
 if(!/ld\+json/i.test(m[1])||m[2].length>600000)continue
 try{visit(JSON.parse(m[2]))}catch{}
 }
 const matches=o=>{try{return variant&&new URL(o?.url,'https://shop.invalid').searchParams.get('variant')===variant}catch{return false}}
 const base=items[0]||{},p={...base,...items.find(matches)}
 const offers=[p.offers||[]].flat().filter(Boolean)
 const offer=offers.find(matches)||offers[0]||{}
 const body=html.replace(/<!--[\s\S]*?-->/g,'').replace(/<(script|head|style|nav|footer|svg|noscript|header)\b[^>]*>[\s\S]*?<\/\1\s*>/gi,' ')
 const main=body.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1]||body
 const title=cleanText(p.name||main.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1]||meta['og:title']||html.match(/<title[^>]*>([^<]*)/i)?.[1]||'')
 const brand=cleanText(p.brand?.name||(typeof p.brand==='string'?p.brand:'')||meta['product:brand']||meta['og:site_name'])
 const desc=cleanText(p.description||meta['og:description']||meta.description||'')
 const attrs=Array.isArray(p.additionalProperty)?p.additionalProperty.slice(0,60).map(a=>a?.name+': '+a?.value).join('\n'):''
 const text=cleanText(main).slice(0,16000)
 if(url&&seyHandle(url)){
 const info=seyPage(main,title,text)
 if(info)return seyBag(info,variant)
 }
 const currency=String(offer.priceCurrency||meta['product:price:currency']||meta.pricecurrency||'').toUpperCase()
 const price=offer.price??meta['product:price:amount']??meta.price
 const weight=p.weight?.value?String(p.weight.value)+' '+({GRM:'g',KGM:'kg'}[p.weight.unitCode]||p.weight.unitText||''):typeof p.weight==='string'?p.weight:''
 const many=(offers.length>1&&!offers.some(matches))||(items.length>1&&!items.some(matches))||offer['@type']==='AggregateOffer'
 const country=p.countryOfOrigin?.name||(typeof p.countryOfOrigin==='string'?p.countryOfOrigin:'')
 return readCoffee([attrs,desc,text].join('\n'),{title,brand,country,weight,price,currency,many,variantTitle:offer.name})
}
function coffeeFields(raw,h={}){
 const text=decodeText(raw).slice(0,30000).replace(/[ \t]+/g,' ').replace(/：/g,':')
 const lines=text.split(/[\n\r|•]+/).map(v=>v.trim()).filter(Boolean)
 const labels={name:'coffee name|product name|اسم القهوة|اسم المحصول',roaster:'roasted by|roaster|roastery|المحمصة',country:'country of origin|country|origin|بلد المنشأ|الدولة|المنشأ|البلد',region:'region|growing region|district|المنطقة',farmer:'producer|farmer|farm(?:er)? name|farm|washing station|المزرعة|المزارع|المنتج',variety:'varieties|variety|varietals?|cultivars?|السلالة|السلالات|الصنف',roastLevel:'roast level|roast profile|roast degree|roast(?= *:)|درجة التحميص|مستوى التحميص',method:'processing method|process(?:ing)?|المعالجة|طريقة المعالجة',notes:"we['’]re tasting|[0-9]+ key notes|tasting notes|flavou?r notes|cup notes|notes of|tastes like|notes|الإيحاءات|الايحاءات|النكهات",roast:'roast date|roasted on|تاريخ التحميص',bagSize:'net weight|bag size|weight|الوزن',price:'price|السعر'}
 const keys=Object.values(labels).join('|')
 const parts=lines.flatMap(l=>l.replace(/\bcountry of origin\b/gi,'Country').replace(/\bprocessing method\b/gi,'Process').replace(/\btasting notes\b/gi,'Notes').split(new RegExp('(?=(?:^| )(?:'+keys+') *:)','i'))).map(v=>v.trim()).filter(Boolean)
 const fields={}
 for(const [key,pattern] of Object.entries(labels)){
 const re=new RegExp('^(?:'+pattern+')(?: *[:–—-] *| +|$)(.*)$','i')
 for(let i=0;i<parts.length;i++){
 const m=parts[i].match(re)
 if(!m)continue
 let v=(m[1]||parts[i+1]||'').trim().replace(/^[\s:–—-]+/,'').trim()
 if(key==='method'&&v.length>65)v=v.split(/:| – |\. /)[0].trim()
 if(key==='country'&&/^(of|of origin|origin)$/i.test(v))continue
 if(key==='notes'&&v.length>350)v=v.slice(0,347)+'…'
 if(v&&v.length<=(key==='notes'?350:95)&&!new RegExp('^(?:'+keys+') *[:]? *$','i').test(v)){fields[key]=v;break}
 }
 }
 const title=h.title||fields.name||(!new RegExp('^(?:'+keys+'|https?:)','i').test(lines[0]||'')?lines[0]:'')
 const brand=fields.roaster||h.brand
 const name=String(title||'').split(/\s+[|–—]\s+/)[0].trim().slice(0,140)
 const method=fields.method||[name,text.slice(0,2400)].join(' ').match(/\b(?:anaerobic (?:washed|natural|honey)|carbonic maceration|thermal shock|wet hulled|fully washed|washed|natural|honey process(?:ed)?)\b/i)?.[0]||''
 const sizes=source=>[...new Set([...String(source).matchAll(/(?:^|[^\d.,])(\d{1,4}(?:[.,]\d{1,3})?)\s*(kg|kilos?|kilograms?|g(?:rams?|r|m)?|كجم|كيلو|غرام|جرام|جم|غ|ج)(?![\p{L}\d])/giu)].map(m=>+m[1].replace(',','.')*(/^(k|ك)/i.test(m[2])?1000:1)).filter(v=>v>0))]
 const primary=sizes([h.weight,h.variantTitle,fields.bagSize,name].join(' ')),all=sizes(text.slice(0,2000))
 const weights=primary.length?primary:all
 const multiple=h.many||weights.length>1
 const code=brewLocale.currency
 const source=code==='OMR'?String.raw`(?:OMR|ر\.?\s?ع\.?|ريال عماني)`:code
 const number=String.raw`(\d+(?:[.,]\d{1,3})?)`
 const pattern=new RegExp(source+'\\s*'+number+'(?![.,]\\d)|'+number+'\\s*'+source,'gi')
 const amounts=[...new Set([...text.matchAll(pattern)].map(m=>(m[1]||m[2]).replace(',','.')))]
 const omr=h.currency===code||!h.currency
 const amount=h.currency===code&&h.price!=null?String(h.price).replace(',','.'):amounts.length===1?amounts[0]:''
 const price=omr&&!multiple&&/^\d+(\.\d{1,3})?$/.test(amount)?amount:''
 const roast=fields.roast?.match(/^\d{4}-\d\d-\d\d$/)?.[0]||''
 const origin=String(h.country||fields.country||'').split(/,\s*/)
 const bagSize=multiple?'':weights[0]||''
 return {name,roaster:String(brand||'').slice(0,100),country:origin[0].slice(0,80),region:fields.region||origin[1]||'',farmer:fields.farmer||'',method,variety:fields.variety||'',roastLevel:fields.roastLevel||(/lightest roaster influence/i.test(text)?'Light':''),notes:fields.notes||'',roast,bagSize,price,multiple:!!multiple,foreign:!omr}
}
function productPath(raw){
 const url=new URL(raw)
 const match=url.pathname.match(/^(\/[a-z]{2}(?:-[a-z]{2})?)?(?:\/collections\/[^/]+)?\/products\/([^/]+)\/?$/i)
 if(!match)return null
 return url.origin+(match[1]||'')+'/products/'+match[2].replace(/\.(?:js|json)$/,'')+'.js'
}
function sizeInGrams(title){
 const m=String(title||'').match(/(?:^|[^\d.,])(\d{1,4}(?:[.,]\d+)?)\s*(kg|grams?|g|gr|gm|كجم|غرام|جرام|جم|غ)(?![\p{L}\d])/iu)
 if(!m)return 0
 return Math.round(+m[1].replace(',','.')*(/^(kg|ك)/i.test(m[2])?1000:1))
}
function shopFields(obj,url){
 const p=obj?.product||obj
 if(!p?.title||!Array.isArray(p.variants))return null
 const variant=new URL(url).searchParams.get('variant')
 if(seyHandle(url)){
 const name=cleanText(p.title).replace(/^\d{4} /,'')
 const country=name.split(' - ').pop()
 return seyBag({name,country:country!==name?country:'',notes:seyNotes(cleanText(p.description||p.body_html)),packs:Object.fromEntries(p.variants.map(v=>[v.id,seyWeight(v.title||'')]))},variant)
 }
 const choices=p.variants.slice(0,150).map(v=>({id:String(v.id),size:sizeInGrams(v.title||v.name)||sizeInGrams(p.title)}))
 const sizes=[...new Set(choices.map(c=>c.size).filter(Boolean))]
 const selected=choices.find(c=>c.id===variant)
 const raw=cleanText(p.description||p.body_html||'')
 const data=readCoffee(raw,{title:p.title,brand:p.vendor,weight:selected?.size?selected.size+'g':'',many:sizes.length>1&&!selected})
 data.sizes=sizes.slice(0,12)
 data.bagSize=selected?.size||(sizes.length===1?sizes[0]:'')
 if(!data.bagSize&&!sizes.length&&p.variants.length===1&&p.variants[0].grams>0)data.bagSize=Number(p.variants[0].grams)
 data.multiple=!data.bagSize&&sizes.length>1
 return data
}
function savedProduct(url){
 const u=new URL(url)
 const handle=seyHandle(url)
 if(handle&&typeof seyCatalog!=='undefined'&&Object.hasOwn(seyCatalog,handle))return seyBag(seyCatalog[handle],u.searchParams.get('variant'))
 if(u.hostname.replace(/^www\./,'')==='scenery.coffee'&&productPath(url)?.endsWith('/products/kenya-thiriku-ab-056.js')){
 const bagSize=({'58409397420412':200,'58409397453180':500})[u.searchParams.get('variant')]||''
 return {name:'Kenya - Thiriku AB #056',country:'Kenya',region:'Tetu, Nyeri County',roaster:'Scenery Coffee',farmer:'Thiriku FCS smallholders',method:'Traditional Washed',variety:'SL28, SL34, Batian, Ruiru 11',roastLevel:'Light',notes:'Gooseberry, yuzu, poached rhubarb',sizes:[200,500],bagSize,multiple:!bagSize,foreign:true}
 }
 return null
}
function enrichProduct(url,fields,shop){
 const cached=savedProduct(url)
 const out={...fields}
 if(shop){
 for(const key of ['variety','roastLevel','name','country','region','farmer','method','roaster','notes','bagSize','sizes'])if((!seyHandle(url)||!out[key]||key==='sizes'&&!out.sizes.length)&&shop[key]&&(!Array.isArray(shop[key])||shop[key].length))out[key]=shop[key]
 if(shop.sizes?.length)out.multiple=shop.multiple
 }
 if(cached){
 for(const key of ['variety','roastLevel','country','roaster','name','region','method','farmer','notes','sizes','bagSize'])if(!out[key]||key==='notes'&&out.notes.length>100)out[key]=cached[key]
 if(!out.bagSize&&out.sizes?.length>1)out.multiple=true
 out.foreign=true;out.price=''
 }
 if(out.sizes?.length>1&&!out.bagSize)out.multiple=true
 if(out.multiple)out.price=''
 return out
}

function seyHandle(url){
 if(!/^(www\.)?seycoffee\.com$/.test(new URL(url).hostname))return ''
 return productPath(url)?.split('/').pop().replace(/\.js$/,'')||''
}
function seyNotes(text){
 return text.replace(/\s+/g,' ').match(/\bin the cup[,:]?\s+(?:we (?:find|get|taste)|expect|you(?:'ll| will) find)\s+([^.!?]{3,160})/i)?.[1]?.trim()||''
}
function seyWeight(title){
 const lb=title.match(/^(\d+(?:\.\d+)?)\s*lbs?\b/i)
 return lb?Math.round(+lb[1]*453.59237):sizeInGrams(title)
}
function seyBag(info,variant){
 const {packs={},...data}=info
 const sizes=[...new Set(Object.values(packs).filter(Boolean))]
 const bagSize=(Object.hasOwn(packs,variant)&&packs[variant])||(sizes.length===1?sizes[0]:'')
 return {...data,roaster:'SEY Coffee',sizes,bagSize,multiple:!bagSize&&sizes.length>1,foreign:true,price:''}
}
function seyPage(main,title,text){
 const spans={}
 for(const match of main.matchAll(/<span class="coffeeTitle_(\w+)">([^<]*)<\/span>/gi))spans[match[1]]=cleanText(match[2])
 if(!spans.country||!spans.producer)return null
 const [variety,process]=(spans.varietyProcess||'').split(/\s+[-–—]\s+/)
 const detail=label=>text.match(new RegExp('(?:^|\\n)'+label+'\\n([^\\n]+)','i'))?.[1]?.replace(/\*+$/,'').trim()
 const packs={}
 for(const m of main.matchAll(/<option\b[^>]*value="(\d+)"[^>]*>([^<]+)<\/option>/gi))packs[m[1]]=seyWeight(m[2].trim())
 return {name:title.replace(/^SEY\s*-\s*/i,'').replace(/^\d{4} /,''),farmer:spans.producer,country:spans.country,region:detail('REGION')||'',variety:detail('VARIETALS?')||variety,method:process?.toLowerCase().replace(/\b\w/g,c=>c.toUpperCase())||'',notes:seyNotes(text),packs}
}
