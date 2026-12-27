// «Gestisci esercizi» in Allenati: elenco con ricerca, rimozione di un esercizio o di tutti quelli mostrati, con «Annulla».
import { esc, icon } from '../ui.js';
import { t } from '../i18n.js';
import { norm } from '../openings.js';
import { addRemoved, hideMove, kindOf } from '../training.js';
import { cleanItems } from '../sanitize.js';
import { safeSet } from '../store.js';

const PAGE = 30;
export const ctxText = (it) => t(it.strategy ? 'tr.ctxStr' : it.drill ? 'tr.ctxTac' : it.ending ? 'tr.ctxEnd' : it.mate ? 'tr.ctxMate' : it.game ? 'tr.ctxGame' : it.book ? 'tr.ctxBook' : 'tr.ctx', { opp: it.drill ? hideMove(it.opp, it.bestSan) : it.opp, m: Math.floor(it.ply / 2) + 1 });
const same = (a, b) => a.id === b.id && a.me === b.me;

let open = false, query = '', limit = PAGE, armed = false, undo = null;
export const canUndo = () => !!undo;

async function read() {
  const r = await chrome.storage.local.get(['tr:items', 'tr:removed']);
  return { items: cleanItems(r['tr:items']), removed: Array.isArray(r['tr:removed']) ? r['tr:removed'] : [] };
}
async function remove(list) {
  const { items, removed } = await read();
  await safeSet({ 'tr:items': items.filter((x) => !list.some((y) => same(x, y))), 'tr:removed': addRemoved(removed, list.map((x) => x.id)) });
  undo = list;
}
async function restore() {
  if (!undo) return;
  const { items, removed } = await read(), ids = new Set(undo.map((x) => x.id));
  await safeSet({ 'tr:items': [...items, ...undo.filter((y) => !items.some((x) => same(x, y)))].sort((a, b) => b.t - a.t), 'tr:removed': removed.filter((id) => !ids.has(id)) });
  undo = null;
}

/** Disegna la gestione sotto Allenati. `items`: esercizi già filtrati per tipo; `refresh`: ridisegna la scheda dopo una modifica. */
export function manage(box, items, refresh) {
  const d = document.createElement('details');
  d.className = 'card tmanage'; d.open = open;
  d.innerHTML = `<summary>${t('tr.manage')}</summary><input type="search" class="studyq tm-q" autocomplete="off" spellcheck="false" placeholder="${esc(t('st.find'))}" aria-label="${esc(t('st.find'))}"><div class="tm-list"></div>`;
  const note = document.createElement('p');
  note.className = 'ev tm-undo'; note.setAttribute('role', 'status'); note.hidden = !undo;
  if (undo) note.innerHTML = `${esc(t('tr.removedN', { n: undo.length }))} <button type="button" class="link" data-undo>${t('tr.undo')}</button>`;
  box.append(note);
  box.addEventListener('click', async (e) => { if (e.target.closest('[data-undo]')) { await restore(); refresh(); } });
  if (!items.length) return;
  box.append(d);
  const list = d.querySelector('.tm-list'), q = d.querySelector('.tm-q');
  q.value = query;
  const matching = () => {
    const words = norm(query).split(' ').filter(Boolean);
    return items.filter((x) => { const hay = norm(`${ctxText(x)} ${t('tr.k.' + kindOf(x))}`); return words.every((w) => hay.includes(w)); });
  };
  const draw = () => {
    const found = matching();
    const rows = found.slice(0, limit).map((x, i) => `<li><span><b>${esc(ctxText(x))}</b><span class="ev">${esc(t('tr.k.' + kindOf(x)))} · ${esc(t((x.box || 0) >= 3 ? 'tr.learned' : 'tr.learning'))}</span></span><button type="button" class="icon-btn" data-del="${i}" aria-label="${esc(`${t('tr.remove')}: ${ctxText(x)}`)}">${icon('x', 14)}<span>${t('tr.remove')}</span></button></li>`).join('');
    const more = found.length > limit ? `<button type="button" class="link" data-more>${t('tr.more', { n: found.length - limit })}</button>` : '';
    const all = found.length > 1 ? `<button type="button" class="link tm-all" data-all>${esc(t(armed ? 'tr.removeSure' : 'tr.removeAll', { n: found.length }))}</button>` : '';
    list.innerHTML = found.length ? `<ul>${rows}</ul>${more}${all}` : `<p class="ev">${t('st.noRes')}</p>`;
  };
  draw();
  d.addEventListener('toggle', () => { open = d.open; });
  q.addEventListener('input', () => { query = q.value; limit = PAGE; armed = false; draw(); });
  box.addEventListener('click', async (e) => {
    if (e.target.closest('[data-more]')) { limit += PAGE; draw(); return; }
    const del = e.target.closest('[data-del]');
    if (del) { armed = false; await remove([matching()[+del.dataset.del]]); refresh(); return; }
    if (e.target.closest('[data-all]')) {   // serve un secondo tocco: nel pannello laterale non c'è un dialogo di conferma affidabile
      if (!armed) { armed = true; draw(); return; }
      armed = false; await remove(matching()); refresh();
    }
  });
}
