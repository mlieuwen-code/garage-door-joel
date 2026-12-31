/* ---------- things that shoot run dry, then fill themselves back up. until then you swing them like a club ---------- */
/* shots before it's empty, seconds to refill, what it uses, what it says while you wait */
const AMMO={nailgun:[10,1.7,'nails','NEW STRIP OF NAILS'],torch:[10,1.9,'gas','COOLING DOWN'],blower:[12,2,'leaves','RAKING UP MORE'],stapler:[12,2,'staples','PAPER JAM'],mega:[7,1.9,'breath','DEEP BREATH'],launcher:[6,1.4,'plungers','FETCHING PLUNGERS'],tapegun:[12,2,'tape','FINDING THE END']};
for(const g of GEAR)if(g.shot)[g.mag,g.rel]=AMMO[g.i]||[10,1.8];
TAGS.shot='Shoots, then refills itself. Swing it while you wait';
MOVES.push(['nailgun','Things that shoot','The number on the attack button is how many shots are left. When it runs out it refills by itself, and you can still swing it at people while you wait. It also tops up whenever you stop shooting.']);
/* the real damage a second, waiting included */
const perSec=(w,hit,sp)=>w.shot?hit*w.mag/(w.mag/sp+w.rel):hit*sp;
function loadUp(){const w=wpn();p.amw=p.gear.weapon;p.am=w.shot?w.mag:0;p.rl=0;p.dry=0;p.ls=0}
function spend(w){p.ls=tm;if(--p.am<1){p.am=0;p.rl=w.rel;word(p.x,p.y-26,(AMMO[w.i]||AMMO.nailgun)[3],'#ffce3a');SFX.no();if(!G.dryTold&&!range){G.dryTold=1;radio('It\'s run dry, kid. It fills itself back up in a second or two. Till then, hit them WITH it.')}}}
function ammoStep(dt){const w=wpn();if(p.amw!==p.gear.weapon||p.am===undefined){p.amw=p.gear.weapon;p.am=0;p.rl=w.shot?w.rel*.6:0}if(!w.shot){p.rl=0;return}
 if(p.rl>0){if((p.rl-=dt)<=0){p.rl=0;p.am=w.mag;SFX.open()}}else if(p.am<w.mag&&tm-(p.ls||0)>1)p.am=Math.min(w.mag,p.am+w.mag/w.rel*.7*dt)}
$('atk').insertAdjacentHTML('beforeend','<s id="atkcd"></s><i id="ammo" hidden></i>');
let ammoI='';function ammoHud(){const w=wpn(),s=w.shot?p.rl>0?'...':String(Math.floor(p.am||0)):'';if(s!==ammoI){ammoI=s;$('ammo').textContent=s;$('ammo').hidden=!s}$('atkcd').style.height=w.shot&&p.rl>0?clamp(p.rl/w.rel*100,0,100)+'%':'0'}
function drawAmmo(){const w=wpn();if(!w.shot||!(p.rl>0)||mode==='dead')return;const x=Math.round(p.x)-9,y=Math.round(p.y)-25;X.fillStyle=INK;X.fillRect(x-1,y-1,20,5);X.fillStyle='#ffce3a';X.fillRect(x,y,Math.round(18*(1-clamp(p.rl/w.rel,0,1))),3)}

/* ---------- moving a run to another phone, or to a fresh icon ---------- */
const packSave=()=>{const o={};for(const k of['run','best','done','thumb','vet','stash','ot','crew3'])o[k]=store.get(k);return'JOEL'+btoa(unescape(encodeURIComponent(JSON.stringify(o))))};
function openSave(t){t=String(t).replace(/\s+/g,'');if(!t.startsWith('JOEL'))return'That isn\'t a save code. They start with JOEL.';try{const j=decodeURIComponent(escape(atob(t.slice(4))));if(j.includes('<'))throw 0;const o=JSON.parse(j),r=o.run;if(!r||!r.G||!r.p||!(r.G.floor>=1&&r.G.floor<=LAST)||!Array.isArray(r.p.bag)||r.p.bag.some(i=>!GEAR[i])||!r.p.gear||!(r.p.lv>=1))throw 0;for(const k of['run','best','done','thumb','vet','stash','ot','crew3'])if(o[k]!=null)store.set(k,o[k]);return''}catch(e){return'That code is cut short or damaged. Copy the whole thing and try again.'}}
function saveOut(back){mode='menu';const c=packSave();panel(`<h2>Move your save</h2><p>This code is your whole run. Copy it and keep it somewhere, like Notes. Then paste it in on the title screen of the other phone or icon.</p><button id="scp" class="go">Copy the code</button><p class="hint" role="status" id="scm"></p><textarea id="sct" class="code" readonly rows="4" aria-label="Save code">${c}</textarea><button id="close" data-top="1">Back</button>`);
 $('close').onclick=()=>{SFX.tap();back()};$('sct').onclick=()=>$('sct').select();$('scp').onclick=()=>{SFX.tap();const ok=()=>{$('scm').textContent='Copied. Paste it into Notes before you do anything else.'},no=()=>{$('sct').select();$('scm').textContent='Your phone won\'t let me copy it. Hold on the code below, choose Select All, then Copy.'};try{navigator.clipboard.writeText(c).then(ok,no)}catch(e){no()}}}
function saveIn(msg=''){mode='menu';const had=store.get('run');panel(`<h2>Load a save code</h2><p>Paste your code in the box.${had?` It replaces the run on this phone (level ${+had.p.lv}).`:''}</p><textarea id="sct" class="code" rows="5" aria-label="Paste your save code" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="JOEL..."></textarea><p class="hint" role="alert">${msg}</p><button id="sld" class="go">Load it</button><button id="close">Back to the title</button>`);
 $('close').onclick=()=>{SFX.tap();title()};$('sld').onclick=()=>{const e=openSave($('sct').value);if(e){SFX.no();return saveIn(e)}SFX.level();roomForFive();title()}}
$('scin').onclick=()=>{SFX.tap();saveIn()};
