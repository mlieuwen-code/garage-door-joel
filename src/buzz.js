/* ---------- vibration ----------
   Android: a real buzz for swings, hits, kills and damage.
   iPhone: Safari has no vibration at all. It only gives a small tick when a finger taps a switch,
   so each fight button has an invisible label for one lying over it. Older iPhones also allow one from code. */
const BUZZ={swing:[0,8],shot:[0,10],clang:[1,[8,25,8]],hit:[2,20],crit:[3,[26,20,34]],kill:[4,[18,22,40]],hurt:[5,70],big:[6,[60,30,110]],boss:[7,[60,40,60,40,220]],dead:[8,[90,50,90,50,320]]};
const canBuzz=!!navigator.vibrate,canTick=!canBuzz&&'switch'in HTMLInputElement.prototype;
let buzzOn=store.get('buzz')!==false,buzzP=-1,buzzT=0,tickBox=null;
function buzz(k){if(!buzzOn||!BUZZ[k]||!document.body.classList.contains('touch'))return;const[pr,v]=BUZZ[k],now=performance.now();
  if(now<buzzT&&pr<=buzzP)return;/* a big one is never cut short by a small one */
  buzzP=pr;buzzT=now+(typeof v==='number'?v:v.reduce((a,b)=>a+b,0));
  if(canBuzz)try{navigator.vibrate(v)}catch(e){}else if(canTick&&tickBox&&pr>=5)tickBox.click()}
function tickers(){document.body.classList.toggle('nobuzz',!buzzOn)}
/* the finger lands on a see-through label, iOS turns that into a real click, and the label passes it to its switch */
function tickLabel(cls){const l=document.createElement('label'),i=document.createElement('input');l.className=cls;l.setAttribute('aria-hidden','true');i.type='checkbox';i.setAttribute('switch','');i.tabIndex=-1;
  i.addEventListener('click',e=>e.stopPropagation());i.addEventListener('focus',()=>setTimeout(()=>i.blur()));i.addEventListener('change',e=>{i.blur();if(cls==='tickbox'&&!e.isTrusted)tickBox=null});l.append(i);return l}
if(canTick){for(const id of['atk','goatb','roll','mag','bkb','swp'])$(id).append(tickLabel('tick'));tickBox=tickLabel('tickbox');document.body.append(tickBox)}
tickers();
