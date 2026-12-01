/* Little Farm service worker: shows push notifications and opens the right page when tapped.
   No offline caching of data: pages always load fresh so nobody sees old information. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('push', (e) => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch (x) { d = { body: e.data ? e.data.text() : '' }; }
  const scope = self.registration.scope;
  e.waitUntil(self.registration.showNotification(d.title || 'Little Farm', {
    body: d.body || '', icon: scope + 'icons/icon-192.png', badge: scope + 'icons/badge-72.png', tag: d.tag || undefined, renotify: !!d.tag,
    data: { url: d.url || scope }, requireInteraction: !!d.urgent
  }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || self.registration.scope;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) { if (c.url.split('#')[0] === url.split('#')[0] && 'focus' in c) return c.focus(); }
    return self.clients.openWindow(url);
  }));
});
