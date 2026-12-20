import test from 'node:test';
import assert from 'node:assert/strict';
import { lruPlan, lruPut, sizeOf } from '../extension/lru.js';

test('tiene gli elementi più recenti e scarta i più vecchi oltre il numero massimo', () => {
  let meta = null, drop;
  for (const k of ['a', 'b', 'c', 'd']) ({ meta, drop } = lruPlan(meta, k, 10, { maxItems: 3, maxBytes: 1e9 }));
  assert.deepEqual(meta.keys, ['d', 'c', 'b']); assert.deepEqual(drop, ['a']); assert.equal(meta.sizes.a, undefined);
});
test('rispetta il limite di byte ma non scarta mai l’elemento appena scritto', () => {
  let { meta } = lruPlan(null, 'a', 400, { maxItems: 9, maxBytes: 1000 });
  ({ meta } = lruPlan(meta, 'b', 400, { maxItems: 9, maxBytes: 1000 }));
  const r = lruPlan(meta, 'c', 400, { maxItems: 9, maxBytes: 1000 });
  assert.deepEqual(r.meta.keys, ['c', 'b']); assert.deepEqual(r.drop, ['a']);
  const big = lruPlan(r.meta, 'huge', 5000, { maxItems: 9, maxBytes: 1000 });
  assert.deepEqual(big.meta.keys, ['huge']); assert.equal(big.drop.length, 2);
});
test('un elemento già presente passa in testa; il vecchio formato (solo elenco) è accettato', () => {
  const r = lruPlan(['x', 'y', 'z'], 'z', 5, { maxItems: 3, maxBytes: 100 });
  assert.deepEqual(r.meta.keys, ['z', 'x', 'y']); assert.deepEqual(r.drop, []);
});
test('lruPut scrive e cancella davvero nello storage', async () => {
  const data = {};
  const st = { get: async (k) => ({ [k]: data[k] }), set: async (o) => Object.assign(data, o), remove: async (ks) => ks.forEach((k) => delete data[k]) };
  for (const k of ['a', 'b', 'c']) await lruPut(st, 'idx', k, { v: k }, { maxItems: 2, maxBytes: 1e6 });
  assert.deepEqual(Object.keys(data).sort(), ['b', 'c', 'idx']);
  assert.equal(data.idx.sizes.b, sizeOf({ v: 'b' }));
});
