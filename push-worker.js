importScripts('./js/morning.js');

self.addEventListener('push', (event) => {
  let message;
  try {
    message = event.data?.json();
  } catch {
    return;
  }
  if (message?.kind !== 'morning') return;
  event.waitUntil(
    (async () => {
      const scope = self.registration.scope;
      const summary = await morningStore(scope).catch(() => null);
      await self.registration.showNotification('보카랩 · 오늘의 영어', {
        body: morningMessage(summary),
        tag: 'morning-english:' + scope,
        icon: new URL('icon-192.png', scope).href,
      });
    })()
  );
});

self.addEventListener('notificationclick', (event) => {
  const scope = self.registration.scope;
  if (!['morning-preview', 'morning-english:' + scope].includes(event.notification.tag)) return;
  event.notification.close();
  event.waitUntil(
    (async () => {
      const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
      const current = windows.find((client) => client.url.startsWith(scope));
      if (!current) return self.clients.openWindow(scope);
      await current.focus();
      current.postMessage({ kind: 'show-morning' });
    })()
  );
});
