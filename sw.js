const CACHE = 'safety-compass-v10';
const ASSETS = [
  './',
  './index.html',
  './en.html',
  './ar.html',
  './manifest.json',
  './config.js',
  './evidence.js',
  './regional.js',
  './support.js',
  './reports.js',
  './monitor.html',
  './brand.css',
  './brand.js',
  './map-data.js',
  './map.js',
  './ehrf-logo.png',
  './ui.js',
  'https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@3.0.0/dist/tabler-icons.min.css',
  'https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@400;500;600;700;800;900&family=Inter:wght@400;500;600;700;800&display=swap'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c => {
      // Cache local files strictly, external with fallback
      return Promise.allSettled(ASSETS.map(url => c.add(url).catch(() => {})));
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  // Network-first for Eurostat API (live data), cache-first for everything else
  if (e.request.url.includes('eurostat') || e.request.url.includes('/data/') || e.request.url.includes('evidence.js') || e.request.url.includes('config.js')) {
    e.respondWith(
      fetch(e.request)
        .then(r => {
          const clone = r.clone();
          caches.open(CACHE).then(c => c.put(e.request, clone));
          return r;
        })
        .catch(() => caches.match(e.request))
    );
    return;
  }
  e.respondWith(
    caches.match(e.request).then(cached => {
      if (cached) return cached;
      return fetch(e.request).then(r => {
        if (!r || r.status !== 200 || r.type === 'opaque') return r;
        const clone = r.clone();
        caches.open(CACHE).then(c => c.put(e.request, clone));
        return r;
      }).catch(() => cached);
    })
  );
});
