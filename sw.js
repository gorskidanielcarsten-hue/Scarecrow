// Offline-Cache: erst Netz (damit Updates sofort ankommen), sonst gespeicherte Version.
const CACHE = 'scarecrow-v149';
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./', 'index.html', 'manifest.webmanifest', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png', 'sprites/scarecrow.webp', 'sprites/crow.webp','sprites/raven.webp','sprites/king.webp','sprites/bear.webp','sprites/fly.webp','sprites/hedge.webp','sprites/pumpkin.webp','sprites/farm.webp','sprites/trees.webp','sprites/bgtrees.webp','sprites/start.webp','sprites/ground.webp','sprites/soil.webp','sprites/hof.webp','sprites/feld.webp','sprites/sky.webp','sprites/zone2.webp','sprites/zone3.webp','sprites/clouds.webp','sprites/cave.webp','sprites/hoehle.webp','sprites/bauer.webp','sprites/veg.webp','sprites/muehle.webp','sprites/mwall.webp','sprites/arena.webp','sprites/fx.webp','sprites/flames.webp','sprites/huhn.webp','sprites/keat.webp','sprites/kuerbis.webp', 'sprites/zonen.webp','sprites/zonen2.webp','sprites/kfx.webp','sprites/kroom.webp','sprites/ckcrow.webp','sprites/panoA.webp','sprites/panoF.webp','sprites/hofsky.webp','sprites/hofgrass.webp','sprites/hofsoil.webp','sprites/hofprops.webp','sprites/hoffx.webp','sprites/hoffg.webp','sprites/horses.webp', 'sprites/scare.webp', 'sprites/kfin.webp', 'sprites/end_good.webp', 'sprites/end_bad.webp'])));
  self.skipWaiting();
});
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    // no-cache: beim Server nachfragen statt die 10-Minuten-Kopie des Browsers zu nehmen
    fetch(e.request, { cache: 'no-cache' }).then(r => {
      const copy = r.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return r;
    }).catch(() => caches.match(e.request).then(r => r || caches.match('index.html')))
  );
});
