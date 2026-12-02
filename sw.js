/**
 * TDS Training Portal Service Worker
 * Version 2.0 - Network-First for HTML/JS/CSS so pushed updates reach staff immediately,
 * with offline cache fallback and resilient install.
 */
const CACHE_NAME = 'tds-portal-cache-v4';

// Same-origin core app shell files only (never fail SW install due to third-party CDN hiccups)
const CORE_SHELL_URLS = [
  '/',
  '/index.html',
  '/styles.css',
  '/auth.js',
  '/navigation.js',
  '/footer.js',
  '/module-navigation.js',
  '/progress.js',
  '/search-index.js',
  '/checklist.js',
  '/scripts-helper.js',
  '/quiz-data.js',
  '/module-quiz.js',
  '/quiz-engine.js',
  '/manifest.json',
  '/tds_training_portal_logo.png',
  '/tds-white-w-outline-blk-small.png',
  '/sales/sales_index.html',
  '/shop/shop_index.html',
  '/checklists/checklist_index.html',
  '/icons/apple-touch-icon.png',
  '/icons/favicon-96x96.png',
  '/icons/icon-192x192.png',
  '/icons/icon-512x512.png',
  '/icons/favicon.ico'
];

self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      // Cache each file individually so one missing asset never aborts installation
      return Promise.allSettled(
        CORE_SHELL_URLS.map(url =>
          cache.add(new Request(url, { cache: 'reload' })).catch(() => {})
        )
      );
    })
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames
          .filter(name => name !== CACHE_NAME)
          .map(name => caches.delete(name))
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const { request } = event;

  // Only handle GET requests
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  const isSameOrigin = url.origin === self.location.origin;

  // Skip cross-origin requests from SW interception to avoid CORS/opaque caching issues
  if (!isSameOrigin) return;

  const isDocumentOrCode =
    request.mode === 'navigate' ||
    url.pathname.endsWith('.html') ||
    url.pathname.endsWith('.js') ||
    url.pathname.endsWith('.css') ||
    url.pathname === '/';

  if (isDocumentOrCode) {
    // Network-First for HTML, JS, CSS: staff always get the latest SOPs & code when online,
    // and seamlessly fall back to cached versions when offline in the shop.
    event.respondWith(
      fetch(request)
        .then(networkResponse => {
          if (networkResponse && networkResponse.status === 200) {
            const copy = networkResponse.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
          }
          return networkResponse;
        })
        .catch(() => caches.match(request).then(cached => cached || caches.match('/index.html')))
    );
    return;
  }

  // Stale-While-Revalidate for images, icons, and manifest
  event.respondWith(
    caches.match(request).then(cached => {
      const networkFetch = fetch(request)
        .then(networkResponse => {
          if (networkResponse && networkResponse.status === 200) {
            const copy = networkResponse.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
          }
          return networkResponse;
        })
        .catch(() => cached);

      return cached || networkFetch;
    })
  );
});
