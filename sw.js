// P-341 (user 11-30 「不让他们登录旧系统」): the old page 1.9.52.4 is closed — this worker replaces its worker, drops the old
// page's caches (inbound-scan-v… before 1.9.54) and serves only the notice. Kept: inbound-scan-keep (device key backup) and
// beta's caches. Undo: revert this commit (the old files come back with the next deploy).
var CACHE = 'inbound-scan-stopped-1';
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(['./', 'index.html']); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE && k !== 'inbound-scan-keep' && k.indexOf('1.9.54') < 0; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  var u = new URL(e.request.url);
  if (u.origin !== location.origin || u.pathname.indexOf('/beta/') >= 0) return;
  if (e.request.mode === 'navigate') e.respondWith(fetch(e.request).catch(function () { return caches.match('index.html'); }));
});
