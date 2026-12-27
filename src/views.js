/* ---------- viewers in the millions, and awards for pulling them in ---------- */
/* the number the game counts is a hundredth of the number on screen, so old runs carry on where they were */
function vShow(n){const m=n/1e4;return m>=100?Math.round(m)+'M':m.toFixed(m<10?2:1)+'M'}
function vLong(n){const m=n/1e4;return(m>=100?Math.round(m):m.toFixed(1))+' million viewers'}
const cupPic=(a,b,c)=>pic(28,28,r=>{r(7,3,14,2,INK);r(6,4,16,11,INK);r(3,5,22,7,INK);r(8,15,12,3,INK);r(12,17,4,5,INK);r(7,21,14,5,INK);r(4,6,3,5,b);r(21,6,3,5,b);r(5,7,2,3,INK);r(21,7,2,3,INK);r(7,4,14,10,a);r(9,14,10,3,a);r(7,4,14,2,c);r(8,6,3,7,c);r(18,6,3,8,b);r(13,17,2,4,b);r(8,22,12,3,'#5b3a24');r(8,22,12,1,'#8a5a38');r(12,8,4,4,'#fff');r(13,7,2,6,'#fff')});
ART.cup0=cupPic('#c98a5a','#8f5a34','#e8b48a');ART.cup1=cupPic('#c5cbd8','#8894a8','#fff');ART.cup2=cupPic('#ffce3a','#c98a1c','#fff0a0');ART.cup3=cupPic('#ff8fc0','#b8487e','#ffd6ea');
ART.b_cup2=ART.cup2;
/* millions, name, what Brenda says, what he gets, cup */
const VAW=[
 [1,'Fan club','It has four members. One of them is a houseplant.','2 potions',0,()=>{p.pot+=2}],
 [5,'Daytime slot','You are on between the cooking show and the other cooking show.','+10 health, for good',0,()=>{p.k.hp+=10}],
 [20,'Trending','People are doing your walk. It is not a good walk.','+3% critical hits, for good',0,()=>{p.k.crit+=.03}],
 [45,'Breakfast television','They want to know what you eat. I told them "whatever is on the floor".','20 scrap and 50 coins',1,()=>{p.scrap=(p.scrap|0)+20;p.coin+=50}],
 [80,'Prime time','You have replaced a show about vets. The vets are furious.','+2 damage, for good',1,()=>{p.k.dmg+=2}],
 [120,'Your own lunchbox','It is mostly moustache.','+15 health, for good',1,()=>{p.k.hp+=15}],
 [165,'Your own action figure','Pull the string and it says "that\'ll be the spring".','A sponsor box',1,()=>addBox(3)],
 [210,'Star on the pavement','Somebody has already parked on it.','Take 1 less damage a hit, for good',2,()=>{p.k.def+=1}],
 [260,'The Golden Opener','It is the biggest award in the galaxy. It does not open anything.','+4% critical hits, for good',2,()=>{p.k.crit+=.04}],
 [310,'Film rights','You are being played by somebody taller. And the goat is being played by you.','+25 health, for good',2,()=>{p.k.hp+=25}],
 [360,'Lifetime achievement','They usually wait until you are dead. They got tired of waiting.','+4 damage, for good',2,()=>{p.k.dmg+=4}],
 [420,'Most watched man in the galaxy','Whole planets have stopped. Please do something with your hair.','Two sponsor boxes, and +10% viewers, for good',3,()=>{addBox(3);addBox(3);p.k.view=(p.k.view||0)+.1}]];
CITE.vaw=['Award season','You have won five viewer awards. Your speech was "is there food".',2];
function viewAwards(){if(range||!G||!p||training())return;G.vaw??=0;const got=[];while(G.vaw<VAW.length&&G.view>=VAW[G.vaw][0]*1e4){const a=VAW[G.vaw++];a[5]();if(a[3].includes('for good'))boost('Award: '+a[1],a[3].replace(', for good',''));got.push(a)}
 if(!got.length)return;const a=got[got.length-1];p.hp=Math.min(p.hp,maxHp());SFX.level();buzz('big');poof(p.x,p.y-10,'#ffce3a',30,120);word(p.x,p.y-44,got.length>1?got.length+' VIEWER AWARDS':'VIEWER AWARD','#ffce3a');
 queue.push({who:got.length>1?`${got.length} viewer awards`:'Viewer award: '+a[1],pic:url(ART['cup'+a[4]]),t:got.length>1?`They have been in a cupboard. The biggest is "${a[1]}". All your prizes are in, and the list is in your bag.`:`${a[2]} You get: ${a[3][0].toLowerCase()+a[3].slice(1)}.`});if(G.vaw>=5)cite('vaw')}
const addView0=addView;addView=function(n){addView0(n);viewAwards()};
const nextAw=()=>VAW[G.vaw|0],awBar=()=>{const n=G.vaw|0,a=n?VAW[n-1][0]:0,b=nextAw()?.[0];return b?clamp((G.view/1e4-a)/(b-a)*100,2,100):100};
const awRow=()=>{const a=nextAw();return`<button id="cview" class="gd vw">${img('cup'+(VAW[Math.max(0,(G.vaw|0)-1)][4]),36)}<span>Viewer awards: ${G.vaw|0} of ${VAW.length}<small>${a?`Next at ${a[0]} million. You have ${vShow(G.view)}`:vLong(G.view)}</small></span></button><div class="lvb" aria-hidden="true"><i style="width:${awBar()}%"></i></div>`};
function showAwards(y){SFX.tap();mode='menu';const n=G.vaw|0;panel(`<h2>Viewer awards</h2><p class="gold">${vLong(G.view)}</p><div class="lvb"><i style="width:${awBar()}%"></i></div><p class="hint">Fights, showing off, breaking things and doing something stupid all bring in viewers. Doing it in the middle of a fight brings in more.</p>${VAW.map((a,i)=>`<div class="row${i<n?'':' yet'}">${img('cup'+a[4],44)}<p><b>${a[1]}</b>${i<n?a[2]+'<br>':''}${a[0]} million: ${a[3]}</p></div>`).join('')}<button id="close" class="go" data-top="1">Back to the bag</button>`);$('close').onclick=()=>{SFX.tap();toBag(y)()}}
MOVES.push(['cup2','Viewer awards','Pull in enough viewers and you win an award. Each one comes with a prize, and most of the prizes are for good. The list is in your bag.']);
