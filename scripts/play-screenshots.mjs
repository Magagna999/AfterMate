// Schermate del gioco contro il computer (e delle altre viste che mostrano il suo riquadro) per la guida e per il sito.
//   node scripts/play-screenshots.mjs
import { mkdirSync, copyFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { withPanel, setStore } from '../tests/e2e/helpers.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const GUIDE = path.join(root, 'docs/pdf/img/guida'), SITE = path.join(root, 'docs/img');
mkdirSync(GUIDE, { recursive: true });
const game = (level, sans = 'e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6') => ({ sans: sans.split(' '), color: 'w', level, resigned: null, ranked: true });

for (const lang of ['it', 'en']) {
  await withPanel(async ({ page, errors, reload }) => {
    await page.setViewportSize({ width: 440, height: 800 });
    const settle = async () => {
      await page.waitForFunction(() => [...document.images].every((i) => !i.getClientRects().length || (i.complete && i.naturalWidth)));
      await page.waitForTimeout(1300);   // animazioni di entrata
      await page.mouse.move(0, 0);
    };
    const shot = async (file) => { await settle(); await page.screenshot({ path: file }); };
    const guide = (n) => (lang === 'it' ? shot(path.join(GUIDE, n)) : null);
    const site = (n) => shot(path.join(SITE, `${lang === 'en' ? 'en-' : ''}${n}.png`));
    const train = async () => { await reload(); await page.click('.tab[data-tab=train]'); };
    const play = async () => { await train(); await page.click('#play-open'); };

    await setStore(page, { me: 'Giulia', beaten: 1 }); await reload();
    await guide('02-partita-vuota.png');
    await page.click('#btn-refresh'); await page.waitForSelector('#game-list li');
    await guide('03-elenco.png');
    await reload(); await page.click('.srcsw [data-src=lichess]');
    await site('app-fonti');
    if (lang === 'it') { copyFileSync(path.join(SITE, 'app-fonti.png'), path.join(root, 'docs/pdf/img/fonti.png')); await guide('09-lichess.png'); }
    await page.click('.srcsw [data-src=chess]');
    // gli esercizi di «Allenati» nascono da una partita analizzata
    await page.click('#btn-refresh'); await page.waitForSelector('#game-list li'); await page.click('#game-list li:nth-child(1)');
    await page.waitForFunction(() => document.getElementById('progress').classList.contains('done'), null, { timeout: 150000 });
    await page.waitForFunction(() => chrome.storage.local.get('tr:items').then((r) => (r['tr:items'] || []).length > 0), null, { timeout: 90000 });
    await train(); await guide('13-allenati.png');

    await reload(); await page.click('#btn-settings'); await guide('18-impostazioni.png');

    await play();
    await page.click('#play-foes [data-level="2"]');
    await page.evaluate(() => document.querySelector('#play-setup').scrollIntoView({ block: 'start' }));
    await site('app-avversari'); await guide('25-gioca.png');
    for (const [level, file] of [[1, '26-gioca-partita.png'], [2, '27-sfida-bit.png']]) {
      await setStore(page, { 'play:game': game(level) }); await play();
      await guide(file);
      if (level === 2) await site('app-sfida');
    }
    // una vittoria: matto del barbiere, con il premio appena sbloccato
    await setStore(page, { 'play:game': game(2, 'e4 e5 Bc4 Nc6 Qh5 Nf6'), beaten: 1 }); await play();
    await page.click('#pboard [data-sq=h5]'); await page.click('#pboard [data-sq=f7]');
    await page.waitForSelector('#play-prize:not([hidden])');
    await page.evaluate(() => document.querySelector('#play-status').scrollIntoView({ block: 'start' }));
    await guide('28-premio.png');
    if (errors.length) throw new Error(errors.join('\n'));
  }, { lang });
}
console.log('Schermate rigenerate.');
