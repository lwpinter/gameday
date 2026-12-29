const skin=['#ffce95','#d88a55','#8a4b35','#ffdfc2','#ae6945']
function avatar(i,mood=''){
 let [h,s,c,a,f]=S.look[i],hair=['#372039','#492c28','#d38b37','#182941'][S.hair[i]],tone=skin[s]
 return `<svg class="person ${mood}" viewBox="0 0 100 116" aria-hidden="true">
 <ellipse cx="50" cy="109" rx="32" ry="5" fill="#15365033"/>
 <g stroke="#302342" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
 <path fill="${hair}" d="${['M13 44Q7 6 50 7Q94 7 87 50V59H13Z','M9 79Q-3 6 50 5Q95 4 92 80Q50 98 9 79','M9 47Q0 32 15 26Q8 12 32 12Q49 -6 65 11Q88 5 88 26Q104 41 88 53Z','M10 65V35Q14 0 50 6Q90 5 90 38V65Z'][h]}"/>
 <path stroke-width="10" d="M40 94v10m20 -10v10"/><path stroke="#fff9e3" stroke-width="7" d="M40 104h-5m25 0h5"/>
 <path stroke="${tone}" stroke-width="9" d="M33 78L19 89M67 78L81 89"/>
 <path fill="${c===0?S.color[i]:colors[c]}" d="M26 94Q27 65 50 65T74 94Z"/><text x="50" y="91" text-anchor="middle" stroke="none" fill="white" font-size="17">${['✿','★','⚡','☀'][c%4]}</text>
 <g class="head"><path fill="${tone}" d="M17 44Q5 40 10 54L18 57C23 82 78 82 82 57Q97 51 84 43Q84 17 50 17T17 44"/>
 <path fill="${hair}" d="${['M15 42Q9 13 42 9L75 3L70 12Q89 18 85 42L67 26Q46 44 19 37Z','M14 44Q7 10 49 7Q90 8 85 44Q64 34 58 22Q38 41 14 44','M16 37Q7 28 23 21Q23 9 40 13Q56 1 65 16Q87 12 85 35Q75 44 65 33Q54 45 43 33Q32 46 16 37','M14 42Q12 9 49 9Q87 8 86 42H55L51 32L47 42Z'][h]}"/>
 <path fill="none" stroke-width="5" d="${mood=='win'||f==1?'M28 50q5 -8 10 0m24 0q5 -8 10 0':f==2?'M33 47v4m29 -2h10':'M33 47v4m34 -4v4'}"/>
 <path stroke="#f57470" stroke-width="4" d="M23 56h6m42 0h6"/>
 <path fill="none" d="${mood=='lose'?'M43 64q7 -10 14 0':f==3&&!mood?'M47 60a3 3 0 1 1 6 0a3 3 0 1 1 -6 0':'M42 59q8 10 16 0'}"/>
 ${a==2?'<path fill="#193552" d="M19 44H81Q74 67 57 52L50 48L43 52Q26 67 19 44"/>':''}</g></g>
 <text x="62" y="32" font-size="27">${['','🌺','','🦋','👑'][a]}</text></svg>`
}
function duo(winner){return '<div class="duo">'+both(i=>'<div>'+avatar(i,winner===undefined?'':winner===i||winner===2?'win':'lose')+'<b>'+nameOf(i)+'</b></div>')+'</div>'}
const nameOf=i=>esc(S.nick[i]||S.names[i])
function create(){
 let i=player
 mount(()=>{$("#fav").onchange=e=>{S.color[i]=e.target.value;S.look[i][2]=0;render()};for(let id of ['names','nick'])$('#'+id).oninput=e=>{S[id][i]=e.target.value;save()}})
 return panel('Meet your crew','<div class="row">'+both(j=>button('Player '+(j+1),()=>{player=j;render()},i===j?'active':''))+'</div>'+avatar(i)+'<div class="row">'+['names','nick'].map((id,k)=>'<label>'+['Name','Nickname'][k]+'<input maxlength="18" id="'+id+'" value="'+esc(S[id][i])+'"></label>').join('')+'</div>'+
 ['Hair','Skin','Shirt','Extra','Face','Hair tint'].map((label,j)=>'<div class="choices"><b>'+label+'</b>'+[ ['Crop','Wave','Curl','Bob'],skin,[S.color[i],...colors.slice(1)],['–','🌺','🕶️','🦋',...(S.done.length?['👑']:[])],['🙂','😄','😉','😮'],['#372039','#492c28','#d38b37','#182941'] ][j].map((v,k)=>button(v[0]==='#'?'<span style="background:'+v+'"></span>':v,()=>{if(j===5)S.hair[i]=k;else S.look[i][j]=k;render()},(j===5?S.hair[i]:S.look[i][j])===k?'active':'')).join('')+'</div>').join('')+
 '<label class="row">Favorite color<input type="color" id="fav" value="'+S.color[i]+'"></label>'+
 (S.start?cta('Save crew',()=>{if(S.names.every(n=>n.trim()))go(S.editBack);else toast('Enter both names')}):i===0?cta('Next player ➜',()=>{player=1;render()}):cta('Meet the rules',()=>{if(S.names.some(n=>!n.trim()))return toast('Give both players a name');S.rule=0;go('rules')})))
}
function home(){
 const intro=esc(lineText(S.intro??=pick(story.open)))
 return '<div class="hero"><small>✦ &nbsp; HONOLULU • HAWAI‘I &nbsp; ✦</small><h1>ONE MORE<br><em>SPIN</em></h1><div class="subtitle">'+esc(story.subtitle)+'</div><div class="showcase">'+(S.open?wheelHTML(false,true):button('<svg viewBox="0 0 260 245"><g stroke="#352442" stroke-width="8" stroke-linejoin="round"><rect x="28" y="85" width="204" height="144" rx="19" fill="#ea5559"/><path fill="#ff9572" d="M35 100H223V130H35Z" stroke="none"/><path fill="#ffd14d" d="M130 68C38 74 35 4 78 13Q107 13 130 68Q155 8 184 12C229 13 220 78 130 68Z"/><rect x="10" y="60" width="240" height="58" rx="15" fill="#ff756a"/><path d="M104 61H156V229H104Z" fill="#ffda57"/><circle cx="130" cy="142" r="49" fill="#ffdd59"/><circle cx="130" cy="142" r="39" fill="#fff4ae" stroke="#f5a239" stroke-width="4"/></g><text x="130" y="167" text-anchor="middle" fill="#352442" font-size="70">?</text></svg>',()=>{S.open=true;render();burst()},'box'))+avatar(0)+avatar(1)+'</div>'+
 (S.open?'<strong>'+intro+'</strong>'+cta('Start Our Adventure',()=>go('create'))+'<p>Warning: May cause uncontrollable laughter, questionable decisions and unnecessary spending.</p>':cta('Tap to open ✦',()=>$('.box').click())+'<p>'+intro+'</p>')+'</div>'
}
function rules(){
 let i=S.rule
 if(i<6)return panel('Rule '+(i+1)+' / 6',duo()+'<h3>'+['Take turns spinning.','Complete the selected challenge.','Collect memories and rewards.','Earn points and achievements.','Keep an eye out for surprises.','Complete every main adventure to unlock the mystery prize.'][i]+'</h3>'+cta(i===5?'Sounds like a terrible idea. I’m in.':'Next →',()=>{S.rule++;render()})+button('Back',()=>i?(S.rule--,render()):go('create')))
 let j=Math.floor((i-6)/2)
 return panel('Secret mission',avatar(j)+(i%2?'<h3>'+esc(S.missions[j])+'</h3>'+cta('Hide mission',()=>{if(j){S.start=Date.now();go('wheel')}else{S.rule++;render()}}):cta('Pass to '+nameOf(j)+' • Ready',()=>{S.rule++;render()})))
}
