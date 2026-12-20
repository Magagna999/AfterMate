import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { LANGS } from '../extension/locales/index.js';

// Le etichette dei pulsanti devono restare brevi in ogni lingua: nel pannello stretto un testo lungo si taglia o va a capo male.
const html = readFileSync(new URL('../extension/sidepanel.html', import.meta.url), 'utf8');
const keys = [...html.matchAll(/<button[^>]*>(?:(?!<\/button>)[\s\S])*?data-i18n="([^"]+)"/g)].map((m) => m[1]);
const MAX = 36;
const LINKS = new Set(['h.detect']);   // collegamento di testo: sta su una riga anche se lungo
test('etichette dei pulsanti brevi in tutte le lingue', () => {
  assert.ok(keys.length > 20, 'chiavi dei pulsanti trovate: ' + keys.length);
  const long = [];
  for (const [l, d] of Object.entries(LANGS)) for (const k of new Set(keys)) if (!LINKS.has(k) && d[k] && d[k].length > MAX) long.push(`${l}:${k} (${d[k].length}) ${d[k]}`);
  assert.deepEqual(long, []);
});
