import test from 'node:test';
import assert from 'node:assert/strict';
import { Chess } from '../extension/lib/chess.js';
import { MATES } from '../extension/data/mates.js';
import { mateItem } from '../extension/training.js';

test('schemi di matto: posizioni di matto reali ed esercizi con soluzione unica', () => {
  assert.ok(MATES.length >= 20);
  const ids = new Set();
  for (const m of MATES) {
    assert.ok(!ids.has(m.id)); ids.add(m.id);
    assert.ok([1, 2, 3].includes(m.level) && m.it && m.en && m.source.startsWith('https://en.wikipedia.org/'), m.id);
    assert.ok(new Chess(m.mated).isCheckmate(), `${m.id}: non è matto`);
    if (m.puzzle) {
      const c = new Chess(m.puzzle.fen);
      assert.equal(c.turn(), 'w');
      const mates = c.moves({ verbose: true }).filter((x) => { const d = new Chess(m.puzzle.fen); d.move(x); return d.isCheckmate(); });
      assert.equal(mates.length, 1, `${m.id}: matto non unico`);
      assert.equal(mates[0].from + mates[0].to, m.puzzle.uci); assert.equal(mates[0].san, m.puzzle.san);
    }
  }
  for (const l of [1, 2, 3]) assert.ok(MATES.some((m) => m.level === l));
});

test('mateItem: esercizio ben formato', () => {
  const it = mateItem(MATES.find((m) => m.puzzle), 'en', 1000);
  assert.ok(it.kind === 'line' && it.mate && it.white && it.good.length === 1 && it.note);
  assert.equal(mateItem({ id: 'x', puzzle: null }), null);
});
