// Tattica: motivi (scoperta, esca, interferenza, mulino) in posizioni di Wikipedia verificate dal motore. Si cerca la mossa; la soluzione si rivela.
import { $, boardHtml, focusIn } from './shared.js';
import { esc, icon } from '../ui.js';
import { getLang, t } from '../i18n.js';
import { cleanItems } from '../sanitize.js';
import { pick, needsContent } from '../studytext.js';
import { mergeItems, tacticItem } from '../training.js';

let CT = {}, list = [], lvl = 0, cur = null, shown = false;
const LV = ['op.lv1', 'op.lv2', 'op.lv3'];
const nm = (x) => pick(x.name, CT.tactics?.[x.id]?.name, getLang());
const tx = (x) => pick(x, CT.tactics?.[x.id]?.text, getLang());

function listHtml() {
  const chip = (v, k) => `<button type="button" class="gchip gf${lvl === v ? ' on' : ''}" data-tl="${v}" aria-pressed="${lvl === v}">${t(k)}</button>`;
  const items = list.filter((x) => !lvl || x.level === lvl).map((x) => `<button type="button" class="opfam gcard" data-tac="${esc(x.id)}"><b>${esc(nm(x))}</b><span class="ev">${esc(t('tc.' + x.motif))} · ${esc(t(x.fen.split(' ')[1] === 'w' ? 'eg.turnW' : 'eg.turnB'))} · ${esc(t(LV[x.level - 1]))}</span></button>`).join('');
  return `<p class="ev">${t('tc.intro')}</p><div class="gchips">${chip(0, 'eg.all')}${chip(1, 'op.lv1')}${chip(2, 'op.lv2')}${chip(3, 'op.lv3')}</div><div class="opfams">${items}</div><p class="ev small">${t('tc.srcNote')}</p>`;
}
function detailHtml(x) {
  const hl = shown ? [x.good[0].slice(0, 2), x.good[0].slice(2, 4)] : null;
  const sol = shown ? `<p class="ev" role="status" tabindex="-1"><b>${t('mt.sol')}:</b> ${esc(x.san)}</p><div class="card"><p>${esc(tx(x))}</p></div>` : `<button type="button" class="btn block" id="tc-show"><span>${t('mt.show')}</span></button>`;
  return `<button type="button" class="link" id="tc-back">${icon('prev', 14)}<span>${t('mt.back')}</span></button>
    <h3 class="oph">${esc(shown ? nm(x) : t('tc.' + x.motif))}</h3>
    <div class="gchips"><span class="gchip">${esc(t(LV[x.level - 1]))}</span><span class="gchip">${esc(t(x.fen.split(' ')[1] === 'w' ? 'eg.turnW' : 'eg.turnB'))}</span></div>
    ${boardHtml(x.fen, hl)}<p class="ev">${t('eg.find')}</p>${sol}
    <button type="button" class="btn block" id="tc-train"><span>${t('tc.train')}</span></button><p class="ev small" id="tc-msg" role="status"></p>
    <p class="ev small">${t('mt.src')} <a href="${esc(x.source)}" target="_blank" rel="noopener noreferrer">Wikipedia</a> (CC BY-SA 4.0).</p>`;
}
function render() { $('tc-out').innerHTML = cur ? detailHtml(cur) : listHtml(); }
export async function showTactics() {
  if (!list.length) { try { list = (await import('../data/tactics.js')).TACTICS; if (needsContent(getLang())) CT = (await import('../data/content-i18n.js')).CONTENT; } catch { $('tc-out').innerHTML = `<span class="ev err">${t('op.err')}</span>`; return; } }
  render();
}
$('tc-out').addEventListener('click', (e) => {
  const f = e.target.closest('[data-tl]'); if (f) { lvl = +f.dataset.tl; render(); focusIn('tc-out', '.gf.on'); return; }
  const c = e.target.closest('[data-tac]'); if (c) { cur = list.find((x) => x.id === c.dataset.tac); shown = false; render(); focusIn('tc-out', '#tc-back'); window.scrollTo(0, 0); return; }
  if (e.target.closest('#tc-back')) { cur = null; render(); focusIn('tc-out', '.gcard'); return; }
  if (e.target.closest('#tc-show')) { shown = true; render(); focusIn('tc-out', '[role=status]'); return; }
  if (e.target.closest('#tc-train')) {
    const it = tacticItem(cur, getLang(), Date.now(), CT.tactics?.[cur.id]);
    chrome.storage.local.get('tr:items').then((r) => chrome.storage.local.set({ 'tr:items': mergeItems(cleanItems(r['tr:items']), [it]) })).then(() => { $('tc-msg').textContent = t('mt.added'); });
  }
});
