function finalSpin(){
 if(S.landed)mount(()=>document.body.classList.add('sunset'))
 return '<h2>One last spin.</h2>'+wheelHTML(true)+'<h3 id="cue">'+(S.landed?'Tap the center':esc(S.names[1])+', this one’s yours. Swipe or press SPIN.')+'</h3>'+(S.landed?cta('Reveal ♥',()=>go('heart')):'')
}
function heartPage(){
 mount(()=>{
 let el=$('#heart'),id
 el.onpointerdown=e=>{if(id)return;el.setPointerCapture(e.pointerId);el.classList.add('hold');fx();id=later(()=>{S.line=0;go('ask');burst()},3000)}
 el.onlostpointercapture=()=>{clearTimeout(id);id=null;el.classList.remove('hold')}
 el.oncontextmenu=()=>false
 })
 return '<button id="heart">♥</button><h2>Hold to reveal your final challenge.</h2>'+button('Tap instead',()=>{S.line=0;go('ask');burst()})
}
function askPage(){
 let lines=[...CONFIG.letter,CONFIG.question].map(l=>esc(lineText(l).replaceAll('{her}',()=>S.names[1])))
 function answer(a){S.answer=a;S.date=new Date().toLocaleDateString(undefined,{dateStyle:'long'});if(a===0){playMusic();S.frame=0;award(story.yes[0]);storyAward(5);go('movie')}else go('end')}
 return '<div class="story">'+duo()+'<h2>'+lines[S.line]+'</h2>'+(S.line===lines.length-1?['YES ❤️','LET ME THINK ABOUT IT','NO'].map((v,i)=>button(v,()=>answer(i),'response')).join(''):button('Continue →',()=>{S.line++;if(S.line===4)storyAward(4);if(S.line===9)storyAward(3);render()}))+'</div>'
}
let music
function moviePage(){
 if(S.answer!==0)return endPage()
 const photos=S.done.flatMap(id=>S.pages[id].photos).concat(CONFIG.photos)
 const fav=S.favorite||photos.at(-1)
 const pics=[...new Set([...S.votes||[],...S.done.filter(id=>S.pages[id].star)].flatMap(id=>S.pages[id].photos).concat(S.art,photos))]
 const credits=story.credits.map(([label,v])=>'<small>'+esc(label)+'</small><p>'+esc(v)+'</p>').join('')
 const chapter=3+CONFIG.captions.length
 const frames=['Achievement Unlocked<br>'+esc(story.yes[0]),...story.yes.slice(1).map(esc),
   ...CONFIG.captions.map(v=>esc(lineText(v))),
   S.names.map(v=>esc(v.toUpperCase())).join(' &amp; ')+'<br>CHAPTER ONE<br>The Beginning of Us',
   credits,esc(story.ending),'To be continued…']
 const i=S.frame,montage=i>=3&&i<chapter
 const photo=i===chapter-1?fav||pics.at(-1):pics[(i-3)%pics.length]
 const memory=S.pages.find(p=>p.photos.includes(photo))
 const credit=i===chapter+1
 if(i>=frames.length){music?.pause();S.page='end';return endPage()}
 mount(()=>{
   showPhotos()
   if(!i){burst(true);later(()=>burst(true),800);later(()=>burst(true),1600)}
   later(()=>{S.frame++;if(S.frame>=frames.length){music?.pause();go('end');return}render()},credit?15500:4200)
 })
 const image=montage&&photo?(CONFIG.photos.includes(photo)?'<img src="'+esc(photo)+'">':picture(photo)):''
 return '<div class="film '+(i===chapter?'horizon':i>chapter?'sky':'')+'">'+image+'<div class="'+(credit?'credits':'')+'">'+
   (i===0||!photo&&montage?duo(2):'')+(credit?frames[i]:'<h2>'+frames[i]+'</h2>')+
   (i===chapter?esc(S.date):montage&&i<chapter-1?esc(memory?.note||memory?.summary||(!photo?S.pages[S.done[(i-3)%8]]?.summary:'')||''):'')+'</div></div>'+
   button('Skip',()=>{music?.pause();go('end')},'skip')
}
function endPage(){
 let yes=S.answer===0
 if(yes)mount(()=>$('#music').onchange=chooseMusic)
 return panel(yes?'To be continued…':S.answer===1?'Take your time. There’s no pressure.':'That’s completely okay.',duo()+
 (yes?'<label class="upload">♫ Choose movie music<input id="music" type="file" accept="audio/*" hidden></label>'+cta('Replay Our Movie',()=>{playMusic();S.frame=0;go('movie')})+button('Unlock Our Next Adventure',()=>go('date')):S.answer===1?'<p>I’m just really happy I got to spend today with you.</p>'+button('Ready to answer',()=>go('ask')):'<p>I appreciate you being honest with me.</p><p>I’m still really glad we got to make these memories.</p>')+
 button('View Our Memories',()=>openBook())+button('Download collage',()=>exportAlbum(true)))
}
function datePage(){
 if(S.answer!==0)return endPage()
 function spin(){return mini(shuffle(CONFIG.dates).slice(0,4),v=>{S.plan=v;render();burst()})}
 function exportDate(calendar){
 let time=$('#when').value,place=$('#where').value.trim(),msg=$('#msg').value,names=S.names.join(' & ')
 if(!time||!place)return toast('Choose a date, time and place')
 if(calendar){
 let clean=v=>v.replace(/[\\,;]/g,m=>'\\'+m).replace(/\r?\n/g,'\\n')
 let stamp=d=>d.toISOString().replace(/[-:]/g,'').split('.')[0]+'Z'
 let data=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//One More Spin//EN','BEGIN:VEVENT','UID:'+Date.now()+'@one-more-spin','DTSTAMP:'+stamp(new Date()),'DTSTART:'+stamp(new Date(time)),'SUMMARY:'+clean(names+' • '+S.plan),'LOCATION:'+clean(place),'DESCRIPTION:'+clean(msg),'END:VEVENT','END:VCALENDAR',''].join('\r\n')
 download('data:text/calendar;charset=utf-8,'+encodeURIComponent(data),'our-date.ics');return
 }
 let c=makeCanvas(1080,1350),x=c.getContext('2d')
 x.fillStyle='#fff5e4';x.fillRect(0,0,1080,1350);x.textAlign='center'
 ;['🌴  ✦  🌺  ✦  🌴',names,S.plan,new Date(time).toLocaleString(),place,msg,'One More Spin'].forEach((v,i)=>{x.font=i===1?'110px Pen':'62px Poster';x.fillStyle=i===2?'#e75351':'#342e54';x.fillText(v,540,170+i*165,980)})
 download(c.toDataURL(),'invitation.png')
 }
 return panel('Our First Official Date',S.plan?'<h3>'+esc(S.plan)+'</h3><label>When<input type="datetime-local" id="when"></label><input placeholder="Location" id="where"><input id="msg" maxlength="90" value="'+esc(CONFIG.messages.invite)+'">'+cta('Save invitation',()=>exportDate(false))+button('Calendar',()=>exportDate(true))+button('Spin again',()=>{delete S.plan;render()}):spin())+button('Back',()=>go('end'))
}
