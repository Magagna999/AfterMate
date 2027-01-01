// Casi limite: ora legale, orologio indietro, lezioni riportate, dati importati rovinati, troppi profili.
import test from 'node:test';
import assert from 'node:assert/strict';
import { streak } from '../extension/training.js';
import { currentPlan, metrics, todayTasks } from '../extension/plan.js';
import { cleanDays, cleanPlan, cleanProfiles, cleanRecords } from '../extension/sanitize.js';
import { mergeBackup, parseBackup } from '../extension/backup.js';

test('la serie di giorni non si spezza con il cambio dell’ora', (ctx) => {
  const old = process.env.TZ;
  process.env.TZ = 'Europe/Rome';   // in UTC il difetto non si vede: il fuso va fissato qui
  ctx.after(() => { if (old === undefined) delete process.env.TZ; else process.env.TZ = old; });
  assert.equal(streak({ '2027-03-27': 1, '2027-03-28': 1, '2027-03-29': 1 }, new Date(2027, 2, 29, 0, 30).getTime()), 3);
  assert.equal(streak({ '2027-10-30': 1, '2027-10-31': 1, '2027-11-01': 1 }, new Date(2027, 10, 1, 0, 30).getTime()), 3);
});

const plan = (weekStart, days) => ({ weekStart, goals: [], days, baseline: { errors: 1 } });
const study = (done) => ({ kind: 'study', area: 'end', n: 1, done });

test('un piano della settimana prossima (orologio indietro) si tiene, uno lontanissimo no', () => {
  const now = new Date(2027, 0, 6, 12).getTime(), next = plan('2027-01-11', []);
  assert.equal(currentPlan(next, [], now), next);
  assert.equal(currentPlan(plan('2028-01-10', []), [], now), null);
  assert.equal(currentPlan(plan('2026-12-28', []), [], now), null);
});

test('la lezione arretrata compare anche se quella di oggi è già fatta', () => {
  const now = new Date(2027, 0, 6, 12).getTime();
  const p = (done) => plan('2027-01-04', [{ date: '2027-01-05', tasks: [study(0)] }, { date: '2027-01-06', tasks: [study(done)] }]);
  assert.deepEqual(todayTasks(p(1), now).map((t) => [t.date, t.done]), [['2027-01-05', 0]]);
  assert.deepEqual(todayTasks(p(0), now).map((t) => t.date), ['2027-01-06']);
});

test('dati rovinati: niente NaN, giorni ripuliti, piano con date o aree impossibili', () => {
  const ok = { id: 'a', me: 'x', t: 1, moves: 30, tc: 'blitz', white: true, score: 1, acc: 80, opening: 'Italian Game', k: { blunder: 1 }, ph: { opening: 1, middle: null, end: 2 } };
  const bad = [{ ...ok, score: 'x' }, { ...ok, acc: 'x' }, { ...ok, opening: 5 }, { ...ok, k: { blunder: 'x' } }, { ...ok, ph: { opening: 'x' } }];
  assert.deepEqual(cleanRecords([ok, ...bad]), [ok]);
  assert.deepEqual(parseBackup(JSON.stringify({ format: 'chessking-backup', records: [ok, ...bad], items: [] })).records, [ok]);
  assert.equal(metrics(cleanRecords([ok, ...bad])).errors, 1);
  assert.deepEqual(cleanDays({ '': { '2027-01-05': 2, '2027-02-31': 1, '2027-01-06': 'x', '2027-01-07': -1 }, y: 'x' }), { '': { '2027-01-05': 2 } });
  assert.deepEqual(cleanDays({ '2027-01-05': 2, '2027-01-06': null }), { '2027-01-05': 2 });
  assert.equal(cleanPlan(plan('2027-02-31', [])), null);
  const c = cleanPlan({ ...plan('2027-01-04', [{ date: '2027-13-01', tasks: [] }]), goals: [{ kind: 'phase', area: 'boh' }, { kind: 'phase', area: 'end' }] });
  assert.deepEqual([c.days, c.goals], [[], [{ kind: 'phase', area: 'end' }]]);
});

test('oltre venti profili restano quello in uso e i più recenti', () => {
  const many = (p, at) => Object.fromEntries(Array.from({ length: 20 }, (_, i) => [p + i, { name: p + i, createdAt: 1, lastSeenAt: at + i }]));
  const merged = mergeBackup({ me: 'a0', profiles: many('a', 100) }, { records: [], items: [], profiles: many('b', 1000), settings: {} }).profiles;
  assert.equal(Object.keys(merged).length, 20);
  assert.ok(merged.a0 && merged.b19 && !merged.a1);
  assert.equal(Object.keys(cleanProfiles({ ...many('a', 100), ...many('b', 1000) })).filter((k) => k.startsWith('b')).length, 20);
});
