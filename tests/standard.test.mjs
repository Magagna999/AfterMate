import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isStandard } from '../extension/chesscom.js';

test('solo scacchi standard dalla posizione iniziale', () => {
  assert.equal(isStandard({ rules: 'chess', pgn: '1. e4 e5' }), true);
  assert.equal(isStandard({ pgn: '[FEN "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"]' }), true);
  assert.equal(isStandard({ rules: 'kingofthehill', pgn: '1. e4 e5' }), false);
  assert.equal(isStandard({ rules: 'chess960', pgn: '' }), false);
  assert.equal(isStandard({ rules: 'chess', pgn: '[FEN "4k3/8/8/8/8/8/4P3/4K3 w - - 0 1"]' }), false);
});
