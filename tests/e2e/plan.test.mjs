// Profili per username, piano della settimana e ripasso a freddo.
import test from 'node:test';
import assert from 'node:assert/strict';
import { withPanel, setStore, getStore } from './helpers.mjs';

const now = () => Math.floor(Date.now() / 1000);
const rec = (i) => ({ id: 'r' + i, me: 'giulia', t: now() - i * 86400 - 86400, score: 0, acc: 70, moves: 30, white: true, tc: 'blitz', opening: 'French Defense', k: { blunder: 2, mistake: 1, inacc: 0, brill: 0 }, ph: { opening: 1, middle: 5, end: 2 }, opp: 'x' });
const item = { id: 'g1:20', me: 'giulia', fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR w KQkq - 0 1', white: true, good: ['f3f7'], bestSan: 'Qxf7#', ev: '#1', played: 'b1c3', playedSan: 'Nc3', loss: 30, ply: 6,
  tactic: null, missedMate: true, t: now() - 20 * 86400, opp: 'Marco', url: 'https://lichess.org/AbCdEfGh', box: 0, due: 0 };

test('piano e ripasso a freddo: contesto nascosto fino alla risposta, avanzamento contato; profili separati', { timeout: 120000 }, () => withPanel(async ({ page, errors, reload }) => {
  await setStore(page, { me: 'Giulia', 'st:records': [1, 2, 3, 4].map(rec), 'tr:items': [item] }); await reload();
  await page.waitForSelector('#today:not([hidden])');
  await page.click('#today');
  await page.waitForSelector('#plan-box .ptasks li');
  assert.match(await page.innerText('#plan-box'), /French Defense/);
  await page.click('#t-cold');
  assert.doesNotMatch(await page.innerText('#train-play'), /Marco|Nc3|Qxf7/);
  assert.equal(await page.isHidden('#plan-box'), true);
  await page.click('#tboard [data-sq=f3]'); await page.click('#tboard [data-sq=f7]');
  await page.waitForSelector('#tfeed a.link');
  assert.match(await page.innerText('#tctx'), /Marco/);
  assert.equal(await page.getAttribute('#tfeed a.link', 'href'), item.url);
  await page.click('#t-next');
  await page.waitForSelector('#plan-box .ptasks li');
  // il piano non copre la partita contro il computer né le coordinate
  await page.click('#play-open'); await page.waitForSelector('#play:not([hidden])');
  assert.equal(await page.isVisible('#plan-box'), false);
  await reload(); await page.click('.tab[data-tab=train]'); await page.click('#co-open');
  await page.waitForSelector('#coords:not([hidden])');
  assert.equal(await page.isVisible('#plan-box'), false);
  await reload(); await page.click('.tab[data-tab=train]'); await page.waitForSelector('#plan-box .ptasks li');
  // un altro username: profilo nuovo, niente dati di Giulia
  await page.fill('#me', 'Marco'); await page.dispatchEvent('#me', 'change');
  await page.waitForFunction(async () => Object.keys((await chrome.storage.local.get('profiles')).profiles || {}).length === 2);
  await page.click('#btn-settings');
  assert.equal(await page.locator('#prof-list li').count(), 2);
  await page.click('#prof-list [data-use=giulia]');
  await page.waitForSelector('body[data-ready]', { state: 'attached' });
  await page.waitForFunction(() => document.getElementById('me').value === 'Giulia');
  await page.click('#btn-settings');
  await page.waitForFunction(() => document.querySelectorAll('#prof-list li').length === 1);   // Marco, senza dati, è sparito
  assert.ok((await getStore(page, 'profiles')).giulia.plan.days.length);
  assert.deepEqual(errors, []);
}, { lang: 'it' }));

test('progressi: tu e la tua fascia, con scelta di ritmo e fascia', { timeout: 120000 }, () => withPanel(async ({ page, errors, reload }) => {
  const recs = Array.from({ length: 12 }, (_, i) => ({ ...rec(1), id: 'c' + i, t: now() - i * 3600, myRating: 1450 }));
  await setStore(page, { me: 'Giulia', 'st:records': recs }); await reload();
  await page.click('.tab[data-tab=progress]');
  await page.waitForSelector('#cmp-box table tr.worse');
  assert.equal(await page.inputValue('#cmp-band'), '1400');
  assert.match(await page.innerText('#cmp-box'), /French Defense/);
  await page.selectOption('#cmp-band', '1800');
  assert.equal(await page.inputValue('#cmp-band'), '1800');
  await page.selectOption('#cmp-speed', 'rapid');
  assert.match(await page.innerText('#cmp-box'), /10/);
  assert.deepEqual(errors, []);
}, { lang: 'it' }));
