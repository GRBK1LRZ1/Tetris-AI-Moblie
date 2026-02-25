const CACHE_NAME = 'tetris-ai-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  // Add your icon paths here once you have them
  // './icon-192.png',
  // './icon-512.png'
];

// Install the Service Worker and cache the files
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
});

// Serve the files from cache when offline
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});