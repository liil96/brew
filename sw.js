// Cache application code and OCR resources only. Never cache API responses.
const base=new URL('./',self.location.href)
const prefix='brew-shell:'+base.pathname+':'
const version=prefix+'compact-brew-cards-v1'
const assets=['/','/manifest.webmanifest','/locale.css','/locale.js','/app.js','/dashboard.js','/dashboard.css','/atlas.js','/brew.css','/brew.png','/coffee.js','/history.js','/local.js','/plus.css','/plus.js','/reader.js','/rest.js','/scan.js','/sey.js','/tasting.js','/swipe.js','/valley.svg','/tesseract.min.js','/worker.min.js','/tesseract-core-lstm.wasm.js','/eng.traineddata.gz','/ara.traineddata.gz']
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(version)
 await Promise.all(assets.map(async path=>{
  const res=await fetch(new URL(path.slice(1),base).href,{cache:'reload',redirect:'error'})
  if(!res.ok||path!='/'&&res.headers.get('content-type')?.includes('text/html'))throw Error('Missing asset')
  if(path==='/'&&!(await res.clone().text()).includes('src="local.js"'))throw Error('Unexpected shell')
  await cache.put(new URL(path.slice(1),base).href,res)
 }))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==version)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url)
 if(url.origin!==location.origin||event.request.method!=='GET')return
 if(!url.pathname.startsWith(base.pathname))return
 const local='/'+url.pathname.slice(base.pathname.length)
 const path=local==='/index.html'?'/':local
 if(!assets.includes(path))return
 event.respondWith(caches.open(version).then(async cache=>(await cache.match(new URL(path.slice(1),base).href))||fetch(event.request)))
})
