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
    assert.doesNotMatch(html, /<iframe\b/i);
    // solo gli approfondimenti hanno uno script, il nostro (deepdive.js), più il blocco di testi in JSON
    const scripts = [...html.matchAll(/<script\b[^>]*>/gi)].map((m) => m[0]);
    assert.deepEqual(scripts, /(approfondimenti|deep-dives)(-caro-kann|-italiana|-italian|-siciliana|-sicilian|-gambetto-donna|-queens-gambit|-francese|-french|-londra|-london|-bogo-indiana|-bogo-indian|-moderna|-modern|-reti|-reti|-catalana|-catalan|-semi-slava|-semi-slav|-est-di-donna|-queens-indian|-benoni|-benoni|-olandese|-dutch|-alekhine|-alekhine|-quattro-cavalli|-four-knights|-philidor|-philidor|-petrov|-petrov|-apertura-dalfiere|-bishops-opening|-viennese|-vienna|-pirc|-pirc|-gambetto-di-re|-kings-gambit|-inglese|-english|-grunfeld|-grunfeld|-nimzo-indiana|-nimzo-indian|-slava|-slav|-scozzese|-scotch|-scandinava|-scandinavian|-est-indiana|-kings-indian)?\.html$/.test(f) ? ['<script type="application/json" id="dd-text">', '<script src="deepdive.js">'] : []);
    for (const m of html.matchAll(/(?:src|href)="([^"#]+)(?:#[^"]*)?"/g)) {
      // solo i nostri link e la pagina di donazione
      if (/^https?:/.test(m[1])) { assert.match(m[1], /^https:\/\/(github\.com\/Magagna999\/AfterMate|magagna999\.github\.io\/AfterMate\/|(www\.)?buymeacoffee\.com\/|en\.wikipedia\.org\/wiki\/)/, m[1]); continue; }
      assert.ok(existsSync('docs/' + m[1]), `manca docs/${m[1]}`);
    }
  });
}

test('lo script degli approfondimenti non usa rete né memoria del browser', () => {
  assert.doesNotMatch(readFileSync('docs/deepdive.js', 'utf8'), /fetch\(|XMLHttpRequest|localStorage|sessionStorage|cookie|https?:\/\/|innerHTML|eval\(/);
});
