// Piano di 7 giorni dai propri errori (logica pura). Si rifà ogni lunedì sulle ultime partite analizzate.
import { DAY, dayKey, isMine } from './training.js';
import { summarizeProgress } from './progress.js';
import { compare, defaults } from './bands.js';

export const MIN_GAMES = 3;
export const DAILY = 5;
const avg = (a) => { const v = a.filter((x) => typeof x === 'number'); return v.length ? +(v.reduce((s, x) => s + x, 0) / v.length).toFixed(2) : null; };

const noon = (now) => { const d = new Date(now); d.setHours(12, 0, 0, 0); return d; };
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
export const monday = (now) => { const d = noon(now); return addDays(d, -((d.getDay() + 6) % 7)); };

/** Errori a partita e punti persi per fase in un gruppo di partite. */
export const metrics = (rs) => ({
  games: rs.length,
  errors: avg(rs.map((r) => (r.k.blunder || 0) + (r.k.mistake || 0))),
  phase: Object.fromEntries(['opening', 'middle', 'end'].map((p) => [p, avg(rs.map((r) => r.ph[p]))])),
});

// Le ultime 30 partite degli ultimi 60 giorni; se sono poche, le ultime 30 in assoluto.
function recent(records, now) {
  const all = records.slice().sort((a, b) => b.t - a.t);
  const fresh = all.filter((r) => r.t * 1000 >= now - 60 * DAY);
  return (fresh.length >= MIN_GAMES ? fresh : all).slice(0, 30);
}

// Con i dati di fascia: la fase in cui si perde di più rispetto agli altri e l'apertura che rende meno di quanto renda a loro.
function versusBand(records, bands) {
  const d = bands && defaults(records, bands);
  if (!d) return {};
  const c = compare(records, bands, d.speed, d.band);
  const phase = c.rows.filter((r) => ['opening', 'middle', 'end'].includes(r.key) && r.worse && r.them > 0).sort((a, b) => b.you / b.them - a.you / a.them)[0];
  const open = c.openings.find((o) => o.you <= o.them - 5);
  return { area: phase?.key, opening: open ? { key: open.name, pct: open.you / 100 } : null };
}

export function makePlan(records, now = Date.now(), bands = null) {
  const rs = recent(records, now);
  if (rs.length < MIN_GAMES) return null;
  const s = summarizeProgress(rs);
  if (!s) return null;
  const rel = versusBand(rs, bands);
  const area = rel.area || s.worstPhase || 'middle';
  const opening = rel.opening || s.weakOpenings.filter((o) => o.pct < 0.5).sort((a, b) => a.pct - b.pct)[0] || null;
  const start = monday(now), today = (noon(now).getDay() + 6) % 7;
  // due sessioni di apertura nei giorni che restano; di domenica non ne resta nessuna, quindi una oggi
  const first = today === 1 ? 1 : today + 1, openDays = first > 6 && today > 3 ? [today] : [first, 3];
  const days = [];
  for (let i = today; i < 7; i++) {   // i giorni già passati della settimana non si creano: niente arretrati finti
    const tasks = [{ kind: 'due', n: DAILY, done: 0 }];
    if (i === 2 || i === 5) tasks.push({ kind: 'cold', n: DAILY, done: 0 });
    if (i === today || i === 2 || i === 4) tasks.push({ kind: 'study', area, n: 1, done: 0 });
    if (opening && openDays.includes(i)) tasks.push({ kind: 'study', area: 'line', name: opening.key, n: 1, done: 0 });
    days.push({ date: dayKey(addDays(start, i)), tasks });
  }
  const goals = [{ kind: 'errors' }, { kind: 'phase', area }];
  if (opening) goals.push({ kind: 'opening', name: opening.key, pct: Math.round(opening.pct * 100) });
  return { weekStart: dayKey(start), goals, days, baseline: metrics(rs) };
}

/** Il piano di questa settimana: quello salvato se è ancora valido, altrimenti uno nuovo con il consuntivo del precedente. */
export function currentPlan(saved, records, now = Date.now(), bands = null) {
  // anche un piano della settimana dopo si tiene (orologio tornato indietro, viaggio, backup), ma non uno più lontano
  if (saved && saved.weekStart >= dayKey(monday(now)) && saved.weekStart <= dayKey(addDays(monday(now), 7))) return saved;
  const fresh = makePlan(records, now, bands);
  if (fresh && saved?.weekStart) {
    const from = new Date(saved.weekStart + 'T00:00:00').getTime(), to = addDays(new Date(from), 7).getTime();
    const week = records.filter((r) => r.t * 1000 >= from && r.t * 1000 < to);
    const m = metrics(week);
    fresh.last = { games: m.games, before: saved.baseline?.errors ?? null, after: m.errors };
  }
  return fresh;
}

/** Attività di oggi, più le lezioni non fatte nei giorni scorsi (gli esercizi non si accumulano). */
export function todayTasks(plan, now = Date.now()) {
  const key = dayKey(now), out = [], seen = new Map();
  const add = (d, t, i, carried) => {
    const id = t.kind + '|' + (t.area || '') + '|' + (t.name || '');
    const row = { ...t, date: d.date, i, carried };
    if (!seen.has(id)) { seen.set(id, out.push(row) - 1); return; }
    const k = seen.get(id);
    if (out[k].done >= out[k].n && t.done < t.n) out[k] = row;   // quella già fatta non deve nascondere l'arretrata
  };
  plan.days.filter((d) => d.date === key).forEach((d) => d.tasks.forEach((t, i) => add(d, t, i, false)));
  plan.days.filter((d) => d.date < key).forEach((d) => d.tasks.forEach((t, i) => { if (t.kind === 'study' && t.done < t.n) add(d, t, i, true); }));
  return out;
}

const setTask = (plan, date, i, fn) => ({ ...plan, days: plan.days.map((d) => (d.date === date ? { ...d, tasks: d.tasks.map((t, k) => (k === i ? fn(t) : t)) } : d)) });

/** Un esercizio svolto oggi (`due` = ripasso normale, `cold` = ripasso a freddo). */
export function tick(plan, kind, now = Date.now()) {
  const d = plan.days.find((x) => x.date === dayKey(now));
  const i = d ? d.tasks.findIndex((t) => t.kind === kind) : -1;
  return i < 0 ? plan : setTask(plan, d.date, i, (t) => ({ ...t, done: Math.min(t.n, t.done + 1) }));
}

export const toggleStudy = (plan, date, i) => setTask(plan, date, i, (t) => ({ ...t, done: t.done ? 0 : 1 }));

/** Avanzamento di un obiettivo nella settimana: { done, target }. */
export function goalProgress(plan, goal) {
  const mine = (t) => (goal.kind === 'errors' ? t.kind !== 'study' : t.kind === 'study' && (goal.kind === 'phase' ? t.area === goal.area : t.area === 'line'));
  const list = plan.days.flatMap((d) => d.tasks).filter(mine);
  return { done: list.reduce((s, t) => s + t.done, 0), target: list.reduce((s, t) => s + t.n, 0) };
}

/** Posizioni da ripassare «a freddo»: errori propri ormai maturi, oppure mai ripassati e di almeno una settimana fa. */
export function coldItems(items, me, now = Date.now(), n = DAILY) {
  return items.filter((x) => x.kind !== 'line' && isMine(x, me) && x.me !== '' && x.due <= now
    && ((x.box || 0) >= 3 || (!x.seen && now - (x.t || 0) * 1000 >= 7 * DAY)))
    .sort((a, b) => a.due - b.due || b.loss - a.loss).slice(0, n);
}
