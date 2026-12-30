import test from 'node:test';
import assert from 'node:assert/strict';
import { withPanel, getStore } from './helpers.mjs';

test('coordinate: casa giusta, errori, tempo scaduto, vista del Nero e record', async () => {
  await withPanel(async ({ page, errors }) => {
    await page.setViewportSize({ width: 390, height: 664 });
    await page.click('.tab[data-tab=train]');
    await page.click('#co-open');
    await page.click('#co-color [data-color=b]');
    await page.click('#co-start');
    const squares = () => page.$$eval('#co-board [data-sq]', (els) => els.map((e) => e.dataset.sq));
    const all = await squares();
    assert.equal(all.length, 64); assert.equal(all[0], 'h1'); assert.equal(all[63], 'a8');
    assert.ok(await page.isHidden('.tabbar'));
    assert.ok(await page.evaluate(() => document.scrollingElement.scrollHeight <= innerHeight + 1), 'la partita sta in una schermata');
    const target = () => page.textContent('#co-target');
    const next = async (old) => page.waitForFunction((o) => document.querySelector('#co-target').textContent !== o && !document.querySelector('#co-board .ok'), old);
    let sq = await target();
    await page.click(`#co-board [data-sq=${sq}]`);
    assert.equal(await page.textContent('#co-score'), '1');
    await next(sq);
    sq = await target();
    await page.click(`#co-board [data-sq=${sq === 'a1' ? 'a2' : 'a1'}]`);
    assert.equal(await page.textContent('#co-lives'), '♥♥♡');
    assert.match(await page.textContent('#co-msg'), new RegExp(sq));
    await next(sq);
    // due tempi scaduti di fila chiudono la partita
    await page.waitForSelector('#co-over:not([hidden])', { timeout: 15000 });
    assert.equal(await page.textContent('#co-lives'), '♡♡♡');
    assert.deepEqual(await getStore(page, 'co:best'), { w: 0, b: 1 });
    await page.click('#co-again');
    assert.equal(await page.textContent('#co-score'), '0');
    await page.click('#co-back');
    await page.waitForSelector('#co-open', { state: 'visible' });
    assert.ok(await page.isVisible('.tabbar'));
    assert.deepEqual(errors, []);
  });
});
