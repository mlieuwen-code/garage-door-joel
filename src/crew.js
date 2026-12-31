/* ---------- the railing crew: the hard bosses in overtime ----------
   the trades, two Martins, and the fellow who runs them. each one has a move that comes from his job */
const CPAIR={railp:'railq',railf:'railj'};
const CREW=['railm','railc','raila','railw','raili','railr','railp','railf'];
Object.assign(BNAME,{railm:'Chris and Two Tapes',railc:'Dave on the Saw',raila:'Jim and the Level',railw:'Ian the Welder',raili:'Ben and the Glass',railr:'Robyn and the Impact',railp:'Martin',railq:'Martin Junior',railf:'Matt',railj:'Josh'});
Object.assign(BOSS,{
 railm:{gap:[1,.6],m:['tapeout','notes','tapeout','skid','jump'],shot:'pencil',ring:'pencil',red:'You are being measured for a RAILING!'},
 railc:{gap:[1.05,.65],m:['saw','rush','saw','spin'],shot:'swarf',ring:'swarf',red:'He has taken the GUARD off!'},
 raila:{gap:[1.05,.65],m:['posts','slam','posts','hook','rush'],shot:'screwb',ring:'screwb',red:'He has dropped the level. He does not NEED the level!'},
 railw:{gap:[1.05,.65],m:['weld','ring','weld','spit','notes'],shot:'sparkw',ring:'sparkw',red:'The mask is DOWN! Do not look at it! I looked at it!'},
 raili:{gap:[1.1,.7],m:['glass','slam','rush','glass','jump'],shot:'shard',ring:'shard',red:'He is carrying TWO panels now!'},
 railr:{gap:[1.05,.65],m:['screws','spit','screws','rush','jump'],shot:'screwb',ring:'screwb',red:'That is a FRESH BATTERY!'},
 railp:{gap:[1.5,1],m:['notes','rush'],shot:'pencil',ring:'pencil',red:'Martin is annoyed! So is Martin!'},
 railq:{gap:[1.7,1.1],m:['spit','hook'],shot:'screwb',ring:'screwb'},
 railf:{gap:[1,.6],m:['tapeout','screws','weld','rush','posts'],shot:'pencil',ring:'pencil',red:'Matt is moving the SCHEDULE UP!'},
 railj:{gap:[1.1,.65],m:['glass','saw','tent','ring','jump'],shot:'sparkw',ring:'sparkw',zone:'stamp',red:'Josh has seen the BUDGET!'}});
for(const[k,sp,w,h]of[['railj',50,10,10],['railm',62,8,8],['railc',46,11,9],['raila',40,11,9],['railw',38,11,10],['raili',42,13,10],['railr',52,9,9],['railp',46,9,9],['railq',46,9,9],['railf',52,10,10]])KIND[k]={hp:2600,sp,dmg:17,xp:900,c:300,w,h,boss:1};
Object.assign(SHOTC,{pencil:['#e8a01c','#ffe66b'],swarf:['#8894a8','#fff'],sparkw:['#ff7a1e','#fff6c0'],shard:['#4fb8c8','#e4ffff']});
Object.assign(FOES,{
 railm:['Chris and Two Tapes','Never seen without that hat. Don\'t touch the hat.','Small, quick, and two tapes. They shoot out along the line, then come back. Step off the line and stay off it.'],
 railc:['Dave on the Saw','He\'s been cutting rail since before there were rails.','His blades bounce off the walls. Watch where they\'re going, not where they\'ve been.'],
 raila:['Jim and the Level','Nobody knows what Jim\'s going to do next. That includes Jim.','Posts come up in a line at you, and in another line wherever he feels like it.'],
 railw:['Ian the Welder','Don\'t look at the light. Everybody looks at the light.','He runs a bead along the floor right behind you. Keep moving till he stops.'],
 raili:['Ben and the Glass','You\'ll see the moustache first. It comes round the corner before he does.','Glass drops in the circles and a rail sweeps the room. Roll through the rail.'],
 railr:['Robyn and the Impact','That\'s a full box of screws. It was full a second ago, anyway.','Screws come at you in a wall. There\'s always a gap. Find it, or roll.'],
 railp:['Martin','Father and son. They\'re carrying a rail. Guess who\'s in the way.','The two Martins carry a rail between them. Don\'t touch it. Roll through it. Beat one and they have to put it down.'],
 railq:['Martin Junior','Same name, same job, other end of the rail.','He\'s learned everything from his dad. Including the part where they hit you with it.'],
 railf:['Matt','He runs the crew. Nobody has ever beaten him. He\'s got it in writing.','He and Josh cover for each other. The one with the shield hardly feels it. Knock one down and you\'ve got ten seconds to drop the other, or he gets back up.'],
 railj:['Josh','He\'s the boss of the boss, and he doesn\'t own a belt. Don\'t look down.','He and Matt cover for each other. Get them both low, then drop them together.']});
Object.assign(TALK,{
 railm:chat2("railm:Thirty-six and a quarter.|h:What is?|railm:You are. Up to the ribs.|h:...Good hat.|railm:I know.|h:Do you ever take it off?|railm:Do you ever take the moustache off?|h:Fair."),
 railc:chat2("railc:Who's that?|h:Joel. Garage doors.|railc:Hang on. Wrong glasses.|h:You've only got the one pair.|railc:...Oh, it's a FELLA. I had you down as sixteen foot of top rail.|g:How close was he to cutting you?|h:He'd already measured."),
 raila:chat2("raila:Shh. The bubble's talking.|h:What bubble?|raila:In the LEVEL. It says you're crooked. HA! It says that about everybody!|h:Are you all right?|raila:Never better! Forty years at this! Stand there. No, THERE. No, don't stand anywhere!|g:I like him."),
 railw:chat2("railw:Don't look at it.|h:Look at what?|railw:The light. Don't look at the light.|g:I looked at the light.|railw:They always look at the light. I'll weld round him."),
 raili:chat2("raili:Could you get the door for me?|h:That's a very big piece of glass.|raili:It's six of them.|h:...That's a very good moustache.|raili:Thank you. Yours too.|g:Kiss, or fight. I have places to be."),
 railr:chat2("railr:Did you hear that?|h:Hear what?|railr:Nine hundred screws, and one of them stripped.|h:How could you hear which one?|railr:You don't hear it. You feel it. And then you find out who bought the cheap ones.|h:...It wasn't me."),
 railp:chat2("railp:Got your end, mijo?|railq:Got it, Dad.|h:Hi. I'm Joel.|railp:Martin.|railq:Martin.|h:You're BOTH Martin?|railp:I gave him my name AND my trade.|railq:I wanted to be a dentist.|railp:Lift with your legs, mijo. We're going through him."),
 railf:chat2("railf:So you got through the whole crew.|h:They're good.|h:...Josh, I can see your underwear.|railj:Everybody can. Belts are for people with time.|railj:They're VERY good. We've got forty jobs on and you've put them all on the floor.|railf:That's four weeks of schedule, that is.|h:Who do I talk to about going home?|railj:Me.|railf:And he'll tell you to ask me.|h:And has anybody ever got past the two of you?|railj:Not once.|railf:It's in the job description.")});
const CREWOUT={railm:'Chris is down! Exactly where the pencil mark was.',railc:'Dave is down! Somebody please find the switch.',raila:'Jim is down! And perfectly level.',railw:'Ian is down! You can all stop looking at the floor now.',raili:'Ben is down! The glass is fine. He landed under it.',railr:'Robyn is down! There are screws in EVERYTHING.',railp:'Both Martins are down! They fell at exactly the same angle.',railq:'Both Martins are down! They fell at exactly the same angle.',railf:'JOSH AND MATT ARE DOWN! That has never HAPPENED! I do not have a form for that!',railj:'JOSH AND MATT ARE DOWN! That has never HAPPENED! I do not have a form for that!'};

/* ---- their own moves ---- */
let blades=[],tapes=[];const crewClear=()=>{blades=[];tapes=[]};
Object.assign(MVN,{tapeout:.62,saw:.55,posts:.5,weld:.45,glass:.5,screws:.6});
Object.assign(MV,{
 /* a wall of screws with one gap in it */
 screws(e,dt,c,b,r,dm){if((e.n-=dt)>0)return;const gap=(R()-.5)*70,C=Math.cos(c.a),S=Math.sin(c.a);for(let o=-91;o<=91;o+=13)if(Math.abs(o-gap)>20)fire(e,c.a,r?112:98,dm(14),{k:'screwb',x:e.x-S*o,y:e.y+C*o});SFX.shot();blip(180,.14,320,'square',.07);if(++e.a>=(r?3:2)){e.st='';e.t=-.3}else e.n=.75},
 tapeout(e,dt,c,b,r,dm){if((e.n-=dt)>.2)e.a=c.a;if(e.n>0)return;for(const s of r?[-.32,0,.32]:[0])tapes.push({e,a:e.a+s,len:8,out:1,d:dm(17)});SFX.swing();blip(900,.2,300,'square',.07);e.st='';e.t=r?-.35:-.6},
 saw(e,dt,c,b,r,dm){if((e.n-=dt)>0)return;const n=r?3:2;for(let i=0;i<n&&blades.length<7;i++){const a=c.a+(i-(n-1)/2)*.55;blades.push({x:e.x+Math.cos(a)*12,y:e.y-2+Math.sin(a)*8,vx:Math.cos(a)*128,vy:Math.sin(a)*128,l:r?6:5,d:dm(15)})}SFX.steam();e.st='';e.t=-.2},
 posts(e,dt,c,b,r,dm){if((e.n-=dt)>0)return;const own=e.k==='raila'?[R()*6.28,...(r?[R()*6.28]:[])]:[];for(const s of[...(r?[-.5,0,.5]:[0]),...own])for(let i=1;i<11;i++){const x=e.x+Math.cos(c.a+s)*i*17,y=e.y+Math.sin(c.a+s)*i*17;if(solid(x,y))break;zone(x,y,.42+i*.065,dm(17),'railp',11)}SFX.gate();e.st='';e.t=-.35},
 weld(e,dt,c,b,r,dm){if((e.n-=dt)<0){e.a++;e.n=.15;if(!solid(p.x,p.y))zone(p.x,p.y,.5,dm(15),'bead',11);blip(140+R()*90,.12,90,'sawtooth',.05);for(let i=0;i<3;i++)bits.push({x:e.x+e.face*10,y:e.y-6,vx:(R()-.5)*90,vy:-40-R()*50,t:.3,c:pick(['#fff','#ffe66b','#ff7a1e']),z:2});if(e.a>(r?18:12)){e.st='';e.t=-.2}}},
 glass(e,dt,c,b,r,dm){if((e.n-=dt)>0)return;const m=rooms[lock];if(m){beam(m,R()<.5?1:0,R()<.5?1:-1,r?92:78);for(let i=0;i<(r?7:5);i++)zone(clamp(p.x+(R()-.5)*(i?150:10),(m.x+1.6)*T,(m.x+RW-1.6)*T),clamp(p.y+(R()-.5)*(i?130:10),(m.y+1.6)*T,(m.y+RH-1.6)*T),.75+i*.1,dm(16),'pane',15)}e.st='';e.t=-.5}});
/* two Martins, one rail. it turns slowly and comes after you */
let mart=null;const martins=()=>{const a=ents.find(e=>e.k==='railp'&&!e.dead&&e.wait<=0),b=ents.find(e=>e.k==='railq'&&!e.dead&&e.wait<=0);return a&&b?[a,b]:null};
const deepC=deepStep;deepStep=function(dt){deepC(dt);const M=mode==='play'&&lock>=0&&martins();if(!M)mart=null;else if(!(stopT>0)){const[a,b]=M;mart??={x:(a.x+b.x)/2,y:(a.y+b.y)/2,a:Math.atan2(b.y-a.y,b.x-a.x)};const d=Math.hypot(p.x-mart.x,p.y-mart.y)||1,v=Math.min(d,(a.angry||b.angry?40:30)*dt);mart.x+=(p.x-mart.x)/d*v;mart.y+=(p.y-mart.y)/d*v;mart.a+=dt*(a.angry||b.angry?.75:.55);
  const dx=b.x-a.x,dy=b.y-a.y,L=dx*dx+dy*dy||1,k=clamp(((p.x-a.x)*dx+(p.y-a.y)*dy)/L,.12,.88),qx=a.x+dx*k,qy=a.y+dy*k;if(Math.hypot(p.x-qx,p.y-qy)<7){if(p.roll>0){if(!mart.ok){mart.ok=1;word(p.x,p.y-22,'THROUGH!','#5cf2c2')}}else hitMe(Math.round(12*MEAN()),Math.atan2(p.y-qy||.1,p.x-qx||.1))}else mart.ok=0;if(mode!=='play')return}
 if(!blades.length&&!tapes.length)return;if(lock<0)return crewClear();if(stopT>0||mode!=='play')return;
 for(const b of blades){b.l-=dt;if(solid(b.x+b.vx*dt,b.y)){b.vx*=-1;SFX.tap();poof(b.x,b.y,'#ffe66b',3)}if(solid(b.x,b.y+b.vy*dt)){b.vy*=-1;SFX.tap();poof(b.x,b.y,'#ffe66b',3)}b.x+=b.vx*dt;b.y+=b.vy*dt;if(Math.hypot(b.x-p.x,b.y-(p.y-2))<10&&hitMe(b.d,Math.atan2(b.vy,b.vx))&&mode!=='play')return}blades=blades.filter(b=>b.l>0);
 for(const t of tapes){const e=t.e,c=Math.cos(t.a),s=Math.sin(t.a);if(e.dead){t.done=1;continue}if(t.out){t.len+=430*dt;if(t.len>210||solid(e.x+c*t.len,e.y+s*t.len)){t.out=0;t.hold=.22;SFX.spike()}}else if((t.hold-=dt)<0){t.len-=520*dt;if(t.len<8)t.done=1}
  const dx=p.x-e.x,dy=p.y-e.y,al=dx*c+dy*s,off=Math.abs(dx*s-dy*c);if(al>0&&al<t.len+4&&off<7&&hitMe(t.d,t.out?t.a:t.a+3.14)&&mode!=='play')return}tapes=tapes.filter(t=>!t.done)};
const drawC=drawChaos;drawChaos=function(){drawC();const M=martins();if(M){const[a,b]=M,L=Math.hypot(b.x-a.x,b.y-a.y);X.save();X.translate(a.x,a.y-3);X.rotate(Math.atan2(b.y-a.y,b.x-a.x));X.fillStyle='#0b071155';X.fillRect(0,8,L,3);X.fillStyle=INK;X.fillRect(0,-5,L,10);X.fillStyle='#c5cbd8';X.fillRect(0,-4,L,3);X.fillRect(0,2,L,2);X.fillStyle='#fff';X.fillRect(0,-4,L,1);X.fillStyle='#8894a8';for(let i=6;i<L;i+=9)X.fillRect(i,-1,2,3);X.restore()}for(const e of ents)if(e.st==='tapeout'&&!e.dead)for(const s of e.angry?[-.32,0,.32]:[0]){X.save();X.translate(e.x,e.y);X.rotate((e.a||0)+s);X.fillStyle=(tm*12|0)%2?'#ff547066':'#ff547030';X.fillRect(0,-7,210,14);X.restore()}
 for(const t of tapes){X.save();X.translate(t.e.x,t.e.y-1);X.rotate(t.a);X.fillStyle=INK;X.fillRect(0,-4,t.len,8);X.fillStyle='#ffd23c';X.fillRect(0,-3,t.len,6);X.fillStyle=INK;for(let i=6;i<t.len;i+=5)X.fillRect(i,-3,1,i%4?2:4);X.fillStyle='#c5cbd8';X.fillRect(t.len-3,-5,4,10);X.restore()}
 for(const b of blades){const x=Math.round(b.x),y=Math.round(b.y);if(b.l<.7&&(b.l*14|0)%2)continue;X.fillStyle='#0b071155';X.fillRect(x-7,y+6,14,3);X.save();X.translate(x,y);X.rotate(tm*22);X.fillStyle=INK;for(let i=0;i<4;i++){X.rotate(Math.PI/8);X.fillRect(-9,-4,18,8)}X.fillStyle='#dfe6f2';for(let i=0;i<4;i++){X.rotate(Math.PI/8);X.fillRect(-8,-2,16,4)}X.fillStyle='#c9304a';X.fillRect(-3,-3,6,6);X.fillStyle='#fff';X.fillRect(-1,-1,2,2);X.restore()}};
const bossC=bossStep;bossStep=function(e,dt,c){bossC(e,dt,c);if(mart&&(e.k==='railp'||e.k==='railq')&&e.st!=='rush'){const s=e.k==='railp'?-1:1;c.mx=clamp((mart.x+Math.cos(mart.a)*52*s-e.x)*3,-95,95);c.my=clamp((mart.y+Math.sin(mart.a)*46*s-e.y)*3,-95,95)}};
const killC=kill;kill=function(e,by){const was=e.dead;killC(e,by);if(range||was||!e.dead||!CREWOUT[e.k])return;const K=G.kc||{};if(CREW.includes(e.k))addBox(2);if(!ents.some(o=>o.big&&!o.dead&&o!==e))bark(CREWOUT[e.k]);cite('crew1');if(CREW.every(k=>K[k]||k==='railf'))cite('crew6')};
Object.assign(CITE,{crew1:['Trade dispute','You beat a member of the railing crew. The union has been informed. The union is one goat.',2],crew6:['Off the rails','You have beaten every one of the railing crew, except the two who run it. There is nothing left down here to stop anybody falling off things.',3]});CITE.crewjm=['Virtually undefeatable','You beat Josh AND Matt. They would like it noted that it was close, that the sun was in their eyes, and that you are hired.',3];CGROUP[1][1].push('crew1','crew6','crewjm');

/* ---- what they look like ---- */
ART.z_railp=pic(14,40,r=>{r(4,0,6,38,INK);r(5,1,4,36,'#c5cbd8');r(5,1,1,36,'#fff');r(8,1,1,36,'#8894a8');r(1,35,12,4,INK);r(2,36,10,2,'#8894a8')});
ART.z_bead=pic(26,16,(r,e)=>{e(13,10,12,5,'#ff7a1e');e(13,9,8,4,'#ffe66b');e(13,9,4,2.4,'#fff');r(4,2,2,3,'#ffe66b');r(19,0,2,4,'#ffe66b');r(12,1,2,3,'#fff')});
ART.z_pane=pic(32,34,r=>{r(0,0,32,32,INK);r(2,2,28,28,'#8fd8e4');r(2,2,28,3,'#e4ffff');for(let i=0;i<7;i++){r(6+i,18-i*2,3,3,'#e4ffff');r(16+i,24-i*2,2,3,'#e4ffff')}r(12,30,3,3,'#8894a8');r(20,30,3,3,'#8894a8')});
for(const n of[0,1]){const A=(k,w,h,f)=>ART[k+n]=pic(w,h,f);
 /* boots, jeans, hi-vis vest, and whatever's on his head */
 const man=(r,e,x,o)=>{const[y,W,lg]=[o.y||0,o.w||20,o.leg||11],l=x-W/2,sk=o.skin;r(l+2,y+34,6,lg-n,o.jean||'#33506e');r(l+W-8,y+34,6,lg-1+n,o.jean||'#33506e');r(l+1,y+32+lg,8,4,'#7a4a2a');r(l+W-9,y+32+lg,8,4,'#7a4a2a');r(l,y+17,W,19,o.vest);r(l,y+17,W,2,o.lite);if(!o.plain){r(l+3,y+17,3,19,'#e4e8ee');r(l+W-6,y+17,3,19,'#e4e8ee');r(l,y+28,W,3,'#e4e8ee')}r(x-3,y+17,6,10,o.shirt||'#4a5262');r(l,y+34,W,2,'#5a3a22');e(x,y+10,6.4,7,sk);
  if(o.side){r(x-8,y+6,3,7,o.side);r(x+5,y+6,3,7,o.side)}
  if(o.beard){r(x-6,y+11,2,5,o.beard);r(x+4,y+11,2,5,o.beard);r(x-5,y+15,10,3,o.beard);r(x-3,y+12,6,1,o.beard)}
  r(x-5,y+8,4,3,'#fff');r(x+1,y+8,4,3,'#fff');r(x-3,y+9,2,2,INK);r(x+2,y+9,2,2,INK);
  if(o.specs){for(const q of[-7,1]){r(x+q,y+7,6,1,INK);r(x+q,y+12,6,1,INK);r(x+q,y+7,1,6,INK);r(x+q+5,y+7,1,6,INK);r(x+q+1,y+8,1,1,'#cfeeff')}r(x-1,y+9,2,1,INK)}else{r(x-6,y+6,5,2,o.brow||INK);r(x+1,y+6-(o.odd||0),5,2,o.brow||INK)}
  r(x-3,y+14,6,1+n,INK);if(o.mous){r(x-5,y+12,10,2,o.mous);r(x-7,y+13,3,2,o.mous);r(x+4,y+13,3,2,o.mous);r(x-7,y+12,1,1,o.mous);r(x+6,y+12,1,1,o.mous)}
  if(o.cap){e(x,y+4,7.4,4.6,o.cap);r(x-7,y+5,14,2,o.cap);r(x+3,y+6,9,2,o.peak);r(x-1,y,3,1,o.peak);r(x-3,y+2,5,3,'#fff')}
  else if(o.hair){if(o.trim){e(x,y+3,7,3.4,o.hair);r(x-7,y+4,2,5,o.hair);r(x+5,y+4,2,5,o.hair);r(x-3,y-2,8,3,o.hair)}else e(x,y+4,7.6,4.8,o.hair);if(o.trim);else if(o.wild)for(let i=0;i<7;i++)r(x-10+i*3,y-3+[4,1,-1,-2,-1,1,4][i]+((i+n)%2?1:-1),2,7,i%2?o.hair:'#fff');else r(x-7,y+4,3,5,o.hair)}
  else{e(x,y+3,7.6,4,o.hat);r(x-9,y+4,18,2,o.hat);r(x-1,y-1,3,5,'#ffffff66');if(o.flag){r(x-4,y,8,4,'#2f6fc0');r(x-4,y+1,8,2,'#fff')}}};
 /* Chris: short, and the hat stays on */
 A('railm',46,43,(r,e)=>{man(r,e,22,{leg:5,w:18,vest:'#ff7a1e',lite:'#ffb070',cap:'#24304a',peak:'#c9304a',skin:'#e8b896',brow:'#5a3a22'});for(const[x,y]of[[3,20-n*4],[33,16+n*4]]){r(x+(x<20?6:-2),y+2,6,5,'#e8b896');r(x,y,10,10,INK);r(x+1,y+1,8,8,'#ffd23c');r(x+3,y+3,4,4,'#c9304a')}r(1,26-n*4,3,13,'#ffd23c');r(1,29-n*4,3,1,INK);r(1,33-n*4,3,1,INK)});
 /* Dave: old, glasses */
 A('railc',52,50,(r,e)=>{man(r,e,22,{y:1,w:22,vest:'#c6e02a',lite:'#eaff80',hat:'#c9304a',skin:'#ecc4a4',side:'#dfe0ea',specs:1});r(2,20+n*2,8,6,'#ecc4a4');r(1,25+n*2,7,9,'#c98a4a');r(33,22-n*3,8,6,'#ecc4a4');r(36,17-n*3,8,16,'#c9581a');for(let i=0;i<8;i++){const a=i*.785+n*.39;r(43+Math.cos(a)*8-2,16-n*3+Math.sin(a)*8-2,4,4,'#8894a8')}e(43,16-n*3,7.4,7.4,'#dfe6f2');e(43,16-n*3,2.4,2.4,INK)});
 /* Jim: old, and the hair does what it likes */
 A('raila',54,54,(r,e)=>{man(r,e,27,{y:5,w:22,vest:'#ff7a1e',lite:'#ffb070',hair:'#e4e4ec',wild:1,side:'#e4e4ec',skin:'#ecc0a0',brow:'#fff',odd:3});r(28,12,5,5,'#fff');r(30,14-n,2,2,INK);r(23,19,8,3,INK);r(24,19,2,1,'#fff');r(28,19,2,1,'#fff');const t=n*3;r(3,31-t,9,6,'#ecc0a0');r(42,31+t,9,6,'#ecc0a0');for(let i=0;i<27;i++){const y=26+Math.round((i-13)*t/9);r(i*2,y,2,8,INK);r(i*2,y+1,2,6,'#ffce3a');r(i*2,y+1,2,1,'#fff0a0')}r(21,28,12,4,'#5cf2c2');r(25+n*4,28,4,4,'#d8ffe8')});
 A('railw',52,52,(r,e)=>{man(r,e,24,{y:3,w:24,vest:'#8a5a34',lite:'#c98a4a',hat:'#3a3448',skin:'#e8b896',shirt:'#6a4426',jean:'#3a3448'});r(12,20,24,18,'#8a5a34');r(12,20,24,2,'#c98a4a');r(17,24,14,14,'#6a4426');r(14,4,20,18,INK);r(15,5,18,16,'#4a5262');r(15,5,18,2,'#8894a8');r(17,10,14,6,INK);r(18,11,12,4,n?'#fff6c0':'#2f7a5f');r(19,11,4,1,n?'#fff':'#5cf2c2');r(3,24+n*2,9,6,'#c98a4a');r(36,22-n*3,9,6,'#c98a4a');r(42,16-n*3,4,12,'#24303e');r(44,12-n*3,3,6,'#d9b34a');if(n){r(43,5,6,6,'#fff6c0');r(45,2,2,12,'#ffe66b');r(40,7,12,2,'#ffe66b')}});
 /* Ben: tall, ginger, moustache */
 A('raili',64,64,(r,e)=>{man(r,e,22,{y:4,w:22,leg:23,vest:'#c6e02a',lite:'#eaff80',hair:'#e8702a',trim:1,skin:'#f4cbb0',brow:'#c9581a',mous:'#e8702a'});r(4,24+n*2,7,16,'#f4cbb0');r(34,8-n*2,28,48,INK);r(36,10-n*2,24,44,'#8fd8e4');r(36,10-n*2,24,3,'#e4ffff');for(let i=0;i<12;i++){r(40+i,38-i*2-n*2,3,3,'#e4ffff');r(46+i,46-i*2-n*2,2,3,'#cdf4fa')}r(31,26-n*2,9,6,'#5a3a22');r(31,42-n*2,9,6,'#5a3a22')});
 A('railr',50,48,(r,e)=>{man(r,e,21,{vest:'#ff7a1e',lite:'#ffb070',hat:'#2f7a5f',skin:'#e8b896',brow:'#5a3a22',shirt:'#3a3448'});r(14,8,14,4,'#24303e');r(15,9,5,2,'#ffe66b');r(22,9,5,2,'#ffe66b');r(1,24+n*2,8,5,'#e8b896');r(0,28+n*2,11,9,'#c9803a');r(1,29+n*2,9,2,'#fff6e2');for(let i=0;i<4;i++)r(1+i*3,25+n*2,1,3,'#dfe6f2');r(32,21-n*3,8,5,'#e8b896');r(34,14-n*3,12,8,INK);r(35,15-n*3,10,6,'#2f8fb0');r(36,21-n*3,5,8,'#24303e');r(35,28-n*3,8,4,INK);r(46,17-n*3,4,2,'#dfe6f2')});
 /* the Martins: father and son, El Salvador's colours on both hats */
 for(const[k,o]of[['railp',{hat:'#fff',side:'#8a8690',brow:'#3a3440',jean:'#33506e'}],['railq',{hat:'#ffd23c',side:'#1a1418',brow:'#1a1418',jean:'#4a4030'}]])A(k,40,48,(r,e)=>{man(r,e,20,{vest:'#c6e02a',lite:'#eaff80',skin:'#b98058',flag:1,...o});r(5,23+n,7,5,'#b98058');r(28,23+n,7,5,'#b98058');r(9,25+n,22,5,'#5a3a22');r(9,25+n,22,1,'#8a5a34')});
 /* the two who run it */
 A('railf',48,52,(r,e)=>{man(r,e,23,{y:4,w:22,vest:'#c6e02a',lite:'#eaff80',hat:'#fff',skin:'#e0ac88',shirt:'#24507a',jean:'#24303e',beard:'#5a3a22',brow:'#5a3a22'});r(17,3,12,2,'#ff7a1e');r(3,24+n*2,8,5,'#e0ac88');r(0,22+n*2,11,16,'#7a4a2a');r(1,24+n*2,9,13,'#fff6e2');r(3,21+n*2,5,3,'#8894a8');for(let i=0;i<4;i++)r(2,26+i*3+n*2,7-(i%2)*2,1,i===1?'#c9304a':'#8a8298');r(34,20-n*5,8,5,'#e0ac88');r(38,10-n*5,6,12,INK);r(39,12-n*5,4,7,'#6fc6ff')});
 /* Josh: old brown work gear full of holes, no belt, and everybody can see what that leads to */
 A('railj',50,54,(r,e)=>{const B='#a8733c',D='#7d5226',S='#e8b896';man(r,e,24,{y:5,w:24,vest:B,lite:'#c99355',plain:1,hat:'#fff',skin:S,shirt:'#6a707c',jean:B,brow:'#4a3020'});r(18,4,12,2,'#24507a');
  r(12,24,2,13,D);r(34,24,2,13,D);r(20,22,1,13,D);r(27,22,1,13,D);r(14,31,4,4,D);r(15,32,2,2,'#6a707c');r(29,27,5,4,D);r(30,28,3,2,'#6a707c');r(30,33,2,2,D);r(12,34,3,1,'#c99355');
  /* the shorts */r(13,35,22,7,'#fff');r(13,35,22,2,'#c9304a');r(15,35,3,1,'#fff');r(22,35,3,1,'#fff');r(29,35,3,1,'#fff');for(const[a,b]of[[15,38],[20,40],[24,38],[29,40],[32,38]]){r(a,b,1,1,'#ff5470');r(a+2,b,1,1,'#ff5470');r(a,b+1,3,1,'#ff5470');r(a+1,b+2,1,1,'#ff5470')}
  r(13,42,22,2,B);r(13,42,22,1,D);r(23,42,2,2,D);r(14,45,5,3,D);r(15,46,3,1,S);r(29,44,4,4,D);r(30,45,2,2,S);
  r(1,25-n*3,10,6,B);r(3,27-n*3,3,2,D);r(0,20-n*3,7,6,S);r(0,12-n*3,8,9,'#fff');r(0,12-n*3,8,2,'#7a4a2a');r(7,14-n*3,2,4,'#fff');if(n){r(2,5,2,3,'#ffffff88');r(5,3,2,3,'#ffffff66')}
  r(37,23+n*2,9,6,B);r(38,26+n*2,12,16,'#d9b34a');r(39,28+n*2,10,13,'#eaf2ff');r(40,30+n*2,8,1,'#2f6fc0');r(40,33+n*2,3,5,'#2f6fc0');r(44,33+n*2,4,1,'#2f6fc0');r(44,36+n*2,4,2,'#2f6fc0')})}
const crewFace={railm:['#24443a',1.7,0,20],railc:['#3a4414',1.7,0,20],raila:['#5a3414',1.6,0,20],railw:['#2a2430',1.7,0,22],raili:['#1a3a4a',1.7,9,28],railr:['#5a3414',1.7,0,20],railp:['#24507a',1.7,0,20],railq:['#24507a',1.7,0,20],railf:['#24303e',1.8,0,22],railj:['#3a2430',1.7,0,22]};
for(const k in crewFace){const[c,s,x,y]=crewFace[k];ART['pd_'+k]=[big(k+'0',c,s,x,y)];WHO[k]=[BNAME[k],'pd_'+k]}
const citeC=cite;cite=function(k){if(CITE[k])citeC(k)};

/* ---------- Josh and Matt ----------
   one's always covering for the other, and they pick each other up. both have to go down inside ten seconds */
const JM=['railf','railj'],jmOther=e=>ents.find(o=>o!==e&&JM.includes(o.k)&&!o.dead);let jmT=0,jmC=0;
const hurtJ=hurt;hurt=function(e,d,ang,kb,by){if(!JM.includes(e.k)||range)return hurtJ(e,d,ang,kb,by);if(e.ko>0)return;const o=jmOther(e);if(o&&!(o.ko>0)&&JM[jmC]===e.k){d*=.3;if(!((e.cw||0)>tm)){e.cw=tm+.7;word(e.x,e.y-34,'COVERED','#6fc6ff');blip(900,.05,700,'square',.06)}}return hurtJ(e,d,ang,kb,by)};
const killJ=kill;kill=function(e,by){if(!JM.includes(e.k)||range||e.dead)return killJ(e,by);const o=jmOther(e);
 if(o&&!(o.ko>0)){e.hp=1;e.ko=e.stun=10;e.st='';e.t=0;e.hop=0;e.gone=0;SFX.boom();shake=8;frozen=.2;poof(e.x,e.y,'#ffce3a',30,120);if(!G.jmTold){G.jmTold=1;radio('He\'s DOWN! But the other one\'ll pick him up! Ten seconds! Drop him too!')}bark(`${BNAME[e.k]} is down! ${BNAME[o.k]} is on his way over!`);return}
 if(o){o.ko=0;o.dead=true;poof(o.x,o.y,'#fff6dc',40,130)}killJ(e,by);if(G.ot){G.ot.pay+=5000;word(p.x,p.y-34,'+$5,000','#ffd23c')}cite('crewjm')};
const nearJ=near;near=function(x,y,r,f){return nearJ(x,y,r,e=>!(e.ko>0)&&(!f||f(e)))};
const deepJ=deepStep;deepStep=function(dt){deepJ(dt);if(mode!=='play'||lock<0)return;const L=ents.filter(e=>JM.includes(e.k)&&!e.dead);if(!L.length)return;if((jmT-=dt)<0){jmT=6;jmC=1-jmC}
 for(const e of L)if(e.ko>0){const a=e.ko;e.ko-=dt;e.stun=Math.max(.05,e.ko);if(Math.ceil(a)!==Math.ceil(e.ko)&&e.ko>0){word(e.x,e.y-34,Math.ceil(e.ko),'#ffce3a');SFX.tick()}if(e.ko<=0){e.ko=0;e.stun=0;e.hp=e.max*.35;SFX.level();shake=6;poof(e.x,e.y,'#5cf2c2',30,110);word(e.x,e.y-40,'BACK TO WORK','#5cf2c2')}}};
const afterJ=afterDark;afterDark=function(){afterJ();const L=ents.filter(e=>JM.includes(e.k)&&!e.dead&&e.wait<=0);if(L.length>1&&!L.some(e=>e.ko>0))for(const e of L)if(JM[jmC]===e.k){const x=Math.round(e.x),y=Math.round(e.y-6);X.strokeStyle=(tm*6|0)%2?'#6fc6ff':'#cfeeff';X.lineWidth=2;X.beginPath();X.ellipse(x,y,21,29,0,0,7);X.stroke();X.fillStyle='#6fc6ff22';X.fill()}};
