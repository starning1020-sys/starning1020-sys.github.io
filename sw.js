/* STARNING 星凝 service worker
 * 更新網站時，把 VERSION 改成新的日期，舊快取就會在下次開啟時清掉。
 * 網頁（HTML）與未加雜湊的程式檔一律「網路優先」：有網路就拿最新版，離線才用快取。
 * 檔名是 32 碼雜湊的圖片永遠不會變內容，所以「快取優先」。
 */
const VERSION = '2026-12-21b';
const CACHE = 'starning-' + VERSION;
const PRECACHE = [
  './',
  './index.html',
  './react.js',
  './react-dom.js',
  './support.js',
  './manifest.webmanifest',
  './favicon-32.png',
  './apple-touch-icon-180.png',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-192.png',
  './icon-maskable-512.png'
];
const HASHED = /\/[0-9a-f]{32}\.(?:jpg|jpeg|png|svg|webp|gif)$/i;

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    // 一個檔案抓不到也不要讓整個安裝失敗
    await Promise.allSettled(PRECACHE.map((p) =>
      cache.add(new Request(new URL(p, self.registration.scope), { cache: 'reload' }))
    ));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter((k) => k.startsWith('starning-') && k !== CACHE)
      .map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

async function networkFirst(request) {
  const cache = await caches.open(CACHE);
  try {
    const fresh = await fetch(request, { cache: 'no-cache' });
    if (fresh && fresh.ok) cache.put(request, fresh.clone());
    return fresh;
  } catch (err) {
    const hit = await cache.match(request, { ignoreSearch: true });
    if (hit) return hit;
    if (request.mode === 'navigate') {
      const home = await cache.match(new URL('./index.html', self.registration.scope));
      if (home) return home;
    }
    throw err;
  }
}

async function cacheFirst(request) {
  const cache = await caches.open(CACHE);
  const hit = await cache.match(request);
  if (hit) return hit;
  const fresh = await fetch(request);
  if (fresh && fresh.ok) cache.put(request, fresh.clone());
  return fresh;
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // Google 字型等外部資源交給瀏覽器
  if (HASHED.test(url.pathname)) {
    event.respondWith(cacheFirst(req));
  } else {
    event.respondWith(networkFirst(req));
  }
});
