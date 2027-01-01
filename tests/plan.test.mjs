import { isOwnError } from '../extension/training.js';
// Profili locali e piano settimanale.
import test from 'node:test';
import assert from 'node:assert/strict';
import { activate, removeProfile, okName } from '../extension/profiles.js';
import { coldItems, currentPlan, goalProgress, makePlan, tick, todayTasks, toggleStudy } from '../extension/plan.js';
import { cleanPlan, cleanProfiles } from '../extension/sanitize.js';
import { buildBackup, mergeBackup, parseBackup } from '../extension/backup.js';

const MON = new Date(2027, 0, 4, 10).getTime(), DAY = 86400000;
const rec = (i, { end = 6, opening = 'French Defense', score = 0, t = MON / 1000 - 86400 - i * 3600, errors = 2, me = 'giulia' } = {}) =>
  ({ id: 'g' + i, me, t, score, acc: 70, moves: 30, white: true, tc: 'blitz', opening, k: { blunder: errors, mistake: 0, inacc: 0, brill: 0 }, ph: { opening: 1, middle: 2, end } });
const RECS = [1, 2, 3, 4].map((i) => rec(i));

test('profili: nome controllato, i vuoti spariscono, la rimozione tocca solo i suoi dati', () => {
  assert.ok(okName(' Marco_1 ')); assert.ok(!okName('mar co')); assert.ok(!okName('../x'));
  let p = activate({}, 'Marco', {}, 1);
  p = activate(p, 'Marcp', {}, 2);   // scritto male e senza dati
  assert.deepEqual(Object.keys(p), ['marcp']);
  p = activate({ marco: { name: 'Marco', createdAt: 1, lastSeenAt: 1 } }, 'Giulia', { records: [{ me: 'marco' }] }, 5);
  assert.deepEqual(Object.keys(p).sort(), ['giulia', 'marco']);
  const r = removeProfile({ profiles: p, items: [{ me: 'marco' }, { me: 'giulia' }, { me: '' }], records: [{ me: 'marco' }], days: { marco: { a: 1 }, giulia: {} } }, 'marco');
  assert.deepEqual([Object.keys(r.profiles), r.items.map((x) => x.me), r.records, Object.keys(r.days)], [['giulia'], ['giulia', ''], [], ['giulia']]);
});

test('piano: fase e apertura deboli, giorni da oggi a domenica, lezioni saltate riportate', () => {
  assert.equal(makePlan(RECS.slice(0, 2), MON), null);
  const plan = makePlan(RECS, MON);
  assert.equal(plan.weekStart, '2027-01-04');
  assert.equal(plan.days.length, 7);
  assert.deepEqual(plan.goals.map((g) => [g.kind, g.area || g.name]), [['errors', undefined], ['phase', 'end'], ['opening', 'French Defense']]);
  assert.deepEqual(cleanPlan(JSON.parse(JSON.stringify(plan))).days, plan.days);
  assert.equal(makePlan(RECS, MON + 6 * DAY).days.length, 1);
  const tue = todayTasks(plan, MON + DAY);
  assert.ok(tue.some((x) => x.kind === 'study' && x.area === 'end' && x.carried));
  assert.ok(!tue.some((x) => x.kind === 'due' && x.carried));
});

test('piano: avanzamento, rinnovo del lunedì con consuntivo', () => {
  let plan = makePlan(RECS, MON);
  for (let i = 0; i < 9; i++) plan = tick(plan, 'due', MON);
  assert.equal(plan.days[0].tasks[0].done, 5);
  const study = todayTasks(plan, MON).find((x) => x.kind === 'study');
  plan = toggleStudy(plan, study.date, study.i);
  assert.equal(goalProgress(plan, { kind: 'phase', area: 'end' }).done, 1);
  assert.equal(currentPlan(plan, RECS, MON + 3 * DAY), plan);
  const week = [rec(9, { t: (MON + DAY) / 1000, errors: 1 })];
  const next = currentPlan(plan, [...RECS, ...week], MON + 7 * DAY);
  assert.equal(next.weekStart, '2027-01-11');
  assert.deepEqual(next.last, { games: 1, before: 2, after: 1 });
});

test('ripasso a freddo: solo errori propri maturi o vecchi di una settimana mai ripassati', () => {
  const it = (id, o) => ({ id, me: 'giulia', box: 0, due: 0, loss: 1, t: MON / 1000 - 10 * 86400, ...o });
  const items = [it('vecchio'), it('maturo', { box: 3, seen: 3 }), it('fresco', { t: MON / 1000 }), it('visto', { seen: 1 }), it('altro', { me: 'marco' }), it('studio', { me: '' }), it('linea', { kind: 'line' })];
  assert.deepEqual(coldItems(items, 'Giulia', MON).map((x) => x.id).sort(), ['maturo', 'vecchio']);
});

test('backup: i profili viaggiano con il piano; vale quello usato più di recente', () => {
  const plan = makePlan(RECS, MON);
  const profiles = { giulia: { name: 'Giulia', createdAt: 1, lastSeenAt: 10, plan } };
  const b = parseBackup(JSON.stringify(buildBackup({ profiles }, '1.1.0')));
  assert.deepEqual(b.profiles.giulia.plan.days, plan.days);
  assert.equal(mergeBackup({ profiles: { giulia: { name: 'Giulia', createdAt: 1, lastSeenAt: 20 } } }, b).profiles.giulia.lastSeenAt, 20);
  assert.deepEqual(cleanProfiles({ 'X y': {}, giulia: { name: 'altro' } }), {});
  assert.deepEqual(parseBackup(JSON.stringify({ format: 'chessking-backup', records: [], items: [] })).profiles, {});
});

test('ogni giorno della settimana: nessun obiettivo senza attività', () => {
  for (let d = 0; d < 7; d++) {
    const now = new Date(2027, 0, 4 + d, 12).getTime();   // 4 gennaio 2027 è un lunedì
    const recs = Array.from({ length: 6 }, (_, i) => ({ id: 'w' + i, me: 'a', t: Math.floor(now / 1000) - (i + 1) * 86400, white: true, tc: 'blitz', opp: 'x', score: 0, result: 'resigned', acc: 60, moves: 30, opening: 'Italian Game', eg: null, ph: { opening: 2, middle: 7, end: 3 }, k: { blunder: 2, mistake: 1, inacc: 1, brill: 0 } }));
    const plan = makePlan(recs, now);
    assert.equal(plan.goals.length, 3, `giorno ${d}`);
    for (const g of plan.goals) assert.ok(goalProgress(plan, g).target > 0, `giorno ${d}: ${g.kind}`);
    assert.ok(todayTasks(plan, now).length, `giorno ${d}`);
  }
});

test('il ripasso del piano conta solo gli errori delle proprie partite', () => {
  assert.ok(isOwnError({ me: 'a' }));
  for (const x of [{ me: '' }, { me: 'a', kind: 'line' }, { me: 'a', kind: 'line', book: true }, { me: '', kind: 'line', drill: true }]) assert.equal(isOwnError(x), false);
});
