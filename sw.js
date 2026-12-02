// Splintergate Service Worker: Seiten zuerst aus dem Netz, Dateien zuerst aus dem Speicher
const CACHE = 'splintergate-v0.7.0';
const FILES = [
 "./",
 "./index.html",
 "./manifest.json?v=1",
 "./apple-touch-icon.png?v=1",
 "./icon-192.png?v=1",
 "./icon-512.png?v=1",
 "./icon-maskable-512.png?v=1",
 "./fonts/rajdhani-400.woff2",
 "./fonts/rajdhani-600.woff2",
 "./fonts/rajdhani-700.woff2",
 "./tisch/filz.jpg",
 "./tisch/holz.jpg",
 "./tor/wirbel.jpg",
 "./karten/ht-arme.jpg",
 "./karten/ht-bauch.jpg",
 "./karten/ht-beine.jpg",
 "./karten/ht-brust.jpg",
 "./karten/ht-ruecken.jpg",
 "./karten/ht-schultern.jpg",
 "./karten/k1-01.jpg",
 "./karten/k1-02.jpg",
 "./karten/k1-03.jpg",
 "./karten/k1-04.jpg",
 "./karten/k1-05.jpg",
 "./karten/k1-06.jpg",
 "./karten/k1-07.jpg",
 "./karten/k1-08.jpg",
 "./karten/k1-09.jpg",
 "./karten/k1-10.jpg",
 "./karten/k1-11.jpg",
 "./karten/k1-12.jpg",
 "./karten/k1-13.jpg",
 "./karten/k1-14.jpg",
 "./karten/k1-15.jpg",
 "./karten/k1-16.jpg",
 "./karten/k2-01.jpg",
 "./karten/k2-02.jpg",
 "./karten/k2-03.jpg",
 "./karten/k2-04.jpg",
 "./karten/k2-05.jpg",
 "./karten/k2-06.jpg",
 "./karten/k2-07.jpg",
 "./karten/k2-08.jpg",
 "./karten/k2-09.jpg",
 "./karten/k2-10.jpg",
 "./karten/k2-11.jpg",
 "./karten/k2-12.jpg",
 "./karten/k2-13.jpg",
 "./karten/k2-14.jpg",
 "./karten/k2-15.jpg",
 "./karten/k2-16.jpg",
 "./karten/sh1.jpg",
 "./karten/sh2.jpg",
 "./karten/sh3.jpg",
 "./karten/sh4.jpg",
 "./karten/sh5.jpg",
 "./karten/sh6.jpg",
 "./karten/sh7.jpg",
 "./karten/sh8.jpg",
 "./karten/sh9.jpg"
];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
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
