// Shared result, rematch and return controls live in bonus.js.
function storyGame(id,wrap,done){
 const g=G
 const again=()=>{if(G===g)render()}
 const scores=()=>both(i=>'<b>'+nameOf(i)+' · '+g.score[i]+'</b> ')
 g.score??=[0,0]
 g.turn??=0
 function finishRound(summary,team=false){
   g.summary=summary
   done(team||g.score[0]===g.score[1]?null:+(g.score[1]>g.score[0]))
 }
 const tally=()=>g.score.join(' – ')
 if(id==='canoe')return paddleRace(g,wrap,finishRound)
 if(id==='hula')return patternGame(g,wrap,scores,finishRound)
 if(id==='sushi')return sushiGame(g,wrap,scores,finishRound)
 if(id==='us'||(id==='shows'&&g.talk)){
   g.cards??=shuffle(id==='us'?story.us:story.shows)
   const advance=()=>{
     g.turn=1-g.turn
     g.cards.push(g.cards.shift())
     again()
   }
   return wrap((id==='shows'?stageArt():'')+avatar(g.turn)+'<p>'+nameOf(g.turn)+' • Talk it over</p><h3 class="flipcard">'+esc(lineText(g.cards[0]))+'</h3>'+
     button('Skip',advance)+button('Next card',()=>{g.shared=(g.shared||0)+1;advance()})+
     cta('Finish round',()=>{
       if(g.shared&&id==='us')storyAward(17)
       finishRound((g.shared||0)+' conversation cards shared',true)
     }))
 }
 const quiz=id==='quiz', deck=quiz?story.quiz:story.trivia
 const i=g.question??=0
 const [question,correct,...others]=deck[i]
 const art=quiz?'':stageArt()
 if(g.revealed){
   const note=quiz&&i===6?story.obvious:lineText(correct)
   return wrap(art+duo(g.wins[0]===g.wins[1]?g.wins[0]?2:3:+g.wins[1])+
     '<h3>'+esc(note)+'</h3><p>'+scores()+'</p>'+both(j=>'<p>'+nameOf(j)+' picked '+esc(lineText(g.answers[j]))+'</p>')+
     cta(i+1===deck.length?quiz?'Quiz results':'Conversation cards':'Next question',()=>{
       if(i+1===deck.length){
         if(quiz){storyAward(14);finishRound('How well we know us • '+tally());return}
         g.talk=true
       }else g.question++
       g.answers=[];g.revealed=false;g.options=null;g.turn=0;again()
     }))
 }
 if(g.pass)return wrap(cta('Pass to '+nameOf(1)+' • Ready',()=>{g.pass=false;again()}))
 g.options??=shuffle([correct,...others])
 return wrap(art+'<p>'+nameOf(g.turn)+' • '+(i+1)+' / '+deck.length+'</p><h3>'+esc(question)+'</h3>'+
 g.options.map(v=>button(esc(lineText(v)),()=>{
   g.answers[g.turn]=v
   if(!g.turn){g.turn=1;g.pass=true;again();return}
   g.wins=g.answers.map((a,j)=>{if(a!==correct)return false;g.score[j]++;return true})
   g.revealed=true
   if(g.wins.some(Boolean)){
     if(!quiz)storyAward(10+i)
     else if(i===1)storyAward(2)
     else if(i===6&&g.wins[1])storyAward(16)
     burst()
   }
   again()
 })).join(''))
}
function stageArt(){
 return '<svg class="stageArt" viewBox="0 0 240 94" aria-label="A stage under twin spotlights"><rect width="240" height="94" rx="16" fill="#342e54"/><path fill="#ffd16666" d="M36 0h14l114 88H65ZM190 0h14l-29 88H76Z"/><path fill="#fa6570" d="M0 0h59Q52 47 14 55L32 94H0ZM240 0h-59q7 47 45 55l-18 39h32Z"/><path fill="#ffd166" d="m120 15 9 21 22 2-17 15 5 22-19-12-19 12 5-22-17-15 22-2Z"/></svg>'
}
function paddleRace(g,wrap,finish){
 g.boat??={distance:0,streak:0,best:0,attempts:0,points:0,total:0}
 const b=g.boat
 if(b.distance===8)return wrap(duo(2)+'<h3>'+esc(story.paddle[3])+'</h3><p>Teamwork '+b.points+' • Best streak '+b.best+' • '+Math.round(b.total/b.attempts)+'% accuracy</p>'+cta('Dock canoe',()=>{
   storyAward(7);if(b.best>=3)storyAward(6)
   finish('Paddling • '+b.points+' points · '+Math.round(b.total/b.attempts)+'% in sync',true)
 }))
 mount(()=>{
   let first=null,timeout
   const ocean=$('.race'),pads=main.querySelectorAll('.strokePad')
   function pair(delta){
     clearTimeout(timeout);first=null
     pads.forEach(el=>el.classList.remove('active'))
     b.attempts++
     const ok=delta<=360,precision=ok?Math.round(100-delta/5):0
     b.total+=precision
     b.streak=ok?b.streak+1:0;b.best=Math.max(b.best,b.streak)
     if(ok){b.distance++;b.points+=precision+5*(b.streak-1);fx(760);buzz(20)}
     else fx(160)
     $('#sync').textContent=story.paddle[ok?b.streak>=3?3:2:b.attempts%2]+' '+precision+'%'
     $('#team').textContent=b.distance+'/8 • '+b.points+' pts • streak '+b.streak
     $('.boat').style.left=b.distance*8+'%'
     if(ok&&!reduced)ocean.querySelectorAll('.oar').forEach(el=>el.animate([{rotate:'-30deg'},{rotate:'35deg'},{rotate:'-30deg'}],380))
     save()
     if(b.distance===8)later(()=>{render();burst()},420)
   }
   function tap(i){
     if(b.distance===8)return
     if(first){if(first.i!==i)pair(performance.now()-first.time);return}
     pads[i].classList.add('active');first={i,time:performance.now()}
     timeout=setTimeout(()=>pair(Infinity),365)
   }
   pads.forEach((el,i)=>{
     el.onpointerdown=e=>{e.preventDefault();tap(i)}
     el.onclick=e=>{if(e.detail===0)tap(i)}
   })
   const keys=e=>{if(!e.repeat&&['KeyA','KeyL'].includes(e.code))tap(+(e.code==='KeyL'))}
   window.addEventListener('keydown',keys)
   cleanup.push(()=>{clearTimeout(timeout);window.removeEventListener('keydown',keys)})
 })
 return wrap('<p>Tap together within 360 ms. Eight strokes to shore. Keyboard A + L.</p><div class="race"><svg class="boat" style="left:'+b.distance*8+'%" viewBox="0 0 150 100"><g stroke="#342e54" stroke-width="4"><path fill="#ffd166" d="M12 26q58-18 129 2Q78 63 12 26Z"/><path d="M40 39v40m60-40v40" stroke="#674052"/><path fill="#ffac64" d="M18 73h109q-8 20-109 0Z"/>'+both(i=>'<g transform="translate('+(53+i*31)+' 31)"><circle r="9" fill="'+S.color[i]+'"/><path class="oar" fill="#fff4a6" d="M0 0v23l-5 15h10L0 23Z"/></g>')+'</g></svg></div><h3 id="team">'+b.distance+'/8 • '+b.points+' pts • streak '+b.streak+'</h3><div class="row">'+both(i=>'<button class="strokePad">'+nameOf(i)+'<br>Paddle</button>')+'</div><p aria-live="polite" id="sync">Ready together?</p>')
}
function patternGame(g,wrap,scores,finish){
 const arrows=['↑','→','↓','←']
 g.level??=0
 const n=g.level+3
 g.pattern??=Array.from({length:n},()=>Math.floor(Math.random()*4))
 if(g.stage==='review'){
   return wrap(duo(g.hit?g.turn:3)+'<h3>'+esc(story.hula[g.turn?2:3])+'</h3><p>'+g.hits+' / '+n+' correct • '+scores()+'</p>'+
     cta(g.turn&&g.level===2?'Finish lesson':'Next turn',()=>{
       if(g.turn&&g.level===2){
         storyAward(9);if(g.score[1])storyAward(8)
         finish('Hula • '+g.score.join(' – '));return
       }
       if(g.turn)g.level++
       g.turn=1-g.turn;g.pattern=null;g.stage='init';render()
     }))
 }
 if(g.stage!=='watch')return wrap(avatar(g.turn)+'<h3>'+esc(story.hula[g.turn])+'</h3><p>Round '+(g.level+1)+' • Follow the rhythm, then repeat the arrows. This is a coordination game.</p>'+cta(nameOf(g.turn)+' • Watch pattern',()=>{g.stage='watch';render()}))
 mount(()=>{
   const cue=$('#beat'),pads=main.querySelectorAll('.arrow')
   let ready=false,step=0
   g.pattern.forEach((v,i)=>{
     later(()=>{cue.textContent=arrows[v];pads[v].classList.add('active');fx(440)},350+i*680)
     later(()=>{cue.textContent='·';pads[v].classList.remove('active')},880+i*680)
   })
   later(()=>{ready=true;cue.textContent='Your turn';g.hits=0;pads.forEach(el=>el.disabled=false)},350+n*680)
   pads.forEach((el,v)=>el.onclick=()=>{
     if(!ready)return
     if(g.pattern[step]===v)g.hits++
     fx(440);step++;cue.textContent=step+' / '+n
     if(step===n){g.hit=g.hits===n;g.score[g.turn]+=g.hits;g.stage='review';render();if(g.hit)burst()}
   })
 })
 return wrap('<h3>'+nameOf(g.turn)+' • '+n+' beats</h3><div id="beat" aria-live="polite">Watch</div>'+arrows.map(v=>'<button disabled class="arrow">'+v+'</button>').join(''))
}
function sushiGame(g,wrap,scores,finish){
 const types=['Salmon','Tuna','Egg','Avocado','Shrimp']
 function piece(i){
   return '<svg aria-label="'+types[i]+'" viewBox="0 0 70 48"><rect x="7" y="14" width="56" height="29" rx="14" fill="white" stroke="#342e54" stroke-width="3"/><path fill="'+['#ff9359','#ef4761','#ffce44','#75b653','#ffa991'][i]+'" stroke="#342e54" stroke-width="3" d="M4 23Q1 4 29 4H49Q67 5 66 26L50 19H18Z"/><path stroke="#ffefca" stroke-width="3" d="M17 9l8 9m5-11 8 10m6-10 9 11"/>'+(i===2||i===3?'<path fill="#114444" d="M29 5h11v36H29Z"/>':'')+'</svg>'
 }
 if(g.turn===6)return wrap(duo(g.score[0]===g.score[1]?2:+(g.score[1]>g.score[0]))+'<h3>'+esc(story.sushi)+'</h3>'+scores()+cta('Finish plates',()=>{storyAward(1);finish('Sushi • '+g.score.join(' – '))}))
 g.menu??=shuffle([0,1,2,3,4]).slice(0,2+Math.floor(g.turn/2))
 g.belt??=shuffle([0,1,2,3,4])
 g.plate??=[]
 const current=g.turn%2
 function choose(v){
   if(g.menu[g.plate.length]!==v){g.missed=true;toast('Wrong order! Try again.');fx(180);return}
   g.plate.push(v)
   if(g.plate.length===g.menu.length){
     g.score[current]+=g.menu.length+(g.missed?0:2)
     g.turn++;g.menu=g.belt=null;g.plate=[];g.missed=false;burst()
   }
   render()
 }
 return wrap(scores()+'<h3>'+nameOf(current)+' • Plate '+(g.turn+1)+'/6</h3><p>Match in order. A perfect plate earns +2.</p><div class="order">'+g.menu.map(piece).join('')+'</div><div class="belt">'+g.belt.map(v=>button(piece(v),()=>choose(v))).join('')+'</div><div class="dish">'+(g.plate.map(piece).join('')||'Your plate')+'</div>')
}
