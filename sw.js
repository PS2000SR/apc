// APC – Offline-Speicher (eigener Cache-Name, löscht nur Caches der richtigen App). Neue Versionen werden beim Start geholt (Netz zuerst), offline gilt die zuletzt geladene Version.
const CACHE = 'apc-v45';
const CORE = ['./', './index.html', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png', './pdf-lib.min.js', './avatar3d.js', './sync.js', './rescue.js', './img/intro.jpg', './img/fortschritt.jpg', './img/trainings.jpg', './three/three.module.min.js', './three/addons/OrbitControls.js', './three/addons/RoundedBoxGeometry.js', './three/addons/RoomEnvironment.js'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k.startsWith('apc-')).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  e.respondWith(fetch(req, { cache: 'no-cache' }).then(res => {
    if (res && (res.ok || res.type === 'opaque')) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  }).catch(() => caches.match(req).then(r => r || caches.match('./index.html'))));
});
