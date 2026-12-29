function makeCanvas(w,h){let el=document.createElement('canvas');el.width=w;el.height=h;return el}
function cover(c,img,x,y,w,h){
 let iw=img.videoWidth||img.width,ih=img.videoHeight||img.height,k=Math.min(iw/w,ih/h)
 c.drawImage(img,(iw-w*k)/2,(ih-h*k)/2,w*k,h*k,x,y,w,h)
}
async function decode(src){let img=new Image();img.src=src;await img.decode();return img}
function photoInput(label,done){
 let id='file'+actions.length+'x'+mounts.length
 mount(()=>$('#'+id).onchange=async e=>{
 let file=e.target.files[0];if(!file)return
 let url=URL.createObjectURL(file),token=serial
 try{
 let img=await decode(url),k=Math.min(1,1000/Math.max(img.width,img.height)),el=makeCanvas(img.width*k,img.height*k)
 el.getContext('2d').drawImage(img,0,0,el.width,el.height)
 if(token===serial)await done(el.toDataURL('image/jpeg',.84))
 }finally{URL.revokeObjectURL(url)}
 })
 return '<label class="upload">'+label+'<input type="file" accept="image/*" id="'+id+'" hidden></label>'
}
function camera(done){
 let token=serial
 return '<video muted autoplay playsinline hidden></video>'+cta('Camera • 3s',async()=>{
 let video=$('video')
 try{
 if(video.dataset.asking)return;video.dataset.asking=1
 if(!stream){let localStream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user'}})
 if(serial!==token){localStream.getTracks().forEach(t=>t.stop());return}stream=localStream
 let tracks=stream.getTracks(),stop=()=>{tracks.forEach(t=>t.stop());stream=null}
 if(serial!==token)return stop()
 cleanup.push(stop);video.hidden=false;video.srcObject=stream;await video.play()}
 if(serial!==token||!video.videoWidth||video.dataset.busy)return
 video.dataset.busy=1
 for(let n=3;n;n--){toast(String(n));fx(600);await new Promise(f=>setTimeout(f,1000));if(serial!==token)return}
 let el=makeCanvas(840,700);cover(el.getContext('2d'),video,0,0,840,700);fx(160,.3);toast('Captured!');await done(el.toDataURL('image/jpeg',.9))
 }catch{toast('Camera unavailable • choose a photo instead')}finally{delete video.dataset.asking;delete video.dataset.busy}
 })+photoInput('Choose a photo',done)
}
async function avatarPhoto(){
 let el=makeCanvas(720,600),c=el.getContext('2d');c.fillStyle=pick(colors);c.fillRect(0,0,720,600)
 for(let i of [0,1]){let img=await decode('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(avatar(i).replace('<svg','<svg xmlns="http://www.w3.org/2000/svg" width="300" height="348"')));c.drawImage(img,60+i*300,135)}
 return el.toDataURL('image/jpeg')
}
async function storePhoto(src){let id=Date.now()+'-'+Math.random();await media('put',src,id);return id}
async function addPhoto(index,src,caption){
 let p=S.pages[index],id=await storePhoto(src)
 p.photos.push(id);if(S.pages.flatMap(v=>v.photos).length===3)award('Memory Maker');p.pieces.push({id,caption,x:29+(p.photos.length-1)%3*21,y:28+(p.photos.length-1)%3*19,size:42,angle:pick([-6,5])});save();return id
}
async function photoStrip(){
 let el=makeCanvas(402,1977),c=el.getContext('2d');c.fillStyle='#fff7de';c.fillRect(0,0,402,1977)
 let ids=S.pages[2].photos.slice(-5)
 for(let i=0;i<5;i++)c.drawImage(await decode(await media('get',ids[i])),11,11+i*391,380,380)
 S.strip=await storePhoto(el.toDataURL('image/jpeg',.9))
}
function download(href,name){let a=document.createElement('a');a.download=name;a.href=href;a.click()}
function showPhotos(){
 document.querySelectorAll('img[data-photo]').forEach(async img=>{img.src=await media('get',img.dataset.photo)})
}
function picture(id){return '<img draggable="false" data-photo="'+esc(id)+'" alt="Saved memory">'}
let selected=-1,pen=false
function scrapPage(p){
 return '<div class="paper">'+p.pieces.map((o,j)=>'<div data-index="'+j+'" class="piece '+(o.id?'polaroid ':'')+(j===selected?'selected':'')+'" style="left:'+o.x+'%;top:'+o.y+'%;width:'+o.size+'%;transform:translate(-50%,-50%) rotate('+o.angle+'deg)">'+(o.id?picture(o.id)+esc(o.caption):'<span style="font-size:'+o.size*.72+'cqw">'+o.sticker+'</span>')+'</div>').join('')+'<canvas width="720" height="900" id="ink"></canvas><p>'+esc(p.note)+'</p></div>'
}
function stroke(c,line){
 c.lineWidth=5;c.lineCap='round';c.lineJoin='round';c.strokeStyle='#573576';c.beginPath()
 for(let i=0;i<line.length;i+=2)c.lineTo(line[i],line[i+1])
 c.stroke()
}
function scrapbook(){
 let p=S.pages[book],o=p.pieces[selected],pages=S.done.length?S.done:[book]
 function change(d){book=pages[(pages.indexOf(book)+d+pages.length)%pages.length];S.book=book;selected=-1;pen=false;render()}
 function add(sticker){p.pieces.push({sticker,size:21,x:50,y:46,angle:0});selected=p.pieces.length-1;pen=false;render()}
 mount(()=>{
 showPhotos();let paper=$('.paper'),ink=$('#ink'),c=ink.getContext('2d')
 p.ink.forEach(line=>stroke(c,line))
 $('#note').oninput=e=>{p.note=e.target.value;$('.paper p').textContent=p.note;save()}
 if(pen){
 ink.style.pointerEvents='auto'
 let line
 ink.onpointerdown=e=>{ink.setPointerCapture(e.pointerId);line=[];p.ink.push(line)}
 ink.onpointermove=e=>{if(!ink.hasPointerCapture(e.pointerId))return;let b=ink.getBoundingClientRect();line.push(Math.round((e.clientX-b.left)*720/b.width),Math.round((e.clientY-b.top)*900/b.height));stroke(c,line)}
 ink.onlostpointercapture=save
 }else swipe(paper,change)
 paper.querySelectorAll('.piece').forEach(el=>{
 let j=+el.dataset.index,obj=p.pieces[j],start
 el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);start=[e.clientX,e.clientY,obj.x,obj.y]}
 el.onpointermove=e=>{
 if(!el.hasPointerCapture(e.pointerId))return
 obj.x=Math.min(94,Math.max(6,start[2]+(e.clientX-start[0])*100/paper.clientWidth));obj.y=Math.min(94,Math.max(6,start[3]+(e.clientY-start[1])*100/paper.clientHeight));el.style.left=obj.x+'%';el.style.top=obj.y+'%'
 }
 el.onlostpointercapture=()=>{selected=j;let scroll=scrollY;render();scrollTo(0,scroll)}
 })
 if(o){
 for(let k of ['size','angle'])$('#'+k).oninput=e=>{
 o[k]=+e.target.value;let el=$('[data-index="'+selected+'"]');el.style.width=o.size+'%';el.style.transform='translate(-50%,-50%) rotate('+o.angle+'deg)';if(!o.id)el.firstChild.style.fontSize=o.size*.72+'cqw';save()
 }
 if(o.id)$('#label').oninput=e=>{o.caption=e.target.value;let el=$('[data-index="'+selected+'"]');el.innerHTML=picture(o.id)+esc(o.caption);showPhotos();save()}
 }
 })
 return panel('Scrapbook',button('‹',()=>change(-1))+' '+titles[book]+' '+button('›',()=>change(1))+'<p>'+esc([p.loc,p.summary,p.winner<2?S.names[p.winner]+' wins':'',...(p.earned||[])].filter(Boolean).join(' • ')||'Your first page')+'</p>'+scrapPage(p)+
 (o?'<div class="row"><label>Size<input type="range" id="size" min="12" max="90" value="'+o.size+'"></label><label>Rotate<input type="range" id="angle" min="-180" max="180" value="'+o.angle+'"></label></div>'+(o.id?'<input id="label" maxlength="45" placeholder="Caption" value="'+esc(o.caption)+'">'+button(S.favorite===o.id?'★ Favorite photo':'☆ Favorite photo',()=>{S.favorite=o.id;render()}):'')+button('Remove piece',()=>{p.pieces.splice(selected,1);selected=-1;render()}):'<p>Swipe paper to turn • drag a piece to edit</p>')+
 button(pen?'Done drawing':'✎ Draw',()=>{pen=!pen;render()})+button('Undo ink',()=>{p.ink.pop();render()})+button(p.star?'★ Loved':'☆ Favorite',()=>{p.star=!p.star;render()})+
 '<textarea id="note" maxlength="125" placeholder="Write a note…">'+esc(p.note)+'</textarea>'+S.done.map(id=>button(icons[id],()=>add(icons[id]))).join('')+(S.souvenirs||[]).map(i=>button(story.eggs[i][0],()=>add(story.eggs[i][0]))).join('')+S.flowers.map(()=>button('🌺',()=>add('🌺'))).join('')+
 p.photos.filter(id=>!p.pieces.some(o=>o.id===id)).map(id=>button(picture(id),()=>{p.pieces.push({id,caption:'',size:45,x:50,y:50,angle:0});render()},'thumb')).join('')+photoInput('＋ Photo',async src=>{await addPhoto(book,src,'');render()})+(book===2&&S.strip?button('Download strip',async()=>download(await media('get',S.strip),'strip.jpg')):'')+button('Download book',()=>exportAlbum(false))+button('Download collage',()=>exportAlbum(true))+button('Delete memory',async()=>{
 if(!confirm('Delete this page’s photos, notes and results? Your sticker and progress stay.'))return
 let photos=p.photos.slice();if(book===2&&S.strip){photos.push(S.strip);delete S.strip}
 if(photos.includes(S.favorite))delete S.favorite
 S.pages[book]={photos:[],pieces:[],note:'',ink:[],deleted:true}
 selected=-1;render();await Promise.all(photos.map(id=>media('delete',id)))
 })+cta('Back',()=>{selected=-1;pen=false;go(S.back)}))
}
async function exportAlbum(collage){
 let list=S.done.length?S.done:[book],el=makeCanvas(1440,1000*Math.ceil(list.length/2)+150),c=el.getContext('2d')
 c.fillStyle='#173955';c.fillRect(0,0,el.width,el.height);c.textAlign='center';c.fillStyle='#ffda75';c.font='60px Poster';c.fillText(S.names.join(' & ')+' • One More Spin',720,96,1360)
 for(let [j,id] of list.entries()){
 let p=S.pages[id];c.save();c.translate(j%2*720,150+Math.floor(j/2)*1000);c.fillStyle='#fff5de';c.fillRect(10,0,700,980);c.fillStyle='#342e54';c.font='32px Poster';c.fillText(icons[id]+' '+titles[id]+(p.star?' ★':''),360,44,660);c.font='23px Round';c.fillText(p.summary||'',360,77,655)
 c.translate(0,85);c.beginPath();c.rect(10,0,700,890);c.clip()
 if(collage&&p.photos.length){let img=await decode(await media('get',p.photos.includes(S.favorite)?S.favorite:p.photos[0]));cover(c,img,35,24,650,770)}
 else if(collage){c.font='220px sans-serif';c.fillText(icons[id],360,460)}
 else{
 for(let o of p.pieces){
 c.save();c.translate(o.x*7.2,o.y*9);c.rotate(o.angle*Math.PI/180);let w=o.size*7.2
 if(o.id){c.fillStyle='white';c.fillRect(-w/2,-w/2,w,w);cover(c,await decode(await media('get',o.id)),-w*.46,-w*.46,w*.92,w*.76);c.fillStyle='#342e54';c.font='26px Pen';c.fillText(o.caption,0,w*.43,w*.92)}
 else{c.font=w*.72+'px sans-serif';c.fillText(o.sticker,0,w*.28)}
 c.restore()
 }
 p.ink.forEach(l=>stroke(c,l))
 }
 c.font='36px Pen';c.fillStyle='#342e54';(p.note.match(/[\s\S]{1,42}/g)||[]).forEach((line,k)=>c.fillText(line,360,796+38*k,660));c.restore()
 }
 download(el.toDataURL('image/jpeg',.92),collage?'collage.jpg':'scrapbook.jpg')
}
