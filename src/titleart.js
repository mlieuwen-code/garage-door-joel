/* ---------- the title screen: a wet street at night, and the doors don't stay shut ---------- */
const TT={o:0,l:0,v:24,ev:null,wait:2.2,fx:[],rain:Array.from({length:46},()=>[Math.random(),Math.random(),.7+Math.random()*.6]),star:Array.from({length:60},()=>[Math.random(),Math.random(),Math.random()*6]),n:0};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,tCol=[['#e6dcc6','#fff6e2','#b3a78e'],['#4f86a8','#7fb2d0','#335e7a'],['#c9583a','#ec8260','#8a3620'],['#7f9a4e','#a9c474','#586e30']];
/* who's behind the door: anyone he's already beaten, in full colour. otherwise only a shape and two eyes */
function ttWho(){const r=store.get('run'),L=Object.keys(r?.G?.kc||{}).filter(k=>KIND[k]?.boss&&ART[k+'0']),c=(store.get('crew3')||[]).filter(k=>ART[k+'0']);const A=[...L,...c];if(A.length){let k=A[Math.random()*A.length|0];if(k===TT.lastK&&A.length>1)k=A.find(q=>q!==k);return{k:TT.lastK=k,full:1}}return{k:['boiler','gking','valet','gerald'].filter(k=>ART[k+'0'])[TT.n++%4]||'boiler',full:0}}
const ttInk={};function inkOf(k,c){const id=k+c;if(ttInk[id])return ttInk[id];const a=ART[k],q=document.createElement('canvas');q.width=a.width;q.height=a.height;const x=q.getContext('2d');x.drawImage(a,0,0);x.globalCompositeOperation='source-in';x.fillStyle=c;x.fillRect(0,0,q.width,q.height);return ttInk[id]=q}
const ttGlow=(x,y,r,c,a=1,sy=1)=>{X.save();X.globalCompositeOperation='lighter';X.globalAlpha=a;X.translate(x,y);X.scale(1,sy);const g=X.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,c);g.addColorStop(1,'#0000');X.fillStyle=g;X.fillRect(-r,-r,r*2,r*2);X.restore()};
const ttFx=(k,x,y)=>TT.fx.push({k,x,y,t:0});
/* whatever he's got on in the saved game, finished or not. before there's a save, the orange cap and the winding bar */
titleJoel=function(n){const s=store.get('run');if(!s||!s.p)return['hs'+n,ART.h_bar];const p0=p,G0=G;try{p=s.p;G=s.G;return[dressed('s',n),heldOf(wpn())]}catch(e){return['hs'+n,ART.h_bar]}finally{p=p0;G=G0}};
titlePic=function(t){if(t>tjAt||tjAt>t+3){tjAt=t+1;const a=titleJoel(1),b=titleJoel(2);tjN=[a[0],b[0]];tjW=a[1]}
 const dt=clamp(t-TT.l,0,.05);TT.l=t;const fl=titleFloor(),W=112,H=78,cx=VW/2|0,S=3;X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;
 /* walk, stop, hit something, walk on */
 let e=TT.ev;const live=mode==='title'&&!calm;if(!e){TT.o+=TT.v*dt;if(live&&(TT.wait-=dt)<0){const i=Math.ceil((TT.o+cx-12-W/2)/W);if(i*W-TT.o+W/2-(cx-12)<3){TT.ev=e={i,t:0,...ttWho()}}}}
 else{const a=e.t;e.t+=dt;const at=s=>a<s&&e.t>=s,X0=e.i*W-TT.o+W/2;if(at(1.95)){ttFx('crit',X0+2,fl-22);e.hit=1;if(e.full)e.shk=1}if(at(2.12))ttFx('boom',X0,fl-6);if(at(2.5)){ttFx('thud',X0,fl+2);e.shut=1}if(e.t>3.5){TT.ev=null;TT.wait=3.2+Math.random()*2;e=null}}
 const o=TT.o;
 /* sky */
 ['#0d0a24','#151035','#211847','#33215a','#4a2b66','#67376c','#8a4668'].forEach((c,i)=>{X.fillStyle=c;X.fillRect(0,i?fl-250+i*26:0,VW,i?30:fl)});
 for(const s of TT.star){const y=s[1]*Math.max(40,fl-130)|0;X.globalAlpha=.35+.45*Math.sin(t*1.6+s[2]);X.fillStyle=s[2]>4?'#ffe6a0':'#fff';X.fillRect(s[0]*VW|0,y,1,1)}X.globalAlpha=1;
 const mx=VW*.93|0,my=Math.max(24,fl-215);ttGlow(mx,my,70,'#8a6a9a',.5);X.fillStyle='#ffeec0';X.beginPath();X.arc(mx,my,19,0,7);X.fill();X.fillStyle='#e8cf98';for(const[a,b,r]of[[-6,-5,4],[6,3,5],[-3,9,3],[9,-8,2]]){X.beginPath();X.arc(mx+a,my+b,r,0,7);X.fill()}
 /* the town, further off */
 for(const[sp,c,h0,w,win]of[[.18,'#1c1438',118,34,'#57406a'],[.42,'#150f2c',92,46,'#ffce6a']]){const q=o*sp;for(let i=Math.floor(q/w)-1;i<=(q+VW)/w+1;i++){const z=Math.abs(Math.sin(i*12.9898)*43758.5)%1,x=Math.round(i*w-q),h=h0+z*46|0;X.fillStyle=c;X.fillRect(x,fl-h,w-3,h);if(z>.6)X.fillRect(x+w/2|0,fl-h-9,2,9);X.fillStyle=win;for(let a=0;a<4;a++)for(let b=0;b<3;b++)if(Math.abs(Math.sin(i*7+a*3.1+b*5.7)*999)%1>.58)X.fillRect(x+5+b*(w/3.6)|0,fl-h+6+a*8,2,3);if(z>.6&&t%1.6<.8){X.fillStyle='#ff5470';X.fillRect(x+w/2|0,fl-h-10,2,2)}}}
 /* she's always watching */
 {const bx=Math.round(VW+60-((t*7+40)%(VW+190))),by=Math.max(22,fl-172)+Math.round(Math.sin(t*.7)*3);X.fillStyle=INK;X.beginPath();X.ellipse(bx,by,25,10,0,0,7);X.fill();X.fillStyle='#5a4a78';X.beginPath();X.ellipse(bx,by,24,9,0,0,7);X.fill();X.fillStyle='#8a78ac';X.beginPath();X.ellipse(bx-2,by-3,18,4,0,0,7);X.fill();X.fillStyle=INK;X.fillRect(bx+19,by-10,8,20);X.fillStyle='#c9304a';X.fillRect(bx+20,by-9,6,6);X.fillRect(bx+20,by+3,6,6);X.fillStyle=INK;X.fillRect(bx-7,by+8,14,6);X.fillStyle='#ffce6a';for(let i=0;i<3;i++)X.fillRect(bx-5+i*4,by+10,2,2);X.fillStyle=INK;X.fillRect(bx-15,by-5,28,10);X.fillStyle=t%1<.65?'#ff3a58':'#7a1f33';X.fillRect(bx-13,by-2,4,4);X.font='8px Silk,monospace';X.textAlign='left';X.fillStyle='#fff';X.fillText('LIVE',bx-7,by+3)}
 /* the houses */
 for(let i=Math.floor(o/W)-1;i<=Math.floor((o+VW)/W)+1;i++){const x=Math.round(i*W-o),k=((i%4)+4)%4,c=tCol[k],me=e&&e.i===i;X.fillStyle='#1b1430';X.beginPath();X.moveTo(x-8,fl-102);X.lineTo(x+W/2,fl-140);X.lineTo(x+W+8,fl-102);X.fill();X.fillStyle='#2c2148';for(let j=1;j<5;j++)X.fillRect(x+W/2-j*13|0,fl-140+j*8,j*26,1);
  X.fillStyle=['#5c4258','#4d4268','#444e66','#5e4a48'][k];X.fillRect(x+2,fl-102,W-4,102);X.fillStyle='#0003';for(let j=0;j<12;j++)X.fillRect(x+2,fl-98+j*8,W-4,1);X.fillRect(x+2,fl-102,W-4,5);X.fillStyle='#cfc6b6';X.fillRect(x+12,fl-H-5,W-24,H+5);X.fillStyle='#efe8da';X.fillRect(x+12,fl-H-5,W-24,1);
  let down=1,sh=0;const peek=!me&&k===2;if(peek)down=.84;if(me){const a=e.t;if(a<.45){sh=(a*40|0)%2?1:-1}else if(a<1)down=1-(a-.45)/.55;else if(a<2.4)down=0;else down=Math.min(1,(a-2.4)*10)}
  if(down<1){const red=me?'#7a1428':'#c93050';X.fillStyle='#14060f';X.fillRect(x+16,fl-H,W-32,H);const g=X.createLinearGradient(0,fl-H,0,fl);g.addColorStop(0,'#14060f');g.addColorStop(1,red);X.fillStyle=g;X.fillRect(x+16,fl-H,W-32,H);
   if(peek){X.fillStyle='#ffd23c';const b=(t*1.7+i)%5<.18?1:4;for(const q of[38,66]){X.fillRect(x+q-16+8,fl-9,7,b);X.fillStyle=INK;if(b>1)X.fillRect(x+q-16+10+Math.round(Math.sin(t*.8)*1.5),fl-8,3,3);X.fillStyle='#ffd23c'}}
   if(me&&!(e.t>2.2)){const n=e.k+((t*6|0)%2&&ART[e.k+'1']?'1':'0'),a=ART[n],z=Math.min((W-34)/a.width,(H-4)/a.height,2.1),up=Math.min(1,Math.max(0,(e.t-.5)*2)),wb=e.t>1&&e.t<1.9?Math.sin(t*30)*1.2:0,w=a.width*z,h=a.height*z,im=e.hit&&(e.t*24|0)%2?inkOf(n,'#ffffff'):e.full?a:inkOf(n,'#0b0711');X.save();X.beginPath();X.rect(x+16,fl-H,W-32,H);X.clip();X.drawImage(im,x+W/2-w/2+wb|0,fl-h*(.35+.65*up)|0,w,h);if(!e.full&&!e.hit){X.fillStyle=(t%1.3)<.1?'#7a1428':'#ffd23c';const y=fl-h*(.35+.65*up)+h*.3|0;X.fillRect(x+W/2-10|0,y,6,5);X.fillRect(x+W/2+5|0,y,6,5);X.fillStyle=INK;X.fillRect(x+W/2-7|0,y+2,2,3);X.fillRect(x+W/2+6|0,y+2,2,3)}X.restore()}}
  doorPic(x+16+sh,fl-H,W-32,H,down,c,k%2?'#ffe08a':'#2a2040');if(me&&e.shut){X.fillStyle=c[2];for(const[a,b,w]of[[20,30,14],[34,42,18],[26,54,12]])X.fillRect(x+16+a,fl-H+b,w,2);X.fillStyle=c[1];X.fillRect(x+36,fl-H+32,10,1)}
  /* a lamp each side */for(const q of[x+5,x+W-9]){X.fillStyle=INK;X.fillRect(q-1,fl-66,6,11);X.fillStyle='#ffe6a0';X.fillRect(q,fl-63,4,7);const f=k===1&&q===x+5&&Math.sin(t*23)*Math.sin(t*7.3)>.55?.1:.34;ttGlow(q+2,fl-58,30,'#c98a3a',f);ttGlow(q+2,fl-26,24,'#7a5426',f*.7,1.6)}
  if(k%2)ttGlow(x+W/2,fl-H+24,38,'#8a6a2a',.28,.5);if(down<.5)ttGlow(x+W/2,fl-20,74,'#c9203a',.55*(1-down));else if(peek)ttGlow(x+W/2,fl-4,44,'#a01c38',.5,.4)}
 /* pavement and road, both wet */
 X.fillStyle='#4a4462';X.fillRect(0,fl,VW,34);X.fillStyle='#6d6688';X.fillRect(0,fl,VW,2);X.fillStyle='#393450';X.fillRect(0,fl+2,VW,2);for(let i=Math.floor(o/40)-1;i<(o+VW)/40+1;i++)X.fillRect(Math.round(i*40-o),fl+2,1,32);X.fillStyle='#241e36';X.fillRect(0,fl+34,VW,VH);X.fillStyle='#14101f';X.fillRect(0,fl+34,VW,3);X.fillStyle='#8a7434';for(let i=Math.floor(o/44)-1;i<(o+VW)/44+1;i++)X.fillRect(Math.round(i*44-o),fl+74,24,3);
 for(let y=0;y<96;y+=2){const a=(y<34?.34:.26)*(1-y/110);X.globalAlpha=a;X.drawImage(cv,0,fl-2-y,VW,2,Math.round(Math.sin(y*.5+t*2.4)*(y*.02+.4)),fl+3+y,VW,2)}X.globalAlpha=1;
 /* the two of them */
 const mv=!e||e.t<.1,f=mv?(t*7|0)%2:0,hop=e&&e.t>1.72&&e.t<2.1?Math.sin((e.t-1.72)/.38*3.14):0,bob=mv?0:Math.round(Math.sin(t*3)*.6);
 const big=(n,x,y,al)=>{const a=ART[n],w=a.width*S,h=a.height*S;if(al){X.save();X.globalAlpha=al;X.translate(0,y*2);X.scale(1,-1);X.drawImage(a,x-w/2|0,y-h,w,h);X.restore();return}X.drawImage(a,x-w/2|0,y-h,w,h)};
 const ap=e?Math.min(1,e.t*2.5)*Math.min(1,(3.5-e.t)*2.5):0,jx=cx+26+ap*13+hop*9,jy=fl+30,jn=ART[tjN[f]],jd=jn.height>30?3:0,gx=cx-42-ap*15+(e&&e.t>1.6&&e.t<2.5?-Math.abs(Math.sin((e.t-1.6)*9))*5:0);
 big('goat'+f,gx,fl+31,.2);big(tjN[f],jx,jy+jd*S,.2);X.fillStyle='#0b071188';for(const[x,w]of[[gx,58],[jx,48]])X.fillRect(x-w/2|0,fl+28,w,5);
 big('goat'+f,gx,fl+31-(e&&e.t>1.1&&e.t<1.5?3:0));big(tjN[f],jx,jy+jd*S-hop*12+(bob>0?1:0));
 if(tjW){X.save();X.translate(jx+7*S,jy-9*S-hop*12);X.scale(S,S);if(e&&e.t>1.3&&e.t<2.3)X.rotate(e.t<1.75?-.9*Math.min(1,(e.t-1.3)*3):e.t<1.92?-.9+(e.t-1.75)*13:1.3-(e.t-1.92)*3.4);gripped(tjW,1);X.restore()}
 /* bangs */
 for(const q of TT.fx){const d=PFX[q.k];q.t+=dt;const i=Math.floor(q.t/d.d*d.n);if(i>=d.n){q.done=1;continue}if(d.img.complete)X.drawImage(d.img,i*d.w,0,d.w,d.h,q.x-d.ox|0,q.y-d.oy|0,d.w,d.h)}TT.fx=TT.fx.filter(q=>!q.done);
 /* rain */
 if(!calm){X.fillStyle='#b8c4ff';for(const r of TT.rain){const y=((r[1]+t*r[2]*1.15)%1)*(fl+70),x=(((r[0]*VW-t*26-y*.14)%VW)+VW)%VW;X.globalAlpha=.3;X.fillRect(x|0,y|0,1,6);if(y>fl+4&&y>(fl+70)*(.9)){X.globalAlpha=.4;X.fillRect((x|0)-1,y+6|0,3,1)}}X.globalAlpha=1}
 const g=X.createLinearGradient(0,0,0,VH);g.addColorStop(0,'#0b0711cc');g.addColorStop(.26,'#0b071100');g.addColorStop(.7,'#0b071100');g.addColorStop(1,'#0b0711');X.fillStyle=g;X.fillRect(0,0,VW,VH)};
/* one big door rolls up the first time you see it */
setTimeout(()=>$('tdoor')?.remove(),1900);
