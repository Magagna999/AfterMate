// Esporta/importa progressi e allenamento in un file JSON (i dati vivono solo in chrome.storage.local).
import { beatenOf } from './opponents.js';
import { mergeItems } from './training.js';
import { clean, MAX_LINES } from './repertoire.js';
import { cleanBest, cleanDays, cleanProfiles, cleanProg, cleanItems, cleanRecords, okItem, okRecord } from './sanitize.js';

const FORMAT = 'chessking-backup';
const SETTINGS = ['me', 'lang', 'board', 'pieces', 'speed', 'auto', 'notify', 'engine'];

export function buildBackup(store, version, now = Date.now()) {
  const settings = {};
  for (const k of [...SETTINGS, 'beaten']) if (store[k] !== undefined) settings[k] = store[k];
  return { format: FORMAT, version, exportedAt: now, records: store['st:records'] || [], items: store['tr:items'] || [], days: store['tr:days'] || {}, rep: store['rep:lines'] || [], coords: cleanBest(store['co:best']), guided: cleanProg(store['gm:prog']), profiles: cleanProfiles(store.profiles), settings };
}


// Restituisce { records, items, settings } validati; lancia Error se il file non è un backup AfterMate.
export function parseBackup(text) {
  let j;
  try { j = JSON.parse(text); } catch { throw new Error('not-json'); }
  if (!j || j.format !== FORMAT || !Array.isArray(j.records) || !Array.isArray(j.items)) throw new Error('not-backup');
  const settings = {};
  for (const k of SETTINGS) if (j.settings && typeof j.settings[k] in { string: 1, boolean: 1 } && j.settings[k] !== undefined) settings[k] = j.settings[k];
  if (Number.isInteger(j.settings?.beaten)) settings.beaten = beatenOf(j.settings.beaten);
  const days = {};   // { utente: { 'AAAA-MM-GG': n } } con solo valori numerici
  if (j.days && typeof j.days === 'object') for (const [u, m] of Object.entries(j.days)) if (m && typeof m === 'object') days[u] = Object.fromEntries(Object.entries(m).filter(([k, n]) => /^\d{4}-\d{2}-\d{2}$/.test(k) && Number.isFinite(n)));
  return { records: j.records.filter(okRecord), items: j.items.filter(okItem), days, rep: clean(j.rep), coords: cleanBest(j.coords), guided: cleanProg(j.guided), profiles: cleanProfiles(j.profiles), settings };
}

// Unisce il backup ai dati attuali: i record con lo stesso id/utente non vengono duplicati, i progressi di ripasso esistenti prevalgono.
export function mergeBackup(store, b, capRecords = 400) {
  const cur = cleanRecords(store['st:records']);
  const seen = new Set(cur.map((r) => r.id + '|' + r.me));
  const records = [...cur, ...b.records.filter((r) => !seen.has(r.id + '|' + r.me))].sort((x, y) => y.t - x.t).slice(0, capRecords);
  const items = mergeItems(cleanItems(store['tr:items']), b.items);
  const days = { ...cleanDays(store['tr:days']) };
  for (const [u, m] of Object.entries(b.days || {})) days[u] = Object.fromEntries(Object.entries({ ...days[u], ...m }).map(([k, n]) => [k, Math.max(n, (days[u] || {})[k] || 0)]));
  const have = new Set((store['rep:lines'] || []).map((x) => x.id));
  const rep = [...(store['rep:lines'] || []), ...(b.rep || []).filter((x) => !have.has(x.id))].slice(0, MAX_LINES);
  const mine = cleanBest(store['co:best']), theirs = cleanBest(b.coords);
  const best = { w: Math.max(mine.w, theirs.w), b: Math.max(mine.b, theirs.b) };
  // partite guidate: vale l'avanzamento più recente, il punteggio migliore si tiene comunque
  const guided = cleanProg(store['gm:prog']);
  for (const [id, x] of Object.entries(cleanProg(b.guided))) {
    const old = guided[id], top = Math.max(x.best ?? -1, old?.best ?? -1);
    guided[id] = { ...(!old || x.at > old.at ? x : old), ...(top >= 0 ? { best: top } : {}) };
  }
  // profili: uniti per nome, vale quello usato più di recente
  const profiles = cleanProfiles(store.profiles);
  for (const [k, x] of Object.entries(cleanProfiles(b.profiles))) if (!profiles[k] || x.lastSeenAt > profiles[k].lastSeenAt) profiles[k] = x;
  return { ...(Object.keys(profiles).length ? { profiles } : {}), ...(Object.keys(guided).length ? { 'gm:prog': guided } : {}), 'st:records': records, 'tr:items': items, 'tr:days': days, 'rep:lines': rep, ...(best.w || best.b ? { 'co:best': best } : {}) };
}
