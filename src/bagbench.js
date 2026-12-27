/* ---------- the workbench, from the bag. pick a thing and take it straight there, as long as nobody's trying to kill you ---------- */
const benchWhy=()=>!G.benchTold||training()||range?'none':lockdown()?'Kevin has locked the bench':lock>=0?'Not in the middle of a fight':'';
const benchBtn=(i,y)=>{const w=benchWhy();return w==='none'?[]:[{t:w?`Workbench: ${w.startsWith('Kevin')?w:w[0].toLowerCase()+w.slice(1)}`:'Take it to the workbench',off:!!w,f:()=>w?SFX.no():itemBench(i,y)}]};
function itemBench(i,y,msg=''){mode='menu';bagB=y;itemB=()=>itemBench(i,y);const g=GE(i),l=upOf(i),c=tuneCost(i),w=g.s==='weapon',n=modsOf(i),strp=i&&!wornI(i);
 listUp('Workbench',msg||g.n,[[icon(g,54),'Make it stronger',l>2?'As good as it gets':`It's +${l} now. This makes it +${l+1}`,l>2?'Max':c,()=>tuneCard(i,0),l>2||scrap()<c],
  ...(w?[[img('b_m_flare',50),'Bolt something on',n.length?`On it now: ${n.map(m=>MOD[m].n.toLowerCase()).join(', ')}`:'Nothing on it yet',modCost(),()=>partList(i),scrap()<modCost()]]:[]),
  ...(strp?[[img('b_scrap',50),'Take it apart','It\'s gone for good if you do this','+'+stripFor(i),()=>{const k=stripFor(i);cardUp({...gearCard(g),note:'It\'s gone for good if you do this.',back:()=>itemBench(i,y),backText:'Keep it',btns:[{t:`Take it apart for ${k} scrap`,go:1,f:()=>{p.scrap=scrap()+k;strip(i);SFX.smash();buzz('hit');checkpoint();toBag(y)()}}]})}]]:[]),
  [img('b_m_spring',50),'Everything else','The rest of the bench: blueprints, spells and more',undefined,()=>{itemB=null;bench()}]],()=>showGear(i,y),'Back to it')}
const closePanelB=closePanel;closePanel=function(){bagB=itemB=null;closePanelB()};
const bagBB=bag;bag=function(){bagB=itemB=null;bagBB();if(mode!=='menu'||!$('bben'))return;const w=benchWhy();$('bben').onclick=()=>{if(w)return SFX.no();SFX.tap();bagB=here();bench()}};
const benRow=()=>{const w=benchWhy();return w==='none'?'':`<button id="bben" class="gd bn${w?' poor':''}">${img('b_m_spring',36)}<span>Workbench<small>${w||scrap()+' scrap to spend'}</small></span></button>`};
