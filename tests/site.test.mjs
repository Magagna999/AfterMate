import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { buildSite } from '../scripts/build-site.mjs';

// La pagina pubblica (GitHub Pages, cartella docs) non deve caricare nulla da altri siti e i suoi file devono esistere.
test('le pagine del sito sono aggiornate (node scripts/build-site.mjs)', () => {
  for (const [f, html] of Object.entries(buildSite())) assert.equal(readFileSync('docs/' + f, 'utf8'), html, f);
});

for (const f of [...Object.keys(buildSite()).map((n) => 'docs/' + n), 'docs/404.html']) {
  test(`${f}: nessuna risorsa esterna, immagini e link locali esistenti`, () => {
    const html = readFileSync(f, 'utf8');
    assert.doesNotMatch(html, /<(script|iframe)\b/i);
    for (const m of html.matchAll(/(?:src|href)="([^"#]+)(?:#[^"]*)?"/g)) {
      // solo i nostri link e la pagina di donazione
      if (/^https?:/.test(m[1])) { assert.match(m[1], /^https:\/\/(github\.com\/Magagna999\/ChessKing|magagna999\.github\.io\/ChessKing\/|(www\.)?buymeacoffee\.com\/)/, m[1]); continue; }
      assert.ok(existsSync('docs/' + m[1]), `manca docs/${m[1]}`);
    }
  });
}
