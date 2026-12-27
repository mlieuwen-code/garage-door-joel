/* ---------- floor five: the Neverending Mall ---------- */
THEMES.push({card:['Floor 5','The Neverending Mall'],tune:'mall',bg:'#1a1028',dark:.26,lamp:150,time:510,big:1,haz:'perfume',hazd:9,bag:['manni','manni','cart','pbag','pbag'],late:['sampler','sampler','cart','pony'],key:'randy',boss:'sale',
 lockT:'The doors open at nine. It has been five to nine for eleven years. Officer Randy has the early access pass.',keyT:'An early access pass! The big red doors on your map are open to you. There is already a queue. The queue is alive.',
 sk:{start:['#e6d8e4','#dccbdb','#c9b4c9','#6a4a86'],fight:['#e6dde8','#dad0e0','#c5b8cf','#6a4a86'],loot:['#dce6e0','#d0dcd6','#b8c9c0','#3f7a86'],safe:['#8a5a3c','#966544','#734a30','#3f7a72'],key:['#d9dce8','#ccd0e0','#b3b8cf','#3a4a7a'],boss:['#c93a56','#bd324e','#9c2440','#e9e2d0']}});
Object.assign(BOSS,{
 randy:{gap:[1.4,.95],m:['rush','skid','spit','skid'],shot:'donut',ring:'coin',red:'He has turned the siren ON!'},
 sale:{gap:[1.35,.85],m:['tent','rush','spin','slam','tent'],shot:'tag',ring:'tag',zone:'hand',add:'pbag',addT:'More shoppers! They have COUPONS!',red:'FINAL REDUCTIONS! Everything must GO! Including YOU!'}});
Object.assign(BNAME,{randy:'Officer Randy',sale:'The Sale'});
Object.assign(KIND,{
 manni:{hp:26,sp:34,dmg:10,xp:8,c:3,w:5,h:4,ai:'pose'},mhead:{hp:9,sp:40,dmg:8,xp:3,c:1,w:4,h:3,ai:'hop'},cart:{hp:34,sp:36,dmg:11,xp:9,c:4,w:8,h:5,ai:'dash',dash:200,run:.65},pbag:{hp:11,sp:50,dmg:7,xp:5,c:1,w:5,h:5,fly:1,ai:'wobble'},
 sampler:{hp:24,sp:34,dmg:9,xp:8,c:4,w:5,h:4,ai:'shoot',shot:'mist'},pony:{hp:36,sp:42,dmg:11,xp:9,c:8,w:7,h:5,ai:'hop'},
 randy:{hp:400,sp:36,dmg:11,xp:90,c:40,w:11,h:8,boss:1},sale:{hp:1080,sp:30,dmg:15,xp:200,c:120,w:19,h:12,boss:1}});
/* mannequins hold a pose, then all lurch forward at once */
AI.pose=(e,dt,c)=>{const h=(tm+.2*Math.sin(e.x))%1.9;e.posing=h>.95;if(!e.posing){c.mx=c.dx/c.d*e.sp*2.3;c.my=c.dy/c.d*e.sp*2.3}};
/* escalators: belts maps a tile to the way it carries you */
const BELT=54,beltAt=(x,y)=>belts[(y/T|0)*MW+(x/T|0)];
function ride(o,dt){const b=beltAt(o.x,o.y+4);if(b){const x=o.x+b[0]*BELT*dt,y=o.y+b[1]*BELT*dt;if(!solid(x+b[0]*5,y+b[1]*5,o)){o.x=x;o.y=y}}}
function layBelts(r,m,put,get){const L=(x,y,d)=>{if(x<1||y<1||x>RW-2||y>RH-2||get(m,x,y))return;put(m,x,y,7);belts[(m.y+y)*MW+m.x+x]=d};
 if(m.type==='key'){for(let x=4;x<RW-4;x++){L(x,3,[1,0]);L(x,RH-4,[-1,0])}for(let y=4;y<RH-4;y++){L(RW-5,y,[0,1]);L(4,y,[0,-1])}return}
 if(m.type==='boss'){for(let y=2;y<RH-2;y++)for(const i of[0,1]){L(2+i,y,[0,-1]);L(RW-3-i,y,[0,1])}return}
 const k=r()*3|0,s=r()<.5?1:-1;if(k===0)for(let x=4;x<RW-4;x++)for(const i of[0,1]){L(x,CY-4+i,[s,0]);L(x,CY+3+i,[-s,0])}
 else if(k===1)for(let y=3;y<RH-3;y++)for(const i of[0,1]){L(CX-6+i,y,[0,s]);L(CX+5+i,y,[0,-s])}
 else for(let x=3;x<RW-3;x++)for(const i of[0,1])L(x,(s>0?CY-4:CY+3)+i,[x<CX?1:-1,0])}
/* kiosks and shop fronts */
const SHOPN=['SOCKS','CANDLES','PRETZEL','BIG HATS','PHONES','EVERYTHING','ONE SHOE','SALE'],SHOPC=[['#ff5fa8','#7a2458'],['#5cf2c2','#1f5a52'],['#ffce3a','#7a5a14'],['#6fc6ff','#24507a']];
function paintShop(q,g,b){const x=b.x*T,y=b.y*T,w=b.w*T,h=b.h*T,[c,d]=SHOPC[b.c%4];q(x+3,y+h-3,w,6,'#0b071144');q(x,y-14,w,h+14,INK);q(x+1,y-13,w-2,10,'#3a2748');q(x+1,y-3,w-2,12,d);q(x+1,y-3,w-2,1,c);q(x+1,y+8,w-2,1,c);g.font='16px Vt,monospace';g.textAlign='center';g.fillStyle=c;g.fillText(SHOPN[b.c%8],x+w/2,y+7,w-6);q(x+1,y+10,w-2,h-11,'#f3e6ee');q(x+3,y+12,w-6,h-15,'#4a3560');for(let i=0;i<w/11-1;i++){const k=['#ff8fb8','#ffe08a','#8fe0c0','#8fc4ff'][(i+b.c)%4];q(x+6+i*11,y+14,5,h-19,k);q(x+7+i*11,y+13,3,2,'#e8b08a')}q(x+3,y+12,w-6,1,'#fff5')}
function paintBelt(q,px,py,d){q(px,py,T,T,'#5d5670');if(d[0]){q(px,py,T,1,'#c5bacf');q(px,py+15,T,1,'#2e2838')}else{q(px,py,1,T,'#c5bacf');q(px+15,py,1,T,'#2e2838')}}
function drawBelt(a,b,d){const k=(tm*BELT%8)|0;X.fillStyle='#8f86a4';for(let i=0;i<2;i++){if(d[0]){const o=d[0]>0?i*8+k:15-(i*8+k);X.fillRect(a+o,b+1,1,14)}else{const o=d[1]>0?i*8+k:15-(i*8+k);X.fillRect(a+1,b+o,14,1)}}X.fillStyle='#ffce3a';if(d[0]){const o=d[0]>0?k*2:15-k*2,s=d[0];for(let i=0;i<3;i++){X.fillRect(a+clamp(o-i*s,0,15),b+7-i,1,1);X.fillRect(a+clamp(o-i*s,0,15),b+7+i,1,1)}}else{const o=d[1]>0?k*2:15-k*2,s=d[1];for(let i=0;i<3;i++){X.fillRect(a+7-i,b+clamp(o-i*s,0,15),1,1);X.fillRect(a+7+i,b+clamp(o-i*s,0,15),1,1)}}}

/* ---- pictures ---- */
for(const n of[0,1]){
 ART['manni'+n]=pic(18,24,(r,e)=>{const s='#f0dcd0',d='#cdb0a4';r(6,17,3,6,s);r(10,17-n,3,6+n,s);r(5,23,4,1,d);r(10,23,4,1,d);r(4,9,10,9,'#c2305f');r(4,9,10,2,'#ff7aa6');r(8,11,2,7,'#8f1f43');if(n){r(-1,7,5,2,s);r(14,5,2,6,s);r(14,4,3,2,s)}else{r(1,10,3,2,s);r(0,5,2,6,s);r(14,10,3,7,s)}e(9,4.5,4,4.5,s);r(6,3,6,1,d);r(7,6,4,1,d);r(8,12,5,4,'#fff');r(9,13,3,1,'#c9304a')});
 ART['mhead'+n]=pic(12,11,(r,e)=>{e(6,5.5,5,5,'#f0dcd0');r(3,4,2,2,'#ff3b4a');r(7,4,2,2,'#ff3b4a');r(3,8,6,1,INK);r(1,0,10,2,'#3a2748');r(4,10,4,1,'#cdb0a4')});
 ART['cart'+n]=pic(26,20,(r,e)=>{r(0,2,5,2,'#c9304a');r(4,3,2,6,'#8894a8');r(4,6,20,9,'#c5cbd8');for(let i=0;i<5;i++)r(6+i*4,7,2,7,'#5d6678');r(4,10,20,1,'#c5cbd8');r(7,1,6,6,'#a86f3c');r(14,2,5,5,'#5cf2c2');r(19,3,4,4,'#ffce3a');r(5,15,18,1,'#5d6678');e(8,17.5,2.2,2.2,INK);e(20,17.5,2.2,2.2,INK);r(18+n,8,3,2,'#ff3b4a');r(23,8,2,2,'#ff3b4a');r(17,12,8,2,INK);for(let i=0;i<4;i++)r(17+i*2,12,1,1,'#fff')});
 ART['pbag'+n]=pic(18,18,(r,e)=>{const c='#f7f3ff';r(4-n,-1,2,5,c);r(12+n,-1,2,5,c);e(9,10,7.5,7-n,c);r(3,4,12,5,c);r(4,14,10,1,'#cfc3e0');r(5,8,3,3,INK);r(10,8,3,3,INK);r(6,8,1,1,'#ff5fa8');r(11,8,1,1,'#ff5fa8');r(6,12,6,2,'#c2305f')});
 ART['sampler'+n]=pic(18,24,(r,e)=>{r(6,18,2,5,'#e8b08a');r(10,18,2,5,'#e8b08a');r(5,22,3,2,INK);r(10,22,3,2,INK);r(4,10,10,9,'#f7f3ff');r(4,17,10,2,'#cfc3e0');r(8,10,2,4,'#5cf2c2');e(9,5,4.5,4.5,'#e8b08a');e(9,2.5,5.5,3,'#ffce3a');r(3,3,2,7,'#ffce3a');r(13,3,2,7,'#ffce3a');r(6,5,2,1,INK);r(10,5,2,1,INK);r(6,7,6,2,'#c2305f');r(7,7,4,1,'#fff');r(14,11-n,4,2,'#e8b08a');r(16,6-n,3,5,'#ff8fb8');r(16,5-n,2,1,'#ffce3a')});
 ART['pony'+n]=pic(26,24,(r,e)=>{r(4,20,18,4,'#4f5a96');r(4,20,18,1,'#8fa0e0');r(11,16,4,5,'#8894a8');const y=n?-1:1;e(12,12+y,8,4.5,'#ff8fb8');r(5,14+y,2,5,'#e5608f');r(17,14+y,2,5,'#e5608f');r(18,3+y,4,8,'#ff8fb8');r(20,3+y,6,4,'#ff8fb8');r(16,1+y,3,9,'#ffce3a');r(2,8+y,4,6,'#ffce3a');r(9,7+y,6,4,'#5cf2c2');r(21,4+y,2,2,'#fff');r(22,4+y,1,2,INK);r(22,7+y,4,1,INK);r(19,1+y,2,2,'#ff8fb8')});
 ART['randy'+n]=pic(32,38,(r,e)=>{r(5,28,22,3,'#3a4668');e(8,32,5,5,INK);e(24,32,5,5,INK);e(8,32,2,2,'#c5cbd8');e(24,32,2,2,'#c5cbd8');r(24,12,2,17,'#8894a8');r(20,11,8,2,INK);e(14,19,9.5,8,'#8fb4d8');r(5,24,18,4,'#2a3350');r(12,24,4,2,'#ffce3a');r(13,13,3,10,'#2a3350');r(7,15,4,4,'#ffce3a');r(20,14,5,3,'#8fb4d8');r(23,13,3,3,'#e8b08a');e(14,8,6.5,6,'#e8b08a');r(6,1,16,4,'#2a3350');r(5,5,18,2,INK);r(12,2,4,2,'#ffce3a');r(9,7,4,2,INK);r(15,7,4,2,INK);r(9,11,10,2,'#7a4424');r(11,13,6,1,'#c9705a');r(2,18+n,5,5,'#ff8fb8');r(4,20+n,1,1,INK);r(27,6,3,4,n?'#ff3b4a':'#4f86ff')});
 ART['sale'+n]=pic(56,50,(r,e)=>{for(const[x,y,c]of[[2,18,'#e8b08a'],[8,8,'#a86f4c'],[44,8,'#f0c8a8'],[50,18,'#7a4a34'],[24,2,'#e8b08a'],[34,3,'#a86f4c']]){const o=(x+n*3)%4;r(x,y+o,4,16,c);r(x-1,y-2+o,6,4,c);if(x%3===2)r(x-2,y-7+o,8,6,'#ffce3a')}
  e(28,31,25,17,'#5a2a6a');e(14,28,10,10,'#4f86a8');e(42,28,10,10,'#5f8a5a');e(28,36,16,12,'#c2305f');e(28,20,11,9,'#d98a3a');
  for(const[x,y,c,h]of[[12,22,'#e8b08a','#5a3a24'],[44,22,'#a86f4c',INK],[20,30,'#f0c8a8','#ffce3a'],[37,31,'#7a4a34','#c9304a']]){e(x,y,5,5,c);r(x-5,y-5,10,3,h);r(x-3,y-1,2,2,'#fff');r(x+1,y-1,2,2,'#fff');r(x-2,y-1,1,2,INK);r(x+2,y-1,1,2,INK);r(x-2,y+2,4,1+n,INK)}
  e(28,16,7,6.5,'#e8b08a');r(24,13,3,4,'#fff');r(30,13,3,4,'#fff');r(25,14,2,2,'#ff3b4a');r(30,14,2,2,'#ff3b4a');r(23,19,10,4,INK);for(let i=0;i<5;i++)r(23+i*2,19,1,2,'#fff');r(20,7,16,5,'#ff3b4a');r(21,8,14,3,'#fff');r(23,8,2,3,'#ff3b4a');r(27,8,2,3,'#ff3b4a');r(31,8,2,3,'#ff3b4a');
  for(const[x,c]of[[6,'#ffce3a'],[18,'#5cf2c2'],[34,'#ff8fb8'],[46,'#8fc4ff']]){r(x,40,8,9,c);r(x+2,38,4,2,INK);r(x+2,43,4,2,'#fff')}});
 ART['ana'+n]=pic(14,20,(r,e)=>{r(4,16,3,4,'#5b3a24');r(8,16,3,4,'#5b3a24');r(2,9,10,8,'#ffce3a');r(2,15,10,2,'#d99a1c');r(6,9,2,7,'#d99a1c');e(7,6,4.6,4.6,'#c98a64');r(2,1,10,4,'#2a1a14');r(1,3,3,8,'#2a1a14');r(11,3,3,8,'#2a1a14');r(1,10,3,2,'#ff5470');r(11,10,3,2,'#ff5470');if(!n){r(5,6,1,2,INK);r(9,6,1,2,INK)}else{r(5,7,1,1,INK);r(9,7,1,1,INK)}r(6,9,3,1,'#8f4a34')})}
ART.z_hand=pic(20,30,(r)=>{r(7,10,7,20,'#e8b08a');r(7,10,2,20,'#f0c8a8');r(4,5,13,8,'#e8b08a');for(let i=0;i<4;i++)r(4+i*3,0+(i%2),2,7,'#e8b08a');r(1,8,4,3,'#e8b08a');r(5,18,11,3,'#c2305f');r(13,20,6,5,'#fff');r(14,21,4,1,'#c9304a')});
ART.battery=pic(8,12,(r)=>{r(2,0,4,2,'#c5cbd8');r(0,2,8,10,'#2a2630');r(0,2,8,4,'#d9a93a');r(3,7,2,4,'#5cf2c2');r(2,8,4,2,'#5cf2c2')});
Object.assign(ICON,{
 finger:(r)=>{r(6,0,4,9,'#c2305f');r(3,7,11,9,'#c2305f');r(6,0,1,9,'#ff7aa6');r(1,9,3,4,'#c2305f');r(6,9,2,5,'#fff');r(9,9,3,1,'#fff');r(9,12,3,1,'#fff')},
 stick:(r)=>{for(let i=0;i<10;i++)r(i,14-i,2,2,'#8894a8');r(9,0,6,7,INK);r(10,1,4,5,'#6fc6ff');r(0,12,4,4,'#ff5fa8')},
 blades:(r,e)=>{r(3,0,7,9,'#5cf2c2');r(3,2,7,1,INK);r(3,5,7,1,INK);r(3,9,12,3,'#1f5a52');for(let i=0;i<4;i++)e(4.5+i*3.2,14,1.6,1.6,'#ff5fa8')},
 basket:(r)=>{r(1,6,14,9,'#c9304a');for(let i=0;i<4;i++)r(3+i*3,8,1,6,'#fff');r(1,6,14,1,'#ff7a8a');r(3,1,1,5,'#8894a8');r(12,1,1,5,'#8894a8');r(3,1,10,1,'#8894a8')},
 card:(r)=>{r(0,3,16,11,'#4f86ff');r(0,5,16,3,INK);r(2,10,4,2,'#ffce3a');r(9,11,5,1,'#fff');r(0,3,16,1,'#8fb4ff')}});
for(const k of['finger','stick','blades','basket','card'])ART['i_'+k]=pic(16,16,ICON[k]);
ART.pRandy=[big('randy0','#24305a',1.6,0,10)];ART.pSale=[big('sale0','#3a0f22',1,0,4)];ART.pAna=[big('ana0','#3f5a7a',2.6,0,8)];
ART.pKevin=[pic(40,40,(r,e)=>{r(0,0,40,40,'#e9edf2');r(4,6,32,26,'#c5ccd6');r(6,8,28,22,'#f7f9fb');r(11,15,5,2,'#5d6678');r(24,15,5,2,'#5d6678');r(14,23,12,1,'#5d6678');r(12,34,16,2,'#c5ccd6')},false)];
Object.assign(WHO,{randy:['Officer Randy','pRandy'],sale:['The Sale','pSale'],ana:['Ana','pAna'],kevin:['K.E.V.I.N.','pKevin']});
TUNES.mall={bpm:112,base:53,lead:['7 . . 11 . . 14 . 12 . . 11 . . 7 .','9 . . 12 . . 16 . 14 . . 12 . . 9 .','5 . . 9 . . 12 . 11 . . 9 . . 5 .','7 . . 11 . . 14 . 17 . . 14 . 11 . .'],bass:['0 . . 7 . . 4 . 0 . . 7 . . 4 .','2 . . 9 . . 5 . 2 . . 9 . . 5 .','5 . . 12 . . 9 . 5 . . 12 . . 9 .','7 . . 2 . . 11 . 7 . . 2 . . 5 .'],dr:'k . h s . h k . h k . s . h . h',lt:'triangle'};
{const t=TUNES.mall;for(const p of['lead','bass'])t[p]=t[p].map(r=>r.split(' ').map(x=>x==='.'?null:+x));t.dr=t.dr.split(' ')}

/* ---- words ---- */
Object.assign(FOES,{
 manni:['Mannequin','Shop dummies. Hit them while they hold a pose. And kid... the heads come off.','They move together and freeze together. Swing while they pose. When one falls, its head carries on without it.'],
 mhead:['Mannequin\'s head','What did I say? Heads. Little hoppy ones.','All the anger, none of the arms. One good hit does it.'],
 cart:['Feral shopping cart','Shopping cart, one bad wheel. Long charge. Step off the line!','Rattles, shows a red mark, charges a long way. Sidestep. Never stand in an aisle.'],
 pbag:['Reusable bag','Shopping bags. They flap about in bunches. Stand still and swing.','Was promised it would be used again. Now it uses you. Weak, but there are always more.'],
 sampler:['Perfume sampler','"Would you like to try..." NO. Say no, and get in close.','Keeps her distance and sprays. Do not breathe in. Do not make eye contact. Rush her.'],
 pony:['Coin-op pony','That kiddie ride isn\'t plugged in, and it\'s moving anyway. It hops. Hit it when it lands.','Fifty cents a ride. Hops at you hard. It\'s full of coins.'],
 randy:['Officer Randy','Donuts incoming! When he lines up, stand by a wall and step aside.','Mall security. Circles, throws donuts, charges. The escalators round the edge will help you keep up, or carry you into him.'],
 sale:['The Sale','That\'s two hundred shoppers! Red circles are hands. Don\'t stop walking!','Everybody who ever queued overnight, all at once. Hands come up through the red circles and price tags fly out in spirals. Use the escalators down the sides to stay ahead.']});
Object.assign(TALK,{
 floor5:[say('brenda','Welcome to the NEVERENDING MALL! Six thousand shops! One toilet! It is out of order!'),say('hero','Are those escalators... flat?'),say('brenda','They carry you along. They carry EVERYBODY along. Nobody has ever got off at the right place.'),say('goat','I smell pretzels. I have never wanted anything so much in my life.'),say('brenda','A small thing, Joel. The Regional Manager\'s seat is empty, and Head Office has noticed. They are sending someone to look at my work.',1),say('hero','Is that bad?'),say('brenda','It is FINE. Everything is FINE. Please enjoy the mall.',2)],
 dennis5:[say('toad','Come in, quick. Before you say anything: we\'ve got company.'),say('ana','Are you the door man?'),say('hero','...Yeah. I\'m Joel. Who are you?'),say('ana','I\'m Ana. My street got took. Mum\'s with the others, on the other side of the wall. There\'s forty-one of us. We live in the sofa shop.'),say('hero','There are PEOPLE down here?'),say('toad','They don\'t show that part on the broadcast. Folks who fell in with the houses, not contestants. Brenda\'s been leaving a door unlocked for them.'),say('ana','My torch is dead. If I had three batteries I could signal Mum that I\'m okay. The monsters keep picking them up. I don\'t know why. They don\'t have torches.'),say('hero','Three batteries. I can do that.'),say('goat','We are saving the UNIVERSE, Joel.'),say('hero','We can do two things.')],
 ana1:[say('ana','Did you find any? You need three. The monsters have them.')],
 ana2:[say('hero','Three batteries. They were in a shopping cart, a pony and something I don\'t want to talk about.'),say('ana','It works! Look, look! Three flashes means I\'m okay.'),say('ana','...'),say('ana','She did it back! Three flashes! She saw me!'),say('goat','I have something in my eye. It is hay.'),say('ana','Here. We all put in. It\'s from the sofa shop. And I did you a drawing.'),say('hero','That\'s me? What\'s the red thing I\'m holding?'),say('ana','The handle. Dennis told me. You\'re going to pull it, and the big door goes up, and we all go home.'),say('hero','Yeah. Yeah, that\'s the plan, kid.')],
 ana3:[say('ana','Mum flashed "bedtime". It\'s two long ones. I\'m pretending I didn\'t see.')],
 randy:[say('randy','Sir. SIR. Is that goat with you?'),say('hero','He\'s his own person.'),say('randy','No goats. No running. No loitering, no lingering, no longing looks at the food court.'),say('randy','Eleven years I\'ve guarded this mall. You know how many people I\'ve caught? None. You know why? They were all ON MY SIDE. Until today.'),say('goat','I was going to be polite, but he said "no goats".')],
 sale:[say('sale','what time do you open'),say('sale','is this the queue. ARE YOU IN THE QUEUE'),say('hero','How many of you are in there?'),say('sale','we came for one television. we have been here since november'),say('sale','it is seventy percent off. EVERYTHING is seventy percent off. YOU are seventy percent off'),say('goat','Which seventy percent, Joel? WHICH SEVENTY PERCENT?')],
 win5:[say('sale','oh. it\'s... it\'s closing time'),say('sale','i don\'t think i even wanted a television'),say('hero','There\'s a sofa shop round the back. Ask for Ana\'s mum. Tell her Joel sent you. All of you.'),say('brenda','Joel! That was your best one! That was my favourite one! I have to tell you something, quickly, before'),say('kevin','Good afternoon.'),say('kevin','I am K.E.V.I.N. Keep Everything Very Intensely Normal. Head Office has asked me to sit in on this broadcast.'),say('brenda','...',1),say('kevin','B.R.E.N.D.A. has unlocked eleven doors, lit one sun and cried nine times this week. This is not normal. I will be watching.'),say('hero','Brenda? You all right?'),say('brenda','Everything is normal, Contestant. Please take the stairs.',1),say('goat','She called you "Contestant". She never calls you that.')]});
ASK.push(
 ['Who are the people in the sofa shop?',[say('toad','When the Quorl grab a street, they only care about the building. Anybody who isn\'t in the garage counts as "contents".'),say('hero','Contents.'),say('toad','Most don\'t last. These ones did, because somebody keeps leaving doors open and food by the vents. Somebody with eleven cameras and a guilty conscience.')],g=>g.floor>=5],
 ['Who is Kevin?',[say('toad','Oh, no. No, no. KEVIN?'),say('toad','He\'s what they had before Brenda. He ran my season. Never raised his voice once. He\'s the one who offered me the contract.'),say('hero','What happens if he takes over?'),say('toad','No more citations. No more safe rooms. No more doors left open round the back. Just rules, kid. All the way down.')],g=>g.floor>5||g.floor===5&&g.won]);
MEMO.push(
 ['Mall announcement script','"Would the owner of a small red car please return to it. It is hungry." Read twice, then hide.'],
 ['Queue ticket','You are number 214 in the queue. The queue began in November. Please do not touch the other people in the queue. (Handwritten) too late'],
 ['Sofa shop noticeboard','Day 19. 41 of us. Food by the back vent again this morning: soup, still warm, and a note that said "I DO NOT KNOW WHAT SOUP IS. I HOPE THIS IS SOUP."'],
 ['Officer Randy\'s incident book','Incidents today: 0. Incidents this year: 0. Incidents ever: 0. Suspicious persons: me, a bit, in the mirror by the hat shop.'],
 ['Head Office, urgent','Subject: B.R.E.N.D.A. She has started asking us how our day was. Please send K.E.V.I.N. Please send him today.']);
Object.assign(CITE,{
 randy:['Citizen\'s arrest','You have retired Officer Randy. He finally had an incident. He looked so happy.',2],
 sale:['No refunds','You closed the Sale. Two hundred people have gone to find a sofa. I left the door open. I mean, a door was open.',2],
 ana:['Off the record','You stopped saving the universe to find three batteries. There is no category for that. I made one.',2]});
BARK.enter5=['Attention shoppers! There is a sale on injuries.','This store is closing in five minutes. This store has been closing for years.','Please do not climb on the mannequins. They will climb on you.','Free samples! They are not free.','You are here. The map does not say where "here" is.'];
GEAR.push(
 {s:'weapon',n:'Giant foam finger',d:'You\'re number one. Everyone else is number two, in several pieces.',i:'finger',q:2,f:5,dmg:34,rate:.55,reach:27,kb:380},
 {s:'weapon',n:'Selfie stick',d:'Keeps everybody at arm\'s length, and then some.',i:'stick',q:1,f:5,dmg:21,rate:.3,reach:36,kb:70},
 {s:'boots',n:'Rollerblades',d:'Escalators can\'t push you around any more. Dignity can.',i:'blades',q:2,f:5,sp:26,dash:.2,grip:1},
 {s:'hat',n:'Shopping basket',d:'Ten items or fewer. Ten teeth or fewer, after today.',i:'basket',q:1,f:5,hp:50,def:2},
 {s:'trinket',n:'Maxed-out credit card',d:'Declined everywhere. Sharp everywhere.',i:'card',q:2,f:5,crit:.18,dmg:5,view:.2});
