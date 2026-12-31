/* ---------- off the air: the warehouse has its cameras off, and floor 13 never had any. so nobody's watching, except the goat ---------- */
const offAir=()=>!!G&&!G.ot&&(FL()===8||FL()===13);
/* what would have been viewers is kept on tape and shown on the next floor, so he doesn't lose out */
const addViewA=addView;addView=function(n){if(offAir()&&!range){G.tape=(G.tape||0)+n;G.tapeF=FL();return}const t=G.tape;if(t>0&&!range&&mode==='play'){G.tape=0;SFX.level();word(p.x,p.y-36,'BACK ON THE AIR','#ff5fa8');queue.push({t:G.tapeF===13?'I could not see any of that last floor. Dustin filmed it on his phone. It is mostly his thumb. They LOVE it.':'We are back ON THE AIR! The goat remembered everything, so I have acted out the whole warehouse. With voices. They LOVE it.'});n+=t}addViewA(n)};
const fanA=fan;fan=function(t,f){if(!offAir())fanA(t,f)};
const giftUIA=giftUI;giftUI=function(){giftUIA();if(offAir())$('gbar').style.width='0'};
/* Brenda doesn't talk about ratings when there aren't any */
const QUIET=['That was very good. I wish somebody had seen it.','No cameras, Joel. You may scratch.','I keep going to say something about the ratings. There are no ratings.','It is just us. It is quite nice.','The goat gives that a seven.'];
const barkA=bark;const STATIC=['*kssht* J-el? Was that g-od? It s-unded good.','I can only h-ar you. Pl-ase keep making n-ises.','*kssht* If that was y-u, well d-ne. If it w-sn\'t, r-n.'];
bark=function(t,...a){return barkA(offAir()&&/viewer|rating|watching|audience|television|sponsor|on air|content|camera|\bad\b/i.test(t)?pick(FL()===8?QUIET:STATIC):t,...a)};
