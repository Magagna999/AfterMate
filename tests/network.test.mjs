import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';

// L'informativa privacy promette che l'estensione contatta solo chess.com, (su richiesta) Lichess e, con un clic dell'utente,
// GitHub / la pagina di donazione / le lezioni video degli approfondimenti (youtu.be). Questo test fa rispettare la promessa: ogni indirizzo http(s) scritto nel codice dev'essere in elenco.
const ALLOWED = new Set(['api.chess.com', 'www.chess.com', 'lichess.org', 'github.com', 'magagna999.github.io', 'buymeacoffee.com', 'www.buymeacoffee.com', 'www.w3.org', 'youtu.be']);
const SKIP = ['lib', 'engine', 'pieces', 'fonts', 'mascots', 'icons', 'data'];
const files = [];
(function walk(d) {
  for (const n of readdirSync(d)) {
    const p = path.join(d, n);
    if (statSync(p).isDirectory()) { if (!SKIP.includes(n)) walk(p); } else if (/\.(js|html|css|json)$/.test(n)) files.push(p);
  }
})('extension');

test('nel codice dell’estensione compaiono solo indirizzi della lista consentita', () => {
  const bad = [];
  for (const f of files) {
    const s = readFileSync(f, 'utf8');
    for (const m of s.matchAll(/https?:\/\/([a-z0-9.-]+)/gi)) if (!ALLOWED.has(m[1].toLowerCase())) bad.push(`${f}: ${m[0]}`);
  }
  assert.deepEqual(bad, []);
});
test('il manifest dichiara solo i siti dell’elenco e nessun permesso di rete in più', () => {
  const m = JSON.parse(readFileSync('extension/manifest.json', 'utf8'));
  const hosts = [...(m.host_permissions || []), ...(m.optional_host_permissions || [])].map((h) => new URL(h.replaceAll('*', 'x')).hostname);
  assert.deepEqual(hosts.sort(), ['api.chess.com', 'lichess.org', 'www.chess.com']);
  assert.deepEqual((m.permissions || []).sort(), ['sidePanel', 'storage']);
  assert.ok(!m.permissions.includes('tabs') && !m.permissions.includes('history') && !m.permissions.includes('cookies'));
});
