function wheelHTML(final=false,demo=false){
 let ids=final||demo?S.order:available(),step=360/ids.length,rad=Math.PI/ids.length
 let x=178*Math.sin(rad),y=200-178*Math.cos(rad)
 let labels=ids.map((id,i)=>{
 let done=!demo&&!final&&S.done.includes(id)
 let words=CONFIG.question.split(' '),size=Math.ceil(words.length/3)
 let lines=CONFIG.question==='WILL YOU GO OUT WITH ME?'?['WILL YOU','GO OUT','WITH ME?']:[0,1,2].map(n=>words.slice(n*size,(n+1)*size).join(' '))
 return `<g transform="rotate(${i*step} 200 200)">
 <path d="${ids.length===1?'M200 22a178 178 0 1 1 0 356a178 178 0 1 1 0 -356':'M200 200L'+(200-x)+' '+y+'A178 178 0 0 1 '+(200+x)+' '+y+'Z'}" stroke="#fff7cf" stroke-width="3" fill="${final?i%2?'#ffc447':'#ffe18a':done?'#2b6875':colors[i]}"/>
 <path d="M147 54Q200 35 253 54L247 69Q200 51 153 69Z" fill="white" opacity=".18"/>
 <text class="mark" style="font-size:43px" x="200" y="119">${final?'?':icons[id]}</text>
 <text class="star" x="200" y="151">${final?"✦":["Gift","Sweet","Photo","Play","Style","Vote","Lie","Duel"][id]}</text>
 ${final?'<g class="love"><text y="72" x="200">♥</text><text y="93" x="200">'+esc(lines[0])+'</text><text y="109" x="200">'+esc(lines[1])+'</text><text y="125" x="200">'+esc(lines[2])+'</text></g>':''}
 </g>`}).join('')
 mount(()=>wireWheel(final,demo,ids,step))
 return `<div class="wheelbox"><svg id="disk" viewBox="0 0 400 400">
 <defs><linearGradient id="rim" x2="0" y2="1"><stop stop-color="#fff497"/><stop offset=".55" stop-color="#ffba31"/><stop offset="1" stop-color="#ef8629"/></linearGradient></defs>
 <circle cx="200" cy="200" r="196" fill="url(#rim)" stroke="#402442" stroke-width="7"/>
 <circle cx="200" cy="200" r="181" fill="#9c4d33" stroke="#a55432" stroke-width="3"/>${labels}
 ${Array.from({length:32},(_,i)=>'<circle transform="rotate('+i*11.25+' 200 200)" cx="200" cy="13" r="4.5" fill="#fffee1" stroke="#cf7826"/>').join('')}
 </svg><div class="hub">${final&&S.landed?'♥':'SPIN'}</div><svg class="pin" viewBox="0 0 60 75"><path d="M6 34A25 25 0 1 1 54 34L30 70Z" fill="#ffd14a" stroke="#462442" stroke-width="5"/><circle cx="30" cy="26" r="12" fill="#ff6653" stroke="#fff4b4" stroke-width="5"/></svg></div>`
}
function wireWheel(final,demo,ids,step){
 let box=$('.wheelbox'),disk=$('#disk'),angle=0,drag,busy=false,frame
 const index=a=>(Math.round(-a/step)%ids.length+ids.length)%ids.length
 function turn(a){if(index(a)!==index(angle)){fx(230,.045);buzz(6);$('.pin').animate([{rotate:'-14deg'},{rotate:'0deg'}],115)}angle=a;disk.style.transform='rotate('+a+'deg)'}
 function spin(speed){
 if(busy)return
 busy=true;let start=performance.now(),origin=angle,sign=Math.sign(speed)||1,duration=final?8200:demo?2000:4800
 let end=Math.round((angle+sign*(720+Math.min(5,Math.abs(speed))*280+Math.random()*330))/step)*step
 if(!demo&&!final&&S.zone!==6){
 const near=ids.filter(id=>nearby(id,S.zone))
 if(near.length&&Math.random()<.7)end+=sign*((index(end)-ids.indexOf(pick(near)))*sign+ids.length)%ids.length*step
 }
 if(reduced)duration=350
  if(final){document.body.classList.add('sunset');burst(true)}
 function animateSpin(t){
 let x=Math.min(1,(t-start)/duration)
 turn(origin+(end-origin)*(1-Math.pow(1-x,3.4)))
 if(x>.77)box.classList.add('landing')
 if(x<1)frame=requestAnimationFrame(animateSpin)
 else if(final){S.landed=true;save();$('.hub').textContent='♥';$('#cue').insertAdjacentHTML('afterend',cta('Reveal ♥',()=>go('heart')));$('#cue').textContent='Tap the center';busy=false;burst()}
 else if(demo){busy=false;box.classList.remove('landing');burst()}
 else{S.round=null;S.reveal=false;S.current=ids[index(end)];go('card');burst()}
 }
 frame=requestAnimationFrame(animateSpin)
 }
 cleanup.push(()=>cancelAnimationFrame(frame))
 function polar(e){let b=box.getBoundingClientRect();return Math.atan2(e.clientX-b.left-b.width/2,b.top+b.height/2-e.clientY)*180/Math.PI}
 box.onpointerdown=e=>{
 if(busy||drag)return
 if(final&&S.landed){if(e.target.closest('.hub'))go('heart');return}
 drag={id:e.pointerId,a:polar(e),t:e.timeStamp,x:e.clientX,y:e.clientY,v:0,path:0,center:!!e.target.closest('.hub')};box.setPointerCapture(e.pointerId)
 }
 box.onpointermove=e=>{
 if(drag?.id!==e.pointerId)return
 let a=polar(e),delta=(a-drag.a+540)%360-180
 drag.v=.6*delta/Math.max(4,e.timeStamp-drag.t)+.4*drag.v;drag.a=a;drag.t=e.timeStamp;drag.path+=Math.abs(delta);turn(angle+delta)
 }
 box.onpointercancel=()=>drag=null
 box.onpointerup=e=>{
 if(drag?.id!==e.pointerId)return
 let d=drag;drag=null
 if(Math.hypot(e.clientX-d.x,e.clientY-d.y)>24||d.path>32)return spin(d.v||.3)
 if(final&&d.center)return spin(1);if(final)return toast('Swipe across the wheel')
 if(d.center||demo)return spin(1)
 let id=ids[index(angle-polar(e))];toast(S.done.includes(id)?titles[id]+' ✓':hints[id]+'…')
 }
 box.tabIndex=0;box.role='button';box.setAttribute('aria-label','Spin')
 box.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();if(S.landed&&final)go('heart');else spin(1)}}
 if($('#spin'))$('#spin').onclick=()=>spin(1)
}
function wheelPage(){
 if(S.current!=null)return challenge();if(S.done.length===8)return cta('Adventure Wrapped',()=>go('prize'))
 return '<small>'+nameOf(S.done.length%2)+' • 🎟 '+S.rerolls[S.done.length%2]+' • ADVENTURE '+(S.done.length+1)+' OF 8</small><h2>Give it a spin!</h2>'+wheelHTML()+'<p>Swipe the wheel or tap a slice for a hint.</p><button id="spin" class="cta">Spin the wheel</button>'
}
function challenge(){
 let id=S.current,t=S.done.length%2,others=available().filter(x=>x!==id)
 if(!S.reveal)return panel('A mission for two',button('✉️',()=>{S.reveal=true;render();burst()},'big')+'<p>Tap to open</p>')
  return panel('Mystery solved!', '<p>'+esc(CONFIG.venues[id])+' • '+freeOption(id)+'</p><div class="big">'+icons[id]+'</div><h2>'+titles[id]+'</h2><p>'+['Shop for each other within budget.','Pick a secret treat for each other. Check allergies first.','Collect five shots together.','First to two wins takes the crown. ','Style each other without buying anything.','Five questions. How often do you agree?','Take turns fooling each other.','Two fingers. First to two wins.'][id]+'</p>'+cta(S.round?'Resume challenge':'Let’s go ➜',()=>{if(S.round)return go('play');S.beforeAwards=S.awards.length;S.round={step:0,i:0,items:[],ratings:[],scores:[0,0],history:[],poses:shuffle(poses),questions:voteDeck()};go('play')})+(others.length?button('Choose another • free',()=>{dialog.innerHTML=others.map(x=>button(icons[x]+titles[x],()=>{S.round=null;S.current=x;render()})).join('')+button('Back',()=>dialog.close());dialog.showModal()})+(S.rerolls[t]?button('Reroll • '+S.rerolls[t],()=>{S.rerolls[t]--;S.round=null;S.current=pick(others);render();burst()}):''):''))
}
function available(){return S.order.filter(id=>!S.done.includes(id))}
