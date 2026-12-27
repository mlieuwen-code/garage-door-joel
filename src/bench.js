/* ---------- the workbench, the writing desk and the practice range, all in the safe room ----------
   scrap comes from crates, bosses and taking gear apart. it pays for everything on the bench */
Object.assign(BIG,{
 scrap:({P,r,e,L})=>{P([[2,20],[9,13],[15,18],[8,27]],'#8894a8');P([[2,20],[9,13],[11,15],[4,22]],'#dfe6f2');e(21,20,8,8,'#c98a4a');for(let i=0;i<8;i++){const a=i*.785;e(21+Math.cos(a)*8,20+Math.sin(a)*8,2,2,'#c98a4a')}e(21,20,5,5,'#e8b070');e(21,20,2.8,2.8,'#5a3620');L(5,8,16,4,3,'#a4adbf');L(5,7.4,16,3.4,1,'#fff');e(4.6,8.4,2.8,2.8,'#a4adbf');e(4.6,8.4,1.1,1.1,INK);r(20,5,4,7,'#c9304a');r(20,5,1,7,'#ff8a9a');r(19,3,6,3,'#8894a8')},
 bench:({r,e,L,P})=>{r(1,17,30,5,'#a8683a');r(1,17,30,1,'#d99a62');r(1,21,30,1,'#6e4022');r(3,22,3,9,'#7a4a2a');r(26,22,3,9,'#7a4a2a');r(6,26,20,2,'#5a3620');r(4,10,8,7,'#5d6678');r(4,10,8,2,'#a4adbf');r(2,12,3,3,'#8894a8');r(12,12,2,5,'#c9304a');L(17,16,24,5,3,'#a86f3c');P([[20,3],[29,7],[27,11],[18,7]],'#8894a8');P([[20,3],[29,7],[28.4,8],[19.4,4]],'#dfe6f2')},
 target:({e,r})=>{r(14,22,4,10,'#7a4a2a');r(8,29,16,3,'#5a3620');e(16,13,13,13,'#fbf6e6');e(16,13,11,11,'#c9304a');e(16,13,8,8,'#fbf6e6');e(16,13,5,5,'#c9304a');e(16,13,2,2,'#ffce3a');r(20,6,6,1,'#8894a8');r(19,6,2,2,INK)},
 quill:({P,L,r,e})=>{r(3,15,18,15,'#fbf6e6');r(3,15,18,2,'#d8cfb8');for(let i=0;i<4;i++)r(6,19+i*3,i%2?8:12,1,'#a9a3b8');P([[30,1],[31,6],[22,18],[17,22],[19,13],[24,5]],'#8f7ae8');P([[30,1],[24,5],[19,13],[18,19]],'#c9bbff');L(29,3,14,25,1.2,'#4a3a90');e(26,27,5,4,'#2a2140');r(23,21,6,3,'#2a2140');r(24,21,4,1,'#6a5aa8')},
 m_nails:({L})=>{for(const[a,b,c,d]of[[5,27,12,5],[14,29,18,4],[25,28,25,5]]){L(a,b,c,d,2.6,'#a4adbf');L(a,b,c,d,1,'#fff');L(c-3.4,d,c+3.4,d,2.6,'#5d6678')}},
 m_flare:({D,P,e})=>{D(-19,-4,24,8,'#c9304a');D(-19,-4,24,2.4,'#ff8a9a');D(-12,-4,4,8,'#fbf6e6');D(5,-3,3,6,'#5a1424');P([[21,12],[18,6],[23,8],[24,0],[27,7],[32,5],[28,12],[25,15]],'#ff7a1e');P([[22,11],[23,6],[25,9],[29,7],[25,13]],'#ffd23c');e(23.6,10.6,1.6,1.6,'#fff')},
 m_ice:({r,P,L})=>{r(4,6,24,22,'#6fb8e8');r(4,6,24,5,'#cfeeff');r(4,24,24,4,'#3f86b8');r(7,3,18,4,'#dfe6f2');for(let i=0;i<3;i++){const a=i*1.047;L(16-Math.cos(a)*7,18-Math.sin(a)*7,16+Math.cos(a)*7,18+Math.sin(a)*7,2,'#fff')}},
 m_zap:({r,P})=>{r(4,9,24,20,'#2f3a4a');r(4,9,24,6,'#c98a1c');r(7,5,5,4,'#a4adbf');r(20,5,5,4,'#a4adbf');r(8,11,3,1,'#fff');r(21,11,3,1,'#fff');r(22,10,1,3,'#fff');P([[17,14],[10,22],[15,22],[13,28],[22,20],[17,20],[20,14]],'#ffe66b')},
 m_spring:({L,r})=>{r(5,2,22,4,'#8894a8');r(5,2,22,1,'#fff');r(5,27,22,4,'#8894a8');for(let i=0;i<5;i++){L(8,24-i*4,24,22-i*4,3,'#c5cbd8');L(9,23.6-i*4,22,22-i*4,1,'#fff')}},
 m_bell:({e,r,P})=>{r(6,1,20,5,'#8a4a2a');r(6,1,20,1,'#c47a4a');r(14,5,4,3,'#8a6a10');P([[11,8],[21,8],[27,25],[5,25]],'#ffce3a');P([[11,8],[14,8],[11,25],[5,25]],'#fff0a8');P([[19,8],[21,8],[27,25],[22,25]],'#c98a1c');r(4,24,24,3,'#e0a020');e(16,29,2.8,2.4,'#7a5a10')},
 launcher:({D,L,r,P,e})=>{P([[5,19],[12,19],[10,31],[2,31]],'#c79a1c');P([[5,20],[8,20],[6,30],[3,30]],'#ffd23c');r(2,10,17,10,'#ffd23c');r(2,10,17,2,'#fff3b0');r(2,18,17,2,'#c79a1c');r(5,13,8,3,'#2a2630');r(18,12,6,5,'#a86f3c');r(18,12,6,1,'#e0a86a');P([[23,11],[31,5],[31,24],[23,18]],'#c9304a');P([[23,11],[31,5],[31,9],[23,13]],'#ff8a9a');r(30,5,2,19,'#7f1c30');r(12,20,2,4,'#c9304a')},
 doorbat:({D,L})=>{D(-20,-2.4,16,4.8,'#8c5930');D(-20,-2.4,16,1.6,'#c98a4a');for(const u of[-18,-15,-12])D(u,-2.8,1.4,5.6,'#3a2a20');D(-5,-8,25,16,'#e9e2d0');D(-5,-8,25,3,'#fff');D(-5,5.6,25,2.4,'#a89c80');for(const u of[1,7,13])D(u,-8,1.2,16,'#a89c80');for(const u of[-3,3,9,15])D(u,-4,2.8,7,'#6fc6ff');D(-7,-4,3,8,'#c9304a')},
 longgrind:({D,e,L})=>{D(-20,-2,28,4,'#ffd23c');D(-20,-2,28,1.4,'#fff3b0');for(const u of[-16,-9,-2])D(u,-2,3,4,'#2a2630');D(5,-3.4,7,6.8,'#2f8f8a');D(5,-3.4,7,2,'#7be0d0');e(25,8,7,7,'#a4adbf');e(25,8,5.4,5.4,'#dfe6f2');e(25,8,2.2,2.2,'#4a5368');for(const[x,y]of[[15,3],[13,6],[17,1],[29,17],[31,19]])D((x-y)*.7071,(x+y-32)*.7071,2,2,'#ff9a3c')},
 goatr:({r,e,L,P})=>{r(8,10,16,21,'#3a3448');r(8,10,3,21,'#5c5470');r(11,18,10,4,'#c9304a');r(11,18,10,1,'#ff8a9a');for(let i=0;i<3;i++)for(let j=0;j<2;j++)r(11+i*4,24+j*3,2,2,j?'#5cf2c2':'#ffd23c');e(16,13,4.5,3.4,'#fff');r(14,12,1,2,INK);r(17,12,1,2,INK);L(12,10,7,2,2.4,'#c8a86a');L(20,10,25,2,2.4,'#c8a86a');e(6.4,2,1.8,1.8,'#ff5470');e(25.6,2,1.8,1.8,'#ff5470')}});
for(const k of['scrap','bench','target','quill','m_nails','m_flare','m_ice','m_zap','m_spring','m_bell','launcher','doorbat','longgrind','goatr'])ART['b_'+k]=bigPic(BIG[k]);
ART.scrap=pic(11,10,(r,e)=>{e(5.5,5,4,4,'#c98a4a');r(5,0,1,10,'#c98a4a');r(0,4,11,2,'#c98a4a');r(3,2,4,2,'#ffd6a0');r(4,4,3,2,'#5a3620')});
ART.bench=pic(32,26,(r,e)=>{r(0,11,32,5,'#a8683a');r(0,11,32,1,'#d99a62');r(0,15,32,1,'#6e4022');r(1,16,3,10,'#7a4a2a');r(28,16,3,10,'#7a4a2a');r(4,20,24,2,'#5a3620');r(7,16,18,4,'#8f5630');r(14,17,4,1,'#ffce3a');r(2,5,7,6,'#5d6678');r(2,5,7,2,'#a4adbf');r(9,7,2,4,'#c9304a');r(13,9,7,2,'#fbf6e6');r(14,8,5,1,'#d8cfb8');r(18,3,2,7,'#8f7ae8');r(19,1,2,4,'#c9bbff');r(24,2,2,9,'#6a607c');r(21,0,7,4,'#5cf2c2');r(22,4,5,1,'#fff6b0');r(8,22,6,4,'#8894a8');r(16,23,5,3,'#c9304a')});
ART.target=pic(20,28,(r,e)=>{r(9,17,3,10,'#7a4a2a');r(5,25,11,3,'#5a3620');e(10,9.5,9.5,9.5,'#fbf6e6');e(10,9.5,7.5,7.5,'#c9304a');e(10,9.5,5.2,5.2,'#fbf6e6');e(10,9.5,3,3,'#c9304a');r(9,9,2,2,'#ffce3a')});
ART.post=pic(24,24,r=>{r(10,14,4,10,'#7a4a2a');r(0,1,24,14,'#c9304a');r(1,2,22,1,'#ff8a9a');const G={S:[7,4,7,1,7],T:[7,2,2,2,2],O:[7,5,5,5,7],P:[7,5,7,4,4]};[...'STOP'].forEach((c,i)=>G[c].forEach((b,j)=>{for(let n=0;n<3;n++)if(b>>(2-n)&1)r(4+i*4+n,6+j,1,1,'#fff')}))});

/* things you can only make here */
GEAR.push(
 {s:'weapon',n:'Plunger launcher',d:'Fires plungers. They come back. Nobody has asked how. Gets stronger each floor, up to floor 4.',i:'launcher',q:3,f:99,dmg:20,rate:.3,shot:1,kb:90,leech:1,sk:'plunge'},
 {s:'weapon',n:'The Door Bat',d:'A garage door on a stick. You have become what you install. Gets stronger each floor, up to floor 4.',i:'doorbat',q:3,f:99,dmg:36,rate:.56,reach:34,kb:420},
 {s:'weapon',n:'Grinder on a pole',d:'All the danger of a grinder, from a polite distance. Gets stronger each floor, up to floor 4.',i:'longgrind',q:3,f:99,dmg:11,rate:.15,reach:30,kb:50},
 {s:'trinket',n:'Goat remote',d:'It has one button. The goat says it does nothing. The goat is lying.',i:'goatr',q:3,f:99,goat:.6,crit:.1,dash:.2});
for(const g of GEAR)if(g.f===99&&g.s==='weapon')ART['h_'+g.i]=heldPic(g.i);
POCKET.goatr=(r,d,x,y)=>{r(x,y-1,3,5,'#3a3448');r(x-1,y-3,1,2,'#c8a86a');r(x+3,y-3,1,2,'#c8a86a');r(x+1,y+1,1,1,'#ff5470')};
const gid=i=>GEAR.findIndex(g=>g.i===i);
const PLANS=[['launcher',['nailgun','plunger'],8],['doorbat',['rail','spring'],8],['longgrind',['grinder','arm'],8],['goatr',['remote','hay'],8]];

/* ---- gear with work done on it. the plain list never changes, so old saves are fine ---- */
const MOD={
 nails:{n:'Nails, lots of them',d:'15% more critical hits'},
 flare:{n:'Road flare',d:'Sets monsters on fire for 3 seconds'},
 ice:{n:'Freezer pack',d:'Often slows monsters to a crawl'},
 zap:{n:'Truck battery',d:'Often jumps to a second monster'},
 spring:{n:'Garage spring',d:'Shoves twice as far and sometimes stuns'},
 bell:{n:'Goat bell',d:'Every hit brings the goat back sooner'}},MODCOST=10,upOf=i=>(p.up||{})[i]|0,modOf=i=>(p.mods||{})[i];
const made={};
/* homemade weapons can be built early, so they start modest and get stronger each floor until the fourth */
const homeF=g=>g&&g.f===99&&g.s==='weapon'?clamp(typeof G!=='undefined'&&G&&G.floor||1,1,4):0;
function GE(i,l=upOf(i),m=modOf(i)){let g=GEAR[i];const hf=homeF(g);if(!g||!l&&!m&&!hf)return g;const key=i+'.'+l+'.'+(m||'')+'.'+hf;if(made[key])return made[key];
  if(hf)g={...g,dmg:Math.round(g.dmg*(1+.28*(hf-1))/1.56*2)/2};const o={...g,n:g.n+(l?` +${l}`:''),mod:m,lv:l};
  if(l){if(g.s==='weapon')o.dmg=Math.round(g.dmg*(1+.12*l)*10)/10;else{for(const k of['hp','dmg','reach','sp','glow'])if(g[k])o[k]=Math.ceil(g[k]*(1+.2*l));for(const k of['rate','crit','view','goat','dash'])if(g[k])o[k]=Math.round(g[k]*(1+.2*l)*1000)/1000;if(g.def)o.def=g.def+Math.ceil(l*g.def*.3);o.hp=(o.hp||0)+6*l}}
  if(m==='nails')o.crit=(g.crit||0)+.15;if(m==='spring')o.kb=g.kb*2;return made[key]=o}
/* the part you bolted on shows in the corner of the picture, and as a coloured bit on the one in his hand */
const MODC={nails:'#dfe6f2',flare:'#ff7a1e',ice:'#9fdcff',zap:'#ffe66b',spring:'#c5cbd8',bell:'#ffce3a'};
function artOf(g){const k='b_'+g.i;if(!g.mod)return k;const n=k+'~'+g.mod;if(!ART[n]){const c=document.createElement('canvas'),a=ART[k],b=ART['b_m_'+g.mod];c.width=a.width;c.height=a.height;const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(a,0,0);x.drawImage(b,a.width-17,a.height-17,17,17);ART[n]=c}return n}
function heldOf(w){const k='h_'+w.i;if(!w.mod)return ART[k];const n=k+'~'+w.mod;if(!ART[n]){const c=document.createElement('canvas'),a=ART[k];c.width=a.width;c.height=a.height;const x=c.getContext('2d');x.drawImage(a,0,0);x.fillStyle=INK;x.fillRect(8,3,5,5);x.fillStyle=MODC[w.mod];x.fillRect(9,4,3,3);x.fillStyle='#fff';x.fillRect(9,4,1,1);ART[n]=c}return ART[n]}
/* what the part does when a hit lands. quick weapons set it off less often, so it's fair on slow ones */
function modHit(e,ang){const w=wpn(),m=w.mod;if(!m)return;const go=R()<Math.min(1,w.rate*1.7);
  if(m==='flare')burn(e,dmgOf()*.2);
  else if(m==='ice'&&go){e.slip=Math.max(e.slip||0,e.boss?.5:1.4);poof(e.x,e.y-4,'#9fdcff',4)}
  else if(m==='zap'&&go){const o=live().filter(o=>o!==e&&dist(o,e)<95).sort((a,b)=>dist(a,e)-dist(b,e))[0];if(o){fx.push({k:'zap',x:e.x,y:e.y-6,x2:o.x,y2:o.y-4,t:0,l:.16});hurt(o,dmgOf()*.5,ang,40,'spell')}}
  else if(m==='spring'&&go&&R()<.35)daze(e,.8);
  else if(m==='bell'&&p.gcd>0)p.gcd=Math.max(0,p.gcd-w.rate*.7)}
const burn=(e,d)=>{e.burn=3;e.bd=Math.max(e.bd||0,d);e.bt??=0};
function burnStep(dt){for(const e of ents)if(e.burn>0&&!e.dead){e.burn-=dt;e.bt+=dt;if(R()<.3)bits.push({x:e.x+(R()-.5)*e.w*2,y:e.y-4,vx:0,vy:-30,t:.35,c:R()<.5?'#ff7a1e':'#ffd23c',z:2});if(e.bt>=.5){e.bt=0;hurt(e,e.bd,0,0,'spell')}if(e.burn<=0)e.bd=0}}

/* ---- menus on the bench ---- */
CITE.bench=['Arts and crafts','You improved a weapon with GLUE and HOPE. It is now worth four dollars more.',1];
CITE.author=['Published author','You wrote your own spell. The reviews are in. The reviews are screaming.',2];
CITE.range=['Practice makes adequate','You hit a sign that cannot hit back. The sign is asking for a rematch.',0];
MOVES.push(['bench','Workbench','In the safe room. Use scrap to make gear stronger, bolt things onto weapons and build new ones. Scrap comes from crates, bosses and taking old gear apart. Once you have a class, you can write your own spell there too.'],['target','Practice range','The bullseye in the safe room. Try weapons and spells on targets, or on copies of monsters you have met. Nothing can hurt you, and you get free mana.']);
const scrap=()=>p.scrap|0,pay=n=>{p.scrap=scrap()-n},scrapLine=()=>`<p class="gold">${img('b_scrap',30)} ${scrap()} scrap</p>`;
/* a list with a way back at the top. each row is [picture, name, small print, price or note, what it does, faded] */
function listUp(t,sub,rows,back,bt='Back to the bench',y=0){mode='menu';panel(`<h2>${t}</h2>${scrapLine()}<p class="hint">${sub}</p><div class="list">${rows.map((r,i)=>`<button data-i="${i}" class="${r[5]?'poor':''}">${r[0]}<span><b>${r[1]}</b><small>${r[2]}</small></span>${r[3]!==undefined?`<em>${r[3]}</em>`:''}</button>`).join('')}</div><button id="close" class="go" data-top="1">${bt}</button>`);
  $('pin').scrollTop=y;$('close').onclick=()=>{SFX.tap();back()};$('pin').querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{SFX.tap();rows[b.dataset.i][4](here())})}
function bench(){mode='menu';if(!G.benchTold){G.benchTold=1;p.scrap=scrap()+8;$('panel').hidden=true;return talk([say('toad','That\'s my old workbench, kid. I was a contestant once. I got as far as a birdhouse.'),say('hero','A bench. A vise. A drawer full of the wrong screws. I\'m home.'),say('toad','Take apart the junk you don\'t want and you get scrap. Scrap fixes up the junk you do. Here\'s eight bits to start you off.'),say('goat','I have eaten four of them. It was twelve.')],()=>setTimeout(bench,0))}
  listUp('Workbench','Dennis says the left drawer bites.',[
   [img('b_m_spring',50),'Make gear stronger','Up to +3 on anything you own',undefined,()=>tuneList()],
   [img('b_m_flare',50),'Bolt something on','One part for each weapon: fire, ice, sparks and more',undefined,()=>boltList()],
   [img('b_doorbat',50),'Blueprints','Four things you can\'t find anywhere else',undefined,()=>planList()],
   [img('b_scrap',50),'Take gear apart','Turns what you don\'t use into scrap',undefined,()=>stripList()],
   [img('b_quill',50),'Write a spell',p.cls?p.own?`Yours: ${BOOK.own.sp}`:'Pick a shape, an ingredient and a twist':'You need a class first. Get through P2',undefined,()=>p.cls?desk():(SFX.no(),bench()),!p.cls],
   [img('b_target',50),'Practice range','Go and hit something that doesn\'t mind',undefined,()=>rangeMenu(bench,'Back to the bench')]],()=>{closePanel();checkpoint()},'Back to the safe room')}
const ownList=()=>[...new Set(p.bag)].sort((a,b)=>(p.gear[GEAR[b].s]===b)-(p.gear[GEAR[a].s]===a)||GEAR[b].q-GEAR[a].q),wornI=i=>p.gear[GEAR[i].s]===i||p.cls==='tools'&&p.off===i;
const tuneCost=(i,l=upOf(i))=>[4,8,14][l]+(l+2)*GEAR[i].q;
function tuneList(y=0){listUp('Make gear stronger','What you\'re using is at the top.',ownList().map(i=>{const l=upOf(i),c=tuneCost(i);return[icon(GE(i),54),GE(i).n+rareTag(GE(i)),l>2?'As good as it gets':(wornI(i)?'In use. ':'')+nums(GE(i)),l>2?'Max':c,q=>tuneCard(i,q),l>2||scrap()<c]}),bench,undefined,y)}
/* now and after, side by side */
function nowThen(a,b){const A=gearRows(a),B=gearRows(b);return B.map(([n,v])=>{const o=A.find(r=>r[0]===n);return[n,o&&o[1]!==v?`${o[1]}, then ${v}`:v,o&&o[1]===v?0:1]})}
function tuneCard(i,y,msg){const l=upOf(i),g=GE(i),c=tuneCost(i),top=l>2;cardUp({...gearCard(g),kind:'Workbench',rank:`${img('b_scrap',18)} ${scrap()}`,rows:top?gearRows(g):nowThen(g,GE(i,l+1)),note:msg||(top?'That\'s as good as it gets.':scrap()<c?`You need ${c-scrap()} more scrap.`:`This makes it +${l+1}.`),back:()=>tuneList(y),backText:'Back to the list',btns:top?[]:[{t:`Make it +${l+1} for ${c} scrap`,go:scrap()>=c,off:scrap()<c,f:()=>{const h=maxHp();pay(c);(p.up??={})[i]=l+1;p.hp=Math.min(maxHp(),p.hp+Math.max(0,maxHp()-h));SFX.level();SFX.smash();buzz('hit');cite('bench');atkPic();checkpoint();tuneCard(i,y,pick(['Solid. Probably.','That will hold. Do not lick it.','It only took nine screws. Four were left over.']))}}]})}
function boltList(y=0){listUp('Bolt something on','Pick a weapon.',ownList().filter(i=>GEAR[i].s==='weapon').map(i=>[icon(GE(i),54),GE(i).n+rareTag(GE(i)),modOf(i)?`${MOD[modOf(i)].n}: ${MOD[modOf(i)].d}`:(wornI(i)?'In use. ':'')+'Nothing bolted on',undefined,()=>partList(i)]),bench,undefined,y)}
function partList(i,y=0){listUp(GE(i).n,modOf(i)?'A new part replaces the old one.':'One part fits. You can swap it later.',Object.keys(MOD).map(k=>[img('b_m_'+k,50),MOD[k].n,MOD[k].d,modOf(i)===k?'On':MODCOST,q=>partCard(i,k,q),scrap()<MODCOST&&modOf(i)!==k]),()=>boltList(),'Back to the weapons',y)}
function partCard(i,k,y){const on=modOf(i)===k,g=GE(i,upOf(i),k),poor=scrap()<MODCOST;cardUp({kind:'Part',rank:`${img('b_scrap',18)} ${scrap()}`,r:1,pic:icon(g,128),name:MOD[k].n,joke:'',rows:gearRows(g).slice(0,3).map(r=>[r[0],r[1]]),tags:[MOD[k].d,`On your ${GEAR[i].n}`],note:on?'This is on it now.':poor?`You need ${MODCOST-scrap()} more scrap.`:'',back:()=>partList(i,y),backText:'Back to the parts',btns:[...(on?[]:[{t:`Bolt it on for ${MODCOST} scrap`,go:!poor,off:poor,f:()=>{pay(MODCOST);(p.mods??={})[i]=k;SFX.smash();SFX.open();buzz('hit');cite('bench');atkPic();checkpoint();partCard(i,k,y)}}]),{t:'Try it on the range',f:()=>tryOut({mods:{...p.mods,[i]:k},gear:{...p.gear,weapon:i}},()=>partCard(i,k,y))}]})}
/* taking things apart: more for better gear, and half of what you put in comes back */
const stripFor=i=>{let n=[2,4,8,14][GEAR[i].q];for(let l=0;l<upOf(i);l++)n+=tuneCost(i,l)/2;if(modOf(i))n+=MODCOST/2;return Math.floor(n)};
function strip(i){p.bag=p.bag.filter(b=>b!==i);if(wornI(i))p.gear[GEAR[i].s]=GEAR[i].s==='weapon'?0:-1;if(p.up)delete p.up[i];if(p.mods)delete p.mods[i];p.hp=Math.min(p.hp,maxHp())}
function stripList(y=0,msg){const L=ownList().filter(i=>i&&!wornI(i)).reverse();listUp('Take gear apart',msg||(L.length?'Not what you\'re using. That\'s safe.':'You\'re using everything you own. Open some boxes.'),L.map(i=>[icon(GE(i),54),GE(i).n+rareTag(GE(i)),nums(GE(i)),'+'+stripFor(i),q=>{const n=stripFor(i);cardUp({...gearCard(GE(i)),note:'It\'s gone for good if you do this.',back:()=>stripList(q),backText:'Keep it',btns:[{t:`Take it apart for ${n} scrap`,go:1,f:()=>{p.scrap=scrap()+n;strip(i);SFX.smash();buzz('hit');checkpoint();stripList(q,`${GEAR[i].n}: now ${n} bits of scrap.`)}}]})}]),bench,undefined,y)}
/* blueprints: two particular things and some scrap make something new */
function planList(){listUp('Blueprints','Each one uses up two things you own.',PLANS.map(([k,need,c])=>{const i=gid(k),g=GEAR[i],own=p.bag.includes(i),ok=need.every(n=>p.bag.includes(gid(n)));return[icon(g,54),g.n,own?'Built':need.map(n=>GEAR[gid(n)].n).join(' + '),own?'Yours':c,()=>planCard(k),!own&&(!ok||scrap()<c)]}),bench)}
function planCard(k){const[,need,c]=PLANS.find(q=>q[0]===k),i=gid(k),own=p.bag.includes(i),miss=need.filter(n=>!p.bag.includes(gid(n))),ok=!own&&!miss.length&&scrap()>=c;
  cardUp({...gearCard(GE(i)),kind:'Blueprint',rows:[...gearRows(GE(i)),...(own?[]:need.map(n=>[GEAR[gid(n)].n,p.bag.includes(gid(n))?'Got it':'Not found yet']))],note:own?'You built this one.':miss.length?`You still need: ${miss.map(n=>GEAR[gid(n)].n).join(' and ')}.`:scrap()<c?`You need ${c-scrap()} more scrap.`:'This uses up both of those.',back:planList,backText:'Back to the blueprints',btns:own?[]:[{t:`Build it for ${c} scrap`,go:ok,off:!ok,f:()=>{pay(c);for(const n of need)strip(gid(n));p.bag.push(i);SFX.box();SFX.level();buzz('big');cite('bench');equip(i);checkpoint();cardUp({...gearCard(GE(i)),note:`You built it, and it's ${GEAR[i].s==='weapon'?'in your hand':'in your pocket'}.`,back:planList,backText:'Back to the blueprints'})}},...(GEAR[i].s==='weapon'?[{t:'Try it on the range',f:()=>tryOut({gear:{...p.gear,weapon:i}},()=>planCard(k))}]:[])]})}

/* ---------- write your own spell: a shape, what it's made of and a twist. it goes on the gold button like any book ---------- */
const SHAPE={bolt:{n:'Bolt',d:'Three quick shots at the closest monster',c:30},fan:{n:'Fan',d:'A wide spray that goes through things',c:35},ring:{n:'Circle',d:'Bursts out all around you',c:40},rain:{n:'Drizzle',d:'Drops on up to five monsters',c:45},puddle:{n:'Puddle',d:'Sits there for 5 seconds, being unpleasant',c:35}};
const STUFF={fire:{n:'Fire',a:'Flaming',d:'keeps burning them',c:['#d23c1e','#ffd23c','#8a1f33'],m:.8},ice:{n:'Ice',a:'Frozen',d:'slows them right down',c:['#4f9ad0','#d6f4ff','#2f5f9a'],m:.95},zap:{n:'Sparks',a:'Live-Wire',d:'jumps to a second monster',c:['#6a4aff','#fff6b0','#4a3a90'],m:.8},goat:{n:'Goat',a:'Goat-Powered',d:'stuns and shoves them',c:['#a4865a','#ffffff','#6a5a3a'],m:.9},soup:{n:'Soup',a:'Soup-Based',d:'heals you a little for each hit',c:['#c98a1c','#ffe6a0','#8a4a1e'],m:.8}};
const TWIST={big:{n:'Bigger',a:'of Unusual Size',d:'covers a third more ground',c:10},twice:{n:'Twice',a:'(Twice)',d:'goes off again, a bit weaker',c:20},cheap:{n:'Cheap',a:'on a Budget',d:'costs less, hits a bit softer',c:-15},loud:{n:'Showy',a:'with Jazz Hands',d:'hits harder, and viewers love it',c:8}};
const spName=o=>`${STUFF[o.k].a} ${SHAPE[o.s].n} ${TWIST[o.t].a}`,spCost=o=>SHAPE[o.s].c+TWIST[o.t].c,spWhat=o=>`${SHAPE[o.s].d}. It ${STUFF[o.k].d}, and ${TWIST[o.t].d}.`;
/* it's hidden from the list of books you can find, but everything that looks up a book by name can see it */
Object.defineProperty(BOOK,'own',{enumerable:false,value:{n:'Joel\'s own notebook',get sp(){return p.own?spName(p.own):'Your own spell'},get cost(){return p.own?spCost(p.own):40},get d(){return p.own?spWhat(p.own):''}}});
const MULT={bolt:1.05,fan:.62,ring:1.25,rain:1,puddle:.16};
const spDmg=(o,m)=>power()*MULT[o.s]*STUFF[o.k].m*(o.t==='cheap'?.85:o.t==='loud'?1.15:1)*m;
SPELLN.own=m=>{const o=p.own;return[[{bolt:'Damage a shot',fan:'Damage a shot',ring:'Damage',rain:'Damage a drop',puddle:'Damage, twice a second'}[o.s],Math.round(spDmg(o,m))]]};
const ownPic=o=>{const n='own_'+o.s+o.k,c=STUFF[o.k].c;if(!ART[n])ART[n]=bigPic(bookPic(c[0],c[2],({e,L,P,r})=>{const w=c[1];if(o.s==='bolt')for(let i=0;i<3;i++)L(12,19-i*4,23,16-i*4,2.2,w);if(o.s==='fan')for(let i=-2;i<3;i++)L(13,14,23-Math.abs(i),14+i*4,1.8,w);if(o.s==='ring'){e(18,14,7,7,w);e(18,14,4.6,4.6,c[0]);e(18,14,1.8,1.8,w)}if(o.s==='rain')for(const[x,y]of[[13,8],[18,11],[23,7],[14,16],[21,17]])L(x,y,x-1,y+3.6,2,w);if(o.s==='puddle'){e(18,17,7.4,3.6,w);e(16,16,2.6,1.2,c[0]);L(18,6,18,10,2,w)}}));return n};
const ownArt=()=>{if(p&&p.own)ART.b_bk_own=ART[ownPic(p.own)]};
function kindHit(o,e,d,a,st){if(o.t==='loud'&&!range)addView(25);
  if(o.k==='fire')burn(e,d*.16);else if(o.k==='ice'){e.slip=Math.max(e.slip||0,e.boss?.7:2.2);poof(e.x,e.y-4,'#d6f4ff',4)}
  else if(o.k==='zap'){const q=live().filter(q=>q!==e&&dist(q,e)<100).sort((a,b)=>dist(a,e)-dist(b,e))[0];if(q){fx.push({k:'zap',x:e.x,y:e.y-6,x2:q.x,y2:q.y-4,t:0,l:.18});hurt(q,d*.5,a,30,'spell')}}
  else if(o.k==='goat')daze(e,o.s==='puddle'?.25:1);else if(o.k==='soup'&&st.h<6){st.h++;heal(Math.max(1,Math.round(maxHp()*.02)))}}
function castOwn(o,m){const n=near(p.x,p.y,190),z=o.t==='big'?1.35:1,d=spDmg(o,m),c=STUFF[o.k].c,a=n?Math.atan2(n.y-4-p.y,n.x-p.x):p.dir,st={h:0},kb=o.k==='goat'?300:90,hit=(e,q)=>{hurt(e,d,q,kb,'spell');kindHit(o,e,d,q,st)};
  ({fire:SFX.steam,ice:SFX.crit,zap:SFX.shot,goat:SFX.goat,soup:SFX.steam})[o.k]();
  if(o.s==='bolt'||o.s==='fan'){const N=o.s==='bolt'?3:6;for(let i=0;i<N;i++){const q=a+(i-(N-1)/2)*(N===3?.07:.17*z);shots.push({x:p.x+Math.cos(q)*8,y:p.y-4+Math.sin(q)*8,vx:Math.cos(q)*(260-i*(N===3?22:0)),vy:Math.sin(q)*(260-i*(N===3?22:0)),l:(N===3?.8:.42)*z,mine:1,d,kb,pierce:N>3,hit:[],k:'own',c,z,spell:1,fn:e=>kindHit(o,e,d,q,st)})}}
  if(o.s==='ring'){const r=64*z;SFX.boom();shake=Math.max(shake,5);fx.push({k:'oring',x:p.x,y:p.y,r,c,t:0,l:.36});for(const e of hits(p.x,p.y,r))hit(e,Math.atan2(e.y-p.y,e.x-p.x));for(const b of shots)if(!b.mine&&Math.hypot(b.x-p.x,b.y-p.y)<r)b.l=0}
  if(o.s==='rain'){const T=live().filter(e=>dist(e,p)<200).sort((a,b)=>dist(a,p)-dist(b,p));if(!T.length)return'NOBODY TO RAIN ON';for(let i=0;i<5;i++){const e=T[i%Math.min(T.length,5)];fx.push({k:'drip',e,x:e.x,y:e.y,c,z,t:-.09*i,l:.62,step(f){if(f.t<.36&&!f.e.dead){f.x=f.e.x;f.y=f.e.y}if(f.t>=.36&&!f.hit){f.hit=1;SFX.hit();poof(f.x,f.y,c[1],8,70);for(const e of hits(f.x,f.y,12*z))hit(e,R()*6)}}})}}
  if(o.s==='puddle'){const x=n?n.x:p.x+Math.cos(a)*46,y=n?n.y:p.y+Math.sin(a)*46;fx.push({k:'opud',x,y,r:36*z,c,t:0,l:5,q:0,step(f,dt){f.q+=dt;if(f.q>=.5){f.q=0;st.h=Math.max(0,st.h-1);for(const e of hits(f.x,f.y,f.r))hit(e,Math.atan2(e.y-f.y,e.x-f.x))}}})}}
READ.own=m=>{const o={...p.own},no=castOwn(o,m);if(no)return no;if(o.t==='twice')fx.push({k:'again',x:p.x,y:p.y,t:0,l:.7,step(f){if(f.t>.45&&!f.hit){f.hit=1;castOwn(o,m*.6)}}})};
function drawPuddles(){for(const f of fx)if(f.k==='opud'){const k=Math.min(1,f.t*5)*Math.min(1,(f.l-f.t)*2);X.globalAlpha=.75;X.fillStyle=f.c[0];X.beginPath();X.ellipse(Math.round(f.x),Math.round(f.y+5),Math.max(1,f.r*k),Math.max(1,f.r*.72*k),0,0,6.3);X.fill();X.fillStyle=f.c[1];for(let i=0;i<7;i++){const a=i*2.4,q=((f.t*1.3+i*.29)%1),s=Math.max(1,Math.round(4*(1-q)));X.fillRect(Math.round(f.x+Math.cos(a)*f.r*.7*k*(.4+i%3*.3)),Math.round(f.y+5+Math.sin(a)*f.r*.5*k*(.4+i%3*.3)-q*7),s,s)}X.globalAlpha=1}}
function drawOwn(){for(const f of fx){if(f.t<0)continue;const k=f.t/f.l,x=Math.round(f.x),y=Math.round(f.y);
  if(f.k==='oring'){for(const[w,c,o]of[[10,f.c[0],0],[4,f.c[1],4]]){X.strokeStyle=c;X.globalAlpha=1-k;X.lineWidth=w;const q=Math.max(1,f.r*Math.sqrt(k)-o);X.beginPath();X.ellipse(x,y+3,q,q*.8,0,0,6.3);X.stroke()}X.globalAlpha=1}
  if(f.k==='drip'&&f.t<.36){const h=(1-(f.t/.36)**2)*100,w=Math.round(4*f.z);shade(x,y+6,6*f.z);X.fillStyle=INK;X.fillRect(x-w-1,y-h-13|0,w*2+2,15);X.fillStyle=f.c[0];X.fillRect(x-w,y-h-12|0,w*2,13);X.fillStyle=f.c[1];X.fillRect(x-w+1,y-h-6|0,w,6);X.fillStyle=f.c[0];X.fillRect(x-1,y-h-18|0,2,6)}}}
/* the desk itself */
let draft=null;const WRITE=12,DRAFTS=[0,18,30],LVN=['','First draft','Second draft','Final draft'];
function desk(msg='',y=0){mode='menu';draft??=p.own?{...p.own}:{s:'bolt',k:'fire',t:'loud'};const o=draft,l=lvOf('own'),same=p.own&&['s','k','t'].every(q=>p.own[q]===o[q]),m=lvM(Math.max(1,l)),poor=scrap()<WRITE,up=l&&l<3?DRAFTS[l]:0;
  const chips=(t,S,q)=>`<h3>${t}</h3><div class="chips pickc">${Object.keys(S).map(k=>`<button data-q="${q}" data-v="${k}" aria-pressed="${o[q]===k}">${S[k].n}</button>`).join('')}</div>`;
  panel(`<h2>Write a spell</h2>${scrapLine()}<div class="tc r2"><div class="tct"><b>${l?LVN[l]:'Not written yet'}</b><em>${spCost(o)} mana</em></div><div class="spl">${img(ownPic(o),84)}<div><h2>${spName(o)}</h2><p>${spWhat(o)}</p></div></div></div>${msg?`<p class="hint" role="status">${msg}</p>`:''}${chips('Shape',SHAPE,'s')}${chips('Made of',STUFF,'k')}${chips('Twist',TWIST,'t')}
   <div class="rowb"><button id="dtry">Try it on the range</button>${same?`<button disabled>This is the one you have</button>`:`<button id="dwr" class="${poor?'':'go'}" ${poor?'disabled':''}>${l?'Rewrite it':'Write it down'} for ${WRITE} scrap</button>`}${up?`<button id="dup" ${scrap()<up?'disabled':''}>${LVN[l+1]}: 25% stronger for ${up} scrap</button>`:''}${same&&p.book!=='own'?'<button id="dbk">Put it on the gold button</button>':''}</div><button id="close" class="go" data-top="1">Back to the bench</button>`);
  $('pin').scrollTop=y;$('close').onclick=()=>{SFX.tap();bench()};$('pin').querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{SFX.tap();draft[b.dataset.q]=b.dataset.v;desk('',here())});
  $('dtry').onclick=()=>tryOut({own:{...o},books:{...p.books,own:Math.max(1,l)},book:'own'},()=>desk());
  if($('dwr'))$('dwr').onclick=()=>{pay(WRITE);p.own={...o};(p.books??={}).own=Math.max(1,l);p.book='own';ownArt();magSet();SFX.level();buzz('big');cite('author');checkpoint();desk('Written. It\'s on your gold button.',0)};
  if($('dup'))$('dup').onclick=()=>{pay(up);p.books.own=l+1;SFX.level();buzz('big');checkpoint();desk(`${LVN[l+1]}. It hits harder and has fewer spelling mistakes.`,0)};
  if($('dbk'))$('dbk').onclick=()=>{p.book='own';magSet();SFX.open();checkpoint();desk('On your gold button now.',0)}}

/* ---------- the practice range: the furniture slides away and things to hit slide in ----------
   nothing here hurts, pays, counts or saves. anything you were only trying out goes back afterwards */
let range=null;
const RT={one:['One target','Stands still. Best for seeing your damage'],five:['A crowd','Five of them, for spells that hit everybody'],move:['Moving targets','Three of them, on wheels']};
const safeHere=()=>{const m=roomAt(p.x,p.y);return m&&m.type==='safe'&&!lockdown()&&!training()?m:null};
function rangeMenu(back,bt='Back to the safe room'){const foes=Object.keys(FOES).filter(k=>KIND[k]&&!KIND[k].boss&&k!=='dummy'&&G.met_.includes(k));
  mode='menu';const go=k=>()=>range?setTargets(k):startRange(k);
  panel(`<h2>Practice range</h2><p class="hint">Nothing in here can hurt you, and mana is free.${p.sub||p.cls?'':' Spells come later, once you have a class.'}</p><div class="list">${Object.keys(RT).map((k,i)=>`<button data-t="${k}">${img(i?'dummy0':'b_target',46)}<span><b>${RT[k][0]}</b><small>${RT[k][1]}</small></span></button>`).join('')}</div><h3>Copies of monsters you've met</h3><div class="list">${foes.map(k=>`<button data-t="${k}">${img(k+'0',46)}<span><b>${FOES[k][0]}</b><small>Three copies, as tough as this floor</small></span></button>`).join('')||'<p class="hint">You haven\'t met any yet.</p>'}</div><button id="close" class="go" data-top="1">${bt}</button>`);
  $('close').onclick=()=>{SFX.tap();back()};$('pin').querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{SFX.tap();go(b.dataset.t)()})}
function startRange(k,o={}){const m=safeHere();if(!m)return closePanel();closePanel();SFX.gate();shake=3;range={room:m.c,hp:p.hp,keep:null,back:o.back,drops,log:[],best:0,big:0,due:[]};if(o.set){range.keep=JSON.stringify(Object.fromEntries(['own','books','book','up','mods','gear'].map(q=>[q,p[q]??null])));Object.assign(p,o.set);ownArt()}
  drops=[];shots=[];fx=[];props=props.filter(q=>q.room!==m.c);props.push({k:'post',x:(m.x+2)*T+8,y:(m.y+RH-3)*T+8,room:m.c,solid:1,talk:'Stop'});Object.assign(p,{x:(m.x+CX)*T+8,y:(m.y+CY+3.9)*T+8,dir:-1.57,look:'u',held:true,mp:p.cls?maxMp():0});goat.x=p.x-18;goat.y=p.y+4;p.hp=maxHp();magSet();atkPic();showing=null;$('toast').className='';setTargets(k);cite('range');$('rng').hidden=false}
const tryOut=(set,back)=>{SFX.tap();startRange('five',{set,back})};
function setTargets(k){if(!range)return;closePanel();const m=rooms[range.room];range.k=k;range.log=[];range.best=range.big=0;range.due=[];ents=[];for(const f of fx)f.t=f.l;const at=(x,y,q='dummy')=>{const e=spawn(q,(m.x+CX+x)*T+8,(m.y+CY+y+1.7)*T+8,q==='dummy'?0:.8);e.hx=e.x;e.hy=e.y;return e};
  if(k==='one')at(0,-1);else if(k==='five')for(const[x,y]of[[0,-1],[-2,-2.4],[2,-2.4],[-3,0],[3,0]])at(x,y);else if(k==='move')for(let i=0;i<3;i++)at(0,-1.5).orb0=i*2.094+.1;else for(const x of[-3,0,3])at(x,-2.5,k);meter()}
function rangeHit(d){if(!range)return;range.log.push([tm,d]);range.tot=(range.tot||0)+d;range.big=Math.max(range.big,d)}
function meter(){const L=range.log=range.log.filter(q=>tm-q[0]<4),n=L.reduce((a,q)=>a+q[1],0),s=L.length?clamp(tm-L[0][0],1.5,4):1,v=Math.round(n/s);if(L.length>1)range.best=Math.max(range.best,v);$('rnow').textContent=v;$('rbest').textContent=range.best;$('rbig').textContent=range.big}
function rangeStep(dt){burnStep(dt);if(!range)return;drops=[];if(p.cls)p.mp=maxMp();p.gcd=Math.min(p.gcd,1.5);const m=rooms[range.room];
  for(const e of ents)if(e.orb0&&!e.quack){const a=tm*.8+e.orb0;e.x=e.hx+Math.cos(a)*62;e.y=e.hy+Math.sin(a)*34}
  for(const q of range.due)q.t-=dt;for(const q of range.due.filter(q=>q.t<=0)){const e=spawn(q.k,q.x,q.y,q.k==='dummy'?0:.6);e.hx=q.x;e.hy=q.y;e.orb0=q.o}range.due=range.due.filter(q=>q.t>0);
  if((range.m=(range.m||0)-dt)<=0){range.m=.15;meter()}}
/* a beaten copy gets back up. it gives you nothing */
function rangeKill(e,by){const m=rooms[range.room];e.dead=true;if(p.sub)subKill(e,by);SFX.die();buzz('kill');poof(e.x,e.y,'#fff6dc',12,70);range.due.push({k:e.quack?e.k0:e.k,t:1.1,x:e.hx??(m.x+CX)*T+8,y:e.hy??(m.y+CY-2)*T+8,o:e.orb0})}
function rangeOuch(d,a){p.inv=.8;p.flash=.12;p.kx=Math.cos(a)*90;p.ky=Math.sin(a)*90;SFX.tap();word(p.x,p.y-22,`WOULD BE -${Math.max(1,Math.round(d-stat('def')))}`,'#ffc4da')}
function stopRange(quiet){if(!range)return;const r=range,m=rooms[r.room],inside=roomAt(p.x,p.y)===m;range=null;$('rng').hidden=true;ents=[];shots=[];fx=[];stopT=0;drops=r.drops;p.ride=p.fort=p.shield=p.denials=0;if(r.keep){for(const[k,v]of Object.entries(JSON.parse(r.keep)))v===null?delete p[k]:p[k]=v}ownArt();magSet();atkPic();p.hp=clamp(r.hp||1,1,maxHp());p.mp=p.cls?maxMp():0;props=props.filter(q=>q.room!==m.c);safeProps(m);
  if(inside){p.x=(m.x+CX)*T+8;p.y=(m.y+CY+.6)*T+8;p.held=true;goat.x=p.x-18;goat.y=p.y+8}SFX.gate();checkpoint();if(!quiet&&inside&&r.back)r.back()}
$('rstop').onclick=()=>{if(mode==='play')stopRange()};$('rpick').onclick=()=>{if(mode==='play'&&range){SFX.tap();letGo();rangeMenu(closePanel,'Back to the range')}};
