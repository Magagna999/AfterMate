// Confronto con la fascia di punteggio.
import test from 'node:test';
import assert from 'node:assert/strict';
import { bandOf, compare, defaults, familyKey } from '../extension/bands.js';
import { BANDS, SOURCE } from '../extension/data/bands.js';
import { makePlan } from '../extension/plan.js';

const ref = { blitz: { 1400: { n: 9000, ev: 900, acc: 80, err: 5, ph: [4, 6, 5], open: { 'french defense': [300, 50, 300, 48], 'french defense advance variation': [0, 0, 0, 0] } } } };
const rec = (i, o = {}) => ({ id: 'r' + i, t: 1_800_000_000 + i, tc: 'blitz', myRating: 1450, acc: 70, white: true, score: 0, opening: 'French Defense Winawer', k: { blunder: 4, mistake: 3 }, ph: { opening: 3, middle: 5, end: 11 }, ...o });

test('fasce e nomi: chess.com e Lichess si incontrano', () => {
  assert.deepEqual([bandOf(1437), bandOf(100), bandOf(2900)], [1400, 600, 2200]);
  assert.equal(familyKey("Queen's  Gambit-Declined"), 'queens gambit declined');
});

test('confronto: ritmo e fascia dal profilo, peggio e meglio, soglie minime', () => {
  const recs = Array.from({ length: 12 }, (_, i) => rec(i));
  assert.deepEqual(defaults(recs, ref), { speed: 'blitz', band: 1400 });
  assert.equal(defaults([rec(1, { tc: 'daily' })], ref), null);
  const c = compare(recs, ref, 'blitz', 1400);
  assert.deepEqual(c.rows.map((r) => [r.key, r.worse]), [['acc', true], ['err', true], ['opening', false], ['middle', false], ['end', true]]);
  assert.deepEqual(c.openings, [{ name: 'French Defense', white: true, n: 12, you: 0, them: 50, worse: true }]);
  const few = compare(recs.slice(0, 4), ref, 'blitz', 1400);
  assert.deepEqual([few.rows, few.openings], [[], []]);
  assert.equal(compare(recs, ref, 'rapid', 1400).ref, null);
});

test('il piano guarda la fase peggiore rispetto alla fascia, non in assoluto', () => {
  const recs = Array.from({ length: 12 }, (_, i) => rec(i, { ph: { opening: 7, middle: 8, end: 7 } }));
  assert.equal(makePlan(recs, Date.now()).goals[1].area, 'middle');
  assert.equal(makePlan(recs, Date.now(), ref).goals[1].area, 'opening');
});

test('i dati inclusi: fasce con abbastanza partite e percentuali sensate', () => {
  assert.match(SOURCE.month, /^\d{4}-\d{2}$/);
  for (const speed of ['blitz', 'rapid']) assert.ok(Object.keys(BANDS[speed]).length >= 6, speed);
  for (const bands of Object.values(BANDS)) {
    for (const c of Object.values(bands)) {
      assert.ok(c.n >= 500 && c.ev >= 100 && c.acc > 50 && c.acc < 100 && c.err > 0 && c.ph.length === 3);
      for (const o of Object.values(c.open)) assert.ok(o.length === 4 && o[1] >= 0 && o[1] <= 100 && o[3] >= 0 && o[3] <= 100);
    }
  }
});
