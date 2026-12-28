const CACHE_NAME = 'games-portal-v15';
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
  './simon.html'
];


self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
  );
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  e.respondWith(
    fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE_NAME).then(cache => cache.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request))
  );
});
