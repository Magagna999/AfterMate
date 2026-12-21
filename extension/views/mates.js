// Schemi di matto: elenco per livello, posizione di matto, esercizio «matto in 1» con soluzione e invio ad Allenati.
import { $, boardHtml, focusIn } from './shared.js';
import { esc, icon } from '../ui.js';
import { getLang, t } from '../i18n.js';
import { cleanItems } from '../sanitize.js';
import { pick, needsContent } from '../studytext.js';
import { mergeItems, mateItems } from '../training.js';

let CT = {}, list = [], lvl = 0, cur = null, mode = 'mated', shown = false, pi = 0;
const LV = ['op.lv1', 'op.lv2', 'op.lv3'];
const txt = (m) => pick(m, CT.mates?.[m.id], getLang());

function listHtml() {
  const chip = (v, k) => `<button type="button" class="gchip gf${lvl === v ? ' on' : ''}" data-ml="${v}" aria-pressed="${lvl === v}">${t(k)}</button>`;
  const items = list.filter((m) => !lvl || m.level === lvl).map((m) => `<button type="button" class="opfam gcard" data-mate="${esc(m.id)}"><b>${esc(m.name)}</b><span class="ev">${esc(t(LV[m.level - 1]))}</span></button>`).join('');
  return `<p class="ev">${t('mt.intro')}</p><div class="gchips">${chip(0, 'mt.all')}${chip(1, 'op.lv1')}${chip(2, 'op.lv2')}${chip(3, 'op.lv3')}</div><div class="opfams">${items}</div><p class="ev small">${t('mt.srcNote')}</p>`;
}
function boardFor(m) {
  const p = m.puzzles[pi];
  if (mode === 'mated' || !p) return { fen: m.mated, hl: null };
  return { fen: p.fen, hl: shown ? [p.uci.slice(0, 2), p.uci.slice(2, 4)] : null };
}
function detailHtml(m) {
  const b = boardFor(m);
  const p = m.puzzles[pi], has = m.puzzles.length > 0;
  const tabs = has ? `<div class="gchips"><button type="button" class="gchip${mode === 'mated' ? ' on' : ''}" data-mode="mated">${t('mt.mated')}</button><button type="button" class="gchip${mode === 'find' ? ' on' : ''}" data-mode="find">${t('mt.find')}</button></div>` : '';
  const more = m.puzzles.length > 1 ? `<button type="button" class="link" id="mt-next">${t('mt.next', { i: pi + 1, n: m.puzzles.length })}</button>` : '';
  const sol = mode === 'find' && p ? (shown ? `<p class="ev" role="status" tabindex="-1"><b>${t('mt.sol')}:</b> ${esc(p.san)}</p>` : `<button type="button" class="btn block" id="mt-show"><span>${t('mt.show')}</span></button>`) + more : '';
  const train = has ? `<button type="button" class="btn block" id="mt-train"><span>${t('mt.train')}</span></button><p class="ev small" id="mt-msg" role="status"></p>` : '';
  return `<button type="button" class="link" id="mt-back">${icon('prev', 14)}<span>${t('mt.back')}</span></button>
    <h3 class="oph">${esc(m.name)}</h3>
    <div class="gchips"><span class="gchip">${esc(t(LV[m.level - 1]))}</span></div>
    <div class="card"><p>${esc(txt(m))}</p></div>
    ${tabs}${boardHtml(b.fen, b.hl)}${sol}${train}
    <p class="ev small">${t('mt.src')} <a href="${esc(m.source)}" target="_blank" rel="noopener noreferrer">Wikipedia</a> (CC BY-SA 4.0).</p>`;
}
function render() { $('mt-out').innerHTML = cur ? detailHtml(cur) : listHtml(); }
export async function showMates() {
  if (!list.length) { try { list = (await import('../data/mates.js')).MATES; if (needsContent(getLang())) CT = (await import('../data/content-i18n.js')).CONTENT; } catch { $('mt-out').innerHTML = `<span class="ev err">${t('op.err')}</span>`; return; } }
  render();
}
$('mt-out').addEventListener('click', (e) => {
  const f = e.target.closest('[data-ml]'); if (f) { lvl = +f.dataset.ml; render(); focusIn('mt-out', '.gf.on'); return; }
  const c = e.target.closest('[data-mate]'); if (c) { cur = list.find((x) => x.id === c.dataset.mate); mode = 'mated'; shown = false; pi = 0; render(); focusIn('mt-out', '#mt-back'); window.scrollTo(0, 0); return; }
  if (e.target.closest('#mt-back')) { cur = null; render(); focusIn('mt-out', '.gcard'); return; }
  const md = e.target.closest('[data-mode]'); if (md) { mode = md.dataset.mode; shown = false; render(); focusIn('mt-out', '.gchip.on'); return; }
  if (e.target.closest('#mt-show')) { shown = true; render(); focusIn('mt-out', '[role=status]'); return; }
  if (e.target.closest('#mt-next')) { pi = (pi + 1) % cur.puzzles.length; shown = false; render(); return; }
  if (e.target.closest('#mt-train')) {
    const its = mateItems(cur, getLang(), Date.now(), CT.mates?.[cur.id]);
    chrome.storage.local.get('tr:items').then((r) => chrome.storage.local.set({ 'tr:items': mergeItems(cleanItems(r['tr:items']), its) })).then(() => { $('mt-msg').textContent = t('mt.added'); });
  }
});
