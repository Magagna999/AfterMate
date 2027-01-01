// Rete e motore che non rispondono, nomi non validi: errori chiari invece di attese senza fine.
import test from 'node:test';
import assert from 'node:assert/strict';

globalThis.chrome = { storage: { local: { get: async () => ({}), set: async () => {} } }, runtime: { getURL: (p) => p } };
const { getArchives, recentGames, ApiError } = await import('../extension/chesscom.js');
const { Engine } = await import('../extension/engine.js');
const { lichessGames } = await import('../extension/lichess.js');

test('chess.com: un nome impossibile non arriva in rete, le richieste vanno una alla volta, le risposte incomplete non rompono', async () => {
  let calls = 0, running = 0, most = 0;
  globalThis.fetch = async (url, opts) => {
    calls++; most = Math.max(most, ++running);
    assert.ok(opts.signal, 'ogni richiesta ha un tempo massimo');
    await new Promise((r) => setTimeout(r, 20));
    running--;
    return { ok: true, status: 200, json: async () => (url.endsWith('/archives') ? { archives: url.includes('vuoto') ? undefined : ['https://api.chess.com/pub/strano', 'https://api.chess.com/pub/player/x/games/2020/01'] } : {}) };
  };
  await assert.rejects(getArchives('../stats?x='), (e) => e instanceof ApiError && e.status === 404);
  assert.equal(calls, 0);
  assert.deepEqual(await getArchives('vuoto'), []);
  const [a, b] = await Promise.all([recentGames('primo'), recentGames('secondo')]);
  assert.deepEqual([a, b], [[], []]);
  assert.equal(most, 1);
});

test('Lichess: le partite non utilizzabili si contano', async () => {
  const games = await lichessGames('demo', { fetchImpl: async () => ({ ok: true, text: async () => '{"status":"aborted"}\nrotto\n' }) });
  assert.equal(games.length, 0);
  assert.equal(games.skipped, 2);
});

test('motore: se non risponde, l’attesa finisce con un errore (e le successive pure)', async (t) => {
  t.mock.timers.enable({ apis: ['setInterval'] });
  let ended = false;
  globalThis.Worker = class { postMessage(c) { const say = (d) => queueMicrotask(() => this.onmessage?.({ data: d })); if (c === 'uci') say('uciok'); if (c === 'isready') say('readyok'); } terminate() { ended = true; } };
  const e = new Engine();
  await e.ready;
  const wait = e.analyze('8/8/8/8/8/8/8/K6k w - - 0 1', 500);
  const check = assert.rejects(wait, { name: 'EngineError' });
  for (let i = 0; i < 32; i++) { await new Promise((r) => setImmediate(r)); t.mock.timers.tick(1000); }
  await check;
  assert.ok(ended);
  await assert.rejects(e.bestMove('8/8/8/8/8/8/8/K6k w - - 0 1'), { name: 'EngineError' });
});

test('Diagnostica: nome impossibile fermato prima della rete, richieste con tempo massimo', async () => {
  const urls = [];
  globalThis.chrome.runtime.getManifest = () => ({ version: '0' });
  globalThis.navigator ??= { userAgent: '' };   // Node 20 non lo ha
  globalThis.fetch = async (url, opts) => { urls.push(url); assert.ok(opts.signal); throw new DOMException('tempo scaduto', 'TimeoutError'); };
  const { runDiagnostics } = await import('../extension/diagnostics.js');
  const bad = await runDiagnostics({ pageInfo: async () => null, me: '../x?y' });
  assert.equal(urls.length, 0);
  assert.match(bad, /✘ Profile API.*404/);
  const slow = await runDiagnostics({ pageInfo: async () => null, me: 'lento' });
  assert.match(slow, /✘ Profile API \(lento\):.*tempo scaduto/);
});
