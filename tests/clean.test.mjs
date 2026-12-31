import test from 'node:test';
import assert from 'node:assert/strict';
import { cleanRemote } from '../extension/clean.js';
import { gameFromLichess } from '../extension/lichess.js';

const BAD = '"><img src=x>';

test('i numeri scaricati restano numeri, la cadenza una parola; nomi e PGN non cambiano', () => {
  const r = cleanRemote({ games: [{ time_class: BAD, end_time: '5', white: { rating: BAD, username: 'O"Hara' }, pgn: '1. e4 {<x>}', rated: true }], record: { win: BAD, loss: 2 } });
  assert.deepEqual(r.games[0], { time_class: 'imgsrcx', end_time: 5, white: { rating: 0, username: 'O"Hara' }, pgn: '1. e4 {<x>}', rated: true });
  assert.deepEqual(r.record, { win: 0, loss: 2 });
});

test('anche le partite di Lichess passano dalla pulizia', () => {
  const g = gameFromLichess({ id: 'abcdefgh', status: 'mate', winner: 'white', pgn: '1. e4', players: { white: { user: { name: 'a' }, rating: BAD }, black: {} } }, 'a');
  assert.equal(g.white.rating, 0);
});
