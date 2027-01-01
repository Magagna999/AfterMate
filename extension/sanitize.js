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

const DATE = /^\d{4}-\d{2}-\d{2}$/;
const num = (x) => (Number.isFinite(x) ? x : null);
const okTask = (t) => isObj(t) && ['due', 'cold', 'study'].includes(t.kind) && Number.isInteger(t.n) && t.n > 0 && t.n <= 50 && Number.isInteger(t.done) && t.done >= 0 && t.done <= t.n
  && (t.kind !== 'study' || ['opening', 'middle', 'end', 'line'].includes(t.area)) && (t.name === undefined || typeof t.name === 'string');
/** Piano settimanale; null se rovinato (se ne fa un altro). */
export const cleanPlan = (p) => {
  if (!isObj(p) || !DATE.test(p.weekStart) || !Array.isArray(p.days) || !Array.isArray(p.goals) || !isObj(p.baseline)) return null;
  const days = p.days.filter((d) => isObj(d) && DATE.test(d.date) && Array.isArray(d.tasks)).slice(0, 7).map((d) => ({ date: d.date, tasks: d.tasks.filter(okTask).slice(0, 6) }));
  const goals = p.goals.filter((g) => isObj(g) && ['errors', 'phase', 'opening'].includes(g.kind)).slice(0, 3)
    .map((g) => ({ kind: g.kind, ...(g.area ? { area: String(g.area) } : {}), ...(g.name ? { name: String(g.name).slice(0, 120) } : {}), ...(Number.isFinite(g.pct) ? { pct: g.pct } : {}) }));
  const last = isObj(p.last) ? { games: num(p.last.games) || 0, before: num(p.last.before), after: num(p.last.after) } : null;
  return { weekStart: p.weekStart, goals, days, baseline: { errors: num(p.baseline.errors) }, ...(last ? { last } : {}) };
};
/** Profili locali: { username minuscolo: { name, createdAt, lastSeenAt, plan? } }. */
export const cleanProfiles = (v) => Object.fromEntries(Object.entries(isObj(v) ? v : {})
  .filter(([k, x]) => /^[a-z0-9_-]{1,30}$/.test(k) && isObj(x) && typeof x.name === 'string' && x.name.trim().toLowerCase() === k)
  .slice(0, 20)
  .map(([k, x]) => { const plan = cleanPlan(x.plan); return [k, { name: x.name.trim(), createdAt: num(x.createdAt) || 0, lastSeenAt: num(x.lastSeenAt) || 0, ...(plan ? { plan } : {}) }]; }));
