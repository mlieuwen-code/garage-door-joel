/* ---------- balance: every piece of gear is set against a target for its floor, its rarity and its slot ----------
   weapons: damage a second. longer reach, stealing health, jumping and going through things all cost some of it.
   shooting is safer, so once you count the refill it comes out at about two thirds of swinging
   early on, and closer to four fifths deep down, where the rooms fill up faster */
const FLOORED=g=>g.f===99?3:(g.f||1);
function setWeapon(g){const f=FLOORED(g);let t=26*(1+.28*(f-1))*(1+.16*g.q);if(g.shot)t*=(g.pierce?1.15:1.2)+Math.max(0,Math.min(6,f-4))*.07;else t*=Math.sqrt(24/(g.reach||19));if(g.zap)t*=.85;if(g.leech)t*=.9;const d=t*g.rate;g.dmg=d<12?Math.round(d*2)/2:Math.round(d)}
for(const g of GEAR)if(g.s==='weapon'&&g.i!=='bar')setWeapon(g);
/* hats, boots and pockets */
const WORN={cone:{hp:15},duck:{hp:10},slipper:{sp:10},hay:{goat:.45},lamp:{hp:28},ghat:{hp:45,crit:.1,dmg:2},blades:{sp:30,dash:.35},basket:{hp:40},card:{dmg:6,crit:.2},phones:{hp:50},lanyard:{crit:.15,dmg:2},loafers:{def:2},wig:{hp:60},star:{dmg:10,goat:.4},boxhat:{hp:60},crocs:{def:4}};
for(const g of GEAR)if(WORN[g.i])Object.assign(g,WORN[g.i]);
