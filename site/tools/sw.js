/* Kas Defteri's service worker: the site opens without a connection (a gym basement).
   The shell is kept at install; the figure, its skin and the pictures are kept the first time they are seen.
   SURUM and ONCE are filled in by tools/yayin.py; a new build is a new cache, the old one is dropped. */
const SURUM = '__SURUM__';
const ONCE = __ONCE__;
const KASA = 'kd-' + SURUM;
const CANLI = ['/olay', '/gorus', '/rapor'];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches
      .open(KASA)
      .then((k) => k.addAll(ONCE))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((l) => Promise.all(l.filter((x) => x.startsWith('kd-') && x !== KASA).map((x) => caches.delete(x))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (e) => {
  const r = e.request;
  const u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || CANLI.includes(u.pathname) || u.pathname.startsWith('/api/')) return; // the account's calls are never kept
  /* the page: the network first, so a new build shows at once; the kept copy when there is no connection */
  if (r.mode === 'navigate') {
    e.respondWith(
      fetch(r)
        .then((y) => {
          if (y.ok) caches.open(KASA).then((k) => k.put('/', y.clone()));
          return y;
        })
        .catch(() => caches.match('/', { cacheName: KASA })),
    );
    return;
  }
  /* everything else is fixed for a build: the kept copy, else the network (and keep it) */
  e.respondWith(
    caches.match(r, { cacheName: KASA }).then(
      (v) =>
        v ||
        fetch(r).then((y) => {
          if (y.ok && y.type === 'basic') {
            const c = y.clone();
            caches.open(KASA).then((k) => k.put(r, c));
          }
          return y;
        }),
    ),
  );
});
