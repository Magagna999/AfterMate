import test from 'node:test';
import assert from 'node:assert/strict';
import { Chess } from '../extension/lib/chess.js';
import { TRAPS } from '../extension/data/traps.js';
import { DEEPDIVES } from '../extension/data/deepdives.js';
import { trapItems, kindOf } from '../extension/training.js';

test('punisci l’errore: linee legali, posizioni coerenti, testi in it/en', () => {
  for (const [name, list] of Object.entries(TRAPS)) {
    assert.ok(DEEPDIVES[name], name);
    for (const x of list) {
      const c = new Chess(), start = x.line.split(' ').length, sol = x.sol.split(' ');
      for (const m of x.line.split(' ')) c.move(m);
      assert.equal(sol.length % 2, 1, `${x.name.it}: finisce con una mossa di chi si esercita`);
      let n = 0;
      sol.forEach((m, i) => {
        const fen = c.fen(), r = c.move(m);
        if (i % 2) return;
        const p = x.pos[n++];
        assert.deepEqual([p.ply, p.fen, p.san, p.good[0]], [start + i + 1, fen, r.san, r.from + r.to], x.name.it);
      });
      assert.equal(n, x.pos.length);
      for (const l of ['it', 'en']) assert.ok(x[l].length > 30 && x.intro[l].length > 30 && x.name[l], x.name.it);
    }
  }
});

test('trapItems: id unici, tipo apertura, la nota inizia con il nome', () => {
  for (const [name, list] of Object.entries(TRAPS)) {
    const items = trapItems(list, 'Marco', name, 'it', 0);
    assert.equal(new Set(items.map((i) => i.id)).size, items.length);
    for (const i of items) assert.equal(kindOf(i), 'opening');
    assert.ok(items[0].note.startsWith(list[0].name.it));
  }
});
