/* ---------- the game ---------- */
const $=i=>document.getElementById(i),T=16;let GW=4,GH=4;
let RW=15,RH=13,CX=7,CY=6,MW=GW*RW,MH=GH*RH,blocks=[],lights=[],belts={};const FL=()=>Math.min(G.floor,THEMES.length);
/* a room is 15 by 13 tiles, and bigger once the dungeon opens up */
/* floors made before this version stay as they were until you leave them */
const roomy=()=>G.lay===2&&G.floor!==LAST;
function sizeFloor(){GW=GH=roomy()?5:4;const b=TH().big;RW=b?21:15;RH=b?17:13;CX=RW>>1;CY=RH>>1;MW=GW*RW;MH=GH*RH}
const wallish=v=>v===1||v===3||v===6;
const cv=$('cv'),X=cv.getContext('2d'),DK=document.createElement('canvas'),D=DK.getContext('2d');
let VW=200,VH=390,Z=2,G=null,p=null,rooms=[],grid=null,floorPic=null,ents=[],shots=[],bits=[],drops=[],texts=[],goat=null,cam={x:0,y:0},shake=0,frozen=0,mode='title',lock=-1,tm=0,cur=-1,kills=[],hitInRoom=false,still=0,lastBark=0,props=[],wave=0,lockT=-9;
const R=Math.random,pick=a=>a[Math.random()*a.length|0],clamp=(v,a,b)=>v<a?a:v>b?b:v,dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function seeded(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const store={get(k){try{return JSON.parse(localStorage.getItem('condemned-'+k))}catch(e){return null}},set(k,v){try{localStorage.setItem('condemned-'+k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem('condemned-'+k)}catch(e){}}};

/* ---- the stats Joel ends up with once gear and perks are added ---- */
const gear=s=>s==='hat'&&cursed('shame')?SHAME:p.gear[s]>=0?GE(p.gear[s]):null;
function stat(k){let v=p.k[k]||0;for(const s of['weapon','hat','boots','trinket']){const g=gear(s);if(g&&g[k]!==undefined&&!(s==='weapon'&&['dmg','rate','reach'].includes(k)))v+=g[k]}return v}
const maxHp=()=>Math.round((60+stat('hp')+(p.lv-1)*6+Math.max(0,p.lv-13)*8)*(cursed('weak')?.8:1)),wpn=()=>gear('weapon')||GEAR[0],/* bonuses count for more on slow weapons and less on quick ones, so neither runs away with it */heft=w=>clamp(w.rate/.36,.3,1.7),dmgOf=()=>(wpn().dmg*(1+Math.min(12,TF()-1)*.12)+(stat('dmg')+(p.lv-1)*1.2)*heft(wpn()))*(cursed('soft')?.8:1),rateOf=()=>wpn().rate/(1+stat('rate')),speed=()=>78+stat('sp')+(p.ride>0?62:0),need=()=>18+p.lv*14+Math.max(0,p.lv-5)**2*7;

/* ---- building a floor: twelve rooms in a tree, plus one shortcut ---- */
const EXIT=()=>({3:'Look at the door',8:'Take the lift',13:'Take the lift',14:'Pull the handle'})[G.floor]||'Take the stairs';
function buildFloor(){sizeFloor();blocks=[];lights=[];zones=[];belts={};const n4=FL();
  const N=!roomy()?12:G.floor===1?15:18;const r=seeded(G.seed);PZS={};let ok=false,cells,par,deg,dep,links;
  while(!ok){cells=[r()*GW*GH|0];par={};deg={[cells[0]]:0};dep={[cells[0]]:0};links=[];
    let guard=0;while(cells.length<N&&guard++<(N>12?1200:400)){const a=cells[r()*cells.length|0],d=[[1,0],[-1,0],[0,1],[0,-1]][r()*4|0],x=a%GW+d[0],y=(a/GW|0)+d[1],b=y*GW+x;if(x<0||y<0||x>=GW||y>=GH||deg[b]!==undefined||deg[a]>2)continue;cells.push(b);par[b]=a;deg[a]++;deg[b]=1;dep[b]=dep[a]+1;links.push([a,b])}
    const leaf=cells.filter(c=>deg[c]===1&&c!==cells[0]).sort((a,b)=>dep[b]-dep[a]);ok=cells.length===N&&leaf.length>=3&&dep[leaf[0]]>=4;
    if(ok){const type={};type[cells[0]]='start';type[leaf[0]]='boss';type[leaf[1]]='key';type[leaf[2]]='loot';
      const mid=cells.filter(c=>!type[c]);if(!mid.length){ok=false;continue}mid.sort((a,b)=>Math.abs(dep[a]-1.6)-Math.abs(dep[b]-1.6));type[mid[0]]='safe';
      let pzL=[];if(roomy()){const rest=cells.filter(c=>!type[c]).sort((a,b)=>deg[a]-deg[b]||dep[a]-dep[b]);pzL=PZBY[G.floor]||[];for(const k of pzL)type[rest.splice(rest.length>4?r()*3|0:0,1)[0]]='puz';type[rest.splice(r()*Math.min(4,rest.length)|0,1)[0]]='npc'}
      let cuts=0;const free=c=>!['boss','key'].includes(type[c]);outer:for(const a of cells)for(const d of[1,GW]){const b=a+d;if(deg[b]===undefined||(d===1&&b%GW===0)||!free(a)||!free(b)||links.some(l=>l.includes(a)&&l.includes(b)))continue;links.push([a,b]);if(!roomy()||++cuts>1)break outer}
      rooms=[];for(const c of cells)rooms[c]={c,type:type[c]||'fight',x:(c%GW)*RW,y:(c/GW|0)*RH,doors:[],pat:r()*7|0,tone:r()};let pi=0;for(const c of cells)if(rooms[c].type==='puz')rooms[c].pz=pzL[pi++]}}
  if(G.floor===LAST){/* the bottom is short: six rooms in a row */let c;do{c=[r()*16|0];while(c.length<6){const a=c[c.length-1],o=[[1,0],[-1,0],[0,1],[0,-1]].map(([x,y])=>[a%GW+x,(a/GW|0)+y]).filter(([x,y])=>x>=0&&y>=0&&x<GW&&y<GH&&!c.includes(y*GW+x));if(!o.length)break;const[x,y]=o[r()*o.length|0];c.push(y*GW+x)}}while(c.length<6);
    links=c.slice(1).map((b,i)=>[c[i],b]);rooms=[];c.forEach((q,i)=>rooms[q]={c:q,type:['start','fight','fight','safe','fight','boss'][i],x:(q%GW)*RW,y:(q/GW|0)*RH,doors:[],pat:0,tone:r()})}
  grid=new Uint8Array(MW*MH).fill(1);   /* 0 floor, 1 wall, 3 pillar, 4 spikes */
  for(const m of rooms)if(m)for(let y=1;y<RH-1;y++)for(let x=1;x<RW-1;x++)grid[(m.y+y)*MW+m.x+x]=0;
  for(const[a,b]of links){const A=rooms[Math.min(a,b)],B=rooms[Math.max(a,b)];
    if(B.c-A.c===1)for(let i=CY-1;i<CY+2;i++){for(const x of[A.x+RW-1,B.x]){grid[(A.y+i)*MW+x]=0}A.doors.push([A.x+RW-1,A.y+i]);B.doors.push([B.x,A.y+i])}
    else for(let i=CX-1;i<CX+2;i++){for(const y of[A.y+RH-1,B.y])grid[y*MW+A.x+i]=0;A.doors.push([A.x+i,A.y+RH-1]);B.doors.push([A.x+i,B.y])}}
  props=[];const put=(m,x,y,v)=>{grid[(m.y+y)*MW+m.x+x]=v},get=(m,x,y)=>grid[(m.y+y)*MW+m.x+x],prop=(m,k,x,y,o={})=>{const q={k,x:(m.x+x)*T+8,y:(m.y+y)*T+8,room:m.c,...o};props.push(q);return q},lane=(x,y)=>Math.abs(x-CX)<2||Math.abs(y-CY)<2,ix=()=>2+(r()*(RW-4)|0),iy=()=>2+(r()*(RH-4)|0);
  const P=[[[3,3],[11,3],[3,9],[11,9]],[[4,4],[4,8],[10,4],[10,8],[7,3],[7,9]],[[3,3],[4,3],[11,3],[10,3],[3,9],[4,9],[11,9],[10,9]],[[5,4],[9,4],[5,8],[9,8]],[[2,2],[12,2],[2,10],[12,10],[4,6],[10,6]],[[3,4],[3,8],[11,4],[11,8]],[[5,3],[9,3],[5,9],[9,9],[3,6],[11,6]]];
  const block=(m,k,x,y,w,h,o={})=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)put(m,x+i,y+j,6);blocks.push({k,x:m.x+x,y:m.y+y,w,h,c:r()*12|0,...o})};
  if(roomy()&&JOBS[G.floor]?.k==='find'){const F=rooms.filter(m=>m&&m.type==='fight');for(let i=0;i<3&&F.length;i++)F.splice(r()*F.length|0,1)[0].qi=1}
  let palN=0;if(G.floor===8){const F=rooms.filter(m=>m&&m.type==='fight');for(let i=0;i<3&&F.length;i++)F.splice(r()*F.length|0,1)[0].srv8=1}
  if(G.floor===6){const F=rooms.filter(m=>m&&m.type==='fight');for(let i=0;i<3&&F.length;i++)F.splice(r()*F.length|0,1)[0].srv=1}
  for(const m of rooms){if(!m)continue;m.rv=m.doors.some(([x,y])=>y===m.y||y===m.y+RH-1);m.rh=m.doors.some(([x,y])=>x===m.x||x===m.x+RW-1);const near=m.type==='fight'||m.type==='loot'||m.type==='start',fight=m.type==='fight';
    if(fight&&n4===1)for(const[x,y]of P[m.pat])put(m,x,y,3);
    if(fight&&(n4===2||n4===3)){/* parking bays down both sides, pillars between */
      for(const x of[2,11])for(const y of[3,8,9])if(r()<.55&&get(m,x,y)===0&&get(m,x,y-1)!==6){const f=x===2?0:1,lit=n4===3&&r()<.6;block(m,'car',x,y,2,1,{f,lit});if(lit)lights.push([(m.x+x+(f?-.6:2.6))*T,(m.y+y+.5)*T,54])}
      for(const[x,y]of[[5,3],[9,3],[5,9],[9,9]])if(r()<.7)put(m,x,y,3)}
    if(fight&&n4===4){for(const[x,y]of[[2,2],[RW-6,2],[2,RH-5],[RW-6,RH-5]])if(r()<.62)block(m,'house',x,y,4,3);else for(let i=0;i<2;i++){const a=x+(r()*4|0),b=y+(r()*3|0);if(!get(m,a,b))put(m,a,b,3)}}
    if(fight&&n4===5){for(const x of[2,RW-6])if(r()<.7)block(m,'shop',x,1,4,2);if(r()<.6)block(m,'shop',r()<.5?2:RW-6,RH-3,4,2);for(const[x,y]of[[CX-3,CY-2],[CX+3,CY-2],[CX-3,CY+2],[CX+3,CY+2]])if(r()<.6)put(m,x,y,3)}
    if(fight&&n4===6){for(const x of[2,RW-5])for(const y of[2,CY-3,CY+2,RH-4])if(r()<.55)block(m,'desk',x,y,3,1);for(const[x,y]of[[CX-4,3],[CX+4,3],[CX-4,RH-4],[CX+4,RH-4]])if(r()<.45)put(m,x,y,3)}
    if(fight&&n4===8)for(const x of[2,RW-6])for(const y of[3,CY-3,CY+2,RH-3])if(r()<.55)block(m,'shelf',x,y,4,1);
    if(fight&&n4===8&&palN<3&&m.srv8)palN++,prop(m,'pallet',CX+(r()<.5?-3:3),CY-2.2,{solid:1,talk:'Pull the cord',id:'pal'+m.c});
    if((fight||m.type==='start')&&n4===14)for(const x of[3,RW-6])for(const y of[2,RH-5])if(r()<.8)block(m,'gear',x,y,3,3);
    if(fight&&n4===7)dressSet(r,m,put,get,block);if(n4===7&&(m.type==='loot'||fight&&m.c%3===0))prop(m,'wheel',CX-3,1.7,{solid:1,talk:'Spin',id:'whl'+m.c});
    if(n4===5&&(fight||m.type==='key'||m.type==='boss')||(n4===8||n4===9)&&fight)layBelts(r,m,put,get);
    LAYOUT[n4]?.(r,m,{put,get,block,prop,fight,lane});
    if((fight||m.type==='key')&&n4===2)for(let i=0;i<3;i++){const cx=ix(),cy=iy(),a=2+r()*2.4,b=1.5+r()*1.6;for(let y=1;y<RH-1;y++)for(let x=1;x<RW-1;x++)if(((x-cx)/a)**2+((y-cy)/b)**2<1&&!get(m,x,y))put(m,x,y,5)}
    if(m.type==='boss'&&n4===2)for(let y=1;y<RH-1;y++)for(let x=1;x<RW-1;x++){const d=Math.hypot((x-CX)/1.15,y-CY+1);if(d<3.4||x<3||x>RW-4)put(m,x,y,5)}
    if(fight)for(let i=0;i<(n4===6||n4===7?3:n4>3?6:4);i++){const x=ix(),y=iy();if(!get(m,x,y)&&(n4>3?!lane(x,y):Math.abs(x-CX)>1&&Math.abs(y-CY)>1))put(m,x,y,4)}
    if(m.type==='boss'&&n4!==2)for(const[x,y]of n4===5?[[6,4],[RW-7,4],[6,RH-5],[RW-7,RH-5]]:[[3,3],[RW-4,3],[3,RH-4],[RW-4,RH-4]])put(m,x,y,3);
    if(m.type==='boss'&&n4===3)for(const[x,y]of[[1,1],[RW-2,1],[1,RH-2],[RW-2,RH-2]])lights.push([(m.x+x)*T+8,(m.y+y)*T+8,62]);
    if(near)for(let i=0;i<(m.type==='start'?3:n4>3?6:4);i++){const x=1+(r()*(RW-2)|0),y=1+(r()*(RH-2)|0);if(!get(m,x,y)&&!lane(x,y)&&!props.some(q=>q.room===m.c&&q.x===(m.x+x)*T+8&&q.y===(m.y+y)*T+8))prop(m,'crate',x,y,{solid:1,id:m.c+'-'+x+'-'+y})}
    if(m.type==='safe'){safeProps(m);lights.push([(m.x+CX)*T,(m.y+4)*T,150])}
    if(m.srv)prop(m,'server',CX-3,CY-2.4,{solid:1,id:'srv'+m.c});if(n4===6&&(m.type==='start'||m.type==='key'||fight&&m.c%2===0))prop(m,'cooler',CX+3,1.2,{solid:1,talk:'Drink',id:'cool'+m.c});
    if(m.type==='puz')dressPuz(r,m,prop);if(m.type==='npc')prop(m,'npc',CX,CY-1.5,{solid:1,talk:'Talk'});
    if(m.qi){let x,y,g=0;do{x=ix();y=iy()}while(g++<200&&(get(m,x,y)||props.some(q=>q.room===m.c&&Math.abs(q.x-(m.x+x)*T-8)<18&&Math.abs(q.y-(m.y+y)*T-8)<18)));if(get(m,x,y)){x=CX;y=CY+1}prop(m,'qi',x,y,{id:'qi'+m.c})}
    if(m.type==='loot')prop(m,'gift',CX,CY,{solid:1,mimic:r()<.6,id:'gift'+m.c});
    if(m.type==='boss'&&G.won)prop(m,'stairs',CX,3.5,{talk:EXIT()})}
  props=props.filter(q=>!G.broke.includes(q.id)||q.k==='cooler'&&(q.k='coolerE',q.talk='',true)||q.k==='pallet'&&(q.k='palletX',q.talk='',true));paintFloor()}
const DARK=()=>TH().dark*(G.lit===G.floor?.55:1);
const at=(x,y)=>grid[(y/T|0)*MW+(x/T|0)],roomAt=(x,y)=>rooms[(y/T/RH|0)*GW+(x/T/RW|0)];
const isDoor=(tx,ty)=>{const m=rooms[(ty/RH|0)*GW+(tx/RW|0)];return m&&(tx===m.x||tx===m.x+RW-1||ty===m.y||ty===m.y+RH-1)?m:null};
function solid(px,py,who){const tx=px/T|0,ty=py/T|0,v=grid[ty*MW+tx];if(wallish(v))return true;const m=v===0&&isDoor(tx,ty);if(m){if(lock===m.c)return true;if(who&&who!==p&&who!==goat)return true;if(m.type==='boss'&&shutBoss())return true}return false}
function blocked(e,x,y){const w=e.w||5,h=e.h||4;for(const[a,b]of[[-w,-h],[w,-h],[-w,h],[w,h],[0,-h],[0,h]])if(solid(x+a,y+b,e))return true;if(e!==goat&&!e.fly)for(const q of props)if(q.solid&&Math.abs(q.x-x)<w+(q.k==='couch'?17:q.k==='bench'?15:q.k==='vend'?12:q.k==='tv'?12:7)&&Math.abs(q.y-y)<h+(q.k==='couch'||q.k==='toad'?9:7))return true;return false}
function move(e,dx,dy){let hit=false;if(dx){if(!blocked(e,e.x+dx,e.y))e.x+=dx;else{hit=true;if(e===p&&!dy)for(const s of[1,-1])if(!blocked(e,e.x+dx,e.y+s*5)){e.y+=s*.8;break}}}if(dy){if(!blocked(e,e.x,e.y+dy))e.y+=dy;else{hit=true;if(e===p&&!dx)for(const s of[1,-1])if(!blocked(e,e.x+s*5,e.y+dy)){e.x+=s*.8;break}}}return hit}

/* ---- people who want to stop you ---- */
const KIND={dummy:{hp:999,sp:0,dmg:0,xp:0,c:0,w:6,h:5},mould:{hp:27,sp:29,dmg:11,xp:5,c:2,w:5,h:4},rat:{hp:20,sp:48,dmg:10,xp:5,c:2,w:6,h:4},permit:{hp:15,sp:42,dmg:8,xp:4,c:1,w:5,h:5,fly:1},handy:{hp:24,sp:32,dmg:10,xp:7,c:3,w:5,h:5},mimic:{hp:85,sp:54,dmg:17,xp:14,c:12,w:6,h:5},boiler:{hp:400,sp:23,dmg:16,xp:45,c:25,w:12,h:10,boss:1},lord:{hp:980,sp:30,dmg:20,xp:90,c:60,w:11,h:10,boss:1}};
/* how much harder each floor hits, and how much it takes to put things down */
/* and she goes a little easier on you each time you die on a floor */
const PITY=()=>Math.max(.5,1-Math.max(0,(G.fd|0)-1)*.1);
/* one number for each floor, tuned by measuring how much damage a run takes there. every floor has to be harder than the one before */
const HARD=[1,1.9,2.6,3.9,5.1,6.7,9.4,10.9,12.2,13.4,14.3,15.1,15.8,16.2],HURT=[1,1.4,1.45,2.2,2.55,3.05,3.7,4.2,4.4,5.2,5.25,5.4,5.5,5.3];
const TOUGH=()=>PITY()*(p.sub?1.4:p.cls?1.25:1)*(HARD[TF()-1]||16.2+(TF()-14)*.9),MEAN=()=>PITY()*(p.sub?1.45:p.cls?1.35:1)*(HURT[TF()-1]||6.1+(TF()-14)*.2);
function spawn(k,x,y,wait=.7){if(FOES[k]&&!G.met_.includes(k)){G.met_.push(k);radio(FOES[k][1])}const b=KIND[k],f=TOUGH(),e={k,...b,max:b.hp*f,hp:b.hp*f,dmg:Math.round(b.dmg*MEAN()),x,y,vx:0,vy:0,t:R()*2,wait,stun:0,flash:0,a:0,f:0,face:1,st:'',n:0};ents.push(e);poof(x,y,'#fff6dc',8);return e}
function poof(x,y,c,n=8,s=60){for(let i=0;i<n;i++){const a=R()*6.28,v=s*(.3+R());bits.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:.25+R()*.35,c,z:R()<.4?2:1})}}
const word=(x,y,t,c='#fff')=>texts.push({x,y,t:String(t),c,l:.8});
function drop(k,x,y,o={}){const a=R()*6.28;drops.push({k,x,y,vx:Math.cos(a)*50,vy:Math.sin(a)*50,l:0,...o})}
function horde(m){/* only use tiles that can be walked to from the middle of the room */
  const ok=new Set(),q0=[(m.y+CY)*MW+m.x+CX];ok.add(q0[0]);while(q0.length){const c=q0.pop();for(const d of[1,-1,MW,-MW]){const n=c+d;if(!ok.has(n)&&!wallish(grid[n])&&rooms[((n/MW|0)/RH|0)*GW+((n%MW)/RW|0)]===m){ok.add(n);q0.push(n)}}}
  const spots=[];for(let y=2;y<RH-2;y++)for(let x=2;x<RW-2;x++){const px=(m.x+x)*T+8,py=(m.y+y)*T+8;if(ok.has((m.y+y)*MW+m.x+x)&&[0,5,7].includes(grid[(m.y+y)*MW+m.x+x])&&Math.hypot(px-p.x,py-p.y)>62&&!props.some(q=>q.solid&&Math.abs(q.x-px)<14&&Math.abs(q.y-py)<14))spots.push([px,py])}
  const done=Object.values(G.rooms).filter(q=>q.clear).length,n=Math.min(TH().big?10:8,(G.floor===LAST?5:3)+(done*.6|0)+Math.min(2,G.floor-1)+(TH().big?1:0)),bag=[...TH().bag];if(m.set!==undefined)bag.push(...SETS[m.set].bag,...SETS[m.set].bag);if(done>1)bag.push(...TH().late);for(let i=0;i<n&&spots.length;i++){const s=spots.splice(R()*spots.length|0,1)[0];spawn(pick(bag),s[0],s[1],.6+R()*.5)}}
function enterRoom(m){if(range)stopRange(1);cur=m.c;hitInRoom=false;const st=G.rooms[m.c]??={};if(!st.seen){st.seen=1;if(rooms.every(q=>!q||G.rooms[q.c]?.seen))cite('all')}
  if(m.type==='safe'&&lockdown()){play(TH().tune);bark('This room is closed. Please continue being chased.')}
  else if(m.type==='safe'){play('safe');shots=[];p.hp=maxHp();SFX.heal();checkpoint();if((G.met|0)<FL()&&TALK['dennis'+G.floor]){G.met=G.floor;talk(TALK['dennis'+G.floor],dustinMeet)}else if(dustinMeet());else if(G.boxes.length)bark('You have '+G.boxes.length+' unopened box'+(G.boxes.length>1?'es':'')+'. Open them. I want to watch.');if(!G.benchMsg){G.benchMsg=1;radio('I put a workbench in the safe room, kid. And a practice range. Look for the bullseye.')}}
  else if(!st.clear&&['fight','key','boss'].includes(m.type)){lock=m.c;lockT=tm;SFX.gate();shake=3;
    if(m.type==='key'){const k=TH().key;spawn(k,(m.x+CX)*T+8,(m.y+CY)*T+8,1.2);play('boss');talk(TALK[k])}
    else if(m.type==='boss'){const k=TH().boss;spawn(k,(m.x+CX)*T+8,(m.y+CY-1)*T+8,1.2);play('boss');talk(TALK[k])}
    else{wave=Object.values(G.rooms).filter(q=>q.clear).length>1?1:0;if(R()<.25&&wave)wave=2;horde(m);play('fight');if(m.set!==undefined)bark(SETS[m.set].t);else if(R()<.6)bark(pick(BARK['enter'+FL()]||BARK.enter))}}
  else if(m.type==='puz'){play(TH().tune);if(!st.hello&&!st.ok){st.hello=1;radio(PZ[m.pz][1]+(pzLv(m.pz)?' '+PZTAG[pzLv(m.pz)]:''))}}else if(m.type==='npc'){play(TH().tune);if(!st.hello){st.hello=1;bark(`A real live person! ${FOLK[JOBS[G.floor].w].n}. Say hello. Be normal.`)}}
  else if(training())play(TH().tune);else{play(TH().tune);if(m.type==='loot'&&!st.hello){st.hello=1;bark('A present! Just sitting there! I am sure it is fine.')}else if(R()<.25)goatSay(pick(GOATSAY));else if(R()<.15)bark(pick(BARK.love))}}
function clearRoom(){const m=rooms[lock];lock=-1;G.rooms[m.c].clear=1;SFX.clear();SFX.gate();play(TH().tune);addView(400);if(!hitInRoom&&m.type==='fight')cite('clean');if(!hitInRoom&&m.type==='fight')jobTick('clean');if(p.hp<maxHp()*.2)cite('low');if(R()<.35)drop('heart',p.x,p.y-20);
  if(m.type==='key'){cite(TH().key==='boiler'?'karen':TH().key);const q={k:'key',x:(m.x+CX)*T+8,y:(m.y+CY)*T+8,vx:0,vy:0,l:0};drops.push(q)}
  if(m.type==='boss'){G.won=1;zones=[];cite(TH().boss);addBox(2);props.push({k:'stairs',x:(m.x+CX)*T+8,y:(m.y+3)*T+16,room:m.c,talk:EXIT()});G.shift&&FL()!==LAST||setTimeout(()=>mode==='play'&&talk(TALK['win'+FL()]),900)}
  else{if(m.type==='fight'&&G.floor===5&&(G.batt|0)+drops.filter(d=>d.k==='battery').length<3)drops.push({k:'battery',x:(m.x+CX)*T+8,y:(m.y+CY+2)*T+8,vx:0,vy:0,l:0});if(m.type==='fight'&&G.memos+drops.filter(d=>d.k==='memo').length<Math.min(MEMO.length,MEMOF[FL()-1])&&R()<.8)drops.push({k:'memo',x:(m.x+CX)*T+8,y:(m.y+CY)*T+8,vx:0,vy:0,l:0});if(R()<.5)bark(pick(BARK.clear))}checkpoint()}

/* ---- hitting and being hit ---- */
function hurt(e,d,ang,kb,by){if(e.dead||e.wait>0||e.gone)return;if(e.ai==='shell'&&e.shut&&by!=='goat'&&by!=='spell'){SFX.tap();blip(900,.05,700,'square',.1);word(e.x,e.y-16,'CLANG','#c5bacf');buzz('clang');e.vx+=Math.cos(ang)*kb*.8;e.vy+=Math.sin(ang)*kb*.8;return}const crit=by!=='goat'&&R()<.06+stat('crit');if(crit)d*=2;if(e.void>0)d*=e.boss?1.6:2;if(by==='me'&&p.cls){p.mp=Math.min(maxMp(),p.mp+wpn().rate*7);if(p.sub)subHit(e)}d=Math.max(1,Math.round(d*(.9+R()*.2)));e.hp-=d;e.flash=.12;if(range)rangeHit(d);if(cue&&by!=='goat')cue.n++;if(e.k==='dummy'){e.hp=e.max;p.bops=(p.bops||0)+1;if(by==='goat')p.rammed=1;kb=0}const k=e.boss?.08:1;e.vx+=Math.cos(ang)*kb*k;e.vy+=Math.sin(ang)*kb*k;word(e.x+(R()-.5)*22,e.y-12-R()*8-(e.boss?14:0),crit?d+'!':d,crit?'#ffd23c':'#fff');poof(e.x,e.y-4,e.k==='permit'?'#fbf6e6':'#ff5470',crit?8:4);crit?SFX.crit():SFX.hit();buzz(crit?'crit':'hit');if(crit){shake=Math.max(shake,2);frozen=.04}
  if(by!=='goat'&&wpn().leech&&R()<(wpn().shot?.12:.35))heal(2);if(e.hp<=0)kill(e,by);else if(by==='me')modHit(e,ang)}
function kill(e,by){if(range)return rangeKill(e,by);e.dead=true;const kk=e.quack?e.k0:e.k;(G.kc??={})[kk]=(G.kc[kk]|0)+1;jobTick('hunt',kk);if(p.sub)subKill(e,by);SFX.die();buzz(e.boss?'boss':'kill');poof(e.x,e.y,'#fff6dc',e.boss?50:12,e.boss?140:70);shake=Math.max(shake,e.boss?9:2);frozen=e.boss?.25:.05;G.kills++;kills=kills.filter(t=>tm-t<3);kills.push(tm);addView(180*kills.length*(e.boss?14:1));gainXp(e.xp);
  let c=Math.round(e.c*(.45+R()*.6)*(G.shift?RATE(TF())/RATE(G.floor):1));while(c>0){const v=c>=5?5:1;drop('coin',e.x,e.y,{v});c-=v}if(!e.boss&&R()<.11)drop('heart',e.x,e.y);if(e.boss)for(let i=0;i<3;i++){drop('heart',e.x,e.y);drop('scrap',e.x,e.y,{v:2+(G.floor>3)})}
  cite('first');if(by==='goat')cite('goat');if(e.k==='mimic'){cite('mimic');addBox(1);const m=roomAt(e.x,e.y);G.rooms[m.c].clear=1;if(lock===m.c)clearRoom()}
  if(e.k==='manni')spawn('mhead',e.x,e.y-4,.35);
  if(kills.length===3){cite('multi');bark(pick(BARK.multi))}else if(R()<.13)bark(pick(BARK.kill));
  if(e.boss)for(const o of ents)if(!o.dead&&o!==e){o.dead=true;poof(o.x,o.y,'#fff6dc',8)}}
function hitMe(d,ang){if(p.inv>0||mode!=='play')return false;if(range){rangeOuch(d,ang);return true}if(p.shield>0){if(--p.denials>0);else p.shield=0;subDeny();p.inv=.8;SFX.cite();word(p.x,p.y-22,'DENIED','#fbf6e6');poof(p.x,p.y-6,'#fbf6e6',14,90);buzz('clang');return false}d=subHurt(Math.max(1,d-stat('def')));p.hp-=d;p.inv=.8;p.flash=.15;hitInRoom=true;p.kx=Math.cos(ang)*170;p.ky=Math.sin(ang)*170;SFX.hurt();shake=5;frozen=.05;word(p.x,p.y-20,'-'+d,'#ff5470');poof(p.x,p.y-6,'#ff5470',7);cite('hurt');buzz(d>=maxHp()*.2?'big':'hurt');
  subHurtAfter();if(p.hp<=0)die('hp');else if(p.hp<maxHp()*.28&&tm-lastBark>6)bark(pick(BARK.low));return true}
function heal(n){const b=p.hp;p.hp=Math.min(maxHp(),p.hp+n);if(p.hp>b)word(p.x,p.y-20,'+'+Math.round(p.hp-b),'#7fe0a0')}
function gainXp(n){p.xp+=n;while(p.xp>=need()){p.xp-=need();p.lv++;p.hp=Math.min(maxHp(),p.hp+15);p.pick=(p.pick||0)+1;SFX.level();word(p.x,p.y-26,'LEVEL UP','#ffe66b');poof(p.x,p.y-8,'#ffe66b',20,90)}}
function addView(n){n=Math.round(n*(1+stat('view')));G.view+=n;const S=[9000,22000,45000,90000,150000];while(G.spons<S.length&&G.view>S[G.spons]){G.spons++;addBox(3);bark('A SPONSOR likes you! Box sent. They make drain cleaner. Do not read the label.')}}
function addBox(t){G.boxes.push(t);G.boxes.sort((a,b)=>b-a)}
function cite(k){if(G.cites.includes(k))return;if(lockdown()){G.held??=[];if(!G.held.includes(k))G.held.push(k);return}G.cites.push(k);const c=CITE[k];addBox(c[2]);SFX.cite();queue.push({cite:1,t:c[0],d:c[1],b:c[2]});addView(150)}

/* ---- saving: whenever a room is cleared or a safe room is entered ---- */
function checkpoint(){if(range)return;if(roomAt(p.x,p.y)?.type==='safe'&&!lockdown())G.safe=1;store.set('run',{G,p})}

/* ---- walking, rolling, swinging ---- */
const inp={x:0,y:0,atk:false,roll:false,goat:false,pot:false,mag:false,bk:false};
function near(x,y,r,f){let b=null,d=r;for(const e of ents)if(!e.dead&&e.wait<=0&&(!f||f(e))){const q=Math.hypot(e.x-x,e.y-y)-(e.w-5);if(q<d){d=q;b=e}}return b}
function doAttack(){const w0=wpn(),dry=w0.shot&&p.rl>0,w=dry?{...w0,shot:0,reach:16,kb:140}:w0;p.dry=dry;const reach=(w.reach||0)+stat('reach')*(w.shot?0:1);const t=near(p.x,p.y,w.shot?130:reach+30);if(t)p.dir=Math.atan2(t.y-4-p.y,t.x-p.x);p.cd=dry?.42:rateOf();p.sw=.16;p.swd=p.dir;
  const c=Math.cos(p.dir),s=Math.sin(p.dir);p.look=Math.abs(c)>Math.abs(s)?'s':s>0?'d':'u';if(Math.abs(c)>.1)p.flip=c<0;
  if(w.shot){spend(w);SFX.shot();buzz('shot');shots.push({x:p.x+c*9,y:p.y-4+s*9,vx:c*210,vy:s*210,l:.7,mine:1,d:dmgOf(),pierce:w.pierce,hit:[],k:w.sk||(w.pierce?'plasma':'nail')});p.kx-=c*25;p.ky-=s*25;return}
  SFX.swing();buzz('swing');for(const e of ents){if(e.dead)continue;const dx=e.x-p.x,dy=e.y-p.y,d=Math.hypot(dx,dy)-(e.w-4);let da=Math.atan2(dy,dx)-p.dir;da=Math.abs(Math.atan2(Math.sin(da),Math.cos(da)));if(d<reach+6&&(da<1.25||d<8)){hurt(e,dmgOf()*(dry?.6:1),Math.atan2(dy,dx),w.kb,'me');if(w.zap&&!p.zapped){p.zapped=1;const o=ents.filter(o=>o!==e&&!o.dead&&o.wait<=0&&dist(o,e)<75).slice(0,3);for(const t of o){hurt(t,dmgOf()*.3,Math.atan2(t.y-e.y,t.x-e.x),60,'me');for(let i=0;i<7;i++)bits.push({x:e.x+(t.x-e.x)*i/7+(R()-.5)*6,y:e.y-5+(t.y-e.y)*i/7+(R()-.5)*6,vx:0,vy:0,t:.2,c:'#9fe8ff',z:2})}}}}p.zapped=0;
  for(const q of[...props])if(q.k==='crate'||q.k==='gift'||q.k==='server'){const dx=q.x-p.x,dy=q.y-p.y;let da=Math.atan2(dy,dx)-p.dir;da=Math.abs(Math.atan2(Math.sin(da),Math.cos(da)));if(Math.hypot(dx,dy)<reach+9&&da<1.4)smash(q)}
  for(const b of shots)if(!b.mine&&Math.hypot(b.x-p.x,b.y-p.y)<reach+5){b.l=0;poof(b.x,b.y,'#fff',3)}}
function smash(q){if(!props.includes(q))return;if(q.k==='server'){hitServer(q);return}props.splice(props.indexOf(q),1);if(q.id)G.broke.push(q.id);SFX.smash();buzz('hit');poof(q.x,q.y,'#c0844a',14,80);
  if(q.k==='gift'){if(q.mimic){const e=spawn('mimic',q.x,q.y,.35);e.face=1;lock=q.room;lockT=tm;SFX.gate();play('fight');bark('It has TEETH! I did not know it had teeth! I did know.')}else{addBox(1);G.rooms[q.room].clear=1;word(q.x,q.y-10,'LOOT BOX','#c3cde0');SFX.box()}return}
  G.crates++;if(G.crates===10)cite('crate');const z=R();if(z<.45)for(let i=0;i<1+R()*3;i++)drop('coin',q.x,q.y,{v:1});else if(z<.53)drop('heart',q.x,q.y);else if(z<.73)drop('scrap',q.x,q.y,{v:1})}
function act(){let b=null,d=30;for(const q of props)if(q.talk){const v=Math.hypot(q.x-p.x,q.y-p.y)-(q.k==='toad'?6:4);if(v<d){d=v;b=q}}return lock<0?b:null}
function use(q){inp.atk=false;SFX.tap();if(q.k==='toad'){if(G.key&&!G.toldKey){G.toldKey=1;talk(TALK.key)}else askDennis()}else if(q.k==='vend')shop();else if(q.k==='boxes')openBoxes();else if(q.k==='ana')askAna();else if(q.k==='cooler')drink(q);else if(q.k==='wheel')wheel(q);else if(q.k==='sign')talk([say('kevin','This room has been closed for your safety. Please do not be safe.'),say('goat','I could eat the sign.'),say('hero','Three blue rooms on the map. Come on.')]);else if(q.k==='tv')talk([say('brenda',pick(BARK.love)),say('goat',pick(GOATSAY))]);else if(q.k==='bench')bench();else if(q.k==='pallet')pullCord(q);else if(q.k==='pz')usePz(q);else if(q.k==='npc')meetFolk();else if(q.k==='mir')turnMirror(q);else if(q.k==='dustin')talkDustin();else if(q.k==='target')rangeMenu(closePanel);else if(q.k==='post')stopRange();else if(q.k==='claim')claimDesk(q);else if(q.k==='u13')talk(TALK.door13b);else if(q.k==='stairs')descend()}

function update(dt){tm+=dt;const m=roomAt(p.x,p.y);
  if(training()){train(dt);if(mode!=='play')return}
  /* the collapse clock stops in safe rooms */
  else if((m?.type!=='safe'||lockdown())&&!G.won){const a=G.time;G.time-=dt;if(a>180&&G.time<=180)bark(BARK.t180[0]);if(a>60&&G.time<=60){bark(BARK.t60[0]);shake=6}if(G.time<20&&Math.ceil(a)!==Math.ceil(G.time)){SFX.tick();shake=2}rush=G.time<60?1.18:1;if(G.time<=0){G.time=0;die('time');return}}
  for(const k of['cd','inv','flash','sw','rcd','gcd'])p[k]=Math.max(0,(p[k]||0)-dt);
  ammoStep(dt);const mv=Math.hypot(inp.x,inp.y),sp=speed();let vx=0,vy=0;const wet=at(p.x,p.y+4)===5&&p.roll<=0;if(wet&&mv>.2&&R()<.25)bits.push({x:p.x+(R()-.5)*10,y:p.y+7,vx:(R()-.5)*30,vy:-26,t:.3,c:FL()===10?pick(BALLC):'#9fe0e0',z:2});
  if(p.roll>0){p.roll-=dt;vx=Math.cos(p.rd)*sp*2.5;vy=Math.sin(p.rd)*sp*2.5;if(R()<.5)bits.push({x:p.x,y:p.y+6,vx:0,vy:-8,t:.3,c:'#cbbfa2',z:2})}
  else{if(mv>.18){const q=Math.min(1,mv)*(wet&&!stat('dry')?.6:1);vx=inp.x/mv*sp*q;vy=inp.y/mv*sp*q;if(p.sw<=0){p.dir=Math.atan2(inp.y,inp.x);p.look=Math.abs(vx)>Math.abs(vy)*1.1?'s':vy>0?'d':'u';if(Math.abs(vx)>4)p.flip=vx<0}p.walk+=dt*q;still=0}else{still+=dt;p.walk=0}
    if(p.sw>0&&(!wpn().shot||p.dry)){vx*=.55;vy*=.55}
    if(inp.roll&&p.rcd<=0){inp.roll=false;p.roll=.26;p.rcd=.75/(1+stat('dash'));p.inv=Math.max(p.inv,.34);p.rd=mv>.18?Math.atan2(inp.y,inp.x):p.dir;SFX.roll();G.rolls++;if(G.rolls===30)cite('roll')}}
  if(p.roll<=0&&!stat('grip'))ride(p,dt);p.kx*=.86;p.ky*=.86;const o={x:p.x,y:p.y,w:5,h:4};walker=o;moveP((vx+p.kx)*dt,(vy+p.ky)*dt);
  if(still>20&&!training()&&!m?.type.startsWith('safe')&&lock<0){still=-60;bark(BARK.idle[R()*2|0]);cite('idle')}
  const q=act();if(inp.atk){if(q&&!p.held){use(q);p.held=true;return}p.held=true;if(p.cd<=0&&p.roll<=0&&!q)doAttack()}else p.held=false;
  magic(dt);if(mode!=='play')return;rangeStep(dt);roomStep(dt);
  if(inp.goat&&p.gcd<=0&&!(p.ride>0)){inp.goat=false;const e=near(p.x,p.y,150);goat.ch=.55;goat.hit=[];goat.d=e?Math.atan2(e.y-goat.y,e.x-goat.x):p.dir;p.gmax=p.gcd=7/(1+stat('goat'))*(cursed('strike')?2:1);SFX.goat()}inp.goat=false;
  if(inp.pot){inp.pot=false;if(p.pot>0&&p.hp<maxHp()){p.pot--;heal(POT());SFX.heal();poof(p.x,p.y-8,'#7fe0a0',12)}else SFX.no()}inp.roll=false;
  /* rebar */
  const spk=(tm%2.4)>1.3;if(spk&&!G.spk)G.spk=1;if(at(p.x,p.y+3)===4&&spk&&p.roll<=0&&hitMe(Math.round(TH().hazd*(1+(TF()-1)*.3)),p.dir+3.14)&&CITE[TH().haz])cite(TH().haz);p.lx=(p.x-(p.ox??p.x))/dt/20;p.ly=(p.y-(p.oy??p.y))/dt/20;p.ox=p.x;p.oy=p.y;if(!stopT){zoneStep(dt);beamStep(dt)}if(mode==='play'){cueStep(dt);gantryStep(dt);deepStep(dt)}if(mode!=='play')return;
  if(((tm-dt)%2.4)<=1.3&&spk&&grid.length&&m?.type==='fight')SFX.spike();
  if(m&&m.c!==cur){const ix=p.x/T-m.x,iy=p.y/T-m.y;if(ix>1.6&&iy>1.7&&ix<RW-1.6&&iy<RH-1.5)enterRoom(m)}
  if(mode!=='play')return;
  goatStep(dt);for(const e of ents)if(held3(e))e.flash=Math.max(0,e.flash-dt);else if(e.quack)quackStep(e,dt);else foe(e,dt);ents=ents.filter(e=>!e.dead);if(lock>=0&&!ents.length&&mode==='play'){if(rooms[lock].type==='fight'&&wave>0){wave--;horde(rooms[lock]);SFX.gate();bark(pick(BARK.wave))}else clearRoom()}
  for(const b of shots){if(stopT>0&&!b.mine)continue;b.l-=dt;b.x+=b.vx*dt;b.y+=b.vy*dt;if(b.curve){const a=Math.atan2(b.vy,b.vx)+b.curve*dt,v=Math.hypot(b.vx,b.vy);b.vx=Math.cos(a)*v;b.vy=Math.sin(a)*v}if(solid(b.x,b.y+(b.mine?4:2),b)){b.l=0;poof(b.x,b.y,'#fff6dc',3)}
    if(b.mine){for(const e of ents)if(!e.dead&&!b.hit.includes(e)&&Math.abs(e.x-b.x)<e.w+4&&Math.abs(e.y-4-b.y)<e.h+7){b.hit.push(e);hurt(e,b.d,Math.atan2(b.vy,b.vx),b.kb??wpn().kb,b.spell?'spell':'me');b.fn?.(e);if(!b.pierce)b.l=0}for(const c of[...props])if((c.k==='crate'||c.k==='gift'||c.k==='server')&&Math.abs(c.x-b.x)<9&&Math.abs(c.y-b.y)<9){smash(c);if(!b.pierce)b.l=0}}
    else if(b.foam&&Math.abs(b.x-p.x)<12&&Math.abs(b.y-(p.y-3))<13){if(p.roll>0&&!b.ok){b.ok=1;p.dodge++;word(p.x,p.y-22,'THROUGH!','#5cf2c2')}else if(!b.ok&&Math.abs(b.x-p.x)<6&&Math.abs(b.y-(p.y-3))<8){b.l=0;word(p.x,p.y-22,'BOP','#ffd23c');SFX.tap()}}
    else if(!b.foam&&Math.abs(b.x-p.x)<6&&Math.abs(b.y-(p.y-3))<8&&p.inv<=0){hitMe(b.d,Math.atan2(b.vy,b.vx)+(b.pull?Math.PI:0));if(b.pull&&mode==='play'){p.kx*=3;p.ky*=3}b.l=0}}
  shots=shots.filter(b=>b.l>0);
  for(const d of drops){d.l+=dt;if(d.l<14&&d.k!=='sack')ride(d,dt);d.vx*=.9;d.vy*=.9;if(!solid(d.x+d.vx*dt,d.y+d.vy*dt,d)){d.x+=d.vx*dt;d.y+=d.vy*dt}const v=Math.hypot(d.x-p.x,d.y-p.y);if(d.l>.35&&v<34&&d.k!=='key'){d.x+=(p.x-d.x)*dt*7;d.y+=(p.y-d.y)*dt*7}
    if(d.l>.3&&v<11){if(d.k==='heart'&&p.hp>=maxHp()&&d.l<8)continue;d.got=1;if(d.k==='coin'){p.coin+=d.v;SFX.coin();if(p.coin>=150)cite('rich')}else if(d.k==='sack'){p.coin+=d.v;G.grave=null;SFX.box();word(p.x,p.y-22,'+'+d.v+' COINS','#ffd23c');bark('You got your coins back! I had already spent them. This is awkward.')}else if(d.k==='scrap'){p.scrap=(p.scrap|0)+d.v;SFX.tap();word(p.x,p.y-22,`+${d.v} SCRAP`,'#ffd6a0')}else if(d.k==='heart'){heal(15);SFX.heal()}else if(d.k==='battery'){G.batt=(G.batt|0)+1;SFX.box();bark(G.batt<3?`A battery! That is ${G.batt} of 3 for Ana.`:'That is all three! Ana is in the green room.')}else if(d.k==='memo'){readMemo(G.memos++)}else if(d.k==='key'){G.key=1;SFX.box();bark(TH().keyT);checkpoint()}}}
  drops=drops.filter(d=>!d.got);
  if(p.pick>0&&lock<0&&mode==='play'&&!shots.length)levelUp()}
/* walking slides round corners so doorways are easy to hit */
let walker=null;function moveP(dx,dy){const o=walker;const n=Math.ceil(Math.max(Math.abs(dx),Math.abs(dy))/4)||1;for(let i=0;i<n;i++){const bx=o.x,by=o.y;moveAs(o,dx/n,dy/n);if(o.x===bx&&o.y===by)break}p.x=o.x;p.y=o.y}
function moveAs(o,dx,dy){const B=(x,y)=>{for(const[a,b]of[[-5,-4],[5,-4],[-5,4],[5,4]]){const v=solidP(x+a,y+b);if(v)return true}for(const q of props)if(q.solid&&Math.abs(q.x-x)<5+(q.k==='couch'?17:q.k==='bench'?15:q.k==='vend'||q.k==='tv'?12:7)&&Math.abs(q.y-y)<4+(q.k==='couch'||q.k==='toad'?9:7))return !(Math.abs(q.x-o.x)<5+6&&Math.abs(q.y-o.y)<4+5);return false};
  if(dx){if(!B(o.x+dx,o.y))o.x+=dx;else if(Math.abs(dy)<.3)for(const s of[1,-1])if(!B(o.x+dx,o.y+s*6)&&!B(o.x,o.y+s)){o.y+=s;break}}if(dy){if(!B(o.x,o.y+dy))o.y+=dy;else if(Math.abs(dx)<.3)for(const s of[1,-1])if(!B(o.x+s*6,o.y+dy)&&!B(o.x+s,o.y)){o.x+=s;break}}}
function solidP(px,py){const tx=px/T|0,ty=py/T|0,v=grid[ty*MW+tx];if(wallish(v))return true;const m=isDoor(tx,ty);if(m){if(lock===m.c)return true;const o=doorBoss(tx,ty,m);if(o&&shutBoss()){if(tm-(G.told||0)>4){G.told=tm;SFX.no();bark(lockdown()&&G.key?'My office is closed. It will be closed until the servers are safe.':TH().lockT)}return true}}return false}
const doorBoss=(tx,ty,m)=>m.type==='boss';

function goatStep(dt){const g=goat;g.t+=dt;if(g.ch>0){g.ch-=dt;const nx=g.x+Math.cos(g.d)*230*dt,ny=g.y+Math.sin(g.d)*230*dt;g.face=Math.cos(g.d)<0?-1:1;if(!solid(nx,ny,goat)){g.x=nx;g.y=ny}else g.ch=0;bits.push({x:g.x,y:g.y+4,vx:0,vy:-6,t:.3,c:'#fff',z:2});
    for(const e of ents)if(!e.dead&&!g.hit.includes(e)&&Math.hypot(e.x-g.x,e.y-g.y)<e.w+10){g.hit.push(e);e.stun=e.boss?1.1:1.8;hurt(e,(12+p.lv*3)*(p.cls==='goat'?1.5:1),g.d,220,'goat');SFX.boom();shake=4;if(e.boss)g.ch=0}for(const c of[...props])if(c.k==='crate'&&Math.hypot(c.x-g.x,c.y-g.y)<14)smash(c)}
  else{const d=Math.hypot(p.x-g.x,p.y-g.y);if(d>150){g.x=p.x;g.y=p.y}else if(d>20){const v=Math.min(110,d*2.6)*dt;const ax=(p.x-g.x)/d*v,ay=(p.y-g.y)/d*v;if(!solid(g.x+ax,g.y,goat))g.x+=ax;if(!solid(g.x,g.y+ay,goat))g.y+=ay;else if(solid(g.x+ax,g.y,goat)&&d>60){g.x=p.x;g.y=p.y}g.face=ax<0?-1:1;g.mv=1}else g.mv=0}}
function fire(e,a,v,d,o={}){shots.push({x:e.x+Math.cos(a)*(e.w),y:e.y-4+Math.sin(a)*(e.h),vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:4,d,k:'nail',...o})}
function foe(e,dt){if(e.dead)return;if(e.k==='dummy'){e.flash=Math.max(0,e.flash-dt);e.wait=0;e.stun=Math.max(0,e.stun-dt);e.f=0;return}e.flash=Math.max(0,e.flash-dt);if(e.wait>0){e.wait-=dt;return}e.t+=dt;e.f+=dt;const dx=p.x-e.x,dy=p.y-e.y,d=Math.hypot(dx,dy)||1,a=Math.atan2(dy,dx);
  e.vx*=.86;e.vy*=.86;let mx=0,my=0;if(e.stun>0){e.stun-=dt;move(e,e.vx*dt,e.vy*dt);return}
  if(!e.fly&&!e.boss)ride(e,dt);const c={dx,dy,d,a,mx:0,my:0};if(e.boss){bossStep(e,dt,c)}else AI[e.ai]?.(e,dt,c);if(e.dead||mode!=='play')return;mx=c.mx;my=c.my;if(e.void>0){mx*=.75;my*=.75}if(e.slip>0){e.slip-=dt;mx*=.3;my*=.3}
  if(Math.abs(dx)>2)e.face=dx<0?-1:1;e.mv=mx||my;
  if(!e.boss)for(const o of ents)if(o!==e&&!o.dead){const q=dist(e,o);if(q<11&&q>0){mx+=(e.x-o.x)/q*30;my+=(e.y-o.y)/q*30}}
  /* step round pillars instead of leaning on them */
  if(e.side>0){e.side-=dt;const q=Math.hypot(mx,my);mx+=Math.cos(a+1.57*e.sd)*q*1.4;my+=Math.sin(a+1.57*e.sd)*q*1.4}
  const hit=move(e,(mx+e.vx)*dt,(my+e.vy)*dt);if(hit&&!e.boss&&!c.free&&!(e.side>0)&&(mx||my)){e.side=.7;e.sd=R()<.5?1:-1}if(hit&&e.boss&&e.st==='rush'&&e.n<0){e.st='';e.t=-.9;shake=8;SFX.boom();e.stun=.9;word(e.x,e.y-30,'BONK','#ffd23c')}
  if(Math.abs(dx)<e.w+4&&Math.abs(dy)<e.h+5&&(e.hop||0)<9&&!e.gone)hitMe(e.dmg,a)}

/* ---- drawing ---- */
function size(){const s=$('stage'),w=s.clientWidth,h=s.clientHeight,d=Math.min(3,window.devicePixelRatio||1);Z=Math.max(1,Math.round(Math.min(w,h*.82)*d/212));VW=Math.ceil(w*d/Z);VH=Math.ceil(h*d/Z);cv.width=VW;cv.height=VH;cv.style.width=VW*Z/d+'px';cv.style.height=VH*Z/d+'px';DK.width=VW;DK.height=VH;X.imageSmoothingEnabled=false}
const white={};function flashOf(n){if(white[n])return white[n];const a=ART[n],c=document.createElement('canvas');c.width=a.width;c.height=a.height;const g=c.getContext('2d');g.drawImage(a,0,0);g.globalCompositeOperation='source-in';g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);return white[n]=c}
function put(n,x,y,flip,fl,g=X){const a=fl?flashOf(n):ART[n];x=Math.round(x);y=Math.round(y);if(flip){g.save();g.translate(x,0);g.scale(-1,1);g.drawImage(a,-(a.width>>1),y-a.height);g.restore()}else g.drawImage(a,x-(a.width>>1),y-a.height)}
const shade=(x,y,w)=>{X.fillStyle='#0b071166';X.fillRect(Math.round(x-w),Math.round(y-2),w*2,3);X.fillRect(Math.round(x-w+2),Math.round(y-3),w*2-4,5)};
function draw(dt){const m=roomAt(p.x,p.y)||rooms[cur],touch=document.body.classList.contains('touch');
  let tx=p.x-VW/2,ty=p.y-VH*(touch&&VH>VW?.44:.5);if(m){const l=m.x*T,w=RW*T,t=m.y*T,h=RH*T;if(VW>=w)tx=l+w/2-VW/2;else tx=clamp(tx,l-6,l+w-VW+6);if(VH*(touch&&VH>VW?.66:1)>=h)ty=t+h/2-VH*(touch&&VH>VW?.45:.52)}
  const k=1-Math.pow(.001,dt);cam.x+=(tx-cam.x)*k;cam.y+=(ty-cam.y)*k;shake=Math.max(0,shake-dt*22);const cx=Math.round(cam.x+(R()-.5)*shake),cy=Math.round(cam.y+(R()-.5)*shake);
  X.setTransform(1,0,0,1,0,0);X.fillStyle=TH().bg;X.fillRect(0,0,VW,VH);if(tiltA){X.translate(VW/2,VH/2);X.rotate(tiltA);X.scale(1.07,1.07);X.translate(-VW/2,-VH/2)}X.translate(-cx,-cy);X.drawImage(floorPic,0,0);const n4=FL();
  const vis=(x,y)=>x>cx-40&&y>cy-50&&x<cx+VW+40&&y<cy+VH+50,sp=(tm%2.4),up=sp>1.3;
  for(const q of rooms)if(q&&vis(q.x*T+RW*8,q.y*T+RH*8)||q&&q===m)for(let y=1;y<RH-1;y++)for(let x=1;x<RW-1;x++){const v=grid[(q.y+y)*MW+q.x+x],a=(q.x+x)*T,b=(q.y+y)*T;if(v===5&&n4===10){}else if(v===5){const s=Math.sin(tm*1.6+x*1.3+y*.8);if(s>.55){X.fillStyle='#6fc0ca';X.fillRect(a+3+(s*4|0),b+5,6,1);X.fillRect(a+6,b+11,4,1)}}else if(v===7)drawBelt(a,b,belts[(q.y+y)*MW+q.x+x]);else if(v===4){if(HAZ[n4])HAZ[n4](a,b,up,sp);else if(n4===1){if(up)for(const[i,j]of[[3,1],[10,1],[3,8],[10,8]]){X.fillStyle=INK;X.fillRect(a+i-1,b+j-1,5,6);X.fillStyle='#c98a6a';X.fillRect(a+i,b+j,3,5);X.fillStyle='#ffe0c0';X.fillRect(a+i,b+j-1,1,5)}else if(sp>.95){X.fillStyle='#ff5470';for(const[i,j]of[[3,3],[10,3],[3,10],[10,10]])X.fillRect(a+i+1,b+j+1,1,1)}}
    else if(n4===2){if(up){X.fillStyle=(tm*20|0)%2?'#fff':'#ffe66b';let z=a+2;for(let i=0;i<6;i++){X.fillRect(z,b+3+R()*9|0,3,2);z+=2}X.fillStyle='#ffe66b55';X.fillRect(a,b,T,T)}else if(sp>.95){X.fillStyle='#ffe66b';X.fillRect(a+4+R()*8|0,b+4+R()*8|0,2,2)}}
    else if(n4===3){if(up)for(let i=0;i<3;i++){const h=((tm*2+i*.33)%1);X.fillStyle=`rgba(230,240,250,${.75-h*.7})`;X.fillRect(a+3+i*4-h*2|0,b+8-h*22|0,4+h*5|0,4+h*5|0)}else if(sp>.95){X.fillStyle='#e6f0fa88';X.fillRect(a+6,b+4,3,3)}}
    else if(n4===8){const h=up?Math.min(1,(sp-1.3)*9):sp>.95?.15:0;X.fillStyle=INK;X.fillRect(a+1,b-12+h*11|0,14,8);X.fillStyle='#f0742c';X.fillRect(a+2,b-11+h*11|0,12,6);X.fillStyle='#ffce3a';for(let i=0;i<3;i++)X.fillRect(a+3+i*4,b-7+h*11|0,2,2);X.fillStyle='#8894a8';X.fillRect(a+6,b-18,4,7+h*11|0)}
    else if(n4===14){const z=up?tm*9:sp>.95?tm*3:0;X.save();X.translate(a+8,b+8);X.rotate(z);X.fillStyle=INK;X.fillRect(-7,-7,14,14);X.rotate(.785);X.fillRect(-7,-7,14,14);X.fillStyle=up?'#e8b04a':'#8a6a3a';X.fillRect(-5,-5,10,10);X.rotate(.785);X.fillRect(-5,-5,10,10);X.fillStyle=INK;X.fillRect(-2,-2,4,4);X.restore();if(sp>.95&&!up){X.fillStyle='#ff5470';X.fillRect(a+7,b+7,2,2)}}
    else if(n4===7){if(up){for(let i=0;i<7;i++){const h=R();X.fillStyle=pick(['#ffce3a','#ff7a1e','#fff']);X.fillRect(a+7+(R()-.5)*12*h|0,b+8-h*22|0,2,3)}}else if(sp>.95){X.fillStyle='#ffce3a';X.fillRect(a+6+R()*3|0,b+4,2,2)}}
    else if(n4===6){if(up){X.fillStyle=(tm*20|0)%2?'#4f86ff':'#fff';let z=a+2;for(let i=0;i<6;i++){X.fillRect(z,b+3+R()*9|0,3,2);z+=2}}else if(sp>.95){X.fillStyle='#ff3b4a';X.fillRect(a+7,b+7,2,2)}}
    else if(n4===5){if(up)for(let i=0;i<4;i++){const h=((tm*1.6+i*.25)%1);X.fillStyle=`rgba(255,95,168,${.7-h*.65})`;X.fillRect(a+4+Math.sin(tm*4+i*2)*4*h-h*3|0,b+6-h*18|0,3+h*7|0,3+h*7|0)}else if(sp>.95){X.fillStyle='#ff5fa8';X.fillRect(a+7,b+1,2,3)}}
    else if(up){X.fillStyle='#8fe08a';for(let i=0;i<8;i++){const z=tm*5+i*.785;X.fillRect(a+7+Math.cos(z)*(6+i%3*3)|0,b+5+Math.sin(z)*(5+i%3*2)|0,2,2)}X.fillStyle='#8fe08a33';X.fillRect(a-1,b-1,18,18)}else if(sp>.95){X.fillStyle='#8fe08a';X.fillRect(a+7,b+3,2,3)}}}
  /* gates */
  for(const q of rooms)if(q)for(const[x,y]of q.doors){const shut=lock===q.c,boss=q.type==='boss'&&shutBoss();if(!shut&&!boss)continue;const a=x*T,b=y*T,k=shut?Math.min(1,(tm-lockT)/.22):1,h=Math.ceil(T*k),side=x===q.x||x===q.x+RW-1,c=boss?['#c9304a','#ff7a8a','#7f1c2e']:['#d9d0bc','#fff6e2','#94896f'];X.fillStyle=c[0];side?X.fillRect(a,b,h,T):X.fillRect(a,b,T,h);for(let i=0;i<4;i++)if(i*4<h){X.fillStyle=c[1];side?X.fillRect(a+i*4,b,1,T):X.fillRect(a,b+i*4,T,1);X.fillStyle=c[2];side?X.fillRect(a+i*4+3,b,1,T):X.fillRect(a,b+i*4+3,T,1)}X.fillStyle=c[2];side?X.fillRect(a,b,h,1):X.fillRect(a,b,1,h);if(k===1&&!side){X.fillStyle=boss?'#ffd23c':'#6fa6c4';X.fillRect(a+4,b+5,8,2)}}
  /* what the bosses are about to do */
  for(const e of ents){if(e.boss&&e.st==='rush'&&e.n>0){X.save();X.translate(e.x,e.y);X.rotate(e.a);X.fillStyle=(tm*12|0)%2?'#ff547055':'#ff547030';X.fillRect(0,-11,150,22);X.restore()}if(e.boss&&(e.st==='slam'||e.st==='ring'||e.st==='spin'&&e.sa===undefined)){X.strokeStyle=(tm*12|0)%2?'#ff5470':'#ffd23c';X.lineWidth=2;X.beginPath();X.ellipse(e.x,e.y+8,26,17,0,0,7);X.stroke()}}
  for(const z of zones)if(!z.up){const k=clamp(1-z.t,0,1);X.fillStyle='#ff547033';X.beginPath();X.ellipse(z.x,z.y,z.r,z.r*.7,0,0,7);X.fill();X.fillStyle='#ff547077';X.beginPath();X.ellipse(z.x,z.y,z.r*k,z.r*.7*k,0,0,7);X.fill();X.strokeStyle='#ff5470';X.lineWidth=1;X.beginPath();X.ellipse(z.x,z.y,z.r,z.r*.7,0,0,7);X.stroke()}
  drawOil();beamDraw();const L=[];for(const z of zones)if(z.up){const k=clamp((z.t+.5)/.5,0,1);L.push([z.y+4,()=>{const a=ART['z_'+z.k],h=Math.round(a.height*Math.min(1,k*3));X.drawImage(a,0,0,a.width,h,Math.round(z.x-a.width/2),Math.round(z.y+6-h),a.width,h)}])}
  for(const q of props)if(vis(q.x,q.y))L.push([q.y+(q.k==='stairs'||q.k==='tramp'?-40:7),()=>{if(q.k==='stairs'){put({3:'bigdoor',8:'lift',13:'lift',14:'handle'}[G.floor]||'stairs',q.x,q.y+8);return}const n={crate:'crate',gift:'crate',toad:'toad'+(tm%2<1?0:1),vend:'vend',couch:'couch',tv:'tv',ana:'ana'+(tm%3<2.85?0:1),server:'server',sign:'sign',bench:'bench',target:'target',post:'post',dustin:'dustin0',tramp:'tramp'+(q.fl&&tm-q.fl<.2?1:0),claim:'claim',u13:'u13',mir:'mir'+(q.o|0),eye1:'eye1',eye2:'eye2',pz:'pz',pzbox:'pzbox',pb:'pb',npc:'np_'+(JOBS[G.floor]?.w||'sam'),qi:'q_'+(JOBS[G.floor]?.i||'letter'),dcone:'dcone',dtin:'dtin',dplant:'dplant',pallet:'pallet',palletX:'palletX',wheel:'wheel',cooler:'cooler',coolerE:'coolerE',boxes:'box'+(G.boxes.length?G.boxes[0]:0)}[q.k];if(q.k==='pb'){const s=PZS[q.room];put(s&&s.t.some(([x,y],i)=>x===q.tx&&y===q.ty&&(!s.col||i===q.n))?'pbok':'pb',q.x,q.y+8);if(s&&s.col){X.fillStyle=INK;X.fillRect(q.x-4|0,q.y-3|0,8,7);X.fillStyle=PCOL[q.n];X.fillRect(q.x-3|0,q.y-2|0,6,5)}return}shade(q.x,q.y+8,q.k==='couch'||q.k==='bench'?16:q.k==='vend'?11:7);if(q.k==='gift'){put('crate',q.x,q.y+8);X.fillStyle='#ff5fa8';X.fillRect(q.x-1|0,q.y-7|0,2,14);X.fillRect(q.x-7|0,q.y-1|0,14,2)}else if(q.k==='boxes'){X.fillStyle=INK;X.fillRect(q.x-14|0,q.y-2|0,28,11);X.fillStyle='#7a5038';X.fillRect(q.x-13|0,q.y-1|0,26,4);X.fillStyle='#4f3222';X.fillRect(q.x-13|0,q.y+3|0,26,5);if(G.boxes.length)put(n,q.x,q.y+2+Math.sin(tm*4)*1)}else put(n,q.x+(q.fl&&tm-q.fl<.15?(R()-.5)*3:0),q.y+8,false,q.fl&&tm-q.fl<.08)}]);
  for(const d of drops)L.push([d.y,()=>{const b=Math.abs(Math.sin(d.l*5+d.x))*3;shade(d.x,d.y+4,3);put(d.k==='key'?'key':d.k,d.x,d.y+4-b)}]);
  for(const e of ents)L.push([e.y+8,()=>{if(e.gone)return;if(e.wait>0){X.fillStyle=(tm*14|0)%2?'#ff547088':'#ffd23c88';X.fillRect(e.x-e.w|0,e.y+2|0,e.w*2,4);if(e.wait>.3)return}
    const f=e.fly?(e.f*8|0)%2:e.k==='mimic'?(e.st?1:0):e.ai==='shell'?(e.shut?0:1):e.ai==='stare'?(e.seen?0:1+(e.f*8|0)%1):e.ai==='turret'?(e.st?1:0):(e.f*(e.boss?3:6)|0)%2,n=e.k+f,jit=(e.st==='aim'||e.st==='slam'||e.st==='ring')?(R()-.5)*2:0;shade(e.x,e.y+(e.boss?12:7),e.w+1);put(n,e.x+jit,e.y+(e.boss?13:8)-(e.hop||0)-(e.fly?6+Math.sin(e.f*6)*2:0),e.k==='lord'?e.face>0:e.face<0&&!['doug','gking','manager'].includes(e.k),e.flash>0||e.angry&&(tm*10|0)%4===0);
    if(e.st==='aim'){X.fillStyle='#ff5470';X.fillRect(e.x-1|0,e.y-20|0,2,5);X.fillRect(e.x-1|0,e.y-14|0,2,2)}if(e.stun>0)for(let i=0;i<3;i++){X.fillStyle='#ffe66b';X.fillRect(e.x+Math.cos(tm*7+i*2.1)*9-1|0,e.y-(e.boss?28:12)+Math.sin(tm*7+i*2.1)*3|0,2,2)}
    if(!e.boss&&e.hp<e.max){X.fillStyle=INK;X.fillRect(e.x-8|0,e.y+10|0,16,3);X.fillStyle='#ff5470';X.fillRect(e.x-7|0,e.y+11|0,Math.ceil(14*e.hp/e.max),1)}}]);
  L.push([goat.y+6,()=>{if(p.ride>0)return;shade(goat.x,goat.y+6,6);put('goat'+((goat.mv||goat.ch>0)?(tm*9|0)%2:0),goat.x,goat.y+7-(goat.ch>0?Math.abs(Math.sin(tm*18))*3:0),goat.face<0)}]);
  if(mode!=='dead')L.push([p.y+7,()=>{if(p.ride>0)return drawRide();if(p.inv>0&&p.roll<=0&&(tm*16|0)%2&&p.flash<=0)return;shade(p.x,p.y+7,6);
    if(p.roll>0){X.save();X.translate(Math.round(p.x),Math.round(p.y-3));X.rotate((.26-p.roll)/.26*6.28*(Math.cos(p.rd)<0?-1:1));const a=ART[dressed('s',0)];X.drawImage(a,-(a.width>>1),12-a.height);X.restore();return}
    const n=dressed(p.look,p.walk?1+((p.walk*7|0)%2):0),behind=p.look==='u';if(behind)weapon();put(n,p.x,p.y+8,p.look==='s'&&p.flip,p.flash>0);if(!behind)weapon()}]);
  L.sort((a,b)=>a[0]-b[0]);for(const l of L)l[1]();
  for(const b of shots){const x=Math.round(b.x),y=Math.round(b.y);X.save();X.translate(x,y);if(b.k==='nail'){X.rotate(Math.atan2(b.vy,b.vx));X.fillStyle=INK;X.fillRect(-5,-2,10,4);X.fillStyle=b.mine?'#e6edf8':'#ffb0a0';X.fillRect(-4,-1,8,2)}else if(b.k==='leaf'){X.rotate(tm*16+b.vx);X.fillStyle=INK;X.fillRect(-5,-3,10,6);X.fillRect(-3,-4,6,8);X.fillStyle=(b.vx|0)%2?'#e8862a':'#c9502a';X.fillRect(-4,-2,8,4);X.fillRect(-2,-3,4,6);X.fillStyle='#ffd23c';X.fillRect(-4,0,8,1)}else if(b.k==='plasma'){X.fillStyle='#ff7a1e';X.fillRect(-4,-4,8,8);X.fillStyle='#fff0a0';X.fillRect(-2,-2,4,4)}else if(b.k==='note'){X.rotate(tm*8);X.fillStyle=INK;X.fillRect(-5,-6,10,12);X.fillStyle='#fbf6e6';X.fillRect(-4,-5,8,10);X.fillStyle='#c9304a';X.fillRect(-3,-3,6,2)}else if(b.k==='own'){const s=Math.round(4*b.z);X.fillStyle=INK;X.fillRect(-s-1,-s,s*2+2,s*2);X.fillRect(-s,-s-1,s*2,s*2+2);X.fillStyle=b.c[0];X.fillRect(-s,-s,s*2,s*2);X.fillStyle=b.c[1];X.fillRect(-s+1,-s+1,s,s)}else{const c={plunge:['#8c3a1e','#ff6a5a'],tape:['#a8743a','#f0d8a8'],steam:['#8fa3b8','#e6f0fa'],fire:['#d23c1e','#ffd23c'],rock:['#5d5268','#b3a7bf'],foam:['#e58fb2','#ffc4da'],coin:['#c98a1c','#ffe66b'],water:['#2a7a9a','#9fe0f0'],bubble:['#5fa8c8','#e6fbff'],mist:['#c2306f','#ffb8d8'],donut:['#a85a2a','#ff8fb8'],tag:['#c9304a','#fff6e2'],staple:['#5d6678','#e6edf8'],pixel:['#24507a','#6fc6ff'],knife:['#8894a8','#fff'],spine:['#2f6b45','#e9f7d8'],clap:[INK,'#fff'],confetti:['#c2305f','#ffce3a'],hook:['#8894a8','#ffd23c'],...SHOTC}[b.k];X.fillStyle=INK;X.fillRect(-5,-4,10,8);X.fillRect(-4,-5,8,10);X.fillStyle=c[0];X.fillRect(-4,-3,8,6);X.fillRect(-3,-4,6,8);X.fillStyle=c[1];X.fillRect(-2,-3,4,4)}X.restore()}
  for(const b of bits){b.t-=dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.vx*=.94;b.vy*=.94;X.fillStyle=b.c;X.fillRect(Math.round(b.x),Math.round(b.y),b.z,b.z)}bits=bits.filter(b=>b.t>0);
  drawFx();
  /* darkness, with holes cut for every light */
  D.globalCompositeOperation='source-over';D.clearRect(0,0,VW,VH);const safe=m?.type==='safe';D.fillStyle=safe?'rgba(20,8,16,.32)':G.time<60&&!G.won?`rgba(50,4,14,${Math.max(.45,DARK()*.95)})`:`rgba(8,5,16,${DARK()})`;D.fillRect(0,0,VW,VH);D.globalCompositeOperation='destination-out';
  const lamp=(x,y,r,a=1)=>{x-=cx;y-=cy;if(x<-r||y<-r||x>VW+r||y>VH+r)return;const g=D.createRadialGradient(x,y,r*.15,x,y,r);g.addColorStop(0,`rgba(0,0,0,${a})`);g.addColorStop(1,'rgba(0,0,0,0)');D.fillStyle=g;D.fillRect(x-r,y-r,r*2,r*2)};
  lamp(p.x,p.y-4,safe?150:blink?46:TH().lamp+stat('glow'));if(n4===3||n4===13){const c=Math.cos(p.dir),s=Math.sin(p.dir);for(let i=1;i<4;i++)lamp(p.x+c*i*26,p.y+s*i*26,20+i*9,.75)}for(const l of lights)lamp(l[0],l[1],l[2]+Math.sin(tm*9+l[0])*2,.9);if(m&&!safe&&n4!==3&&n4!==13)lamp((m.x+RW/2)*T,(m.y+RH/2)*T,RW*8,.45);for(const z of zones)lamp(z.x,z.y,26,.8);if((n4===3||n4===13)&&!blink)for(const e of ents)if(!e.dead)lamp(e.x,e.y-4,e.boss?60:e.st?26:15,.8);for(const b of shots)lamp(b.x,b.y,22,.7);for(const e of ents)if(e.k==='boiler')lamp(e.x,e.y,70,.8);for(const q of props)if(q.k==='stairs')lamp(q.x,q.y,50,.9);
  D.globalCompositeOperation='source-over';for(let c=0;c<rooms.length;c++){const q=rooms[c];if(!q||G.rooms[c]?.seen||q===m)continue;D.fillStyle=TH().bg;D.fillRect(q.x*T-cx,q.y*T-cy,RW*T,RH*T)}X.drawImage(DK,cx,cy);afterDark();
  X.font='16px Vt,monospace';X.textAlign='center';for(const t of texts){t.l-=dt;t.y-=dt*22;const x=Math.round(t.x),y=Math.round(t.y);X.fillStyle=INK;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1],[1,1]])X.fillText(t.t,x+a,y+b);X.fillStyle=t.c;X.fillText(t.t,x,y)}texts=texts.filter(t=>t.l>0);
  const q=mode==='play'&&act();if(q){X.fillStyle='#ffe66b';const y=q.y-(q.k==='vend'?30:q.k==='stairs'?22:20)+Math.sin(tm*6)*2|0;X.fillRect(q.x-3|0,y,7,2);X.fillRect(q.x-2|0,y+2,5,2);X.fillRect(q.x-1|0,y+4,3,2);X.fillRect(q.x|0,y+6,1,1)}
  $('atk').dataset.t=q?q.talk:'';
  if(p.hp<maxHp()*.28&&mode==='play'){X.setTransform(1,0,0,1,0,0);X.strokeStyle=`rgba(255,40,70,${.25+.2*Math.sin(tm*6)})`;X.lineWidth=10;X.strokeRect(0,0,VW,VH)}}
function weapon(){const w=p.dry?{...wpn(),shot:0}:wpn(),c=Math.cos(p.dir),s=Math.sin(p.dir),x=p.x,y=p.y-1;if(p.sw>0){const k=1-p.sw/.16;if(w.shot){X.save();X.translate(Math.round(x+c*9),Math.round(y+s*7));if(c<0)X.scale(-1,1);X.rotate(c<0?Math.PI-p.swd:p.swd);X.drawImage(heldOf(w),-6,-8);X.restore();return}
    const reach=w.reach+stat('reach'),a=p.swd-1.3+k*2.6;X.strokeStyle='#fff';X.globalAlpha=.55*(1-k*.6);X.lineWidth=4;X.beginPath();X.arc(x,y,reach,p.swd-1.3,a);X.stroke();X.globalAlpha=.3;X.lineWidth=9;X.beginPath();X.arc(x,y,reach-5,Math.max(p.swd-1.3,a-.9),a);X.stroke();X.globalAlpha=1;X.save();X.translate(Math.round(x+Math.cos(a)*(reach-9)),Math.round(y+Math.sin(a)*(reach-9)));X.rotate(a+.785);X.drawImage(heldOf(w),-8,-8);X.restore()}
  else{const f=p.look==='s'?(p.flip?-5:5):p.look==='u'?-6:7;X.save();X.translate(Math.round(x+f),Math.round(y+3));if(f<0)X.scale(-1,1);X.drawImage(heldOf(w),-5,-11);X.restore()}}
