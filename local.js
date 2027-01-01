// The live journal uses the original device key. Previous copies stay in IndexedDB.
let deleted={},deviceDB,offlineState='Preparing offline access…'
function openCopies(){
 if(!deviceDB)deviceDB=new Promise((resolve,reject)=>{
  const req=indexedDB.open('brew-device-copies',1)
  req.onupgradeneeded=()=>req.result.createObjectStore('copies',{autoIncrement:true})
  req.onsuccess=()=>resolve(req.result)
  req.onerror=()=>reject(req.error)
 })
 return deviceDB
}
function localCopy(bags,brews){
 return {bags,brews,wishlist,menus:customMenus,grinders:equipment.names}
}
async function snapshotLocal(data){
 try{
  const db=await openCopies()
  const tx=db.transaction('copies','readwrite'),store=tx.objectStore('copies')
  store.add({at:Date.now(),data})
  const keys=store.getAllKeys()
  keys.onsuccess=()=>keys.result.slice(0,-15).forEach(id=>store.delete(id))
  await new Promise((resolve,reject)=>{tx.oncomplete=resolve;tx.onabort=()=>reject(tx.error)})
  localStorage.removeItem('brewBackupWarning')
 }catch{try{localStorage.brewBackupWarning='Automatic copies unavailable. Export a backup to Files.'}catch{}}
}
function saveRecords(bags,brews,wishesNext=wishlist){
 const previous=wishlist.length||inventory.length||logs.length?localCopy(inventory,logs):null
 const gone={},ids=new Set(brews.map(x=>x.id))
 for(const row of logs)if(!ids.has(row.id))gone[row.id]=Date.now()
 localStorage.cremaJournalV4=JSON.stringify({bags,brews,wishlist:wishesNext,deleted:gone})
 wishlist=wishesNext;deleted=gone;inventory=bags;logs=brews
 if(previous)snapshotLocal(previous)
}
function changedSettings(){
 if(inventory.length||logs.length)snapshotLocal(localCopy(inventory,logs))
}
function downloadCopy(data,name){
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}))
 a.download='Brew-'+name+'.json';a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
async function backups(){
 const panel=$('#versions')
 try{
  const db=await openCopies(),req=db.transaction('copies').objectStore('copies').getAll()
  const list=await new Promise((resolve,reject)=>{req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)})
  panel.textContent=list.length?'Download a copy to restore missing records.':'No previous copies on this device yet.'
  for(const {at,data} of list.reverse()){
   const b=document.createElement('button')
   b.className='soft';b.textContent=dateAndTime(at)
   b.onclick=()=>downloadCopy(data,at);panel.append(b)
  }
 }catch{panel.textContent='Local copies unavailable. Export a backup instead.'}
}
function devicePanel(){
 return '<h3>On this device</h3><p>Sync is off. Your journal and up to 15 previous copies stay in this browser. Clearing site data can erase them all. Save exports to On My iPhone for a separate offline backup.</p><p id=offlineStatus>'+esc(offlineState)+'</p><p>'+esc(localStorage.brewBackupWarning||'')+'</p><button class=soft onclick="backups()">Previous copies</button><div id=versions></div>'
}
function startLocal(){
 deleted=db?.deleted||{}
 reconcileDraft()
 function status(value){
  offlineState=value
  const label=$('#offlineStatus')
  if(label)label.textContent=value
 }
 if(!navigator.serviceWorker)return status('Offline launch unavailable. Keep this tab open to use Brew without internet.')
 const unavailable=()=>status('Offline launch unavailable. Keep this tab open to work offline.')
 const slow=setTimeout(()=>status('Offline access is not yet confirmed. Keep Brew open until setup finishes.'),30000)
 navigator.serviceWorker.register('./sw.js',{scope:'./'}).then(async registration=>{
  const worker=registration.installing
  worker?.addEventListener('statechange',()=>{
   if(worker.state==='redundant'&&!registration.active){clearTimeout(slow);unavailable()}
  })
  const ready=await navigator.serviceWorker.ready
  clearTimeout(slow)
  if(ready.active&&ready.active.scriptURL===new URL('./sw.js',document.baseURI).href)status('Ready for offline use on this device.')
  else unavailable()
 }).catch(()=>{clearTimeout(slow);unavailable()})
}
