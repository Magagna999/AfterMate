import { $, S, arrow, me, pieceImg } from './shared.js';
import { Chess } from '../lib/chess.js';
import { esc, icon } from '../ui.js';
import { DAILY_GOAL, addPractice, dayKey, grade, isCorrect, isOwnError, pickDaily, pickDue, sanFor, streak, isMine, kindOf, KINDS } from '../training.js';
import { t } from '../i18n.js';
import { ankiTsv } from '../anki.js';
import { safeSet } from '../store.js';
import { cleanDays, cleanItems } from '../sanitize.js';
import { canUndo, ctxText, manage } from './manage.js';
import { onPlanSession, planTick, renderPlan } from './plan.js';
import { coldItems } from '../plan.js';

// ---------- Allenamento ----------
const loadDays = async () => cleanDays(cleanDays((await chrome.storage.local.get('tr:days'))['tr:days'])[me().toLowerCase()]);
async function markPractice(cold, item) {
  if (cold || isOwnError(item)) await planTick(cold ? 'cold' : 'due');   // la serie di giorni conta tutto, il piano solo i tuoi errori
  const all = cleanDays((await chrome.storage.local.get('tr:days'))['tr:days']), m = me().toLowerCase();
  await safeSet({ 'tr:days': { ...all, [m]: addPractice(cleanDays(all[m]), Date.now()) } });
}
async function loadItems() { return cleanItems((await chrome.storage.local.get('tr:items'))['tr:items']).filter((x) => isMine(x, me())); }
let kind = '';   // filtro per tipo di esercizio ('' = tutti)
export async function trainHome(msg = '') {
  if (!$('play').hidden || !$('coords').hidden) return;   // si sta giocando contro il computer o con le coordinate
  $('play-open').hidden = false; $('co-open').hidden = false;
  const every = await loadItems();
  await renderPlan();
  if (!$('play').hidden || !$('coords').hidden) return;
  if (kind && !every.some((x) => kindOf(x) === kind)) kind = '';
  const all = kind ? every.filter((x) => kindOf(x) === kind) : every, due = pickDue(all, me(), Date.now(), 1000), today5 = pickDaily(all, me(), Date.now(), DAILY_GOAL);
  $('train-empty').hidden = every.length > 0; $('train-play').hidden = true;
  const out = $('train-home');
  if (!every.length) {   // tutto rimosso: resta solo «Annulla»
    out.innerHTML = '';
    if (canUndo()) { $('train-empty').hidden = true; const box = document.createElement('div'); out.append(box); manage(box, [], trainHome); }
    return;
  }
  const present = KINDS.filter((k) => every.some((x) => kindOf(x) === k));
  const chips = present.length > 1 ? `<div class="gchips" id="t-kinds">${['', ...present].map((k) => `<button type="button" class="gchip gf${kind === k ? ' on' : ''}" data-kind="${k}" aria-pressed="${kind === k}">${t(k ? 'tr.k.' + k : 'tr.k.all')} (${k ? every.filter((x) => kindOf(x) === k).length : every.length})</button>`).join('')}</div>` : '';
  const learned = all.filter((x) => x.box >= 3).length;
  const days = await loadDays(), st = streak(days), today = days[dayKey(Date.now())] || 0;
  if (!$('play').hidden || !$('coords').hidden) return;   // il gioco è stato aperto mentre si leggeva l'archivio
  const goal = `<div class="goal"><div class="goalhead"><b>${icon('flame', 16)} ${t(st === 0 ? 'tr.streak0' : st === 1 ? 'tr.streak1' : 'tr.streak', { n: st })}</b><span>${t('tr.today', { n: Math.min(today, DAILY_GOAL), g: DAILY_GOAL })}</span></div><div class="gbar"><i style="width:${Math.min(100, Math.round((today / DAILY_GOAL) * 100))}%"></i></div></div>`;
  out.innerHTML = (msg ? `<div class="callout">${icon('info', 18)}<p>${esc(msg)}</p></div>` : '') + goal + chips + `<div class="tstats"><div class="tile"><b>${due.length}</b><span>${t('tr.due')}</span></div><div class="tile"><b>${all.length}</b><span>${t('tr.total')}</span></div><div class="tile"><b>${learned}</b><span>${t('tr.mastered')}</span></div></div>`
    + (due.length ? `<button id="t-start" class="btn primary block"><span>${t('tr.start')}</span></button>` : `<div class="callout study"><img src="mascots/study-s.jpg" alt="" width="56" height="56"><p>${t('tr.none')}</p></div>`);
  out.insertAdjacentHTML('beforeend', `<button type="button" id="t-anki" class="link">${t('tr.anki')}</button>`);
  $('t-anki').addEventListener('click', () => {   // file di testo per «File → Importa» di Anki
    const txt = ankiTsv(all, { findW: t('tr.findW'), findB: t('tr.findB'), link: t('tr.ankiLink'), also: t('tr.ankiAlso') });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([txt], { type: 'text/tab-separated-values' }));
    a.download = 'aftermate-anki-' + new Date().toISOString().slice(0, 10) + '.txt';
    a.click(); URL.revokeObjectURL(a.href);
  });
  if (due.length) $('t-start').addEventListener('click', () => trainStart(today5, all));
  const cold = coldItems(every, me());
  if (cold.length) {
    out.querySelector('#t-anki').insertAdjacentHTML('beforebegin', `<button type="button" id="t-cold" class="btn block">${icon('bulb', 16)}<span>${esc(t('pn.coldBtn', { n: cold.length }))}</span></button>`);
    $('t-cold').addEventListener('click', () => trainStart(cold, every, true));
  }
  out.querySelectorAll('[data-kind]').forEach((b) => b.addEventListener('click', () => { kind = b.dataset.kind; trainHome().then(() => out.querySelector('#t-kinds .on')?.focus()); }));
  const box = document.createElement('div'); out.append(box); manage(box, all, trainHome);
}
function trainStart(list, items, cold = false) { $('plan-box').hidden = true; $('play-open').hidden = true; $('co-open').hidden = true; S.T = { list, i: 0, ok: 0, items, cold }; $('train-home').innerHTML = ''; $('train-play').hidden = false; trainShow(); window.scrollTo(0, 0); }
$('t-quit').addEventListener('click', () => { S.T = null; trainHome(); });
const tFlip = () => !S.T.list[S.T.i].white;
function trainShow() {
  const it = S.T.list[S.T.i]; S.T.item = it; S.T.sel = null; S.T.done = false; S.T.promo = null; $('t-promo').hidden = true;
  $('tbar').style.width = (S.T.i / S.T.list.length) * 100 + '%';
  $('tdot').className = 'dotc ' + (it.white ? 'w' : 'b');
  $('tfind').textContent = t(it.white ? 'tr.findW' : 'tr.findB');
  $('tctx').textContent = S.T.cold ? t('pn.coldHint') : ctxText(it);   // a freddo: da che partita viene si scopre dopo la risposta
  $('tfeed').hidden = true; $('t-next').hidden = true; $('t-show').hidden = false; $('tarrows').innerHTML = '';
  tDraw();
}
function tDraw(mark = {}) {
  const it = S.T.item, c = new Chess(it.fen), flip = tFlip(), bd = $('tboard'); bd.innerHTML = '';
  const rows = c.board();
  const targets = S.T.sel ? c.moves({ square: S.T.sel, verbose: true }).map((m) => m.to) : [];
  for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) {
    const rr = flip ? 7 - r : r, ff = flip ? 7 - f : f, p = rows[rr][ff], sq = 'abcdefgh'[ff] + (8 - rr);
    const d = document.createElement('div'); d.className = (rr + ff) % 2 ? 'd' : 'l';
    if (sq === S.T.sel) d.classList.add('sel');
    d.dataset.sq = sq;
    if (targets.includes(sq)) d.classList.add('tgt');
    if (mark.ok === sq) d.classList.add('okmv'); if (mark.bad === sq) d.classList.add('badmv');
    if (f === 0) d.insertAdjacentHTML('beforeend', `<span class="co r">${8 - rr}</span>`);
    if (r === 7) d.insertAdjacentHTML('beforeend', `<span class="co f">${'abcdefgh'[ff]}</span>`);
    if (p) d.appendChild(pieceImg(p));
    d.tabIndex = 0; d.setAttribute('role', 'button');
    d.setAttribute('aria-label', t('pc.label', { sq, piece: p ? `${t('pc.' + p.type)} ${t(p.color === 'w' ? 'pc.w' : 'pc.b2')}` : t('pc.empty') }));
    d.addEventListener('click', () => tClick(sq));
    d.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); S.T.kb = true; tClick(sq); } });
    bd.appendChild(d);
  }
  if (S.T.kb && S.T.focus) { const el = bd.querySelector(`[data-sq="${S.T.focus}"]`); if (el) el.focus(); }
}
async function tClick(sq) {
  if (!S.T || S.T.done) return;
  S.T.focus = sq;
  if (S.T.promo) { S.T.promo = null; S.T.sel = null; $('t-promo').hidden = true; tDraw(); return; }   // un tocco sulla scacchiera annulla la scelta del pezzo
  const it = S.T.item, c = new Chess(it.fen), p = c.get(sq);
  const mine = it.white ? 'w' : 'b';
  if (S.T.sel && S.T.sel !== sq) {
    const mv = c.moves({ square: S.T.sel, verbose: true }).find((m) => m.to === sq);
    if (mv && mv.promotion) { S.T.promo = mv.from + mv.to; $('t-promo').hidden = false; $('t-promo').querySelector('button').focus(); return; }
    if (mv) return tAnswer(mv.from + mv.to);
  }
  S.T.sel = p && p.color === mine ? sq : null;
  tDraw();
}
// Dopo la risposta a freddo: da dove viene la posizione, con il collegamento alla partita se c'è.
function reveal(it) {
  if (!S.T.cold) return '';
  $('tctx').textContent = ctxText(it);
  return /^https:\/\/(www\.)?(chess\.com|lichess\.org)\//.test(it.url || '') ? `<a class="link" href="${esc(it.url)}" target="_blank" rel="noopener noreferrer">${esc(t('pn.game'))}</a>` : '';
}
async function tAnswer(uci) {
  const it = S.T.item, ok = isCorrect(it, uci);
  S.T.done = true; S.T.sel = null;
  if (ok) S.T.ok++;
  tDraw(ok ? { ok: uci.slice(2, 4) } : { bad: uci.slice(2, 4) });
  const san = sanFor(it.fen, uci), flip = tFlip();
  const f = $('tfeed'); f.hidden = false; f.className = 'tfeed ' + (ok ? 'ok' : 'no'); f.setAttribute('role', 'status');
  const sub = (it.kind === 'line') ? (ok ? t('tr.lineOk') : t('tr.lineNo', { best: it.bestSan })) : (ok ? t('tr.okSub', { san, ev: it.ev }) : t('tr.noSub', { best: it.bestSan, ev: it.ev, played: it.playedSan, loss: Math.round(it.loss) }));
  f.innerHTML = `${icon(ok ? 'check' : 'alert', 16)} ${t(ok ? 'tr.ok' : 'tr.no')}<small>${esc(sub)}</small>${it.note ? `<small class="tnote">${esc(it.note)}</small>` : ''}${reveal(it)}`;
  if (!ok) { const b = it.good[0]; $('tarrows').innerHTML = arrow(b.slice(0, 2), b.slice(2, 4), 'var(--arrow-1)', flip, 0.2); }
  $('t-show').hidden = true; $('t-next').hidden = false;
  $('t-next').firstElementChild.textContent = S.T.i + 1 >= S.T.list.length ? t('tr.again') : t('tr.next');
  const upd = grade(it, ok), cold = S.T.cold;
  const all = cleanItems((await chrome.storage.local.get('tr:items'))['tr:items']).map((x) => (x.id === upd.id && x.me === upd.me ? upd : x));
  await safeSet({ 'tr:items': all });
  await markPractice(cold, it);
}
$('t-show').addEventListener('click', () => {
  if (!S.T || S.T.done) return;
  const it = S.T.item, cold = S.T.cold; S.T.done = true; S.T.promo = null; $('t-promo').hidden = true;
  const b = it.good[0]; $('tarrows').innerHTML = arrow(b.slice(0, 2), b.slice(2, 4), 'var(--arrow-1)', tFlip(), 0.2);
  const f = $('tfeed'); f.hidden = false; f.className = 'tfeed no';
  f.innerHTML = `${icon('info', 16)} ${esc(it.bestSan)}<small>${esc(it.kind === 'line' ? t('tr.lineNo', { best: it.bestSan }) : t('tr.noSub', { best: it.bestSan, ev: it.ev, played: it.playedSan, loss: Math.round(it.loss) }))}</small>${it.note ? `<small class="tnote">${esc(it.note)}</small>` : ''}${reveal(it)}`;
  $('t-show').hidden = true; $('t-next').hidden = false;
  $('t-next').firstElementChild.textContent = S.T.i + 1 >= S.T.list.length ? t('tr.again') : t('tr.next');
  chrome.storage.local.get('tr:items').then((r) => safeSet({ 'tr:items': cleanItems(r['tr:items']).map((x) => (x.id === it.id && x.me === it.me ? grade(it, false) : x)) })).then(() => markPractice(cold, it));
});
$('t-promo').addEventListener('click', (e) => {
  const b = e.target.closest('[data-promo]');
  if (!b || !S.T || !S.T.promo) return;
  const uci = S.T.promo + b.dataset.promo; S.T.promo = null; $('t-promo').hidden = true;
  tAnswer(uci);
});
$('t-next').addEventListener('click', () => {
  if (S.T.i + 1 >= S.T.list.length) {
    $('train-play').hidden = true;
    const msg = t('tr.done', { ok: S.T.ok, n: S.T.list.length }); S.T = null;
    trainHome(msg); return;
  }
  S.T.i++; trainShow();
});


// «Inizia» dal piano della settimana
onPlanSession(async (k) => {
  const items = await loadItems(), list = k === 'cold' ? coldItems(items, me()) : pickDaily(items.filter(isOwnError), me(), Date.now(), DAILY_GOAL);
  if (list.length) trainStart(list, items, k === 'cold');
});
$('train-go').addEventListener('click', () => document.querySelector('.tab[data-tab=game]').click());
