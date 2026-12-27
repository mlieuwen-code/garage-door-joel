/* ---------- the prologue: a garage, a new opener, a mistake ---------- */
let P=null;
const hush=()=>{queue=[];showing=null;$('toast').className=''};
function prologue(){fresh();hush();P={s:'a',t:0,door:0,go:null,shake:0,gx:0};mode='pro';$('title').hidden=true;$('proskip').hidden=false;play('safe');rush=1;size();
  setTimeout(()=>P?.s==='a'&&!dia&&talk(PRO.a,()=>ask('Plug it in',()=>{P.s='b';P.t=0;SFX.open();P.shake=3;setTimeout(()=>P&&talk(PRO.b,()=>ask('Test the door',()=>{P.s='c';P.t=0;play('');SFX.gate();setTimeout(()=>P?.s==='c'&&talk(PRO.c),900)})),700)})),900)}
function ask(t,f){if(!P)return;const b=$('proact');b.textContent=t;b.hidden=false;b.focus({preventScroll:true});b.onclick=()=>{b.hidden=true;SFX.tap();f()}}
function endPro(){P=null;dia=null;$('talk').hidden=true;$('proact').hidden=true;$('proskip').hidden=true;begin();shake=9;SFX.boom();talk(TALK.intro)}
$('proskip').onclick=()=>{SFX.tap();if(SCENE)return SCENE.skip?.();P?.go?leaveDoor():endPro()};
function proTick(dt){P.t+=dt;P.shake=Math.max(0,P.shake-dt*10);if(dia&&mode==='talk')talkStep(dt);if(P.go){bigStep(dt);return}
  if(P.s==='c'){const a=P.door;P.door=Math.min(P.door+dt*.3,dia||P.t<1.5?.8:9);P.gx=Math.min(1,P.gx+dt*.55);if((a*24|0)!==(P.door*24|0)&&P.door<1)SFX.spike();if(P.door>=1){P.door=1;P.s='d';P.t=0;P.shake=9;SFX.boom();SFX.gate();play('boss');setTimeout(()=>P?.s==='d'&&talk(PRO.d,()=>{P.s='fall';P.t=0;SFX.boom();blip(500,2.6,40,'sawtooth',.2)}),900)}}
  if(P.s==='d')P.shake=Math.max(P.shake,1.2);if(P.s==='fall'&&P.t>3.4){endPro();return}proDraw()}
function doorPic(x,y,w,h,down,c,lit){/* a sectional garage door, rolled down by "down" */const ph=Math.round(h/5),off=Math.round(-h*(1-down));X.save();X.beginPath();X.rect(x,y,w,h);X.clip();for(let i=0;i<5;i++){const a=y+off+i*ph;X.fillStyle=c[0];X.fillRect(x,a,w,ph);X.fillStyle=c[1];X.fillRect(x,a,w,1);X.fillStyle=c[2];X.fillRect(x,a+ph-2,w,2);const n=Math.max(2,Math.round(w/34)),q=w/n;for(let k=0;k<n;k++){const b=Math.round(x+k*q+4);X.fillStyle=c[2];X.fillRect(b,a+4,q-8,ph-9);X.fillStyle=i===1?lit:c[0];X.fillRect(b+1,a+5,q-10,ph-11)}}X.restore()}
function proDraw(){const t=P.t,s=()=>Math.round((R()-.5)*P.shake);X.setTransform(1,0,0,1,s(),s());X.fillStyle='#0b0711';X.fillRect(-9,-9,VW+18,VH+18);const cx=VW/2|0,Q=(n,x,y,k=2,f)=>{const a=ART[n];X.save();X.translate(Math.round(x),Math.round(y));if(f)X.scale(-1,1);X.drawImage(a,-(a.width*k/2|0),-a.height*k,a.width*k,a.height*k);X.restore()};
  if(P.s==='fall'){for(let i=0;i<9;i++){const z=((i/9+t*.55)%1),k=z*z*z*1.7+.03,w=VW*k*1.2,h=VW*k;X.globalAlpha=Math.min(1,z*2.2);X.strokeStyle=['#e0562c','#4f86a8','#d9d4c8'][i%3];X.lineWidth=2+k*12;X.strokeRect(cx-w/2+Math.sin(z*5+t)*9,VH*.45-h/2,w,h);X.lineWidth=1+k*3;for(let j=1;j<5;j++){X.beginPath();X.moveTo(cx-w/2+Math.sin(z*5+t)*9,VH*.45-h/2+h*j/5);X.lineTo(cx-w/2+w*.09,VH*.45-h/2+h*j/5);X.stroke()}}X.globalAlpha=1;
    for(const[n,x,y,r]of[['hd0',Math.sin(t*2)*18+22,Math.cos(t*3)*14,t*5],['goat0',Math.cos(t*2.3)*22-26,Math.sin(t*2.7)*16+8,-t*6]]){const a=ART[n];X.save();X.translate(cx+x,VH*.45+y);X.rotate(r);X.drawImage(a,-a.width,-a.height,a.width*2,a.height*2);X.restore()}if(t>3){X.fillStyle=`rgba(255,246,220,${(t-3)*2.5})`;X.fillRect(0,0,VW,VH)}return}
  const fl=Math.round(VH*(VH>VW?.56:.62)),H=124,W=Math.min(VW-28,208),x=cx-(W>>1),y=fl-H,red=P.s==='d';
  /* walls and ceiling */
  X.fillStyle='#5d5268';X.fillRect(0,y-42,VW,H+42);X.fillStyle='#51475c';for(let i=(cx%24)-24;i<VW;i+=24)X.fillRect(i,y-42,3,H+42);X.fillStyle='#3d3449';X.fillRect(0,0,VW,y-42);X.fillStyle='#4a4056';for(let i=0;i<6;i++)X.fillRect(0,y-46-i*16,VW,3);
  for(const q of[x-58,x+W+16]){if(q<-30||q>VW)continue;X.fillStyle='#a86f3c';X.fillRect(q,y+16,42,44);X.fillStyle='#8c5930';for(let i=0;i<5;i++)for(let j=0;j<5;j++)X.fillRect(q+4+i*8,y+20+j*8,1,1);X.drawImage(ART.i_wrench,q+3,y+22);X.drawImage(ART.i_grinder,q+22,y+22);X.drawImage(ART.i_tape,q+12,y+42);X.drawImage(ART.crate,q,fl-16);X.drawImage(ART.crate,q+16,fl-16);X.drawImage(ART.crate,q+8,fl-31)}
  /* the street outside, at dusk */
  X.save();X.beginPath();X.rect(x,y,W,H);X.clip();['#332a5c','#553468','#8a4168','#c95a55','#ee8a4e'].forEach((c,i)=>{X.fillStyle=c;X.fillRect(x,y+i*13,W,14)});X.fillStyle='#ffe6a0';X.beginPath();X.arc(x+W*.22,y+52,9,0,7);X.fill();X.fillStyle='#2a2040';for(const[a,w,h]of[[.02,.3,22],[.36,.24,30],[.68,.34,24]]){X.fillRect(x+W*a,y+68-h,W*w,h+4);X.beginPath();X.moveTo(x+W*a-5,y+69-h);X.lineTo(x+W*(a+w/2),y+52-h);X.lineTo(x+W*(a+w)+5,y+69-h);X.fill();X.fillStyle='#ffd23c';X.fillRect(x+W*(a+w*.3)|0,y+76-h,5,5);X.fillStyle='#2a2040'}
  X.fillStyle='#4a7a4e';X.fillRect(x,y+70,W,60);X.fillStyle='#8f8a9c';X.beginPath();X.moveTo(cx-34,y+70);X.lineTo(cx+34,y+70);X.lineTo(cx+W*.6,fl);X.lineTo(cx-W*.6,fl);X.fill();
  const vx=x+W-74|0,vy=y+58;X.fillStyle=INK;X.fillRect(vx-1,vy-1,60,33);X.fillStyle='#f3efe6';X.fillRect(vx,vy,58,28);X.fillStyle='#e0562c';X.fillRect(vx,vy+20,58,4);X.fillStyle='#7fb2d0';X.fillRect(vx+2,vy+4,11,9);X.fillStyle=INK;X.fillRect(vx+6,vy+25,11,11);X.fillRect(vx+42,vy+25,11,11);X.font='16px Vt,monospace';X.textAlign='left';X.fillStyle='#33477a';X.fillText('DOORS',vx+17,vy+15);
  if(P.s!=='a'&&P.gx<.45)Q('goat'+(P.gx?(t*8|0)%2:(t*2|0)%2),cx-46+P.gx*30,y+104+P.gx*20,1+P.gx);X.restore();
  if(P.door>0)doorPic(x,y,W,H,P.door,red?['#a3544a','#c9766a','#6e2f35']:['#e6dcc6','#fff6e2','#b3a78e'],red?'#ff5470':'#ee8a4e');
  X.fillStyle='#d9cdb4';X.fillRect(x-5,y-5,5,H+5);X.fillRect(x+W,y-5,5,H+5);X.fillRect(x-5,y-5,W+10,5);X.fillStyle='#ff5470';X.fillRect(x-3,fl-12,3,4);X.fillRect(x+W,fl-12,3,4);if(P.s==='c'&&(t*8|0)%2)X.fillRect(x,fl-11,W,1);
  /* floor */
  X.fillStyle='#8a8494';X.fillRect(0,fl,VW,VH-fl);X.fillStyle='#7a7486';X.fillRect(0,fl+26,VW,2);X.fillRect(0,fl+70,VW,2);X.fillRect(cx+50,fl,2,VH);X.fillStyle='#4a4256';X.beginPath();X.ellipse(cx-50,fl+48,22,7,0,0,7);X.fill();
  /* the opener, hanging from its rail */
  X.fillStyle='#8894a8';X.fillRect(cx-2,y-36,4,34);X.fillRect(cx-22,y-66,2,24);X.fillRect(cx+20,y-66,2,24);const on=P.s==='a'?0:red?2:1;Q('opener'+on,cx,y-10+(on?Math.sin(t*30)*.6:0),2);if(P.s!=='d'||t<4){X.fillStyle=INK;X.fillRect(cx+36,y-26,24,1)}
  /* the box it came in, Joel, and the goat once it has wandered in */
  Q('crate',cx-68,fl+40,2);X.fillStyle='#fbf6e6';X.fillRect(cx-79,fl+20,22,9);X.fillStyle='#e0562c';X.fillRect(cx-77,fl+22,18,2);X.fillRect(cx-77,fl+25,12,2);
  X.fillStyle='#0b071155';X.fillRect(cx+6,fl+45,30,4);Q(P.s==='a'||P.s==='b'&&t<3?'hu0':P.s==='c'?'hs'+(1+(t*5|0)%2):'hd0',cx+20,fl+48,2,P.s==='c');if(P.gx>=.45){const g=(P.gx-.45)/.55;X.fillStyle='#0b071155';X.fillRect(cx-46+g*4,fl+7+g*24,28,4);Q('goat'+(P.gx<1?(t*8|0)%2:0),cx-36+g*4,fl+10+g*24,2)}
  if(red){X.fillStyle=`rgba(200,20,50,${.28+.12*Math.sin(t*9)})`;X.fillRect(-9,-9,VW+18,VH+18)}}

/* ---------- orientation: the first room teaches the moves one at a time ---------- */
const TOUCH=()=>document.body.classList.contains('touch');
const STEP=[
 {say:[say('brenda','Lesson one: WALKING. You would be amazed.')],t:'Put your thumb on the stick and walk around',k:'Walk with WASD or the arrow keys',b:'stick',done:()=>p.trot>60},
 {say:[say('brenda','Lesson two: HITTING. This is a cardboard customer. He says you quoted him less on the phone.'),say('hero','Oh, I know this guy.')],t:'Tap the red button near the dummy. You can hold it down',k:'Press Space near the dummy. You can hold it down',b:'atk',done:()=>p.bops>=4},
 {say:[say('brenda','Lesson three: ROLLING. While you roll, nothing can hurt you. So roll THROUGH things, not away from them. He will now throw foam at you.')],t:'Tap the blue button to roll through the foam',k:'Press Shift to roll through the foam',b:'roll',start:()=>{p.dodge=0},done:()=>p.dodge>=2},
 {say:[say('goat','Lesson four: ME. I charge, I stun, I am magnificent. Then I need a short rest.'),say('goat','You simply press the button with my face on it.')],t:'Tap the goat button to send him in',k:'Press G to send in the goat',b:'goatb',start:()=>{p.gcd=0;p.rammed=0},done:()=>p.rammed},
 {say:[say('brenda','Lesson five: NOT DYING. I have borrowed some of your blood for this one.'),say('hero','You WHAT?')],t:'Tap the potion to heal',k:'Press H to drink a potion',b:'pot',start:()=>{p.hp=Math.ceil(maxHp()*.4);p.pot=Math.max(1,p.pot);p.sip=p.pot;SFX.hurt()},done:()=>p.pot<p.sip},
];
const training=()=>G&&G.tut!==undefined&&G.tut<STEP.length;
function startTraining(){const m=roomAt(p.x,p.y);lock=m.c;lockT=tm;Object.assign(p,{trot:0,bops:0,dodge:0,rammed:0});p.y=(m.y+9)*T+8;goat.y=p.y+6;const d=spawn('dummy',(m.x+7)*T+8,(m.y+5)*T+8,.1);d.foam=0;G.said=-1}
function train(dt){const s=STEP[G.tut];if(G.said!==G.tut){G.said=G.tut;hint('');talk(s.say,()=>{s.start?.();hint(TOUCH()?s.t:s.k,s.b)});return}
  p.trot+=Math.hypot(inp.x,inp.y)*speed()*dt;const d=ents.find(e=>e.k==='dummy');if(G.tut===2&&d&&(d.foam+=dt)>1.5){d.foam=0;fire(d,Math.atan2(p.y-3-d.y,p.x-d.x),70,0,{k:'foam',foam:1});SFX.shot()}
  if(s.done()){SFX.clear();word(p.x,p.y-24,'GOOD',"#5cf2c2");if(G.tut===4)p.pot++;if(++G.tut>=STEP.length)endTraining()}}
function endTraining(quick){G.tut=9;hint('');shots=[];for(const e of ents){e.dead=true;poof(e.x,e.y,'#c9a06a',16)}ents=[];p.hp=maxHp();const open=()=>{lock=-1;SFX.gate();shake=3;checkpoint()};quick?open():talk(TALK.trained,open)}
function hint(t,b){const h=$('hint');h.hidden=!t;for(const i of['stick','atk','roll','goatb','pot'])$(i).classList.toggle('pulse',!!t&&i===b);if(t)$('hintt').textContent=t}
$('hintskip').onclick=()=>{SFX.tap();endTraining(true)};

/* ---------- memos, and things to ask Dennis ---------- */
function readMemo(i,back){mode='menu';SFX.open();const m=MEMO[i];panel(`<div class="paper"><h2>${m[0]}</h2><p>${m[1]}</p></div><p class="hint">Memo ${i+1} of ${MEMO.length}. You can read these again in your bag.</p><button id="close" class="go">${back?'Back':'Pocket it'}</button>`);$('close').onclick=()=>{SFX.tap();if(back)return back();closePanel();{checkpoint();if(G.memos>=4)cite('memo')}}}
function askDennis(){mode='menu';const L=ASK.map((q,i)=>[q,i]).filter(([q])=>!q[2]||q[2](G));panel(`<img src="${url(ART.pToad[0])}" alt="" class="face"><h2>Dennis</h2><p>"Go on, then. I've got nowhere to be."</p><div class="list ask">${L.map(([q,i])=>`<button data-q="${i}" class="${G.asked.includes(i)?'old':''}">${q[0]}</button>`).join('')}</div>${closer}`);onClose();
  $('pin').querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{const i=+b.dataset.q;if(!G.asked.includes(i))G.asked.push(i);SFX.tap();closePanel();talk(ASK[i][1],askDennis)})}

/* ---------- which thumb steers ---------- */
function steer(v){document.body.classList.toggle('rsteer',v==='right');store.set('thumb',v);rest();$('thumb').textContent=`Steer with: ${v} thumb`}
function pickThumb(then){panel(`<h2>Which thumb steers?</h2><p>The stick goes on that side and the buttons go on the other. You can change it any time from the pause button.</p><div class="thumbs"><button data-t="left"><i class="st"></i><i class="bt"></i><b>Left thumb</b></button><button data-t="right"><i class="bt"></i><i class="st"></i><b>Right thumb</b></button></div>`);$('pin').querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{SFX.tap();steer(b.dataset.t);$('panel').hidden=true;then()})}
