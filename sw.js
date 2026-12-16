const C = 'jawab-v9';
const F = ['./', 'index.html', 'style.css', 'app.js', 'bank.js', 'net.js', 'riddles.js', 'manifest.json', 'icon-192.png', 'icon-512.png', 'logo-256.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(F)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())));
/* شبكة أولًا لكل ملفات الموقع (عشان التحديثات تظهر فورًا)، وكاش لما مفيش نت */
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { const c2 = r.clone(); caches.open(C).then(c => c.put(e.request, c2)); return r })
    .catch(() => caches.match(e.request).then(r => r || caches.match(u.pathname).then(r2 => r2 || (u.pathname.endsWith('/') ? caches.match('index.html') : undefined)))));
});
