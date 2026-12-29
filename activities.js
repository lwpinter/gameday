const titles=['$'+CONFIG.budget+' Gift Challenge','Dessert Roulette','Photo Scavenger Hunt','Arcade Showdown','Pick My Outfit',"Who’s More Likely To",'Two Truths and a Lie','Reaction Speed Duel']
const icons=['🛍️','🍧','📸','🪙','🌺','🐢','🌅','💛']
const hints=['A tiny budget, a big surprise','Save a little room','Find your best angle','Bring your A-game','A change of style','Two minds, one guess','Keep a straight face','Blink and you’ll miss it']
const poses=['Awkward prom','Album cover','Two celebrities','Dramatic breakup','Peak tourist','Matching colors','No smiling','Movie poster','Recreate a childhood pose','Caught laughing','Frame the ocean','Mirror each other']
const colors=['#ff695d','#25c8af','#ffc841','#9886ef','#ff89ac','#38bade','#ff944d','#79d368']
const $=s=>document.querySelector(s), main=$('main'),dialog=$('dialog')
const esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const pick=a=>a[Math.floor(Math.random()*a.length)]
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const both=f=>[0,1].map(f).join('')
const clock=t=>[Math.floor(t/60),t%60].map(n=>String(n).padStart(2,'0')).join(':')
let actions=[],mounts=[],cleanup=[],serial=0
function button(label,fn,cls=''){return '<button class="'+cls+'" data-do="'+(actions.push(fn)-1)+'">'+label+'</button>'}
const cta=(label,fn)=>button(label,fn,'cta')
function mount(f){mounts.push(f)}
function later(f,ms){let id=setTimeout(f,ms);cleanup.push(()=>clearTimeout(id));return id}
function swipe(el,fn){
 let start
 cleanup.push(()=>{el.onpointerdown=el.onpointerup=el.onpointercancel=null})
 el.onpointerdown=e=>{if(!e.target.closest('button,input,textarea,canvas,.piece'))start=e.clientX}
 el.onpointerup=e=>{let d=e.clientX-start;start=undefined;if(Math.abs(d)>42){el.swipedAt=performance.now();fn(d<0?1:-1)}}
 el.onpointercancel=()=>start=undefined
}
