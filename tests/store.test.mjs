import { test } from 'node:test';
import assert from 'node:assert/strict';
import { safeSet } from '../extension/store.js';

// memoria con un numero massimo di chiavi
const mem = (max, data) => ({
  data,
  get: async () => ({ ...data }),
  remove: async (keys) => { for (const k of keys) delete data[k]; },
  set: async (o) => { if (Object.keys({ ...data, ...o }).length > max) throw new Error('QUOTA_BYTES quota exceeded'); Object.assign(data, o); },
});

test('memoria piena: si liberano le copie temporanee e i dati si salvano', async () => {
  const s = mem(3, { me: 'a', 'cc:x': 1, 'an:y': 2 });
  await safeSet({ 'tr:items': [1] }, s);
  assert.deepEqual(s.data, { me: 'a', 'tr:items': [1] });
});

test('se non basta, l’errore arriva a chi scrive e il pannello viene avvisato', async () => {
  // in Node globalThis non è un bersaglio di eventi: si registra l'invio
  const told = []; globalThis.dispatchEvent = (e) => told.push(e.type);
  await assert.rejects(safeSet({ 'tr:items': [1] }, mem(1, { me: 'a', 'cc:x': 1 })), /quota/);
  await assert.rejects(safeSet({ 'tr:items': [1] }, mem(1, { me: 'a' })), /quota/);
  delete globalThis.dispatchEvent;
  assert.deepEqual(told, ['aftermate:storage-full', 'aftermate:storage-full']);
});
