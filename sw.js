// Splintergate Service Worker: Seiten zuerst aus dem Netz, Dateien zuerst aus dem Speicher
const CACHE = 'splintergate-v0.9.0';
const FILES = [
 "./",
 "./index.html",
 "./manifest.json?v=1",
 "./apple-touch-icon.png?v=1",
 "./icon-192.png?v=1",
 "./icon-512.png?v=1",
 "./icon-maskable-512.png?v=1",
 "./filz.jpg",
 "./holz.jpg",
 "./ht-arme.jpg",
 "./ht-bauch.jpg",
 "./ht-beine.jpg",
 "./ht-brust.jpg",
 "./ht-ruecken.jpg",
 "./ht-schultern.jpg",
 "./lager-hg.jpg",
 "./lg-a1.webp",
 "./lg-d1.webp",
 "./lg-h1.webp",
 "./lg-r1.webp",
 "./lg-s1.webp",
 "./lg-t1.webp",
 "./k1-01.jpg",
 "./k1-02.jpg",
 "./k1-03.jpg",
 "./k1-04.jpg",
 "./k1-05.jpg",
 "./k1-06.jpg",
 "./k1-07.jpg",
 "./k1-08.jpg",
 "./k1-09.jpg",
 "./k1-10.jpg",
 "./k1-11.jpg",
 "./k1-12.jpg",
 "./k1-13.jpg",
 "./k1-14.jpg",
 "./k1-15.jpg",
 "./k1-16.jpg",
 "./k2-01.jpg",
 "./k2-02.jpg",
 "./k2-03.jpg",
 "./k2-04.jpg",
 "./k2-05.jpg",
 "./k2-06.jpg",
 "./k2-07.jpg",
 "./k2-08.jpg",
 "./k2-09.jpg",
 "./k2-10.jpg",
 "./k2-11.jpg",
 "./k2-12.jpg",
 "./k2-13.jpg",
 "./k2-14.jpg",
 "./k2-15.jpg",
 "./k2-16.jpg",
 "./rajdhani-400.woff2",
 "./rajdhani-600.woff2",
 "./rajdhani-700.woff2",
 "./sh1.jpg",
 "./sh2.jpg",
 "./sh3.jpg",
 "./sh4.jpg",
 "./sh5.jpg",
 "./sh6.jpg",
 "./sh7.jpg",
 "./sh8.jpg",
 "./sh9.jpg",
 "./wirbel.jpg"
];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => Promise.all(FILES.map(f => c.add(f).catch(() => {})))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  if (r.mode === 'navigate' || r.destination === 'document') {
    e.respondWith(fetch(r).then(res => { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); return res; }).catch(() => caches.match(r).then(m => m || caches.match('./index.html'))));
    return;
  }
  e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); return res; })));
});
