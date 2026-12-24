let ocrModule
async function scanLabel(file,bilingual,progress,signal){
 if(!ocrModule)ocrModule=new Promise((resolve,reject)=>{
 const script=document.createElement('script')
 script.src='./tesseract.min.js'
 script.onload=resolve
 script.onerror=()=>{ocrModule=null;reject(Error('load'))}
 document.head.append(script)
 })
 const image=new Image(),canvas=document.createElement('canvas')
 const src=URL.createObjectURL(file)
 let engine
 try{
 image.src=src
 await image.decode()
 const ratio=Math.min(2,2200/Math.max(image.width,image.height))
 canvas.width=Math.round(image.width*ratio);canvas.height=Math.round(image.height*ratio)
 const ctx=canvas.getContext('2d')
 ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height)
 ctx.filter='grayscale(100%) contrast(125%)'
 ctx.drawImage(image,0,0,canvas.width,canvas.height)
 await ocrModule
 signal.throwIfAborted()
 progress('Loading the on-device reader…')
 engine=await Tesseract.createWorker(bilingual?'eng+ara':'eng',1,{
 workerPath:new URL('.',document.baseURI).href.slice(0,-1)+'/worker.min.js',workerBlobURL:false,
 corePath:new URL('.',document.baseURI).href.slice(0,-1)+'/tesseract-core-lstm.wasm.js',langPath:new URL('.',document.baseURI).href.slice(0,-1),
 logger:e=>{if(e.status==='recognizing text')progress('Reading label · '+Math.round(e.progress*100)+'%')}
 })
 signal.throwIfAborted()
 signal.addEventListener('abort',()=>engine.terminate(),{once:true})
 await engine.setParameters({tessedit_pageseg_mode:'11'})
 const {data}=await engine.recognize(canvas)
 if(!data.text.trim())throw Error('empty')
 return data.text.trim().replace(/(\d)\s*[¢©]g\b/gi,'$1 g')
 }finally{
 URL.revokeObjectURL(src);canvas.width=canvas.height=0
 if(engine)await engine.terminate()
 }
}
