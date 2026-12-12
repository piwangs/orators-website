const CACHE_NAME = 'orators-cache-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/style.css',
  '/about.html',
  '/programs.html',
  '/profiles.html',
  '/team.html',
  '/booking.html'
];

// Install the service worker and cache core files
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        return cache.addAll(urlsToCache);
      })
  );
});

// Serve cached files when offline
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        if (response) {
          return response;
        }
        return fetch(event.request);
      })
  );
});