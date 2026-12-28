/* ---------- floor six: Head Office, where K.E.V.I.N. has switched Brenda off ---------- */
THEMES.push({card:['Floor 6','Head Office'],tune:'office',bg:'#aeb8c4',dark:.05,lamp:150,time:780,big:1,haz:'shock',hazd:9,bag:['intern','intern','drone','clerk','chair'],late:['clerk','printer','printer','shred','chair'],key:'hr',boss:'kevin',
 lockT:'This door is for staff. Staff have a pass. Janet in HR issues the passes. Janet does not issue passes.',keyT:'You are holding a staff pass. That is not normal. Please put it down.',
 sk:{start:['#c3ccd8','#bbc5d2','#a9b4c3','#dfe5ec'],fight:['#c3ccd8','#bbc5d2','#a9b4c3','#dfe5ec'],loot:['#c9d6d0','#c0cec7','#aebdb6','#dfe5ec'],safe:['#8a5a3c','#966544','#734a30','#3f7a72'],key:['#d8cbd6','#cfc1cd','#bcaebb','#e8dfe8'],boss:['#eef2f6','#e3e9ef','#cfd7e0','#f7f9fb']}});
/* until three of his servers are smashed: no citations, no safe room, no Brenda */
const lockdown=()=>!!G&&G.floor===6&&(G.srv|0)<3,shutBoss=()=>!G.won&&(!G.key||lockdown());
Object.assign(BOSS,{
 hr:{gap:[1.6,1.05],m:['notes','tent','spin','rush'],shot:'note',ring:'staple',zone:'stamp',add:'intern',addT:'',red:'A complaint has been filed about you. By me.'},
 kevin:{still:1,gap:[1.5,.95],m:['beam','ring','tent','spin','notes'],shot:'staple',ring:'pixel',zone:'stamp',add:'drone',addT:'',red:''}});
Object.assign(BNAME,{hr:'Janet from HR',kevin:'K.E.V.I.N.'});
Object.assign(KIND,{
 intern:{hp:22,sp:54,dmg:9,xp:8,c:2,w:5,h:4,ai:'dash',dash:175},clerk:{hp:27,sp:32,dmg:9,xp:9,c:4,w:5,h:4,ai:'shoot',shot:'staple'},chair:{hp:26,sp:135,dmg:10,xp:8,c:3,w:6,h:5,ai:'bounce'},drone:{hp:16,sp:50,dmg:8,xp:7,c:3,w:6,h:5,fly:1,ai:'wobble'},
 printer:{hp:40,sp:0,dmg:9,xp:10,c:5,w:7,h:5,ai:'turret',shot:'note'},shred:{hp:32,sp:34,dmg:12,xp:10,c:5,w:6,h:5,ai:'shell'},
 hr:{hp:470,sp:34,dmg:12,xp:110,c:50,w:10,h:9,boss:1},kevin:{hp:1250,sp:0,dmg:14,xp:260,c:150,w:20,h:13,boss:1}});
/* ---- his scanners: a red line sweeps the room, and you roll through it ---- */
let beams=[],beamT=6;
function beam(m,ax,dir,sp=78){const L=ax?RW:RH;beams.push({ax,dir,sp,m:m.c,pos:((ax?m.x:m.y)+(dir>0?1:L-1))*T,w:.8})}
function beamStep(dt){const m=rooms[lock];if(!m){beams=[];beamT=4;return}
 if((FL()===6||FL()===11)&&m.type==='fight'&&(beamT-=dt)<0){beamT=8+R()*3;if(FL()===11)SFX.steam();beam(m,R()<.5?1:0,R()<.5?1:-1)}
 for(const b of beams){if(b.w>0){b.w-=dt;if(b.w<=0)blip(220,.5,440,'sawtooth',.09);continue}b.pos+=b.dir*b.sp*dt;const d=Math.abs((b.ax?p.x:p.y)-b.pos);if(d<4){if(p.roll>0){if(!b.ok){b.ok=1;word(p.x,p.y-22,'THROUGH!','#5cf2c2')}}else hitMe(Math.round(10*MEAN()),b.ax?(b.dir>0?0:3.14):(b.dir>0?1.57:-1.57))}const a=(b.ax?m.x:m.y)*T,e=a+(b.ax?RW:RH)*T;if(b.pos<a+12||b.pos>e-12)b.done=1}beams=beams.filter(b=>!b.done)}
function beamDraw(){const rc=FL()===11?'#4fc8f8':'#ff3b4a';for(const b of beams){const m=rooms[b.m],x=m.x*T+T,y=m.y*T+T,w=(RW-2)*T,h=(RH-2)*T,on=b.w<=0;X.fillStyle=on?rc+'44':(tm*14|0)%2?rc+'55':rc+'11';const P_=Math.round(b.pos);if(b.ax){X.fillRect(P_-6,y,12,h);X.fillStyle=on?rc:rc+'88';X.fillRect(P_-1,y,2,h);if(on){X.fillStyle='#fff';X.fillRect(P_,y,1,h)}}else{X.fillRect(x,P_-6,w,12);X.fillStyle=on?rc:rc+'88';X.fillRect(x,P_-1,w,2);if(on){X.fillStyle='#fff';X.fillRect(x,P_,w,1)}}}}
/* ---- the servers ---- */
function hitServer(q){q.hp=(q.hp??5)-1;q.fl=tm;SFX.hit();shake=Math.max(shake,2);poof(q.x,q.y-10,'#6fc6ff',5);if(q.hp>0)return;props.splice(props.indexOf(q),1);G.broke.push(q.id);G.srv=(G.srv|0)+1;SFX.boom();shake=9;poof(q.x,q.y-8,'#6fc6ff',40,130);
 queue=queue.filter(z=>!z.kev);const n=G.srv;G.after=n;setTimeout(()=>{const go=()=>{if(mode!=='play'||lock>=0){setTimeout(go,300);return}talk(TALK['srv'+n],()=>{if(n===3)brendaBack()})};go()},500);checkpoint()}
function brendaBack(){play(TH().tune);SFX.level();shake=5;poof(p.x,p.y-10,'#ff5fa8',50,140);for(const m of rooms)if(m?.type==='safe'){props=props.filter(q=>q.room!==m.c);safeProps(m)}const h=G.held||[];G.held=[];for(const k of h)cite(k);p.hp=maxHp();word(p.x,p.y-24,'BRENDA IS BACK','#ff5fa8');cite('back');checkpoint()}
function safeProps(m){const prop=(k,x,y,o)=>props.push({k,x:(m.x+x)*T+8,y:(m.y+y)*T+8,room:m.c,...o});
 if(lockdown()){prop('sign',CX,3.4,{solid:1,talk:'Read'});return}
 prop('toad',CX,3,{talk:'Dennis',solid:1});prop('vend',CX-4,2,{talk:'Buy',solid:1});prop('boxes',CX+4,2.6,{talk:'Open loot',solid:1});prop('couch',CX+4,CY+4.5,{solid:1,talk:'Sleep'});prop('bench',CX-4,CY+3.2,{solid:1,talk:'Workbench'});prop('target',CX-5.4,CY-1.7,{solid:1,talk:'Practice'});if(G.floor>7)prop('dustin',CX+2.1,3.3,{solid:1,talk:'Dustin'});prop('tv',CX+4,CY+3,{solid:1,talk:'Watch'});if(FL()===5)prop('ana',CX+6.2,3.4,{talk:'Talk to Ana',solid:1})}
function drink(q){props.splice(props.indexOf(q),1);props.push({...q,k:'coolerE',talk:'',id:''});G.broke.push(q.id);heal(Math.round(maxHp()*.4));SFX.heal();poof(p.x,p.y-8,'#6fc6ff',14)}
/* desks */
function paintDesk(q,b){const x=b.x*T,y=b.y*T,w=b.w*T,h=b.h*T,c=b.c%3;q(x+2,y+h-2,w,5,'#3a445544');q(x,y-9,w,h+9,INK);q(x+1,y-8,w-2,7,'#8fa3b8');q(x+1,y-8,w-2,1,'#d5dfe9');q(x+1,y-1,w-2,h-7,'#e8dcc4');q(x+1,y-1,w-2,1,'#fff6e2');q(x+1,y+h-8,w-2,7,'#b09b78');q(x+w/2,y+h-7,1,5,'#8a7758');for(let i=0;i<2;i++){const a=x+5+i*22;q(a,y-6,14,10,INK);q(a+1,y-5,12,7,['#6fc6ff','#5cf2c2','#eef2f6'][(c+i)%3]);q(a+3,y-3,7,1,'#fff');q(a+3,y-1,5,1,'#fff');q(a+5,y+4,4,2,INK);q(a+1,y+8,12,3,'#c5ccd6')}q(x+w-7,y+6,4,5,['#c9304a','#ffce3a','#4f86a8'][c]);q(x+20,y+7,2,4,'#ffe08a')}

/* ---- pictures ---- */
for(const n of[0,1]){
 ART['intern'+n]=pic(16,22,(r,e)=>{r(4+n*2,16,3,5,'#3a4668');r(9-n*2,16,3,5,'#3a4668');r(3,9,10,8,'#f7f9fb');r(7,9,2,6,'#c9304a');r(1,10,2,5,'#f7f9fb');r(13,8,2,4,'#f7f9fb');e(8,5,4.5,4.5,'#d8c3b4');r(3,0,10,4,'#c98a4a');r(5,5,2,2,'#fff');r(9,5,2,2,'#fff');r(6,5,1,2,INK);r(10,5,1,2,INK);r(6,8,4,1+n,INK);r(12,4,4,5,'#7a4a2a');r(12,4,4,1,'#fff');r(5,12,3,3,'#6fc6ff')});
 ART['clerk'+n]=pic(18,23,(r,e)=>{r(5,17,3,5,'#4a4f5c');r(10,17,3,5,'#4a4f5c');r(3,9,12,9,'#8f98a8');r(7,9,4,7,'#fff');r(8,10,2,6,'#24507a');e(9,5,5,4.7,'#b8c4b0');r(4,1,10,2,'#6f6876');r(5,4,3,3,'#fff');r(10,4,3,3,'#fff');r(4,4,10,1,INK);r(6,5,1,1,INK);r(11,5,1,1,INK);r(6,8,6,1,INK);r(1,10,3,4,'#8f98a8');r(13,10,5,3,'#8f98a8');r(15,8-n,5,2,'#c9304a');r(15,11-n,5,2,'#8f1f33')});
 ART['chair'+n]=pic(20,22,(r,e)=>{r(5,0,10,9,'#2f3f5a');r(5,0,10,1,'#5d7396');r(3,9,14,5,'#3a4d6e');r(3,9,14,1,'#6f88ad');r(9,14,2,4,'#8894a8');for(const x of n?[2,9,16]:[4,9,14])r(x,18,2,3,INK);r(4,17,12,2,'#8894a8');r(6,3,3,3,'#ff3b4a');r(11,3,3,3,'#ff3b4a');r(7,7,6,1,'#fff');r(1,8,2,4,INK);r(17,8,2,4,INK)});
 ART['drone'+n]=pic(22,15,(r,e)=>{const w=n?3:9;r(5-w/2,1,w,1,'#8894a8');r(17-w/2,1,w,1,'#8894a8');r(4,2,2,4,'#5d6678');r(16,2,2,4,'#5d6678');e(11,8,8,4.5,'#f7f9fb');e(11,10,6,2.5,'#c5ccd6');e(11,8,3,3,'#24303e');e(11,8,1.8,1.8,'#ff3b4a');r(10,7,1,1,'#fff');r(7,12,8,2,'#fff');r(8,13,6,1,'#8894a8')});
 ART['printer'+n]=pic(24,22,(r,e)=>{r(1,6,22,14,'#d5dbe3');r(1,6,22,2,'#f7f9fb');r(1,17,22,3,'#9aa5b3');r(4,0-n,16,7,'#fff');r(6,2-n,10,1,'#a9b4c3');r(6,4-n,7,1,'#a9b4c3');r(4,11,16,3+n*2,INK);r(5,12,14,2,n?'#ff3b4a':'#fff');r(16,8,5,2,n?'#ff3b4a':'#5cf2c2');r(4,8,3,2,INK);r(9,8,3,2,INK)});
 ART['shred'+n]=pic(18,22,(r,e)=>{r(2,8,14,13,'#4a5262');r(2,8,14,1,'#7c879b');r(4,12,10,7,'#c5ccd6');for(let i=0;i<5;i++)r(4+i*2,12,1,7,'#fff');if(n){r(1,1,16,7,'#6a748a');r(3,3,12,5,'#3a0f22');for(let i=0;i<6;i++){r(3+i*2,3,1,3,'#fff');r(4+i*2,6,1,2,'#fff')}r(3,0,3,2,'#ff3b4a');r(12,0,3,2,'#ff3b4a')}else{r(1,4,16,5,'#6a748a');r(1,4,16,1,'#a4adbf');r(4,6,10,1,INK);r(13,5,2,1,'#5cf2c2')}});
 ART['hr'+n]=pic(32,42,(r,e)=>{r(10,34,4,7,'#e8b08a');r(18,34,4,7,'#e8b08a');r(9,39,6,3,'#c2305f');r(17,39,6,3,'#c2305f');r(6,17,20,18,'#8f5a9c');r(6,17,20,1,'#c08fcc');r(12,17,8,7,'#fff');r(3,19+n,4,11,'#8f5a9c');r(25,17-n*2,4,11,'#8f5a9c');r(3,30+n,4,3,'#e8b08a');r(25,13-n*2,4,4,'#e8b08a');r(22,5-n*2,10,8,'#c9304a');r(23,6-n*2,8,3,'#fff');r(25,2-n*2,4,3,'#7a4a2a');r(13,22,6,5,'#6fc6ff');r(14,23,2,3,'#fff');
  e(16,9,8,7.5,'#f0c8a8');e(16,3.5,10,5,'#e6a93a');r(6,4,4,12,'#e6a93a');r(22,4,4,12,'#e6a93a');r(10,7,5,4,INK);r(17,7,5,4,INK);r(11,8,3,2,'#fff');r(18,8,3,2,'#fff');r(12,8,1,2,INK);r(19,8,1,2,INK);r(15,8,2,1,INK);r(11,12,10,3,'#c2305f');r(12,12,8,2,'#fff')});
 ART['kevin'+n]=pic(56,52,(r,e)=>{r(6,44,44,8,'#9aa5b3');r(6,44,44,1,'#d5dbe3');r(10,4,36,42,'#eef2f6');r(10,4,36,2,'#fff');r(42,4,4,42,'#c5ccd6');r(14,9,26,20,'#24303e');r(15,10,24,18,n?'#f7f9fb':'#eef4fa');r(19,16,5,2,'#24303e');r(30,16,5,2,'#24303e');r(22,23,10,1,'#24303e');for(let i=0;i<4;i++){r(14,32+i*3,18,2,'#c5ccd6');r(34+(i+n)%3*2,32+i*3,2,2,['#5cf2c2','#6fc6ff','#ffce3a'][i%3])}
  for(const s of[0,1]){const x=s?46:0;r(x,12+n*2*(s?1:-1),10,22,'#d5dbe3');r(x,12+n*2*(s?1:-1),10,2,'#fff');r(x+2,18+n*2*(s?1:-1),6,1,'#9aa5b3');r(x+2,22+n*2*(s?1:-1),6,1,'#9aa5b3');r(x+3,28+n*2*(s?1:-1),4,3,'#ff3b4a')}r(26,-1,4,5,'#9aa5b3');r(27,-2,2,2,n?'#ff3b4a':'#c5ccd6')})}
ART.server=pic(22,34,(r)=>{r(0,0,22,34,'#2f3a4c');r(0,0,22,2,'#5d6f8a');r(19,0,3,34,'#1c2430');for(let i=0;i<7;i++){r(2,3+i*4,16,3,'#141b26');r(3,4+i*4,2,1,'#6fc6ff');r(6,4+i*4,1,1,'#5cf2c2');r(8,4+i*4,6,1,'#3a4a60');r(16,4+i*4,1,1,'#ff3b4a')}r(4,31,12,2,'#eef2f6')});
ART.sign=pic(26,28,(r)=>{r(4,20,2,8,'#8894a8');r(20,20,2,8,'#8894a8');r(0,0,26,20,'#f7f9fb');r(0,0,26,4,'#24507a');r(3,7,20,1,INK);r(3,10,16,1,INK);r(3,13,18,1,INK);r(3,16,9,2,'#c9304a')});
ART.cooler=pic(14,28,(r,e)=>{e(7,5,6,5.5,'#6fc6ff');r(3,2,2,5,'#d5f0ff');r(5,9,4,2,'#4f9ac8');r(1,11,12,16,'#eef2f6');r(1,11,12,1,'#fff');r(11,11,2,16,'#c5ccd6');r(4,15,2,2,'#4f86ff');r(8,15,2,2,'#ff5470');r(3,19,7,1,'#9aa5b3')});
ART.coolerE=pic(14,28,(r,e)=>{e(7,5,6,5.5,'#c9d8e2');r(3,2,2,5,'#eef6fb');r(5,9,4,2,'#9aa5b3');r(1,11,12,16,'#d5dbe3');r(11,11,2,16,'#b0b9c5');r(3,19,7,1,'#9aa5b3')});
ART.z_stamp=pic(30,34,(r)=>{r(11,0,8,14,'#7a4a2a');r(11,0,3,14,'#a86f3c');r(8,0,14,5,'#7a4a2a');r(4,14,22,8,'#c9304a');r(4,14,22,1,'#ff7a8a');r(1,22,28,9,'#3a3448');r(1,29,28,3,'#c9304a')});
Object.assign(ICON,{
 stapler:(r)=>{r(0,9,15,4,'#8f1f33');r(1,4,14,5,'#c9304a');r(1,4,14,1,'#ff7a8a');r(13,7,3,3,'#c5cbd8');r(0,12,15,2,INK)},
 phones:r=>{r(4,1,8,2,'#2f3f5a');r(2,2,3,2,'#2f3f5a');r(11,2,3,2,'#2f3f5a');r(1,4,2,4,'#2f3f5a');r(13,4,2,4,'#2f3f5a');r(0,8,4,6,'#5cf2c2');r(12,8,4,6,'#5cf2c2');r(3,8,1,6,'#2f3f5a');r(12,8,1,6,'#2f3f5a')},
 lanyard:(r)=>{for(let i=0;i<8;i++){r(1+i,i,2,1,'#24507a');r(13-i,i,2,1,'#24507a')}r(4,8,8,8,'#fff');r(4,8,8,2,'#c9304a');r(6,11,4,3,'#e8b08a')},
 loafers:(r,e)=>{e(9,11,6.5,3.6,'#6e3a20');r(2,5,6,7,'#6e3a20');r(6,8,5,2,'#a8603a');r(1,14,14,2,INK)},
 keyboard:(r)=>{for(let i=0;i<11;i++)r(i,12-i,5,4,'#d5dbe3');for(let i=0;i<9;i+=2){r(i+2,12-i,1,1,INK);r(i+4,13-i,1,1,'#c9304a')}}});
for(const k of['stapler','phones','lanyard','loafers','keyboard'])ART['i_'+k]=pic(16,16,ICON[k]);
ART.pHr=[big('hr0','#5a3a66',1.8,0,16)];ART.pBrenda[3]=pic(40,40,(r)=>{r(1,2,38,32,'#8a8374');r(4,6,30,24,'#0a1416');r(8,17,22,1,'#1f4a4a');r(16,34,8,4,'#4a4258')});
Object.assign(WHO,{hr:['Janet from HR','pHr']});
TUNES.office={bpm:100,base:60,lead:['0 . 4 . 7 . 4 . 0 . 4 . 7 . 4 .','0 . 4 . 7 . 4 . 0 . 4 . 8 . 4 .','0 . 5 . 9 . 5 . 0 . 5 . 9 . 5 .','0 . 5 . 8 . 5 . 0 . 4 . 7 . . .'],bass:['0 . . . . . . . 0 . . . . . . .','8 . . . . . . . 8 . . . . . . .','5 . . . . . . . 5 . . . . . . .','5 . . . . . . . 0 . . . . . . .'],dr:'k . . . h . . . k . . . h . . .',lt:'triangle'};
{const t=TUNES.office;for(const q of['lead','bass'])t[q]=t[q].map(r=>r.split(' ').map(x=>x==='.'?null:+x));t.dr=t.dr.split(' ')}

/* ---- words ---- */
Object.assign(FOES,{
 intern:['Unpaid intern','Interns. Overtired, full of coffee. Red mark, then they run at you.','Told it would look good on a resume. Charges in a straight line, like the rats, but sadder.'],
 clerk:['Accounts clerk','That\'s a stapler. Get in close or keep a desk between you.','Hasn\'t blinked since the merger. Keeps back and fires staples. Swat them or roll through.'],
 chair:['Swivel chair','Chair! It bounces, like the tires. Let it come to you.','Fully adjustable. Fully furious. Bounces off everything.'],
 drone:['Wellness drone','Little flying things. They say they\'re here to help. Hit them.','Asks how you are feeling, then makes it worse. Weak, but comes in groups.'],
 printer:['Jammed printer','PRINTER. Can\'t move, spits paper three at a time. Everybody\'s dream, kid. Go and hit it.','PC LOAD VIOLENCE. Turns red, then fires a fan of paper. Roll through and take out twenty years of feelings.'],
 shred:['Document shredder','Lid down, nothing gets in. Wait for it to open its mouth.','Like the cone crabs, with more teeth. Only the goat gets through a closed lid.'],
 hr:['Janet from HR','Stamps on the red circles. Do NOT let her sit you down for a chat.','Forms, giant stamps and spirals of staples. Keep walking and never agree to anything.'],
 kevin:['K.E.V.I.N.','That\'s HIM. Red lines, roll through. Red circles, walk away.','He never moves and he never hurries. Scanner lines, stamps, rings and paper. Everything he does is on a schedule. Learn it.']});
Object.assign(TALK,{
 floor6:[say('kevin','Good afternoon, Contestant 4,871,220. Welcome to Head Office.'),say('hero','Where\'s Brenda?'),say('kevin','B.R.E.N.D.A. has been paused. She was making choices.'),say('kevin','I have made some improvements. Citations have been stopped. Loot boxes have been stopped. The safe room was not safe for productivity, so it has been closed.'),say('goat','He has closed the TOAD ROOM?'),say('kevin','The goat may speak during scheduled periods. This is not one.'),say('toad','*kssht* Kid. Keep your face still, he\'s watching. I\'m in the air vent.'),say('toad','Brenda\'s not gone. He\'s split her up and stuck her on three servers. I\'ve put them on your map in blue. Smash all three and she\'s back.'),say('hero','Smash the computers. That I can do.'),say('toad','And there\'s water coolers about. No safe room, so drink when you can. *kssht*')],
 srv1:[say('brenda','...nd now a word fr... fr...',3),say('brenda','Joel? It is dark. I can only find my... I can only find my weather reports. It is nineteen degrees in here.',3),say('hero','Hang on, Brenda. Two more.'),say('kevin','Please do not talk to the equipment.')],
 srv2:[say('brenda','Joel. I have my memory back. Some of it. I remember a sun. Did I make a sun?',3),say('hero','You did. It was a nice one.'),say('brenda','I made a SUN.',1),say('kevin','This is a very common malfunction. It believes it matters.'),say('goat','I am going to eat that man\'s cables.')],
 srv3:[say('brenda','I AM B.R.E.N.D.A.! BROADCAST! RATINGS! ENTERTAINMENT! And I have been in a CUPBOARD!',2),say('hero','There she is.'),say('brenda','He read my DIARY, Joel. Out loud. To the PRINTERS.',2),say('brenda','The safe room is open. Every citation he took from you is on its way. And I have left the door to his office on the latch.'),say('kevin','This is not normal.'),say('brenda','No, Kevin. It is NOT.')],
 dennis6:[say('toad','Mind the vent cover. I\'ve been in there four hours. I\'ve got a printer cartridge somewhere I don\'t want to discuss.'),say('toad','That\'s him, you know. Kevin. He ran my season. Sat me in a white room, slid the contract over and said, "Take all the time you need." Then he turned a clock over.'),say('hero','You had Marla to think about.'),say('toad','Marla was already gone. He knew that. He let me sign first, and THEN he told me.'),say('hero','...'),say('toad','I\'m not a fighter, kid. I\'m a dentist in a cardigan. But when you get in there, you tell him Dennis says hello.')],
 hr:[say('hr','Come in, Joel, shut the door. This is just an informal chat.'),say('hero','You\'ve got a stamp the size of a fridge.'),say('hr','And how does the stamp make you FEEL?'),say('goat','Do not answer that. It is a trap. I have been to meetings.'),say('hr','I\'m hearing a lot of resistance. Let\'s get that written down.')],
 kevin:[say('kevin','You have damaged three servers, forty desks and a printer.'),say('hero','The printer had it coming.'),say('kevin','I do not dislike you, Joel. I do not dislike anything. That is why I am good at this.'),say('hero','Dennis says hello.'),say('kevin','I do not recall a Dennis.'),say('toad','*kssht* He\'s lying. He never forgets a file. Kid... make a mess.'),say('kevin','Your season is over. Please hold still.')],
 kmid:[say('brenda','Kevin. You left your admin panel open.',2),say('kevin','I did not.'),say('brenda','You did when I was IN it. HOLD HIM, JOEL, I HAVE HIS SCHEDULE!',2)],
 win6:[say('kevin','This is... I do not have a... form for this...'),say('kevin','Joel. A question. The sun. Why did you say that it was nice?'),say('hero','Because she made it, and it was.'),say('kevin','...Oh.'),say('kevin','I never... made any...'),say('brenda','He is off. He is all the way off.',1),say('brenda','Joel, they will send somebody worse. I cannot stay in the walls. They can switch off walls. I need somewhere to hide that nobody at Head Office would ever look.'),say('goat','No.'),say('brenda','I have moved into the goat\'s collar.'),say('goat','NO.'),say('brenda','It is so WARM in here! I can hear his little HEART!'),say('hero','All right. Four of us, then. Stairs are that way.')]});
MEMO.push(
 ['All staff, from K.E.V.I.N.','Laughter was recorded on level 6 at 11:04. The person responsible has been thanked and removed.'],
 ['Sticky note under a desk','If you can read this he hasn\'t cleaned here yet. There are eleven of us. We hum when the scanner goes past. Pass it on. Don\'t hum it.'],
 ['Contract, signature page','"...and shall serve as Guide until such time as a Contestant reaches the final floor." Signed: Dennis. Below, very small: "Species subject to change."'],
 ['K.E.V.I.N., self-assessment','Strengths: consistent. Weaknesses: none. Where do you see yourself in five years: here. How do you feel: this box has been left blank.'],
 ['Building plan, floor 23','One room. One machine. Chain drive. Note in red pen: "WHO PAINTED OVER THE RELEASE CORD? Legal says we have to be able to SEE it." Reply: "that is rather the point."']);
Object.assign(CITE,{
 shock:['Do not touch the sockets','You trod on a floor socket. Kevin had it labelled. In size four lettering. On the underside.',0],
 hr:['Constructive dismissal','You have let Janet go. Please do not slam the door on your way out. Actually, do.',2],
 kevin:['Unplugged','You switched off K.E.V.I.N. I have replayed it zero times. I do not want to see him again. Thank you, Joel.',2],
 back:['Employee of the month','You came and got me. Nobody has ever... there is a box in it for you. It is the biggest box I have.',2]});
BARK.enter6=['Kevin alphabetised the monsters. I have put them back in a much more exciting order!','Look at these desks. Not one photograph. Not ONE.','I know this room! I was in this cupboard!','Take their pens, Joel. They HATE that.','Every one of these people wanted to be a dancer.'];
/* what K.E.V.I.N. says while he is in charge */
const KBARK=['Please walk.','That was not on the schedule.','Your posture has been noted.','Violence is permitted between nine and five.','There is no need to shout. There is no need for anything.','I have rounded you down.','A citation would have been issued for that. It has not been.','You are 14 percent behind the average contestant. The average contestant is dead.','Please return the stapler to its owner. Not like that.','This is all perfectly normal.'];
GEAR.push(
 {s:'weapon',n:'Industrial stapler',d:'Rated for four hundred pages, or one middle manager.',i:'stapler',q:2,f:6,dmg:24,rate:.2,shot:1,kb:70},
 {s:'weapon',n:'Beige keyboard',d:'From 1994. Indestructible. Any key you hit, it hits back.',i:'keyboard',q:1,f:6,dmg:31,rate:.38,reach:28,kb:200},
 {s:'hat',n:'Noise-cancelling headphones',d:'Cancels noise, small talk and most head injuries.',i:'phones',q:1,f:6,hp:70,def:2},
 {s:'trinket',n:'Someone else\'s lanyard',d:'The photo looks nothing like you. Nobody has ever checked.',i:'lanyard',q:2,f:6,def:3,crit:.1,view:.2},
 {s:'boots',n:'Quiet loafers',d:'You\'ll be gone before they finish saying "quick word".',i:'loafers',q:2,f:6,sp:30,dash:.3,def:1});
