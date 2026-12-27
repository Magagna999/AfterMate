// Scrittura dei dati dell'utente (esercizi, statistiche, repertorio, partita in corso). Se la memoria è piena si liberano
// le copie temporanee (mesi scaricati e analisi già fatte: si possono rifare) e si riprova; se non basta, lo si segnala al pannello.
const CACHE = /^(cc|an):/;

export async function safeSet(obj, storage = chrome.storage.local) {
  try { return await storage.set(obj); }
  catch (first) {
    const old = Object.keys(await storage.get(null)).filter((k) => CACHE.test(k));
    try {
      if (!old.length) throw first;
      await storage.remove(old);
      await storage.set(obj);
    } catch (e) {
      globalThis.dispatchEvent?.(new Event('aftermate:storage-full'));
      throw e;
    }
  }
}
