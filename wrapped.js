function puzzle(){
 let n=S.done.length
 return '<div class="puzzle">'+Array.from({length:8},(_,i)=>'<div style="background-position:'+i%4*100/3+'% '+(i<4?0:100)+'%" class="'+(i<n?'found':'')+'">'+(i<n?'':'✦')+'</div>').join('')+'</div>'
}
function prize(){
 return panel('Mystery prize',puzzle()+(S.done.length===8?'<h3>Every little adventure brought us here.</h3>'+cta('✉ Open Adventure Wrapped',()=>{S.slide=0;go('wrapped')}):'<p>🔒 '+S.done.length+' of 8 pieces</p>'))
}
function rewards(){
 return prize()+panel('Your collection',S.done.map(i=>button(icons[i],()=>openBook(i))).join('')+'<p>'+S.awards.map(esc).join(' • ')+'</p>'+(S.done.length?'Crown unlocked • Edit crew in settings':'Earn a sticker for each adventure'))
}
function wrapped(){
 const j=S.slide=Math.min(7,S.slide||0)
 S.votes??=[]
 const [title,sub,extra]=story.recap[j].map(v=>esc(lineText(v)))
 const pending=j===6&&S.votes.length<2
 function move(d){
   if(d>0&&(pending||j===7))return
   S.slide=Math.max(0,j+d);render()
 }
 mount(()=>{
   showPhotos();swipe(main,move)
   main.onclick=e=>{if(performance.now()-(main.swipedAt||-1000)>350&&!e.target.closest('button,.gallery,details')&&S.page==='wrapped')move(1)}
   cleanup.push(()=>main.onclick=null)
 })
 let art=[duo(2),'🎃','🤝','🍣',stageArt(),'🌺','', '✉️'][j]
 let body='<h3>'+sub+'</h3>'
 if(j===5)body='<div class="comparison">'+[sub,extra].map((v,i)=>'<div>'+v+'<div class="meter"><b style="width:'+(i?36:100)+'%"></b></div></div>').join('')+'</div>'
 if(j===6){
   const photos=S.done.flatMap(i=>S.pages[i].photos)
   const leader=S.points[0]===S.points[1]?'Tie':nameOf(+(S.points[1]>S.points[0]))
   const stats=[
     new Date(S.start).toLocaleDateString()+' • '+S.points.join(' – ')+' • '+leader,
     'Arcade champion • '+(S.champ==null?'Team effort':nameOf(S.champ)),
     'Fastest reaction • '+(S.fast?S.fast+' ms':'False starts'),
     'Agreement • '+(S.matches||0)+' / '+(S.total||5),
     ...Object.values(S.highlights||{}).map(esc),
     ...S.done.filter(id=>!S.pages[id].deleted).map(id=>icons[id]+' '+esc(S.pages[id].summary||titles[id])+(S.pages[id].star?' ★':'')),
     '🏆 '+S.awards.map(esc).join(' • '),
     ...S.missions.map((m,i)=>nameOf(i)+' • '+esc(m))
   ]
   body='<div class="recapStats">'+stats.map(v=>'<p>'+v+'</p>').join('')+'</div>'+
     (photos.length?'<p>Choose a favorite photo</p><div class="gallery">'+photos.map(id=>button(picture(id),()=>{S.favorite=id;render()},S.favorite===id?'active':'')).join('')+'</div>':'')+
     '<div class="gallery">'+[S.strip,...S.art].filter(Boolean).map(picture).join('')+'</div><h3>'+sub+'</h3>'
   if(pending)body+=S.passVote?cta('Pass to '+nameOf(1),()=>{S.passVote=false;render()}):
     '<p>'+nameOf(S.votes.length)+', pick a memory privately.</p>'+S.done.map(id=>button(icons[id]+' '+titles[id],()=>{S.votes.push(id);S.passVote=S.votes.length===1;render();if(S.votes.length===2)burst()})).join('')
   else body+=both(i=>'<h3>'+nameOf(i)+' • '+titles[S.votes[i]]+'</h3>')
 }
 return '<progress value="'+(j+1)+'" max="8"></progress><div class="story"><div class="art">'+art+'</div><h2>'+title+'</h2>'+body+
 (j===7?button('UNLOCK FINAL SPIN',()=>go('final'),'golden'):pending?'':button('Tap to continue →',()=>move(1)))+'</div>'
}
