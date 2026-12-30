// The page from the network, and from the last visit when there is none (so the installed app opens offline too)
const NAME='vitaports',SHELL=['./','ports.json','manifest.webmanifest','icon-192.png','fonts/rounded-500.ttf','fonts/rounded-800.ttf'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(NAME).then(c=>c.addAll(SHELL)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 const key=u.origin+u.pathname;
 if(/\.(ttf|png)$/.test(u.pathname)){e.respondWith(caches.match(key).then(r=>r||fetch(e.request)));return}
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(NAME).then(s=>s.put(key,c)))}return r}).catch(()=>caches.match(key).then(r=>r||Response.error())))});
