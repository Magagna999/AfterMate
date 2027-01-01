// Client per le API pubbliche di chess.com + calcolo del profilo avversario.
import { t } from './i18n.js';
import { logErr } from './errlog.js';
import { lruPut } from './lru.js';
const API = 'https://api.chess.com/pub';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let lastCall = 0;
const MAX_CACHED = 12, TIMEOUT = 20000;
export class ApiError extends Error { constructor(status, path) { super(`chess.com ${status} su ${path}`); this.status = status; } }

// Richieste una alla volta e distanziate: l'API pubblica blocca i client troppo aggressivi.
let queue = Promise.resolve();
function get(path, opts) {
  const p = queue.then(() => request(path, opts));
  queue = p.catch(() => {});
  return p;
}
async function request(path, { cache = false } = {}) {
  const key = 'cc:' + path;
  if (cache) { const c = (await chrome.storage.local.get(key))[key]; if (c) return cleanRemote(c); }
  const wait = 350 - (Date.now() - lastCall);
  if (wait > 0) await sleep(wait);
  lastCall = Date.now();
  const ask = () => fetch(API + path, { headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(TIMEOUT) });
  let r = await ask();
  if (r.status === 429) { await sleep(2000); lastCall = Date.now(); r = await ask(); }
  if (!r.ok) throw new ApiError(r.status, path);
  const j = cleanRemote(await r.json());
  if (cache) {
    try { await lruPut(chrome.storage.local, 'cc:index', key, j, { maxItems: MAX_CACHED, maxBytes: 4e6 }); }   // al massimo 12 mesi e 4 MB (la quota è 10 MB)
    catch (e) { logErr('cache API', e); }
  }
  return j;
}
// Il nome finisce nell'indirizzo: si accettano solo quelli possibili su chess.com (altrimenti è come un utente che non esiste).
export const USERNAME = /^[a-z0-9_-]{1,30}$/;
const lc = (s) => {
  const u = String(s).trim().toLowerCase();
  if (!USERNAME.test(u)) throw new ApiError(404, '/player');
  return u;
};

/** Il profilo pubblico: stessa coda, tempo massimo e controllo del nome delle altre richieste. */
export async function getProfile(user) {
  return get(`/player/${lc(user)}`);
}

export async function getArchives(user) {
  const a = (await get(`/player/${lc(user)}/games/archives`)).archives;
  return Array.isArray(a) ? a : [];
}

// Scarica dal mese più recente a ritroso, fermandosi appena ha `max` partite.
// I mesi conclusi vengono messi in cache (non cambiano più); il mese corrente no.
export async function recentGames(user, { months = 3, max = 300 } = {}) {
  const arch = (await getArchives(user)).slice(-months).reverse();
  const now = new Date(), cur = `${now.getUTCFullYear()}/${String(now.getUTCMonth() + 1).padStart(2, '0')}`;
  const out = [];
  for (const url of arch) {
    const m = url.match(/\/(\d{4})\/(\d{2})$/);
    if (!m) continue;   // indirizzo di archivio in una forma sconosciuta
    const d = await get(`/player/${lc(user)}/games/${m[1]}/${m[2]}`, { cache: `${m[1]}/${m[2]}` !== cur });
    out.push(...(d.games || []).sort((a, b) => b.end_time - a.end_time));
    if (out.length >= max) break;
  }
  return out;
}

// Si analizzano solo scacchi standard dalla posizione iniziale: le varianti (Chess960, Re della collina, Tre scacchi…) e le
// posizioni su misura darebbero valutazioni sbagliate e falserebbero statistiche ed esercizi.
export function isStandard(g) {
  const fen = (String(g.pgn || '').match(/\[FEN "([^"]+)"\]/) || [])[1];
  return (!g.rules || g.rules === 'chess') && (!fen || fen.startsWith('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w'));
}

// ID numerico delle partite di chess.com; per altre fonti (Lichess, PGN incollato) null: si usa l'URL intero come chiave.
export function gameIdOf(g) { if (!/chess\.com\//.test(g.url || '')) return null; const m = g.url.match(/(\d+)$/); return m ? m[1] : null; }
import { computeScout } from './scouting.js';
import { cleanRemote } from './clean.js';
export { computeScout };

export async function scout(user, onStatus = () => {}, me = null) {
  const u = lc(user);
  onStatus(t('c.loadProfile'));
  const profile = await get(`/player/${u}`), stats = await get(`/player/${u}/stats`).catch(() => ({}));
  onStatus(t('c.loadGames'));
  let games = [], warning = null;
  try { games = (await recentGames(u, { months: 3, max: 300 })).filter(isStandard); }   // niente posizioni su misura
  catch (e) {
    warning = e.status === 403 || e.status === 429
      ? t('c.rate')
      : t('c.fail', { msg: e.message });
  }
  return computeScout(u, games, profile, stats, warning, me);
}
