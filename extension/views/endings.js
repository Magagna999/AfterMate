// Finali classici: elenco per livello, posizione, verdetto controllato dal motore ed esercizio «trova la mossa migliore» (dove la mossa è unica).
import { $, boardHtml, focusIn } from './shared.js';
import { esc, icon } from '../ui.js';
import { getLang, t } from '../i18n.js';
import { cleanItems } from '../sanitize.js';
import { pick, needsContent } from '../studytext.js';
import { mergeItems, endingItem } from '../training.js';

let CT = {}, list = [], lvl = 0, cur = null, shown = false;
const LV = ['op.lv1', 'op.lv2', 'op.lv3'];
const txt = (e) => pick(e, CT.endings?.[e.id]?.text, getLang());
const verdict = (e) => t(e.result === 'white' ? 'op.winW' : e.result === 'black' ? 'op.winB' : 'gm.draw');
const title = (e) => pick(e.name, CT.endings?.[e.id]?.name, getLang());

function listHtml() {
  const chip = (v, k) => `<button type="button" class="gchip gf${lvl === v ? ' on' : ''}" data-el="${v}" aria-pressed="${lvl === v}">${t(k)}</button>`;
  const items = list.filter((e) => !lvl || e.level === lvl).map((e) => `<button type="button" class="opfam gcard" data-end="${esc(e.id)}"><b>${esc(title(e))}</b><span class="ev">${esc(t(e.fen.split(' ')[1] === 'w' ? 'eg.turnW' : 'eg.turnB'))} · ${esc(verdict(e))} · ${esc(t(LV[e.level - 1]))}</span></button>`).join('');
  return `<p class="ev">${t('eg.intro')}</p><div class="gchips">${chip(0, 'eg.all')}${chip(1, 'op.lv1')}${chip(2, 'op.lv2')}${chip(3, 'op.lv3')}</div><div class="opfams">${items}</div><p class="ev small">${t('eg.srcNote')}</p>`;
}
function detailHtml(e) {
  const hl = e.puzzle && shown ? [e.puzzle.good[0].slice(0, 2), e.puzzle.good[0].slice(2, 4)] : null;
  const sol = e.puzzle ? (shown ? `<p class="ev" role="status" tabindex="-1"><b>${t('mt.sol')}:</b> ${esc(e.puzzle.san)}</p>` : `<button type="button" class="btn block" id="eg-show"><span>${t('mt.show')}</span></button>`) : '';
  const train = e.puzzle ? `<button type="button" class="btn block" id="eg-train"><span>${t('eg.train')}</span></button><p class="ev small" id="eg-msg" role="status"></p>` : '';
  const turn = t(e.fen.split(' ')[1] === 'w' ? 'eg.turnW' : 'eg.turnB'), v = verdict(e);
  return `<button type="button" class="link" id="eg-back">${icon('prev', 14)}<span>${t('mt.back')}</span></button>
    <h3 class="oph">${esc(title(e))}</h3>
    <div class="gchips"><span class="gchip">${esc(t(LV[e.level - 1]))}</span><span class="gchip">${esc(turn)}</span><span class="gchip">${esc(v)}</span></div>
    <div class="card"><p>${esc(txt(e))}</p></div>
    ${boardHtml(e.fen, hl)}${e.puzzle ? `<p class="ev">${t('eg.find')}</p>` : ''}${sol}${train}
    <p class="ev small">${t('mt.src')} <a href="${esc(e.source)}" target="_blank" rel="noopener noreferrer">Wikipedia</a> (CC BY-SA 4.0).</p>`;
}
function render() { $('eg-out').innerHTML = cur ? detailHtml(cur) : listHtml(); }
export async function showEndings() {
  if (!list.length) { try { list = (await import('../data/endgames.js')).ENDGAMES; if (needsContent(getLang())) CT = (await import('../data/content-i18n.js')).CONTENT; } catch { $('eg-out').innerHTML = `<span class="ev err">${t('op.err')}</span>`; return; } }
  render();
}
$('eg-out').addEventListener('click', (e) => {
  const f = e.target.closest('[data-el]'); if (f) { lvl = +f.dataset.el; render(); focusIn('eg-out', '.gf.on'); return; }
  const c = e.target.closest('[data-end]'); if (c) { cur = list.find((x) => x.id === c.dataset.end); shown = false; render(); focusIn('eg-out', '#eg-back'); window.scrollTo(0, 0); return; }
  if (e.target.closest('#eg-back')) { cur = null; render(); focusIn('eg-out', '.gcard'); return; }
  if (e.target.closest('#eg-show')) { shown = true; render(); focusIn('eg-out', '[role=status]'); return; }
  if (e.target.closest('#eg-train')) {
    const it = endingItem(cur, getLang(), Date.now(), CT.endings?.[cur.id]);
    chrome.storage.local.get('tr:items').then((r) => chrome.storage.local.set({ 'tr:items': mergeItems(cleanItems(r['tr:items']), [it]) })).then(() => { $('eg-msg').textContent = t('mt.added'); });
  }
});
