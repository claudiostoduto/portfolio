// Il vecchio tema installava un service worker nel browser dei visitatori.
// Questo file lo rimuove e svuota la sua cache: va lasciato a questo indirizzo.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.map((key) => caches.delete(key))))
      .then(() => self.registration.unregister())
  );
});
