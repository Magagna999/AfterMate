// Il piano della settimana in «Allenati», con il promemoria di oggi nella scheda Partita.
import { $, me } from './shared.js';
import { coldItems, currentPlan, goalProgress, tick, todayTasks, toggleStudy } from '../plan.js';
import { keyOf, okName } from '../profiles.js';
import { isOwnError, pickDue } from '../training.js';
import { cleanItems, cleanProfiles, cleanRecords } from '../sanitize.js';
import { safeSet } from '../store.js';
import { esc, icon } from '../ui.js';
import { t } from '../i18n.js';
import { openOpening } from './openings.js';

let shown = null, startSession = () => {};
export const onPlanSession = (fn) => { startSession = fn; };

// Legge il piano del profilo in uso, creandolo o rinnovandolo se serve.
async function load() {
  if (!okName(me())) return null;
  const key = keyOf(me());
  const s = await chrome.storage.local.get(['profiles', 'st:records', 'tr:items']);
  const profiles = cleanProfiles(s.profiles), p = profiles[key];
  const records = cleanRecords(s['st:records']).filter((r) => r.me === key);
  const bands = await import('../data/bands.js').then((m) => m.BANDS).catch(() => null);
  const plan = currentPlan(p?.plan, records, Date.now(), bands);
  if (plan && p && plan !== p.plan) await safeSet({ profiles: { ...profiles, [key]: { ...p, plan } } });
  return { key, plan, items: cleanItems(s['tr:items']), games: records.length };
}

async function save(fn) {
  if (!okName(me())) return;
  const key = keyOf(me()), profiles = cleanProfiles((await chrome.storage.local.get('profiles')).profiles), p = profiles[key];
  if (p?.plan) await safeSet({ profiles: { ...profiles, [key]: { ...p, plan: fn(p.plan) } } });
}
export const planTick = (kind) => save((plan) => tick(plan, kind));

const areaName = (x) => (x.area === 'line' || x.kind === 'opening' ? x.name : t('pr.phase.' + x.area).replace(/ \(.*\)$/, ''));

// Quante posizioni si possono davvero fare oggi per quel tipo di attività.
const available = (d, kind) => (kind === 'cold' ? coldItems(d.items, me()) : pickDue(d.items.filter(isOwnError), me())).length;

function row(d, x, i) {
  const done = x.done >= x.n;
  if (x.kind === 'study') {
    return `<li class="${done ? 'done' : ''}"><span><b>${esc(t('pn.lesson', { what: areaName(x) }))}</b>${x.carried ? `<span class="ev">${esc(t('pn.carried'))}</span>` : ''}</span>
      <button type="button" class="link" data-open="${i}">${esc(t('pn.open'))}</button><button type="button" class="gchip gf${done ? ' on' : ''}" data-done="${i}" aria-pressed="${done}">${icon('check', 12)} ${esc(t('pn.done'))}</button></li>`;
  }
  const left = done ? 0 : available(d, x.kind);
  const note = done ? t('pn.done') : left ? `${x.done}/${x.n}` : t(x.kind === 'cold' ? 'pn.noCold' : 'pn.noDue');
  return `<li class="${done ? 'done' : ''}"><span><b>${esc(t(x.kind === 'cold' ? 'pn.cold' : 'pn.due'))}</b><span class="ev">${esc(note)}</span></span>${left ? `<button type="button" class="link" data-run="${x.kind}">${esc(t('pn.start'))}</button>` : ''}</li>`;
}

export async function renderPlan() {
  const box = $('plan-box');
  const d = await load();
  const idle = () => !$('train-play').hidden || !$('play').hidden || !$('coords').hidden;
  box.hidden = !d || idle();
  if (!d) { $('today').hidden = true; return; }
  shown = d;
  if (!d.plan) { box.innerHTML = `<div class="card plan"><h4>${icon('flame', 14)}${esc(t('pn.title'))}</h4><p class="ev">${esc(t('pn.need', { n: 3 }))}</p></div>`; paintToday(d); return; }
  const tasks = todayTasks(d.plan), last = d.plan.last;
  d.tasks = tasks;
  const goals = d.plan.goals.map((g) => {
    const { done, target } = goalProgress(d.plan, g);
    if (!target) return '';   // un piano salvato prima poteva avere un obiettivo senza attività
    const label = g.kind === 'errors' ? t('pn.gErrors') : g.kind === 'phase' ? t('pn.gPhase', { what: areaName(g) }) : t('pn.gOpening', { what: g.name, pct: g.pct });
    return `<li><span>${esc(label)}</span><span class="ev">${done}/${target}</span></li>`;
  }).join('');
  const review = last ? `<p class="ev">${esc(last.games ? t('pn.last', { a: last.before ?? '–', b: last.after ?? '–', n: last.games }) : t('pn.lastNone'))}</p>` : '';
  box.innerHTML = `<div class="card plan"><h4>${icon('flame', 14)}${esc(t('pn.title'))}</h4>${review}
    <ul class="pgoals">${goals}</ul><h5>${esc(t('pn.today'))}</h5>${tasks.length ? `<ul class="ptasks">${tasks.map((x, i) => row(d, x, i)).join('')}</ul>` : `<p class="ev">${esc(t('pn.later'))}</p>`}
    <p class="ev small">${esc(t('pn.note'))}</p></div>`;
  paintToday(d);
}

function paintToday(d) {
  const left = (d.tasks || (d.plan ? todayTasks(d.plan) : [])).filter((x) => x.done < x.n && (x.kind === 'study' || available(d, x.kind))).length;
  $('today').hidden = !left;
  if (left) $('today-text').textContent = t(left === 1 ? 'pn.banner1' : 'pn.banner', { n: left });
}

function openStudy(x) {
  if (x.area === 'line') { openOpening(x.name); return; }
  document.querySelector('.tab[data-tab="openings"]').click();
  document.querySelector(`#study-sw [data-study="${{ opening: 'openings', middle: 'strategy', end: 'endings' }[x.area]}"]`).click();
}

$('plan-box').addEventListener('click', async (e) => {
  const run = e.target.closest('[data-run]'), open = e.target.closest('[data-open]'), done = e.target.closest('[data-done]');
  if (run) startSession(run.dataset.run);
  else if (open) openStudy(shown.tasks[+open.dataset.open]);
  else if (done) {
    const x = shown.tasks[+done.dataset.done];
    await save((plan) => toggleStudy(plan, x.date, x.i));
    await renderPlan();
    $('plan-box').querySelector(`[data-done="${done.dataset.done}"]`)?.focus();
  }
});
$('today').addEventListener('click', () => document.querySelector('.tab[data-tab="train"]').click());
