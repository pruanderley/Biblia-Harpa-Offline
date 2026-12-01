/**
 * Service Worker — Bíblia Harpa Offline
 * Estratégia: Cache-First para todos os assets locais.
 * Arquivos grandes (Biblia_data_*.js) são cacheados na primeira requisição (lazy).
 */

const CACHE_VERSION = 'biblia-harpa-v1';

// Assets do app-shell — cacheados no install (rápidos de baixar)
const SHELL_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './back-navigation.js',
  './bible-versions-FINAL-v2.js',
  './Harpa_data.js',
];

// ── INSTALL: pré-cacheia o app-shell ─────────────────────────────────────────
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_VERSION).then(cache => {
      return cache.addAll(SHELL_ASSETS);
    }).then(() => self.skipWaiting())
  );
});

// ── ACTIVATE: remove caches de versões antigas ────────────────────────────────
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key => key !== CACHE_VERSION)
          .map(key => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

// ── FETCH: Cache-First, com fallback à rede e cache lazy para arquivos grandes ─
self.addEventListener('fetch', event => {
  // Ignora requests não-GET e cross-origin
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.open(CACHE_VERSION).then(async cache => {
      const cached = await cache.match(event.request);
      if (cached) return cached;

      // Não está no cache: busca na rede e guarda (lazy cache para dados grandes)
      try {
        const response = await fetch(event.request);
        if (response && response.status === 200) {
          cache.put(event.request, response.clone());
        }
        return response;
      } catch {
        // Offline e não cacheado: retorna o index.html como fallback
        const fallback = await cache.match('./index.html');
        return fallback || new Response('Offline — abra o app conectado pelo menos uma vez.', {
          status: 503,
          headers: { 'Content-Type': 'text/plain; charset=utf-8' }
        });
      }
    })
  );
});
