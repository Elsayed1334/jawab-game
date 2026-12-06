const C='jawab-v2',F=['./','index.html','style.css','app.js','riddles.js','manifest.json','icon-192.png','icon-512.png','logo-256.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener('fetch',e=>e.respondWith(fetch(e.request).catch(()=>caches.match(e.request))));
