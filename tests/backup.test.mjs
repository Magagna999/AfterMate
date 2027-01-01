import test from 'node:test';
import assert from 'node:assert/strict';
import { buildBackup, parseBackup, mergeBackup } from '../extension/backup.js';

const rec = (id, t, me = 'giulia') => ({ id, me, t, k: {}, ph: {}, moves: 30 });
const item = (id, t, box = 0, me = 'giulia') => ({ id, me, t, box, fen: 'x', good: ['e2e4'], white: true });

test('esporta e rilegge gli stessi dati', () => {
  const store = { 'st:records': [rec('a', 2)], 'tr:items': [item('x', 1)], me: 'Giulia', lang: 'en', board: 'blue', 'cc:foo': { big: 1 } };
  const b = buildBackup(store, '1.0.0', 123);
  assert.equal(b.exportedAt, 123);
  assert.equal(b.settings.cc, undefined);
  assert.deepEqual(parseBackup(JSON.stringify(b)), { records: store['st:records'], items: store['tr:items'], days: {}, rep: [], coords: { w: 0, b: 0 }, guided: {}, profiles: {}, settings: { me: 'Giulia', lang: 'en', board: 'blue' } });
});

test('il repertorio viene esportato, validato e unito senza duplicati', () => {
  const rep = [{ id: 'w:e4 e5', line: 'e4 e5', name: 'x', eco: 'C20', white: true }];
  const b = buildBackup({ 'st:records': [], 'tr:items': [], 'rep:lines': rep }, '1.1.0', 1);
  const p = parseBackup(JSON.stringify({ ...b, rep: [...rep, { id: 1 }, null] }));
  assert.deepEqual(p.rep, rep);
  const m = mergeBackup({ 'rep:lines': [{ id: 'b:d4 d5', line: 'd4 d5', white: false }] }, p);
  assert.deepEqual(m['rep:lines'].map((x) => x.id), ['b:d4 d5', 'w:e4 e5']);
  assert.equal(mergeBackup({ 'rep:lines': rep }, p)['rep:lines'].length, 1);
});

test('file non valido o non AfterMate viene rifiutato', () => {
  assert.throws(() => parseBackup('non json'), /not-json/);
  assert.throws(() => parseBackup('{"a":1}'), /not-backup/);
  assert.throws(() => parseBackup('{"format":"chessking-backup","records":1,"items":[]}'), /not-backup/);
});

test('scarta voci malformate e impostazioni di tipo errato', () => {
  const p = parseBackup(JSON.stringify({ format: 'chessking-backup', records: [rec('a', 1), { id: 5 }, null], items: [item('x', 1), { me: 'g' }], settings: { lang: 'it', board: 7, auto: false, evil: 'x' } }));
  assert.equal(p.records.length, 1); assert.equal(p.items.length, 1);
  assert.deepEqual(p.settings, { lang: 'it', auto: false });
});

test('unione: nessun duplicato, i progressi di ripasso esistenti prevalgono, tetto rispettato', () => {
  const store = { 'st:records': [rec('a', 5)], 'tr:items': [item('x', 1, 3)] };
  const m = mergeBackup(store, { records: [rec('a', 5), rec('b', 9)], items: [item('x', 1, 0), item('y', 2)] });
  assert.deepEqual(m['st:records'].map((r) => r.id), ['b', 'a']);
  assert.equal(m['tr:items'].find((i) => i.id === 'x').box, 3);
  assert.equal(m['tr:items'].length, 2);
  assert.equal(mergeBackup({}, { records: Array.from({ length: 10 }, (_, i) => rec('r' + i, i)), items: [] }, 4)['st:records'].length, 4);
});

test('i giorni di allenamento viaggiano nel backup e si uniscono prendendo il valore maggiore', () => {
  const store = { 'tr:days': { giulia: { '2026-06-10': 2, '2026-06-09': 1 } } };
  const p = parseBackup(JSON.stringify(buildBackup(store, '1')));
  assert.deepEqual(p.days, store['tr:days']);
  const m = mergeBackup({ 'tr:days': { giulia: { '2026-06-10': 5 } } }, { records: [], items: [], days: { giulia: { '2026-06-10': 2, '2026-06-08': 3 }, marco: { '2026-06-01': 1 } } });
  assert.deepEqual(m['tr:days'], { giulia: { '2026-06-10': 5, '2026-06-08': 3 }, marco: { '2026-06-01': 1 } });
  assert.deepEqual(parseBackup('{"format":"chessking-backup","records":[],"items":[],"days":{"x":{"bad":1,"2026-01-01":"a"}}}').days, { x: {} });
});

import { cleanDays, cleanItems, cleanRecords } from '../extension/sanitize.js';
test('i valori salvati rovinati diventano vuoti, le voci incomplete sono scartate', () => {
  for (const bad of [null, undefined, 'x', 5, {}, true]) { assert.deepEqual(cleanItems(bad), []); assert.deepEqual(cleanRecords(bad), []); }
  assert.deepEqual(cleanDays([1]), {}); assert.deepEqual(cleanDays('x'), {}); assert.deepEqual(cleanDays({ a: { '2026-01-01': 2 } }), { a: { '2026-01-01': 2 } });
  assert.equal(cleanItems([null, 5, { id: 1 }, item('a', 1), { ...item('b', 1), good: [] }, { ...item('c', 1), fen: 7 }]).length, 1);
  assert.equal(cleanRecords([null, { id: 'x' }, rec('a', 1), { ...rec('b', 1), k: null }]).length, 1);
  assert.deepEqual(mergeBackup({ 'tr:items': 'rotto', 'st:records': { a: 1 }, 'tr:days': [1] }, { records: [], items: [], days: {}, rep: [] }),
    { 'st:records': [], 'tr:items': [], 'tr:days': {}, 'rep:lines': [] });
});

test('tra le impostazioni c’è anche il segnale di fine analisi', () => {
  assert.equal(parseBackup(JSON.stringify(buildBackup({ notify: false }, '1'))).settings.notify, false);
});

test('il record delle coordinate viaggia col backup: vale il migliore per lato', () => {
  const b = parseBackup(JSON.stringify(buildBackup({ 'co:best': { w: 12, b: 3 } }, '1')));
  assert.deepEqual(b.coords, { w: 12, b: 3 });
  assert.deepEqual(mergeBackup({ 'co:best': { w: 5, b: 9 } }, b)['co:best'], { w: 12, b: 9 });
  assert.ok(!('co:best' in mergeBackup({}, { ...b, coords: { w: 'x', b: -1 } })));
});

test('partite guidate: esportate, ripulite e unite (vale la più recente, il punteggio migliore resta)', () => {
  const a = { s: 'w', p: 10, f: 3, n: 5, at: 100, best: 80 };
  const b = buildBackup({ 'st:records': [], 'tr:items': [], 'gm:prog': { f001: a, 'bad id!': a, f002: { s: 'x' } } }, '1.1.0', 1);
  assert.deepEqual(parseBackup(JSON.stringify(b)).guided, { f001: a });
  const m = mergeBackup({ 'gm:prog': { f001: { s: 'b', p: 4, f: 1, n: 2, at: 200, best: 50 } } }, parseBackup(JSON.stringify(b)));
  assert.deepEqual(m['gm:prog'].f001, { s: 'b', p: 4, f: 1, n: 2, at: 200, best: 80 });
});
