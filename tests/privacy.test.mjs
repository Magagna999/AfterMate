import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { mdToHtml, page } from '../scripts/build-privacy.mjs';

test('docs/privacy*.html sono aggiornate rispetto a PRIVACY*.md (esegui: node scripts/build-privacy.mjs)', () => {
  assert.equal(readFileSync('docs/privacy.html', 'utf8'), page(readFileSync('PRIVACY.md', 'utf8'), 'it'));
  assert.equal(readFileSync('docs/privacy-en.html', 'utf8'), page(readFileSync('PRIVACY.en.md', 'utf8'), 'en'));
});
test('l’informativa ha le sezioni GDPR in italiano e in inglese e gli stessi link', () => {
  const it = readFileSync('PRIVACY.md', 'utf8'), en = readFileSync('PRIVACY.en.md', 'utf8');
  for (const re of [/Chi è responsabile/, /Base giuridica/, /I tuoi diritti/, /Reclamo/, /Conservazione/, /Minori/, /Trasferimenti/]) assert.match(it, re);
  for (const re of [/Who is responsible/, /Legal basis/, /Your rights/, /Complaint/, /Retention/, /Children/, /Transfers/]) assert.match(en, re);
  const links = (s) => [...s.matchAll(/\]\((https:[^)]+)\)/g)].map((m) => m[1]).sort();
  assert.deepEqual(links(it), links(en));
});
test('mdToHtml: link https, segnaposto nascosti, nessun link non https', () => {
  const h = mdToHtml('vedi [qui](https://example.com/a) e [no](javascript:alert(1)) x {{contact}} Email: a@b.it.{{/contact}}');
  assert.match(h, /<a href="https:\/\/example\.com\/a">qui<\/a>/); assert.doesNotMatch(h, /<a href="javascript/); assert.doesNotMatch(h, /\{\{/); assert.match(h, /Email: a@b\.it\./);
  assert.match(mdToHtml('a <!-- b --> c'), /&lt;!-- b --&gt;/);   // l'HTML scritto a mano non passa mai: viene sempre escapato
});
test('mdToHtml: titoli, elenchi, grassetto, codice ed escape', () => {
  const h = mdToHtml('# T\n\ntesto **b** `c` <x>\n\n- uno\n  seguito\n- due');
  assert.match(h, /<h1>T<\/h1>/); assert.match(h, /<strong>b<\/strong>/); assert.match(h, /<code>c<\/code>/); assert.match(h, /&lt;x&gt;/);
  assert.match(h, /<li>uno seguito<\/li>/); assert.match(h, /<li>due<\/li>/);
});
