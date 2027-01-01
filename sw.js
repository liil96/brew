// Cache application code and OCR resources only. Never cache API responses.
const base=new URL('./',self.location.href)
const prefix='brew-shell:'+base.pathname+':'
const version=prefix+'story-rest-v3'
const assets=['/','/manifest.webmanifest','/locale.css','/locale.js','/app.js','/dashboard.js','/dashboard.css','/atlas.js','/brew.css','/brew.png','/coffee.js','/history.js','/local.js','/plus.css','/plus.js','/reader.js','/rest.js','/scan.js','/sey.js','/tasting.js','/swipe.js','/valley.svg']
const scanner=['/tesseract.min.js','/worker.min.js','/tesseract-core-lstm.wasm.js','/eng.traineddata.gz','/ara.traineddata.gz']

const scanVersion='brew-scanner:'+base.pathname+':1'
const address=path=>new URL(path.slice(1),base).href
async function fresh(path){
 const url=new URL(address(path))
 url.searchParams.set('release',version.slice(prefix.length))
 const res=await fetch(url.href,{cache:'no-store',redirect:'error'})
 if(!res.ok||path!=='/'&&res.headers.get('content-type')?.includes('text/html'))throw Error('Missing asset')
 if(path==='/'&&!(await res.clone().text()).includes('src="local.js"'))throw Error('Unexpected shell')
 return res
}
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(version)
 await Promise.all(assets.map(async path=>cache.put(address(path),await fresh(path))))
 await self.skipWaiting()
})()))
// Reuse existing offline scanner resources. A scanner download failure must never block updates.
async function warmScanner(onlyExisting=false){
 const cache=await caches.open(scanVersion)
 for(const path of scanner){
  try{
   const key=address(path)
   if(await cache.match(key))continue
   const existing=await caches.match(key)
   if(!existing&&onlyExisting)continue
   await cache.put(key,existing||await fresh(path))
  }catch{}
 }
}
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 await self.clients.claim()
 await warmScanner(true)
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==version)await caches.delete(key)
})()))
self.addEventListener('message',event=>{
 if(event.data==='warmScanner')event.waitUntil(warmScanner())
})
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url)
 if(url.origin!==location.origin||event.request.method!=='GET'||!url.pathname.startsWith(base.pathname))return
 const local='/'+url.pathname.slice(base.pathname.length)
 const path=local==='/index.html'?'/':local
 const scan=scanner.includes(path)
 if(!assets.includes(path)&&!scan)return
 event.respondWith((async()=>{
  const cache=await caches.open(scan?scanVersion:version),key=address(path)
  const hit=await cache.match(key)
  if(hit)return hit
  const res=await fresh(path)
  try{await cache.put(key,res.clone())}catch{}
  return res
 })())
})
