/* ---------- the clock keeps going while he fixes a door ---------- */
let inPz=0,pzLive=0;const pzClock=()=>{const t=Math.max(0,Math.ceil(G.time));return G.won?'Clear':(t/60|0)+':'+String(t%60).padStart(2,'0')+pzPart()};
const panelC=panel;panel=function(h,cls){pzLive=inPz;panelC(h,cls);if(!pzLive)return;const c=document.createElement('div');c.id='pzt';c.textContent=pzClock();c.className=G.time<60&&!G.won?'hot':'';const h2=$('pin').querySelector('h2');h2.after(c)};
const timed=f=>function(...a){inPz=1;try{return f(...a)}finally{inPz=0}};
pzWind=timed(pzWind);pzPanels=timed(pzPanels);pzBalance=timed(pzBalance);pzBreaker=timed(pzBreaker);pzCode=timed(pzCode);pzDip=timed(pzDip);pzChain=timed(pzChain);pzJam=timed(pzJam);pzWire=timed(pzWire);
function pzTime(dt){if(mode!=='menu'||!pzLive||$('panel').hidden||G.won||training()||PZS[cur]?.dn)return;const a=G.time;G.time-=dt;
 if(a>180&&G.time<=180)bark(BARK.t180[0]);if(a>60&&G.time<=60)bark(BARK.t60[0]);if(G.time<20&&Math.ceil(a)!==Math.ceil(G.time))SFX.tick();
 if(G.time<=0){G.time=0;pzLive=0;closePanel();hud();return die('time')}if(Math.ceil(a)!==Math.ceil(G.time)){const c=$('pzt');if(c){c.textContent=pzClock();c.className=G.time<60?'hot':''}}}
{const m=MOVES.find(m=>m[1]==='Broken garage doors');m[2]+=' The clock keeps running while you work, and you can leave one half done, except a spring. Springs unwind.'}
