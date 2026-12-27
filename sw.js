// Bump this number with every update so phones pick up the new version
const V='gdj-34',FILES=['./','index.html','manifest.webmanifest','joel-180.png','joel-192.png','joel-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('gdj-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
/* newest page when online, saved page when not */
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;const nav=e.request.mode==='navigate';e.respondWith(nav?fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(k=>k.put('index.html',c))}return r}).catch(()=>caches.match('index.html')):caches.match(e.request).then(r=>r||fetch(e.request)))});
