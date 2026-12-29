function award(title){if(!S.awards.includes(title)){S.awards.push(title);toast('🏆 Achievement unlocked • '+title);save()}}
function endBonus(msg){if(S.page!=='bonus')return;go('map');if(msg){burst();toast(msg)}}
function bonusPage(){
 let b=S.b,i=S.event
 function prize(){S.points=S.points.map(x=>x+1);endBonus('+1 point each!')}
 function reveal(){b.open=true;render();burst()}
 function tapChallenge(){
 let prompts={4:'Something I admire about you…',8:'Our next adventure should be…',9:'What little thing makes your day?'}
 return '<h3>'+prompts[i]+'</h3><input maxlength="70" placeholder="Your answer" id="answer">'+cta('Share it',()=>{
 let answer=$('#answer').value.trim();if(!answer)return toast('Write your answer')
 S.pages[S.done.at(-1)].note+=' '+answer;if(i===4)award('Green Flag Detected');prize()
 })
 }
 function stare(){
 if(!b.started)return cta('Start staring 👀',()=>{b.started=Date.now();render()})
 return '<p>Who blinked first?</p>'+both(j=>button(nameOf(j),()=>{S.points[1-j]++;endBonus('Stared for '+Math.floor((Date.now()-b.started)/1000)+' seconds!')}))
 }
 function rps(){
 if(b.pass)return cta('Pass to '+nameOf(1),()=>{b.pass=false;render()})
 let moves=['✊','✋','✌️']
 return '<p>'+nameOf(b.first==null?0:1)+', choose secretly</p>'+moves.map((v,j)=>button(v,()=>{
 if(b.first==null){b.first=j;b.pass=true;render();return}
 let w=(b.first-j+3)%3
 if(w)S.points[w-1]++
 endBonus(moves[b.first]+' vs '+v+' • '+(w?S.names[w-1]+' wins':'Tie!'))
 })).join('')
 }
 let content=[()=>button('🧰',prize,'big'),()=>scratch('+1 each!',prize),()=>cta('×2 • Charge next round',()=>{S.double=true;endBonus('Next win counts double')}),()=>cta('Collect reroll',()=>{S.rerolls[S.done.length%2]++;endBonus('Reroll unlocked')}),tapChallenge,stare,rps,()=>camera(async src=>{await addPhoto(S.done.at(-1),src,'Surprise selfie');prize()}),tapChallenge,()=>b.open?tapChallenge():button('Tap to uncover',reveal)][i]()
 return panel(['Mystery treasure','Scratch & win','Double points','Free reroll','Compliment challenge','Staring contest','Rock paper scissors','Surprise selfie','Finish the sentence','Secret question'][i],content+button('Skip bonus',()=>endBonus()))
}
function storyAward(i){award(story.badges[i])}
function hiddenObject(page){
 const index=['home','games','wheel','map','card','rewards','book'].indexOf(page)
 if(index<0)return ''
 const [icon,label,message]=story.eggs[index]
 if(S.souvenirs?.includes(index))return ''
 return button('<span aria-label="'+esc(label)+'">'+icon+'</span>',()=>{
   ;(S.souvenirs??=[]).push(index)
   if(index===0)storyAward(0)
   if(index===6)storyAward(17)
   if(S.souvenirs.length===7)storyAward(13)
   render();toast(lineText(message));burst()
 },'souvenir')
}
