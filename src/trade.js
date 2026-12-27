/* ---------- garage door puzzles: hang the sections, balance the door, line up the safety eyes ---------- */
/* 1. five sections and a work order. the clues always leave exactly one way to hang it */
const SECT={window:'the one with windows',lock:'the one with the lock',dent:'the dented one',stick:'the one with the sticker',seal:'the one with the rubber seal'};
const PERM4=(()=>{const out=[],go=(a,b)=>{if(!b.length)out.push(a);b.forEach((x,i)=>go([...a,x],b.filter((_,j)=>j!==i)))};go([],['window','lock','dent','stick']);return out})();
function makePanels(r,s){const T=PERM4[r()*24|0],C=[],at=(P,k)=>P.indexOf(k),cap=t=>t[0].toUpperCase()+t.slice(1);
 for(const a of T)for(const b of T)if(a!==b){const d=at(T,b)-at(T,a);if(d===1)C.push([`${cap(SECT[a])} goes right above ${SECT[b]}.`,P=>at(P,b)-at(P,a)===1]);if(d>1)C.push([`${cap(SECT[a])} goes somewhere above ${SECT[b]}.`,P=>at(P,b)>at(P,a)],[`${cap(SECT[b])} doesn't touch ${SECT[a]}.`,P=>Math.abs(at(P,b)-at(P,a))>1])}
 C.push([`${cap(SECT[T[0]])} goes at the very top.`,P=>P[0]===T[0]],[`${cap(SECT[T[3]])} sits right on top of the seal.`,P=>P[3]===T[3]]);
 let left=PERM4,use=[];while(left.length>1){const i=r()*C.length|0,c=C.splice(i,1)[0],n=left.filter(c[1]);if(n.length<left.length){use.push(c);left=n}}
 /* drop any clue that turned out not to be needed */
 for(const c of[...use]){const w=use.filter(q=>q!==c);if(w.length&&PERM4.filter(P=>w.every(q=>q[1](P))).length===1)use=w}
 s.a=[...T,'seal'];s.clue=['The rubber seal goes at the bottom. It ALWAYS goes at the bottom.',...use.map(c=>c[0])];do{s.g=[...s.a].map(v=>[r(),v]).sort((x,y)=>x[0]-y[0]).map(v=>v[1])}while(s.g.every((v,i)=>v===s.a[i]))}
for(const k in SECT)ART['sec_'+k]=pic(96,18,(r,e)=>{r(0,0,96,18,'#e9e2d0');r(0,0,96,2,'#fff');r(0,16,96,2,'#a89c80');for(let i=0;i<4;i++){r(5+i*23,4,18,10,'#cfc6b0');r(5+i*23,4,18,1,'#a89c80')}
 if(k==='window')for(let i=0;i<4;i++){r(5+i*23,4,18,10,INK);r(6+i*23,5,16,8,'#8fd0ff');r(7+i*23,6,5,2,'#fff')}
 if(k==='lock'){r(42,3,12,12,'#5d6678');r(43,4,10,2,'#c5cbd8');e(48,9,2,2,INK);r(47,9,2,4,INK);r(30,8,36,2,'#8894a8')}
 if(k==='dent'){e(30,9,11,6,'#a89c80');e(32,10,8,4,'#7f745c');e(28,7,4,1.6,'#fff');r(60,6,14,1,'#7f745c')}
 if(k==='stick'){r(60,3,22,12,'#ffce3a');r(60,3,22,3,'#e0562c');r(63,8,16,1,INK);r(63,11,11,1,INK)}
 if(k==='seal'){r(0,12,96,6,'#2a2630');r(0,12,96,1,'#5d5468');for(let i=0;i<16;i++)r(i*6+1,16,3,2,'#14101a')}});
function pzPanels(m,s,msg=''){mode='menu';panel(`<h2>Hang the door</h2><div class="paper ord">${s.clue.map(c=>`<p>${c}</p>`).join('')}</div><p class="hint" role="status">${msg||(s.pick===undefined?'Tap two sections to swap them.':'Now tap the other one.')}</p><div class="secs">${s.g.map((k,i)=>`<button data-i="${i}" aria-pressed="${s.pick===i}" aria-label="${i+1} from the top: ${SECT[k]}">${img('sec_'+k,280)}</button>`).join('')}</div><button id="hgo" class="go">Run it up</button><button id="close">Leave it</button>`);
 $('close').onclick=()=>{SFX.tap();s.pick=undefined;closePanel()};$('pin').querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(s.pick===undefined||s.pick===i){SFX.tap();s.pick=s.pick===i?undefined:i}else{[s.g[i],s.g[s.pick]]=[s.g[s.pick],s.g[i]];s.pick=undefined;SFX.spike()}pzPanels(m,s)});
 $('hgo').onclick=()=>{s.pick=undefined;if(s.g.every((v,i)=>v===s.a[i])){SFX.gate();closePanel();solved(m)}else{ouch();pzPanels(m,s,s.g[4]!=='seal'?'CRUNCH. Joel, the SEAL. At the BOTTOM.':pick(['CRUNCH. It jams halfway. Read the work order.','SCREEEECH. That is not the sound of a job done right.']))}}}
/* 2. a door has to weigh nothing. pick springs that lift exactly what it weighs */
function makeBalance(r,s){const V=[];while(V.length<6){const v=18+(r()*58|0);if(!V.includes(v))V.push(v)}s.w=V;const I=[0,1,2,3,4,5].map(i=>[r(),i]).sort((a,b)=>a[0]-b[0]).slice(0,3).map(q=>q[1]);s.lb=I.reduce((a,i)=>a+V[i],0);s.on=[]}
function pzBalance(m,s,msg=''){mode='menu';const t=s.on.reduce((a,i)=>a+s.w[i],0),d=t-s.lb,y=clamp(50-d*.55,4,92);panel(`<h2>Balance the door</h2><p class="hint">A good door stays wherever you leave it. Pick springs that lift exactly what the door weighs.</p><div class="bal"><div class="balt"><i style="top:${y}%"></i><u></u></div><div><p>Door weighs</p><b>${s.lb} lb</b><p>Springs lift</p><b class="${d?'':'ok'}">${t} lb</b><p>${d===0?'Dead level.':d<0?`${-d} short`:`${d} too strong`}</p></div></div><div class="sprs">${s.w.map((v,i)=>`<button data-i="${i}" aria-pressed="${s.on.includes(i)}">${img('b_spring',34)}<b>${v}</b></button>`).join('')}</div><p class="hint" role="status">${msg}</p><button id="bgo" class="go">Let go of it</button><button id="close">Leave it</button>`);
 $('close').onclick=()=>{SFX.tap();closePanel()};$('pin').querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;SFX.spike();s.on=s.on.includes(i)?s.on.filter(q=>q!==i):[...s.on,i];pzBalance(m,s)});
 $('bgo').onclick=()=>{if(!d){SFX.gate();closePanel();solved(m)}else{ouch();pzBalance(m,s,d<0?'WHAM. It came down like a guillotine. Needs more spring.':'It shot up and is now part of the ceiling. Too much spring.')}}}
/* 3. a red beam, some mirrors and the eye it has to reach */
ART.eye1=pic(12,16,(r,e)=>{r(1,1,10,10,'#2a2630');r(1,1,10,2,'#5d5468');e(7,7,3,3,'#ff3b4a');e(7,6.4,1.2,1.2,'#ffd0d4');r(4,11,4,5,'#8894a8')});
ART.eye2=pic(12,16,(r,e)=>{r(1,1,10,10,'#2a2630');r(1,1,10,2,'#5d5468');e(5,7,3,3,'#5cf2c2');e(5,6.4,1.2,1.2,'#e0fff4');r(4,11,4,5,'#8894a8')});
for(const o of[0,1])ART['mir'+o]=pic(16,18,(r,e)=>{e(8,14.6,6,2.8,'#5d6678');r(7,10,2,4,'#8894a8');for(let i=0;i<11;i++){const x=2+i,y=o?1+i:11-i;r(x,y,3,2,'#cfeeff');r(x,y+2,3,1,'#4f86a8')}});
function makeSensor(r,m,s,prop){const pickY=(...no)=>{let y;do y=4+(r()*(RH-6)|0);while(no.some(n=>Math.abs(n-y)<2));return y},x1=3+(r()*(CX-4)|0),x2=CX+2+(r()*(RW-CX-5)|0),a=pickY(),b=pickY(a),c=pickY(b);s.from=[1,a];s.to=[RW-2,c];
 const M=[[x1,a],[x1,b],[x2,b],[x2,c]],good=[b>a?1:0,b>a?1:0,c>b?1:0,c>b?1:0];let o;do o=good.map(()=>r()<.5?1:0);while(o.filter((v,i)=>v!==good[i]).length<2);
 M.forEach(([x,y],i)=>prop(m,'mir',x,y,{solid:1,talk:'Turn it',o:G.rooms[m.c]?.ok?good[i]:o[i],mx:x,my:y}));prop(m,'eye1',1,a,{});prop(m,'eye2',RW-2,c,{})}
/* follow the beam round the room */
function beamPath(m,s){const M=props.filter(q=>q.k==='mir'&&q.room===m.c);let[x,y]=s.from,dx=1,dy=0;const P=[[x,y]];for(let n=0;n<120;n++){x+=dx;y+=dy;if(x===s.to[0]&&y===s.to[1]&&dx===1){P.push([x,y]);return{P,hit:true}}if(x<1||y<1||x>RW-2||y>RH-2){P.push([x-dx*.5,y-dy*.5]);return{P}}const q=M.find(q=>q.mx===x&&q.my===y);if(q){P.push([x,y]);[dx,dy]=q.o?[dy,dx]:[-dy,-dx]}}return{P}}
function drawBeam(m,s){const{P,hit}=beamPath(m,s);for(const[w,c,a]of[[5,hit?'#5cf2c2':'#ff3b4a',.25],[2,hit?'#a0ffe0':'#ff8a94',.95]]){X.strokeStyle=c;X.lineWidth=w;X.globalAlpha=a;X.beginPath();P.forEach(([x,y],i)=>{const a=(m.x+x)*T+8,b=(m.y+y)*T+5;i?X.lineTo(a,b):X.moveTo(a,b)});X.stroke()}X.globalAlpha=1;const[ex,ey]=P[P.length-1];if(!hit&&(tm*12|0)%2){X.fillStyle='#ffd0d4';X.fillRect((m.x+ex)*T+6|0,(m.y+ey)*T+3|0,4,4)}}
function turnMirror(q){const m=rooms[q.room],s=PZS[m.c];if(!s||s.ok)return;q.o=q.o?0:1;SFX.spike();buzz('hit');if(beamPath(m,s).hit)solved(m)}
