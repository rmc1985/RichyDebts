self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(r => {
      const copia = r.clone();
      caches.open('v1').then(c => c.put(e.request, copia));
      return r;
    }).catch(() => caches.match(e.request))
  );
});
