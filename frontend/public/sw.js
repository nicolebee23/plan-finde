// Service worker for basic offline caching
// Cache first approach for assets, fallback to network for API
const CACHE_NAME = 'plan-finde-cache-v1';
const ASSETS = [
  '/',
  '/index.html',
  '/favicon.ico',
  '/src/styles/global.css',
  '/src/components/Header.jsx',
  // add other static paths as needed
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(ASSETS);
    })
  );
});

self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (url.origin === location.origin) {
    event.respondWith(
      caches.match(event.request).then(resp => {
        return resp || fetch(event.request);
      })
    );
  }
});
