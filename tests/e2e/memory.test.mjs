import test from 'node:test';
import assert from 'node:assert/strict';
import { withPanel, getStore, setStore } from './helpers.mjs';

test('memoria: pezzi nascosti, niente indizi, sbirciate limitate, pezzi di nuovo visibili alla fine', async () => {
  await withPanel(async ({ page, errors, reload }) => {
    await page.setViewportSize({ width: 390, height: 664 });
    const open = async () => { await page.click('.tab[data-tab=train]'); await page.click('#play-open'); };
    await open();
    await page.click('#play-mode [data-mode=blind]');
    await page.click('#play-start');
    const pieces = () => page.$$eval('#pboard img', (x) => x.length);
    assert.equal(await pieces(), 0);
    assert.ok(await page.isHidden('#play-moves'));
    assert.equal(await page.getAttribute('#pboard [data-sq=e2]', 'aria-label'), 'e2');
    // si può partire anche da una casa vuota; una mossa impossibile non dice perché
    await page.click('#pboard [data-sq=e4]');
    assert.ok(await page.$('#pboard [data-sq=e4].sel'));
    await page.click('#pboard [data-sq=e5]');
    assert.match(await page.textContent('#play-status'), /non possibile: e4-e5/);
    await page.click('#pboard [data-sq=e2]');
    assert.equal(await page.$$eval('#pboard .tgt', (x) => x.length), 0);
    await page.click('#pboard [data-sq=e4]');
    await page.waitForFunction(() => /Ultima mossa: (?!e4)/.test(document.querySelector('#play-last').textContent), null, { timeout: 30000 });
    // tre sbirciate, poi basta
    for (const left of [2, 1, 0]) {
      await page.waitForSelector('#play-peek:not([disabled])');
      await page.click('#play-peek');
      assert.equal(await pieces(), 32);
      assert.match(await page.textContent('#play-peek'), new RegExp(`\\(${left}\\)`));
      await page.waitForFunction(() => !document.querySelector('#pboard img'), null, { timeout: 8000 });
    }
    assert.ok(await page.isDisabled('#play-peek'));
    assert.ok(await page.evaluate(() => document.scrollingElement.scrollHeight <= innerHeight + 1), 'la partita sta in una schermata');
    // ricaricando restano modalità e sbirciate usate
    await reload(); await open();
    await page.waitForSelector('#pboard [data-sq]');
    assert.equal(await pieces(), 0);
    assert.equal((await getStore(page, 'play:game')).peeks, 3);
    await page.click('#play-resign');
    assert.equal(await pieces(), 32);
    assert.ok(await page.isVisible('#play-moves'));
    // «Pezzi uguali»: dischetti al posto dei pezzi
    await page.click('#play-new');
    await page.click('#play-mode [data-mode=same]');
    await page.click('#play-start');
    assert.equal(await page.$$eval('#pboard .disc.w', (x) => x.length), 16);
    assert.equal(await page.$$eval('#pboard .disc.b', (x) => x.length), 16);
    assert.equal(await pieces(), 0);
    assert.deepEqual(errors, []);
  });
});

test('memoria: l’avversario chiede dove sta un pezzo', async () => {
  await withPanel(async ({ page, errors, reload }) => {
    const open = async () => { await page.click('.tab[data-tab=train]'); await page.click('#play-open'); await page.waitForSelector('#pboard [data-sq]'); };
    const game = { sans: ['e4', 'e5', 'Nf3', 'Nc6'], color: 'w', level: 1, mode: 'blind', peeks: 2, quiz: { type: 'n', color: 'w' }, nextQuiz: 4, resigned: null, ranked: true };
    await setStore(page, { 'play:game': game }); await reload(); await open();
    assert.match(await page.textContent('#play-status'), /Dove si trova un cavallo bianco\?/);
    assert.ok(await page.isDisabled('#play-peek'));
    // l'ultima mossa non si vede mentre c'è la domanda
    assert.equal(await page.textContent('#play-last'), '');
    assert.equal(await page.$$eval('#pboard .hl', (x) => x.length), 0);
    await page.click('#pboard [data-sq=f3]');   // risposta giusta: non è una mossa, e torna una sbirciata
    assert.match(await page.textContent('#play-status'), /Esatto/);
    assert.ok(await page.$('#pboard [data-sq=f3].qok'));
    let saved = await getStore(page, 'play:game');
    assert.equal(saved.peeks, 1); assert.equal(saved.quiz, null); assert.ok(saved.nextQuiz >= 10); assert.equal(saved.sans.length, 4);
    await setStore(page, { 'play:game': { ...game, quiz: { type: 'k', color: 'b' } } }); await reload(); await open();
    assert.match(await page.textContent('#play-status'), /Dove si trova il re nero\?/);
    await page.click('#pboard [data-sq=a1]');
    assert.match(await page.textContent('#play-status'), /era in e8/);
    assert.ok(await page.$('#pboard [data-sq=a1].qko'));
    await page.waitForFunction(() => document.querySelector('#play-status').textContent.includes('Tocca'));
    assert.equal((await getStore(page, 'play:game')).peeks, 2);
    // senza domanda salvata, arriva da sola quando è il momento
    await setStore(page, { 'play:game': { ...game, quiz: null, nextQuiz: 4 } }); await reload(); await open();
    assert.match(await page.textContent('#play-status'), /Dove si trova/);
    assert.deepEqual(errors, []);
  });
});
