'use strict';
// Scope-specific cache names prevent interference with other GitHub Pages apps.
const SCOPE = self.registration.scope;
const PREFIX = 'velkar-mining:' + SCOPE + ':';
const CACHE = PREFIX + '0.4.0';
const ROOT = new URL('./', SCOPE).href;
const INDEX = new URL('./index.html', SCOPE).href;
const ASSETS = ['./manifest.webmanifest', './icon-192.png', './icon-512.png'].map(p=>new URL(p,SCOPE).href);
const SHELL = [ROOT, INDEX, ...ASSETS];
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(SHELL.map(url=>new Request(url,{cache:'reload'})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== new URL(SCOPE).origin) return;
  url.search = '';
  url.hash = '';
  if (request.mode === 'navigate' && (url.href===ROOT || url.href===INDEX)) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const response = await fetch(request);
        if (response.ok && new URL(response.url || request.url).origin === url.origin) {
          try { await cache.put(INDEX,response.clone()); } catch (_) {}
          return response;
        }
        const cached = await cache.match(INDEX);
        return cached || response;
      } catch (_) {
        return await cache.match(INDEX) || await cache.match(ROOT) ||
          new Response('Mining Tracker is not cached yet. Open it online first.', {status:503,headers:{'Content-Type':'text/plain'}});
      }
    })());
  } else if (ASSETS.includes(url.href)) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      return await cache.match(url.href) || fetch(request);
    })());
  }
});
