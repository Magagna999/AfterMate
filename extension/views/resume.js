// Web app: chiudendo o ricaricando la pagina si torna dove si era (scheda, partita aperta, elenco, avversario studiato).
// I dati (statistiche, esercizi, analisi, partita contro il computer) sono già salvati da chi li crea: qui c'è solo «dove eri».
import { $, S, me } from './shared.js';
import { analyzeGame, paintList } from './game.js';
import { render } from './board.js';
import { logErr } from '../errlog.js';

const KEY = 'ui:last';
const snapshot = () => ({
  me: me(),
  tab: document.querySelector('.tab.active')?.dataset.tab || 'game',
  study: document.querySelector('#study-sw button.on')?.dataset.study || 'openings',
  play: !$('play').hidden,
  review: S.R && !$('review').hidden ? { g: S.R.g, cur: S.R.cur } : null,
  opp: $('scout-out').childElementCount ? $('opp').value.trim() : '',
  games: S.games.slice(0, 15),
});

async function restore() {
  const ui = (await chrome.storage.local.get(KEY))[KEY];
  if (!ui) return;
  if (ui.games?.length && ui.me === me()) { S.games = ui.games; paintList(); }
  const click = (sel) => document.querySelector(sel)?.click();
  if (ui.study !== 'openings') click(`#study-sw [data-study="${ui.study}"]`);
  if (ui.tab !== 'game') click(`.tab[data-tab="${ui.tab}"]`);
  if (ui.play && ui.tab === 'train') click('#play-open');
  if (ui.opp) { $('opp').value = ui.opp; $('btn-scout').click(); }
  if (ui.review) {
    analyzeGame(ui.review.g);   // le analisi recenti sono in memoria: di solito è immediato
    if (S.R) { S.R.cur = ui.review.cur; render(); }
  }
}

export async function initResume() {
  try { await restore(); } catch (e) { logErr('ripresa', e); }
  let last = '', timer = 0, off = false;
  const save = () => {
    clearTimeout(timer); timer = 0;
    if (off) return;
    const ui = snapshot(), s = JSON.stringify(ui);
    if (s !== last) { last = s; chrome.storage.local.set({ [KEY]: ui }).catch((e) => logErr('ripresa', e)); }
  };
  const soon = () => { timer ||= setTimeout(save, 400); };
  new MutationObserver(soon).observe(document.querySelector('main'), { subtree: true, childList: true, attributes: true, attributeFilter: ['hidden', 'class'] });
  document.addEventListener('click', (e) => { off = !!e.target.closest?.('#btn-wipe'); soon(); }, true);   // dopo «Elimina tutti i dati» non si riscrive nulla
  document.addEventListener('visibilitychange', () => { if (document.hidden) save(); });
}
