const dbReady=new Promise((resolve,reject)=>{
 let req=indexedDB.open(CONFIG.developer&&location.hash==='#dev'?'oms-3-test-album':'oms-3-ren-maka',1)
 req.onupgradeneeded=()=>req.result.createObjectStore('images')
 req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)
})
dbReady.catch(()=>toast('Photo storage unavailable'))
async function media(op,...args){
 let db=await dbReady
 return new Promise((resolve,reject)=>{
 let tx=db.transaction('images',op==='get'?'readonly':'readwrite'),request=tx.objectStore('images')[op](...args)
 tx.oncomplete=()=>resolve(request.result);tx.onabort=()=>reject(tx.error)
 })
}
function clearMedia(){media('clear').catch(()=>{})}
window.addEventListener('unhandledrejection',()=>toast('Couldn’t save or open this file. Check storage and try again.'))
function save(){try{localStorage.setItem(key,JSON.stringify(S))}catch{toast('Storage full or disabled • export your memories now')}}


