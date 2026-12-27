// Mediogioco: concetti (pedoni, colonne, avamposti, strutture) su diagrammi di Wikipedia; le case della caratteristica sono calcolate sulla posizione.
import { $, boardHtml, focusIn, levelChips, saveItems, searchBox, applySearch } from './shared.js';
import { esc, icon } from '../ui.js';
import { getLang, t } from '../i18n.js';
import { pick } from '../studytext.js';
import { strategyItem } from '../training.js';

let list = [], lvl = 0, cur = null, shown = false;
const LV = ['op.lv1', 'op.lv2', 'op.lv3'];
const nm = (x) => pick(x.name, x.tr.name, getLang());
const tx = (x) => pick(x, x.tr.text, getLang());
const turn = (x) => t(x.fen.split(' ')[1] === 'w' ? 'eg.turnW' : 'eg.turnB');

function listHtml() {
  const items = list.filter((x) => !lvl || x.level === lvl).map((x) => `<button type="button" class="opfam gcard" data-str="${esc(x.id)}"><b>${esc(nm(x))}</b><span class="ev">${esc(t(LV[x.level - 1]))}${x.puzzle ? ` · ${esc(t('sg.drill'))}` : ''}</span></button>`).join('');
  return `<p class="ev">${t('sg.intro')}</p>${levelChips('data-sl', lvl, 'tr.k.all')}${searchBox('sg-out')}<div class="opfams">${items}</div><p class="ev small">${t('sg.srcNote')}</p>`;
}
function detailHtml(x) {
  const mv = x.puzzle && shown ? [x.puzzle.good[0].slice(0, 2), x.puzzle.good[0].slice(2, 4)] : null;
  const sol = !x.puzzle ? '' : shown ? `<p class="ev" role="status" tabindex="-1"><b>${t('mt.sol')}:</b> ${esc(x.puzzle.san)}</p>` : `<button type="button" class="btn block" id="sg-show"><span>${t('mt.show')}</span></button>`;
  const train = x.puzzle ? `<button type="button" class="btn block" id="sg-train"><span>${t('tc.train')}</span></button><p class="ev small" id="sg-msg" role="status"></p>` : '';
  return `<button type="button" class="link" id="sg-back">${icon('prev', 14)}<span>${t('sg.back')}</span></button>
    <h3 class="oph">${esc(nm(x))}</h3>
    <div class="gchips"><span class="gchip">${esc(t(LV[x.level - 1]))}</span>${x.puzzle ? `<span class="gchip">${esc(turn(x))}</span>` : ''}</div>
    <div class="stage">${boardHtml(x.fen, mv || x.squares)}</div><p class="ev small">${t(mv ? 'sg.move' : 'sg.marked')}</p>
    ${x.puzzle ? `<p class="ev">${t('eg.find')}</p>` : ''}${sol}
    <div class="card"><p>${esc(tx(x))}</p></div>${train}
    <p class="ev small">${t('mt.src')} <a href="${esc(x.source)}" target="_blank" rel="noopener noreferrer">Wikipedia</a> (CC BY-SA 4.0).</p>`;
}
function render() { $('sg-out').innerHTML = cur ? detailHtml(cur) : listHtml(); applySearch('sg-out'); }
export async function showStrategy() {
  if (!list.length) { try { list = (await import('../data/strategy.js')).STRATEGY; } catch { $('sg-out').innerHTML = `<span class="ev err">${t('op.err')}</span>`; return; } }
  render();
}
$('sg-out').addEventListener('click', (e) => {
  const f = e.target.closest('[data-sl]'); if (f) { lvl = +f.dataset.sl; render(); focusIn('sg-out', '.gf.on'); return; }
  const c = e.target.closest('[data-str]'); if (c) { cur = list.find((x) => x.id === c.dataset.str); shown = false; render(); focusIn('sg-out', '#sg-back'); window.scrollTo(0, 0); return; }
  if (e.target.closest('#sg-back')) { cur = null; render(); focusIn('sg-out', '.gcard:not([hidden])'); return; }
  if (e.target.closest('#sg-show')) { shown = true; render(); focusIn('sg-out', '[role=status]'); return; }
  if (e.target.closest('#sg-train')) {
    saveItems([strategyItem(cur, getLang())]).then((full) => { $('sg-msg').textContent = t('mt.added') + full; });
  }
});
