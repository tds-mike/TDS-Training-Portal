const CACHE_NAME = 'tds-portal-cache-v1';
// This list includes the core files needed for the app to load offline.
// Other pages will be cached as the user visits them.
const URLS_TO_CACHE = [
  '/',
  '/index.html',
  '/navigation.js',
  '/auth.js',
  '/footer.js',
  '/module-navigation.js',
  '/tds_training_portal_logo.png',
  '/sales/sales_index.html',
  '/shop/shop_index.html',
  // PWA assets
  '/manifest.json',
  '/icons/apple-touch-icon.png',
  '/icons/favicon-96x96.png',
  '/icons/icon-192x192.png',
  '/icons/icon-512x512.png',
  '/icons/favicon.ico',
  // External assets
  'https://cdn.tailwindcss.com',
  'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css'
];

// Installs the service worker and caches the core app shell files.
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache');
        // AddAll can fail if one of the resources fails to fetch.
        // For production, you might want a more robust error handling here.
        return cache.addAll(URLS_TO_CACHE);
      })
  );
});

// Intercepts fetch requests and serves from cache if available (Cache First strategy).
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Cache hit - return response
        if (response) {
          return response;
        }

        // Not in cache - fetch from network, then cache it for next time.
        return fetch(event.request).then(
          response => {
            // Check if we received a valid response
            if (!response || response.status !== 200 || response.type !== 'basic') {
              return response;
            }

            // IMPORTANT: Clone the response. A response is a stream
            // and because we want the browser to consume the response
            // as well as the cache consuming the response, we need
            // to clone it so we have two streams.
            const responseToCache = response.clone();

            caches.open(CACHE_NAME)
              .then(cache => {
                cache.put(event.request, responseToCache);
              });

            return response;
          }
        );
      })
  );
});

// Cleans up old caches when a new service worker is activated.
self.addEventListener('activate', event => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

