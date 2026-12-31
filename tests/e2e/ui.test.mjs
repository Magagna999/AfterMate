import test, { describe } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { withPanel, setStore, getStore, GAMES } from './helpers.mjs';

const T = { timeout: 150000 };
const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const AFTER_E4 = 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1';

for (const scheme of ['dark', 'light']) for (const lang of ['it', 'en', 'es', 'de', 'fr', 'pt']) {
  test(`smoke ${scheme}/${lang}: schede, traduzioni e nessun errore`, T, () => withPanel(async ({ page, errors, reload }) => {
    await setStore(page, { lang }); await reload();
    for (const tab of ['game', 'scout', 'progress', 'train']) { await page.click(`[data-tab=${tab}]`); assert.equal(await page.isVisible(`#tab-${tab}`), true, tab); }
    const raw = await page.evaluate(() => [...document.querySelectorAll('[data-i18n],[data-i18n-ph]')].filter((e) => /^[a-z]+\.[a-zA-Z.]+$/.test((e.textContent || e.placeholder).trim())).length);
    assert.equal(raw, 0, 'chiavi non tradotte visibili');
    await page.fill('#me', 'x'); await page.dispatchEvent('#me', 'change');
    await page.click('[data-tab=game]'); await page.click('#btn-refresh');
    await page.waitForFunction(() => document.getElementById('game-list').children.length > 0);
    assert.equal(await page.evaluate(() => document.documentElement.lang), lang);
    assert.deepEqual(errors, []);
  }, { lang, scheme }));
}

// Test indipendenti (ognuno ha il suo profilo Chromium): ne girano 2 alla volta.
describe('e2e', { concurrency: 2 }, () => {
// Attende che il testo di un elemento corrisponda (le viste si aggiornano in modo asincrono: niente letture immediate).
const until = (page, sel, re) => page.waitForFunction(([q, src]) => new RegExp(src).test(document.querySelector(q)?.textContent || ''), [sel, re.source], { timeout: 10000 });

test('API che rifiuta (403): messaggio d’errore, nessuna eccezione', T, () => withPanel(async ({ page, errors }) => {
  await page.fill('#me', 'x'); await page.dispatchEvent('#me', 'change'); await page.click('#btn-refresh');
  await page.waitForFunction(() => document.getElementById('game-status').textContent.length > 0);
  assert.match(await page.innerText('#game-status'), /chess\.com/);
  assert.deepEqual(errors, []);
}, { mock: { status: 403 } }));

test('analisi completa: precisione, mosse migliori, PGN, immagine e statistiche', T, () => withPanel(async ({ page, errors }) => {
  await page.fill('#me', 'Giulia'); await page.dispatchEvent('#me', 'change');
  await page.click('#btn-refresh'); await page.waitForSelector('#game-list li');
  await page.click('#game-list li:nth-child(1)');
  await page.waitForFunction(() => document.getElementById('progress').classList.contains('done'), null, { timeout: 120000 });
  await page.waitForSelector('#rv-opening .exitbook');                                     // uscita dal libro delle aperture
  assert.match(await page.textContent('#rv-opening .exitbook'), /Fuori dal libro: la teoria nota arriva alla mossa \d+\. Poi il (Bianco|Nero)/);
  assert.equal(await page.locator('#acc .accbox').count(), 2);
  assert.ok(await page.locator('#best li').count() >= 3);
  assert.ok(await page.locator('#mistakes li').count() >= 1);
  const [pgn] = await Promise.all([page.waitForEvent('download'), page.click('#btn-pgn')]);
  const txt = readFileSync(await pgn.path(), 'utf8');
  assert.match(txt, /\[Annotator "AfterMate"\]/); assert.match(txt, /\[%eval /);
  const [img] = await Promise.all([page.waitForEvent('download'), page.click('#btn-share')]);
  const png = readFileSync(await img.path());
  assert.equal(png.subarray(1, 4).toString(), 'PNG'); assert.ok(png.length > 20000);
  // statistiche ed esercizi registrati
  await page.waitForFunction(async () => ((await chrome.storage.local.get('st:records'))['st:records'] || []).length === 1);
  await page.click('[data-tab=progress]'); await page.waitForSelector('#prog-out .card');
  assert.match(await page.innerText('#prog-out'), /1 partita analizzata/i);
  assert.ok(((await getStore(page, 'tr:items')) || []).length >= 1, 'esercizi creati dagli errori');
  assert.deepEqual(errors, []);
}));

test('scouting: consigli, piano di preparazione e anteprima linea', T, () => withPanel(async ({ page, errors }) => {
  await page.click('[data-tab=scout]'); await page.fill('#opp', 'Marco'); await page.click('#btn-scout');
  await page.waitForSelector('.tips');
  assert.ok(await page.locator('.tips li').count() >= 1);
  await page.waitForSelector('.lineprev'); await page.click('.lineprev summary');
  await page.waitForSelector('.lineprev .mini img');
  assert.ok(await page.locator('.lineprev .mini img').count() >= 10);
  assert.deepEqual(errors, []);
}));

test('sicurezza: dati di chess.com con HTML non vengono eseguiti', T, () => withPanel(async ({ page, errors }) => {
  await page.click('[data-tab=scout]'); await page.fill('#opp', 'Marco'); await page.click('#btn-scout');
  await page.waitForSelector('.hero h3');
  assert.equal(await page.evaluate(() => window.__xss), undefined);
  assert.equal(await page.locator('.hero img[src="x"]').count(), 0);
  assert.match(await page.innerText('.hero h3'), /<img src=x/);
  assert.deepEqual(errors, []);
}, { mock: { profile: { username: '<img src=x onerror="window.__xss=1">', title: '<b>GM</b>', name: '<script>window.__xss=2</script>' } } }));

test('sicurezza: numeri e cadenza di chess.com con marcature non creano elementi', T, () => withPanel(async ({ ctx, page }) => {
  const P = `"'><x-inj a="1"></x-inj>`;
  await ctx.unroute('https://api.chess.com/**');
  await ctx.route('https://api.chess.com/**', (r) => {
    const u = r.request().url(), j = (o) => r.fulfill({ contentType: 'application/json', body: JSON.stringify(o) });
    if (u.endsWith('/archives')) return j({ archives: ['https://api.chess.com/pub/player/marco/games/2026/12'] });
    if (u.includes('/games/')) return j({ games: GAMES.map((g) => ({ ...g, time_class: P, white: { ...g.white, rating: P }, black: { ...g.black, rating: P } })) });
    if (u.endsWith('/stats')) return j({ chess_blitz: { last: { rating: P }, best: { rating: P }, record: { win: P, loss: P, draw: P } } });
    return j({ username: 'Marco', followers: P, joined: P, last_online: P });
  });
  const clean = async () => assert.equal(await page.locator('x-inj, [a="1"]').count(), 0);
  await page.fill('#me', 'Giulia'); await page.press('#me', 'Tab');
  await page.click('#btn-refresh'); await page.waitForSelector('#game-list li'); await clean();
  await page.click('#game-list li:nth-child(1)'); await page.waitForSelector('#review-head .pl'); await clean();
  await page.click('[data-tab=scout]'); await page.fill('#opp', 'Marco'); await page.click('#btn-scout'); await page.waitForSelector('#scout-out .rt', { state: 'attached' }); await clean();
}));

test('allenamento: risposta giusta da tastiera, sbagliata con il mouse, riepilogo e ripasso', T, () => withPanel(async ({ page, errors, reload }) => {
  const base = { me: 'giulia', ev: '+0.30', loss: 14, ply: 10, opp: 'marco', t: 1, box: 0, due: 0, tactic: null, missedMate: false };
  await setStore(page, { me: 'Giulia', 'tr:items': [
    { ...base, id: 'a:0', fen: START, white: true, good: ['e2e4', 'd2d4'], bestSan: 'e4', played: 'a2a3', playedSan: 'a3' },
    { ...base, id: 'b:1', fen: AFTER_E4, white: false, good: ['e7e5'], bestSan: 'e5', played: 'a7a6', playedSan: 'a6', loss: 20 }] });
  await reload(); await page.click('[data-tab=train]'); await page.click('#t-start');
  const sq = async (name, flip) => { const f = 'abcdefgh'.indexOf(name[0]), r = +name[1] - 1; await page.click(`#tboard > div:nth-child(${(flip ? r : 7 - r) * 8 + (flip ? 7 - f : f) + 1})`); };
  // 1° (perdita maggiore): nero, da tastiera
  await until(page, '#tfind', /Nero/);
  for (const s of ['e7', 'e5']) { await page.focus(`#tboard [data-sq=${s}]`); await page.keyboard.press('Enter'); }
  await until(page, '#tfeed', /Esatto/);
  await page.click('#t-next');
  // 2°: bianco, mossa sbagliata col mouse
  await until(page, '#tfind', /Bianco/);
  await sq('a2', false); await sq('a3', false);
  await until(page, '#tfeed', /Non è questa/);
  await page.click('#t-next');
  await until(page, '#train-home', /1 su 2/);
  await until(page, '#train-home', /1 giorno di fila/);   // serie di allenamento
  assert.match(await page.textContent('#train-home'), /Oggi 2\/5/);
  const items = await getStore(page, 'tr:items');
  assert.equal(items.find((x) => x.id === 'b:1').box, 1);
  assert.equal(items.find((x) => x.id === 'a:0').box, 0);
  assert.deepEqual(errors, []);
}));

test('progressi: riepilogo con dati salvati e azzeramento', T, () => withPanel(async ({ page, errors, reload }) => {
  const recs = [64, 61, 70, 66, 72, 69].map((a, i) => ({ id: 'd' + i, me: 'giulia', t: i, white: i % 2 === 0, tc: 'blitz', opp: 'x', score: a > 65 ? 1 : 0, acc: a, moves: 30, opening: 'Italian Game',
    eg: { type: 'rook', ply: 50, loss: 3, n: 10 }, ph: { opening: 1, middle: 6, end: 3 }, k: { blunder: 1, mistake: 1, inacc: 2, brill: 0 } }));
  await setStore(page, { me: 'Giulia', 'st:records': recs }); await reload();
  await page.click('[data-tab=progress]'); await page.waitForSelector('#prog-out .card');
  const txt = await page.innerText('#prog-out');
  assert.match(txt, /6 partite analizzate/i); assert.match(txt, /Mediogioco/); assert.match(txt, /Finale di torri/); assert.match(txt, /Italian Game/);
  page.on('dialog', (d) => d.accept());
  await page.click('#btn-reset'); await page.waitForSelector('#prog-empty:not([hidden])');
  assert.equal(await getStore(page, 'st:records'), undefined);
  assert.deepEqual(errors, []);
}));

test('lingua: il cambio si salva e sopravvive al ricaricamento', T, () => withPanel(async ({ page, errors }) => {
  const label = () => page.locator('[data-tab=scout]').innerText();
  const it = await label();
  await page.click('#btn-settings');
  assert.equal(await page.isVisible('#tab-settings'), true);
  await Promise.all([page.waitForEvent('load'), page.selectOption('#lang', 'en')]);
  await page.waitForSelector('body[data-ready]', { state: 'attached' });
  assert.equal(await getStore(page, 'lang'), 'en');
  assert.equal(await page.inputValue('#lang'), 'en');
  assert.notEqual(await label(), it);
  await page.reload(); await page.waitForSelector('body[data-ready]', { state: 'attached' });
  await page.click('#btn-settings');
  assert.equal(await page.inputValue('#lang'), 'en');
  await page.click('#btn-settings');
  assert.equal(await page.isVisible('#tab-game'), true); // il secondo clic torna alla scheda precedente
  assert.deepEqual(errors, []);
}));

test('tema scacchiera e pulsante Lichess dopo un’analisi', T, () => withPanel(async ({ ctx, page, errors, reload }) => {
  await ctx.route('https://lichess.org/**', (r) => r.fulfill({ status: 200, contentType: 'text/html', body: '<title>lichess</title>' }));
  await ctx.grantPermissions(['clipboard-read', 'clipboard-write']).catch(() => {});
  await page.fill('#me', 'Giulia'); await page.dispatchEvent('#me', 'change');
  await page.click('#btn-refresh'); await page.waitForSelector('#game-list li');
  await page.click('#game-list li:nth-child(1)');
  await page.waitForFunction(() => document.getElementById('progress').classList.contains('done'), null, { timeout: 120000 });

  await page.click('#btn-settings'); await page.click('#themes button[data-b=blue]'); await page.click('#btn-settings');
  assert.equal(await page.evaluate(() => document.documentElement.dataset.board), 'blue');
  assert.equal(await getStore(page, 'board'), 'blue');
  await reload();
  assert.equal(await page.evaluate(() => document.documentElement.dataset.board), 'blue');

  // il ricaricamento riporta alla lista: riapre la partita (analisi in cache) e prova Lichess
  await page.click('#btn-refresh'); await page.waitForSelector('#game-list li'); await page.click('#game-list li:nth-child(1)');
  await page.waitForFunction(() => document.getElementById('progress').classList.contains('done'), null, { timeout: 120000 });
  const [tab] = await Promise.all([ctx.waitForEvent('page'), page.click('#btn-lichess')]);
  await tab.waitForURL(/lichess\.org/, { timeout: 5000 }).catch(() => {});
  assert.match(tab.url(), /lichess\.org|chrome-error/); // la rete è simulata: basta che la scheda si apra
  assert.ok((await page.innerText('#game-status')).length > 0);
  assert.deepEqual(errors, []);
}));

test('dati: esporta, azzera e reimporta il backup', T, () => withPanel(async ({ page, errors, reload }) => {
  const recs = [64, 70, 66].map((a, i) => ({ id: 'd' + i, me: 'giulia', t: i, white: true, tc: 'blitz', opp: 'x', score: 1, acc: a, moves: 30, opening: 'Italian Game', ph: { opening: 1, middle: 2, end: 3 }, k: { blunder: 0, mistake: 0, inacc: 0, brill: 0 } }));
  await setStore(page, { me: 'Giulia', 'st:records': recs, 'tr:items': [{ id: 'x1', me: 'giulia', t: 1, box: 2, fen: 'x', good: ['e2e4'], white: true }] }); await reload();
  await page.click('[data-tab=progress]');
  const [dl] = await Promise.all([page.waitForEvent('download'), page.click('#btn-export')]);
  assert.match(dl.suggestedFilename(), /^aftermate-backup-\d{4}-\d{2}-\d{2}\.json$/);
  const file = await dl.path();
  await page.evaluate(() => chrome.storage.local.remove(['st:records', 'tr:items']));
  await page.setInputFiles('#file-import', file);
  await page.waitForFunction(() => /3/.test(document.getElementById('data-status').textContent));   // l'importazione è terminata
  assert.equal((await getStore(page, 'st:records')).length, 3);
  assert.equal((await getStore(page, 'tr:items'))[0].box, 2);
  assert.match(await page.innerText('#data-status'), /3/);
  // file sbagliato: messaggio d'errore, dati intatti
  const bad = path.join(path.dirname(file), 'bad.json'); writeFileSync(bad, '{"x":1}');
  await page.setInputFiles('#file-import', bad);
  await page.waitForFunction(() => document.getElementById('data-status').classList.contains('err'));
  assert.equal((await getStore(page, 'st:records')).length, 3);
  assert.deepEqual(errors, []);
}));

test('tastiera: elenco partite raggiungibile con Tab e apribile con Invio', T, () => withPanel(async ({ page, errors }) => {
  await page.fill('#me', 'Giulia'); await page.dispatchEvent('#me', 'change');
  await page.click('#btn-refresh'); await page.waitForSelector('#game-list li');
  assert.equal(await page.getAttribute('#game-list li', 'role'), 'button');
  await page.focus('#game-list li:nth-child(1)');
  await page.keyboard.press('Enter');
  await page.waitForSelector('#review:not([hidden])');
  await page.waitForFunction(() => document.getElementById('progress').classList.contains('done'), null, { timeout: 120000 });
  await page.waitForSelector('#mistakes li');
  assert.equal(await page.getAttribute('#mistakes li', 'tabindex'), '0');
  assert.deepEqual(errors, []);
}));

test('analisi: stima del tempo rimanente e annullamento', T, () => withPanel(async ({ page, errors }) => {
  await page.fill('#me', 'Giulia'); await page.dispatchEvent('#me', 'change');
  await page.click('#btn-refresh'); await page.waitForSelector('#game-list li');
  await page.click('#game-list li:nth-child(1)');
  await page.waitForFunction(() => /rimanenti/.test(document.getElementById('prog-label').textContent), null, { timeout: 60000 });
  await page.click('#btn-cancel');
  assert.equal(await page.isVisible('#game-list'), true);
  assert.equal(await page.isVisible('#review'), false);
  assert.deepEqual(errors, []);
}));

test('analisi approfondita della posizione corrente a revisione completata', T, () => withPanel(async ({ page, errors }) => {
  await page.fill('#me', 'Giulia'); await page.dispatchEvent('#me', 'change');
  await page.click('#btn-refresh'); await page.waitForSelector('#game-list li');
  await page.click('#game-list li:nth-child(1)');
  assert.equal(await page.isDisabled('#btn-deep'), true); // durante l'analisi non è disponibile
  await page.waitForFunction(() => document.getElementById('progress').classList.contains('done'), null, { timeout: 120000 });
  await page.click('#next'); await page.click('#next');
  await page.waitForFunction(() => !document.getElementById('btn-deep').disabled);
  await page.click('#btn-deep');
  await page.waitForFunction(() => /profondità|depth/i.test(document.getElementById('best').textContent), null, { timeout: 30000 });
  assert.equal(await page.isDisabled('#btn-deep'), true); // già approfondita
  assert.ok(await page.locator('#best li').count() >= 2);
  // barra compatta: compare quando la scacchiera esce dalla vista e riporta su con un clic
  assert.equal(await page.isVisible('#peek'), false);
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForSelector('#peek', { state: 'visible' });
  assert.match(await page.innerText('#peek'), /Migliore:/);
  await page.click('#peek');
  await page.waitForSelector('#peek', { state: 'hidden' });
  assert.deepEqual(errors, []);
}));

test('prima apertura: il campo username è evidenziato finché non si scrive', T, () => withPanel(async ({ page, errors }) => {
  await page.waitForSelector('.account.attn');
  await page.fill('#me', 'Giulia');
  assert.equal(await page.locator('.account.attn').count(), 0);
  assert.deepEqual(errors, []);
}));

// Content script su pagine chess.com simulate (nessun accesso al sito vero): layout diversi, nessun errore.
const FIX = {
  '/game/live/9999': '<main><div class="player-component"><a class="user-username-component">Giulia</a></div><div class="player-component"><span data-test-element="user-tagline-username">Marco</span></div><div class="game-over-modal"></div></main>',
  '/game/live/8888': '<main><p>layout sconosciuto, nessun nome giocatore</p></main>',
  '/member/Marco': '<main><h1>Profilo</h1></main>',
};
test('content script: legge giocatori, ID partita e profilo dalle pagine, anche con layout ignoto', T, () => withPanel(async ({ ctx, page, errors }) => {
  await ctx.route('https://www.chess.com/**', (r) => { const p = new URL(r.request().url()).pathname; r.fulfill({ status: 200, contentType: 'text/html', body: `<!doctype html><title>t</title>${FIX[p] || '<main></main>'}` }); });
  const info = async (path) => {
    const tab = await ctx.newPage(); await tab.goto('https://www.chess.com' + path);
    await tab.waitForLoadState('load');
    // il content script parte a document_idle: si ritenta finché risponde (nessuna attesa fissa)
    const r = await page.waitForFunction(async () => { const [t] = await chrome.tabs.query({ url: 'https://www.chess.com/*' }); try { return await chrome.tabs.sendMessage(t.id, { type: 'getPageInfo' }); } catch { return false; } }, null, { timeout: 15000, polling: 250 }).then((h) => h.jsonValue());
    await tab.close(); return r;
  };
  const g = await info('/game/live/9999');
  assert.deepEqual([g.gameId, g.gameType, g.players], ['9999', 'live', ['Giulia', 'Marco']]);
  const u = await info('/game/live/8888');
  assert.deepEqual([u.gameId, u.players], ['8888', []]);       // layout ignoto: nessun nome, ma nessun errore
  const p = await info('/member/Marco');
  assert.deepEqual([p.gameId, p.profileUser], [null, 'Marco']);
  assert.deepEqual(errors, []);
}));

test('analisi automatica: la partita aperta su chess.com, appena presente nell’archivio, viene analizzata da sola', T, () => withPanel(async ({ ctx, page, id, errors }) => {
  await ctx.route('https://www.chess.com/**', (r) => r.fulfill({ status: 200, contentType: 'text/html', body: '<!doctype html><title>t</title><main><a class="user-username-component">Giulia</a><a class="user-username-component">Marco</a><div class="game-over-modal"></div></main>' }));
  const tab = await ctx.newPage(); await tab.goto('https://www.chess.com/game/live/9999'); await tab.waitForLoadState('load');
  const tabId = await page.evaluate(async () => (await chrome.tabs.query({ url: 'https://www.chess.com/*' }))[0].id);
  await setStore(page, { me: 'Giulia', auto: true });
  await page.goto(`chrome-extension://${id}/sidepanel.html?tabId=${tabId}`);       // il pannello osserva la scheda chess.com indicata
  await page.waitForSelector('#review:not([hidden])', { timeout: 60000 });          // l'analisi parte senza premere nulla
  assert.match(await page.innerText('#watch-text'), /archivio|analisi|trovata|found/i);
  await page.waitForFunction(() => document.getElementById('progress').classList.contains('done'), null, { timeout: 120000 });
  assert.equal(await page.locator('#acc .accbox').count(), 2);
  assert.deepEqual(errors, []);
}));

test('schemi ricorrenti: compaiono nei progressi solo con abbastanza partite', T, () => withPanel(async ({ page, errors, reload }) => {
  const rec = (i) => ({ id: 'r' + i, me: 'giulia', t: 1000 + i, white: i % 2 === 0, tc: 'blitz', opp: 'x', score: 1, acc: 80, oppAcc: 70, moves: 40, eg: null, opening: 'Italian', ph: { opening: 1, middle: 6, end: 1 }, k: { blunder: 1, mistake: 0, inacc: 0, brill: 0 } });
  await setStore(page, { me: 'Giulia', 'st:records': Array.from({ length: 6 }, (_, i) => rec(i)) });
  await reload(); await page.click('[data-tab=progress]'); await page.waitForSelector('#prog-out .card');
  assert.doesNotMatch(await page.textContent('#prog-out'), /Cosa si ripete/);
  await setStore(page, { 'st:records': Array.from({ length: 16 }, (_, i) => rec(i)) });
  await reload(); await page.click('[data-tab=progress]'); await page.waitForSelector('#prog-out .card');
  const txt = await page.textContent('#prog-out');
  assert.match(txt, /Cosa si ripete/); assert.match(txt, /Mediogioco/i); assert.match(txt, /almeno una svista/);
  assert.deepEqual(errors, []);
}));

test('allenamento di oggi: al massimo 5 esercizi, mai più di 2 per partita', T, () => withPanel(async ({ page, errors, reload }) => {
  const base = { me: 'giulia', ev: '+0.30', loss: 14, ply: 10, opp: 'marco', t: 1, box: 0, due: 0, tactic: null, missedMate: false, fen: START, white: true, good: ['e2e4'], bestSan: 'e4', played: 'a2a3', playedSan: 'a3' };
  await setStore(page, { me: 'Giulia', 'tr:items': Array.from({ length: 9 }, (_, i) => ({ ...base, id: `g${i % 3}:${i}` })) });
  await reload(); await page.click('[data-tab=train]'); await page.click('#t-start');
  let seen = 0;
  while (await page.isVisible('#train-play') && seen < 12) { await page.click('#t-show'); seen++; await page.click('#t-next'); }
  assert.equal(seen, 5);
  assert.deepEqual(errors, []);
}));

test('impara questa linea: la linea di preparazione diventa esercizi', T, () => withPanel(async ({ page, errors }) => {
  await page.fill('#me', 'Giulia'); await page.dispatchEvent('#me', 'change');
  await page.click('[data-tab=scout]'); await page.fill('#opp', 'Marco'); await page.click('#btn-scout');
  await page.waitForSelector('.lineprev');
  await page.click('.lineprev summary'); await page.click('.lineprev .learn');
  await page.waitForFunction(() => /Aggiunta/.test(document.querySelector('.lineprev .learn').textContent));
  const items = await getStore(page, 'tr:items');
  assert.ok(items.length >= 2 && items.every((x) => x.kind === 'line' && x.me === 'giulia' && x.good.length === 1));
  assert.deepEqual(errors, []);
}));

test('aperture: ricerca, anteprima, impara e link dall\'avversario', T, () => withPanel(async ({ page, errors }) => {
  await page.fill('#me', 'Giulia'); await page.dispatchEvent('#me', 'change');
  await page.click('[data-tab=openings]');
  await page.waitForSelector('.opfam');
  assert.ok((await page.locator('.opfam').count()) > 100);
  await page.fill('#op-q', 'Najdorf');
  await page.waitForSelector('#op-out .lineprev');
  await page.click('#op-out .lineprev summary');
  await page.waitForSelector('#op-out .lineprev .mini img');
  await page.click('#op-out .lineprev .learn[data-white="0"]');
  await page.waitForFunction(() => /Aggiunta/.test(document.querySelector('#op-out .learn[data-white="0"]').textContent));
  const items = await getStore(page, 'tr:items');
  assert.ok(items.length >= 2 && items.every((x) => x.kind === 'line' && x.book && x.white === false));
  // dall'avversario: il pulsante apre la scheda Aperture sulla variante
  await page.click('[data-tab=scout]'); await page.fill('#opp', 'Marco'); await page.click('#btn-scout');
  await page.waitForSelector('.opgo', { state: 'attached' });
  await page.evaluate(() => document.querySelectorAll('details.card').forEach((d) => { d.open = true; }));   // le aperture dell'avversario sono chiuse di default
  await page.waitForSelector('.opgo', { state: 'visible' });
  await page.click('.opgo >> nth=0');
  await page.waitForSelector('#op-back');
  assert.ok(await page.isVisible('#tab-openings'));
  assert.ok(await page.locator('#op-out details[open]').count() >= 1);
  assert.deepEqual(errors, []);
}));

test('barra delle schede: il nome della scheda attiva non è mai troncato (tutte le lingue)', T, async () => {
  for (const lang of ['it', 'en', 'es', 'de', 'fr', 'pt']) {
    await withPanel(async ({ page, errors }) => {
      await page.evaluate((l) => chrome.storage.local.set({ lang: l }), lang); await page.reload(); await page.waitForSelector('body[data-ready]', { state: 'attached' });
      for (const tab of ['game', 'scout', 'progress', 'train', 'openings']) {
        await page.click(`.tab[data-tab=${tab}]`);
        const cut = await page.evaluate((n) => { const el = document.querySelector(`.tab[data-tab=${n}] span:last-child`); return el.scrollWidth > el.clientWidth || el.clientWidth === 0; }, tab);
        assert.equal(cut, false, `${lang}/${tab}`);
      }
      assert.deepEqual(errors, []);
    }, { lang });
  }
});

test('aperture: la guida scritta compare nella famiglia e nella lingua scelta', T, async () => {
  for (const [lang, re] of [['it', /L'idea/], ['en', /The idea/]]) {
    await withPanel(async ({ page, errors }) => {
      await page.evaluate((l) => chrome.storage.local.set({ lang: l }), lang); await page.reload(); await page.waitForSelector('body[data-ready]', { state: 'attached' });
      await page.click('[data-tab=openings]'); await page.waitForSelector('.opfam');
      await page.click('.opfam[data-fam="Ruy Lopez"]');
      await page.waitForSelector('#op-out .tips');
      assert.match(await page.innerText('#op-out .tips'), re);
      await page.click('#op-back'); await page.click('.opfam[data-fam="Queen\'s Gambit Declined"]');   // le «sorelle» usano la stessa guida
      await page.waitForSelector('#op-out .tips');
      assert.match(await page.innerText('#op-out .tips'), re);
      assert.deepEqual(errors, []);
    }, { lang });
  }
});

const SHORT = '[White "Ann"]\n[Black "Bob"]\n[Result "1-0"]\n\n1. e4 e5 2. Qh5 Nc6 3. Bc4 Nf6 4. Qxf7# 1-0';
test('PGN incollato: partita non terminata rifiutata; terminata analizzata senza salvare statistiche', T, () => withPanel(async ({ page, errors }) => {
  await page.click('#more-src summary');
  await page.fill('#pgn-in', '[Result "*"]\n\n1. e4 e5 2. Nf3 *'); await page.click('#btn-pgn-go');
  assert.match(await page.textContent('#game-status'), /non è terminata/);
  await page.fill('#pgn-in', 'testo a caso'); await page.click('#btn-pgn-go');
  assert.match(await page.textContent('#game-status'), /PGN valido/);
  await page.fill('#pgn-in', SHORT); await page.click('#btn-pgn-go');
  await page.waitForFunction(() => document.getElementById('progress').classList.contains('done'), null, { timeout: 120000 });
  assert.equal(await page.isVisible('#review'), true);
  assert.equal((await getStore(page, 'st:records')) === undefined || (await getStore(page, 'st:records')).length === 0, true);   // di altri: niente statistiche
  assert.deepEqual(errors, []);
}));

test('Lichess: partite caricate solo dopo il permesso e riconosciute come tue', T, () => withPanel(async ({ ctx, page, errors }) => {
  const asked = [];
  await ctx.route('https://lichess.org/**', (r) => {
    asked.push(r.request().url());
    const j = { id: 'AbCd1234', variant: 'standard', speed: 'blitz', status: 'mate', winner: 'white', lastMoveAt: 1.76e12, pgn: '[White "Ann"]\n[Black "Bob"]\n[Result "1-0"]\n\n1. e4 e5 2. Qh5 Nc6 3. Bc4 Nf6 4. Qxf7# 1-0', players: { white: { user: { name: 'Ann' }, rating: 1700 }, black: { user: { name: 'Bob' }, rating: 1650 } } };
    r.fulfill({ status: 200, contentType: 'application/x-ndjson', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(j) + '\n' });
  });
  assert.equal(asked.length, 0);
  await page.evaluate(() => { chrome.permissions.request = async () => false; });
  await page.click('.srcsw [data-src=lichess]'); await page.fill('#lichess-user', 'Ann'); await page.click('#btn-lichess-games');
  assert.match(await page.textContent('#game-status'), /Permesso non concesso/); assert.equal(asked.length, 0);
  await page.evaluate(() => { chrome.permissions.request = async () => true; chrome.permissions.contains = async () => true; });
  await page.click('#btn-lichess-games'); await page.waitForSelector('#game-list li');
  assert.match(await page.textContent('#game-list li'), /Bob/);                  // l'avversario è Bob: «Ann» sono io
  assert.ok(asked.length === 1 && /user\/Ann\?/.test(asked[0]) && !/giulia/i.test(asked[0]));
  assert.deepEqual(errors, []);
}));

test('guide aperture: etichette, linea principale con anteprima, famiglie sorelle in elenco, guida tradotta', T, () => withPanel(async ({ page, reload, errors }) => {
  await page.click('[data-tab=openings]'); await page.waitForSelector('.opfam');
  assert.ok(await page.locator('.opfam[data-fam="Queen\'s Gambit Declined"]').count() >= 1);        // anche le famiglie «sorelle» sono tra le principali
  await page.click('.opfam[data-fam="Italian Game"]');
  assert.match(await page.textContent('.gchips'), /Per il Bianco.*Principiante/s);
  await page.click('.card > .lineprev > summary'); await page.waitForSelector('.card > .lineprev .mini img, .card > .lineprev .mini svg, .card > .lineprev .mini div');
  assert.match(await page.textContent('.card > .lineprev .opmoves'), /1\.e4 e5 2\.Nf3 Nc6 3\.Bc4 Bc5/);
  await setStore(page, { lang: 'de' }); await reload(); await page.click('[data-tab=openings]'); await page.click('.opfam[data-fam="Italian Game"]');
  await page.waitForSelector('.card ul.tips');
  assert.match(await page.textContent('.card ul.tips'), /Zentrum/);   // guida tradotta
  assert.doesNotMatch(await page.textContent('#op-out'), /Italienisch und Englisch/);
  assert.deepEqual(errors, []);
}));

test('primo avvio: guida in 3 passi una sola volta, «Novità» a ogni versione, link segnalazioni', T, () => withPanel(async ({ page, reload, errors }) => {
  assert.equal(await page.isVisible('#onboard'), true);
  assert.match(await page.textContent('#onboard'), /Benvenuto in AfterMate/);
  assert.equal(await page.locator('#onboard li').count(), 3);
  assert.equal(await page.evaluate(() => document.activeElement.id), 'ob-go');       // il focus va al pulsante
  await page.keyboard.press('Tab'); assert.equal(await page.evaluate(() => !!document.activeElement.closest('main, .app-header, .tabbar')), false);   // con la guida aperta Tab non raggiunge la pagina sotto
  await page.keyboard.press('Escape');
  assert.equal(await page.isVisible('#onboard'), false);
  assert.equal(await page.evaluate(() => document.querySelector('main').inert), false);
  await reload(); assert.equal(await page.isVisible('#onboard'), false); assert.equal(await page.isVisible('#whatsnew'), false);
  await setStore(page, { seenVersion: '0.9' }); await reload();
  assert.equal(await page.isVisible('#whatsnew'), true);
  await page.click('#wn-close'); await reload(); assert.equal(await page.isVisible('#whatsnew'), false);
  await page.click('#btn-settings');
  assert.match(await page.getAttribute('#link-feedback', 'href'), /github\.com\/Magagna999\/AfterMate\/issues/);
  assert.equal(await page.getAttribute('#link-feedback', 'target'), '_blank');
  assert.match(await page.textContent('#ver'), /AfterMate \d+\.\d+\.\d+/);
  await page.click('#btn-tour'); assert.equal(await page.isVisible('#onboard'), true);
  assert.deepEqual(errors, []);
}, { onboard: true }));

for (const lang of ['it', 'en']) test(`accessibilità (${lang}): ogni controllo ha un nome, ogni immagine un alt, nessun id duplicato`, T, () => withPanel(async ({ page, reload, errors }) => {
  await setStore(page, { lang }); await reload();
  for (const tab of ['game', 'scout', 'progress', 'train', 'openings', 'settings']) {
    await page.click(tab === 'settings' ? '#btn-settings' : `[data-tab=${tab}]`);
    if (tab === 'game') await page.click('.srcsw [data-src=lichess]');
    const bad = await page.evaluate(() => {
      const name = (e) => (e.getAttribute('aria-label') || e.getAttribute('title') || e.textContent || '').trim() || (e.labels && [...e.labels].some((l) => l.textContent.trim())) || (e.getAttribute('aria-labelledby') && document.getElementById(e.getAttribute('aria-labelledby'))?.textContent.trim());
      const out = [...document.querySelectorAll('button, a[href], input:not([type=hidden]), select, textarea, [role=button]')].filter((e) => !e.closest('[hidden]') && !name(e)).map((e) => e.outerHTML.slice(0, 90));
      const imgs = [...document.querySelectorAll('img')].filter((i) => !i.hasAttribute('alt')).map((i) => i.src.slice(-30));
      const ids = [...document.querySelectorAll('[id]')].map((e) => e.id), dup = ids.filter((x, i) => ids.indexOf(x) !== i);
      return { out, imgs, dup };
    });
    assert.deepEqual(bad, { out: [], imgs: [], dup: [] }, `${lang}/${tab}`);
  }
  assert.deepEqual(errors, []);
}, { lang }));

test('repertorio: salva una linea per colore, resta dopo il riavvio, si allena e si rimuove', T, () => withPanel(async ({ page, reload, errors }) => {
  await page.fill('#me', 'Giulia'); await page.dispatchEvent('#me', 'change');
  await page.click('[data-tab=openings]'); await page.waitForSelector('.opfam');
  assert.match(await page.textContent('#op-out'), /Salva nel repertorio|repertorio/);        // suggerimento a elenco vuoto
  await page.click('.opfam[data-fam="Italian Game"]');
  await page.locator('details.lineprev:not(.lesson)').nth(1).locator('summary').click();
  const w = page.locator('details.lineprev[open] [data-rep-save][data-white="1"]').first();
  await w.click(); assert.equal(await w.getAttribute('aria-pressed'), 'true');
  const stored = (await getStore(page, 'rep:lines'));
  assert.equal(stored.length, 1); assert.equal(stored[0].white, true);
  await reload(); await page.click('[data-tab=openings]'); await page.waitForSelector('.opfam');
  assert.match(await page.textContent('#op-out'), /Il mio repertorio/);
  await page.click('#rep-train'); await until(page, '#rep-msg', /esercizi aggiunti/);
  assert.ok(((await getStore(page, 'tr:items')) || []).some((x) => x.book));
  await page.click('.card details.lineprev summary'); await page.click('[data-rep-del]');
  assert.doesNotMatch(await page.textContent('#op-out'), /Allena tutto il repertorio/);
  assert.equal(((await getStore(page, 'rep:lines')) || []).length, 0);
  assert.deepEqual(errors, []);
}));

test('Anki: esporta gli esercizi in un file importabile', T, () => withPanel(async ({ page, reload, errors }) => {
  const base = { me: 'giulia', ev: '+0.30', loss: 14, ply: 10, opp: 'marco', t: 1, box: 0, due: 0, tactic: null, missedMate: false };
  await setStore(page, { me: 'Giulia', 'tr:items': [{ ...base, id: 'a:0', fen: START, white: true, good: ['e2e4', 'd2d4'], bestSan: 'e4', played: 'a2a3', playedSan: 'a3' }] });
  await reload(); await page.click('[data-tab=train]');
  const [dl] = await Promise.all([page.waitForEvent('download'), page.click('#t-anki')]);
  const txt = readFileSync(await dl.path(), 'utf8');
  assert.match(txt, /^#separator:tab\n#html:true/); assert.match(txt, /<b>e4<\/b>/); assert.match(txt, /lichess\.org\/analysis\/standard\//);
  assert.match(dl.suggestedFilename(), /^aftermate-anki-\d{4}-\d{2}-\d{2}\.txt$/);
  assert.deepEqual(errors, []);
}));

for (const lang of ['it', 'en', 'es', 'de', 'fr', 'pt']) test(`nessuno scorrimento orizzontale a pannello stretto (${lang})`, T, () => withPanel(async ({ page, reload, errors }) => {
  await page.setViewportSize({ width: 340, height: 800 });
  const base = { me: 'giulia', ev: '+0.30', loss: 14, ply: 10, opp: 'marco', t: 1, box: 0, due: 0, tactic: null, missedMate: false };
  await setStore(page, { lang, me: 'Giulia', 'rep:lines': [{ id: 'w:e4 e5 Nf3 Nc6 Bc4', line: 'e4 e5 Nf3 Nc6 Bc4', name: 'Italian Game', eco: 'C50', white: true }],
    'tr:items': [{ ...base, id: 'a:0', fen: START, white: true, good: ['e2e4'], bestSan: 'e4', played: 'a2a3', playedSan: 'a3' }] });
  await reload();
  const wide = async (where) => assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), true, `${lang}: scorrimento orizzontale in ${where}`);
  await wide('partita'); await page.click('.srcsw [data-src=lichess]'); await wide('lichess');
  for (const tab of ['scout', 'progress', 'train', 'openings']) { await page.click(`[data-tab=${tab}]`); await page.waitForTimeout(300); await wide(tab); }
  await page.click('.opfam[data-fam="Italian Game"]'); await wide('guida apertura');
  await page.click('#op-back');
  const raw = async (where) => assert.deepEqual(await page.evaluate(() => (document.body.innerText.match(/\b(?:op|gm|mt|eg|tc|st|tr|rv|pt|pp|pc|pr|rep|wn|ob|src|bd)\.[A-Za-z][A-Za-z0-9]*\b/g) || [])), [], `${lang}: chiave non tradotta in ${where}`);
  await page.click('[data-fam="Sicilian Defense"]'); await page.waitForSelector('details.opgrp'); await wide('famiglia raggruppata'); await raw('famiglia');
  await page.click('#op-back');
  for (const [sw, card, name] of [['games', '.gcard', 'partite'], ['mates', '[data-mate="backrank"]', 'matti'], ['endings', '[data-end="philidor-w"]', 'finali'], ['tactics', '[data-tac]', 'tattica']]) {
    await page.click(`[data-study=${sw}]`);
    if (sw === 'games') { await page.waitForSelector('[data-player]'); await wide('giocatori'); await raw('giocatori'); await page.click('[data-gmode=all]'); }
    await page.waitForSelector(card); await wide(name + ' (elenco)'); await raw(name + ' (elenco)');
    await page.locator(card).first().click(); await page.waitForTimeout(250); await wide(name + ' (dettaglio)'); await raw(name + ' (dettaglio)');
    await page.click(`#${{ games: 'gm', mates: 'mt', endings: 'eg', tactics: 'tc' }[sw]}-back`);
  }
  await page.click('#btn-settings'); await page.click('#tab-settings details.diag >> nth=0'); await wide('impostazioni');
  assert.deepEqual(errors, []);
}, { lang }));

test('script di contenuto: segnala «partita finita» una volta sola per partita e ignora le altre pagine', T, () => withPanel(async ({ ctx, page, errors }) => {
  await page.evaluate(() => { window.__hints = []; chrome.runtime.onMessage.addListener((m) => { if (m && m.type === 'gameOverHint') window.__hints.push(m.gameId); }); });
  await ctx.route('https://www.chess.com/**', (r) => r.fulfill({ status: 200, contentType: 'text/html', body: '<!doctype html><title>x</title><body><div id="app"></div></body>' }));
  const gp = await ctx.newPage();
  await gp.goto('https://www.chess.com/home');                                           // pagina qualsiasi: nessun suggerimento
  await gp.evaluate(() => document.body.insertAdjacentHTML('beforeend', '<div class="game-over-modal"></div>')); await gp.waitForTimeout(1300);
  assert.deepEqual(await page.evaluate(() => window.__hints), []);
  await gp.goto('https://www.chess.com/game/live/4242');                                 // partita in corso: ancora niente
  await gp.evaluate(() => document.body.insertAdjacentHTML('beforeend', '<div class="board"></div>')); await gp.waitForTimeout(1300);
  assert.deepEqual(await page.evaluate(() => window.__hints), []);
  await gp.evaluate(() => document.body.insertAdjacentHTML('beforeend', '<div class="game-over-modal"></div>'));   // compare «game over»
  await page.waitForFunction(() => window.__hints.length === 1, null, { timeout: 5000 });
  await gp.evaluate(() => document.body.insertAdjacentHTML('beforeend', '<div class="more"></div>')); await gp.waitForTimeout(1300);
  assert.deepEqual(await page.evaluate(() => window.__hints), ['4242']);                 // una sola volta
  assert.deepEqual(errors, []);
}));

test('cache a rotazione sul vero chrome.storage: tiene solo gli elementi più recenti e rispetta i byte', T, () => withPanel(async ({ page, errors }) => {
  const r = await page.evaluate(async () => {
    const { lruPut } = await import(chrome.runtime.getURL('lru.js'));
    for (let i = 0; i < 8; i++) await lruPut(chrome.storage.local, 'zz:index', 'zz:' + i, { pad: 'x'.repeat(300) }, { maxItems: 3, maxBytes: 1e6 });
    const all = await chrome.storage.local.get(null);
    const keys = Object.keys(all).filter((k) => k.startsWith('zz:') && k !== 'zz:index').sort();
    await lruPut(chrome.storage.local, 'zz:index', 'zz:big', { pad: 'y'.repeat(2000) }, { maxItems: 9, maxBytes: 1000 });   // da solo supera il limite: resta solo lui
    const after = Object.keys(await chrome.storage.local.get(null)).filter((k) => k.startsWith('zz:') && k !== 'zz:index');
    return { keys, after };
  });
  assert.deepEqual(r.keys, ['zz:5', 'zz:6', 'zz:7']); assert.deepEqual(r.after, ['zz:big']);
  assert.deepEqual(errors, []);
}));

test('dati salvati rovinati: nessun errore e le schede si aprono comunque', T, () => withPanel(async ({ page, reload, errors }) => {
  await setStore(page, { me: 42, lang: 'xx', board: 'rosa', speed: 'veloce', 'tr:items': 'x', 'tr:days': [1, 2], 'st:records': { a: 1 }, 'rep:lines': { a: 1 }, 'cc:index': 'rotto', 'an:index': 7, src: 5, onboarded: 'forse', seenVersion: null });
  await reload();
  for (const tab of ['game', 'scout', 'progress', 'train', 'openings']) { await page.click(`[data-tab=${tab}]`); await page.waitForTimeout(400); assert.equal(await page.isVisible(`#tab-${tab}`), true, tab); }
  await setStore(page, { 'tr:items': [null, 5, { id: 1 }, { id: 'a', me: 'x' }], 'st:records': [null, { id: 'x' }, { acc: 'no' }], 'rep:lines': [null, { id: 1 }, { id: 'w:x', line: 'zzz qqq', name: 'N', eco: 'E', white: true }] });
  await reload();
  for (const tab of ['progress', 'train', 'openings']) { await page.click(`[data-tab=${tab}]`); await page.waitForTimeout(400); assert.equal(await page.isVisible(`#tab-${tab}`), true, tab); }
  assert.deepEqual(errors, []);
}));

test('privacy: informativa collegata nella lingua giusta, «Elimina tutti i dati» cancella tutto', T, () => withPanel(async ({ page, reload, errors }) => {
  await page.click('#btn-settings');
  assert.match(await page.getAttribute('#link-privacy', 'href'), /magagna999\.github\.io\/AfterMate\/privacy\.html$/);
  await setStore(page, { lang: 'en' }); await reload(); await page.click('#btn-settings');
  assert.match(await page.getAttribute('#link-privacy', 'href'), /AfterMate\/privacy-en\.html$/);
  await setStore(page, { me: 'Giulia', 'rep:lines': [{ id: 'w:e4', line: 'e4', name: 'x', eco: 'B00', white: true }], 'st:records': [], 'tr:items': [], 'cc:x': { a: 1 }, 'an:y': [1] });
  page.once('dialog', (d) => d.dismiss());                                           // annulla: non cancella
  await page.click('#btn-wipe'); assert.equal(await getStore(page, 'me'), 'Giulia');
  page.once('dialog', (d) => d.accept());
  await Promise.all([page.waitForEvent('load'), page.click('#btn-wipe')]);
  await page.waitForSelector('body[data-ready]', { state: 'attached' });
  const left = await page.evaluate(() => chrome.storage.local.get(null).then((o) => Object.keys(o)));
  for (const k of ['me', 'rep:lines', 'st:records', 'tr:items', 'cc:x', 'an:y']) assert.ok(!left.includes(k), `rimasto: ${k}`);
  assert.equal(await page.isVisible('#onboard'), true);                              // ricomincia da capo
  assert.deepEqual(errors, []);
}));

test('lezione di un’apertura: mosse chiave con scacchiera, trappole e deviazioni, in italiano e inglese', T, () => withPanel(async ({ page, reload, errors }) => {
  await page.click('[data-tab=openings]'); await page.waitForSelector('.opfam'); await page.click('.opfam[data-fam="Italian Game"]');
  assert.match(await page.textContent('.lessons, #op-out'), /Mosse chiave/);
  const steps = page.locator('details.lesson');
  assert.ok(await steps.count() >= 8);                                                       // 5 mosse + 2 trappole + 1 deviazione
  await steps.first().locator('summary').click(); await steps.first().locator('.mini > div').first().waitFor();
  assert.equal(await steps.first().locator('.mini > div').count(), 64);                      // scacchiera di 64 case
  assert.match(await steps.first().locator('.lsnote').textContent(), /f7/);
  assert.match(await page.textContent('#op-out'), /Matto di Légal/);
  assert.match(await page.textContent('#op-out'), /Vince il Bianco/);
  await setStore(page, { lang: 'en' }); await reload(); await page.click('[data-tab=openings]'); await page.click('.opfam[data-fam="Ruy Lopez"]');
  assert.match(await page.textContent('#op-out'), /Key moves/); assert.match(await page.textContent('#op-out'), /Noah's Ark Trap/); assert.match(await page.textContent('#op-out'), /If your opponent deviates/);
  await page.click('#op-back'); await page.click('.opfam[data-fam="Slav Defense"]');
  assert.ok(await page.locator('details.lesson').count() >= 4);
  await page.click('#op-back'); await page.click('.opfam[data-fam="Zukertort Opening"]');              // apertura senza guida né lezione: nessuna sezione lezione
  assert.equal(await page.locator('details.lesson').count(), 0);
  assert.deepEqual(errors, []);
}));

test('puzzle di un’apertura: diventano esercizi di Allenati con la spiegazione della lezione', T, () => withPanel(async ({ page, reload, errors }) => {
  await page.fill('#me', 'Giulia'); await page.dispatchEvent('#me', 'change');
  await page.click('[data-tab=openings]'); await page.waitForSelector('.opfam'); await page.click('.opfam[data-fam="Caro-Kann Defense"]');
  assert.match(await page.textContent('[data-puz]'), /Allena i puzzle di questa apertura \(\d+\)/);
  await page.click('[data-puz]'); await page.waitForFunction(() => /puzzle aggiunti/.test(document.querySelector('[data-puz]').textContent));
  const items = (await getStore(page, 'tr:items')).filter((x) => x.puzzle);
  assert.ok(items.length >= 5 && items.some((x) => x.puzzle === 'tactic'));
  await page.click('#op-back'); await page.click('[data-tab=train]'); await page.click('#t-start');
  await page.waitForSelector('#tboard [data-sq]'); await page.click('#t-show');
  assert.ok((await page.textContent('#tfeed')).length > 60);                                  // soluzione + spiegazione della lezione
  assert.equal(await page.locator('#tfeed .tnote').count(), 1);
  await page.click('#t-quit'); await page.click('[data-tab=openings]');                        // senza username: avviso, nessun errore
  assert.deepEqual(errors, []);
}));

test('selettore fonte: chess.com/Lichess visibile, cambia i campi e si ricorda', T, () => withPanel(async ({ page, reload, errors }) => {
  assert.equal(await page.isVisible('#li-box'), false); assert.equal(await page.isVisible('#btn-refresh'), true);
  await page.click('.srcsw [data-src=lichess]');
  assert.equal(await page.isVisible('#li-box'), true); assert.equal(await page.isVisible('#btn-refresh'), false);
  assert.match(await page.textContent('#game-empty p'), /Lichess/);
  assert.equal(await page.getAttribute('.srcsw [data-src=lichess]', 'aria-pressed'), 'true');
  await reload(); await page.waitForSelector('.srcsw [data-src=lichess].on');      // scelta ricordata
  assert.equal(await page.isVisible('#li-box'), true);
  await page.click('.srcsw [data-src=chess]');
  assert.equal(await page.isVisible('#li-box'), false); assert.equal(await page.isVisible('#btn-refresh'), true);
  assert.deepEqual(errors, []);
}));

test('Lichess: analisi da link — permesso solo al clic, partita in corso rifiutata, terminata analizzata', T, () => withPanel(async ({ ctx, page, errors }) => {
  const asked = []; let status = 'started';
  await ctx.route('https://lichess.org/**', (r) => {
    asked.push(r.request().url());
    const j = { id: 'AbCd1234', variant: 'standard', speed: 'blitz', status, winner: 'white', lastMoveAt: 1.76e12, pgn: '[White "Ann"]\n[Black "Bob"]\n[Result "1-0"]\n\n1. e4 e5 2. Qh5 Nc6 3. Bc4 Nf6 4. Qxf7# 1-0', players: { white: { user: { name: 'Ann' }, rating: 1500 }, black: { user: { name: 'Bob' }, rating: 1480 } } };
    r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(j) });
  });
  await page.click('.srcsw [data-src=lichess]');
  await page.fill('#lichess-link', 'non un link'); await page.click('#btn-lichess-link');
  assert.match(await page.textContent('#game-status'), /Link non valido/); assert.equal(asked.length, 0);
  await page.fill('#lichess-link', 'https://lichess.org/AbCd1234/black');
  await page.evaluate(() => { chrome.permissions.request = async () => false; });
  await page.click('#btn-lichess-link');
  assert.match(await page.textContent('#game-status'), /Permesso non concesso/); assert.equal(asked.length, 0);
  await page.evaluate(() => { chrome.permissions.request = async () => true; chrome.permissions.contains = async () => true; });
  await page.click('#btn-lichess-link');
  await page.waitForFunction(() => /non è terminata/.test(document.getElementById('game-status').textContent));
  assert.equal(await page.locator('#acc .accbox').count(), 0);                 // il motore non parte
  status = 'mate'; await page.click('#btn-lichess-link');
  await page.waitForFunction(() => document.getElementById('progress').classList.contains('done'), null, { timeout: 120000 });
  assert.equal(await page.locator('#acc .accbox').count(), 2);
  assert.ok(asked.every((u) => /\/game\/export\/AbCd1234\?/.test(u)));
  assert.deepEqual(errors, []);
}));

});

test('partite celebri: filtro per livello, viewer, esercizi in Allenati', T, () => withPanel(async ({ page, errors }) => {
  await page.click('[data-tab=openings]');
  await page.click('[data-study=games]');
  await page.click('[data-gmode=all]');
  await page.waitForSelector('[data-game]');
  const all = await page.locator('.gcard').count();
  assert.ok(all >= 10);
  await page.click('[data-gl="1"]');
  const l1 = await page.locator('.gcard').count();
  assert.ok(l1 > 0 && l1 < all);
  await page.click('[data-gl="0"]');
  await page.click('.gcard');
  await page.waitForSelector('#gm-board img', { state: 'attached' });
  assert.equal(await page.locator('#gm-board img').count(), 32);
  await page.click('[data-go=last]');
  assert.ok((await page.locator('#gm-board img').count()) < 32);
  await page.keyboard.press('ArrowLeft');
  await page.click('#gm-train');
  await page.waitForFunction(() => /aggiunti/.test(document.querySelector('#gm-msg').textContent));
  const items = await getStore(page, 'tr:items');
  assert.ok(items.length >= 1 && items.every((x) => x.game && x.kind === 'line'));
  await page.click('#gm-back'); await page.waitForSelector('.gcard');
  await page.click('[data-study=openings]'); await page.waitForSelector('#op-q', { state: 'visible' });
  assert.deepEqual(errors, []);
}));

test('schemi di matto: livelli, posizione, soluzione ed esercizio in Allenati', T, () => withPanel(async ({ page, errors }) => {
  await page.click('[data-tab=openings]'); await page.click('[data-study=mates]');
  await page.waitForSelector('[data-mate]');
  const all = await page.locator('[data-mate]').count();
  await page.click('[data-ml="1"]');
  const l1 = await page.locator('[data-mate]').count();
  assert.ok(l1 > 0 && l1 < all);
  await page.click('[data-mate="backrank"]');
  await page.waitForSelector('.mini.big img', { state: 'attached' });
  await page.click('[data-mode=find]'); await page.click('#mt-show');
  await page.waitForSelector('.mini.big .hl', { state: 'attached' });
  await page.click('#mt-train');
  await page.waitForFunction(() => /Aggiunt/.test(document.querySelector('#mt-msg').textContent));
  const items = await getStore(page, 'tr:items');
  assert.ok(items.length >= 1 && items.every((x) => x.mate && x.good.length === 1));
  assert.deepEqual(errors, []);
}));

test('finali classici: livelli, posizione, soluzione ed esercizio in Allenati', T, () => withPanel(async ({ page, errors }) => {
  await page.click('[data-tab=openings]'); await page.click('[data-study=endings]');
  await page.waitForSelector('[data-end]');
  await page.click('[data-el="3"]');
  assert.ok((await page.locator('[data-end]').count()) >= 1);
  await page.click('[data-el="0"]');
  await page.click('[data-end="philidor-w"]');
  await page.waitForSelector('.mini.big img', { state: 'attached' });
  await page.click('#eg-show'); await page.waitForSelector('.mini.big .hl', { state: 'attached' });
  await page.click('#eg-train');
  await page.waitForFunction(() => /Aggiunt/.test(document.querySelector('#eg-msg').textContent));
  const items = await getStore(page, 'tr:items');
  assert.ok(items.length === 1 && items[0].ending);
  assert.deepEqual(errors, []);
}));

test('aperture: varianti raggruppate per nome, con filtro nella famiglia', T, () => withPanel(async ({ page, errors }) => {
  await page.click('[data-tab=openings]'); await page.waitForSelector('.opfam');
  await page.click('[data-fam="Sicilian Defense"]');
  await page.waitForSelector('details.opgrp');
  assert.ok((await page.locator('details.opgrp').count()) > 20);
  await page.fill('#op-fq', 'najdorf');
  await page.waitForSelector('details.opgrp[open]');
  const titles = await page.locator('details.opgrp > summary b').allTextContents();
  assert.ok(titles.includes('Najdorf Variation') && titles.length < 10);
  await page.click('details.opgrp[open] details.lineprev summary');
  await page.waitForSelector('details.opgrp[open] details.lineprev[open] .mini img');
  assert.deepEqual(errors, []);
}));

test('tattica: livelli, soluzione ed esercizio in Allenati', T, () => withPanel(async ({ page, errors }) => {
  await page.click('[data-tab=openings]'); await page.click('[data-study=tactics]');
  await page.waitForSelector('[data-tac]');
  const all = await page.locator('[data-tac]').count();
  await page.click('[data-tl="1"]');
  const l1 = await page.locator('[data-tac]').count();
  assert.ok(l1 > 0 && l1 < all);
  await page.click('[data-tac]');
  await page.waitForSelector('.mini.big img', { state: 'attached' });
  await page.click('#tc-show'); await page.waitForSelector('.mini.big .hl', { state: 'attached' });
  await page.click('#tc-train');
  await page.waitForFunction(() => /Aggiunt/.test(document.querySelector('#tc-msg').textContent));
  const items = await getStore(page, 'tr:items');
  assert.ok(items.length === 1 && items[0].drill);
  assert.deepEqual(errors, []);
}));

test('studio: ricerca negli elenchi; l’esercizio aggiunto si vede in Allenati anche con lo username; avviso se è pieno', T, () => withPanel(async ({ page, errors }) => {
  await page.fill('#me', 'Giulia'); await page.dispatchEvent('#me', 'change');
  await page.click('[data-tab=openings]'); await page.click('[data-study=games]'); await page.click('[data-gmode=all]'); await page.waitForSelector('[data-game]');
  const q = page.locator('#gm-out .studyq');
  await q.fill('kasparov 1999');   // contro Topalov, Sokolov e «il Mondo»
  assert.equal(await page.locator('#gm-out .gcard:visible').count(), 3);
  await q.fill('zzzz');
  assert.equal(await page.locator('#gm-out .gcard:visible').count(), 0);
  assert.ok(await page.locator('#gm-out .noq').isVisible());
  await q.fill('');
  assert.ok((await page.locator('#gm-out .gcard:visible').count()) >= 10);
  await setStore(page, { 'tr:items': Array.from({ length: 2000 }, (_, i) => ({ id: 'x' + i, me: 'giulia', box: 4, due: 9e12, t: i, fen: START, white: true, good: ['e2e4'], kind: 'line', loss: 0, ply: 0, opp: 'x' })) });
  await page.click('[data-study=tactics]'); await page.click('#tc-out [data-tac]'); await page.click('#tc-train');
  await page.waitForFunction(() => /2000/.test(document.querySelector('#tc-msg').textContent));
  assert.equal((await getStore(page, 'tr:items')).length, 2000);
  await page.click('#tc-back'); await page.click('[data-tab=train]');
  await page.waitForSelector('#t-start');
  assert.deepEqual(errors, []);
}));

test('allenati: filtro per tipo, rimozione con annulla e rimozione di tutti quelli mostrati', T, () => withPanel(async ({ page, errors }) => {
  const item = (id, extra) => ({ id, me: '', box: 0, due: 0, t: 1, fen: START, white: true, good: ['e2e4'], bestSan: 'e4', kind: 'line', loss: 0, ply: 0, opp: id, ...extra });
  await setStore(page, { 'tr:items': [item('a', { mate: true, book: true }), item('b', { mate: true, book: true }), item('c', { drill: true, book: true })] });
  await page.click('[data-tab=train]'); await page.waitForSelector('#t-kinds');
  await page.click('[data-kind=mate]');
  await page.waitForFunction(() => document.querySelector('.tile:nth-child(2) b')?.textContent === '2');
  await page.click('.tmanage summary');
  assert.equal(await page.locator('.tmanage li').count(), 2);
  await page.click('.tmanage [data-del="0"]');
  await page.waitForFunction(() => document.querySelectorAll('.tmanage li').length === 1);
  assert.equal((await getStore(page, 'tr:items')).length, 2);
  assert.equal((await getStore(page, 'tr:removed')).length, 1);
  await page.click('[data-undo]');
  await page.waitForFunction(() => document.querySelectorAll('.tmanage li').length === 2);
  assert.equal((await getStore(page, 'tr:removed')).length, 0);
  await page.click('.tmanage [data-all]');
  assert.equal((await getStore(page, 'tr:items')).length, 3);   // il primo tocco chiede solo conferma
  await page.click('.tmanage [data-all]');
  await page.waitForFunction(() => !document.querySelector('[data-kind=mate]'));
  assert.deepEqual((await getStore(page, 'tr:items')).map((x) => x.id), ['c']);
  await page.click('.tmanage [data-del="0"]');   // svuotato tutto: resta «Annulla»
  await page.waitForSelector('[data-undo]');
  await page.click('[data-undo]');
  await page.waitForSelector('.tmanage li', { state: 'attached' });
  assert.deepEqual(errors, []);
}));

test('puzzle: la spiegazione salvata è nella lingua dell’app', T, () => withPanel(async ({ page, reload, errors }) => {
  await setStore(page, { lang: 'de', me: 'Giulia' }); await reload();
  await page.click('[data-tab=openings]'); await page.waitForSelector('.opfam');
  await page.click('.opfam[data-fam="Italian Game"]'); await page.click('[data-puz]');
  await page.waitForFunction(() => document.querySelector('[data-puz]').disabled);
  const items = await getStore(page, 'tr:items');
  assert.ok(items.some((x) => /Zentrum/.test(x.note)), 'spiegazione in tedesco');
  assert.equal(await page.locator('#op-out').getByText('Italienisch und Englisch').count(), 0);
  assert.deepEqual(errors, []);
}));

test('tattica: forchette dai puzzle Lichess, soluzione nella lingua dell’app e in Allenati', T, () => withPanel(async ({ page, reload, errors }) => {
  await setStore(page, { lang: 'fr' }); await reload();
  await page.click('[data-tab=openings]'); await page.click('[data-study=tactics]'); await page.waitForSelector('.gcard');
  await page.fill('#tc-out .studyq', 'fourchette');
  assert.equal(await page.locator('#tc-out .gcard:visible').count(), 15);
  await page.locator('#tc-out .gcard:visible').first().click();
  await page.click('#tc-show');
  assert.match(await page.textContent('#tc-out'), /Solution complète/);
  assert.match(await page.textContent('#tc-out'), /Lichess.*CC0/s);
  await page.click('#tc-train');
  await page.waitForFunction(() => document.querySelector('#tc-msg').textContent.length > 0);
  const [it] = await getStore(page, 'tr:items');
  assert.ok(it.id.startsWith('tac-li-') && /Fourchette/.test(it.opp) && /Solution complète/.test(it.note));
  assert.deepEqual(errors, []);
}));

test('mediogioco: diagrammi anche senza re, case evidenziate, esercizio in Allenati', T, () => withPanel(async ({ page, errors }) => {
  await page.click('[data-tab=openings]'); await page.click('[data-study=strategy]'); await page.waitForSelector('[data-str]');
  await page.click('[data-str="carlsbad"]');   // struttura senza re: la scacchiera si disegna lo stesso
  await page.waitForSelector('#sg-out .mini img', { state: 'attached' });
  assert.equal(await page.locator('#sg-out .mini img').count(), 14);
  assert.equal(await page.locator('#sg-out .mini .hl').count(), 5);
  await page.click('#sg-back'); await page.fill('#sg-out .studyq', 'breakthrough sfondamento');
  await page.fill('#sg-out .studyq', 'sfondamento'); await page.locator('#sg-out .gcard:visible').first().click();
  await page.click('#sg-show'); await page.click('#sg-train');
  await page.waitForFunction(() => document.querySelector('#sg-msg').textContent.length > 0);
  await page.click('#sg-back'); await page.click('[data-tab=train]'); await page.waitForSelector('#t-start');
  await page.click('#t-start'); assert.match(await page.textContent('#tctx'), /Mediogioco/);
  assert.deepEqual(errors, []);
}));

test('revisione: i contatori usano il singolare per 1 e il plurale per più', T, () => withPanel(async ({ page, errors }) => {
  const chips = await page.evaluate(async () => {
    const { t, setLang } = await import(chrome.runtime.getURL('i18n.js'));
    return ['it', 'en', 'es', 'de', 'fr', 'pt'].map((l) => { setLang(l); return [t('p.blunderOne'), t('p.blunderShort'), t('p.mistakeOne'), t('p.mistakeShort')].join('|'); });
  });
  assert.deepEqual(chips, ['svista|sviste|errore|errori', 'blunder|blunders|mistake|mistakes', 'metedura|meteduras|error|errores', 'Patzer|Patzer|Fehler|Fehler', 'gaffe|gaffes|erreur|erreurs', 'erro grave|erros graves|erro|erros']);
  assert.deepEqual(errors, []);
}));

test('partite celebri: divise per giocatore, commento a ogni mossa e partita guidata', T, () => withPanel(async ({ page, errors }) => {
  await page.click('[data-tab=openings]');
  await page.click('[data-study=games]');
  await page.click('[data-player=fischer]');
  await page.click('[data-game] >> nth=0');
  await page.waitForSelector('#gm-com');
  await page.click('[data-go=next]');
  assert.match(await page.textContent('#gm-com'), /^1\./);
  const moves = await page.locator('#gm-moves .gmv').allTextContents();
  await page.click('#gm-play'); await page.click('[data-side=w]');
  const squares = async () => page.locator('#gm-gboard [data-sq]').evaluateAll((l) => l.map((b) => b.dataset.sq));
  assert.equal((await squares())[0], 'a8');
  await page.click('#gm-hint'); await page.click('#gm-hint');   // prima il pezzo, poi la mossa
  await page.waitForSelector('#gm-next');
  assert.ok((await page.textContent('#tab-openings .gmcom')).includes(moves[0]));
  await page.click('#gm-next');
  await page.waitForSelector('#gm-hint');
  await page.click('#gm-back'); await page.click('#gm-play'); await page.click('[data-side=b]');
  assert.equal((await squares())[0], 'h1', 'col Nero la scacchiera è girata');
  await page.click('#gm-next');
  await page.waitForSelector('#gm-hint');
  await page.click('#gm-back'); await page.click('#gm-back'); await page.waitForSelector('[data-game]');
  await page.click('#gm-up'); await page.waitForSelector('[data-player]');
  assert.deepEqual(errors, []);
}));

test('partita guidata: si riprende dopo aver ricaricato; la ricerca tra i giocatori trova le partite', T, () => withPanel(async ({ page, errors, reload }) => {
  const open = async () => { await page.click('[data-tab=openings]'); await page.click('[data-study=games]'); await page.waitForSelector('[data-player]'); };
  await open();
  assert.equal(await page.locator('[data-resume]').count(), 0);
  await page.fill('#gm-out .studyq', 'kasparov 1999');
  assert.equal(await page.locator('#gm-out .gcard:visible').count(), 3);
  await page.fill('#gm-out .studyq', '');
  await page.click('[data-player=fischer]'); await page.click('[data-game] >> nth=0');
  await page.click('#gm-play'); await page.click('[data-side=w]');
  await page.click('#gm-hint'); await page.click('#gm-hint'); await page.click('#gm-next');
  await page.waitForSelector('#gm-hint');
  await reload(); await open();
  await page.click('[data-resume]');
  await page.waitForSelector('#gm-hint');
  assert.match(await page.textContent('#gm-out .gcount'), /Mossa 2 di/);
  assert.equal(await page.locator('#gm-gboard img').count(), 32);
  assert.deepEqual(errors, []);
}));
