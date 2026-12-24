const C = 'ukulele', F = ['./', 'icon.svg', 'manifest.webmanifest', 'voice/index.json'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(F))); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  // записи голосу незмінні: у назві файлу є його відбиток
  if (e.request.url.endsWith('.bin')) { e.respondWith(caches.open(C).then(c => c.match(e.request).then(m => m || fetch(e.request).then(r => { if (r.ok) e.waitUntil(c.put(e.request, r.clone())); return r; })))); return; }
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); e.waitUntil(caches.open(C).then(c => c.put(e.request, k))); } return r; }, () => caches.match(e.request, { ignoreSearch: true }).then(r => r || Response.error())));
});
