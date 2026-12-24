// Web app: sostituisce le poche API di Chrome che il pannello usa. Caricato prima di app.js (script classico).
// I dati stanno in IndexedDB, solo su questo dispositivo.
(() => {
  globalThis.AFTERMATE_WEB = true;
  document.documentElement.classList.add('web');

  let dbp = null;
  const open = () => (dbp ||= new Promise((res, rej) => {
    const q = indexedDB.open('aftermate', 1);
    q.onupgradeneeded = () => q.result.createObjectStore('kv');
    q.onsuccess = () => res(q.result);
    q.onerror = () => rej(q.error);
  }));
  async function tx(mode, fn) {
    const db = await open();
    return new Promise((res, rej) => {
      const t = db.transaction('kv', mode), out = fn(t.objectStore('kv'));
      t.oncomplete = () => res(out);
      t.onerror = t.onabort = () => rej(t.error);
    });
  }
  // come chrome.storage: si salvano solo valori JSON
  const json = (v) => JSON.parse(JSON.stringify(v));
  const local = {
    async get(keys) {
      const defaults = keys && typeof keys === 'object' && !Array.isArray(keys) ? keys : {};
      const want = keys == null ? null : Array.isArray(keys) ? keys : typeof keys === 'string' ? [keys] : Object.keys(keys);
      const out = { ...defaults };
      await tx('readonly', (s) => {
        if (want) for (const k of want) { const q = s.get(k); q.onsuccess = () => { if (q.result !== undefined) out[k] = q.result; }; }
        else { const q = s.openCursor(); q.onsuccess = () => { const c = q.result; if (c) { out[c.key] = c.value; c.continue(); } }; }
      });
      return out;
    },
    set: (obj) => tx('readwrite', (s) => { for (const [k, v] of Object.entries(obj)) if (v !== undefined) s.put(json(v), k); }),
    remove: (keys) => tx('readwrite', (s) => { for (const k of [].concat(keys)) s.delete(k); }),
    clear: () => tx('readwrite', (s) => { s.clear(); }),
  };

  const noop = () => {}, event = { addListener: noop }, yes = async () => true;
  globalThis.chrome = {
    storage: { local },
    runtime: {
      getURL: (p) => new URL(p, document.baseURI).href,
      getManifest: () => ({ version: document.querySelector('meta[name="aftermate-version"]').content }),
      onMessage: event,
      sendMessage: async () => {},
    },
    // nessuna scheda da osservare: niente «partita aperta» né avvio automatico
    tabs: { query: async () => [], get: async () => null, sendMessage: async () => null, onActivated: event, onUpdated: event, create: ({ url }) => { window.open(url, '_blank', 'noopener'); } },
    // nel browser il permesso per Lichess non esiste: vale la scelta di premere il pulsante
    permissions: { contains: yes, request: yes, remove: yes },
    action: { setBadgeText: noop, setBadgeBackgroundColor: noop },
  };

  navigator.storage?.persist?.().catch(noop);   // chiede al browser di non cancellare i dati quando manca spazio
  if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(noop));
})();
