/**
 * Keshavi Tutorial Service Worker
 * Enables offline support and caches essential assets
 */

const CACHE_NAME = 'keshavi-v11';
const URLS_TO_CACHE = [
  'pages/index.html',
  'pages/about.html',
  'pages/courses.html',
  'pages/faculty.html',
  'pages/gallery.html',
  'pages/contact.html',
  'styles.css',
  'script.js',
  'images/logo.png',
  'images/logo-pwa-180.png',
  'images/logo-pwa-192.png',
  'images/logo-pwa-512.png',
  'images/insta-logo.png',
  'images/x-logo.png',
  'images/facebook-logo.png',
  'images/yt-logo.png',
  'manifest.json'
];

// Install event: cache essential resources
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      const results = await Promise.allSettled(URLS_TO_CACHE.map((url) => cache.add(url)));
      const failed = results
        .map((result, index) => ({ result, url: URLS_TO_CACHE[index] }))
        .filter((entry) => entry.result.status === 'rejected')
        .map((entry) => entry.url);

      if (failed.length) {
        console.warn('Failed to precache:', failed);
      }

      // Keep install strict for the offline shell.
      if (failed.includes('pages/index.html')) {
        throw new Error('Failed to precache pages/index.html');
      }
    })
  );
  self.skipWaiting();
});

// Activate event: clean up old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Fetch strategy:
// - HTML/navigation: network-first (prevents stale pages after normal refresh)
// - Assets: cache-first with network fallback
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const acceptsHtml = request.headers.get('accept')?.includes('text/html');
  const isDocument = request.mode === 'navigate' || acceptsHtml;
  const isCriticalAsset = request.destination === 'style' || request.destination === 'script';
  const isImageAsset = request.destination === 'image';

  // Only cache GET requests
  if (request.method !== 'GET') {
    return;
  }

  if (isDocument) {
    event.respondWith(
      fetch(new Request(request, { cache: 'no-store' }))
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const responseToCache = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(request, responseToCache);
            });
          }
          return networkResponse;
        })
        .catch(() => caches.match(request).then((cached) => cached || caches.match('pages/index.html')))
    );
    return;
  }

  // Keep CSS/JS fresh so reload does not revert UI changes.
  if (isCriticalAsset) {
    event.respondWith(
      fetch(new Request(request, { cache: 'no-store' }))
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const responseToCache = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(request, responseToCache);
            });
          }
          return networkResponse;
        })
        .catch(() => caches.match(request))
    );
    return;
  }

  // Keep images updated while still supporting offline fallback.
  if (isImageAsset) {
    event.respondWith(
      fetch(new Request(request, { cache: 'no-store' }))
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const responseToCache = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(request, responseToCache);
            });
          }
          return networkResponse;
        })
        .catch(() => caches.match(request))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((response) => {
      if (response) {
        return response;
      }

      return fetch(request).then((response) => {
        // Don't cache non-successful responses
        if (!response || response.status !== 200 || response.type === 'error') {
          return response;
        }

        // Clone the response before caching
        const responseToCache = response.clone();
        caches.open(CACHE_NAME).then((cache) => {
          cache.put(request, responseToCache);
        });

        return response;
      });
    }).catch(() => {
      // Return offline page if both cache and network fail
      return caches.match('pages/index.html');
    })
  );
});

// Handle messages from clients
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});
