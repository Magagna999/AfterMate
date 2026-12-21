import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { SUPPORT_URL, supportUrl, validUrl } from '../extension/config.js';

test('validUrl accetta solo indirizzi https semplici', () => {
  assert.equal(validUrl('https://buymeacoffee.com/qualcuno'), 'https://buymeacoffee.com/qualcuno');
  assert.equal(validUrl('https://www.buymeacoffee.com/qualcuno?x=1'), 'https://www.buymeacoffee.com/qualcuno?x=1');
  for (const bad of ['', null, 'http://x.com/a', 'javascript:alert(1)', 'https://x.com/a b', 'https://x.com/"><script>', 'https://localhost/a', '//x.com']) assert.equal(validUrl(bad), '', String(bad));
});
test('se il link di sostegno è impostato, l’informativa privacy lo dichiara', () => {
  if (!SUPPORT_URL) return;
  assert.equal(supportUrl(), SUPPORT_URL);
  assert.match(readFileSync(new URL('../PRIVACY.md', import.meta.url), 'utf8'), /Sostegno volontario/);
});
