/* ---------- the last floor, done properly ----------
   beat the Chairman and he plugs himself in. then it's the machine: break both sprockets, the cover drops, hit the motor. three times.
   then the handle, which lies to you, and which takes two */
Object.assign(BOSS,{master:{still:1,gap:[1.7,1.15],m:['tent','hook','ring','beam','spin','notes'],shot:'bolt17',ring:'bolt17',zone:'door',red:'It is pulling HARDER!'}});
BNAME.master='The Master Opener';BNAME.sprock='Drive sprocket';
Object.assign(KIND,{master:{hp:3700,sp:0,dmg:17,xp:1200,c:400,w:44,h:26,boss:1},sprock:{hp:280,sp:0,dmg:14,xp:40,c:12,w:11,h:10,ai:'turret',shot:'bolt17'}});
Object.assign(TALK,{
 plug:chat2("chair!:No. No no no. You don't UNDERSTAND.|h:It's over, buddy. Come on. Sit down.|chair!:If it OPENS, they LEAVE!|h:Who leaves?|chair!:EVERYBODY! You open the door and EVERYBODY LEAVES!|b:Joel, he has got his hand on the big switch.|chair!:Then nobody opens ANYTHING! Not ever! Not ANYWHERE!|u:He's put the whole thing on lockdown! It's waking UP!|master:QUORLLIFT. MASTER UNIT. CLOSING.|d:The SPROCKETS, kid! It can't pull without its sprockets!|h:Break the sprockets, drop the cover, hit the motor. ...Yeah. I've done this on a Tuesday."),
 again:chat2("master:QUORLLIFT. MASTER UNIT. STILL CLOSING.|h:Round two, big fella.|g:Round two of WHAT? It hit you with a DOOR."),
 win23:chat2("master:PLEASE CALL... A... PROFESSIONAL...|h:You called one.|b:It has stopped! Joel! It has STOPPED! ...Nothing is opening.|u:The motor's dead. The door's not. It's still holding, and there's nobody left to tell it to quit.|h:So we do it by hand.|chair!:You can't. It takes two. It has always taken two. My father built it that way.|h:I know. I read page two.|d:Kid. Listen. ...They've stopped humming.|h:Everybody on the handle. NOW.")});
/* Dennis has met him. it was in the appointment book */
{const l=TALK.dennis23.find(l=>l.t.startsWith('The Chairman? Nobody'));if(l)l.t='The Chairman? One cavity, upper left. And he BITES. His old man started the company. Doors. Good ones, too.'}
after(TALK.floor23,'I did not know it was so... warm',say('gus','I did. Hello, you old lump.'),say('chet','She\'s bigger than I remember.'),say('gus','You were further away, by the end.'));
after(TALK.dennis23,'That\'s why I got up off the couch',say('brenda','Joel? When you have hold of it. Remember what I said.'),say('hero','You\'ll never tell me to let go.'),say('brenda','Not ever.'));

/* ---- the machine ---- */
const finNow=()=>G.fin===TF(),third=e=>Math.min(2,Math.floor((e.max-e.hp+1)/(e.max/3))),gateOf=e=>e.max*(2-e.cyc)/3;
function sprocks(e){const m=rooms[lock];for(const s of[-1,1]){const q=spawn('sprock',(m.x+CX+s*6.4)*T+8,(m.y+8+e.cyc*1.4)*T+8,.8);q.hp=q.max*=1+.2*e.cyc}}
function setMaster(e){const m=rooms[lock];e.x=(m.x+CX)*T+8;e.y=(m.y+6.6)*T;e.cyc=Math.min(2,G.finC|0);e.hp=e.max*(3-e.cyc)/3;if(e.cyc)e.angry=1;e.open=0;e.row=6;e.fin=1;e.tuned=0;sprocks(e)}
const spawnF=spawn;spawn=function(k,x,y,w){if(k==='chairman'&&FL()===LAST&&finNow()&&!range){const e=spawnF('master',x,y,w);setMaster(e);return e}return spawnF(k,x,y,w)};
const talkF=talk;talk=function(lines,done){return talkF(lines===TALK.chairman&&finNow()&&ents.some(e=>e.k==='master')?TALK.again:lines,done)};
const killF=kill;kill=function(e,by){
 if(!range&&e.k==='chairman'&&FL()===LAST&&!finNow()){e.hp=1;e.stun=9;ents=[e];shots=[];zones=[];beams=[];G.fin=TF();SFX.boom();shake=10;buzz('boss');(G.kc??={}).chairman=(G.kc.chairman|0)+1;return talk(TALK.plug,()=>{ents=[];heal(Math.round(maxHp()*.5));p.pot++;p.inv=2;spawn('chairman',p.x,p.y,1.4);SFX.gate();shake=12;checkpoint()})}
 if(e.k==='master'&&!range&&gateOf(e)>1){e.hp=gateOf(e);return}
 killF(e,by);if(e.k==='master'&&e.dead){cite('master');bigCue()}};
const hurtF=hurt;hurt=function(e,d,ang,kb,by){if(e.k!=='master'||range)return hurtF(e,d,ang,kb,by);
 if(!(e.open>0)){if(!((e.qw||0)>tm)){e.qw=tm+.6;SFX.tap();blip(500,.08,380,'square',.1);word(p.x+(e.x-p.x)*.6,p.y+(e.y-p.y)*.6-10,'BREAK THE SPROCKETS','#c5bacf')}return}
 hurtF(e,d,ang,0,by);if(!e.dead&&e.hp<gateOf(e))e.hp=gateOf(e)};
/* aim at the sprockets till the cover's off, then at the motor */
const nearF=near;near=function(x,y,r,f){const M=lock>=0&&ents.find(e=>e.k==='master'&&!e.dead);if(!M)return nearF(x,y,r,f);if(M.open>0){const b=nearF(x,y,r+30,e=>e===M&&(!f||f(e)));if(b)return b}return nearF(x,y,r,e=>e!==M&&(!f||f(e)))||nearF(x,y,r,f)};
const ARRIVE=[['boiler','Chet','She\'s down one gear! KEEP GOING, JOEL!'],['randy','Brenda','Two thirds! It is only a QUARTER HORSE! It is hardly a horse at ALL!'],['foreman','Dustin','Last one, buddy! It\'s got nothing left but the NOISE!']];
const deepF=deepStep;deepStep=function(dt){deepF(dt);if(mode!=='play'||FL()!==LAST)return;const M=ents.find(e=>e.k==='master'&&!e.dead);if(!M||lock<0){lookUp=Math.max(0,lookUp-dt*60);return}const m=rooms[lock];lookUp=Math.min(58,lookUp+dt*60);
 if(!M.tuned){M.tuned=1;play('machine')}if(M.wait>0)return;
 if(M.open>0){M.open-=dt;if(R()<.4)bits.push({x:M.x+(R()-.5)*40,y:M.y,vx:(R()-.5)*60,vy:-50,t:.5,c:R()<.5?'#ffce3a':'#ff7a1e',z:2});
  const hit=M.hp<=gateOf(M)+1;if(hit||M.open<=0){M.open=0;M.st='';M.t=0;shots=[];SFX.gate();shake=8;bigCue();if(hit){const a=ARRIVE[M.cyc];G.finC=++M.cyc;checkpoint();queue.unshift({who:a[1],pic:url(ART[{Chet:'pChet',Brenda:'pBrenda',Dustin:'pDust'}[a[1]]]?.[0]||ART.pBrenda[0]),t:a[2]});heal(Math.round(maxHp()*.25));callPal(a[0])}else word(M.x,M.y+30,'COVER\'S BACK ON','#ff5470');sprocks(M)}}
 else if(!ents.some(e=>e.k==='sprock'&&!e.dead)){M.open=M.cyc>1?8:9.5;M.stun=2.2;M.st='';shots=[];SFX.crit();SFX.boom();shake=10;buzz('big');bigCue('COVER\'S OFF!','Hit the motor!');setTimeout(()=>{if(mode==='play')bigCue()},2200)}
 /* whole rows of door sections come down */
 if((M.row-=dt)<0){M.row=[8,6.4,5][M.cyc];const L=p.x<(m.x+CX)*T+8,y=clamp(p.y+(p.ly||0)*14,(m.y+9)*T,(m.y+RH-2)*T),d=Math.round(13*MEAN());for(let i=0;i<(M.cyc>1?8:5);i++){const x=L?(m.x+2.4+i*2.1)*T:(m.x+RW-2.4-i*2.1)*T;zone(x,y,1.15+i*.07,d,'door',17)}if(M.cyc>1)for(const s of[-1,1])zone(p.x,y+s*34,1.3,d,'door',17);SFX.steam()}};
const beginF=begin;begin=function(){if(G.floor!==LAST)G.fin=G.finC=0;/* it's hard enough down here without every punishment there is */else if(G.curse?.length>2)G.curse=G.curse.slice(-2);lookUp=0;beginF()};
/* the picture changes when the cover's off */
const putF=put;put=function(n,x,y,f,fl,g){if((n==='master0'||n==='master1')&&ents.some(e=>e.k==='master'&&e.open>0))n=n.replace('master','masterO');return putF(n,x,g?y:y+(n.startsWith('master')?12:0),n.startsWith('master')?false:f,fl,g||X)};
const hordeF=horde;horde=function(m){hordeF(m);if(G.floor===LAST&&m.type==='fight')setTimeout(()=>mode==='play'&&lock>=0&&!pal&&callPal(nextPal()),1400)};

/* ---- between twenty-two and twenty-three ---- */
PASS.splice(0,PASS.length,
 ['22a','A small party',['np_doreen','np_norm','np_ivy','np_gwen'].filter(k=>ART[k]),'#5a3a2a','Goat','They have made a BANNER. It says "GOAT". It says "and Joel" on the back.'],
 ['22b','The ducks',['duck0','bigduck0','duck1'],'#1f6d80','Brenda','They are SALUTING you, Your Majesty.'],
 ['22c','Factory seconds, on a break',['opener0','np_seven','armbot0'],'#4a3a24','Brenda','That noise was the cable. We have one cable. We HAD one cable.'],
 ['22d','Nobody\'s ever been here',['eyes'],'#0c0a14','Dustin','How many floors IS it between 22 and 23?'],
 ['22e','The top of the machine',['sprock0','sprock1'],'#2a0a10','Goat','I regret NOTHING!']);
ART.crowd=['np_norm','np_ivy','front0','np_gwen','beryl0','np_marge','coach0','np_otis','lorraine0','np_seven','billy0','np_marv'].filter(k=>ART[k]);

/* ---- the handle ---- */
HELP.splice(0,HELP.length,[0,'','It hasn\'t moved in nine hundred years.'],[.09,'Goat','Stand aside. I have a NECK.'],[.17,'Dennis','I waited two seasons for this. HEAVE!'],[.36,'Dustin','I\'ve got seven left. SHOVE OVER.'],[.43,'Chet','Budge up, Gus.'],[.58,'Gus','Not letting go this time, Chet?'],[.64,'Chet','Not this time.'],[.8,'Boiler Karen','Did somebody say there was a STUCK HANDLE?'],[.86,'The whole queue','HEAVE!']);
const LIES=[[.24,'Brenda','You can let go now, Joel. It is done. You are safe.','Brenda','That was NOT me! That was the TAPE! HOLD ON!'],
 [.48,'Dustin','Nobody\'s coming, buddy. You can let go.','Dustin','Don\'t you listen to it. I\'m RIGHT HERE.'],
 [.7,'Joel','It\'s nearly beer time. Anybody would let go.','Goat','That is not even a good impression.']];
const LASTBIT=[[0,'Brenda','It has stuck! There are four thousand of us, Joel, and it has STUCK!'],[2.7,'Dennis','It isn\'t how many, kid. Page two. Somebody\'s got to hold the OTHER END.'],[5.6,'Joel','Hey. Quorl. This was in your dad\'s van. The door was never locked. It was the hinge.'],[8.8,'The Chairman','"Come and find me. I\'ll hold the other end."'],[11.6,'The Chairman','...How do you hold it?'],[13.6,'Joel','Both hands. And don\'t let go.'],[15.4,'The Chairman','I won\'t.']];
pullScene=function(){play('finale');let on=false;const b=$('proact'),win=()=>{if(!SCENE||SCENE.won)return;const s=SCENE;s.won=s.t;s.v=1;b.hidden=true;b.style.minWidth='';b.classList.remove('lie');$('proskip').hidden=true;cap('','');play('');SFX.gate();SFX.boom();buzz('boss');s.shake=16;cite('end');if(!s.slips&&s.seen>2)cite('held');setTimeout(goHome,4600)};
 const label=t=>{if(b.textContent!==t)b.textContent=t};
 scene({skip:win,v:0,h:-1,li:0,lie:0,st:0,sb:-1,slips:0,seen:0,step(dt){const s=SCENE;if(s.won)return;const a=s.v;
  if(s.lie>0){const L=LIES[s.li];s.lie-=dt;s.shake=Math.max(s.shake,3);label('LET GO');b.classList.add('lie');if(!on&&s.lie<3){s.slips++;s.v=Math.max(0,s.v-.17);s.lie=0;s.li++;SFX.dead();buzz('big');s.shake=12;cap(L[3],L[4]);s.hold=2.6}else{s.v=Math.min(.9,s.v+dt*.022);if(s.lie<=0){s.seen++;s.li++;SFX.level();cap(L[3],L[4]);s.hold=2.6}}}
  else{b.classList.remove('lie');if(s.hold>0)s.hold-=dt;
   if(s.v>=.9&&s.st<17){label('Hold on');if(on){s.st+=dt;s.shake=Math.max(s.shake,2)}else s.st=Math.max(0,s.st-dt*.5);let k=-1;LASTBIT.forEach((q,i)=>{if(s.st>=q[0])k=i});if(k!==s.sb&&k>=0){s.sb=k;cap(LASTBIT[k][1],LASTBIT[k][2]);if(k===6){SFX.level();buzz('big')}else SFX.tick()}}
   else{label(on?'Hold it':'Hold to pull');s.v=clamp(s.v+(on?s.st>=17?.06:.078:s.st>=17?-.01:-.045)*dt,0,1);if(s.st<17)s.v=Math.min(.9,s.v);
    const L=LIES[s.li];if(L&&on&&s.v>=L[0]){s.lie=3.6;cap(L[1],L[2]);blip(300,.7,180,'sawtooth',.1)}
    else if(!(s.hold>0)){let h=0;HELP.forEach((q,i)=>{if(s.v>=q[0])h=i});if(h>s.h){s.h=h;cap(HELP[h][1],HELP[h][2]);if(h)SFX.level()}if(s.st>=17&&!s.fin){s.fin=1;cap('Everybody','HEAVE!');SFX.level()}}}}
  if(on){s.shake=Math.max(s.shake,1+s.v*2);if((a*50|0)!==(s.v*50|0)){SFX.spike();if((s.v*50|0)%4===0)buzz('hit')}}if(s.v>=.999)win()},
 draw(t){const s=SCENE,cx=VW/2|0,fl=Math.round(VH*.56),pull=Math.round(s.v*26)+(s.won?14:0),lie=s.lie>0;X.fillStyle='#12060a';X.fillRect(-9,-9,VW+18,VH+18);
  for(let i=0;i<7;i++){X.fillStyle=i%2?'#241018':'#1c0c14';X.fillRect(i*VW/7|0,0,VW/7+1|0,fl)}
  const gear=(x,y,r,a,c)=>{X.save();X.translate(x,y);X.rotate(a);X.fillStyle=c;X.beginPath();X.arc(0,0,r,0,7);X.fill();for(let i=0;i<12;i++){X.rotate(.5236);X.fillRect(r-3,-5,10,10)}X.fillStyle='#0006';X.beginPath();X.arc(0,0,r*.62,0,7);X.fill();X.restore()},w=s.won?0:Math.sin(t*3)*.03-s.v*2.4;
  gear(cx-78,fl-150,52,w,'#5a4a3a');gear(cx+80,fl-120,60,-w*.87,'#6a5240');gear(cx+6,fl-196,38,-w*1.3,'#7a6048');
  X.fillStyle=INK;X.fillRect(cx-58,fl-150,116,46);X.fillStyle='#8f94a6';X.fillRect(cx-56,fl-148,112,42);X.fillStyle='#c5cbd8';X.fillRect(cx-56,fl-148,112,3);X.fillStyle=s.won?'#24303e':lie?'#ffce3a':(t*3|0)%2?'#ff3b4a':'#8f1f33';X.fillRect(cx-44,fl-136,12,12);X.fillRect(cx+32,fl-136,12,12);X.fillStyle=INK;X.font='700 12px Silk,monospace';X.textAlign='center';X.fillText(lie?'LET GO':'MASTER',cx,fl-126);
  const y=fl-104+pull;for(let i=0;i<8;i++){X.fillStyle=i%2?'#8894a8':'#c5cbd8';X.fillRect(cx-3,fl-104+i*((pull+14)/8)|0,6,Math.ceil((pull+14)/8))}Q2('handle',cx,y+62,1.3);
  X.fillStyle='#2e1c20';X.fillRect(-9,fl,VW+18,VH);X.fillStyle='#432a2c';X.fillRect(-9,fl,VW+18,3);const q=on&&!s.won?Math.round(Math.sin(t*40)):0,v=Math.max(s.v,s.top||0);s.top=v;
  /* everybody he's ever met, turning up a few at a time */
  const C=ART.crowd,n=clamp((v-.45)/.42,0,1)*C.length|0;for(let i=n-1;i>=0;i--){const a=ART[C[i]],k=a.width>30?.8:1.2,x=cx+(i%2?1:-1)*(24+(i>>1)*15);Q2(C[i],x,fl+66+(i%4)*6+(i%3?q:-q),k)}
  if(v>=.8)Q2('boiler0',cx+62,fl+44+q,1.2);if(v>=.43){Q2('np_gus',cx+50,fl+22+q,1.4)}if(v>=.36)Q2('dustin0',cx+22,fl+10-q,1.5);if(v>=.86)Q2('lord0',cx-66,fl+44-q,1.2);if(v>=.17)Q2('toad0',cx-34,fl+20+q,1.6);if(v>=.43)Q2('chet0',cx+38,fl+18-q,1.1);Q2(dressed('u',0),cx-5,fl+14+q+(s.won?0:Math.round(s.v*4)),2);if(v>=.09)Q2('goat0',cx+15,fl+22-q,1.7,true);
  if(s.st>=15||s.won){Q2('chairman0',cx-24,fl+13+q,1)}else if(s.v>=.88||s.st>0)Q2('chairman0',Math.max(28,cx-84+s.st*2|0),fl+92,1);
  if(!s.won){X.fillStyle=INK;X.fillRect(cx-51,fl-117,102,9);X.fillStyle=lie?'#ffce3a':'#ff5470';X.fillRect(cx-50,fl-116,100*s.v|0,7)}
  if(lie){X.fillStyle=`rgba(255,40,60,${.13+.09*Math.sin(t*14)})`;X.fillRect(-20,-20,VW+40,VH+40);X.font='700 20px Silk,monospace';X.textAlign='center';X.fillStyle='#ff5470';for(let i=0;i<3;i++)X.fillText('LET GO',cx+Math.sin(t*3+i*2)*40|0,fl-220+i*50+Math.sin(t*5+i)*8|0)}
  if(s.st>=15||s.won){X.fillStyle=`rgba(255,240,200,${s.won?clamp((s.t-s.won)/2.6,0,1):.08+.06*Math.sin(t*12)})`;X.fillRect(-20,-20,VW+40,VH+40)}if(s.won&&s.t-s.won>.3){X.fillStyle='#7a2430';X.font='700 26px Silk,monospace';X.fillText('CLUNK.',cx,VH*.4)}}});
 b.style.minWidth='250px';b.textContent='Hold to pull';b.hidden=false;b.onclick=e=>{if(!e.detail&&SCENE&&!SCENE.won){if(SCENE.lie>0)SCENE.lie=.01,on=true,setTimeout(()=>{on=false},60);else if(SCENE.v>=.9&&SCENE.st<17)SCENE.st+=1.4;else SCENE.v=Math.min(1,SCENE.v+.06)}};b.onpointerdown=e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch(_){}on=true;wake()};for(const k of['onpointerup','onpointercancel','onlostpointercapture'])b[k]=()=>{on=false};b.onpointerleave=null;addEventListener('blur',()=>{on=false},{once:true})};

/* ---- home, with the ends tied ---- */
after(HOME,'Monday. Seven thirty',...chat2("chair!:Can I... bring the van?|h:You'd BETTER bring the van.|d:And YOU. Quorl, junior. You're nine hundred years late for your three-fifteen.|chair!:...Will it hurt?|marlo:Nobody's brave with their mouth open, love. You just hold still and hum.|chair!:...Mm. Mm-hm."));
after(HOME,'A real SINK, Joel',...chat2("gus:I'll hold the torch.|c:Yeah. You will."));
{const i=HOME.findIndex(l=>l.t.startsWith('I have moved into the radio'));HOME.splice(i,1,...chat2("b:Joel? They have turned the show off. There is nobody watching any more.|h:You okay with that?|b:I thought I would mind. I have moved into the radio in your truck. It has four buttons. I love all of them."))}
/* the last word */
const COUCH=chat2("h:Beer. Couch. Bed. In that order.|g:What is this programme?|h:Home renovation.|g:...They've hung that door upside down.|h:Yep.|fuzz:*ring ring*|h:...Hello?|fuzz:Is your garage door running?|h:...|g:Say nothing.|h:Yeah, buddy. It is.|fuzz:...Oh. Good. See you Monday.|g:That was the CHAIRMAN.|h:He's getting the hang of it.");
const talkC=talk;talk=function(lines,done){return talkC(SCENE&&done===credits&&lines[0]?.t.startsWith('Beer. Couch.')?COUCH:lines,done)};
{const a=AFTER.find(q=>q[0]==='chairman');if(a)a[2]='Started on Monday at seven thirty. Drove his dad\'s van. No cavities.'}
