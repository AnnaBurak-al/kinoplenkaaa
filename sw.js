const CACHE_NAME = 'kinoplenka-v1';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './catalog.html',
  './reviews.html',
  './style.css',
  './manifest.json',
  './hap.jpg',
  './img1.jpg',
  './img2.jpg',
  './img3.jpg',
  './img4.jpg',
  './img5.jpg',
  './img6.jpg',
  './img7.jpg',
  './img8.jpg',
  './img9.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keyList) => {
      return Promise.all(keyList.map((key) => {
        if (key !== CACHE_NAME) {
          return caches.delete(key);
        }
      }));
    })
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});