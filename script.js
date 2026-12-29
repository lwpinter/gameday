const dev=CONFIG.developer && location.hash==='#dev'
const key=dev?'ren-maka-3-test':'ren-maka-3-adventure'
function chooseMusic(e){
 let file=e.target.files[0];if(!file)return
 if(music){music.pause();URL.revokeObjectURL(music.src)}
 music=new Audio(URL.createObjectURL(file));music.loop=true
 e.target.parentElement.firstChild.textContent='♫ '+file.name
}
function playMusic(){if(music){music.currentTime=0;music.play().catch(()=>toast('Audio unavailable'))}}
function fresh(){return {page:'home',names:CONFIG.names.slice(),nick:CONFIG.nicknames.slice(),color:CONFIG.colors.slice(),hair:[0,1],zone:6,art:[],rerolls:[2,2],missions:shuffle(missions).slice(0,2),look:[[0,1,0,0,0],[1,0,1,1,2]],sound:true,vibrate:true,points:[0,0],done:[],awards:[],flowers:[],chests:[],pages:titles.map(()=>({pieces:[],ink:[],note:'',photos:[]})),order:shuffle(titles.map((_,i)=>i)),bonuses:[]}}
let S=fresh(),player=0,book=0,toastId,audio,stream
try{S=JSON.parse(localStorage.getItem(key))||S}catch{}
function go(page){
 if(['wrapped','final','heart','ask','movie','end','date'].includes(page)&&S.done.length!==8)page='prize'
 S.page=page;render()
}
function updateTime(){
 document.querySelectorAll('[data-until]').forEach(el=>{let left=Math.max(0,Math.ceil((el.dataset.until-Date.now())/1000));el.textContent=clock(left);if(!left&&!el.dataset.ding){el.dataset.ding=1;fx(940,.5);buzz(100)}})
}
document.addEventListener('click',e=>{
 let el=e.target.closest('[data-do]');if(!el)return
 let act=actions[el.dataset.do]
 fx();try{act?.();save()}catch(err){console.error(err);toast('Please try again or reopen the game')}
})
function settings(){
 dialog.innerHTML='<h2>Island settings</h2>'+button('Sound · '+(S.sound?'On':'Off'),()=>{S.sound=!S.sound;settings();fx()})+button('Vibration · '+(S.vibrate?'On':'Off'),()=>{S.vibrate=!S.vibrate;settings();buzz()})+'<p>Shared phone · saved on this browser</p>'+(dev?button('Test studio',()=>go('studio')):'')+(S.start&&['wheel','map','games','rewards','card'].includes(S.page)?button('Edit crew',()=>{S.editBack=S.page;go('create')}):'')+button('Start over',()=>{if(confirm('Erase this adventure and its local memories?')){clearMedia();music?.pause();music=null;player=0;book=0;G=null;S=fresh();go('home')}})+cta('Back',()=>dialog.close())
 if(!S.end){
 dialog.insertAdjacentHTML('beforeend','<label class="upload">♫ Optional audio<input type="file" accept="audio/*" hidden></label>')
 dialog.querySelector('input').onchange=chooseMusic
 }
 if(!dialog.open)dialog.showModal()
}
function panel(t,html){return '<section><h2>'+t+'</h2>'+html+'</section>'}
function openBook(i){selected=-1;pen=false;S.back=S.page;book=i??S.done.at(-1)??S.current??0;S.book=book;go('book')}
function render(){
 serial++;cleanup.splice(0).forEach(f=>f());actions=[];mounts=[];dialog.close()
 let p=S.page,immersive=['home','wrapped','final','heart','ask','movie'].includes(p)
 document.body.className=p+' '+(S.done.length>=6?'night':S.done.length>=4?'dusk':S.done.length>=2?'noon':'')
 document.body.style.setProperty('--light',1-S.done.length*.027)
  $('header').innerHTML=(p==='home'?'<b class="brand">✦ &nbsp; ISLAND EDITION</b>':!immersive&&S.start?both(i=>'<div data-player="'+i+'">'+avatar(i)+nameOf(i)+' · '+S.points[i]+'</div>'+(i?'':'<strong id="clock">'+('★ '+S.done.length+'/8')+'</strong>')):'<b>ONE MORE SPIN</b>')+button((dev?'T':p==='home'?S.sound?'🔊':'🔇':'⚙'),settings,'gear')
 $('header').querySelectorAll('[data-player]').forEach(el=>el.onclick=()=>toast(pick([...CONFIG.jokes,...CONFIG.memories,CONFIG.foods[el.dataset.player]+' and '+CONFIG.flowers[el.dataset.player]+' • solid choices!'])))
 $('nav').innerHTML=['wheel','map','card','games','rewards','prize'].includes(p)?[['map','⚑','Map'],['wheel','◉','Spin'],['games','🎮','Games'],['book','▤','Book'],['rewards','★','Rewards']].map(([v,ic,label])=>button('<b>'+ic+'</b>'+label,()=>v==='book'?openBook():go(v==='wheel'?(S.current!=null?'card':S.done.length===8?'prize':'wheel'):v),p===v||p==='card'&&v==='wheel'?'active':'')).join(''):''
  main.innerHTML=({home,studio,games:gamesPage,playing:game,rules,prize,rewards,date:datePage,create,wheel:wheelPage,map:island,card:challenge,play:playGame,won,bonus:bonusPage,book:scrapbook,wrapped,final:finalSpin,heart:heartPage,ask:askPage,movie:moviePage,end:endPage})[p]()+hiddenObject(p)
 main.getAnimations?.().forEach(a=>a.cancel());if(!reduced&&p!=='movie')main.animate([{opacity:.3,transform:'translateY(9px)'},{}],240)
 if(p==="playing")mount(showPhotos);mounts.forEach(f=>f());save();window.scrollTo(0,0)
}
function finish(summary,winner=2){
 let id=S.current;if(id==null||S.done.includes(id))return
 if(id===4&&S.round.ratings.some(v=>v<=2))award('Fashion Disaster');S.done.push(id);let page=S.pages[id];page.loc=CONFIG.places[S.zone];page.earned=S.awards.slice(S.beforeAwards||0);page.summary=summary;page.winner=winner
 page.pieces.push({sticker:icons[id],size:22,x:81,y:17,angle:9})
 for(let i=0;i<2;i++)if(winner===2||winner===i)S.points[i]+=S.double?2:1
 S.double=false;S.current=null;S.round=null
 if(S.done.length===1)storyAward(15);if(S.done.length===3&&S.zone!==6)award('Passenger Princess');if(S.done.length===6)award("Golden Hour");if(S.done.length===8){award("Adventure Completed");S.end=Date.now();S.slide=0}
 else if(S.bonuses.length<4&&Math.random()<.57)S.pending=pick(titles.concat([0,0]).map((_,i)=>i).filter(i=>!S.bonuses.includes(i)&&(i!==3||S.done.length<7)))
 go('won');burst()
}
function won(){
 let id=S.done.at(-1),p=S.pages[id]
 return panel(titles[id],duo(p.winner)+'<div class="big">'+icons[id]+'</div><h3>Sticker unlocked · '+S.done.length+'/8</h3><p>'+esc(p.summary)+'</p>'+cta(S.pending!=null?'Open surprise ✦':'Follow the trail ➜',advance))
}
function advance(){if(S.pending!=null){S.event=S.pending;S.pending=null;S.bonuses.push(S.event);S.b={};go('bonus')}else go('map')}
if('serviceWorker'in navigator&&location.protocol!=='file:'&&!dev)navigator.serviceWorker.register('service-worker.js').then(()=>navigator.serviceWorker.ready).then(reg=>reg.active.postMessage({extras:[...CONFIG.photos,CONFIG.music].filter(Boolean)})).catch(()=>toast('Offline install unavailable'))
book=S.book||0
// Translate old recap / letter positions once without changing completed activities or media.
if(S.page==='home')delete S.intro
if(!S.storyEdition){
 if(S.page==='wrapped')S.slide=S.slide>=12?7:S.slide?6:0
 if(S.line===14&&['ask','end','book'].includes(S.page))S.line=CONFIG.letter.length
 if(S.page==='movie'&&S.frame>=12)S.frame=3+CONFIG.captions.length+S.frame-12
 S.storyEdition=1
}
G=S.game
if(G&&['input','guess'].includes(G.stage)){G.after=G.stage;G.stage='pass'}
if(dev)S.page='studio'
if(CONFIG.music){music=new Audio(CONFIG.music);music.loop=true}
scenery()
let returning=!dev&&S.page!=='home'
render();setInterval(updateTime,200)
if(returning){
 dialog.innerHTML=panel('One More Spin',duo()+cta('Resume Adventure',()=>dialog.close()))
 dialog.showModal()
}
