import test from 'node:test';
import assert from 'node:assert/strict';
import { withPanel, getStore, setStore } from './helpers.mjs';

const T = { timeout: 120000 };
const sq = (s) => `#pboard [data-sq="${s}"]`;
const sans = async (page) => (await getStore(page, 'play:game')).sans;

test('gioca contro il computer: il motore risponde, si annulla, si abbandona e si analizza', T, () => withPanel(async ({ page, errors, reload }) => {
  await page.click('.tab[data-tab="train"]');
  await page.click('#play-open');
  await page.click('#play-foes [data-level="3"]');
  await page.click('#play-start');
  await page.click(sq('e2')); await page.click(sq('e4'));
  await page.waitForFunction(() => document.querySelector('#play-moves').textContent.split(' ').length >= 3, null, { timeout: 60000 });
  assert.equal((await sans(page)).length, 2);
  await page.click('#play-undo');
  assert.deepEqual(await sans(page), []);
  // le case di destinazione hanno il pallino ma restano grandi come le altre
  await page.click(sq('g1'));
  const widths = await page.$$eval('#pboard > div', (l) => [...new Set(l.map((d) => Math.round(d.getBoundingClientRect().width)))]);
  assert.ok(await page.locator('#pboard .tgt').count() === 2 && Math.max(...widths) - Math.min(...widths) <= 1, 'case tutte uguali: ' + widths);
  await page.click(sq('g1'));
  await page.click(sq('d2')); await page.click(sq('d4'));
  await page.waitForFunction(() => document.querySelector('#play-moves').textContent.split(' ').length >= 3, null, { timeout: 60000 });
  // la partita resta salvata
  await reload();
  await page.click('.tab[data-tab="train"]'); await page.click('#play-open');
  assert.equal(await page.locator('#play-moves').textContent().then((x) => x.split(' ')[1]), 'd4');
  await page.click('#play-resign');
  assert.equal(await page.locator('#play-analyze').isVisible(), true);
  await page.click('#play-analyze');
  await page.waitForSelector('#progress.done', { state: 'attached', timeout: 90000 });
  assert.deepEqual(errors, []);
}));

test('gioca contro il computer: col Nero muove prima il computer; promozione scelta dal giocatore', T, () => withPanel(async ({ page, errors }) => {
  await page.click('.tab[data-tab="train"]'); await page.click('#play-open');
  await page.click('#play-color [data-color="b"]');
  await page.click('#play-start');
  await page.waitForFunction(() => document.querySelector('#play-moves').textContent.length > 0, null, { timeout: 60000 });
  await page.click('#play-back');
  // posizione con un pedone pronto a promuovere
  await setStore(page, { 'play:game': { sans: 'h4 g5 hxg5 h6 gxh6 Nf6 h7 Rg8'.split(' '), color: 'w', level: 3, resigned: null } });
  await page.click('#play-open');
  await page.click(sq('h7')); await page.click(sq('g8'));
  await page.click('#play-promo [data-promo="n"]');
  assert.match((await sans(page))[8], /^hxg8=N/);
  assert.deepEqual(errors, []);
}));

test('gioca contro il computer: con una partita di chess.com aperta il computer non muove, anche senza script di pagina', T, () => withPanel(async ({ page, errors }) => {
  const stub = (url) => page.evaluate((u) => {
    chrome.tabs.query = async () => [{ id: 1, url: u }];
    chrome.tabs.sendMessage = async () => { throw new Error('nessuno script di pagina'); };
  }, url);
  await stub('https://www.chess.com/it/game/live/123');
  await page.click('.tab[data-tab="train"]'); await page.click('#play-open');
  await page.click('#play-start');
  await page.click(sq('e2')); await page.click(sq('e4'));
  await page.waitForSelector('#play-retry:not([hidden])');
  assert.deepEqual(await sans(page), ['e4']);
  await stub('https://www.chess.com/analysis/game/live/123');   // analisi di una partita finita
  await page.click('#play-retry');
  await page.waitForFunction(() => document.querySelector('#play-moves').textContent.split(' ').length >= 3, null, { timeout: 60000 });
  assert.deepEqual(errors, []);
}));

test('gioca contro il computer: il riquadro della prima schermata apre la partita', T, () => withPanel(async ({ page, errors }) => {
  await page.click('#play-home');
  await page.waitForSelector('#play-setup', { state: 'visible' });
  assert.equal(await page.isVisible('#tab-train'), true);
  assert.equal(await page.isVisible('#play-open'), false);
  assert.deepEqual(errors, []);
}));
