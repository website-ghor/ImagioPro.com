const C='imagio-v2';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','content.json','manifest.webmanifest','icon-192.png','https://cdn.jsdelivr.net/npm/exifr@7.1.3/dist/full.umd.js'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('imagio-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.pathname.includes('admin')||u.hostname==='api.github.com')return;
e.respondWith(fetch(r).then(s=>{if(s.ok){const y=s.clone();caches.open(C).then(c=>c.put(r,y))}return s}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||Response.error())))});
