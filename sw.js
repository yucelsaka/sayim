// PRATİKON sayım bildirimi
// sayfa telefonda saklanır, internet yokken de açılır
var DEPO = 'pratikon-1', DOSYA = ['./', 'icon-192.png', 'manifest.json', 'manifest-ios.json'];
self.addEventListener('install', function (e) { self.skipWaiting(); e.waitUntil(caches.open(DEPO).then(function (d) { return d.addAll(DOSYA); })); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  var r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== self.location.origin) return;
  var ana = r.mode === 'navigate', ad = ana ? './' : r;          // kişisel bağlantı depoya yazılmaz
  var ag = fetch(r).then(function (c) {
    if (c.ok) { var k = c.clone(); e.waitUntil(caches.open(DEPO).then(function (d) { return d.put(ana ? './' : u.pathname, k); })); }
    return c;
  });
  var bekle = new Promise(function (t) { setTimeout(t, 4000); });
  e.respondWith(Promise.race([ag, bekle]).catch(function () {}).then(function (c) {
    return c && c.ok ? c : caches.match(ana ? './' : u.pathname).then(function (s) { return s || c || ag; });
  }));
});
self.addEventListener('push', function (e) {
  var d = {}; try { d = e.data.json(); } catch (x) {}
  e.waitUntil(self.registration.showNotification(d.b || 'Sayım zamanı', {
    body: d.m || 'Saymak için dokun.', icon: 'icon-192.png', tag: d.g || 'sayim', renotify: true, vibrate: [300, 150, 300], lang: 'tr'
  }));
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (l) {
    return l.length ? l[0].focus() : self.clients.openWindow('./');
  }));
});
