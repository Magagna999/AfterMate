import test from 'node:test';
import assert from 'node:assert/strict';
import { Chess } from '../extension/lib/chess.js';
import { FINDMOVE } from '../extension/data/findmove.js';
import { DEEPDIVES } from '../extension/data/deepdives.js';
import { findItems, kindOf } from '../extension/training.js';

test('trova la mossa: ogni posizione viene davvero dalla partita modello', () => {
  for (const [name, list] of Object.entries(FINDMOVE)) for (const p of list) {
    const g = DEEPDIVES[name].models[p.game], c = new Chess(), m = g.line.split(' ');
    m.slice(0, p.ply - 1).forEach((x) => c.move(x));
    assert.equal(c.fen(), p.fen, `${name} ${p.ply}`);
    const mv = c.move(m[p.ply - 1]);
    assert.equal(mv.san, p.san);
    assert.deepEqual(p.good, [mv.from + mv.to + (mv.promotion || '')]);
    assert.equal(p.white, mv.color === 'w');
    assert.ok(p.it.length > 30 && p.en.length > 30);
  }
});

test('trova la mossa: diventa un esercizio di apertura con la partita nella nota', () => {
  const [name, list] = Object.entries(FINDMOVE)[0];
  const items = findItems(list, DEEPDIVES[name].models, 'Me', name, 'it', 0);
  assert.equal(new Set(items.map((x) => x.id)).size, list.length);
  assert.equal(kindOf(items[0]), 'opening');
  assert.ok(items[0].note.startsWith(DEEPDIVES[name].models[list[0].game].name.it));
});
