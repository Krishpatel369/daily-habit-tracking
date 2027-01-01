/* Offline cache. Bump VERSION when you change any file. */
const VERSION = 'habit-tracker-v45';
const SHELL = ['./', 'index.html', 'style.css', 'data.js', 'script.js', 'plan.js', 'install.js', 'assistant.js', 'assistant/ai.png', 'assistant/voice.gif', 'assistant/mic.svg', 'manifest.webmanifest',
  'favicon.svg', 'logo.svg', 'logo.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(SHELL); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
/* Network first: always show the newest files when online, fall back to the cache when offline. */
self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  e.respondWith(fetch(req, { cache: 'no-cache' }).then(function (res) {
    if (res && (res.ok || res.type === 'opaque')) { var copy = res.clone(); caches.open(VERSION).then(function (c) { c.put(req, copy); }); }
    return res;
  }).catch(function () { return caches.match(req); }));
});
