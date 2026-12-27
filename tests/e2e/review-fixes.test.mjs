import { test } from 'node:test';
import assert from 'node:assert/strict';
import { withPanel, getStore, setStore } from './helpers.mjs';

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

const analyzed = async (page, n) => {
  await page.click(`#game-list li:nth-child(${n})`);
  await page.waitForFunction(() => document.getElementById('progress').classList.contains('done'), null, { timeout: 120000 });
  await page.click('#next'); await page.click('#next');
};

test('uscendo durante l’analisi approfondita il pulsante torna disponibile; la guida dell’apertura si vede da ogni sezione', { timeout: 240000 }, () => withPanel(async ({ page, errors }) => {
  await page.fill('#me', 'Giulia'); await page.dispatchEvent('#me', 'change');
  await page.click('#btn-refresh'); await page.waitForSelector('#game-list li');
  await analyzed(page, 1);
  await page.click('#btn-deep');
  await page.click('#btn-back');
  await analyzed(page, 2);
  await page.waitForFunction(() => !document.getElementById('btn-deep').disabled);
  await page.click('.tab[data-tab=openings]'); await page.click('[data-study=mates]');
  await page.click('.tab[data-tab=game]'); await page.click('#rv-opening [data-opening]');
  await page.waitForSelector('#op-out h3.oph', { state: 'visible' });
  assert.equal(await page.isVisible('#mt-out'), false);
  assert.deepEqual(errors, []);
}));

test('Invio ripetuto nella ricerca avversario fa una sola ricerca', T, () => withPanel(async ({ ctx, page, errors }) => {
  let n = 0; ctx.on('request', (r) => { if (r.url().endsWith('/pub/player/marco')) n++; });
  await page.click('.tab[data-tab=scout]'); await page.fill('#opp', 'Marco');
  await page.press('#opp', 'Enter'); await page.press('#opp', 'Enter');
  await page.waitForSelector('#scout-out .card');
  assert.equal(n, 1);
  assert.deepEqual(errors, []);
}));

test('Allenati: nelle promozioni si sceglie il pezzo', T, () => withPanel(async ({ page, errors, reload }) => {
  await setStore(page, { me: 'mario', 'tr:items': [{ id: 'x:1', me: 'mario', fen: '8/2P3k1/8/8/8/8/6K1/8 w - - 0 1', white: true, good: ['c7c8n'], bestSan: 'c8=N', ev: '', playedSan: 'c8=Q', loss: 20, ply: 0, t: 1, opp: 'x', box: 0, due: 0 }] });
  await reload();
  await page.click('.tab[data-tab=train]'); await page.click('#t-start');
  await page.click('#tboard [data-sq=c7]'); await page.click('#tboard [data-sq=c8]');
  await page.click('#t-promo [data-promo=n]');
  await page.waitForSelector('#tfeed.ok');
  assert.equal(await page.isVisible('#t-promo'), false);
  assert.deepEqual(errors, []);
}));

test('memoria piena: compare l’avviso nel pannello', T, () => withPanel(async ({ page, errors }) => {
  assert.equal(await page.isVisible('#app-alert'), false);
  await page.evaluate(() => dispatchEvent(new Event('aftermate:storage-full')));
  assert.match(await page.innerText('#app-alert'), /Memoria piena/);
  assert.equal(await page.isVisible('#app-alert-btn'), false);
  assert.deepEqual(errors, []);
}));

test('pezzi di pietra: si scelgono in Impostazioni, cambiano le scacchiere già disegnate e restano', T, () => withPanel(async ({ page, errors, reload }) => {
  await page.click('.tab[data-tab=train]'); await page.click('#play-open'); await page.click('#play-start');
  const src = () => page.getAttribute('#pboard [data-sq=e1] img', 'src');
  assert.equal(await src(), 'pieces/wk.svg');
  await page.click('#btn-settings'); await page.selectOption('#pieces', 'stone');
  assert.equal(await src(), 'pieces/stone/wk.webp');
  await reload();
  assert.equal(await page.inputValue('#pieces'), 'stone');
  await page.click('.tab[data-tab=train]'); await page.click('#play-open');
  await page.waitForSelector('#pboard img');
  // tutte le immagini dei pezzi si caricano davvero
  await page.waitForFunction(() => [...document.querySelectorAll('#pboard img')].every((i) => i.complete && i.naturalWidth > 0));
  assert.equal(await getStore(page, 'pieces'), 'stone');
  assert.deepEqual(errors, []);
}));

test('ogni serie di pezzi ha tutte le immagini e si carica', T, () => withPanel(async ({ page, errors }) => {
  await page.click('.tab[data-tab=train]'); await page.click('#play-open'); await page.click('#play-start');
  await page.click('#btn-settings');
  const sets = await page.$$eval('#pieces option', (o) => o.map((x) => x.value));
  assert.equal(sets.length, 7);
  for (const set of sets) {
    await page.selectOption('#pieces', set);
    const bad = await page.evaluate(async () => {
      const src = document.querySelector('#pboard [data-sq=e1] img').getAttribute('src');
      const all = ['w', 'b'].flatMap((c) => [...'kqrbnp'].map((t) => src.replace(/wk(\.\w+)$/, `${c}${t}$1`)));
      const res = await Promise.all(all.map((u) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(null); i.onerror = () => ok(u); i.src = u; })));
      return res.filter(Boolean);
    });
    assert.deepEqual(bad, [], set);
  }
  assert.deepEqual(errors, []);
}));
