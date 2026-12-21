// Schemi di matto: elenco per livello, posizione di matto, esercizio «matto in 1» con soluzione e invio ad Allenati.
import { $, pieceSrc } from './shared.js';
import { esc, icon } from '../ui.js';
import { Chess } from '../lib/chess.js';
import { getLang, t } from '../i18n.js';
import { cleanItems } from '../sanitize.js';
import { mergeItems, mateItem } from '../training.js';

let list = [], lvl = 0, cur = null, mode = 'mated', shown = false;
const LV = ['op.lv1', 'op.lv2', 'op.lv3'];
const txt = (m) => (getLang() === 'it' ? m.it : m.en);

function board(fen, hl) {
  const rows = new Chess(fen).board(); let h = '';
  for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) {
    const p = rows[r][f], sq = 'abcdefgh'[f] + (8 - r);
    h += `<div class="${(r + f) % 2 ? 'd' : 'l'}${hl && hl.includes(sq) ? ' hl' : ''}">${p ? `<img src="${pieceSrc(p)}" alt="">` : ''}</div>`;
  }
  return h;
}
function listHtml() {
  const chip = (v, k) => `<button type="button" class="gchip gf${lvl === v ? ' on' : ''}" data-ml="${v}" aria-pressed="${lvl === v}">${t(k)}</button>`;
  const items = list.filter((m) => !lvl || m.level === lvl).map((m) => `<button type="button" class="opfam gcard" data-mate="${esc(m.id)}"><b>${esc(m.name)}</b><span class="ev">${esc(t(LV[m.level - 1]))}</span></button>`).join('');
  return `<p class="ev">${t('mt.intro')}</p><div class="gchips">${chip(0, 'mt.all')}${chip(1, 'op.lv1')}${chip(2, 'op.lv2')}${chip(3, 'op.lv3')}</div><div class="opfams">${items}</div><p class="ev small">${t('mt.srcNote')}</p>`;
}
function boardFor(m) {
  if (mode === 'mated' || !m.puzzle) return { fen: m.mated, hl: null, cap: t('mt.mated') };
  return { fen: m.puzzle.fen, hl: shown ? [m.puzzle.uci.slice(0, 2), m.puzzle.uci.slice(2, 4)] : null, cap: t('mt.find') };
}
function detailHtml(m) {
  const b = boardFor(m);
  const tabs = m.puzzle ? `<div class="gchips"><button type="button" class="gchip${mode === 'mated' ? ' on' : ''}" data-mode="mated">${t('mt.mated')}</button><button type="button" class="gchip${mode === 'find' ? ' on' : ''}" data-mode="find">${t('mt.find')}</button></div>` : '';
  const sol = mode === 'find' && m.puzzle ? (shown ? `<p class="ev" role="status"><b>${t('mt.sol')}:</b> ${esc(m.puzzle.san)}</p>` : `<button type="button" class="btn block" id="mt-show"><span>${t('mt.show')}</span></button>`) : '';
  const train = m.puzzle ? `<button type="button" class="btn block" id="mt-train"><span>${t('mt.train')}</span></button><p class="ev small" id="mt-msg" role="status"></p>` : '';
  return `<button type="button" class="link" id="mt-back">${icon('prev', 14)}<span>${t('mt.back')}</span></button>
    <h3 class="oph">${esc(m.name)}</h3>
    <div class="gchips"><span class="gchip">${esc(t(LV[m.level - 1]))}</span></div>
    <div class="card"><p>${esc(txt(m))}</p></div>
    ${tabs}<div class="mini big">${board(b.fen, b.hl)}</div>${sol}${train}
    <p class="ev small">${t('mt.src')} <a href="${esc(m.source)}" target="_blank" rel="noopener noreferrer">Wikipedia</a> (CC BY-SA 4.0).</p>`;
}
function render() { $('mt-out').innerHTML = cur ? detailHtml(cur) : listHtml(); }
export async function showMates() {
  if (!list.length) { try { list = (await import('../data/mates.js')).MATES; } catch { $('mt-out').innerHTML = `<span class="ev err">${t('op.err')}</span>`; return; } }
  render();
}
$('mt-out').addEventListener('click', (e) => {
  const f = e.target.closest('[data-ml]'); if (f) { lvl = +f.dataset.ml; render(); return; }
  const c = e.target.closest('[data-mate]'); if (c) { cur = list.find((x) => x.id === c.dataset.mate); mode = 'mated'; shown = false; render(); window.scrollTo(0, 0); return; }
  if (e.target.closest('#mt-back')) { cur = null; render(); return; }
  const md = e.target.closest('[data-mode]'); if (md) { mode = md.dataset.mode; shown = false; render(); return; }
  if (e.target.closest('#mt-show')) { shown = true; render(); return; }
  if (e.target.closest('#mt-train')) {
    const it = mateItem(cur, getLang());
    chrome.storage.local.get('tr:items').then((r) => chrome.storage.local.set({ 'tr:items': mergeItems(cleanItems(r['tr:items']), [it]) })).then(() => { $('mt-msg').textContent = t('mt.added'); });
  }
});
