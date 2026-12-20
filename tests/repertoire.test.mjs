import test from 'node:test';
import assert from 'node:assert/strict';
import { addLine, removeLine, hasLine, byColor, clean, MAX_LINES } from '../extension/repertoire.js';

const L = { line: 'e4 e5 Nf3 Nc6 Bc4', name: 'Italian Game', eco: 'C50', white: true };
test('aggiunge una linea una sola volta per colore', () => {
  let r = addLine([], L); r = addLine(r, L);
  assert.equal(r.length, 1); assert.ok(hasLine(r, true, L.line)); assert.ok(!hasLine(r, false, L.line));
  r = addLine(r, { ...L, white: false }); assert.equal(r.length, 2);
});
test('rimuove per id e divide per colore', () => {
  const r = addLine(addLine([], L), { ...L, white: false });
  assert.equal(byColor(r).white.length, 1); assert.equal(byColor(r).black.length, 1);
  assert.equal(removeLine(r, 'w:' + L.line).length, 1);
});
test('ignora linee vuote e rispetta il limite', () => {
  assert.equal(addLine([], { ...L, line: '  ' }).length, 0);
  let r = []; for (let i = 0; i < MAX_LINES + 5; i++) r = addLine(r, { ...L, line: 'e4 e' + i });
  assert.equal(r.length, MAX_LINES);
});
test('clean scarta voci malformate', () => {
  assert.deepEqual(clean(null), []);
  assert.equal(clean([{ id: 'w:x', line: 'e4' }, { id: 1 }, null, { id: 'b:y', line: ' ' }]).length, 1);
});
