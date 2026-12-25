// PRATİKON sayım bildirimi
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('push', function (e) {
  var d = {}; try { d = e.data.json(); } catch (x) {}
  e.waitUntil(self.registration.showNotification(d.b || 'Sayım zamanı', {
    body: d.m || 'Saymak için dokun.', icon: 'icon-192.png', tag: 'sayim', renotify: true, vibrate: [300, 150, 300], lang: 'tr'
  }));
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (l) {
    return l.length ? l[0].focus() : self.clients.openWindow('./');
  }));
});
