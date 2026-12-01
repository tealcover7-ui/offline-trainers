// Offline cache for Head Sums. The cache name changes with every new build of the page.
const CACHE = 'head-sums-b00746de52';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('head-sums-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
// the saved copy first, so it opens with no signal; a fresh copy is fetched in the background when there is one
self.addEventListener('fetch', e => { if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => { const net = fetch(e.request).then(r => { if (r.ok) caches.open(CACHE).then(c => c.put(e.request, r.clone())); return r.clone(); }).catch(() => hit); return hit || net; })); });
