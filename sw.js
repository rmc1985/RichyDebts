self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  // No guardar en caché las respuestas de Supabase (datos del usuario); solo la app y la librería
  const u = new URL(e.request.url);
  if (u.origin !== location.origin && u.hostname !== 'cdn.jsdelivr.net') return;
  e.respondWith(
    fetch(e.request).then(r => {
      const copia = r.clone();
      caches.open('v1').then(c => c.put(e.request, copia));
      return r;
    }).catch(() => caches.match(e.request))
  );
});
