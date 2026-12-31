// Tattica: motivi (scoperta, esca, interferenza, mulino da Wikipedia; forchetta, inchiodatura, infilata dai puzzle di Lichess), verificati dal motore. Si cerca la mossa; la soluzione si rivela.
import { $, boardHtml, focusIn, levelChips, saveItems, searchBox, applySearch } from './shared.js';
import { esc, icon } from '../ui.js';
import { getLang, t } from '../i18n.js';
import { pick, needsContent } from '../studytext.js';
import { tacticItem, hideMove } from '../training.js';

// traduzioni es/de/fr: in content-i18n.js per le posizioni di Wikipedia, dentro il dato per i puzzle di Lichess
const trOf = (x) => x.tr || CT.tactics?.[x.id];
let CT = {}, list = [], lvl = 0, cur = null, shown = false;
const LV = ['op.lv1', 'op.lv2', 'op.lv3'];
const nm = (x) => pick(x.name, trOf(x)?.name, getLang());
const tx = (x) => pick(x, trOf(x)?.text, getLang());

// titoli uguali (stesso motivo, posizioni diverse): si numerano
function title(x) {
  const own = hideMove(nm(x), x.san), same = list.filter((y) => hideMove(nm(y), y.san) === own);
  return same.length > 1 ? `${own} ${same.indexOf(x) + 1}` : own;
}
function listHtml() {
  const items = list.filter((x) => !lvl || x.level === lvl).map((x) => `<button type="button" class="opfam gcard" data-tac="${esc(x.id)}"><b>${esc(title(x))}</b><span class="ev">${esc(t('tc.' + x.motif))} · ${esc(t(x.fen.split(' ')[1] === 'w' ? 'eg.turnW' : 'eg.turnB'))} · ${esc(t(LV[x.level - 1]))}</span></button>`).join('');
  return `<p class="ev">${t('tc.intro')}</p>${levelChips('data-tl', lvl, 'tr.k.all')}${searchBox('tc-out')}<div class="opfams">${items}</div><p class="ev small">${t('tc.srcNote')}</p>`;
}
function detailHtml(x) {
  const lichess = x.id.startsWith('li-');
  const hl = shown ? [x.good[0].slice(0, 2), x.good[0].slice(2, 4)] : null;
  const sol = shown ? `<p class="ev" role="status" tabindex="-1"><b>${t('mt.sol')}:</b> ${esc(x.san)}</p><div class="card"><p>${esc(tx(x))}</p></div>` : `<button type="button" class="btn block" id="tc-show"><span>${t('mt.show')}</span></button>`;
  return `<button type="button" class="link" id="tc-back">${icon('prev', 14)}<span>${t('mt.back')}</span></button>
    <h3 class="oph">${esc(shown ? nm(x) : t('tc.' + x.motif))}</h3>
    <div class="gchips"><span class="gchip">${esc(t(LV[x.level - 1]))}</span><span class="gchip">${esc(t(x.fen.split(' ')[1] === 'w' ? 'eg.turnW' : 'eg.turnB'))}</span></div>
    <div class="stage">${boardHtml(x.fen, hl)}</div><p class="ev">${t('eg.find')}</p>${sol}
    <button type="button" class="btn block" id="tc-train"><span>${t('tc.train')}</span></button><p class="ev small" id="tc-msg" role="status"></p>
    <p class="ev small">${t('mt.src')} <a href="${esc(x.source)}" target="_blank" rel="noopener noreferrer">${lichess ? 'Lichess' : 'Wikipedia'}</a> (${lichess ? 'CC0' : 'CC BY-SA 4.0'}).</p>`;
}
function render() { $('tc-out').innerHTML = cur ? detailHtml(cur) : listHtml(); applySearch('tc-out'); }
export async function showTactics() {
  if (!list.length) { try { list = [...(await import('../data/tactics.js')).TACTICS, ...(await import('../data/motifs.js')).MOTIFS]; if (needsContent(getLang())) CT = (await import('../data/content-i18n.js')).CONTENT; } catch { $('tc-out').innerHTML = `<span class="ev err">${t('op.err')}</span>`; return; } }
  render();
}
$('tc-out').addEventListener('click', (e) => {
  const f = e.target.closest('[data-tl]'); if (f) { lvl = +f.dataset.tl; render(); focusIn('tc-out', '.gf.on'); return; }
  const c = e.target.closest('[data-tac]'); if (c) { cur = list.find((x) => x.id === c.dataset.tac); shown = false; render(); focusIn('tc-out', '#tc-back'); window.scrollTo(0, 0); return; }
  if (e.target.closest('#tc-back')) { cur = null; render(); focusIn('tc-out', '.gcard:not([hidden])'); return; }
  if (e.target.closest('#tc-show')) { shown = true; render(); focusIn('tc-out', '[role=status]'); return; }
  if (e.target.closest('#tc-train')) {
    const it = tacticItem(cur, getLang(), Date.now(), trOf(cur));
    saveItems([it]).then((full) => { $('tc-msg').textContent = t('mt.added') + full; });
  }
});
