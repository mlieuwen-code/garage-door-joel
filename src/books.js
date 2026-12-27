/* ---------- spell books: found in boxes once Joel has a class. you can learn them all, but only one goes on the button ---------- */
const bookPic=(c,c2,f)=>o=>{const{r,P,L}=o;P([[5,3],[26,1],[29,3],[29,27],[8,30],[5,28]],c2);r(7,26,21,3,'#fbf6e6');r(7,27,21,1,'#d8cfb8');r(5,2,23,24,c);r(5,2,4,27,c2);r(6,4,2,1,'#ffce3a');r(6,23,2,1,'#ffce3a');r(10,4,16,1,'#ffce3a');r(10,23,16,1,'#ffce3a');r(10,4,1,20,'#ffce3a');r(25,4,1,20,'#ffce3a');r(5,2,23,1,'#ffffff55');f(o)};
Object.assign(BIG,{
 bk_oil:bookPic('#3f6a4a','#28452f',({e,P,r})=>{P([[18,6],[23,15],[13,15]],'#140d1c');e(18,16,5,4.6,'#140d1c');e(16.4,16,1.4,2,'#8a7fa0');r(13,21,10,1,'#140d1c')}),
 bk_time:bookPic('#2f5f9a','#1e3f68',({e,L})=>{e(18,14,7,7,'#f7f3e2');e(18,14,5.6,5.6,'#cfe0ff');L(18,14,18,9.6,1.6,INK);L(18,14,21,16,1.6,'#c9304a')}),
 bk_step:bookPic('#6a4ab0','#43307a',({r,P})=>{for(let i=0;i<3;i++)P([[12+i*4,8],[15+i*4,8],[19+i*4,14],[15+i*4,20],[12+i*4,20],[16+i*4,14]].map(([x,y])=>[x-1,y]),['#a890e8','#d6c8ff','#fff'][i])}),
 bk_heal:bookPic('#f3efe6','#c5bacf',({r})=>{r(15,8,6,13,'#c9304a');r(12,11,12,6,'#c9304a');r(15,8,2,13,'#ff7a8a')}),
 bk_tools:bookPic('#c4551c','#8f3a10',({L,e})=>{L(13,19,22,10,3,'#d3dbe8');e(22.5,9.5,3,3,'#d3dbe8');e(23.6,8.4,1.5,1.5,'#c4551c');e(13,19,2.4,2.4,'#a4adbf');L(13,9,22,19,2.6,'#ffce3a');L(13,9,16,12.4,2.6,'#c9304a')}),
 bk_duck:bookPic('#4fa8c8','#2f7a96',({e,r,P})=>{e(17,17,6,4,'#ffd23c');e(20,11,3.6,3.6,'#ffd23c');P([[23,10],[26,12],[23,13]],'#f0742c');r(20,9,1,2,INK);e(15,17,3,1.6,'#e0a81c')}),
 bk_fire:bookPic('#8a1f33','#5a1424',({P})=>{P([[18,5],[23,13],[22,20],[18,22],[13,20],[12,14],[15,15]],'#ff7a1e');P([[18,11],[21,16],[20,20],[17,21],[15,18]],'#ffd23c');P([[18,16],[19,19],[17,20]],'#fff6c0')}),
 bk_magnet:bookPic('#4a4456','#2a2630',({e,r,hole})=>{e(18,13,7,7,'#c9304a');r(11,13,14,8,'#c9304a');e(18,13,3,3,'#4a4456');r(15,13,6,9,'#4a4456');r(11,18,4,4,'#dfe6f2');r(21,18,4,4,'#dfe6f2')})});
const BOOK={
 oil:{n:'Grease and You',sp:'Grease Slick',cost:35,d:'Leaves a slick that slows monsters right down and wears them away.'},
 time:{n:'Overtime: A Memoir',sp:'Clock Out',cost:60,d:'Everything stops for 3 seconds except you. Bosses only stop for half that.'},
 step:{n:'Shortcuts',sp:'Side Door',cost:25,d:'You vanish and step out further along, with a bang. Nothing can hit you on the way.'},
 heal:{n:'First Aid, Second Edition',sp:'Patch Up',cost:70,d:'Gives you back a third of your health.'},
 tools:{n:'The Flying Toolbox',sp:'Tool Orbit',cost:45,d:'Three wrenches circle you for 8 seconds. They hit monsters and knock shots away.'},
 duck:{n:'Poultry Law',sp:'Quack',cost:50,d:'Turns the three closest monsters into harmless ducks. Bosses just get very annoyed.'},
 fire:{n:'Hot Work Permit',sp:'Torch Fan',cost:35,d:'Throws a fan of fire that goes through everything.'},
 magnet:{n:'Magnets: How They Work',sp:'Big Magnet',cost:40,d:'Drags every monster into one heap and bangs their heads together. Picks up coins too.'}};
for(const k in BOOK)ART['b_bk_'+k]=bigPic(BIG['bk_'+k]);
for(const n of[0,1])ART['quack'+n]=pic(16,15,(r,e)=>{e(7,9+n*.5,6,4,'#ffd23c');e(10,4+n,3.5,3.5,'#ffd23c');r(13,4+n,3,2,'#f0742c');r(10,3+n,1,2,INK);r(3,8+n,5,2,'#e0a81c');r(5,13,2,2,'#f0742c');r(9,13,2,2,'#f0742c')});
CITE.book=['Reading on the job','You learned a spell from a BOOK. The contestants before you used those as pillows.',1];
CITE.quack=['Fowl play','You turned an employee into a duck. HR has asked me to ask you to stop. I will not be asking.',1];
MOVES.push(['bk_time','Spell books','They turn up in loot boxes once you have a class. Learn as many as you like and put one on the gold button. Find the same one again and it gets stronger.']);
const lvOf=k=>(p.books||{})[k]|0,strong=()=>1+.25*(lvOf(p.book)-1);
/* one book in some boxes. the first box after you get a class always has one */
function bookRoll(t){if(!p.cls)return null;const L=Object.keys(BOOK).filter(k=>lvOf(k)<3);if(!L.length)return null;const none=!Object.keys(p.books||{}).length;if(!none&&R()>[.14,.24,.36,.5][t])return null;const nw=L.filter(k=>!lvOf(k));return pick(nw.length&&R()<.75?nw:L)}
function learn(k){p.books??={};p.books[k]=lvOf(k)+1;const first=!p.book;if(first)p.book=k;cite('book');magSet();if(first)G.bookTip=1;return first}
function bookPrize(k){const had=lvOf(k),b=BOOK[k];learn(k);panel(`<h2>You got</h2><div class="prize r2">${img('b_bk_'+k,112)}<b>${b.n}</b><i>${had?`You had this one. Now it is level ${had+1}: stronger.`:'A spell book!'}</i><span>${b.sp}: ${b.d} Costs ${b.cost} mana.</span></div>${p.book!==k?`<p class="hint">On the gold button now: ${BOOK[p.book].sp}</p><button id="eq" class="go">Put this one on the button</button><button id="more">Keep it in the bag</button>`:`<button id="more" class="go">${G.boxes.length?'Next box':'Done'}</button>`}`);
 if($('eq'))$('eq').onclick=()=>{p.book=k;magSet();SFX.open();nextBox()};$('more').onclick=nextBox}
const bookBag=()=>p.cls?`<h3>Spell books</h3><div class="list">${Object.keys(BOOK).filter(lvOf).map(k=>`<button data-b="${k}" aria-pressed="${p.book===k}">${img('b_bk_'+k,58)}<span><b>${BOOK[k].sp}</b><i class="lvl">Level ${lvOf(k)}${lvOf(k)>2?', the most it can be':''}</i><small>${BOOK[k].d} Costs ${BOOK[k].cost} mana.</small></span></button>`).join('')||'<p class="hint">None yet. Try the loot boxes.</p>'}</div>`:'';

/* ---- casting ---- */
let stopT=0;
function readBook(dt){stopT=Math.max(0,stopT-dt);if(G.bookTip&&mode==='play'&&lock<0){G.bookTip=0;radio(document.body.classList.contains('touch')?'A spell book! That\'s your gold button, kid. Swap them round in your bag.':'A spell book! Press R for that one, kid. Swap them round in your bag.')}
  if(!inp.bk)return;inp.bk=false;if(!p.book||p.roll>0)return;const b=BOOK[p.book];if(p.mp<b.cost){SFX.no();word(p.x,p.y-22,'NOT ENOUGH MANA','#8fb4ff');return}
  const no=READ[p.book](strong());if(no){SFX.no();word(p.x,p.y-22,no,'#8fb4ff');return}p.mp-=b.cost;G.spells=(G.spells|0)+1;cite('magic');buzz('big')}
const held3=e=>stopT>(e.boss?1.5:0);
const READ={
 oil(m){const n=near(p.x,p.y,130),x=n?n.x:p.x+Math.cos(p.dir)*50,y=n?n.y:p.y+Math.sin(p.dir)*50;SFX.steam();fx.push({k:'oil',x,y,t:0,l:6,c:0,step(f,dt){f.c+=dt;const go=f.c>=.5;if(go)f.c=0;for(const e of hits(f.x,f.y,40)){e.slip=.15;if(go)hurt(e,power()*.22*m,0,0,'spell')}}})},
 time(m){SFX.gate();SFX.tick();stopT=3+(m-1)*2.6;shake=3;poof(p.x,p.y-6,'#cfe0ff',30,150)},
 step(m){const x=p.x,y=p.y,a=Math.hypot(inp.x,inp.y)>.2?Math.atan2(inp.y,inp.x):p.dir;poof(x,y,'#b8a4ff',14,80);walker={x,y,w:5,h:4};for(let i=0;i<24;i++)moveP(Math.cos(a)*4,Math.sin(a)*4);p.ox=p.x;p.oy=p.y;p.inv=Math.max(p.inv,.6);goat.x=p.x-10;goat.y=p.y+6;SFX.roll();blast(p.x,p.y,40,.8*m)},
 heal(m){if(p.hp>=maxHp())return'YOU ARE FINE';heal(Math.round(maxHp()*(.33+(m-1)*.32)));SFX.heal();poof(p.x,p.y-8,'#7fe0a0',22)},
 tools(m){fx=fx.filter(f=>f.k!=='orbit');SFX.goat&&SFX.open();fx.push({k:'orbit',x:p.x,y:p.y,t:0,l:8,step(f){f.x=p.x;f.y=p.y-3;for(let i=0;i<3;i++){const a=f.t*5+i*2.094,x=f.x+Math.cos(a)*34,y=f.y+Math.sin(a)*28;for(const e of hits(x,y,6))if((e.orb||0)<tm){e.orb=tm+.4;hurt(e,power()*.42*m,Math.atan2(e.y-p.y,e.x-p.x),130,'spell')}for(const b of shots)if(!b.mine&&Math.hypot(b.x-x,b.y-y)<13){b.l=0;poof(b.x,b.y,'#fff',3)}}}})},
 duck(m){const T=live().filter(e=>!e.quack&&dist(e,p)<200&&e.k!=='dummy').sort((a,b)=>dist(a,p)-dist(b,p)).slice(0,2+Math.round(m*1.3));if(!T.length)return'NOBODY TO QUACK';SFX.goat();for(const e of T){poof(e.x,e.y-4,'#ffd23c',16,90);if(e.boss){hurt(e,power()*1.4*m,0,0,'spell');daze(e,1);word(e.x,e.y-34,'QUACK?','#ffd23c');continue}Object.assign(e,{quack:1,k0:e.k,k:'quack',hp:1,max:1,dmg:0,hop:0,fly:0,st:'',shut:0,wait:0,stun:0,ai:'quack'});word(e.x,e.y-20,'QUACK','#ffd23c')}cite('quack')},
 fire(m){const n=near(p.x,p.y,170),a=n?Math.atan2(n.y-4-p.y,n.x-p.x):p.dir;SFX.steam();SFX.boom();shake=3;for(let i=-3;i<=3;i++){const q=a+i*.17;shots.push({x:p.x+Math.cos(q)*8,y:p.y-4+Math.sin(q)*8,vx:Math.cos(q)*235,vy:Math.sin(q)*235,l:.78,mine:1,d:power()*.75*m,pierce:1,hit:[],k:'fire',spell:1})}},
 magnet(m){const T=live();const a=p.dir,x=p.x+Math.cos(a)*42,y=p.y+Math.sin(a)*34;SFX.level();for(const d of drops)if(['coin','heart'].includes(d.k)&&Math.hypot(d.x-p.x,d.y-p.y)<230){d.x=p.x+(R()-.5)*20;d.y=p.y+(R()-.5)*20;d.l=1}
  if(!T.length)return drops.length?undefined:'NOTHING TO PULL';fx.push({k:'magnet',x,y,t:0,l:.75,step(f,dt){for(const e of live())if(!e.boss&&Math.hypot(e.x-f.x,e.y-f.y)<230){const q=Math.hypot(f.x-e.x,f.y-e.y)||1,v=Math.min(q,260*dt);e.stun=Math.max(e.stun||0,.15);if(q>7)move(e,(f.x-e.x)/q*v,(f.y-e.y)/q*v)}if(f.t>.62&&!f.hit){f.hit=1;blast(f.x,f.y,46,1.1*m)}}})}};
function quackStep(e,dt){e.t+=dt;e.f+=dt;e.flash=Math.max(0,e.flash-dt);if(!(e.qt>0)){e.qt=.6+R();e.qa=R()*6.3}e.qt-=dt;e.vx*=.86;e.vy*=.86;move(e,(Math.cos(e.qa)*26+e.vx)*dt,(Math.sin(e.qa)*26+e.vy)*dt);e.face=Math.cos(e.qa)<0?-1:1}
/* ---- drawing ---- */
function drawBooks(){for(const f of fx){const x=Math.round(f.x),y=Math.round(f.y),k=f.t/f.l;
  if(f.k==='orbit')for(let i=0;i<3;i++){const a=f.t*5+i*2.094;X.save();X.translate(Math.round(x+Math.cos(a)*34),Math.round(y+Math.sin(a)*28));X.rotate(f.t*12);X.globalAlpha=k>.88&&(tm*12|0)%2?.3:1;X.drawImage(ART.i_wrench,-7,-7,14,14);X.restore()}
  if(f.k==='magnet'){X.strokeStyle='#ff8a9a';X.globalAlpha=.7;X.lineWidth=2;for(let i=0;i<3;i++){const r=((1-(f.t*2.2+i/3)%1)*80);X.beginPath();X.ellipse(x,y,Math.max(1,r),Math.max(1,r*.8),0,0,6.3);X.stroke()}X.globalAlpha=1}}
 if(stopT>0){X.fillStyle='#6f9aff26';X.fillRect(cam.x-20,cam.y-20,VW+40,VH+40);for(const e of ents)if(held3(e)&&!e.dead){X.fillStyle='#fff';X.fillRect(Math.round(e.x)-1,Math.round(e.y-(e.boss?38:20)),1,5);X.fillRect(Math.round(e.x)+1,Math.round(e.y-(e.boss?38:20)),1,5)}}}
function drawOil(){for(const f of fx)if(f.k==='oil'){const k=Math.min(1,f.t*5)*Math.min(1,(f.l-f.t)*2);X.globalAlpha=.85;X.fillStyle='#1a1424';X.beginPath();X.ellipse(Math.round(f.x),Math.round(f.y+5),Math.max(1,42*k),Math.max(1,30*k),0,0,6.3);X.fill();X.fillStyle='#4a3f6a';X.beginPath();X.ellipse(Math.round(f.x-10*k),Math.round(f.y-2*k),Math.max(1,14*k),Math.max(1,5*k),-.3,0,6.3);X.fill();X.fillStyle='#6fb0a0';X.fillRect(Math.round(f.x+12*k),Math.round(f.y+10*k),Math.round(9*k),2);X.globalAlpha=1}}
