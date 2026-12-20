// Cache a rotazione (LRU) con limite di elementi E di byte: la quota di chrome.storage.local è 10 MB e un mese di partite
// di un giocatore attivo pesa megabyte, quindi il solo numero di elementi non basta. Funzioni pure sul «registro» della cache.
export const sizeOf = (v) => { try { return JSON.stringify(v).length; } catch { return 0; } };

/**
 * meta: { keys: [più recente prima], sizes: { chiave: byte } } oppure il vecchio formato (solo elenco di chiavi).
 * Restituisce il nuovo registro e le chiavi da cancellare. L'elemento appena scritto non viene mai scartato.
 */
export function lruPlan(meta, key, bytes, { maxItems, maxBytes }) {
  const old = Array.isArray(meta) ? { keys: meta, sizes: {} } : { keys: meta?.keys || [], sizes: meta?.sizes || {} };
  const keys = [key, ...old.keys.filter((k) => k !== key)];
  const sizes = { ...old.sizes, [key]: bytes };
  const drop = [];
  let total = keys.reduce((s, k) => s + (sizes[k] || 0), 0);
  while (keys.length > 1 && (keys.length > maxItems || total > maxBytes)) {
    const k = keys.pop(); total -= sizes[k] || 0; drop.push(k); delete sizes[k];
  }
  return { meta: { keys, sizes }, drop };
}

/** Scrive value sotto key e applica i limiti. storage = chrome.storage.local; indexKey = chiave del registro. */
export async function lruPut(storage, indexKey, key, value, limits) {
  const { [indexKey]: cur } = await storage.get(indexKey);
  const { meta, drop } = lruPlan(cur, key, sizeOf(value), limits);
  if (drop.length) await storage.remove(drop);
  await storage.set({ [key]: value, [indexKey]: meta });
}
