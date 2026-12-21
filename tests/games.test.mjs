import test from 'node:test';
import assert from 'node:assert/strict';
import { Chess } from '../extension/lib/chess.js';
import { GAMES } from '../extension/data/games.js';
import { gameItems } from '../extension/training.js';

test('partite celebri: mosse legali, esito e dati coerenti', () => {
  assert.ok(GAMES.length >= 10);
  const ids = new Set();
  for (const g of GAMES) {
    assert.ok(!ids.has(g.id)); ids.add(g.id);
    assert.ok([1, 2, 3].includes(g.level), g.id);
    assert.match(g.result, /^(1-0|0-1|1\/2-1\/2)$/);
    assert.match(g.source, /^https:\/\/en\.wikipedia\.org\/wiki\//);
    assert.ok(g.why.it && g.why.en && g.event.it && g.event.en, g.id);
    const c = new Chess(), sans = g.moves.split(' ');
    for (const m of sans) assert.ok(c.move(m), `${g.id}: ${m}`);
    assert.equal(sans.length, g.plies); assert.equal(g.evals.length, g.plies + 1);
    if (g.mate) assert.ok(c.isCheckmate(), g.id);
    if (g.result === '1-0' && g.mate) assert.equal(c.turn(), 'b');
    for (const q of g.quiz) {
      const p = new Chess(q.fen), mv = p.move({ from: q.good[0].slice(0, 2), to: q.good[0].slice(2, 4), promotion: q.good[0][4] });
      assert.equal(mv.san, q.san, g.id);
    }
    for (const m of g.moments) assert.ok(m.ply >= 1 && m.ply <= g.plies);
  }
});

test('esercizi dalle partite: id unici, forma attesa', () => {
  const g = GAMES[0], items = gameItems(g, 'it', 1000);
  assert.equal(items.length, g.quiz.length);
  for (const it of items) { assert.equal(it.kind, 'line'); assert.ok(it.game && it.id.startsWith('game-')); assert.ok(it.note); }
  assert.equal(new Set(items.map((x) => x.id)).size, items.length);
});
