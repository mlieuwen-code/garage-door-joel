/* ---------- floors fourteen to seventeen: the rules ----------
   14 one mini boss to a room. 15 check in as somebody else. 16 build the key from parts. 17 every boss again, badly put together */
const NROOMS={14:14,15:14,16:14,17:14},USEX={},PARTS=4;
let pzMulti=0,sensorOff=0,gasT=8,pressT=5;
const SAFE2=['#8a5a3c','#966544','#734a30','#3f7a72'],sk2=(a,k,b)=>({start:a,fight:a,loot:a,safe:SAFE2,key:k,boss:b});
THEMES.splice(13,0,
 {card:['Floor 14','The Waiting Room'],tune:'dentist',bg:'#10201f',dark:.12,lamp:150,time:900,big:1,haz:'rinse',hazd:11,bag:['molar','floss'],late:['molar','floss'],key:'pam',boss:'wisdom',
  lockT:'Surgery one is by appointment only. Pam on reception has the appointment book. Pam has never once had a cancellation.',keyT:'An appointment! 3:15. You are nine hundred years late, but so is everybody.',
  sk:sk2(['#dfeeea','#d2e5e0','#b8d2cc','#5cb8a8'],['#e9e2d0','#ddd4be','#c4b99e','#5cb8a8'],['#cfe0ea','#c0d4e0','#a4bccb','#4f8ab0'])},
 {card:['Floor 15','The Grand Quorl'],tune:'hotel',bg:'#1c0c14',dark:.12,lamp:138,time:900,big:1,haz:'sprink',hazd:11,bag:['bell','minibar'],late:['minibar','bell'],key:'maurice',boss:'buffet',
  lockT:'Breakfast is for residents. Maurice the concierge has the vouchers. He will also need you to be quieter.',keyT:'A breakfast voucher! It is good until ten. It is always one minute to ten.',
  sk:sk2(['#8f2a3c','#9c3246','#6f1e2e','#d9b34a'],['#4a3a2e','#57463a','#382b22','#d9b34a'],['#e6dcc4','#d9cdb2','#bfb294','#8f2a3c'])},
 {card:['Floor 16','FLORP'],tune:'florp',bg:'#0e231c',dark:.08,lamp:150,time:1200,big:1,haz:'pencil',hazd:11,bag:['allen','meatb'],late:['meatb','allen'],key:'pam',boss:'bjorn',
  lockT:'The door to the Assembly Area has no key. It has a BOX. You have to build the key. There are four parts. They are not together. They are never together.',keyT:'That is all four parts! You have built a key. There is one bit left over. There is always one bit left over.',
  sk:sk2(['#c9c4b8','#d3cec2','#aaa598','#2f7a5f'],['#c9c4b8','#d3cec2','#aaa598','#ff8a2c'],['#d9cdb0','#e2d8be','#bdb091','#ff8a2c'])},
 {card:['Floor 17','Where doors come from'],tune:'factory',bg:'#120e0a',dark:.38,lamp:138,time:960,big:1,haz:'weld',hazd:12,bag:['opener','armbot'],late:['armbot','opener'],key:'foreman',boss:'joeltwo',
  lockT:'Final assembly is sealed. The foreman has the pass. He clocked in nine hundred years ago and nobody has told him about lunch.',keyT:'The foreman\'s pass! It says "AUTHORISED". It does not say what for.',
  sk:sk2(['#5c574e','#666157','#48443c','#e0862e'],['#6b5a3c','#776546','#54462d','#e0862e'],['#3f4450','#484e5b','#32363f','#c9304a'])});
Object.assign(BOSS,{
 drillm:{gap:[1.2,.8],m:['rush','spin','rush','notes'],shot:'rinse',ring:'rinse',red:'It has gone up a gear! You can hear it in your TEETH!'},
 dchair:{gap:[1.35,.9],m:['hook','ring','slam','tent'],shot:'rinse',ring:'enamel',zone:'lampd',red:'It is leaning BACK!'},
 pam:{gap:[1.3,.85],m:['notes','tent','spin','notes'],shot:'card',ring:'card',zone:'stamp',add:'molar',addT:'She is calling the next patient!',red:'She has put you on HOLD!'},
 wisdom:{gap:[1.3,.8],m:['jump','ring','spit','jump','tent'],shot:'enamel',ring:'enamel',zone:'tooth',add:'molar',addT:'It is getting the little ones to come through!',red:'It has got a ROOT!'},
 trouser:{gap:[1.2,.8],m:['jump','rush','ring'],shot:'steamy',ring:'steamy',red:'It is on the LINEN setting!'},
 hoover:{gap:[1.25,.8],m:['hook','hook','skid','spin'],shot:'dust',ring:'dust',red:'The BAG is full! The bag is VERY full!'},
 maurice:{gap:[1.3,.85],m:['notes','vanish','spin','tent'],shot:'keyb',ring:'keyb',zone:'case',add:'bell',addT:'He has rung for the BELLBOYS!',red:'He has stopped smiling! He has never stopped smiling!'},
 buffet:{gap:[1.25,.8],m:['tent','ring','rush','spit','hook'],shot:'egg',ring:'egg',zone:'plate',add:'minibar',addT:'More has been brought out from the BACK!',red:'It is one minute to TEN!'},
 wardrobe:{gap:[1.25,.8],m:['jump','rush','slam'],shot:'screwb',ring:'screwb',red:'One of the shelves has gone in UPSIDE DOWN!'},
 bunk:{gap:[1.25,.85],m:['rush','ring','skid'],shot:'screwb',ring:'screwb',red:'Somebody on the top bunk is JUMPING!'},
 bjorn:{gap:[1.2,.75],m:['notes','vanish','tent','spin','ring','hook'],shot:'screwb',ring:'screwb',zone:'flat',add:'allen',addT:'(He is pointing at a picture of two more of them.)',red:'(He has turned to the page with the BIG CROSS on it.)'},
 foreman:{gap:[1.25,.8],m:['rush','slam','notes','tent'],shot:'bolt17',ring:'bolt17',zone:'pressz',add:'opener',addT:'He has started the LINE!',red:'He has pulled the WHISTLE!'},
 joeltwo:{gap:[1.1,.7],m:['rush','spin','hook','notes','jump','skid'],shot:'bolt17',ring:'bolt17',zone:'pressz',add:'opener',addT:'He is ordering PARTS!',red:'His moustache has come OFF!'}});
Object.assign(BNAME,{drillm:'The Drill',dchair:'The Chair',pam:'Pam on Reception',wisdom:'The Wisdom Tooth',trouser:'The Trouser Press',hoover:'Housekeeping',maurice:'Maurice the Concierge',buffet:'The Breakfast Buffet',wardrobe:'The Wardrobe',bunk:'The Bunk Bed',bjorn:'The Instructions Man',foreman:'The Foreman',joeltwo:'Joel 2, Economy Model'});
Object.assign(KIND,{
 molar:{hp:40,sp:46,dmg:12,xp:26,c:6,w:6,h:5,ai:'hop'},floss:{hp:34,sp:44,dmg:12,xp:26,c:6,w:6,h:4,ai:'leap'},
 bell:{hp:42,sp:44,dmg:13,xp:27,c:9,w:6,h:5,ai:'dash',dash:215,run:.6},minibar:{hp:46,sp:34,dmg:12,xp:27,c:14,w:7,h:5,ai:'shell'},
 allen:{hp:38,sp:52,dmg:13,xp:27,c:6,w:5,h:5,ai:'leap'},meatb:{hp:36,sp:136,dmg:12,xp:27,c:6,w:5,h:5,ai:'bounce'},
 opener:{hp:32,sp:54,dmg:12,xp:28,c:7,w:6,h:5,fly:1,ai:'wobble'},armbot:{hp:46,sp:0,dmg:12,xp:28,c:8,w:7,h:5,ai:'turret',shot:'bolt17'},
 drillm:{hp:520,sp:46,dmg:13,xp:150,c:40,w:10,h:8,boss:1},dchair:{hp:550,sp:30,dmg:14,xp:150,c:40,w:14,h:9,boss:1},trouser:{hp:530,sp:38,dmg:14,xp:155,c:42,w:11,h:8,boss:1},hoover:{hp:540,sp:44,dmg:13,xp:155,c:42,w:11,h:9,boss:1},
 wardrobe:{hp:600,sp:30,dmg:15,xp:160,c:44,w:14,h:9,boss:1},bunk:{hp:570,sp:42,dmg:14,xp:160,c:44,w:16,h:9,boss:1},
 pam:{hp:850,sp:34,dmg:14,xp:330,c:90,w:11,h:9,boss:1},wisdom:{hp:2500,sp:32,dmg:16,xp:760,c:260,w:17,h:12,boss:1},maurice:{hp:870,sp:40,dmg:14,xp:340,c:95,w:9,h:9,boss:1},buffet:{hp:2550,sp:34,dmg:16,xp:780,c:270,w:22,h:11,boss:1},
 bjorn:{hp:2550,sp:42,dmg:16,xp:800,c:280,w:12,h:10,boss:1},foreman:{hp:920,sp:38,dmg:15,xp:360,c:100,w:12,h:9,boss:1},joeltwo:{hp:2700,sp:62,dmg:16,xp:850,c:300,w:9,h:9,boss:1}});
Object.assign(SHOTC,{rinse:['#4fb8d8','#dff6ff'],enamel:['#c9bfa8','#fff'],card:['#5cb8a8','#fff'],steamy:['#a4adbf','#fff'],dust:['#6a5a4a','#b8a890'],egg:['#fff','#ffb02e'],screwb:['#5d6678','#dfe6f2'],bolt17:['#8a4a1a','#ffb02e']});
Object.assign(TOUGHB,{dcab:2,fish:2,bed15:2,trolley:1,flat16:3,sofa16:2,mach:4});

/* ---- who's in each room ---- */
const MINI={14:['drillm','dchair'],15:['trouser','hoover'],16:['wardrobe','bunk'],17:['boiler','valet','sweeper','gking','randy','hr','director','linda','nigel','corky','gerald','fitz','caretaker']};
function shapeFloor(){if(G.floor===16)for(const m of rooms)if(m&&m.type==='key'){m.type='puz';m.pz='slide+code'}}
const horde0=horde;horde=function(m){const L=MINI[G.floor];if(!L||m.type!=='fight')return horde0(m);wave=0;const F=rooms.filter(q=>q&&q.type==='fight'),i=F.indexOf(m),k=L[(i*(L.length>3?5:1)+(G.seed|0)%L.length+L.length)%L.length],e=spawn(k,(m.x+CX)*T+8,(m.y+CY-1)*T+8,1);e.mini=1;
 if(G.floor===17){e.hp=e.max=470*TOUGH();e.xp=165;e.c=45;if(!G.secs)G.secs=1;bark(pick([`${BNAME[k]}! Again! There is a bit missing!`,`Factory second: ${BNAME[k]}. Slightly dented. Very cross.`,`They have rebuilt ${BNAME[k]} out of whatever was lying about!`]))}
 if(G.floor===15){e.stun=2.4;e.zz=1;bark(pick(['There is a sign on the door. "DO NOT DISTURB." You have disturbed it.','It is asleep! Be quick! Be rude!']))}
 const n=G.floor===16?1:2;for(let j=0;j<n;j++)for(let t=0;t<30;t++){const x=(m.x+2+R()*(RW-4))*T,y=(m.y+2+R()*(RH-4))*T;if(Math.hypot(x-p.x,y-p.y)>70&&!solid(x,y)&&!blocked({w:7,h:6},x,y)){spawn(TH().bag[j%2],x,y,1+R()*.5);break}}};
const kill0=kill;kill=function(e,by){const was=e.dead;kill0(e,by);if(was||!e.mini||!e.dead)return;addBox(1);G.minis=(G.minis|0)+1;if(G.minis>=10)cite('minis');award('mini','MINI BOSS DOWN',600);if(G.floor===16)gotPart('mini')};
/* four parts make a key: one from every door you fix, one from every mini boss */
const partsN=()=>G.parts?.f===TF()?G.parts.n:0;
function gotPart(){if(G.key||G.floor!==16)return;const n=partsN()+1;G.parts={f:TF(),n};SFX.box();word(p.x,p.y-34,`KEY PART ${Math.min(n,PARTS)} OF ${PARTS}`,'#5cf2c2');if(n>=PARTS){G.key=1;SFX.level();cite('parts');bark(TH().keyT)}else queue.push({toad:1,t:`${PARTS-n} more part${PARTS-n===1?'':'s'}, kid. Fix a door or beat something big.`});checkpoint()}

/* ---- what the floor does to you ---- */
const deep0=deepStep;deepStep=function(dt){deep0(dt);const n=FL(),m=rooms[lock],busy=m&&['fight','boss','key'].includes(m.type);
 if(p.gas>0){p.gas-=dt;if(p.gas<=0)bigCue()}
 if(n===14){if(busy&&(gasT-=dt)<0){gasT=11+R()*4;p.gas=3.4;bigCue('LAUGHING GAS','Your feet think it\'s funny');blip(300,.5,900,'sine',.12);addView(250);word(p.x,p.y-24,'HA HA HA','#ff8fb8')}}
 if(n===15){const still=Math.hypot(inp.x,inp.y)<.2&&!inp.atk&&p.roll<=0&&!(p.sw>0);sensorOff=clamp(sensorOff+(still?dt*.9:-dt*4),0,1);if(sensorOff>.9&&!G.sensTold){G.sensTold=1;radio('Motion sensor lights. Cheap hotel. Keep moving or you\'ll be fighting in the dark.')}}else sensorOff=0;
 if(n===17&&busy){if((pressT-=dt)<0){pressT=m.type==='boss'?5.5:4+R()*2;const x=clamp(p.x+(p.lx||0)*22,(m.x+2)*T,(m.x+RW-2)*T),y=clamp(p.y+(p.ly||0)*18,(m.y+2)*T,(m.y+RH-2)*T);zone(x,y,1.15,Math.round(11*MEAN()),'pressz',22)}}else pressT=Math.max(pressT,3);
 for(const e of ents)if(e.zz){if(e.stun>0){if(R()<.06)word(e.x+(R()-.5)*16,e.y-26,'z','#8fd0ff')}else{e.zz=0;word(e.x,e.y-30,'WHO WOKE ME','#ff5470')}}};
/* giggling feet: the stick wanders, and is put back afterwards */
const update0=update;update=function(dt){if(!(p.gas>0)||mode!=='play')return update0(dt);const x=inp.x,y=inp.y,a=Math.sin(tm*5.2)*.95,c=Math.cos(a),s=Math.sin(a);inp.x=x*c-y*s;inp.y=x*s+y*c;const ax=inp.x,ay=inp.y;update0(dt);if(inp.x===ax&&inp.y===ay){inp.x=x;inp.y=y}};
const after0=afterDark;afterDark=function(){after0();if(p&&p.gas>0){X.fillStyle=`rgba(255,143,184,${.1+.05*Math.sin(tm*8)})`;X.fillRect(cam.x-20,cam.y-20,VW+40,VH+40)}};

/* ---- checking in as somebody else ---- */
const whatUp=f=>{const g={...p.gear},o=p.off,k0={...p.k};f();const d={};for(const k in p.k){const v=(p.k[k]||0)-(k0[k]||0);if(v)d[k]=v}p.k=k0;p.gear=g;p.off=o;return d};
const undoUp=f=>{const d=whatUp(f);for(const k in d)p.k[k]=(p.k[k]||0)-d[k]};
USEX.checkin=function(){if(G.stay===TF())return talk([say('hero',`"${CLASS[p.cls].n}". It's on the card now.`)]);if(!p.cls)return talk([say('hero','Nobody\'s here. There\'s a bell.')]);
 mode='menu';SFX.level();panel(`<h2>Guest registration</h2><p>"We have you down as a ${CLASS[p.cls].n}, sir. Is that still right?"</p><p class="hint">Check in as somebody else and you become them: new class, new spell, and you specialise again. You keep your level, gear and perks. You can only do this once.</p><div class="list pick">${Object.keys(CLASS).filter(k=>k!==p.cls).map(k=>`<button data-c="${k}">${img(classFace(k),84).replace('<img','<img class="who"')}<span><b>${CLASS[k].n}</b><small>${CLASS[k].t}</small></span>${img('b_sp_'+k,40)}</button>`).join('')}</div><button id="close" class="go">Keep my own name</button>`);
 $('close').onclick=()=>{SFX.tap();closePanel()};$('pin').querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{SFX.tap();const k=b.dataset.c,c=CLASS[k];panel(`<h2>${c.n}</h2><div class="clsbig">${img(classFace(k),120).replace('<img','<img class="who"')}${img('b_sp_'+k,96)}</div><p><b>${c.sp}</b><br>${c.d}</p><p class="gold">${c.g}</p><p class="hint">You give up ${p.sub?SUB[p.sub].n:CLASS[p.cls].n} for good.</p><button id="sign" class="go">Sign the register</button><button id="othr">Look at the others</button>`);
  $('othr').onclick=()=>{SFX.tap();USEX.checkin()};$('sign').onclick=()=>{changeClass(k);closePanel();checkpoint();poof(p.x,p.y-8,'#ffce3a',36,120);cite('checkin');talk([say('hero',`${c.n}. That's me.`),say('goat','I have also checked in under a false name. I am Sir Bleats-a-Little.')])}})};
function changeClass(k){if(p.sub)undoUp(SUB[p.sub].up);undoUp(CLASS[p.cls].up);p.sub=undefined;p.cls=k;CLASS[k].up();G.stay=TF();G.subTold=1;p.shield=p.ride=p.fort=p.dbl=0;fam=null;p.hp=Math.min(p.hp,maxHp());p.mp=maxMp();SFX.level();magSet();atkPic()}

/* ---- doors with more than one thing wrong ---- */
const pzPart=()=>{const m=rooms[cur];return m?.stages?.length>1?`, fault ${m.stage+1} of ${m.stages.length}`:''};
[['tumbler','code+wire'],['order','dip+balance'],['slide','jam+chain','order+panels','tumbler+wire'],['tumbler+order','slide+breaker+wire'],[]].forEach((L,i)=>{PZBY[14+i]=L});
const dressM=dressPuz;dressPuz=function(r0,m,prop){const L=m.stages??=m.pz.split('+'),R0=G.rooms[m.c];m.stage=R0?.ok?L.length-1:Math.min(L.length-1,R0?.st|0);m.pz=L[m.stage];pzMulti=L.length>1;dressM(r0,m,prop);const s=PZS[m.c],r=seeded(G.seed*3+m.c*977+91+m.stage);NEWGEN[s.k]?.(r,s)};
const solvedM=solved;solved=function(m){const s=PZS[m.c];if(!s||s.ok)return;const L=m.stages;
 if(!L||m.stage>=L.length-1){solvedM(m);if(L?.length>1){p.scrap+=L.length*5;word(p.x,p.y-40,`+${L.length*5} SCRAP FOR THE LOT`,'#ffd6a0');cite('faults')}if(G.floor===16)gotPart();return}
 m.stage++;(G.rooms[m.c]??={}).st=m.stage;m.pz=L[m.stage];pzMulti=1;props=props.filter(q=>q.room!==m.c||!['mir','eye1','eye2'].includes(q.k));dressM(0,m,(mm,k,x,y,o={})=>{if(k==='gd')return;const q={k,x:(mm.x+x)*T+8,y:(mm.y+y)*T+8,room:mm.c,...o};props.push(q);return q});const n=PZS[m.c];NEWGEN[n.k]?.(seeded(G.seed*3+m.c*977+91+m.stage),n);
 const q=doorOf(m);if(q){q.talk=PZ[m.pz][0];poof(q.x,q.y+8,'#ffce3a',14,70);word(q.x,q.y-10,'CLUNK','#ffce3a')}SFX.gate();SFX.crit();shake=5;buzz('big');queue.unshift({toad:1,t:`${pick(['It went up an inch. Then it stopped.','That\'s one thing fixed.','Good. Now the other thing.'])} ${PZ[m.pz][1]}`});checkpoint()};
Object.assign(PZ,{tumbler:['Line up the lock','It\'s got a dial lock, and the dials are all geared together.'],slide:['Put the door back','The sections went up in the wrong order. All of them. Slide them round.'],order:['Sort the job sheet','It won\'t open till the paperwork\'s right. Somebody\'s spilled soup on the job sheet.']});
const usePzM=usePz;usePz=function(q){const m=rooms[q.room],s=PZS[m.c];return s&&!s.ok&&NEWPZ[s.k]?NEWPZ[s.k](m,s):usePzM(q)};
const NEWGEN={
 /* there's always an order that works: each dial only moves itself and dials that come after it in that order */
 tumbler(r,s){const N=s.N=[4,5,6][s.lv|0],O=[...Array(N).keys()].map(i=>[r(),i]).sort((a,b)=>a[0]-b[0]).map(q=>q[1]);s.ln=O.map(()=>[]);O.forEach((d,i)=>{const L=O.slice(i+1).map(x=>[r(),x]).sort((a,b)=>a[0]-b[0]).map(q=>q[1]);s.ln[d]=L.slice(0,s.lv?2:1).sort((a,b)=>a-b)});s.ord=O;do{s.v=Array(N).fill(0);for(let i=0;i<N;i++){const n=1+(r()*5|0);for(let k=0;k<n;k++)dialTurn(s,i,-1)}}while(s.v.filter(Boolean).length<N-1);s.v0=[...s.v]},
 slide(r,s){const N=s.N=s.lv>1?4:3;s.t=[...Array(N*N).keys()];let b=N*N-1,last=-1;for(let i=0;i<(N>3?400:160)||s.t[N*N-1]!==N*N-1&&i<900;i++){const o=[b%N?b-1:-1,b%N<N-1?b+1:-1,b-N,b+N<N*N?b+N:-1].filter(x=>x>=0&&x!==last),c=o[r()*o.length|0];s.t[b]=s.t[c];s.t[c]=N*N-1;last=b;b=c}if(s.t.every((v,i)=>v===i)){[s.t[0],s.t[1],s.t[2]]=[s.t[1],s.t[2],s.t[0]]}},
 /* who has which door, and what's the matter with it. the clues always leave one answer */
 order(r,s){const N=s.N=s.lv>1?5:4,sh=L=>L.map(x=>[r(),x]).sort((a,b)=>a[0]-b[0]).map(q=>q[1]),I=[...Array(N).keys()],P=permsOf(I),W=s.who=sh(JW).slice(0,N),D=s.dr=sh([0,1,2,3,4,5]).slice(0,N),F=s.fl=sh([0,1,2,3,4,5]).slice(0,N),a=P[r()*P.length|0],b=P[r()*P.length|0];s.a=a;s.b=b;s.ga=Array(N).fill(-1);s.gb=Array(N).fill(-1);
  let ALL=[];for(const x of P)for(const y of P)ALL.push([x,y]);const C=[];const d=i=>JD[D[i]][0],f=i=>JF[F[i]];
  for(const i of I)for(const j of I){if(a[i]!==j){C.push([`${W[i]} doesn't have the ${d(j)} door.`,q=>q[0][i]!==j]);const k=a[i];if(r()<.5)C.push([`${W[i]}'s door is ${sh([d(j),d(k)]).join(' or ')}.`,q=>q[0][i]===j||q[0][i]===k])}if(b[i]!==j){C.push([`${W[i]}'s door doesn't ${f(j)}.`,q=>q[1][i]!==j]);const k=b[i];if(r()<.5)C.push([`${W[i]}'s door ${sh([f(j)+'s',f(k)+'s']).join(' or ')}.`,q=>q[1][i]===j||q[1][i]===k])}
   const w=a.indexOf(i);if(b[w]===j)C.push([`The ${d(i)} door is the one that ${f(j)}s.`,q=>q[1][q[0].indexOf(i)]===j]);else C.push([`The ${d(i)} door doesn't ${f(j)}.`,q=>q[1][q[0].indexOf(i)]!==j])}
  let left=ALL,use=[];const S=sh(C);while(left.length>1&&S.length){const c=S.pop(),n=left.filter(c[1]);if(n.length<left.length*.86||S.length<12&&n.length<left.length){use.push(c);left=n}else if(n.length<left.length&&!S.some(x=>left.filter(x[1]).length<left.length*.86)){use.push(c);left=n}}
  for(const c of[...use]){const w=use.filter(q=>q!==c);if(w.length&&ALL.filter(q=>w.every(x=>x[1](q))).length===1)use=w}s.clue=use.map(c=>c[0]);s.fn=use.map(c=>c[1])}};
const JW=['Doreen','Lou','Pat','Bev','Bernice','Sam','Arthur','Petula'],JD=[['red','#e0402c'],['blue','#3f7ad8'],['green','#3fae55'],['yellow','#ffce3a'],['white','#fff6e2'],['purple','#9a5ae0']],JF=['stick','squeak','bang','drip','hum','bite'];
function dialTurn(s,i,d=1){for(const j of[i,...s.ln[i]])s.v[j]=(s.v[j]+d+6)%6}
const keepY=(f,m,s,t)=>{const y=$('pin').scrollTop;f(m,s,t);$('pin').scrollTop=y};
const NEWPZ={
 tumbler:timed(function(m,s){mode='menu';panel(`<h2>Line up the lock</h2><p class="hint">Get every arrow pointing straight up. Turning a dial turns the ones it's geared to as well. The trick is which one you do first.</p><div class="tum n${s.N}">${s.v.map((v,i)=>`<button data-i="${i}" class="${v?'':'ok'}" aria-label="Dial ${i+1}, ${v} of 6"><i style="transform:rotate(${v*60}deg)"></i><b>${i+1}</b><small>${s.ln[i].length?'turns '+s.ln[i].map(x=>x+1).join(' and '):'on its own'}</small></button>`).join('')}</div><button id="trs">Start over</button><button id="close" class="go">Leave it</button>`);
  $('close').onclick=()=>{SFX.tap();closePanel()};$('trs').onclick=()=>{SFX.gate();s.v=[...s.v0];keepY(NEWPZ.tumbler,m,s)};$('pin').querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{if(s.dn)return;dialTurn(s,+b.dataset.i);SFX.spike();buzz('hit');keepY(NEWPZ.tumbler,m,s);if(!s.v.some(Boolean)){s.dn=1;SFX.level();setTimeout(()=>{if(mode==='menu')closePanel();solved(m)},500)}})}),
 slide:timed(function(m,s){mode='menu';const N=s.N,P=url(ART.slidepic),z=N*N-1;panel(`<h2>Put the door back</h2><p class="hint">Tap a piece next to the gap to slide it. The numbers go in order, with the gap at the bottom right.</p><div class="sld" style="grid-template-columns:repeat(${N},1fr)">${s.t.map((v,i)=>v===z?'<span></span>':`<button data-i="${i}" aria-label="Piece ${v+1}" style="background-image:url(${P});background-size:${N*100}% ${N*100}%;background-position:${v%N/(N-1)*100}% ${(v/N|0)/(N-1)*100}%"><b>${v+1}</b></button>`).join('')}</div><button id="close" class="go">Leave it</button>`);
  $('close').onclick=()=>{SFX.tap();closePanel()};$('pin').querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{if(s.dn)return;const i=+b.dataset.i,g=s.t.indexOf(z),dx=i%N-g%N,dy=(i/N|0)-(g/N|0);if(dx&&dy)return SFX.no();const st=dx?Math.sign(dx):Math.sign(dy)*N;for(let k=g;k!==i;k+=st){s.t[k]=s.t[k+st]}s.t[i]=z;SFX.smash();keepY(NEWPZ.slide,m,s);if(s.t.every((v,j)=>v===j)){s.dn=1;SFX.level();setTimeout(()=>{if(mode==='menu')closePanel();solved(m)},500)}})}),
 order:timed(function(m,s,msg=''){mode='menu';panel(`<h2>Sort the job sheet</h2><p class="hint">Everybody has one door, and every door has one thing wrong with it. Tap to fill in the sheet.</p><div class="paper ord job">${s.clue.map(c=>`<p>${c}</p>`).join('')}</div><div class="jobs">${s.who.map((w,i)=>{const d=s.ga[i],f=s.gb[i];return`<b>${w}</b><button data-d="${i}" aria-label="${w}, door colour"${d<0?'':` style="background:${JD[s.dr[d]][1]};color:#140d1c"`}>${d<0?'door?':JD[s.dr[d]][0]}</button><button data-f="${i}" aria-label="${w}, fault">${f<0?'fault?':JF[s.fl[f]]+'s'}</button>`}).join('')}</div><p class="hint" role="status">${msg}</p><button id="ogo" class="go" ${s.ga.includes(-1)||s.gb.includes(-1)?'disabled':''}>Hand it in</button><button id="close">Leave it</button>`);
  const nx=(L,i)=>{L[i]=L[i]+1>=s.N?-1:L[i]+1;SFX.tap();keepY(NEWPZ.order,m,s)};$('close').onclick=()=>{SFX.tap();closePanel()};$('pin').querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>nx(s.ga,+b.dataset.d));$('pin').querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>nx(s.gb,+b.dataset.f));
  $('ogo').onclick=()=>{if(s.ga.every((v,i)=>v===s.a[i])&&s.gb.every((v,i)=>v===s.b[i])){SFX.level();closePanel();solved(m)}else{ouch();G.time=Math.max(1,G.time-15);keepY(NEWPZ.order,m,s,pick(['REJECTED. Fifteen seconds for wasting paper.','Wrong. Two people have the same door, or worse. Fifteen seconds.','Stamped "NO". That cost you fifteen seconds.']))}}})};
const drawDoor0=drawDoor;drawDoor=function(q){drawDoor0(q);const s=PZS[q.room],m=rooms[q.room],x=q.x-22|0,y=q.y-22|0,b=(a,c,w,h,k)=>{X.fillStyle=k;X.fillRect(x+a|0,y+c|0,w,h)};if(!s||s.ok)return;
 if(s.k==='tumbler'){b(47,7,13,16,INK);b(48,8,11,14,'#8894a8');for(let i=0;i<4;i++){b(49+i%2*5,10+(i>>1)*6,4,4,'#1a2430');b(50+i%2*5+((tm*2+i|0)%2),11+(i>>1)*6,1,2,'#ffce3a')}}
 if(s.k==='order'){b(47,5,12,17,INK);b(48,6,10,15,'#c98a4a');b(49,8,8,12,'#fff');for(let i=0;i<4;i++)b(50,9+i*3,i%2?4:6,1,'#8a8298');b(54,13,3,4,'#c98a4a88');b(51,5,4,2,'#8894a8')}
 if(s.k==='slide')for(let i=0;i<6;i++)b(4+(i*7%36),9+i%3*7,8,6,['#c9304a','#4f86a8','#ffce3a'][i%3]);
 if(m.stages.length>1)for(let i=0;i<m.stages.length;i++){b(12+i*8,32,6,4,INK);b(13+i*8,33,4,2,i<m.stage?'#5cf2c2':'#ff3b4a')}};

/* ---- laying the rooms out ---- */
Object.assign(LAYOUT,{
 14(r,m,o){if(!o.fight&&m.type!=='start')return;for(const[x,y]of[[2,2],[RW-4,2],[2,RH-3],[RW-4,RH-3]])if(r()<.6)o.block(m,r()<.35?'fish':'dcab',x,y,2,1)},
 15(r,m,o){if(m.type==='start')o.prop(m,'checkin',CX-3,1.8,{solid:1,hw:15,talk:'Check in'});if(!o.fight)return;for(const[x,y]of[[2,2],[RW-5,2],[2,RH-4],[RW-5,RH-4]])if(r()<.55)o.block(m,'bed15',x,y,3,2);else if(r()<.4)o.block(m,'trolley',x,y,2,1)},
 16(r,m,o){if(!o.fight&&m.type!=='start')return;for(const[x,y]of[[2,2],[RW-5,2],[2,RH-3],[RW-5,RH-3]])if(!o.get(m,x,y)&&!o.get(m,x+1,y)&&!o.get(m,x+2,y)&&r()<.65)o.block(m,r()<.5?'flat16':'sofa16',x,y,3,1)},
 17(r,m,o){if(!o.fight&&m.type!=='start')return;for(const[x,y]of[[2,2],[RW-5,2],[2,RH-4],[RW-5,RH-4]]){let ok=1;for(let j=0;j<2;j++)for(let i=0;i<3;i++)if(o.get(m,x+i,y+j))ok=0;if(ok&&r()<.6)o.block(m,'mach',x,y,3,2)}}});
/* ---- old saves: floor 23 has moved down the list again ---- */
const five0=roomForFive;roomForFive=function(){five0();const s=store.get('run');if(!s||!s.G||s.G.n17)return;const g=s.G;if(g.floor===14){g.floor=18;if(g.met===14)g.met=18;if(g.job)g.job.f=0;g.n17=g.done?3:g.shift||g.n13===2?1:2}else g.n17=1;store.set('run',s)};
function startFourteen(){Object.assign(G,{done:0,n13:1,n17:1,lay:2,floor:14,seed:R()*1e9|0,rooms:{},broke:[],key:0,won:0,safe:0,toldKey:0,grave:null,curse:[],fd:0,met:13});G.time=TH().time;$('panel').hidden=true;$('title').hidden=true;begin();talk(TALK.floor14)}
function moreFloors(){$('title').hidden=true;mode='menu';SCENE={t:0,shake:0,draw:t=>titlePic(t)};panel(`<h2>Nine new floors</h2><p>Floors 14 to 22 have opened up since you last played. You're already on floor 23.</p><button id="nf1" class="go">Go back up to floor 14</button><button id="nf2">Stay on floor 23</button><p class="hint">You keep your level, gear and everything else either way.</p>`);$('nf1').onclick=()=>{SFX.tap();SCENE=null;startFourteen()};$('nf2').onclick=()=>{SFX.tap();SCENE=null;G.n17=1;$('panel').hidden=true;begin()}}
