const C = 'jawab-v7';
const F = ['./', 'index.html', 'style.css', 'app.js', 'bank.js', 'net.js', 'riddles.js', 'manifest.json', 'icon-192.png', 'icon-512.png', 'logo-256.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(F)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (u.pathname.endsWith('/') || u.pathname.endsWith('index.html')) {
    e.respondWith(fetch(e.request).then(r => { const c2 = r.clone(); caches.open(C).then(c => c.put(e.request, c2)); return r }).catch(() => caches.match(e.request).then(r => r || caches.match('index.html'))));
    return;
  }
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(r2 => { const c3 = r2.clone(); caches.open(C).then(c => c.put(e.request, c3)); return r2 }).catch(() => r)));
});
