import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

// La pagina pubblica (GitHub Pages, cartella docs) non deve caricare nulla da altri siti e i suoi file devono esistere.
for (const f of ['docs/index.html', 'docs/en.html']) {
  test(`${f}: nessuna risorsa esterna, immagini e link locali esistenti`, () => {
    const html = readFileSync(f, 'utf8');
    assert.doesNotMatch(html, /<(script|iframe)\b/i);
    for (const m of html.matchAll(/(?:src|href)="([^"#]+)"/g)) {
      // solo i nostri link e la pagina di donazione
      if (/^https?:/.test(m[1])) { assert.match(m[1], /^https:\/\/(github\.com\/Magagna999\/ChessKing|magagna999\.github\.io\/ChessKing\/|(www\.)?buymeacoffee\.com\/)/, m[1]); continue; }
      assert.ok(existsSync('docs/' + m[1]), `manca docs/${m[1]}`);
    }
  });
}
