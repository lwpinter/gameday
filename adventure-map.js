const route=[[23,82],[55,83],[79,68],[52,57],[21,61],[24,37],[55,38],[77,24],[46,13]]
function island(){
 let n=S.done.length
 let spot=(i)=>'left:'+route[i][0]+'%;top:'+route[i][1]+'%'
 mount(()=>{
 let el=$('.walk'),b=$('.land').getBoundingClientRect()
 if(n){let [x,y]=route[n-1], [u,v]=route[n]
 el.animate([{translate:(x-u)*b.width/100+'px '+(y-v)*b.height/100+'px'},{}],1200)}
 })
 return '<h2>Island trail</h2><small>'+n+'/8 STICKERS &nbsp; • &nbsp; '+S.flowers.length+'/4 FLOWERS</small><div class="land"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M9 72Q1 51 12 32T48 3Q82 1 91 21T84 48Q99 64 85 79T41 95Q5 99 9 72" fill="#80cf77" stroke="#ffdf90" stroke-width="5"/><polyline points="'+route.join(' ')+'" stroke="#fff8bb" stroke-width="2" stroke-dasharray="2 2" fill="none"/></svg><div class="bird">⌁ ︶ ⌁</div>'+
 route.map((_,i)=>'<div style="'+spot(i)+'">'+button(i<n?icons[S.done[i]]:i===8?n===8?'✨':'🔒':i+1,()=>i<n?openBook(S.done[i]):i===n?go(n===8?'prize':S.current!=null?'card':'wheel'):toast('Reach checkpoint '+(i+1)+' along the trail'),i===n?'active':'')+'</div>').join('')+
 [0,1,2,3,4,5].map((z)=>'<div class="place" style="'+spot([0,1,2,3,5,8][z])+'">'+button(['Kakaʻako','Ala Moana','Magic I.','Waikīkī','Kapiʻolani','Sunset'][z],()=>selectZone(z),S.zone===z?'active':'')+'</div>').join('')+
 '<div class="walk" style="'+spot(n)+'">👣'+avatar(0)+avatar(1)+'</div>'+
 [[17,23],[73,47],[34,73],[62,16],[11,49],[68,77],[36,48],[87,35]].map(([x,y],i)=>'<div style="left:'+x+'%;top:'+y+'%">'+(i<4?S.flowers.includes(i)?'':button('🌺',()=>{S.flowers.push(i);if(S.flowers.length===4)award('Main Character Energy');burst();render()},'plain'):button(S.chests.includes(i)?'💎':'🌴',()=>{if(S.chests.includes(i))return toast('Treasure collected');dialog.innerHTML=panel('Hidden treasure',button('🧰',()=>{S.chests.push(i);S.points=S.points.map(v=>v+1);burst();render();toast('+1 each')},'big'));dialog.showModal()},'plain'))+'</div>').join('')+'</div>'+cta(n===8?'Adventure Wrapped ➜':S.current!=null?'Back to challenge':'Next spin ➜',()=>go(n===8?'prize':S.current!=null?'card':'wheel'))+neighborhood()
}
function nearby(id,z){return [[1],[1,3],[0,2,3,4,5],[3],[1],[2,4],[0,4],[2,5]][id].includes(z)}
function freeOption(i){return ['Photograph a gift instead','Invent a flavor or rate a snack you have','Use avatar portraits','Free tap race','Try on or sketch looks','Private voting','Share three stories','Play on this phone'][i]}
function selectZone(i){
 S.zone=i;S.visited=[...new Set([...(S.visited||[]),i])]
 if(S.visited.length>=3)award('Human GPS')
 render()
 $('main section')?.scrollIntoView({behavior:reduced?'instant':'smooth',block:'start'})
}
function neighborhood(){
 let z=S.zone
 return panel("Explore Oʻahu",CONFIG.places.map((v,i)=>button(v,()=>selectZone(i),z===i?'active':'')).join('')+
 '<p>Indoor option • Any sheltered spot works for phone games.</p>'+titles.map((t,i)=>z===6||nearby(i,z)?'<p>'+icons[i]+t+' · '+['$0–$'+CONFIG.budget,'$0–10','$0','$0–15','$0','$0','$0','$0'][i]+'<br>'+freeOption(i)+'</p>':'').join('')+
 (z!==6?'<a target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(CONFIG.spots[z])+'">Get directions ↗</a>':'')+
 S.done.filter(i=>S.pages[i].loc===CONFIG.places[z]).map(i=>button(icons[i]+' Memory',()=>openBook(i))).join(''))
}
