import test from 'node:test';
import assert from 'node:assert/strict';
import { Chess } from '../extension/lib/chess.js';
import { LEVELS, levelOf, outcome, randomMove, toPgn } from '../extension/play.js';
import { gameFromPgn } from '../extension/pgn.js';

const after = (line) => { const c = new Chess(); for (const m of line.split(' ')) c.move(m); return c; };

test('livelli: cinque, crescenti; quello sconosciuto torna a «Facile»', () => {
  assert.equal(LEVELS.length, 5);
  for (let i = 1; i < LEVELS.length; i++) assert.ok(parseInt(LEVELS[i].rating) > parseInt(LEVELS[i - 1].rating) && LEVELS[i].random <= LEVELS[i - 1].random);
  for (const l of LEVELS) if (l.elo) assert.ok(l.elo >= 1320 && String(l.elo) === l.rating);   // sotto 1320 Stockfish non scende
  assert.equal(levelOf('9').id, 2);
  assert.equal(levelOf('5').id, 5);
});

test('randomMove: solo ai livelli facili, sempre una mossa legale', () => {
  const c = new Chess();
  assert.equal(randomMove(c, levelOf(3), () => 0), null);
  assert.equal(randomMove(c, levelOf(1), () => 0.9), null);
  const u = randomMove(c, levelOf(1), () => 0);
  assert.ok(c.moves({ verbose: true }).some((m) => m.from + m.to === u));
});

test('outcome: matto, stallo, ripetizione, abbandono', () => {
  assert.equal(outcome(new Chess()), null);
  assert.deepEqual(outcome(after('f3 e5 g4 Qh4#')), { result: '0-1', reason: 'mate' });
  assert.equal(outcome(new Chess('7k/5Q2/6K1/8/8/8/8/8 b - - 0 1')).reason, 'stalemate');
  assert.equal(outcome(after('Nf3 Nf6 Ng1 Ng8 Nf3 Nf6 Ng1 Ng8')).reason, 'draw');
  assert.deepEqual(outcome(new Chess(), 'w'), { result: '0-1', reason: 'resign' });
});

test('toPgn: la partita finita si può analizzare come un PGN incollato', () => {
  const g = gameFromPgn(toPgn(['e4', 'e5', 'Nf3'], { color: 'b', you: 'Ma"rco]', cpu: 'Computer', result: '1-0', date: new Date(Date.UTC(2026, 11, 24)) }));
  assert.equal(g.black.username, 'Marco');
  assert.equal(g.white.username, 'Computer');
  assert.equal(g.black.result, 'resigned');
  const mate = gameFromPgn(toPgn(['f3', 'e5', 'g4', 'Qh4#'], { color: 'w', you: 'Tu', cpu: 'Computer', result: '0-1' }));
  assert.equal(mate.white.result, 'checkmated');
});
