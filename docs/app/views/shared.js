// Helper condivisi e stato comune delle schede.
import { t, getLang } from '../i18n.js';
import { esc } from '../ui.js';
import { logErr } from '../errlog.js';
import { errKey } from '../errtext.js';
import { parseLichessId } from '../lichess.js';
import { mergeItems } from '../training.js';
import { cleanItems } from '../sanitize.js';
import { norm } from '../openings.js';
import { safeSet } from '../store.js';

export const S = { games: [], engine: null, run: 0, R: null, T: null };   // partita aperta (R), motore, elenco, sessione di allenamento (T)
export const $ = (id) => document.getElementById(id);
export const errText = (e) => { const k = errKey(e); return k ? t(k) : t('p.error', { msg: (e && e.message) || e }); };
export const pct = (x) => Math.round(x * 100) + '%';
// Formato di date e numeri nella lingua dell'interfaccia.
export const localeTag = () => ({ it: 'it-IT', es: 'es-ES', de: 'de-DE', fr: 'fr-FR', pt: 'pt-BR' })[getLang()] || 'en-GB';
export const date = (ts) => (ts ? new Date(ts * 1000).toLocaleDateString(localeTag()) : '–');
export const kv = (k, v) => `<div class="kv"><span>${esc(k)}</span><b>${esc(v)}</b></div>`;
export const resName = (r) => { const k = 'res.' + r, v = t(k); return v === k ? r : v; };
export const outcomeOf = (r) => (r === 'win' ? 'w' : ['agreed', 'repetition', 'stalemate', 'insufficient', '50move', 'timevsinsufficient'].includes(r) ? 'd' : 'l');
export const setStatus = (el, msg, err = false) => { el.textContent = msg || ''; el.classList.toggle('err', !!err); };
export async function pageInfo() {
  // `?tabId=N` (solo per i test automatici) indica la scheda da osservare al posto di quella attiva.
  const tid = +new URLSearchParams(location.search).get('tabId');
  const [tab] = tid ? [await chrome.tabs.get(tid)] : await chrome.tabs.query({ active: true, currentWindow: true });
  // Una scheda di lichess.org è leggibile solo se l'utente ha già concesso il permesso facoltativo: altrimenti tab.url è vuoto.
  const lid = tab && /^https:\/\/lichess\.org\//.test(tab.url || '') ? parseLichessId(tab.url) : null;
  if (lid) return { url: tab.url, players: [], lichessId: lid };
  if (!tab || !/^https:\/\/www\.chess\.com\//.test(tab.url || '')) return null;
  try { return await chrome.tabs.sendMessage(tab.id, { type: 'getPageInfo' }); } catch (e) {
    // Scheda aperta prima di installare o ricaricare l'estensione: lo script di pagina non c'è. Nel dubbio una pagina di partita vale come «in corso».
    logErr('content script', e);
    return { url: tab.url, players: [], inGame: /^\/(?:[a-z]{2}(?:-[a-zA-Z]{2})?\/)?(game|live|daily)\//.test(new URL(tab.url).pathname) };
  }
}
export const me = () => $('me').value.trim();
// Da che parte gioco in questa partita? Le partite di altre fonti portano meColor; per le altre si confronta l'username chess.com.
export const isWhite = (g) => (g.meColor ? g.meColor === 'white' : g.white.username.toLowerCase() === me().toLowerCase());
// La partita è «mia» (si possono salvare statistiche ed esercizi)? Un PGN incollato di altri non lo è.
export const hasMe = (g) => (g.noStats ? false : g.meColor ? true : [g.white.username, g.black.username].some((u) => u.toLowerCase() === me().toLowerCase()));
// Motore completo: disponibile solo nella build "full" (i file pesanti non sono nel pacchetto dello store).
export const useFull = () => !$('engine-sel').hidden && $('engine-kind').value === 'full';
export function sqXY(sq, flip) {
  const f = 'abcdefgh'.indexOf(sq[0]), r = +sq[1] - 1;
  return flip ? [7 - f + 0.5, r + 0.5] : [f + 0.5, 7 - r + 0.5];
}
export function arrow(from, to, color, flip, w = 0.17) {
  const [x1, y1] = sqXY(from, flip), [x2, y2] = sqXY(to, flip);
  const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1, ux = dx / len, uy = dy / len;
  const hl = 0.38, ex = x2 - ux * hl, ey = y2 - uy * hl, px = -uy, py = ux;
  return `<line x1="${x1}" y1="${y1}" x2="${ex}" y2="${ey}" style="stroke:${color}" stroke-width="${w}" stroke-linecap="round" opacity=".88"/>` +
    `<polygon points="${x2},${y2} ${ex + px * 0.2},${ey + py * 0.2} ${ex - px * 0.2},${ey - py * 0.2}" style="fill:${color}" opacity=".9"/>`;
}
export const TC_LABEL = { bullet: 'Bullet', blitz: 'Blitz', rapid: 'Rapid', classical: 'Classical', daily: 'Daily' };
// Rende un elemento non-bottone utilizzabile anche da tastiera (Invio / Spazio).
export function clickable(el, fn) {
  el.tabIndex = 0; el.setAttribute('role', 'button');
  el.addEventListener('click', fn);
  el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(e); } });
}
// Due serie di pezzi: quella classica (SVG) e quella «di pietra» (immagini). La scelta sta in <html data-pieces>.
// Serie di pezzi oltre a quella classica (i file stanno in pieces/<serie>/).
const PIECE_SETS = { stone: 'webp', modern: 'svg', royal: 'svg', pixel: 'svg', geo: 'svg', funny: 'svg' };
export const pieceSrc = (p, set = document.documentElement.dataset.pieces) => {
  return Object.hasOwn(PIECE_SETS, set) ? `pieces/${set}/${p.color}${p.type}.${PIECE_SETS[set]}` : `pieces/${p.color}${p.type}.svg`;
};
export function setPieces(kind) {
  document.documentElement.dataset.pieces = Object.hasOwn(PIECE_SETS, kind) ? kind : 'classic';
  document.querySelectorAll('img[src^="pieces/"]').forEach((im) => { if (im.closest('#pboard')) return;   // lì comandano i pezzi dell'avversario
 const m = im.getAttribute('src').match(/([wb])([kqrbnp])\.(?:svg|webp)$/); if (m) im.setAttribute('src', pieceSrc({ color: m[1], type: m[2] })); });
}
// Dopo aver ridisegnato un elenco/dettaglio, rimette il focus (da tastiera) su un elemento utile: altrimenti sparisce insieme al contenuto sostituito.
export const focusIn = (outId, sel) => { const el = document.getElementById(outId)?.querySelector(sel); if (el) el.focus({ preventScroll: true }); };

// Filtro per livello (Tutti / Principiante / Intermedio / Avanzato) delle viste di studio; `attr` è l'attributo data-* letto dal gestore dei clic.
export const levelChips = (attr, cur, allKey) => `<div class="gchips">${[[0, allKey], [1, 'op.lv1'], [2, 'op.lv2'], [3, 'op.lv3']].map(([v, k]) => `<button type="button" class="gchip gf${cur === v ? ' on' : ''}" ${attr}="${v}" aria-pressed="${cur === v}">${t(k)}</button>`).join('')}</div>`;

// Aggiunge esercizi ad Allenati. Restituisce l'avviso (vuoto se c'era posto) da accodare al messaggio di conferma.
export async function saveItems(fresh) {
  const old = cleanItems((await chrome.storage.local.get('tr:items'))['tr:items']);
  const next = mergeItems(old, fresh);
  await safeSet({ 'tr:items': next });
  const removed = new Set([...old, ...fresh].map((x) => x.id)).size - next.length;
  return removed > 0 ? ` ${t('tr.full', { n: removed })}` : '';
}

// Ricerca negli elenchi di studio: nasconde le schede senza ridisegnare (il cursore resta nel campo). Il testo cercato si ricorda per elenco.
const queries = {};
export const searchBox = (outId) => `<input type="search" class="studyq" data-q="${outId}" autocomplete="off" spellcheck="false" value="${esc(queries[outId] || '')}" placeholder="${esc(t('st.find'))}" aria-label="${esc(t('st.find'))}"><p class="ev noq" role="status" hidden>${t('st.noRes')}</p>`;
export function applySearch(outId) {
  const out = document.getElementById(outId), none = out && out.querySelector('.noq');
  if (!none) return;
  const words = norm(queries[outId] || '').split(' ').filter(Boolean);
  let shown = 0;
  // elenchi con due viste: [data-idle] senza ricerca, [data-found] durante la ricerca
  out.querySelectorAll('[data-idle]').forEach((e) => { e.hidden = words.length > 0; });
  out.querySelectorAll('[data-found]').forEach((e) => { e.hidden = !words.length; });
  out.querySelectorAll('.gcard').forEach((c) => { const hay = norm(`${c.textContent} ${c.dataset.k || ''}`); c.hidden = !words.every((w) => hay.includes(w)); if (!c.hidden && !c.closest('div[hidden]')) shown++; });
  none.hidden = shown > 0;
}
document.addEventListener('input', (e) => { const q = e.target.dataset?.q; if (q) { queries[q] = e.target.value; applySearch(q); } });

// Scacchiera statica (HTML) per i visualizzatori di partite, matti e finali: `fen`, caselle evidenziate `hl`, `id` facoltativo.
export function boardHtml(fen, hl, id = '') {
  // si legge solo la disposizione dei pezzi: i diagrammi strutturali possono non avere i re (chess.js li rifiuterebbe)
  const rows = fen.split(' ')[0].split('/').map((row) => [...row].flatMap((ch) => (/\d/.test(ch) ? Array(+ch).fill(null) : [{ type: ch.toLowerCase(), color: ch === ch.toLowerCase() ? 'b' : 'w' }])));
  let h = '';
  for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) {
    const p = rows[r][f], sq = 'abcdefgh'[f] + (8 - r);
    h += `<div class="${(r + f) % 2 ? 'd' : 'l'}${hl && hl.includes(sq) ? ' hl' : ''}">${p ? `<img src="${pieceSrc(p)}" alt="">` : ''}</div>`;
  }
  return `<div class="mini big"${id ? ` id="${id}"` : ''} role="img" aria-label="${t('bd.aria')}">${h}</div>`;
}
export const pieceImg = (p, set) => { const im = document.createElement('img'); im.src = pieceSrc(p, set); im.alt = ''; return im; };
export const uciMove = (u) => ({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
