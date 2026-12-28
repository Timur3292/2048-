const CACHE_NAME = 'games-portal-v21';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon2.png',
  './2048.html',
  './minesweeper.html',
  './blockgrid.html',
  './memory.html',
  './connect4.html',
  './dots.html',
  './snake.html',
  './ultimatettt.html',
  './ballsort.html',
  './reversi.html',
  './dropmerge.html',
  './simon.html',
  './mell_head.png',
  './mell_food.png',
  './mell_bg.jpg',
  './mell_win.png'
];

self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(cached => cached || fetch(event.request))
  );
});
