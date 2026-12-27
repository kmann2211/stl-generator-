const CACHE = 'stlgen-a9ebb7d6';
const FILES = ["./", "app.js", "barlow-condensed-600.woff", "helvetiker_bold.typeface.json", "helvetiker_regular.typeface.json", "icon-180.png", "icon-192.png", "icon-512.png", "index.html", "inter-latin-400-normal.woff2", "inter-latin-500-normal.woff2", "inter-latin-600-normal.woff2", "manifest.webmanifest", "optimer_bold.typeface.json", "oswald-500.woff", "space-grotesk-latin-600-normal.woff2"];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((r) => r || fetch(e.request).catch(() => caches.match('./'))));
});
