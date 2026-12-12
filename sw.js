// Offline-Cache: erst Netz (damit Updates sofort ankommen), sonst gespeicherte Version.
const CACHE = 'scarecrow-v22';
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./', 'index.html', 'manifest.webmanifest', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png', 'sprites/scarecrow.webp', 'sprites/crow.webp','sprites/raven.webp','sprites/king.webp','sprites/bear.webp','sprites/fly.webp','sprites/hedge.webp','sprites/pumpkin.webp'])));
  self.skipWaiting();
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(r => {
      const copy = r.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return r;
    }).catch(() => caches.match(e.request).then(r => r || caches.match('index.html')))
  );
});
