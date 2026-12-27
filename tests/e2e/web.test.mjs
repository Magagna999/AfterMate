// La web app (docs/app) servita da un server locale, in un Chromium «telefono» senza estensioni.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { mockApi } from './helpers.mjs';

const { chromium, devices } = createRequire(import.meta.url)('playwright');
const APP = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../docs/app');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.wasm': 'application/wasm', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };

test('web app: avvio, analisi di una partita, computer, dati conservati e uso senza rete', { timeout: 240000 }, async () => {
  let release = '';   // cambiandolo si simula la pubblicazione di una versione nuova
  const server = createServer(async (req, res) => {
    let p = new URL(req.url, 'http://x').pathname.replace(/^\/AfterMate\/app\//, '') || 'index.html';
    try { let data = await readFile(path.join(APP, path.normalize(p))); if (p === 'sw.js') data += release; res.writeHead(200, { 'content-type': TYPES[path.extname(p)] || 'text/plain' }); res.end(data); }
    catch { res.writeHead(404); res.end(); }
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const browser = await chromium.launch();
  try {
    const ctx = await browser.newContext({ ...devices['Pixel 7'], locale: 'it-IT' });
    await mockApi(ctx);
    // il menu di condivisione del telefono non esiste nel browser di prova: se ne registra la chiamata
    await ctx.addInitScript(() => { navigator.canShare = () => true; navigator.share = async (d) => { window.shared = d.files.map((f) => `${f.name} ${f.type} ${f.size > 10000}`); }; });
    const page = await ctx.newPage(); const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
    await page.goto(`http://127.0.0.1:${server.address().port}/AfterMate/app/`);
    await page.waitForSelector('body[data-ready]', { state: 'attached' });
    assert.match(await page.textContent('[data-i18n="ob.s3"]'), /PGN/);
    await page.click('#ob-go');
    assert.equal(await page.isVisible('#btn-current'), false);
    await page.fill('#me', 'Marco'); await page.dispatchEvent('#me', 'change');
    await page.click('#btn-refresh'); await page.click('#game-list li:nth-child(1)');
    await page.waitForSelector('#progress.done', { state: 'attached', timeout: 120000 });
    assert.equal(await page.isVisible('#btn-refresh'), false, 'con una partita aperta i comandi della home sono nascosti');
    await page.click('#btn-social');
    await page.waitForFunction(() => window.shared);
    assert.match((await page.evaluate(() => window.shared))[0], /^aftermate_.+\.png image\/png true$/);
    // ricaricando si torna sulla partita, alla stessa mossa
    await page.click('#next'); await page.click('#next'); await page.waitForTimeout(900);
    const move = await page.textContent('#ply-label');
    await page.reload(); await page.waitForSelector('body[data-ready]', { state: 'attached' });
    await page.waitForSelector('#progress.done', { state: 'attached', timeout: 30000 });
    assert.equal(await page.isVisible('#review'), true);
    assert.equal(await page.textContent('#ply-label'), move);
    await page.click('#btn-back');
    assert.ok(await page.locator('#game-list li').count() > 0, 'l’elenco è rimasto');
    await page.click('.tab[data-tab="train"]'); await page.click('#play-open'); await page.click('#play-start');
    await page.click('#pboard [data-sq="e2"]'); await page.click('#pboard [data-sq="e4"]');
    await page.waitForFunction(() => document.querySelector('#play-moves').textContent.split(' ').length >= 3, null, { timeout: 60000 });
    const width = await page.evaluate(() => [document.documentElement.scrollWidth, window.innerWidth]);
    assert.ok(width[0] <= width[1], 'niente scorrimento laterale: ' + width);
    // versione nuova: compare l'avviso con «Ricarica»
    await page.reload(); await page.waitForSelector('body[data-ready]', { state: 'attached' });
    assert.equal(await page.isVisible('#app-alert'), false);
    release = '\n// versione nuova';
    await page.evaluate(() => navigator.serviceWorker.getRegistration().then((r) => r.update()));
    await page.waitForSelector('#app-alert', { state: 'visible', timeout: 60000 });
    await page.click('#app-alert-btn');
    await page.waitForSelector('body[data-ready]', { state: 'attached' });
    assert.equal(await page.isVisible('#app-alert'), false);
    // senza rete: la pagina si apre dalla cache e ha ancora username e partita
    await page.evaluate(() => navigator.serviceWorker.ready);
    await ctx.setOffline(true);
    await page.reload();
    await page.waitForSelector('body[data-ready]', { state: 'attached' });
    assert.equal(await page.inputValue('#me'), 'Marco');
    await page.waitForSelector('#play-game', { state: 'visible' });   // si riapre sulla partita contro il computer
    await page.waitForFunction(() => /e4/.test(document.querySelector('#play-moves').textContent), null, { timeout: 15000 });
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
    server.close();
  }
});
