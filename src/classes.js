/* ---------- classes and magic: picked once Joel is through P2 ---------- */
Object.assign(BIG,{
 sp_spring:({L,e,P,r})=>{e(16,25,14,5,'#7a5a10');e(16,24.5,12,4,'#ffce3a');e(16,24.5,8.5,2.6,'#5a2f18');for(let i=0;i<4;i++){L(9,22-i*4,23,20-i*4,2.6,'#c5cbd8');L(10,21.4-i*4,20,20-i*4,1,'#fff')}P([[16,0],[25,8],[7,8]],'#ff5470');P([[16,0],[19,3],[10,8],[7,8]],'#ff9aa8');for(const[a,b,c,d]of[[3,18,1,14],[29,18,31,14],[5,12,4,8],[27,12,28,8]])L(a,b,c,d,1.8,'#ffe66b')},
 sp_wizard:({r,P,L,e})=>{r(4,14,24,17,'#e9e2d0');r(4,14,24,2,'#fff');r(26,14,2,17,'#b8ad94');for(let i=0;i<3;i++)for(let j=0;j<3;j++)r(6+j*7,17+i*5,5,3,i?'#c9bfa4':'#6fc6ff');P([[18,0],[8,11],[15,11],[11,20],[24,8],[17,8],[22,0]],'#ffe66b');P([[18,0],[20,0],[13,9],[10,9]],'#fff');for(const[x,y]of[[4,4],[27,5],[29,10],[2,10]]){r(x-1,y,3,1,'#b8a4ff');r(x,y-1,1,3,'#b8a4ff')}},
 sp_goat:({r,e,L})=>{const g=(x,y,a,b)=>{e(x+8,y+7,7,5,a);r(x+3,y+9,2,6,b);r(x+7,y+10,2,5,b);r(x+11,y+9,2,6,a);e(x+15.5,y+3.5,4,3.6,a);r(x+13,y-2,1,3,'#a4865a');r(x+16,y-2,1,3,'#a4865a');r(x+16,y+3,1,2,INK)};g(1,3,'#8fb8d8','#6a94b8');g(9,15,'#e6f4ff','#a8cfe8');for(const[a,b]of[[20,4],[23,7],[1,22],[0,26],[2,19]])r(a,b,5,1,'#cfeeff')},
 sp_lawyer:({r,W,L,D,e})=>{r(4,1,21,29,'#fbf6e6');r(23,1,2,29,'#d8cfb8');r(7,4,12,2,'#6a607c');for(let i=0;i<5;i++)r(7,8+i*3,i%2?11:14,1,'#a9a3b8');r(7,25,8,1,'#4f86ff');D(-13,-2,29,10,'#c9304a');D(-11.6,-.6,26.2,7.2,'#fbf6e6');D(-9,1.4,3.6,3.2,'#c9304a');D(-4,1.4,3.6,3.2,'#c9304a');D(1,1.4,3.6,3.2,'#c9304a');D(6,1.4,3.6,3.2,'#c9304a');e(26,25,5.5,5.5,'#ffce3a');e(26,25,3.6,3.6,'#d9a93a');r(24,30,2,2,'#c9304a');r(27,30,2,2,'#c9304a')}});
for(const k of['sp_spring','sp_wizard','sp_goat','sp_lawyer'])ART['b_'+k]=bigPic(BIG[k]);
ART.fallDoor=pic(30,22,r=>{r(0,0,30,22,'#e9e2d0');r(0,0,30,2,'#fff');r(0,20,30,2,'#a89c80');for(let i=0;i<4;i++){r(0,5+i*5,30,1,'#b8ad94');for(let j=0;j<4;j++)r(2+j*7,2+i*5,5,2,i?'#d3c9b2':'#6fc6ff')}});
ART.ghost=pic(18,16,(r,e)=>{const w='#dff2ff',b='#9cc8e6';r(4,11,2,4,b);r(11,11,2,4,w);e(7.5,8.5,6,4,w);r(0,5,2,2,w);e(14,5.5,3.2,3,w);r(12,0,1,3,'#c8b890');r(14,0,1,3,'#a89868');r(14,4,1,2,INK);r(3,10,9,2,b)});

/* what each one does to Joel for good, what it costs and what it looks like on him */
const CLASS={
 spring:{n:'Spring Mechanic',t:'Hits hard. Gets hit. Hits harder.',g:'+5 damage, +30 health',sp:'Spring Launch',d:'Slam the floor and throw everything near you across the room. Smashes shots out of the air too.',cost:45,shirt:['#b5442e','#8f3322'],up:()=>{p.k.dmg+=5;p.k.hp+=30},
  say:[say('brenda','A Spring Mechanic! You have chosen the career with the most missing fingers!'),say('hero','Eleven thousand doors. Still got all ten.'),say('goat','I had hoped for the goat one.')]},
 wizard:{n:'Opener Wizard',t:'Why walk over there when you can press a button?',g:'+40 mana, mana comes back faster',sp:'Remote Bolt',d:'Zaps the four closest monsters, then drops a garage door on each of them.',cost:40,shirt:['#6a4ab0','#543a92'],up:()=>{p.k.mp=(p.k.mp||0)+40;p.k.mreg=(p.k.mreg||0)+.5},
  say:[say('brenda','An Opener Wizard! Please do not point it at the ceiling. I live in the ceiling.'),say('hero','So it\'s a remote. That drops doors on people.'),say('toad','Kid, that is EVERYTHING I have ever wanted for you.')]},
 goat:{n:'Goat Whisperer',t:'You are the support act now.',g:'Goat hits 50% harder and comes back sooner',sp:'Ghost Herd',d:'Seven ghost goats stampede through everything in front of you.',cost:50,shirt:['#efe8d6','#d3c9b2'],up:()=>{p.k.goat+=.6},
  say:[say('goat','You have chosen wisely. I shall call my ancestors.'),say('hero','You\'ve got ancestors?'),say('goat','They are disappointed in me. They will be thrilled by the violence.')]},
 lawyer:{n:'Warranty Lawyer',t:'The pen is mightier. It is also a monster\'s problem.',g:'Take 1 less damage, +30% viewers',sp:'Void Warranty',d:'For 6 seconds everything in the room is slow and takes double damage, and the next hit on you is denied.',cost:70,shirt:['#343a50','#262b3e'],up:()=>{p.k.def+=1;p.k.view+=.3},
  say:[say('brenda','A LAWYER? In MY dungeon?',2),say('hero','I read a lot of warranties in the van.'),say('brenda','...Legal has just locked itself in the bathroom. Excellent choice.')]}};
CITE.magic=['Unlicensed electrical work','You did MAGIC! With no permit! I have reported you to myself and I am letting you off.',1];
MOVES.push(['sp_wizard','Magic','Once you are through P2 you pick a class and get a spell. It uses mana, the blue bar. Mana fills up by itself, and faster when you hit things. On floor 6 you specialise and the spell gets nastier.']);
const MPERKS=[['Second battery','+30 mana',p=>{p.k.mp=(p.k.mp||0)+30;p.mp+=30}],['Static build-up','Mana comes back 25% faster',p=>p.k.mreg=(p.k.mreg||0)+.25],['Overvoltage','Spells hit 20% harder',p=>p.k.pow=(p.k.pow||0)+.2]];
const maxMp=()=>Math.round((100+stat('mp'))*(cursed('power')?.67:1)),power=()=>((14+p.lv*3)*(1+Math.min(8,G.floor-1)*.12)+stat('dmg'))*(1+stat('pow'))*(cursed('soft')?.8:1);
let fx=[];

/* ---- choosing ---- */
const classPic=k=>{const n='cls_'+k;return ART[n]||(ART[n]=pic(16,22,(r,e)=>joelPic((x,y,w,h,c)=>r(x,y+1,w,h,c),(x,y,a,b,c)=>e(x,y+1,a,b,c),'d',0,{c:k}))),n};
/* Joel's portrait, dressed for the job */
const BACK={spring:['#8a5a2a','#a87038'],wizard:['#34508f','#4a6cb8'],goat:['#4d7a55','#639a6c'],lawyer:['#7a4a5e','#965e76']};
function classFace(k,s){const n='face_'+(s||k);if(ART[n])return n;const sh=(s?SUB[s]:CLASS[k]).shirt,[b1,b2]=BACK[k],M={'#3a4a70':b1,'#4a5c86':b2,'#4f86a8':sh[0],'#447594':sh[1]},c=x=>M[x]||x;
  ART[n]=bigPic(o=>{const{r,e,L,P}=o,q={...o,r:(x,y,w,h,k)=>r(x,y,w,h,c(k)),e:(x,y,a,b,k)=>e(x,y,a,b,c(k)),L:(a,b,d,f,w,k)=>L(a,b,d,f,w,c(k)),P:(p,k)=>P(p,c(k))};JOELFACE(q);
    if(k==='spring'){L(9,33,27,41,3.4,'#5b3a24');L(9,32.4,27,40.4,1,'#8a5a38');r(16,35,3,3,'#ffce3a')}
    if(k==='wizard'){L(12,32,20,38,2,'#ffce3a');L(28,32,20,38,2,'#ffce3a');for(const[x,y]of[[10,36],[31,33]]){r(x-1,y,3,1,'#ffe66b');r(x,y-1,1,3,'#ffe66b')}for(const[x,y]of[[4,8],[35,6],[3,22],[36,19]]){r(x-1,y,3,1,'#b8d0ff');r(x,y-1,1,3,'#b8d0ff')}}
    if(k==='goat')for(let i=0;i<9;i++){const x=7+i*3.25,y=33.4+(i>1&&i<7?[0,1.6,2.4,1.6,0][i-2]:-.6);e(x,y,2.5,2.2,'#fff');e(x+.4,y+.9,1.4,.9,'#d8cfb8')}
    if(k==='lawyer'){P([[14,31],[26,31],[22,40],[18,40]],'#fff');P([[18,33],[22,33],[21.4,35],[22.6,40],[17.4,40],[18.6,35]],'#c9304a');P([[13,31],[16,31],[18.4,40],[11,40]],sh[1]);P([[27,31],[24,31],[21.6,40],[29,40]],sh[1])}},40,false);return n}
function classTime(){if(G.clsTold)return pickClass();G.clsTold=1;talk([say('brenda','JOEL! You got all the way through P2! You have unlocked CLASSES!'),say('hero','Like... night school?'),say('toad','Dennis here, on the radio. This is the big one, kid. You pick a class and you get magic. You only pick once, so read the card.'),say('hero','Magic. Actual magic.'),say('brenda','Legal makes me call it "unlicensed electrical work".'),say('goat','Pick the one with the goat.')],()=>setTimeout(pickClass,0))}
function pickClass(){mode='menu';panel(`<h2>Pick a class</h2><p class="hint">You keep it for the whole run.</p><div class="list pick">${Object.keys(CLASS).map(k=>`<button data-c="${k}">${img(classFace(k),84).replace('<img','<img class="who"')}<span><b>${CLASS[k].n}</b><small>${CLASS[k].t}</small></span>${img('b_sp_'+k,40)}</button>`).join('')}</div>`);
  $('pin').querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{SFX.tap();sureClass(b.dataset.c)})}
function sureClass(k){const c=CLASS[k];panel(`<h2>${c.n}</h2><div class="clsbig">${img(classFace(k),120).replace('<img','<img class="who"')}${img('b_sp_'+k,96)}</div><p><b>${c.sp}</b><br>${c.d}</p><p class="gold">${c.g}</p><button id="sign" class="go">Sign the form</button><button id="othr">Look at the others</button>`);
  $('othr').onclick=()=>{SFX.tap();pickClass()};$('sign').onclick=()=>{p.cls=k;c.up();p.hp=maxHp();p.mp=maxMp();SFX.level();magSet();closePanel();checkpoint();poof(p.x,p.y-8,'#b8a4ff',30,110);talk(c.say,()=>radio(document.body.classList.contains('touch')?`Purple button's your spell, kid. ${c.sp}. Watch the blue bar.`:`Press F for your spell, kid. ${c.sp}. Watch the blue bar.`))}}
function magSet(){ownArt();const c=p&&p.cls;document.body.classList.toggle('mage',!!c);ART.pHero=[c?ART[classFace(c,p.sub)]:JOELPIC];document.body.classList.toggle('reader',!!(c&&p.book));if(c&&p.book){$('bki').innerHTML=img('b_bk_'+p.book,36);$('bkb').setAttribute('aria-label','Cast '+BOOK[p.book].sp)}if(c){$('magi').innerHTML=img(p.sub?'b_su_'+p.sub:'b_sp_'+c,40);$('mag').setAttribute('aria-label','Cast '+CLASS[c].sp)}}
function magHud(){if(!p.cls)return;if(p.book){const c=BOOK[p.book].cost;$('bkcd').style.height=clamp((1-p.mp/c)*100,0,100)+'%';$('bkb').classList.toggle('off',p.mp<c)}const c=CLASS[p.cls].cost;$('mpf').style.width=clamp(p.mp/maxMp()*100,0,100)+'%';$('magcd').style.height=clamp((1-p.mp/c)*100,0,100)+'%';$('mag').classList.toggle('off',p.mp<c)}

/* ---- casting: called every step of the game ---- */
function magic(dt){for(const e of ents)if(e.void>0)e.void-=dt;if(p.shield>0)p.shield-=dt;
  for(const f of fx){f.t+=dt;f.step?.(f,dt)}fx=fx.filter(f=>f.t<f.l);
  if(!p.cls){inp.mag=inp.bk=false;if(G.floor>=4&&mode==='play'&&lock<0&&!training()&&tm-(magic.at||0)>.4)classTime();return}
  if(!p.sub&&G.floor>=6&&mode==='play'&&lock<0&&tm-(magic.at||0)>.4)return subTime();subStep(dt);
  p.mp=Math.min(maxMp(),(p.mp??maxMp())+dt*5*(1+stat('mreg')));readBook(dt);if(!inp.mag)return;inp.mag=false;const c=CLASS[p.cls];if(p.roll>0||p.ride>0)return;
  if(p.mp<c.cost){SFX.no();word(p.x,p.y-22,'NOT ENOUGH MANA','#8fb4ff');return}
  if(CAST[p.cls]()===false){SFX.no();word(p.x,p.y-22,'NOBODY TO ZAP','#8fb4ff');return}
  p.mp-=c.cost;G.spells=(G.spells|0)+1;cite('magic');buzz('big')}
const hits=(x,y,r)=>ents.filter(e=>!e.dead&&e.wait<=0&&Math.hypot(e.x-x,e.y-y)<r+e.w);
const daze=(e,t)=>{e.stun=Math.max(e.stun||0,e.boss?t*.35:t)};
const CAST={
 spring(){const r=88,x=p.x,y=p.y;SFX.boom();shake=8;frozen=.05;p.inv=Math.max(p.inv,.4);fx.push({k:'ring',x,y,r,t:0,l:.38});for(let i=0;i<14;i++)bits.push({x,y:y+4,vx:Math.cos(i*.45)*150,vy:Math.sin(i*.45)*110,t:.45,c:i%2?'#ffe66b':'#c5cbd8',z:3});
  for(const e of hits(x,y,r)){daze(e,1);hurt(e,power()*1.35,Math.atan2(e.y-y,e.x-x),430,'spell')}for(const b of shots)if(!b.mine&&Math.hypot(b.x-x,b.y-y)<r){b.l=0;poof(b.x,b.y,'#fff',3)}for(const q of[...props])if(q.k==='crate'&&Math.hypot(q.x-x,q.y-y)<r*.7)smash(q)},
 wizard(){const T=ents.filter(e=>!e.dead&&e.wait<=0&&dist(e,p)<190).sort((a,b)=>dist(a,p)-dist(b,p)).slice(0,4);if(!T.length)return false;SFX.shot();SFX.crit();shake=3;
  T.forEach((e,i)=>{fx.push({k:'zap',x:p.x,y:p.y-8,e,x2:e.x,y2:e.y-4,t:0,l:.22});hurt(e,power()*.55,Math.atan2(e.y-p.y,e.x-p.x),40,'spell');daze(e,.7);
   fx.push({k:'door',e,x:e.x,y:e.y,t:-.12*i,l:.95,step(f){if(f.t<.42&&!f.e.dead){f.x=f.e.x;f.y=f.e.y}if(f.t>=.42&&!f.hit){f.hit=1;SFX.boom();shake=Math.max(shake,5);poof(f.x,f.y+4,'#cbbfa2',8,70);for(const o of hits(f.x,f.y,16)){daze(o,.8);hurt(o,power()*(o===f.e?1.05:.5),R()*6,60,'spell')}}}})})},
 goat(){const n=near(p.x,p.y,200),a=n?Math.atan2(n.y-p.y,n.x-p.x):p.dir,c=Math.cos(a),s=Math.sin(a);SFX.goat();setTimeout(()=>mode==='play'&&SFX.goat(),160);shake=4;const seen=new Map();
  for(let i=0;i<7;i++){const o=(i-3)*15,b=34+(i%3)*14;fx.push({k:'ghost',x:p.x-c*b-s*o,y:p.y-s*b+c*o,t:0,l:1.15,hit:[],step(f,dt){f.x+=c*270*dt;f.y+=s*270*dt;f.f=c<0;if(R()<.4)bits.push({x:f.x,y:f.y+4,vx:0,vy:-8,t:.3,c:'#cfeeff',z:2});for(const e of hits(f.x,f.y,9))if(!f.hit.includes(e)&&(seen.get(e)||0)<3){f.hit.push(e);seen.set(e,(seen.get(e)||0)+1);daze(e,1);hurt(e,power()*.75,a,150,'goat')}}})}},
 lawyer(){const T=ents.filter(e=>!e.dead&&e.wait<=0);SFX.cite();shake=2;p.shield=5;for(const e of T){e.void=6;word(e.x,e.y-24,'VOID','#ff5470');poof(e.x,e.y-6,'#fbf6e6',6)}for(let i=0;i<16;i++)bits.push({x:p.x,y:p.y-6,vx:Math.cos(i*.39)*120,vy:Math.sin(i*.39)*90,t:.5,c:'#fbf6e6',z:3})}};
function drawFx(){drawBooks();drawSub();for(const f of fx){if(f.t<0)continue;const k=f.t/f.l,x=Math.round(f.x),y=Math.round(f.y);
  if(f.k==='ring'){for(const[w,c,o]of[[9,'#ffce3a',0],[4,'#fff',4]]){X.strokeStyle=c;X.globalAlpha=1-k;X.lineWidth=w;X.beginPath();X.ellipse(x,y+3,Math.max(1,f.r*Math.sqrt(k)-o),Math.max(1,(f.r*Math.sqrt(k)-o)*.8),0,0,6.3);X.stroke()}X.globalAlpha=1}
  else if(f.k==='zap'){for(const[w,c]of[[5,'#8a6aff'],[2,'#fff6b0']]){X.strokeStyle=c;X.lineWidth=w;X.beginPath();X.moveTo(f.x,f.y);for(let i=1;i<7;i++)X.lineTo(f.x+(f.x2-f.x)*i/7+(R()-.5)*14,f.y+(f.y2-f.y)*i/7+(R()-.5)*14);X.lineTo(f.x2,f.y2);X.stroke()}}
  else if(f.k==='door'){const h=f.t<.42?(1-(f.t/.42)**2)*120:0;shade(x,y+8,h?5+10*(1-h/120):15);if(f.t>.75&&(f.t*24|0)%2)continue;X.drawImage(ART.fallDoor,x-16,Math.round(y+10-24-h))}
  else if(f.k==='ghost'){X.globalAlpha=.85*Math.min(1,(1-k)*4);put('ghost',x,y+7-Math.abs(Math.sin(f.t*18+f.x*.02))*4,f.f);X.globalAlpha=1}}
 for(const e of ents)if(e.void>0&&!e.dead){const y=Math.round(e.y-(e.boss?40:22)),x=Math.round(e.x);X.fillStyle=INK;X.fillRect(x-7,y-3,14,7);X.fillStyle='#c9304a';X.fillRect(x-6,y-2,12,5);X.fillStyle='#fff';X.fillRect(x-4,y,8,1)}
 if(p.shield>0&&mode!=='dead'){for(let i=0;i<5;i++){const a=tm*2.6+i*1.257,x=Math.round(p.x+Math.cos(a)*15),y=Math.round(p.y-4+Math.sin(a)*11);X.fillStyle=INK;X.fillRect(x-3,y-4,7,9);X.fillStyle='#fbf6e6';X.fillRect(x-2,y-3,5,7);X.fillStyle='#c9304a';X.fillRect(x-1,y+1,3,1);X.fillStyle='#a9a3b8';X.fillRect(x-1,y-2,3,1)}}}
