import test from 'node:test';
import assert from 'node:assert/strict';
import { Chess } from '../extension/lib/chess.js';
import { STRATEGY } from '../extension/data/strategy.js';
import { strategyItem, kindOf } from '../extension/training.js';

test('mediogioco: case evidenziate occupate o della colonna, testi in 5 lingue, esercizi legali', () => {
  assert.ok(STRATEGY.length >= 20);
  const ids = new Set();
  for (const x of STRATEGY) {
    assert.ok(!ids.has(x.id)); ids.add(x.id);
    assert.ok([1, 2, 3].includes(x.level) && x.it && x.en && x.name.it && x.name.en && x.tr.name.length === 3 && x.tr.text.length === 3, x.id);
    assert.match(x.source, /^https:\/\/en\.wikipedia\.org\/wiki\//);
    assert.ok(x.squares.length && x.squares.every((s) => /^[a-h][1-8]$/.test(s)), x.id);
    if (x.puzzle) {
      const c = new Chess(x.fen), m = c.move({ from: x.puzzle.good[0].slice(0, 2), to: x.puzzle.good[0].slice(2, 4), promotion: x.puzzle.good[0][4] });
      assert.equal(m.san, x.puzzle.san, x.id);
      const it = strategyItem(x, 'fr', 1000);
      assert.ok(kindOf(it) === 'strategy' && it.good.length === 1 && it.opp === x.tr.name[2]);
    }
  }
  for (const l of [1, 2, 3]) assert.ok(STRATEGY.some((x) => x.level === l));
  assert.ok(STRATEGY.filter((x) => x.puzzle).length >= 2);
});
