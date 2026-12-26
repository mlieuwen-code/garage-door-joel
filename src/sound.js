/* ---------- sound: everything is made live, there are no audio files ---------- */
let AC=null,OUT=null,MUS=null,NOISE=null,muted=false;
function wake(){if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return}
    OUT=AC.createGain();OUT.gain.value=muted?0:.5;OUT.connect(AC.destination);MUS=AC.createGain();MUS.gain.value=.32;MUS.connect(OUT);
    NOISE=AC.createBuffer(1,AC.sampleRate/2,AC.sampleRate);const d=NOISE.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
  if(AC.state!=='running')AC.resume().catch(()=>{})}
function mute(v){muted=v;if(OUT)OUT.gain.value=v?0:.5}
function blip(f,t=.1,f2=f,ty='square',v=.2,at=0,to){if(!AC||AC.state!=='running')return;const o=AC.createOscillator(),g=AC.createGain(),s=AC.currentTime+at;o.type=ty;o.frequency.setValueAtTime(f,s);o.frequency.exponentialRampToValueAtTime(Math.max(20,f2),s+t);g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.001,s+t);o.connect(g).connect(to||OUT);o.start(s);o.stop(s+t+.02)}
function hiss(t=.1,v=.2,fr=2000,at=0,to,ty='bandpass'){if(!AC||AC.state!=='running')return;const n=AC.createBufferSource(),g=AC.createGain(),b=AC.createBiquadFilter(),s=AC.currentTime+at;n.buffer=NOISE;b.type=ty;b.frequency.value=fr;g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.001,s+t);n.connect(b).connect(g).connect(to||OUT);n.start(s,Math.random()*.2,t+.02)}
const SFX={
 swing:()=>hiss(.09,.22,1500),shot:()=>{blip(900,.06,200,'square',.12);hiss(.05,.2,4000)},hit:()=>{blip(240,.09,90,'square',.2);hiss(.06,.25,900)},crit:()=>{blip(520,.14,120,'sawtooth',.2);hiss(.1,.3,1400)},
 die:()=>{blip(300,.25,50,'square',.18);hiss(.2,.25,600)},hurt:()=>{blip(180,.22,60,'sawtooth',.28);hiss(.1,.2,500)},roll:()=>hiss(.18,.14,700),coin:()=>{blip(990,.06,990,'square',.1);blip(1320,.14,1320,'square',.1,.06)},
 heal:()=>[523,659,784].forEach((f,i)=>blip(f,.12,f,'triangle',.24,i*.07)),smash:()=>{hiss(.18,.35,700);blip(140,.1,60,'square',.12)},gate:()=>{blip(110,.18,70,'square',.22);hiss(.14,.22,400)},open:()=>[330,440,554,660].forEach((f,i)=>blip(f,.1,f,'square',.11,i*.06)),
 cite:()=>[784,622,784,988].forEach((f,i)=>blip(f,.1,f,'square',.1,i*.08)),level:()=>[523,659,784,1047,1319].forEach((f,i)=>blip(f,.16,f,'square',.12,i*.08)),goat:()=>{for(let i=0;i<5;i++)blip(430-i*12,.06,370-i*12,'sawtooth',.13,i*.055)},
 boom:()=>{hiss(.5,.5,160,0,null,'lowpass');blip(90,.4,30,'sine',.5)},box:()=>[392,494,587,784,988,1175].forEach((f,i)=>blip(f,.22,f,'triangle',.18,i*.07)),dead:()=>[392,349,311,233,175].forEach((f,i)=>blip(f,.3,f*.96,'square',.15,i*.2)),
 tick:()=>blip(1200,.03,1200,'square',.06),tap:()=>blip(620,.04,700,'square',.07),spike:()=>hiss(.07,.12,3500),steam:()=>hiss(.3,.18,2600),no:()=>blip(150,.14,120,'square',.14),clear:()=>[392,523,659].forEach((f,i)=>blip(f,.14,f,'square',.12,i*.09))};
const chat=k=>{const p={brenda:[560,'square'],toad:[120,'sawtooth'],goat:[330,'sawtooth'],hero:[190,'square'],lord:[95,'sawtooth'],boiler:[75,'square'],kevin:[440,'sine'],chair:[55,'sawtooth'],chet:[260,'square'],director:[230,'sawtooth'],sale:[140,'square'],opener:[260,'square']}[k]||[300,'square'];blip(p[0]*(.9+Math.random()*.25),.035,p[0],p[1],.06)};
/* Tunes: each row is 16 steps of notes counted from a base note; "." is a rest */
const TUNES={
 safe:{bpm:84,base:57,lead:['7 . 9 . 12 . 9 7 . . 4 . 7 . . .','5 . 7 . 9 . 7 5 . . 2 . 4 . . .','7 . 9 . 12 . 14 16 . . 14 . 12 . . .','9 . 7 . 5 . 4 2 . . 4 . 0 . . .'],bass:['0 . . 7 . . 4 . 0 . . 7 . . 4 .','5 . . 9 . . 0 . 5 . . 9 . . 0 .','9 . . 4 . . 0 . 9 . . 4 . . 0 .','7 . . 2 . . 11 . 7 . . 2 . . 5 .'],dr:'k . . . h . . . k . . . h . . h',lt:'triangle'},
 walk:{bpm:104,base:52,lead:['. . 12 . . 15 . . 14 . . 10 . . . .','. . 12 . . 15 . 17 . . 14 . . . . .','. . 8 . . 12 . . 10 . . 7 . . . .','. . 7 . 11 . . 14 . . 11 . 7 . . .'],bass:['0 . 0 . 3 . 0 . 5 . 0 . 3 . 2 .','0 . 0 . 3 . 0 . 7 . 5 . 3 . 2 .','8 . 8 . 0 . 8 . 10 . 8 . 7 . 5 .','7 . 7 . 11 . 7 . 5 . 2 . 11 . 7 .'],dr:'k . h . s . h . k . h k s . h .',lt:'square'},
 fight:{bpm:144,base:52,lead:['12 . 12 15 . 12 . 19 . 17 . 15 14 . 15 .','12 . 12 15 . 12 . 20 . 19 . 17 15 . 14 .','8 . 8 12 . 8 . 15 . 14 . 12 10 . 12 .','11 . 14 . 17 . 14 . 19 . 17 . 14 . 11 .'],bass:['0 0 12 0 0 12 0 3 0 0 12 0 5 0 3 2','0 0 12 0 0 12 0 3 0 0 12 0 5 0 7 5','8 8 20 8 8 20 8 0 10 10 22 10 10 7 5 3','7 7 19 7 7 19 7 5 7 7 19 7 11 7 5 2'],dr:'k h s h k k s h k h s h k k s s',lt:'square'},
 boss:{bpm:158,base:50,lead:['12 13 12 . 19 . 18 . 12 13 12 . 16 . 13 .','12 13 12 . 19 . 20 . 24 . 22 . 20 19 18 .','13 . 17 . 20 . 17 . 25 . 24 . 20 . 17 .','12 . 16 . 19 . 22 . 24 . 25 . 24 22 19 16'],bass:['0 0 0 12 0 0 1 0 0 0 0 12 0 4 1 0','0 0 0 12 0 0 1 0 8 8 8 20 7 7 6 6','1 1 1 13 1 1 5 1 1 1 1 13 8 8 5 1','0 0 0 12 4 4 7 7 10 10 10 12 7 7 4 1'],dr:'k k s h k h s k k k s h k h s s',lt:'sawtooth'}};
for(const k in TUNES){const t=TUNES[k];for(const p of['lead','bass'])t[p]=t[p].map(r=>r.split(' ').map(x=>x==='.'?null:+x));t.dr=t.dr.split(' ')}
let tune='',step=0,nextAt=0,rush=1;
function play(n){if(tune===n)return;tune=n;step=0;if(AC)nextAt=AC.currentTime+.08}
setInterval(()=>{if(!AC||AC.state!=='running'||!tune||document.hidden)return;const t=TUNES[tune],sp=60/(t.bpm*rush)/4;if(nextAt<AC.currentTime-.3)nextAt=AC.currentTime+.05;
  while(nextAt<AC.currentTime+.18){const at=nextAt-AC.currentTime,b=(step>>4)%4,i=step%16,hz=n=>440*2**((n-69)/12),l=t.lead[b][i],a=t.bass[b][i],d=t.dr[i];
    if(l!==null){blip(hz(t.base+l+12),sp*1.8,hz(t.base+l+12),t.lt,t.lt==='triangle'?.3:.13,at,MUS)}if(a!==null)blip(hz(t.base+a-12),sp*1.5,hz(t.base+a-12),'triangle',.5,at,MUS);
    if(d==='k')blip(130,.1,40,'sine',.6,at,MUS);if(d==='s')hiss(.1,.32,1800,at,MUS);if(d==='h')hiss(.03,.14,7000,at,MUS);
    step++;nextAt+=sp}},60);
