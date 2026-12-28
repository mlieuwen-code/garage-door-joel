/* ---------- the same puzzle is harder each time it comes back ----------
   level 0 the first floor you meet it, 1 the next, 2 the one after. on callbacks everything starts at the top */
const pzLv=(k,f=G.floor)=>f>13&&f<23?(pzMulti?1:2):G.shift?2:Math.min(2,PZBY.slice(1,f).filter(L=>L&&L.includes(k)).length);
const PCOL=['#ff5470','#4fa8ff','#ffce3a','#5cf2c2'],PZTAG=['','And it\'s harder this time.','And this is the hard one, kid.'];
const permsOf=L=>L.length<2?[L]:L.flatMap((x,i)=>permsOf(L.filter((_,j)=>j!==i)).map(q=>[x,...q]));
/* puzzles have their own dice, so changing one never moves the furniture in the rest of the floor */
dressPuz=function(r0,m,prop){const r=seeded(G.seed*3+m.c*977+11),lv=pzLv(m.pz),s=PZS[m.c]={k:m.pz,lv};
 prop(m,'pz',CX+3,1.6,{solid:1,talk:PZ[m.pz][0]});if(!G.rooms[m.c]?.ok)prop(m,'pzbox',CX-3,1.8,{solid:1,pzb:1});
 if(m.pz==='push'){const N=lv?4:3,used=new Set(),spot=(a,b,c,d)=>{for(;;){const x=a+(r()*(b-a+1)|0),y=c+(r()*(d-c+1)|0);if(!used.has(x+','+y)&&!(Math.abs(x-CX)<2&&Math.abs(y-CY)<1)){used.add(x+','+y);return[x,y]}}},I=[...Array(N).keys()];s.col=lv>1;s.b=I.map(()=>spot(4,RW-5,5,RH-5));s.t=I.map(()=>spot(3,RW-4,4,RH-4));s.b.forEach(([x,y],i)=>prop(m,'pb',x,y,{solid:1,n:i,tx:x,ty:y}))}
 if(m.pz==='code'){const L=[];for(let y=4;y<RH-1;y+=2)for(let x=2;x<RW-1;x+=2)if(!(Math.abs(x-CX)<1&&Math.abs(y-CY)<1))L.push([x,y]);s.n=DECO.map(()=>lv?4+(r()*5|0):2+(r()*4|0));s.n.forEach((n,i)=>{for(let j=0;j<n&&L.length;j++){const[x,y]=L.splice(r()*L.length|0,1)[0];prop(m,DECO[i],x,y,{deco:1})}});if(lv){s.off=2+(r()*2|0);s.n[2]-=s.off}s.v=[1,1,1]}
 if(m.pz==='breaker'){const z=s.z=lv?4:3;s.g=Array(z*z).fill(1);const S=new Set();while(S.size<[4,5,8][lv])S.add(r()*z*z|0);for(const k of S)flip(s.g,k,z);if(s.g.every(Boolean))flip(s.g,z+1,z);s.s=[...s.g]}
 if(m.pz==='simon'){s.b0=lv?4:3;s.pads=[[-3,-1],[3,-1],[-3,3],[3,3]].map(([x,y])=>[(m.x+CX+x)*T+8,(m.y+CY+y)*T+8]);s.r=0;s.q=Array.from({length:s.b0+2},()=>r()*4|0);s.st='wait'}
 if(m.pz==='panels')makePanels(r,s);if(m.pz==='balance')makeBalance(r,s);if(m.pz==='sensor')makeSensor(r,m,s,prop);
 if(m.pz==='dip'){const Z=lv?8:6;do s.a=Array.from({length:Z},()=>r()<.5?1:0);while(s.a.filter(Boolean).length<2||s.a.every(Boolean));s.g=Array(Z).fill(0);s.log=[]}
 if(m.pz==='chain')makeChain(r,s,lv?5:4);
 if(G.rooms[m.c]?.ok)s.ok=1};
flip=(g,i,z=3)=>{const x=i%z,y=i/z|0;for(const[a,b]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]]){const c=x+a,d=y+b;if(c>=0&&d>=0&&c<z&&d<z)g[d*z+c]^=1}};
/* hang the door: one more section, then no easy clues */
makePanels=function(r,s){const lv=s.lv|0,K=['window','lock','dent','stick',...(lv?['vent']:[])],ALL=permsOf(K),T=ALL[r()*ALL.length|0],C=[],at=(P,k)=>P.indexOf(k),cap=t=>t[0].toUpperCase()+t.slice(1);
 for(const a of T)for(const b of T)if(a!==b){const d=at(T,b)-at(T,a);if(d===1&&lv<2)C.push([`${cap(SECT[a])} goes right above ${SECT[b]}.`,P=>at(P,b)-at(P,a)===1]);if(d>1||d===1&&lv>1)C.push([`${cap(SECT[a])} goes somewhere above ${SECT[b]}.`,P=>at(P,b)>at(P,a)]);if(d>1)C.push([`${cap(SECT[b])} doesn't touch ${SECT[a]}.`,P=>Math.abs(at(P,b)-at(P,a))>1])}
 if(lv<2)C.push([`${cap(SECT[T[0]])} goes at the very top.`,P=>P[0]===T[0]],[`${cap(SECT[T[K.length-1]])} sits right on top of the seal.`,P=>P[K.length-1]===T[K.length-1]]);
 let left=ALL,use=[];while(left.length>1){const i=r()*C.length|0,c=C.splice(i,1)[0],n=left.filter(c[1]);if(n.length<left.length){use.push(c);left=n}}
 for(const c of[...use]){const w=use.filter(q=>q!==c);if(w.length&&ALL.filter(P=>w.every(q=>q[1](P))).length===1)use=w}
 s.a=[...T,'seal'];s.clue=['The rubber seal goes at the bottom. It ALWAYS goes at the bottom.',...use.map(c=>c[0])];do{s.g=[...s.a].map(v=>[r(),v]).sort((x,y)=>x[0]-y[0]).map(v=>v[1])}while(s.g.every((v,i)=>v===s.a[i]))};
/* balance the door: more springs, then a broken gauge */
makeBalance=function(r,s){const lv=s.lv|0,N=lv?8:6,V=[];while(V.length<N){const v=18+(r()*58|0);if(!V.includes(v))V.push(v)}s.w=V;const I=V.map((_,i)=>[r(),i]).sort((a,b)=>a[0]-b[0]).slice(0,lv?4:3).map(q=>q[1]);s.lb=I.reduce((a,i)=>a+V[i],0);s.on=[]};
/* safety eyes: six mirrors, then two more that do nothing at all */
const makeSensor0=makeSensor;makeSensor=function(r,m,s,prop){const lv=s.lv|0;if(!lv)return makeSensor0(r,m,s,prop);
 const Y=(...no)=>{let y;do y=4+(r()*(RH-6)|0);while(no.some(n=>Math.abs(n-y)<2));return y},X3=[3+(r()*3|0),7+(r()*2|0),CX+3+(r()*(RW-CX-6)|0)],a=Y(),b=Y(a),c=Y(b),d=Y(c),M=[[X3[0],a],[X3[0],b],[X3[1],b],[X3[1],c],[X3[2],c],[X3[2],d]],up=(p,q)=>q>p?1:0,good=[up(a,b),up(a,b),up(b,c),up(b,c),up(c,d),up(c,d)];s.from=[1,a];s.to=[RW-2,d];
 let o;do o=good.map(()=>r()<.5?1:0);while(o.filter((v,i)=>v!==good[i]).length<3||o[0]!==good[0]&&0);
 const on=new Set(),run=(p,q)=>{for(let x=Math.min(p[0],q[0]);x<=Math.max(p[0],q[0]);x++)for(let y=Math.min(p[1],q[1]);y<=Math.max(p[1],q[1]);y++)on.add(x+','+y)};[s.from,...M,s.to].reduce((p,q)=>(run(p,q),q));
 M.forEach(([x,y],i)=>prop(m,'mir',x,y,{solid:1,talk:'Turn it',o:G.rooms[m.c]?.ok?good[i]:o[i],mx:x,my:y}));
 for(let n=0,g=0;n<(lv>1?2:0)&&g<200;g++){const x=3+(r()*(RW-6)|0),y=4+(r()*(RH-6)|0);if(on.has(x+','+y)||Math.abs(x-CX)<2||Math.abs(y-CY)<2||M.some(q=>Math.abs(q[0]-x)<2&&Math.abs(q[1]-y)<2))continue;on.add(x+','+y);prop(m,'mir',x,y,{solid:1,talk:'Turn it',o:r()<.5?1:0,mx:x,my:y});n++}
 prop(m,'eye1',1,a,{});prop(m,'eye2',RW-2,d,{})};
/* the panels that had their sizes written in */
pzBreaker=function(m,s){mode='menu';const z=s.z||3;panel(`<h2>Breaker panel</h2><p class="hint">Get all ${z===3?'nine':'sixteen'} lit. Each switch also flips the ones beside it, above it and below it.</p><div class="brk" style="grid-template-columns:repeat(${z},1fr)">${s.g.map((v,i)=>`<button data-i="${i}" aria-pressed="${!!v}" aria-label="Switch ${i+1}, ${v?'on':'off'}"><i></i></button>`).join('')}</div><button id="brs">Start over</button><button id="close" class="go">Leave it</button>`);$('close').onclick=()=>{SFX.tap();closePanel()};$('brs').onclick=()=>{SFX.tap();s.g=[...s.s];pzBreaker(m,s)};
 $('pin').querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{SFX.spike();flip(s.g,+b.dataset.i,z);pzBreaker(m,s);if(s.g.every(Boolean)){SFX.level();setTimeout(()=>{if(mode==='menu'){closePanel();solved(m)}},450)}})};
pzCode=function(m,s,msg=''){mode='menu';panel(`<h2>Keypad</h2><div class="paper"><p>"Today's code is what's in the room: ${DNAME.join(', then ')}.${s.off?` But ${s.off} of the plants are plastic, so take ${s.off} off.`:''} Do NOT write the code down. Signed, Security."</p></div><div class="kpd">${DECO.map((d,i)=>`<div>${img(d,34)}<button data-u="${i}" aria-label="More ${DNAME[i]}">+</button><b>${s.v[i]}</b><button data-d="${i}" aria-label="Fewer ${DNAME[i]}">-</button></div>`).join('')}</div><p class="hint" role="status">${msg}</p><button id="kgo" class="go">Try it</button><button id="close">Go and count again</button>`);$('close').onclick=()=>{SFX.tap();closePanel()};
 const st=(i,d)=>{SFX.tap();s.v[i]=(s.v[i]+d+10)%10;pzCode(m,s)};$('pin').querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>st(+b.dataset.u,1));$('pin').querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>st(+b.dataset.d,-1));
 $('kgo').onclick=()=>{if(s.v.every((v,i)=>v===s.n[i])){closePanel();solved(m)}else{ouch();pzCode(m,s,pick(['Bzzt. That is not it, and it bit you.','No. The keypad is disappointed.','Wrong. Did you count the one behind the other one?']))}}};
pzWind=function(m,s){mode='menu';s.w??=0;const lv=s.lv|0,Ws=[[30,23,17],[21,17,14,11],[17,14,11,9]][lv],n=Ws.length,W=Ws[s.w]||Ws[n-1],pos=8+Math.random()*(84-W);panel(`<h2>Wind the spring</h2><p class="hint">Stop the marker in the green. ${n===3?'Three':'Four'} good turns and it's done. Miss and it lets go.</p><div class="wnd"><i style="left:${pos}%;width:${W}%"></i><b id="wm"></b></div><p class="gold" role="status">${s.w} of ${n} turns</p><button id="wgo" class="go">Turn!</button><button id="close">Leave it</button>`);
 let live=true,x=0,t0=performance.now();const sp=(.85+s.w*.2)*(lv?1.12:1),run=()=>{if(!live||!$('wm')||mode!=='menu')return;const t=(performance.now()-t0)/1000*sp%2;x=(t<1?t:2-t)*100;$('wm').style.left=x+'%';requestAnimationFrame(run)};run();s.peek=()=>[x,pos,W];
 $('close').onclick=()=>{live=false;s.w=0;SFX.tap();closePanel()};$('wgo').onclick=()=>{if(!live)return;live=false;if(x>=pos-1&&x<=pos+W+1){SFX.spike();SFX.crit();buzz('hit');if(++s.w>=n){closePanel();solved(m)}else pzWind(m,s)}else{s.w=0;ouch();word(p.x,p.y-24,'SPROING','#ff9aac');const h=$('pin').querySelector('.gold');h.textContent='SPROING. That\'s why we wear gloves.';$('wgo').textContent='Go again';$('wgo').onclick=()=>pzWind(m,s)}}};
{const i=MOVES.findIndex(m=>m[1]==='Puzzle rooms');MOVES[i][2]+=' The same puzzle is harder each time you meet it, and pays more scrap.'}
