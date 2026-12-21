import test from 'node:test';
import assert from 'node:assert/strict';
import { Chess } from '../extension/lib/chess.js';
import { MATES } from '../extension/data/mates.js';
import { mateItems } from '../extension/training.js';

test('schemi di matto: posizioni di matto reali ed esercizi con soluzione unica', () => {
  assert.ok(MATES.length >= 20);
  const ids = new Set();
  for (const m of MATES) {
    assert.ok(!ids.has(m.id)); ids.add(m.id);
    assert.ok([1, 2, 3].includes(m.level) && m.it && m.en && m.source.startsWith('https://en.wikipedia.org/'), m.id);
    assert.ok(new Chess(m.mated).isCheckmate(), `${m.id}: non è matto`);
    assert.ok(m.puzzles.length <= 3);
    for (const p of m.puzzles) {
      const c = new Chess(p.fen);
      assert.equal(c.turn(), 'w');
      const mates = c.moves({ verbose: true }).filter((x) => { const d = new Chess(p.fen); d.move(x); return d.isCheckmate(); });
      assert.equal(mates.length, 1, `${m.id}: matto non unico`);
      assert.equal(mates[0].from + mates[0].to, p.uci); assert.equal(mates[0].san, p.san);
    }
  }
  for (const l of [1, 2, 3]) assert.ok(MATES.some((m) => m.level === l));
});

test('mateItems: esercizi ben formati, id unici', () => {
  const m = MATES.find((x) => x.puzzles.length > 1), items = mateItems(m, 'en', 1000);
  assert.equal(items.length, m.puzzles.length);
  for (const it of items) assert.ok(it.kind === 'line' && it.mate && it.white && it.good.length === 1 && it.note);
  assert.equal(new Set(items.map((x) => x.id)).size, items.length);
  assert.deepEqual(mateItems({ id: 'x', puzzles: [] }), []);
});
