const CACHE_NAME = 'gestorpro-cache-v19';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './catalogo.html',
  './styles.css',
  './manifest.json',
  './icono-192.png',
  './icono-512.png',
  './qr-pago-movil.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS_TO_CACHE))
      .catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);

  // Navegación HTML: Network-first para evitar versiones desactualizadas en GitHub Pages, con respaldo offline
  if (event.request.mode === 'navigate' || url.pathname.endsWith('.html')) {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        try {
          const networkResponse = await fetch(event.request);
          if (networkResponse && networkResponse.ok) {
            cache.put(event.request, networkResponse.clone());
          }
          return networkResponse;
        } catch (_) {
          const cached = await cache.match(event.request, { ignoreSearch: true });
          return cached || (await cache.match('./index.html'));
        }
      })
    );
    return;
  }

  // Archivos estáticos propios: Stale-while-revalidate
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const cached = await cache.match(event.request, { ignoreSearch: true });
        const networkPromise = fetch(event.request)
          .then((response) => {
            if (response && response.ok) {
              cache.put(event.request, response.clone());
            }
            return response;
          })
          .catch(() => null);

        return cached || (await networkPromise) || new Response('', { status: 404 });
      })
    );
    return;
  }

  // Librerías externas CDN (Chart.js, html5-qrcode, Tailwind)
  if (url.hostname.includes('cdn.') || url.hostname.includes('unpkg.com')) {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const cached = await cache.match(event.request);
        if (cached) return cached;
        try {
          const response = await fetch(event.request);
          if (response && response.ok) {
            cache.put(event.request, response.clone());
          }
          return response;
        } catch (_) {
          return new Response('', { status: 408 });
        }
      })
    );
  }
});
