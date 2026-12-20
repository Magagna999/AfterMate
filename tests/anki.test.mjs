import test from 'node:test';
import assert from 'node:assert/strict';
import { ankiTsv, lichessUrl } from '../extension/anki.js';

const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const TXT = { findW: 'Trova per il Bianco', findB: 'Trova per il Nero', link: 'Apri su Lichess', also: 'Anche:' };
test('intestazione Anki e una riga per esercizio con tre colonne', () => {
  const out = ankiTsv([{ fen: START, white: true, good: ['e2e4', 'd2d4'], bestSan: 'e4', ev: '+0.30' }, { fen: START, white: false, good: ['e2e4'], bestSan: 'e4', ev: '' }], TXT);
  const lines = out.trim().split('\n');
  assert.deepEqual(lines.slice(0, 3), ['#separator:tab', '#html:true', '#tags column:3']);
  assert.equal(lines.length, 5);
  for (const l of lines.slice(3)) assert.equal(l.split('\t').length, 3);
  assert.match(lines[3], /Trova per il Bianco/); assert.match(lines[3], /<b>e4<\/b> \(\+0\.30\)<br>Anche: d4/);
  assert.match(lines[4], /Trova per il Nero/); assert.doesNotMatch(lines[4], /Anche/);
});
test('collegamento a Lichess con FEN codificata e testi esterni protetti', () => {
  assert.equal(lichessUrl(START), 'https://lichess.org/analysis/standard/rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR_w_KQkq_-_0_1');
  const out = ankiTsv([{ fen: START, white: true, good: ['e2e4'], bestSan: '<img src=x onerror=1>\t' }], TXT);
  assert.doesNotMatch(out, /<img/); assert.equal(out.trim().split('\n')[3].split('\t').length, 3);
});
