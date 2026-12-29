function scratch(label,done){
 mount(()=>{
 let el=$('#foil'),c=el.getContext('2d'),cells=new Set()
 c.fillStyle='#6e59bf';c.fillRect(0,0,300,140);c.fillStyle='#ffec94';c.font='24px Poster';c.textAlign='center';c.fillText('✦  SCRATCH HERE  ✦',150,80)
 c.globalCompositeOperation='destination-out'
 el.onpointerdown=e=>el.setPointerCapture(e.pointerId)
 el.onpointermove=e=>{
 if(!el.hasPointerCapture(e.pointerId))return
 let b=el.getBoundingClientRect(),x=(e.clientX-b.left)*300/b.width,y=(e.clientY-b.top)*140/b.height
 c.beginPath();c.arc(x,y,25,0,7);c.fill()
 if(x>=0&&x<300&&y>=0&&y<140)cells.add(Math.floor(x/30)+10*Math.floor(y/28))
 if(cells.size>13){el.onpointermove=null;fx(880);done();save()}
 }
 })
 return '<div class="scratch">'+esc(label)+'<canvas id="foil" width="300" height="140"></canvas></div>'+button('Tap to uncover',done)
}
function mini(options,done){
 let index=Math.floor(Math.random()*options.length)
 mount(()=>$('#mini').onclick=e=>{
 let el=e.currentTarget;el.disabled=true
 if(!reduced)el.animate([{rotate:'0deg'},{rotate:1080-index*90+'deg'}],{duration:2100,easing:'cubic-bezier(.14,.72,.2,1)',fill:'forwards'})
 for(let j=0;j<12;j++)later(()=>fx(240),j*j*14)
 later(()=>{done(options[index]);save()},2200)
 })
 return '<h3>▼</h3><button id="mini">'+options.map((v,i)=>'<span style="rotate:'+i*90+'deg">'+v+'</span>').join('')+'</button><p>Tap to spin</p>'
}
function enter(label,fn){
 return '<input id="entry" maxlength="64" placeholder="'+label+'">'+cta('Seal my pick',()=>{let v=$('#entry').value.trim();if(!v)return toast('Enter your pick');fn(v)})
}
const timer=until=>'<strong class="time" data-until="'+until+'">'+clock(Math.max(0,Math.ceil((until-Date.now())/1000)))+'</strong>'
function shopping(r,id){
 let dessert=id===1,fashion=id===4,i=r.i
 r.theme??=pick(fashion?['First date','Rich auntie or uncle','Tourist visiting Hawaii','Celebrity disguise','Red carpet','Future husband or wife','Completely ridiculous','Something surprisingly attractive','Vacation outfit','Matching outfits']:['Something hilarious','Something that reminds you of them','Their favorite color','Something they secretly need','Their personality in an object','A memory of today'])
 if(!r.step){
 if(dessert)return mini(shuffle(['Chocolate','Fruity','Unfamiliar','Colorful','Local','Random','Your pick']).slice(0,4),v=>{r.theme=v;r.step++;render()})+button('Pick for each other',()=>{r.theme='Your choice';r.step++;render()})
 if(fashion)return button('🚪',()=>{r.step++;render();burst()},'big')+'Open the mystery closet'
 return scratch(r.theme,()=>{r.step++;render();burst()})
 }
 if(r.step===1)return '<h3>'+r.theme+'</h3>'+(dessert?'':r.until?timer(r.until):button('Optional timer',()=>{r.until=Date.now()+CONFIG.timers[fashion?'outfit':'gift']*1000;render()}))+'<p>'+nameOf(i)+', secretly choose for '+nameOf(1-i)+'</p>'+enter(fashion?'Outfit':dessert?'Dessert':'Gift or photo idea',v=>{r.items[i]=v;r.step++;render()})
 if(r.step===2)return '<input id="why" placeholder="Why this pick?"><div class="big">'+(fashion?'👗':dessert?'🍰':'🧺')+'</div><h3>'+esc(r.items[i])+'</h3>'+button('Change',()=>{r.step--;render()})+cta('Confirm & hide',()=>{(r.why??=[])[i]=$('#why').value;r.i=1-i;r.step=i?3:1;render()})
 let item=r.items[1-i]
 if(r.step===5)return '<h3>Pick your favorite</h3>'+r.items.map(v=>button(esc(v),()=>finish(S.pages[id].results.join(' / ')+' • Favorite: '+v))).join('')
 if(r.step===3)return (dessert||fashion?avatar(i):'<div class="row">'+both(j=>'<div>'+avatar(j)+'<br>'+nameOf(j)+(j===i?' ↓':i===1?' ✓':' 🎁')+'</div>')+'</div>')+'<p>'+nameOf(i)+', tap to reveal yours</p>'+button(dessert?'🍽️':fashion?'🚪':'🎁',e=>{
 let el=$('.big');el.disabled=true;el.animate([{scale:1},{scale:1.25,rotate:'12deg'},{scale:0,rotate:'-16deg'}],550);later(()=>{r.step++;render();burst()},540)
 },'big')
 mount(()=>{
 let slider=$('#rate'),stars=$('#stars')
 function dragStars(e){
 let b=stars.getBoundingClientRect()
 slider.value=Math.min(5,Math.max(1,Math.ceil(5*(e.clientX-b.left)/b.width)))
 slider.oninput()
 }
 stars.onpointerdown=e=>{stars.setPointerCapture(e.pointerId);dragStars(e)}
 stars.onpointermove=e=>{if(stars.hasPointerCapture(e.pointerId))dragStars(e)}
 slider.oninput=()=>{$('#stars').textContent='★'.repeat(+slider.value)+'☆'.repeat(5-slider.value);$('#face .person').outerHTML=avatar(i,slider.value>3?'win':'lose');fx(220*slider.value)}
 })
 let photo=S.pages[id].shots?.[i]
 if(photo)mount(showPhotos)
 return '<div id="face" class="'+(fashion?'runway':'')+'">'+(photo?picture(photo):'')+avatar(i,'win')+'</div><h3>'+esc(item)+'</h3>'+
 photoInput('📸 Save '+(fashion?'outfit':dessert?'dessert':'gift'),async src=>{let shots=S.pages[id].shots??={};shots[i]=await addPhoto(id,src,item);if(S.round===r&&r.i===i)render();toast('Saved in scrapbook') })+
 '<p>'+esc(r.why[1-i])+'</p>'+(dessert?'<label>Sweetness<input id="sweet" type="range" min="1" max="10"></label>':'')+'<p>'+nameOf(i)+' · '+(dessert?'Taste':'Your rating')+'</p><label id="stars">★★★☆☆</label><input aria-label="Stars" id="rate" type="range" min="1" max="5" value="3">'+cta('Lock rating',()=>{
 if(dessert)(r.sweet??=[])[i]=$('#sweet').value;r.ratings[i]=+$('#rate').value
 if(!i){r.i=1;r.step=3;render();return}
 let results=r.ratings.map((v,j)=>r.items[1-j]+' '+(dessert?'sweetness '+r.sweet[j]+'/10 • ':'')+v+'/5'+(fashion?' • '+['Walking Meme','Closet Rebel','Beach Boss','Runway Royalty','Fashion Icon'][v-1]:''))
 S.pages[id].results=results
 award(fashion?'Questionable Fashion Designer':dessert?'Certified Foodie':'Shopping Addict')
 S.pages[id].note=r.why.join(' • ');r.step=5;render()
 })
}
function hunt(r){
 let pose=r.poses[r.i]
 if(r.step===0){
 mount(()=>swipe($('#pose'),()=>{r.step++;render()}))
 return '<p>Shot '+(r.i+1)+' of 5</p><div id="pose" class="flip">✦<br>Swipe for a pose</div>'+button('Flip card',()=>{r.step++;render()})
 }
 if(r.step===1){
 async function draft(src){let token=serial;let key=await storePhoto(src);if(token!==serial)return;r.draft=key;r.step++;render()}
 return '<h2>'+pose+'</h2>'+camera(draft)+button('No camera? Use our avatars',async()=>draft(await avatarPhoto()))
 }
 mount(()=>{
 let canvas=$('#shot'),c=canvas.getContext('2d'),img=new Image()
 function draw(){
 c.fillStyle=$('#frame').value;c.fillRect(0,0,640,610)
 c.filter=$('#filter').value;cover(c,img,22,22,596,500);c.filter='none'
 c.font='84px sans-serif';c.fillText($('#stamp').value,35,480)
 c.font='46px Pen';c.fillStyle='#342e54';c.textAlign='center';c.fillText($('#caption').value,320,583,575);c.textAlign='left'
 }
 img.onload=()=>{if(!canvas.isConnected)return;draw();$('#shot').dataset.ready=1};media('get',r.draft).then(src=>{if(canvas.isConnected)img.src=src})
 for(let q of ['#caption','#frame','#stamp','#filter'])$(q).oninput=draw
 })
 return '<canvas id="shot" width="640" height="610"></canvas><div class="row"><select id="filter"><option value="none">Natural</option><option value="sepia(80%)">Vintage</option><option value="grayscale(100%)">B&W</option><option value="saturate(180%)">Pop</option></select><select id="frame"><option value="#fff">White</option><option value="#ffcb71">Gold</option><option value="#ffa5b6">Pink</option></select><select id="stamp"><option value="">Sticker</option><option>🌺</option><option>🌈</option><option>🐢</option></select></div><input id="caption" maxlength="45" value="'+pose+'">'+button('Retake',()=>{r.step=1;media('delete',r.draft);delete r.draft;render()})+cta('Save shot',async()=>{
 if(!$('#shot').dataset.ready||r.busy)return
 r.busy=true
 try{await addPhoto(2,$('#shot').toDataURL('image/jpeg',.88),$('#caption').value);media('delete',r.draft);delete r.draft;r.step=0
 if(r.i===4){await photoStrip();award('Photogenic Disaster');finish('Five poses • one photo strip')}else {r.i++;render()}
 }finally{delete r.busy;save()}
 })
}
function score(r){return '<h2>'+r.scores.join(' &nbsp; : &nbsp; ')+'</h2>'}
function arcade(r){
 let w=+(r.scores[1]>r.scores[0])
 if(r.scores[w]===2)return duo(w)+score(r)+'<h3>🏆 '+nameOf(w)+' • Arcade champion</h3><p>'+nameOf(1-w)+', spin your consequence</p>'+mini(shuffle(['Dance','3 compliments','Goofy selfie','Pick song','Funny nickname','Commentate','Snack','Next pose']).slice(0,4),v=>{S.champ=w;award('Arcade Champion');S.pages[3].pieces.push({sticker:'🏆',size:34,x:50,y:40,angle:0});award('Competitive Menace');finish(S.names[w]+' won '+r.scores.join('–')+' • '+S.names[1-w]+': '+v,w)})
 return '<div class="versus">'+duo()+'<b>VS</b></div>'+score(r)+'<p>Play round '+(r.history.length+1)+' at the arcade, or race to 12 taps here.</p>'+both(i=>button(nameOf(i)+' won',()=>win(i)))+button('Tap race',()=>{
 let counts=[0,0];dialog.innerHTML='<h2>First to 12</h2><div class="row">'+both(i=>button(nameOf(i)+' • 0',()=>{dialog.querySelectorAll('button')[i].textContent=S.names[i]+' • '+(++counts[i]);if(counts[i]===12)win(i)},'zone'))+'</div>';dialog.showModal()
 })+(r.history.length?button('Undo round',()=>{r.scores[r.history.pop()]--;render()}):'')
 function win(i){r.history.push(i);r.scores[i]++;render();burst()}
}
function suspense(fn){
 let el=$('section');el.inert=true;el.innerHTML='<div class="big">3</div>'
 later(()=>{el.textContent='2';fx()},650);later(()=>{el.textContent='1';fx()},1300);later(()=>{fn();save()},1950)
}
function likelyGame(r){
 let q=r.questions[r.history.length],match=r.items[0]===r.items[1]
 if(r.step===2)return (r.history.length>=5&&r.history.length<r.questions.length?button('Extra question',()=>{r.step=0;r.items=[];render()}):'')+duo(match?2:3)+'<h3>'+(match?'Same brain!':'Parallel universes!')+'</h3>'+r.items.map(nameOf).join(' / ')+'<p>'+Math.round(r.history.filter(Boolean).length/r.history.length*100)+'% agreement</p>'+cta(r.history.length>=5?'See results':'Next question',()=>{
 if(r.history.length>=5){S.total=r.history.length;S.matches=r.history.filter(Boolean).length;if(S.matches>=3)award('Mind Reader');if(r.items[1]===r.items[0])storyAward(16);finish(S.matches+'/'+S.total+' matching answers • '+Math.round(S.matches/S.total*100)+'% agreement')}
 else{r.step=0;r.items=[];render()}
 })
 if(r.step===1)return '<h3>Vote sealed</h3>'+cta('Pass to '+nameOf(1),()=>{r.step=0;render()})
 return '<small>'+ (r.history.length+1)+' / '+Math.max(5,r.history.length+1)+'</small><h3>'+esc(q.endsWith('?')?q:'Who would '+q+'?')+'</h3><p>'+nameOf(r.items.length)+', vote secretly</p><div class="row">'+both(i=>button(avatar(i)+nameOf(i),()=>{
 r.items.push(i)
 if(r.items.length===1){r.step=1;render()}
 else{r.step=2;r.history.push(r.items[0]===i);suspense(()=>{render();if(r.history.at(-1))burst();else fx(130,.5)})}
 },'vote'))+'</div>'
}
function truths(r){
 let i=r.i
 if(!r.step)return button('Inspiration',()=>toast(pick(['A childhood mishap','A food you avoid','An unusual talent','A trip you remember'])))+'<p>'+nameOf(i)+', write in private</p>'+['Truth','Truth','Lie'].map((v,j)=>'<input id="s'+j+'" maxlength="120" placeholder="'+v+'">').join('')+cta('Shuffle & hide',()=>{
 let items=[0,1,2].map(j=>$('#s'+j).value.trim());if(items.some(v=>!v)||new Set(items).size!==3)return toast('Enter three different statements')
 r.items=shuffle(items.map((v,j)=>({v,lie:j===2})));r.open=[];r.step=3;render()
 })
 if(r.step===3)return cta('Pass to '+nameOf(1-i),()=>{r.step=1;render()})
 return score(r)+'<p>'+nameOf(1-i)+', '+(r.step===2?r.correct?'You caught it!':'Fooled you!':r.open.length===3?'tap the lie':'flip each card')+'</p>'+r.items.map(({v,lie},j)=>button((r.open.includes(j)?esc(v):'✦ '+(j+1))+(r.step===2?lie?' • LIE':' • TRUE':''),()=>{
 if(r.step===2)return
 if(!r.open.includes(j)){r.open.push(j);render()}
 else if(r.open.length===3){r.correct=lie;r.choice=j;r.step++;r.scores[lie?1-i:i]++;suspense(()=>{render();if(lie)burst();else fx(160,.45)})}
 },'statement '+(r.step===2?lie?'right':j===r.choice?'wrong':'':'')
 )).join('')+(r.step===2?cta(i?'Tally points':'Swap roles',()=>{
 if(!i){r.i++;r.step=0;render()}else{award('Professional Yapper');finish('Truth duel • '+r.scores.join('–'),r.scores[0]===r.scores[1]?2:+(r.scores[1]>r.scores[0]))}
 }):'')
}
function duel(r){
 if(r.step){
 let w=r.winner,won=r.scores[w]===2
 return (won?button('Rematch',()=>{r.step=0;r.scores=[0,0];render()}):'')+'<div class="slow">'+duo(w)+score(r)+'<h3>'+nameOf(w)+' wins!</h3>'+r.result+'</div>'+cta(won?'Claim victory':'Next round',()=>{
 if(won){if(S.fast&&S.fast<350)award('Speed Demon');finish(S.names[w]+' won • '+r.scores.join('–')+(S.fast?' • '+S.fast+' ms fastest':''),w)}
 else{r.step=0;render()}
 })
 }
 mount(()=>{
 let held=[],green=0,armed=false,over=false,times=[],timeout
 function down(i,id){
 if(r.tap&&!over){if(!green)return resolve(1-i,nameOf(i)+' • false start');times[i]=Math.max(1,Math.round(performance.now()-green));return report()}
 if(over||held[i]!=null||armed)return
 held[i]=id;$('#z'+i).classList.add('active');fx()
 if(held[0]!=null&&held[1]!=null){armed=true;$('#signal').textContent='Wait…';later(()=>{if(over)return;green=performance.now();document.body.classList.add('green');$('#signal').textContent='RELEASE!';fx(990,.3)},1300+Math.random()*3300)}
 }
 function up(i,id){
 if(over||held[i]!==id)return
 held[i]=null;$('#z'+i).classList.remove('active')
 if(!armed)return
 if(!green)return resolve(1-i,nameOf(i)+' • false start')
 times[i]=Math.max(1,Math.round(performance.now()-green))
 if(times[1-i]){clearTimeout(timeout);report()}else timeout=later(report,1200)
 }
 function report(){
 let best=Math.min(...times.filter(Boolean));S.fast=Math.min(S.fast||Infinity,best)
 resolve(times.indexOf(best),both(j=>'<p>'+nameOf(j)+' · '+(times[j]?times[j]+' ms':'held')+'</p>'))
 }
 function resolve(w,result){over=true;r.winner=w;r.result=result;r.scores[w]++;r.step++;render();burst()}
 if(r.tap)later(()=>{green=performance.now();document.body.classList.add('green');$('#signal').textContent='TAP!';fx(990)},1300+Math.random()*3200)
 function keyEvent(e){let i=['KeyA','KeyL'].indexOf(e.code);if(i>=0&&!e.repeat)(e.type==='keydown'?down:up)(i,e.code)}
 for(let type of ['keydown','keyup']){window.addEventListener(type,keyEvent);cleanup.push(()=>window.removeEventListener(type,keyEvent))}
 for(let i of [0,1]){let el=$('#z'+i);el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);down(i,e.pointerId)};el.onpointerup=e=>up(i,e.pointerId);el.onpointercancel=()=>render();el.oncontextmenu=()=>false}
 })
 return (!r.scores.some(Boolean)&&!r.tap?'<div class="versus">'+duo()+'<b>VS</b></div>':'')+score(r)+button(r.tap?'Switch to hold':'Tap mode',()=>{r.tap=!r.tap;render()})+'<p>'+(r.tap?'Tap on green.':'Hold both zones. Release on green. Keyboard A + L.')+'</p><h3 id="signal">Get ready</h3><div class="pads">'+both(i=>'<button class="zone" id="z'+i+'">'+nameOf(i)+'<br>'+(r.tap?'TAP':'HOLD')+'</button>')+'</div>'
}
function playGame(){
 let id=S.current,r=S.round;delete r.busy
 return panel(titles[id],[shopping,shopping,hunt,arcade,shopping,likelyGame,truths,duel][id](r,id))+button('Pause',()=>go('card'))
}
