const CACHE = 'jersohn-portfolio-v8';
const PRECACHE = [
  './',
  './index.html',
  './style.css',
  './script.js',
  './i18n.js',
  './pwa.js',
  './manifest.json',
  './icons/favicon-32.png',
  './icons/apple-touch-icon.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-512-maskable.png',
  './image/photo.png',
  './image/sms1.png',
  './image/sms2.jpg',
  './image/sms3.jpg',
  './image/hfit3.png',
  './image/hfit4.png',
  './image/hfit6.png',
  './image/w1.png',
  './image/w2.png',
  './image/w3.png',
  './doc/cv.pdf',
  './Pages/apropos.html',
  './Pages/projets.html',
  './Pages/cv.html',
  './Pages/contact.html',
  './Pages/projet_hakuna.html',
  './Pages/projet_monbara.html',
  './Pages/projet_sonapie.html',
  './Pages/projet_crm.html',
  './Pages/projet_yemalo.html',
  './Pages/projet_odace_recrutement.html',
  './Pages/projet_odace_ged.html',
  './Pages/projet_odace_compta.html',
  './Pages/projet_odoo.html',
  './Pages/projet_inset.html',
  './Pages/projet_devops.html',
  './Pages/projet_bestvisuel.html',
  './Pages/projet_homefit.html',
  './Pages/projet_meteo.html'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(PRECACHE)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(request, copy));
          return response;
        })
        .catch(() => caches.match(request).then((cached) => cached || caches.match('./index.html')))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      const fetched = fetch(request)
        .then((response) => {
          if (response && (response.ok || response.type === 'opaque')) {
            const copy = response.clone();
            caches.open(CACHE).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => cached);

      return cached || fetched;
    })
  );
});
