// Profili locali per username (logica pura). Non è un accesso: è un'etichetta per tenere separati i dati sullo stesso dispositivo.
// Il profilo attivo è lo username scritto in alto (`me`): esercizi, statistiche, giorni di allenamento e piano sono suoi.
// Repertorio, record delle coordinate, partite guidate e premi restano in comune.
import { USERNAME } from './chesscom.js';

export const MAX_PROFILES = 20;
export const keyOf = (name) => String(name || '').trim().toLowerCase();
export const okName = (name) => USERNAME.test(keyOf(name));

const hasData = (key, p, { items = [], records = [], days = {} }) =>
  !!p?.plan || items.some((x) => x.me === key) || records.some((x) => x.me === key) || Object.keys(days[key] || {}).length > 0;

/** Il nome diventa il profilo in uso; quelli rimasti senza alcun dato (per esempio un nome scritto male) si tolgono. */
export function activate(profiles, name, data = {}, now = Date.now()) {
  const key = keyOf(name);
  const kept = Object.entries(profiles).filter(([k, p]) => k !== key && hasData(k, p, data));
  if (!okName(name)) return Object.fromEntries(kept);
  const old = profiles[key];
  const mine = { ...old, name: String(name).trim(), createdAt: old?.createdAt || now, lastSeenAt: now };
  const others = kept.sort((a, b) => b[1].lastSeenAt - a[1].lastSeenAt).slice(0, MAX_PROFILES - 1);
  return Object.fromEntries([[key, mine], ...others]);
}

/** Toglie un profilo e i soli dati suoi. */
export function removeProfile({ profiles, items, records, days }, key) {
  const without = (o) => Object.fromEntries(Object.entries(o).filter(([k]) => k !== key));
  return { profiles: without(profiles), items: items.filter((x) => x.me !== key), records: records.filter((x) => x.me !== key), days: without(days) };
}
