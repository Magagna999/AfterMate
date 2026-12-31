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

test('pezzi di pietra: vinti, si scelgono in Impostazioni e restano; in partita comandano quelli dell’avversario', T, () => withPanel(async ({ page, errors, reload }) => {
  await setStore(page, { beaten: 4 }); await reload();
  await page.click('.tab[data-tab=train]');
  const hero = () => page.getAttribute('#play-open img', 'src');
  assert.equal(await hero(), 'pieces/wn.svg');
  await page.click('#btn-settings'); await page.selectOption('#pieces', 'stone');
  assert.equal(await hero(), 'pieces/stone/wn.webp');
  await reload();
  assert.equal(await page.inputValue('#pieces'), 'stone');
  await page.click('.tab[data-tab=train]'); await page.click('#play-open'); await page.click('#play-start');
  assert.equal(await page.getAttribute('#pboard [data-sq=e1] img', 'src'), 'pieces/pixel/wk.svg');
  assert.equal(await page.getAttribute('#pboard', 'data-look'), 'screen');
  assert.equal(await getStore(page, 'pieces'), 'stone');
  assert.deepEqual(errors, []);
}));

test('ogni serie di pezzi ha tutte le immagini e si carica', T, () => withPanel(async ({ page, errors, reload }) => {
  await setStore(page, { beaten: 5 }); await reload();
  await page.click('#btn-settings');
  const sets = await page.$$eval('#pieces option', (o) => o.map((x) => x.value));
  assert.equal(sets.length, 7);
  for (const set of sets) {
    await page.selectOption('#pieces', set);
    const bad = await page.evaluate(async () => {
      const src = document.querySelector('#play-open img').getAttribute('src');
      const all = ['w', 'b'].flatMap((c) => [...'kqrbnp'].map((t) => src.replace(/wn(\.\w+)$/, `${c}${t}$1`)));
      const res = await Promise.all(all.map((u) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(null); i.onerror = () => ok(u); i.src = u; })));
      return res.filter(Boolean);
    });
    assert.deepEqual(bad, [], set);
  }
  assert.deepEqual(errors, []);
}));

test('avversari: i premi sono bloccati finché non vinci; lo scacco matto li sblocca, la mossa annullata no', T, () => withPanel(async ({ page, errors, reload }) => {
  await page.click('#btn-settings');
  assert.equal(await page.locator('#themes button[data-b=meadow]').isDisabled(), true);
  assert.equal(await page.$eval('#pieces option[value=funny]', (o) => o.disabled), true);
  // matto del barbiere pronto: manca solo Dxf7
  const almost = { sans: 'e4 e5 Bc4 Nc6 Qh5 Nf6'.split(' '), color: 'w', level: 1, resigned: null, ranked: true };
  const mate = async (game) => {
    await setStore(page, { 'play:game': game }); await reload();
    await page.click('.tab[data-tab=train]'); await page.click('#play-open');
    await page.click('#pboard [data-sq=h5]'); await page.click('#pboard [data-sq=f7]');
  };
  await mate({ ...almost, undone: true });
  assert.equal(await page.locator('#play-prize').isVisible(), false);
  assert.equal(await getStore(page, 'beaten'), undefined);
  await mate(almost);
  await page.waitForSelector('#play-prize:not([hidden])');
  assert.equal(await getStore(page, 'beaten'), 1);
  await page.click('#play-use');
  await page.waitForFunction(() => document.documentElement.dataset.board === 'meadow' && document.documentElement.dataset.pieces === 'funny');
  await page.click('#play-back');   // in partita l'intestazione è nascosta: si esce e si va in Impostazioni
  await page.click('#btn-settings');
  assert.equal(await page.locator('#themes button[data-b=meadow]').isDisabled(), false);
  assert.equal(await page.locator('#themes button[data-b=screen]').isDisabled(), true);
  assert.deepEqual(errors, []);
}));

test('in partita contro il computer la pagina non scorre: scacchiera e comandi stanno in una schermata', T, () => withPanel(async ({ page, errors, reload }) => {
  const fits = () => page.evaluate(() => {
    const low = Math.max(...[...document.querySelectorAll('#play-game button')].filter((b) => b.getClientRects().length).map((b) => b.getBoundingClientRect().bottom));
    return { scroll: document.documentElement.scrollHeight - innerHeight, wide: document.documentElement.scrollWidth - innerWidth, low: low - innerHeight, board: document.querySelector('#pboard').getBoundingClientRect().width };
  });
  const check = async (what) => { const f = await fits(); assert.ok(f.scroll <= 0 && f.wide <= 0 && f.low <= 0 && f.board >= 220, `${what}: ${JSON.stringify(f)}`); };
  for (const [width, height] of [[360, 640], [412, 780], [440, 900]]) {
    await page.setViewportSize({ width, height });
    await reload();
    await page.click('.tab[data-tab=train]'); await page.click('#play-open');
    if (await page.locator('#play-start').isVisible()) await page.click('#play-start');
    await page.waitForSelector('#pboard img'); await page.waitForTimeout(700);
    assert.equal(await page.locator('.tabbar').isVisible(), false);
    await check(`${width}x${height} in partita`);
  }
  // matto appena dato: anche il premio e «Analizza» stanno nella schermata
  await page.setViewportSize({ width: 412, height: 780 });
  await setStore(page, { 'play:game': { sans: 'e4 e5 Bc4 Nc6 Qh5 Nf6'.split(' '), color: 'w', level: 1, resigned: null, ranked: true } }); await reload();
  await page.click('.tab[data-tab=train]'); await page.click('#play-open');
  await page.click('#pboard [data-sq=h5]'); await page.click('#pboard [data-sq=f7]');
  await page.waitForSelector('#play-prize:not([hidden])'); await page.waitForTimeout(700);
  await check('partita vinta');
  await page.click('#play-back');
  assert.equal(await page.locator('.tabbar').isVisible(), true);
  assert.deepEqual(errors, []);
}));

test('scelta dell’avversario: «Inizia la partita» è sempre in vista sopra la barra delle schede', T, () => withPanel(async ({ page, errors, reload }) => {
  for (const [width, height] of [[360, 640], [390, 664], [440, 900]]) {
    await page.setViewportSize({ width, height });
    await reload();
    await page.click('.tab[data-tab=train]'); await page.click('#play-open');
    await page.waitForTimeout(700);
    for (const level of [1, 3]) {
      await page.click(`#play-foes [data-level="${level}"]`);
      const ok = await page.evaluate(() => {
        const b = document.querySelector('#play-start').getBoundingClientRect(), bar = document.querySelector('.tabbar').getBoundingClientRect();
        return { inside: b.top >= 0 && b.bottom <= bar.top, onTop: !!document.elementFromPoint(b.x + b.width / 2, b.y + b.height / 2)?.closest('#play-start') };
      });
      assert.deepEqual(ok, { inside: true, onTop: true }, `${width}x${height} livello ${level}`);
    }
  }
  assert.deepEqual(errors, []);
}));

test('lezioni e allenamenti: con una voce aperta restano scacchiera e spiegazione, la scacchiera non scorre via', T, () => withPanel(async ({ page, errors, reload }) => {
  await page.setViewportSize({ width: 390, height: 664 });
  await reload();
  const chrome_ = async () => [await page.locator('.tabbar').isVisible(), await page.locator('.app-header').isVisible()];
  await page.click('.tab[data-tab=openings]');
  for (const [study, card, back] of [['endings', '[data-end]', '#eg-back'], ['mates', '[data-mate]', '#mt-back'], ['tactics', '[data-tac]', '#tc-back'], ['strategy', '[data-str]', '#sg-back'], ['games', '[data-game]', '#gm-back']]) {
    await page.click(`#study-sw [data-study=${study}]`);
    if (study === 'games') await page.click('[data-gmode=all]');
    await page.click(`#study-${study} ${card} >> nth=0`);
    await page.waitForSelector(back);
    assert.deepEqual(await chrome_(), [false, false], study);
    await page.evaluate(() => window.scrollTo(0, 99999)); await page.waitForTimeout(200);
    const where = await page.evaluate((id) => { const b = document.querySelector(`#study-${id} .stage .mini`).getBoundingClientRect(), o = document.querySelector(`#study-${id} .stage`).parentElement.getBoundingClientRect(); return { top: b.top, bottom: b.bottom, h: innerHeight, end: o.bottom }; }, study);
    assert.ok(where.bottom <= where.h && (where.top >= 30 || where.end < where.h), `${study}: ${JSON.stringify(where)}`);
    await page.click(back);
    assert.deepEqual(await chrome_(), [true, true], study + ' dopo «indietro»');
  }
  await page.click('#study-sw [data-study=openings]');
  await page.click('#op-out [data-fam="Italian Game"]');
  assert.deepEqual(await chrome_(), [false, false], 'apertura');
  await page.locator('#op-out details.lesson summary').first().click();
  assert.equal(await page.locator('#op-out details.lesson[open] .ministage .mini').first().isVisible(), true);
  await page.click('#op-back');
  assert.deepEqual(await chrome_(), [true, true]);
  assert.deepEqual(errors, []);
}));
