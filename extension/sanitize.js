// Lettura prudente dei dati salvati: un valore rovinato (file importato male, versione vecchia, modifica a mano) non deve mai
// far fermare il pannello. Ogni funzione restituisce sempre un valore del tipo atteso e scarta le voci che non servono.
const isObj = (x) => x !== null && typeof x === 'object' && !Array.isArray(x);

/** Record delle statistiche (una partita analizzata). */
export const okRecord = (r) => isObj(r) && typeof r.id === 'string' && typeof r.me === 'string' && Number.isFinite(r.t)
  && isObj(r.k) && isObj(r.ph) && Number.isFinite(r.moves);
/** Esercizio di allenamento. */
export const okItem = (x) => isObj(x) && typeof x.id === 'string' && typeof x.me === 'string' && Number.isFinite(x.t)
  && typeof x.fen === 'string' && Array.isArray(x.good) && x.good.length > 0 && typeof x.white === 'boolean';

export const cleanRecords = (v) => (Array.isArray(v) ? v.filter(okRecord) : []);
export const cleanItems = (v) => (Array.isArray(v) ? v.filter(okItem) : []);
/** Giorni di allenamento: { utente: { 'AAAA-MM-GG': n } }. */
export const cleanDays = (v) => (isObj(v) ? v : {});
/** Avanzamento delle partite guidate: { id: { s: lato, p: semimossa da riprendere (0 = finita), f: trovate, n: tentate, at, best? } }. */
export const cleanProg = (v) => {
  const int = (x, max = 1000) => Number.isInteger(x) && x >= 0 && x <= max;
  return Object.fromEntries(Object.entries(isObj(v) ? v : {}).filter(([k, x]) => /^[a-z0-9-]{1,40}$/.test(k) && isObj(x) && (x.s === 'w' || x.s === 'b') && int(x.p) && int(x.f) && int(x.n) && Number.isFinite(x.at) && (x.best === undefined || int(x.best, 100))));
};
/** Record delle coordinate, uno per lato; un valore rovinato vale 0. */
export const cleanBest = (v) => ({ w: Number.isInteger(v?.w) && v.w > 0 ? v.w : 0, b: Number.isInteger(v?.b) && v.b > 0 ? v.b : 0 });
