// Web app: tutto in cache al primo avvio, così funziona anche senza rete (tranne il download delle partite).
const CACHE = 'aftermate-__HASH__';
const FILES = __FILES__;
// Ogni voce porta l'impronta del contenuto (?v=…): aggiornando, ciò che non è cambiato si copia dalla cache precedente
// e si scaricano solo i file nuovi.
const add = async (c, f) => {
  const url = new URL(f, self.location).href, old = await caches.match(url);
  return old ? c.put(url, old) : c.add(new Request(url, { cache: 'reload' }));
};
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all(FILES.map((f) => add(c, f)))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('aftermate-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== self.location.origin) return;   // chess.com e Lichess vanno sempre in rete
  // solo dalla cache di questa versione: durante un aggiornamento non si mescolano file vecchi e nuovi
  e.respondWith(caches.open(CACHE).then((c) => c.match(e.request, { ignoreSearch: true })).then((r) => r || fetch(e.request)));
});
