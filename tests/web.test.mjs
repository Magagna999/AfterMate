import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { OUT, buildWeb } from '../scripts/build-web.mjs';

const walk = (dir, base = '') => readdirSync(dir).flatMap((n) => (statSync(path.join(dir, n)).isDirectory() ? walk(path.join(dir, n), base + n + '/') : [base + n]));
const built = buildWeb();

test('docs/app è aggiornata rispetto a extension/ e web/ (esegui: node scripts/build-web.mjs)', () => {
  assert.deepEqual(walk(OUT).sort(), [...built.keys()].sort());
  for (const [f, data] of built) assert.ok(readFileSync(path.join(OUT, f)).equals(data), f);
});
test('web app: lo shim viene prima dell’app, tutto è in cache e la rete è limitata', () => {
  const html = String(built.get('index.html'));
  assert.ok(html.indexOf('src="shim.js"') < html.indexOf('src="app.js"'));
  assert.match(html, /connect-src 'self' https:\/\/api\.chess\.com https:\/\/lichess\.org"/);
  const sw = String(built.get('sw.js'));
  for (const f of built.keys()) if (f !== 'sw.js') assert.ok(sw.includes(`"${f}?v=`), f);
  assert.doesNotMatch(sw, /__HASH__|__FILES__/);
  assert.ok(!built.has('manifest.json') && !built.has('content.js'));
  for (const i of JSON.parse(String(built.get('manifest.webmanifest'))).icons) assert.ok(built.has(i.src), i.src);
});
