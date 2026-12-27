/* ---------- memos sorted by floor, and citations sorted by what you did ---------- */
const MEMOF=[8,13,18,23,28,33,38,43,47,51,55,59,63,66,69,72,75,77];
const CGROUP=[
 ['Bosses beaten',['karen','lord','valet','doug','sweeper','repo','gking','manager','randy','sale','hr','kevin','director','chet','linda','sameday','chairman']],
 ['Story',['ana','back','recall','sign','page2','end']],
 ['Fighting',['first','clean','multi','low','roll','all','goat','quack','applause','range']],
 ['Classes and building',['magic','sub','book','bench','author']],
 ['Loot and paperwork',['crate','mimic','shop','rich','memo']],
 ['Workplace accidents',['hurt','die','spike','zap','shock','pyro','press','cog','idle']]];
const gotCites=()=>G.cites.filter(c=>CITE[c]);
const papers=()=>`<h3>Paperwork</h3><div class="list"><button id="pmemo">${img('memo',30)}<span><b>Memos</b><small>Sorted by floor</small></span><em>${G.memos} of ${MEMO.length}</em></button><button id="pcite">${img('box2',40)}<span><b>Citations</b><small>Sorted by what you did</small></span><em>${gotCites().length} of ${Object.keys(CITE).length}</em></button></div>`;
function sheet(t,body,y,bagY){mode='menu';panel(`<h2>${t}</h2>${body}<button id="close" class="go" data-top="1">Back to the bag</button>`);$('pin').scrollTop=y;$('close').onclick=()=>{SFX.tap();toBag(bagY)()}}
function memoList(y,bagY){let a=0;const out=MEMOF.map((n,f)=>{const from=a;a=n;const L=MEMO.slice(from,Math.min(n,G.memos));return L.length?`<h3>Floor ${fname(f+1)}: ${L.length} of ${n-from}</h3><div class="list ask">${L.map((m,i)=>`<button data-m="${from+i}">${m[0]}</button>`).join('')}</div>`:''}).join('');
 sheet('Memos',out||'<p class="hint">None yet. Some rooms have paperwork lying around.</p>',y,bagY);$('pin').querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{const q=here();readMemo(+b.dataset.m,()=>memoList(q,bagY))})}
function citeList(y,bagY){const got=gotCites(),known=CGROUP.flatMap(g=>g[1]),rest=Object.keys(CITE).filter(k=>!known.includes(k));
 const out=[...CGROUP,['Everything else',rest]].map(([t,K])=>{const L=K.filter(k=>got.includes(k));return L.length?`<h3>${t}: ${L.length} of ${K.length}</h3><div class="list">${L.map(k=>`<button data-c="${k}">${img('box'+Math.min(3,CITE[k][2]),40)}<span><b>${CITE[k][0]}</b><small>${TIER[CITE[k][2]]||'No'} box</small></span></button>`).join('')}</div>`:''}).join('');
 sheet('Citations',out||'<p class="hint">None. Boring.</p>',y,bagY);$('pin').querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{const q=here();showCite(b.dataset.c,()=>citeList(q,bagY))})}
/* ---- gear in the bag: by type, then best rarity first, with what he's using at the top of its shelf ---- */
const SHELF=[['Weapons to swing',g=>g.s==='weapon'&&!g.shot],['Weapons that shoot',g=>g.s==='weapon'&&g.shot],['Head',g=>g.s==='hat'],['Feet',g=>g.s==='boots'],['Pocket',g=>g.s==='trinket']];
const rareTag=g=>`<i class="rar q${g.q}">${RARE[g.q]}</i>`;
const byBest=(a,b)=>wornI(b)-wornI(a)||GEAR[b].q-GEAR[a].q||(GEAR[b].f||1)%99-(GEAR[a].f||1)%99||(GEAR[a].n<GEAR[b].n?-1:1);
function gearShelves(){return SHELF.map(([t,f])=>{const L=[...new Set(p.bag)].filter(i=>f(GEAR[i])).sort(byBest);return`<h3>${t}${L.length?': '+L.length:''}</h3><div class="list">${L.map(i=>{const g=GE(i);return`<button data-g="${i}" class="gq q${g.q}" aria-pressed="${wornI(i)}">${icon(g,58)}<span><b>${g.n}</b>${rareTag(g)}${wornI(i)?'<i class="rar on">In use</i>':''}<small>${nums(g)}</small></span></button>`}).join('')||`<p class="hint">Nothing yet. Open some loot boxes.</p>`}</div>`}).join('')}
