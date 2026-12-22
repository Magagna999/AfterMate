import test from 'node:test';
import assert from 'node:assert/strict';
import { Chess } from '../extension/lib/chess.js';
import { ENDGAMES } from '../extension/data/endgames.js';
import { endingItem } from '../extension/training.js';

test('finali classici: posizioni legali, non finite, soluzione legale', () => {
  assert.ok(ENDGAMES.length >= 15);
  const ids = new Set();
  for (const e of ENDGAMES) {
    assert.ok(!ids.has(e.id)); ids.add(e.id);
    assert.ok([1, 2, 3].includes(e.level) && ['white', 'black', 'draw'].includes(e.result) && e.it && e.en, e.id);
    assert.ok(e.name.it && e.name.en, e.id);
    assert.match(e.source, /^https:\/\/en\.wikipedia\.org\/wiki\//);
    const c = new Chess(e.fen); assert.ok(!c.isGameOver(), e.id);
    if (e.puzzle) { const m = c.move({ from: e.puzzle.good[0].slice(0, 2), to: e.puzzle.good[0].slice(2, 4), promotion: e.puzzle.good[0][4] }); assert.equal(m.san, e.puzzle.san); }
  }
  assert.ok(ENDGAMES.some((e) => e.result === 'draw'));
});
test('endingItem: forma attesa', () => {
  const e = ENDGAMES.find((x) => x.puzzle), it = endingItem(e, 'it', 1000);
  assert.ok(it.ending && it.kind === 'line' && it.good.length === 1 && it.note);
  assert.equal(endingItem({ id: 'x', puzzle: null }), null);
});

test('finali di torri: presenti, cercabili col prefisso, con esercizi', () => {
  const r = ENDGAMES.filter((e) => e.id.startsWith('r-'));
  assert.ok(r.length >= 20);
  assert.ok(r.every((e) => e.name.it.startsWith('Torri · ') && e.name.en.startsWith('Rooks · ')));
  assert.ok(r.filter((e) => e.puzzle).length >= 7);
});
