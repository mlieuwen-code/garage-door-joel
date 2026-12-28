/* ---------- floors eighteen to twenty-two: the rules ----------
   18 when the whistle goes, nobody moves. 19 you can only hit whoever's being served. 20 special offers.
   21 the tape rewinds. 22 the bosses he's beaten turn up on his side */
Object.assign(NROOMS,{18:14,19:13,20:14,21:13,22:13});
THEMES.splice(17,0,
 {card:['Floor 18','The Deep End'],tune:'pool18',bg:'#0c2a3a',dark:.14,lamp:150,time:900,big:1,haz:'bubbles',hazd:13,bag:['noodle','armb','noodle'],late:['armb','noodle'],key:'coach',boss:'filter',
  lockT:'The plant room is locked. Coach Barbara has the key on a string round her neck, next to the whistle. You will not enjoy the whistle.',keyT:'The plant room key! It is wet. It has a little float on it. It says PROPERTY OF THE DEEP END.',
  sk:sk2(['#bfe3ea','#cdebf0','#8fc4d0','#2f8fb0'],['#d9e8d0','#e2efda','#b0c8a4','#e0862e'],['#7fb8c8','#8cc4d2','#5f98a8','#24507a'])},
 {card:['Floor 19','The Queue'],tune:'queue19',bg:'#1a1c22',dark:.16,lamp:146,time:900,big:1,haz:'barrier',hazd:13,bag:['barger','clipb'],late:['clipb','barger'],key:'beryl',boss:'front',
  lockT:'The front of the queue is through there. You need a ticket. Beryl at Window One has the tickets. Beryl is on her break. Beryl has been on her break since the building went up.',keyT:'A ticket! It is number one! There are people out here who have never even SEEN a number one!',
  sk:sk2(['#a7adb8','#b2b8c2','#878d9a','#c9304a'],['#b8a98c','#c4b598','#958768','#c9304a'],['#9aa3b0','#a6afbb','#7b8492','#d9b34a'])},
 {card:['Floor 20','The Gift Shop'],tune:'gift20',bg:'#241430',dark:.1,lamp:150,time:900,big:1,haz:'confet',hazd:13,bag:['bobble','globe'],late:['globe','bobble'],key:'billy',boss:'till',
  lockT:'The tills are staff only. Billy has the staff pass. Billy is the Official Goat of the show. Please do not tell your goat about Billy.',keyT:'A staff pass! It gets you forty percent off and into the back. I would take the forty percent.',
  sk:sk2(['#e8c8d8','#f0d4e2','#c8a0b8','#ff5fa8'],['#ffe8b8','#fff0cc','#e0c48c','#ff5fa8'],['#d8c8f0','#e2d4f6','#b4a0d4','#ffce3a'])},
 {card:['Floor 21','We don\'t talk about 21'],tune:'tape21',bg:'#0a0a0e',dark:.4,lamp:136,time:900,big:1,haz:'reel',hazd:14,bag:['tape','censor'],late:['censor','tape'],key:'archiv',boss:'brendao',
  lockT:'That door is not there. If it were there, the Archivist would have the key. There is no Archivist. He is very thorough.',keyT:'You have got the... Joel, please do not go in there. ...No. You had better. It is time somebody did.',
  sk:sk2(['#3c3a46','#444250','#2c2a34','#c9304a'],['#46402e','#504a36','#343022','#ffce3a'],['#24202e','#2c2838','#18141e','#c9304a'])},
 {card:['Floor 22','Reception'],tune:'lobby22',bg:'#1c1a16',dark:.08,lamp:152,time:900,big:1,haz:'shine',hazd:14,bag:['suit','lanyd'],late:['lanyd','suit'],key:'lorraine',boss:'board',
  lockT:'The boardroom is by invitation. Lorraine does the invitations. Lorraine has worked here nine hundred years and has never once been thanked.',keyT:'An invitation to the board meeting! Item one: any other business. Item two: Joel.',
  sk:sk2(['#d8d0bc','#e2dac8','#b8ae96','#a87a2c'],['#a8785a','#b48466','#865c42','#d9b34a'],['#5a3a2c','#664434','#442a1e','#d9b34a'])});
Object.assign(BOSS,{
 coach:{gap:[1.2,.8],m:['notes','hook','rush','spin','tent'],shot:'chlor',ring:'chlor',zone:'buoy',add:'noodle',addT:'She has called the JUNIORS in!',red:'She has taken a DEEP BREATH!'},
 filter:{gap:[1.2,.75],m:['hook','ring','jump','tent','spin','hook'],shot:'chlor',ring:'chlor',zone:'drain18',add:'armb',addT:'It is giving some of them BACK!',red:'It has gone into REVERSE!'},
 beryl:{gap:[1.25,.8],m:['notes','tent','notes','skid'],shot:'ticket',ring:'ticket',zone:'stamp',add:'clipb',addT:'She has opened ANOTHER WINDOW!',red:'She has put the CLOSED sign up!'},
 front:{gap:[1.1,.7],m:['rush','slam','rush','spin','jump','notes'],shot:'ticket',ring:'ticket',zone:'stamp',add:'barger',addT:'Everybody is pushing IN!',red:'Somebody has asked him if this is the end of the queue!'},
 billy:{gap:[1.1,.7],m:['rush','jump','rush','spit','skid'],shot:'confb',ring:'confb',add:'bobble',addT:'He is signing AUTOGRAPHS!',red:'His head has come round BACKWARDS!'},
 till:{gap:[1.15,.75],m:['tent','spin','hook','rush','ring','notes'],shot:'coin',ring:'coin',zone:'price20',add:'globe',addT:'It is offering you a BAG!',red:'It wants to see the MANAGER!'},
 archiv:{gap:[1.2,.75],m:['vanish','notes','ring','hook'],shot:'reelb',ring:'reelb',add:'tape',addT:'He has pressed PLAY!',red:'He has started TIDYING!'},
 brendao:{gap:[1.15,.75],m:['spin','vanish','tent','beam','ring','spit','hook'],shot:'reelb',ring:'reelb',zone:'spotl',add:'tape',addT:'"RUN IT AGAIN."',red:'"RATINGS ARE DOWN. TURN HIM UP."'},
 secure:{gap:[1.1,.7],m:['rush','slam','skid','rush'],shot:'lany',ring:'lany',red:'He has taken his JACKET off!'},
 audit:{gap:[1.1,.75],m:['notes','tent','spin','vanish'],shot:'ticket',ring:'ticket',zone:'stamp',red:'She has found a DISCREPANCY!'},
 lorraine:{gap:[1.15,.7],m:['notes','spin','rush','tent','notes'],shot:'lany',ring:'lany',zone:'stamp',add:'suit',addT:'She has rung DOWNSTAIRS!',red:'She has taken off her GLASSES!'},
 board:{gap:[1.05,.65],m:['notes','tent','ring','spin','rush','hook','slam'],shot:'coin',ring:'coin',zone:'gavel',add:'suit',addT:'All those in favour of MORE of them?',red:'Motion CARRIED!'}});
Object.assign(BNAME,{coach:'Coach Barbara',filter:'The Filter',beryl:'Beryl, Window One',front:'The Man at the Front',billy:'Billy the Official Goat',till:'The Till',archiv:'The Archivist',brendao:'B.R.E.N.D.A. 1.0',secure:'Head of Security',audit:'The Auditor',lorraine:'Lorraine on Reception',board:'The Board'});
Object.assign(KIND,{
 noodle:{hp:42,sp:52,dmg:13,xp:29,c:7,w:5,h:6,ai:'leap'},armb:{hp:38,sp:140,dmg:13,xp:29,c:7,w:6,h:5,ai:'bounce'},
 barger:{hp:62,sp:48,dmg:15,xp:34,c:9,w:6,h:5,ai:'dash',dash:225,run:.6},clipb:{hp:56,sp:36,dmg:13,xp:34,c:9,w:5,h:5,ai:'shoot',shot:'ticket'},
 bobble:{hp:46,sp:50,dmg:13,xp:30,c:10,w:6,h:5,ai:'hop'},globe:{hp:42,sp:138,dmg:14,xp:30,c:10,w:6,h:6,ai:'bounce'},
 tape:{hp:40,sp:58,dmg:13,xp:31,c:7,w:6,h:5,fly:1,ai:'wobble'},censor:{hp:52,sp:40,dmg:15,xp:31,c:8,w:8,h:5,ai:'shell'},
 suit:{hp:50,sp:46,dmg:15,xp:32,c:9,w:6,h:5,ai:'dash',dash:230,run:.6},lanyd:{hp:44,sp:54,dmg:14,xp:32,c:8,w:6,h:4,ai:'leap'},
 coach:{hp:900,sp:42,dmg:15,xp:380,c:105,w:10,h:9,boss:1},filter:{hp:2750,sp:30,dmg:17,xp:880,c:310,w:18,h:12,boss:1},beryl:{hp:940,sp:32,dmg:15,xp:390,c:110,w:14,h:9,boss:1},front:{hp:2800,sp:50,dmg:17,xp:900,c:320,w:10,h:10,boss:1},
 billy:{hp:960,sp:54,dmg:16,xp:400,c:115,w:11,h:9,boss:1},till:{hp:2850,sp:34,dmg:17,xp:920,c:380,w:16,h:12,boss:1},archiv:{hp:980,sp:38,dmg:16,xp:410,c:115,w:9,h:9,boss:1},brendao:{hp:2400,sp:44,dmg:17,xp:950,c:330,w:16,h:12,boss:1},
 secure:{hp:560,sp:48,dmg:16,xp:180,c:50,w:11,h:9,boss:1},audit:{hp:540,sp:38,dmg:15,xp:180,c:50,w:9,h:9,boss:1},lorraine:{hp:1000,sp:40,dmg:16,xp:420,c:120,w:10,h:9,boss:1},board:{hp:3000,sp:30,dmg:17,xp:980,c:400,w:26,h:11,boss:1}});
Object.assign(SHOTC,{chlor:['#2f9ac0','#dff6ff'],ticket:['#c9304a','#fff'],confb:['#ff5fa8','#ffce3a'],reelb:['#3a3448','#ff5470'],lany:['#24507a','#6fc6ff']});
Object.assign(TOUGHB,{lounger:2,lockr:3,ropes:1,seats:2,rack20:2,plinth:1,shelf21:3,crt21:2,sofa22:2,urn22:1});
MINI[22]=['secure','audit'];

/* ---- 18: when the whistle goes, stand still. so do they ---- */
let whT=8,whS=0,whHit=0;
function whistle(dt,busy){if(!busy){if(whS>0){whS=0;bigCue()}whT=Math.max(whT,4);return}
 if(whS>0){whS-=dt;const go=whS<1.65;for(const e of ents)if(e.k!=='coach'&&!e.dead)e.stun=Math.max(e.stun||0,dt*2.5);
  if(go&&!whHit&&(Math.hypot(inp.x,inp.y)>.3||p.roll>0)){whHit=1;word(p.x,p.y-30,'I SAID NO RUNNING','#ff8a2c');hitMe(Math.round(15*MEAN()),R()*6.28);if(mode!=='play')return;cite('running')}
  if(whS<=0){bigCue();whT=10+R()*4;if(!whHit){G.stills=(G.stills|0)+1;if(G.stills>=8)cite('still18')}}}
 else if((whT-=dt)<0){whS=2.3;whHit=0;bigCue('NO RUNNING!','Stand still. You can still swing.');blip(2300,.34,2450,'square',.12);setTimeout(()=>blip(2300,.3,2400,'square',.1),380);if(!G.whTold){G.whTold=1;radio('That\'s the lifeguard! When the whistle goes, FREEZE. Everybody has to. So stand still and hit whoever\'s next to you.')}}}

/* ---- 19: a number each. you can only hurt whoever's being served ---- */
let nowServ=0;const serving=()=>{let n=0;for(const e of ents)if(e.qn&&!e.dead&&(!n||e.qn<n))n=e.qn;return n};
const horde19=horde;horde=function(m){if(G.floor!==19||m.type!=='fight')return horde19(m);wave=0;const base=G.tick||(G.tick=30+(R()*40|0)),n=6;G.tick=base+n;for(let i=0;i<n;i++)for(let t=0;t<30;t++){const x=(m.x+2+R()*(RW-4))*T,y=(m.y+2+R()*(RH-4))*T;if(Math.hypot(x-p.x,y-p.y)>70&&!solid(x,y)&&!blocked({w:7,h:6},x,y)){const e=spawn(TH().bag[i%2],x,y,.8+R()*.5);e.qn=base+i;e.hp=e.max=e.hp*1.5;break}}nowServ=0;if(!G.qTold){G.qTold=1;radio('They\'ve all got TICKETS. Only hit the one with the green number. Hit anybody else and it\'s pushing in. They don\'t like that.')}};
const hurt19=hurt;hurt=function(e,d,ang,kb,by){
 if(e.qn&&!range&&!e.dead&&e.wait<=0&&e.qn!==serving()){if(!((e.qw||0)>tm)){e.qw=tm+.5;SFX.no();word(e.x,e.y-20,pick(['WAIT YOUR TURN','THERE IS A QUEUE','EXCUSE ME']),'#c5bacf')}e.vx+=Math.cos(ang)*kb*.4;e.vy+=Math.sin(ang)*kb*.4;return}
 if(offer20==='two')d*=1.6;hurt19(e,d,ang,kb,by)};
const near19=near;near=function(x,y,r,f){if(lock>=0&&ents.some(e=>e.qn&&!e.dead)){const s=serving(),b=near19(x,y,r+50,e=>e.qn===s&&(!f||f(e)));if(b)return b}return near19(x,y,r,f)};

/* ---- 20: special offers ---- */
let offer20='',offT=6;
const OFFERS={two:['TWO FOR ONE!','Every hit lands harder'],half:['HALF PRICE!','You take half the damage'],go:['EVERYTHING MUST GO!','They\'re faster. They drop more'],gift:['FREE GIFT!','A heart from everybody you beat'],no:['NO REFUNDS!','You can\'t heal till it\'s over']};
function offers(dt,busy){if(!busy){if(offer20){offer20='';bigCue()}offT=Math.max(offT,3);return}
 if((offT-=dt)<0){if(offer20){offer20='';bigCue();offT=4+R()*3}else{const L=Object.keys(OFFERS).filter(k=>k!==G.offL);offer20=G.offL=pick(L);offT=9;bigCue(...OFFERS[offer20]);SFX.box();setTimeout(()=>{if(offer20)bigCue()},2600);G.offN=(G.offN|0)+1;if(G.offN===10)cite('offers')}}
 for(const e of ents)if(!e.boss&&KIND[e.k])e.sp=KIND[e.k].sp*(offer20==='go'?1.4:1)}
const hitMe20=hitMe;hitMe=function(d,a){return hitMe20(offer20==='half'?Math.ceil(d*.5):d,a)};
const heal20=heal;heal=function(n){if(offer20==='no'&&lock>=0&&mode==='play'){word(p.x,p.y-20,'NO REFUNDS','#ff5470');return}heal20(n)};
const kill20=kill;kill=function(e,by){const was=e.dead;kill20(e,by);if(was||!e.dead)return;if(offer20==='gift')drop('heart',e.x,e.y);if(offer20==='go')for(let i=0;i<4;i++)drop('coin',e.x,e.y,{v:3,ttl:5})};

/* ---- 21: the tape goes back three seconds. dead stays dead ---- */
let hist=[],histT=0,rwT=10,rwW=0,rwF=0;
function rewind(dt,busy){rwF=Math.max(0,rwF-dt);if(!busy){hist=[];if(rwW>0)bigCue();rwW=0;rwT=Math.max(rwT,6);return}
 if((histT-=dt)<0){histT=.1;hist.push([p.x,p.y,p.hp,ents.map(e=>[e,e.x,e.y,e.hp])]);if(hist.length>31)hist.shift()}
 if(rwW>0){if((rwW-=dt)<=0){const h=hist[0];bigCue();rwT=11+R()*4;if(!h)return;rwF=.35;SFX.crit();blip(200,.5,1400,'sawtooth',.12);p.x=h[0];p.y=h[1];p.hp=Math.min(maxHp(),Math.max(1,h[2]));p.kx=p.ky=0;p.inv=Math.max(p.inv,.6);for(const[e,x,y,hp]of h[3])if(!e.dead&&ents.includes(e)){e.x=x;e.y=y;if(!e.fin)e.hp=Math.max(e.hp,Math.min(e.max,hp))}shots=[];zones=[];hist=[];goat.x=p.x-14;goat.y=p.y;G.rews=(G.rews|0)+1;if(G.rews===6)cite('rewind')}}
 else if((rwT-=dt)<0){rwW=1.1;bigCue('<< REWIND','Everything goes back three seconds');blip(900,.9,200,'square',.07);if(!G.rwTold){G.rwTold=1;radio('It\'s a TAPE. When it rewinds, you go back to where you were. Your health goes back too, and so does theirs. Finish somebody off before it does. Dead stays dead.')}}}

/* ---- 22: somebody's on his side for once ---- */
const PALS={boiler:'Did somebody order STEAM? No? TOUGH.',valet:'I\'ll park \'em for you, boss.',gking:'Subjects! ATTACK HIS ANKLES!',randy:'Citizen. I\'m deputising myself.',hr:'I\'ve got a form for this. It\'s a CLUB.',linda:'Day one without an accident. Let\'s fix that.',corky:'IT\'S PARTY TIME! IN A GOOD WAY!',gerald:'HONK.',fitz:'I need a volunteer. YOU\'LL do.',caretaker:'I am not here. Neither, shortly, are they.',pam:'NEXT!',maurice:'Allow me, sir.',foreman:'I\'m on my lunch. This is what I do on my lunch.',coach:'NO RUNNING! Not you, love. THEM.',beryl:'Window One is OPEN.',billy:'For the REAL goat!',lord:'This is a VIOLATION! Of THEM! By ME!'};
let pal=null;
function callPal(k){const m=rooms[lock];if(!m)return;pal={k,x:(m.x+CX+(R()<.5?-4:4))*T,y:(m.y+CY+3)*T,t:0,cd:.8,f:0,hop:0};poof(pal.x,pal.y,'#5cf2c2',26,100);SFX.level();word(pal.x,pal.y-34,'ON YOUR SIDE','#5cf2c2');queue.unshift({who:BNAME[k],pic:url(ART[WHO[k]?.[1]]?.[0]||ART[k+'0']),t:PALS[k]});G.palN=(G.palN|0)+1;if(G.palN===4)cite('pals')}
function nextPal(){const L=Object.keys(PALS);G.palI=((G.palI??(G.seed%L.length))+5)%L.length;return L[G.palI]}
function palStep(dt){if(!pal)return;if(lock<0){poof(pal.x,pal.y,'#fff',18,80);pal=null;return}const q=pal;q.t+=dt;q.cd-=dt;const L=live().filter(e=>!e.gone).sort((a,b)=>Math.hypot(a.x-q.x,a.y-q.y)-Math.hypot(b.x-q.x,b.y-q.y)),e=L[0];if(!e)return;const dx=e.x-q.x,dy=e.y-q.y,d=Math.hypot(dx,dy)||1,far=d>e.w+18;q.fl=dx<0;
 if(far){const v=92*dt;q.x+=dx/d*v;q.y+=dy/d*v;q.f+=dt}else if(q.cd<=0){q.cd=1.15;q.hop=.25;SFX.smash();hurt(e,power()*.95,Math.atan2(dy,dx),150,'spell');shake=Math.max(shake,3)}q.hop=Math.max(0,q.hop-dt)}
const drawSubP=drawSub;drawSub=function(){drawSubP();if(pal){const n=pal.k+((pal.f*5|0)%2);if(!ART[n])return;shade(pal.x,pal.y+12,12);put(n,pal.x,pal.y+13-Math.sin(pal.hop/.25*3.14)*10,pal.fl);X.fillStyle='#5cf2c2';const y=pal.y-ART[n].height+8+Math.sin(tm*5)*2|0;X.fillRect(pal.x-3|0,y,7,2);X.fillRect(pal.x-2|0,y+2,5,2);X.fillRect(pal.x-1|0,y+4,3,2)}};
const horde22=horde;horde=function(m){horde22(m);if(G.floor===22&&m.type==='fight')setTimeout(()=>mode==='play'&&lock>=0&&!pal&&callPal(nextPal()),1400)};

/* ---- all five, every step ---- */
const deep18=deepStep;deepStep=function(dt){deep18(dt);if(mode!=='play')return;const n=FL(),m=rooms[lock],busy=!!m&&['fight','boss','key'].includes(m.type);
 if(n===18)whistle(dt,busy);else whS=0;if(mode!=='play')return;if(n===20)offers(dt,busy);else offer20='';if(n===21)rewind(dt,busy);else rwF=0;palStep(dt);
 if(n===19){const s=serving();if(s!==nowServ){nowServ=s;if(s){blip(880,.12,880,'sine',.14);setTimeout(()=>blip(660,.18,660,'sine',.14),130)}}for(const e of ents)if(e.qn&&e.qn!==s)e.slip=Math.max(e.slip||0,.15)}};
const beginU=begin;begin=function(){whT=8;whS=0;offer20='';offT=6;hist=[];rwT=10;rwW=0;rwF=0;pal=null;beginU()};
const afterU=afterDark;afterDark=function(){afterU();
 if(FL()===19)for(const e of ents)if(e.qn&&!e.dead&&e.wait<=0){const s=e.qn===nowServ,x=Math.round(e.x),y=Math.round(e.y-24-(s?Math.abs(Math.sin(tm*5))*2:0));X.fillStyle=INK;X.fillRect(x-10,y-12,20,13);X.fillStyle=s?'#5cf2c2':'#e9e2d0';X.fillRect(x-9,y-11,18,11);X.fillStyle=s?'#0d2c2e':'#8a8298';X.font='16px Vt,monospace';X.textAlign='center';X.fillText(e.qn%100,x,y-1);if(s){X.fillStyle='#5cf2c2';X.fillRect(x-3,y+2,6,2);X.fillRect(x-1,y+4,2,2)}}
 if(rwF>0||rwW>0){const a=rwF>0?rwF/.35:.35;X.fillStyle=`rgba(223,246,255,${a*.5})`;for(let i=0;i<9;i++)X.fillRect(cam.x-20,cam.y+((tm*(rwF>0?900:160)+i*47)%(VH+40))-20|0,VW+40,3)}
 if(whS>0&&whS<1.65){X.strokeStyle='#ff8a2c88';X.lineWidth=2;X.beginPath();X.ellipse(p.x,p.y+7,13,8,0,0,7);X.stroke()}
 if(offer20){X.fillStyle={two:'#5cf2c2',half:'#6fc6ff',go:'#ff8a2c',gift:'#ff8fb8',no:'#ff5470'}[offer20]+'14';X.fillRect(cam.x-20,cam.y-20,VW+40,VH+40)}};

/* ---- something for every room ---- */
Object.assign(LAYOUT,{
 18(r,m,o){if(m.type==='boss'){for(let y=CY+3;y<RH-2;y++)for(let x=4;x<RW-4;x++)if(!o.get(m,x,y))o.put(m,x,y,5);return}if(!o.fight&&m.type!=='start')return;const L=r()<.5;for(let y=CY-3;y<CY+4;y++)for(let x=L?3:CX+3;x<(L?CX-2:RW-3);x++)if(!o.lane(x,y)&&!o.get(m,x,y))o.put(m,x,y,5);for(const[x,y]of[[2,1],[RW-4,1],[2,RH-2],[RW-4,RH-2]])if(r()<.5&&!o.get(m,x,y)&&!o.get(m,x+1,y))o.block(m,r()<.6?'lounger':'lockr',x,y,2,1)},
 19(r,m,o){if(!o.fight&&m.type!=='start')return;for(const[x,y]of[[2,2],[RW-6,2],[2,RH-3],[RW-6,RH-3]])if(r()<.6){let k=1;for(let i=0;i<4;i++)if(o.get(m,x+i,y))k=0;if(k)o.block(m,r()<.6?'ropes':'seats',x,y,4,1)}},
 20(r,m,o){if(!o.fight&&m.type!=='start')return;for(const[x,y]of[[2,2],[RW-5,2],[2,RH-4],[RW-5,RH-4]]){let k=1;for(let j=0;j<2;j++)for(let i=0;i<3;i++)if(o.get(m,x+i,y+j))k=0;if(k&&r()<.7)r()<.65?o.block(m,'rack20',x,y+1,3,1):o.block(m,'plinth',x+1,y+1,1,1)}},
 21(r,m,o){if(m.type==='start')o.prop(m,'reel',CX-3,1.9,{solid:1,hw:9,talk:'Play the tape'});if(!o.fight)return;for(const[x,y]of[[2,2],[RW-6,2],[2,RH-3],[RW-6,RH-3]])if(r()<.65){let k=1;for(let i=0;i<4;i++)if(o.get(m,x+i,y))k=0;if(k)o.block(m,r()<.7?'shelf21':'crt21',x,y,4,1)}},
 22(r,m,o){if(m.type==='start')o.prop(m,'van',CX-5.4,3.2,{solid:1,hw:26,talk:'Look at the van'});if(!o.fight)return;for(const[x,y]of[[2,2],[RW-5,2],[2,RH-3],[RW-5,RH-3]])if(r()<.6){let k=1;for(let i=0;i<3;i++)if(o.get(m,x+i,y))k=0;if(k)r()<.6?o.block(m,'sofa22',x,y,3,1):o.block(m,'urn22',x+1,y,1,1)}}});

/* ---- a new sort of broken door: the pipes ---- */
[['pipes','jam+dip'],['order','code+tumbler'],['slide+wire','pipes+balance'],['tumbler+pipes','order+chain'],['slide+code+pipes','jam+breaker+order']].forEach((L,i)=>{PZBY[18+i]=L});
PZ.pipes=['Plumb it in','The door runs on water, and the pipes are all over the place. Turn them till it gets from the tap to the drain.'];
/* sides: 1 up, 2 right, 4 down, 8 left */
const PDIR=[[0,-1,1,4],[1,0,2,8],[0,1,4,1],[-1,0,8,2]],turnP=v=>((v<<1)|(v>>3))&15;
NEWGEN.pipes=(r,s)=>{const N=s.N=s.lv>1?6:5,at=(x,y)=>y*N+x;s.a=r()*N|0;s.b=r()*N|0;let path;for(let t=0;t<400;t++){let x=0,y=s.a;path=[[x,y]];const seen=new Set([at(x,y)]);while(!(x===N-1&&y===s.b)){const o=PDIR.map(([a,b])=>[x+a,y+b]).filter(([a,b])=>a>=0&&b>=0&&a<N&&b<N&&!seen.has(at(a,b)));if(!o.length)break;[x,y]=o[r()*o.length|0];seen.add(at(x,y));path.push([x,y])}if(x===N-1&&y===s.b&&path.length>=N*2-1&&path.length<=N*3+2)break;path=null}
 if(!path){path=[];for(let x=0;x<N;x++)path.push([x,s.a]);s.b=s.a}
 s.v=Array(N*N).fill(0).map(()=>[3,5,3,5,7][r()*5|0]);path.forEach(([x,y],i)=>{let v=0;const q=[i?path[i-1]:[-1,y],i<path.length-1?path[i+1]:[N,y]];for(const[a,b]of q)for(const[dx,dy,bit]of PDIR)if(a===x+dx&&b===y+dy)v|=bit;s.v[at(x,y)]=v});s.sol=[...s.v];
 do{s.v=s.v.map(v=>{for(let i=r()*4|0;i>0;i--)v=turnP(v);return v})}while(pipeRun(s).done);s.v0=[...s.v]};
function pipeRun(s){const N=s.N,wet=new Set();if(!(s.v[s.a*N]&8))return{wet,done:false};const q=[s.a*N];wet.add(q[0]);while(q.length){const c=q.pop(),x=c%N,y=c/N|0;for(const[dx,dy,b,o]of PDIR){const a=x+dx,d=y+dy;if(!(s.v[c]&b)||a<0||d<0||a>=N||d>=N)continue;const n=d*N+a;if(s.v[n]&o&&!wet.has(n)){wet.add(n);q.push(n)}}}const e=s.b*N+N-1;return{wet,done:wet.has(e)&&!!(s.v[e]&2)}}
const pipeSvg=(v,w)=>`<svg viewBox="0 0 24 24" aria-hidden="true">${['#140d1c 11','#8894a8 8',(w?'#5cf2ff':'#4a5262')+' 4'].map(q=>{const[c,k]=q.split(' ');return`<path stroke="${c}" stroke-width="${k}" fill="none" d="${v&1?'M12 12V-1':''}${v&2?'M12 12H25':''}${v&4?'M12 12V25':''}${v&8?'M12 12H-1':''}"/>`}).join('')}<circle cx="12" cy="12" r="${v===7||v===11||v===13||v===14?6:4.6}" fill="${w?'#5cf2ff':'#8894a8'}"/></svg>`;
NEWPZ.pipes=timed(function(m,s){mode='menu';const N=s.N,f=pipeRun(s);panel(`<h2>Plumb it in</h2><p class="hint">Tap a pipe to turn it. Get the water from the tap on the left to the drain on the right.</p><div class="pip" style="grid-template-columns:22px repeat(${N},1fr) 22px">${s.v.map((v,i)=>{const x=i%N,y=i/N|0;return`${x?'':`<u class="${y===s.a?'tap':''}"></u>`}<button data-i="${i}" class="${f.wet.has(i)?'wet':''}" aria-label="Pipe ${i+1}${f.wet.has(i)?', full':''}">${pipeSvg(v,f.wet.has(i))}</button>${x===N-1?`<u class="${y===s.b?'dr':''}"></u>`:''}`}).join('')}</div><button id="prs">Start over</button><button id="close" class="go">Leave it</button>`);
 $('close').onclick=()=>{SFX.tap();closePanel()};$('prs').onclick=()=>{SFX.gate();s.v=[...s.v0];keepY(NEWPZ.pipes,m,s)};$('pin').querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{if(s.dn)return;const i=+b.dataset.i;s.v[i]=turnP(s.v[i]);SFX.spike();buzz('hit');keepY(NEWPZ.pipes,m,s);if(pipeRun(s).done){s.dn=1;SFX.steam();SFX.level();setTimeout(()=>{if(mode==='menu')closePanel();solved(m)},600)}})});
const drawDoorU=drawDoor;drawDoor=function(q){drawDoorU(q);const s=PZS[q.room];if(!s||s.ok||s.k!=='pipes')return;const x=q.x+26|0,y=q.y-16|0;X.fillStyle=INK;X.fillRect(x-1,y-6,8,26);X.fillStyle='#8894a8';X.fillRect(x,y-5,6,24);X.fillStyle='#c5cbd8';X.fillRect(x,y-5,2,24);X.fillStyle='#c9304a';X.fillRect(x-3,y+2,12,3);X.fillStyle='#5cf2ff';X.fillRect(x+1+(tm*5|0)%3,y+20+(tm*14%6|0),2,3)};

/* ---- old saves: floor 23 has moved one last time ---- */
const fourR=roomForFive;roomForFive=function(){fourR();const s=store.get('run');if(!s||!s.G||s.G.n22)return;const g=s.G;if(g.floor===18){g.floor=23;if(g.met===18)g.met=23;if(g.job)g.job.f=0;g.n22=g.done?3:g.shift||g.n13===2||g.n17===2?1:2}else g.n22=1;store.set('run',s)};
function startEighteen(){Object.assign(G,{done:0,n13:1,n17:1,n22:1,lay:2,floor:18,seed:R()*1e9|0,rooms:{},broke:[],key:0,won:0,safe:0,toldKey:0,grave:null,curse:[],fd:0,met:17});G.time=TH().time;$('panel').hidden=true;$('title').hidden=true;begin();talk(TALK.floor18)}
function lastFloors(){$('title').hidden=true;mode='menu';SCENE={t:0,shake:0,draw:t=>titlePic(t)};panel(`<h2>The last five floors</h2><p>Floors 18 to 22 have opened up since you last played, and floor 23 has a new ending. You're already on floor 23.</p><button id="nf1" class="go">Go back up to floor 18</button><button id="nf2">Stay on floor 23</button><p class="hint">You keep your level, gear and everything else either way.</p>`);$('nf1').onclick=()=>{SFX.tap();SCENE=null;startEighteen()};$('nf2').onclick=()=>{SFX.tap();SCENE=null;G.n22=1;$('panel').hidden=true;begin()}}
