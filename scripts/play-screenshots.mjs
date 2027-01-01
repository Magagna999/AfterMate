// Schermate per la guida all'uso (tutte) e per il sito (gioco contro il computer e fonti).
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
    // modalità memoria con una domanda in corso, e pratica delle coordinate
    await setStore(page, { 'play:game': { ...game(3, 'e4 e5 Nf3 Nc6'), mode: 'same', peeks: 1, quiz: { type: 'n', color: 'b' }, nextQuiz: 4 } }); await play();
    await site('app-memoria');
    await train(); await page.click('#co-open'); await page.click('#co-start');
    await page.screenshot({ path: path.join(SITE, `${lang === 'en' ? 'en-' : ''}app-coordinate.png`) });   // subito: il tempo scorre
    // una vittoria: matto del barbiere, con il premio appena sbloccato
    await setStore(page, { 'play:game': game(2, 'e4 e5 Bc4 Nc6 Qh5 Nf6'), beaten: 1 }); await play();
    await page.click('#pboard [data-sq=h5]'); await page.click('#pboard [data-sq=f7]');
    await page.waitForSelector('#play-prize:not([hidden])');
    await page.evaluate(() => document.querySelector('#play-status').scrollIntoView({ block: 'start' }));
    await guide('28-premio.png');
    if (errors.length) throw new Error(errors.join('\n'));
  }, { lang });
}
// Le altre pagine della guida (in italiano): revisione, avversario, progressi, allenamento e lezioni.
// Alcune di queste servono anche al sito (italiano e inglese).
const ALSO = { '06-scacchiera.png': 'app-analisi', '07-mosse-migliori.png': 'app-partita-2', '10-avversario.png': 'app-avversario', '12-progressi.png': 'app-progressi', '16-aperture.png': 'app-aperture',
  '19-varianti-gruppi.png': 'app-gruppi', '20-partite.png': 'app-partite', '21-matti.png': 'app-matti', '22-finali.png': 'app-finali', '23-tattica.png': 'app-studio' };
for (const lang of ['it', 'en']) await withPanel(async ({ page, errors, reload }) => {
  await page.setViewportSize({ width: 440, height: 800 });
  const shot = async (n) => {
    await page.waitForFunction(() => [...document.images].every((i) => !i.getClientRects().length || (i.complete && i.naturalWidth)));
    await page.waitForTimeout(1300); await page.mouse.move(0, 0);
    if (lang === 'it') await page.screenshot({ path: path.join(GUIDE, n) });
    if (ALSO[n]) await page.screenshot({ path: path.join(SITE, `${lang === 'en' ? 'en-' : ''}${ALSO[n]}.png`) });
  };
  const top = (sel, gap = 8) => page.evaluate(([s, g]) => { document.querySelector(s).scrollIntoView({ block: 'start' }); window.scrollBy(0, -g); }, [sel, gap]);
  const up = () => page.evaluate(() => window.scrollTo(0, 0));
  const tab = async (name) => { await reload(); await page.click(`.tab[data-tab=${name}]`); };
  await shot('01-benvenuto.png');
  await page.click('#ob-go');
  await setStore(page, { me: 'Giulia', onboarded: true, seenVersion: await page.evaluate(() => chrome.runtime.getManifest().version) }); await reload();
  await page.click('#btn-refresh'); await page.waitForSelector('#game-list li'); await page.click('#game-list li:nth-child(1)');
  await page.waitForFunction(() => /\b([6-9]|1\d)\/\d+/.test(document.querySelector('#prog-label').textContent)); await up();
  if (lang === 'it') await page.screenshot({ path: path.join(GUIDE, '04-in-corso.png') });
  await page.waitForFunction(() => document.querySelector('#progress').classList.contains('done'), null, { timeout: 150000 });
  await page.waitForFunction(() => chrome.storage.local.get('tr:items').then((r) => (r['tr:items'] || []).length > 0), null, { timeout: 90000 });
  await up(); await shot('05-revisione.png');
  await page.locator('#moves .mv').nth(10).click();
  await top('#acc'); await shot('06-scacchiera.png');
  await top('#best', 60); await shot('07-mosse-migliori.png');
  await page.evaluate(() => window.scrollTo(0, 99999)); await shot('08-errori.png');

  await tab('scout'); await page.fill('#opp', 'Marco'); await page.click('#btn-scout'); await page.waitForSelector('.lineprev'); await up(); await shot('10-avversario.png');
  await page.click('.lineprev summary >> nth=0'); await top('.lineprev', 190); await shot('11-piano.png');

  const accs = [64, 61, 70, 66, 72, 69, 75, 71, 78, 74, 80], ops = ['Italian Game', 'Sicilian Defense', 'French Defense', 'Queens Gambit'];
  const recs = accs.map((a, i) => ({ id: 'demo' + i, me: 'giulia', t: 1760000000 + i * 86400, myRating: 1450, white: i % 2 === 0, tc: 'blitz', opp: 'x', score: a > 68 ? 1 : i % 4 === 0 ? 0.5 : 0, result: 'win', acc: a, moves: 32, opening: ops[i % 2], eg: i % 3 === 2 ? null : { type: i % 2 ? 'rook' : 'pawn', ply: 60, loss: 2.5 + (i % 4), n: 12 },
    ph: { opening: 1.2 + (i % 3) * 0.3, middle: 5.5 - i * 0.2, end: 3 + (i % 2) }, k: { blunder: i % 3 === 0 ? 1 : 0, mistake: 1 + (i % 2), inacc: 2, brill: i % 5 === 0 ? 1 : 0 } }));
  await page.evaluate(async (r) => { const { 'st:records': old = [] } = await chrome.storage.local.get('st:records'); await chrome.storage.local.set({ 'st:records': [...old, ...r] }); }, recs);
  await tab('progress'); await page.waitForSelector('#prog-out .card'); await up(); await shot('12-progressi.png');
  await page.waitForSelector('#cmp-box table'); await top('#cmp-box', 70); await shot('30-fascia.png');
  await tab('train'); await page.waitForSelector('#plan-box .ptasks li'); await top('#plan-box', 70); await shot('29-piano-settimana.png');

  await tab('train'); await page.click('#t-start'); await page.waitForSelector('#tboard img'); await up(); await shot('14-esercizio.png');
  await page.click('#t-show'); await shot('15-soluzione.png');

  const study = async (sw) => { await tab('openings'); await page.click(`[data-study=${sw}]`); };
  await tab('openings'); await page.waitForSelector('.opfam'); await up(); await shot('16-aperture.png');
  await page.click('.opfam[data-fam="Italian Game"]'); await page.waitForSelector('#op-out .tips'); await up(); await shot('17-guida-apertura.png');
  await tab('openings'); await page.click('.opfam[data-fam="Sicilian Defense"]'); await page.waitForSelector('details.opgrp'); await page.fill('#op-fq', 'najdorf'); await page.waitForTimeout(400);
  await page.evaluate(() => { document.querySelector('details.opgrp').open = true; }); await top('#op-fq', 44); await shot('19-varianti-gruppi.png');
  await study('games'); await page.click('[data-gmode=all]'); await page.click('[data-game="evergreen"]'); await page.click('#gm-moves [data-ply="43"]'); await up(); await shot('20-partite.png');
  await study('mates'); await page.click('[data-mate="smothered"]'); await page.click('[data-mode=find]'); await page.click('#mt-show'); await up(); await shot('21-matti.png');
  await study('endings'); await page.click('[data-end="philidor-w"]'); await page.click('#eg-show'); await up(); await shot('22-finali.png');
  await study('tactics'); await page.click('[data-tac="decoy-rf8"]'); await page.click('#tc-show'); await up(); await shot('23-tattica.png');
  await study('strategy'); await page.locator('[data-str]', { hasText: 'Ivanchuk' }).click(); await up(); await shot('24-mediogioco.png');
  if (errors.length) throw new Error(errors.join('\n'));
}, { onboard: true, lang });
console.log('Schermate rigenerate.');
