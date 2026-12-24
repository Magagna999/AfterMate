import { test } from 'node:test';
import assert from 'node:assert/strict';
import { withPanel, getStore } from './helpers.mjs';

const T = { timeout: 120000 };

test('varianti e posizioni su misura non si analizzano', T, () => withPanel(async ({ page, errors }) => {
  await page.click('#more-src summary');
  await page.fill('#pgn-in', '[SetUp "1"]\n[FEN "4k3/8/8/8/8/8/4P3/4K3 w - - 0 1"]\n[Result "1-0"]\n\n1. e4 Kd7 2. e5 1-0');
  await page.click('#btn-pgn-go');
  await page.waitForSelector('#game-status.err');
  assert.equal(await page.isVisible('#review'), false);
  assert.deepEqual(errors, []);
}));

test('importando un backup su un dispositivo nuovo torna anche lo username', T, () => withPanel(async ({ page, errors }) => {
  const backup = JSON.stringify({ format: 'chessking-backup', records: [], items: [], settings: { me: 'mario', board: 'blue' } });
  await page.setInputFiles('#file-import', { name: 'b.json', mimeType: 'application/json', buffer: Buffer.from(backup) });
  await page.waitForFunction(() => document.querySelector('#me').value === 'mario');
  assert.equal(await getStore(page, 'me'), 'mario');
  assert.deepEqual(errors, []);
}));
