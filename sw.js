const CACHE_NAME = 'basitlestirici-v26';
const LIB_CACHE = 'basitlestirici-kutuphane-2'; // uygulama güncellenince kütüphaneler yeniden inmesin
const ASSETS = ['./', './index.html', './style.css', './app.js', './manifest.json', './icon-512.png'];

// Araya giren güvenlik/giriş sayfaları uygulama dosyası sanılıp saklanmasın
async function isGenuine(url, response) {
  if (response.status !== 200 || response.redirected) return false;
  const html = /text\/html/i.test(response.headers.get('content-type') || '');
  const path = new URL(url).pathname;
  if (path.endsWith('/') || path.endsWith('.html')) return html && (await response.clone().text()).includes('app.js');
  return !html;
}

async function fromNetwork(request, cacheName) {
  const response = await fetch(request);
  if (await isGenuine(request.url, response)) {
    const copy = response.clone();
    caches.open(cacheName).then(cache => cache.put(request, copy)).catch(() => {});
  }
  return response;
}

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await Promise.all(ASSETS.map(async path => {
      const request = new Request(path, { cache: 'reload' });
      const response = await fetch(request);
      if (!await isGenuine(request.url, response)) throw new Error('Beklenmeyen içerik: ' + path);
      await cache.put(path, response);
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== CACHE_NAME && k !== LIB_CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;

  // Uygulama kodu: önce ağ (güncel sürüm), olmazsa ya da araya sayfa girdiyse önbellek
  if (url.pathname.endsWith('/app.js') || url.pathname.endsWith('/docx-merge.js')) {
    event.respondWith((async () => {
      try {
        const response = await fromNetwork(request, CACHE_NAME);
        if (await isGenuine(request.url, response)) return response;
        return await caches.match(request) || response;
      } catch (e) { return await caches.match(request) || Response.error(); }
    })());
    return;
  }

  const store = url.pathname.includes('/vendor/') ? LIB_CACHE : CACHE_NAME;
  event.respondWith((async () => {
    const cached = await caches.match(request);
    if (cached) return cached;
    try { return await fromNetwork(request, store); }
    catch (e) {
      // Ana sayfa yalnızca sayfa açılışında yedek olur; bir kütüphanenin yerine asla verilmez
      return (request.mode === 'navigate' && await caches.match('./index.html')) || Response.error();
    }
  })());
});
