function toast(t){let el=$('aside');el.textContent=t;el.className='show';clearTimeout(toastId);toastId=setTimeout(()=>el.className='',2700)}
function buzz(ms=15){if(S.vibrate)navigator.vibrate?.(ms)}
function fx(freq=520,length=.07){
 if(!S.sound)return
 try{audio??=new AudioContext();audio.resume();let o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime
 o.type=freq<300?'triangle':'sine';o.frequency.value=freq;o.frequency.exponentialRampToValueAtTime(freq*.48,t+length)
 g.gain.value=.11;g.gain.exponentialRampToValueAtTime(.0001,t+length);o.connect(g).connect(audio.destination);o.start();o.stop(t+length)}catch{}
}
function burst(fire=false){
 fx(1050,.35);buzz(45);if(reduced)return
 for(let i=0;i<64;i++){
 let p=document.createElement('i'),a=Math.random()*6.28,r=60+Math.random()*310
 p.className='particle';p.style.cssText='left:'+(fire?25+50*(i%2):50)+'%;top:'+(fire?30:48)+'%;color:'+pick(colors)
 p.textContent=fire?pick(['✦','🌸','✷','✦']):pick(['★','▪','•','✦']);document.body.append(p)
 p.animate([{transform:'scale(0)'},{transform:'translate('+Math.cos(a)*r+'px,'+(Math.sin(a)*r-75)+'px) rotate(210deg)',offset:.45},{transform:'translate('+Math.cos(a)*r*1.5+'px,65vh) rotate(520deg)',opacity:0}],900+Math.random()*1300).onfinish=()=>p.remove()
 }}

const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
let taps=0
function scenery(){
 const objects=[['','Sun',82,39,()=>{if(++taps%5===0){award('Professional Button Presser');toast(CONFIG.messages.sun)}}],['','Palm',6,19,()=>{burst();toast('🥥 Coconut delivery!')}],['🐢','Turtle',5,73,()=>award('Turtle Whisperer')],['🍾','Bottle',93,78,()=>toast(pick(CONFIG.jokes))],['🫧','Bubbles',93,55,()=>toast(CONFIG.messages.cloud)]]
 $('#scene').innerHTML=objects.map(([icon,label,x,y])=>'<button aria-label="'+label+'" style="left:'+x+'%;top:'+y+'%">'+icon+'</button>').join('')+'<span class="bird">⌁ ︶ ⌁</span><span class="petal">🌼</span>'
 $('#scene').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{objects[i][4]();fx()})
}
