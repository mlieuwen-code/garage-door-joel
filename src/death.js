/* ---------- dying: you drop your coins where you fell, and you choose your own punishment ---------- */
ART.sack=pic(13,14,(r,e)=>{e(6.5,9,6,5,'#a86f3c');e(5,8,3,2.6,'#c98a4a');r(4,1,5,3,'#a86f3c');r(3,0,2,2,'#c98a4a');r(8,0,2,2,'#c98a4a');r(4,3,5,1,'#c9304a');r(5,7,3,5,'#ffd23c');r(6,6,1,7,'#ffd23c')});
/* the vet's cone, for grown men */
HATS.shame={cap:1,d:r=>{for(let i=0;i<10;i++){const h=5+Math.round(i*.65);r(8-h,10-i,h-5,1,i%2?'#dfeaf6':'#cddcec');r(13,10-i,h-5,1,i%2?'#cddcec':'#b9cbdf')}r(-4,0,6,1,'#fff');r(14,0,6,1,'#fff');r(-4,1,1,1,'#fff');r(19,1,1,1,'#fff');r(3,10,10,2,'#eef6ff');r(3,11,10,1,'#b9cbdf');r(7,10,2,2,'#c9304a')},
 s:r=>{for(let i=0;i<6;i++)r(13+i,7-i,1,5+i,i%2?'#cddcec':'#dfeaf6');r(19,0,1,12,'#fff');r(4,10,15,2,'#dfeaf6');r(4,11,14,1,'#b9cbdf');r(6,10,2,2,'#c9304a')},
 u:r=>{for(let i=0;i<9;i++){const h=5+Math.round(i*.65);r(8-h,10-i,h*2,1,i%2?'#dfeaf6':'#cddcec')}r(-2,1,20,1,'#fff');r(3,3,1,7,'#b9cbdf');r(12,3,1,7,'#b9cbdf');r(3,10,10,2,'#b9cbdf')}};
const SHAME={s:'hat',n:'Cone of shame',i:'shame',q:0};
const CURSE={
 weak:{n:'Thin blood',d:'20% less health',i:'potion'},
 soft:{n:'Limp wrists',d:'20% less damage, spells too',i:'bar'},
 strike:{n:'Goat strike',d:'The goat takes twice as long to come back',i:'hay'},
 power:{n:'Power cut',d:'A third less mana',i:'sp_wizard',ok:()=>p.cls},
 shame:{n:'Cone of shame',d:'You wear the vet\'s cone. Your real hat does nothing',i:'cone',ok:()=>p.gear.hat>=0},
 late:{n:'Late fee',d:'Two minutes off the clock, right now',i:'clock',ok:()=>G.time>240,now:()=>{G.time-=120}},
 repo:{n:'Repossession',d:()=>`Brenda takes your ${TIER[G.boxes[0]|0].toLowerCase()} box`,i:'box',ok:()=>G.boxes.length,now:()=>{G.boxes.shift()}}};
const cursed=k=>!!(G&&G.curse&&G.curse.includes(k));
const lasting=()=>(G.curse||[]).filter(k=>CURSE[k]&&!CURSE[k].now);
function die(why){SFX.dead();buzz('dead');mode='dead';play('');poof(p.x,p.y-6,'#ff5470',30,120);shake=8;G.deaths++;G.fd=(G.fd|0)+1;const first=!G.cites.includes('die'),m=roomAt(p.x,p.y),old=G.grave?.v|0,v=p.coin;
  G.grave=v>0&&m?{x:p.x,y:p.y,v}:null;p.coin=0;const Q=pickCurses();G.curseQ=Q;G.time=why==='time'?240:Math.max(G.time,120);store.set('run',{G,p});
  setTimeout(()=>{panel(`<h2>${why==='time'?'The floor collapsed':'You died'}</h2><p class="brenda">${why==='time'?'You are now between floors. You are the insulation.':pick(['That was avoidable. I have it from six angles.','Dead. On camera. In THAT hat.','He\'s down! Please hold while I pretend not to be upset.','Contestant down! His van is still running, you know.'])}</p>
   ${v?`<div class="cls lost">${img('sack',44)}<span><b>You dropped ${v} coin${v===1?'':'s'}</b><small>They're where you fell. Get back there and pick them up. Die again first and they're gone.</small></span></div>`:''}${old?`<p class="hint">The ${old} coins you dropped last time are gone. The rats say thank you.</p>`:''}
   <h3>Pick your punishment</h3><div class="list">${Q.map(k=>`<button data-c="${k}">${k==='repo'?img('box'+(G.boxes[0]|0),44):img('b_'+CURSE[k].i,44)}<span><b>${CURSE[k].n}</b><small>${typeof CURSE[k].d==='function'?CURSE[k].d():CURSE[k].d}${CURSE[k].now?'':', until the next floor'}</small></span></button>`).join('')||'<p class="hint">You already have all of them. Brenda is impressed. Off you go.</p>'}</div>${Q.length?'':'<button id="again" class="go">Get back up</button>'}<p class="hint">You wake up ${G.safe?'in the safe room':'where you came in'}.</p><button id="quitrun">Give up this run</button>`);
   const back=k=>{SFX.tap();if(k){(G.curse??=[]).push(k);CURSE[k].now?.()}G.curseQ=null;closePanel();begin();if(k)bark(pick(['Punishment applied! It is for your own good. It is for the ratings.','I have done the paperwork. You have done the dying.','This hurts me more than it hurts you. That is a lie.']));if(first)cite('die')};
   $('pin').querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>back(b.dataset.c));if($('again'))$('again').onclick=()=>back();
   $('quitrun').onclick=()=>{SFX.tap();store.del('run');title()}},900)}
function pickCurses(){const L=Object.keys(CURSE).filter(k=>(CURSE[k].now||!cursed(k))&&(!CURSE[k].ok||CURSE[k].ok()));return L.sort(()=>R()-.5).slice(0,3)}
/* closing the app on the death screen doesn't get you out of it */
function owed(){if(!G.curseQ)return;const k=G.curseQ[0];G.curseQ=null;if(k&&CURSE[k]){(G.curse??=[]).push(k);CURSE[k].now?.();queue.push({t:`You left before picking a punishment, so I picked. ${CURSE[k].n}!`})}}
