/* ---------- go ---------- */
$('thumb').onclick=()=>{wake();SFX.tap();steer(document.body.classList.contains('rsteer')?'left':'right')};{const v=store.get('thumb');if(v)steer(v)}mute(!!store.get('mute'));rest();size();title();requestAnimationFrame(frame);
