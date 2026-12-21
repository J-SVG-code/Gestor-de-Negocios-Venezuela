const CACHE_NAME = 'gestorpro-cache-v24';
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

  // Nunca cachear llamadas a la API de IA / Vercel ni Firestore en vivo
  if (url.hostname.includes('vercel.app') || url.hostname.includes('firestore.googleapis.com') || url.hostname.includes('identitytoolkit.googleapis.com')) {
    return;
  }

  // Navegación HTML (index.html, catalogo.html): Stale-while-revalidate para apertura instantánea con o sin internet
  if (event.request.mode === 'navigate' || url.pathname.endsWith('.html')) {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const cached = await cache.match(event.request, { ignoreSearch: true })
          || (url.pathname.includes('catalogo') ? await cache.match('./catalogo.html') : await cache.match('./index.html'));
        const networkPromise = fetch(event.request)
          .then((response) => {
            if (response && response.ok) {
              cache.put(event.request, response.clone());
            }
            return response;
          })
          .catch(() => null);

        return cached || (await networkPromise) || new Response('Sin conexión', { status: 503 });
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

  // Librerías externas CDN + Firebase JS SDK (www.gstatic.com): Cache-first + actualización en segundo plano
  if (
    url.hostname.includes('cdn.') ||
    url.hostname.includes('unpkg.com') ||
    url.hostname === 'www.gstatic.com'
  ) {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const cached = await cache.match(event.request);
        const networkPromise = fetch(event.request)
          .then((response) => {
            if (response && response.ok) {
              cache.put(event.request, response.clone());
            }
            return response;
          })
          .catch(() => null);

        return cached || (await networkPromise) || new Response('', { status: 408 });
      })
    );
  }
});