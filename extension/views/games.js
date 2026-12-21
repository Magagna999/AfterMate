// Studio di partite celebri: elenco per livello, partita da scorrere mossa per mossa, momenti critici e «trova la mossa del vincitore».
import { $, pieceSrc } from './shared.js';
import { esc, icon, sparkArea } from '../ui.js';
import { Chess } from '../lib/chess.js';
import { getLang, t } from '../i18n.js';
import { cleanItems } from '../sanitize.js';
import { mergeItems, gameItems } from '../training.js';

let games = [], lvl = 0, cur = null, ply = 0, fens = [], lasts = [];
const L = () => (getLang() === 'it' ? 'it' : 'en');
const LV = ['op.lv1', 'op.lv2', 'op.lv3'];
const fmt = (x) => (x > 0 ? '+' : '') + x.toFixed(1);
const resTxt = (r) => (r === '1-0' ? t('op.winW') : r === '0-1' ? t('op.winB') : t('gm.draw'));
const label = (g, i) => `${Math.ceil(i / 2)}${i % 2 ? '.' : '...'}${g.moves.split(' ')[i - 1]}`;

function replay(g) {
  const c = new Chess(); fens = [c.fen()]; lasts = [null];
  for (const m of g.moves.split(' ')) { const mv = c.move(m); fens.push(c.fen()); lasts.push(mv); }
}
function boardHtml() {
  const c = new Chess(fens[ply]), rows = c.board(), last = lasts[ply]; let h = '';
  for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) {
    const p = rows[r][f], sq = 'abcdefgh'[f] + (8 - r);
    h += `<div class="${(r + f) % 2 ? 'd' : 'l'}${last && (sq === last.from || sq === last.to) ? ' hl' : ''}">${p ? `<img src="${pieceSrc(p)}" alt="">` : ''}</div>`;
  }
  return h;
}

function listHtml() {
  const chip = (v, k) => `<button type="button" class="gchip gf${lvl === v ? ' on' : ''}" data-gl="${v}" aria-pressed="${lvl === v}">${t(k)}</button>`;
  const items = games.filter((g) => !lvl || g.level === lvl).map((g) => `<button type="button" class="opfam gcard" data-game="${esc(g.id)}"><b>${esc(g.white)} – ${esc(g.black)}</b>
    <span class="ev">${g.year || '?'} · ${esc(resTxt(g.result))} · ${esc(t(LV[g.level - 1]))}</span></button>`).join('');
  return `<p class="ev">${t('gm.intro')}</p><div class="gchips">${chip(0, 'gm.all')}${chip(1, 'op.lv1')}${chip(2, 'op.lv2')}${chip(3, 'op.lv3')}</div><div class="opfams">${items}</div><p class="ev small">${t('gm.srcNote')}</p>`;
}

function moveListHtml(g) {
  return g.moves.split(' ').map((m, i) => `${i % 2 ? '' : `<span class="mn">${i / 2 + 1}.</span>`}<button type="button" class="gmv${i + 1 === ply ? ' on' : ''}" data-ply="${i + 1}">${esc(m)}</button>`).join(' ');
}
function detailHtml(g) {
  const lang = L(), ev = g.evals, e = ev[ply] ?? 0;
  const moments = g.moments.map((m) => `<button type="button" class="link gmom" data-ply="${m.ply}">${esc(label(g, m.ply))}: ${esc(t('gm.moment', { a: fmt(m.before), b: fmt(m.after) }))}</button>`).join('');
  const trainBtn = g.quiz.length ? `<button type="button" class="btn block" id="gm-train"><span>${t('gm.train', { n: g.quiz.length })}</span></button><p class="ev small" id="gm-msg" role="status"></p>` : '';
  return `<button type="button" class="link" id="gm-back">${icon('prev', 14)}<span>${t('gm.back')}</span></button>
    <h3 class="oph">${esc(g.white)} – ${esc(g.black)}</h3>
    <div class="gchips"><span class="gchip">${esc(resTxt(g.result))}</span><span class="gchip">${esc(t(LV[g.level - 1]))}</span><span class="gchip">${g.year || '?'}</span></div>
    <p class="ev">${esc(g.event[lang])}${g.eco ? ` · ${esc(g.eco)} ${esc(g.opening)}` : ''}</p>
    <div class="card"><h4>${icon('bulb', 14)}${t('gm.why')}</h4><p>${esc(g.why[lang])}</p></div>
    <div class="mini big" id="gm-board">${boardHtml()}</div>
    <div class="controls"><button type="button" class="icon-btn" data-go="first" aria-label="${esc(t('h.first'))}">${icon('first', 18)}</button><button type="button" class="icon-btn" data-go="prev" aria-label="${esc(t('h.prev'))}">${icon('prev', 18)}</button>
      <span id="gm-lab">${ply ? esc(label(g, ply)) : '–'}</span><button type="button" class="icon-btn" data-go="next" aria-label="${esc(t('h.next'))}">${icon('next', 18)}</button><button type="button" class="icon-btn" data-go="last" aria-label="${esc(t('h.last'))}">${icon('last', 18)}</button></div>
    <p class="ev gmev" id="gm-ev">${esc(t('gm.eval'))}: <b>${fmt(e)}</b></p>
    <div class="card gmgraph">${sparkArea(ev.map((x) => Math.max(-5, Math.min(5, x))), { id: 'gmg' })}</div>
    ${moments ? `<h5 class="lsh">${t('gm.moments')}</h5><div class="gmoms">${moments}</div>` : ''}
    ${trainBtn}
    <h5 class="lsh">${t('gm.movesH')}</h5><div class="gmoves" id="gm-moves">${moveListHtml(g)}</div>
    <p class="ev small">${t('gm.src')} <a href="${esc(g.source)}" target="_blank" rel="noopener noreferrer">Wikipedia</a> (CC BY-SA 4.0).</p>`;
}

function update() {   // si aggiorna solo la parte che cambia: scacchiera, etichetta, valutazione, mossa evidenziata
  const g = cur; if (!g) return;
  $('gm-board').innerHTML = boardHtml();
  $('gm-lab').textContent = ply ? label(g, ply) : '–';
  $('gm-ev').innerHTML = `${esc(t('gm.eval'))}: <b>${fmt(g.evals[ply] ?? 0)}</b>`;
  document.querySelectorAll('#gm-moves .gmv').forEach((b) => b.classList.toggle('on', +b.dataset.ply === ply));
}

function render() {
  const out = $('gm-out');
  if (!games.length) { out.innerHTML = `<span class="ev">${t('op.loading')}</span>`; return; }
  out.innerHTML = cur ? detailHtml(cur) : listHtml();
}
export async function showGames() {
  if (!games.length) { try { games = (await import('../data/games.js')).GAMES; } catch { $('gm-out').innerHTML = `<span class="ev err">${t('op.err')}</span>`; return; } }
  render();
}

$('gm-out').addEventListener('click', (e) => {
  const f = e.target.closest('[data-gl]'); if (f) { lvl = +f.dataset.gl; render(); return; }
  const c = e.target.closest('[data-game]');
  if (c) { cur = games.find((x) => x.id === c.dataset.game); ply = 0; replay(cur); render(); window.scrollTo(0, 0); return; }
  if (e.target.closest('#gm-back')) { cur = null; render(); return; }
  const m = e.target.closest('[data-ply]'); if (m) { ply = +m.dataset.ply; update(); return; }
  const go = e.target.closest('[data-go]');
  if (go) { const n = cur.plies; ply = go.dataset.go === 'first' ? 0 : go.dataset.go === 'last' ? n : Math.max(0, Math.min(n, ply + (go.dataset.go === 'next' ? 1 : -1))); update(); return; }
  if (e.target.closest('#gm-train')) {
    const items = gameItems(cur, getLang());
    chrome.storage.local.get('tr:items').then((r) => chrome.storage.local.set({ 'tr:items': mergeItems(cleanItems(r['tr:items']), items) }))
      .then(() => { $('gm-msg').textContent = t('gm.trained', { n: items.length }); });
  }
});
document.addEventListener('keydown', (e) => {   // frecce ← → anche qui, quando una partita è aperta
  if (!cur || $('study-games').hidden || ['INPUT', 'SELECT', 'TEXTAREA'].includes(e.target.tagName)) return;
  if (e.key === 'ArrowLeft') ply = Math.max(0, ply - 1); else if (e.key === 'ArrowRight') ply = Math.min(cur.plies, ply + 1); else return;
  e.preventDefault(); update();
});
