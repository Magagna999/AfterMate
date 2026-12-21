// Controlla con Stockfish (in Chromium, come l'estensione) le linee scritte nelle lezioni delle aperture.
//   node scripts/verify-lines.cjs           → valutazione della linea principale di ogni guida
//   node scripts/verify-lines.cjs traps     → valutazione dell'ultima posizione di ogni trappola
//   node scripts/verify-lines.cjs lessons   → valutazione della fine di ogni linea e di ogni deviazione delle lezioni
// Valutazioni in pedoni dal punto di vista del Bianco (movetime 1500 ms, motore lite). Serve a trovare errori, non è una prova.
const { chromium } = require('playwright');
const fs = require('fs'), os = require('os'), path = require('path');
const ext = path.resolve(__dirname, '../extension');
(async () => {
  const { Chess } = await import(ext + '/lib/chess.js');
  const { GUIDES } = await import(ext + '/data/guides.js');
  let LESSONS = {}; try { LESSONS = (await import(ext + '/data/lessons.js')).LESSONS; } catch { /* non ancora presenti */ }
  const items = [];
  const mode = process.argv[2] || 'main';
  if (mode === 'main') for (const [name, g] of Object.entries(GUIDES)) { const c = new Chess(); g.key.split(' ').forEach((m) => c.move(m)); items.push({ name, line: g.key, fen: c.fen(), turn: c.turn() }); }
  else if (mode === 'lessons') for (const [name, l] of Object.entries(LESSONS)) { for (const d of (l.dev || [])) { const c = new Chess(); d.line.split(' ').forEach((m) => c.move(m)); items.push({ name: name + ' – ' + d.name.it, line: d.line, fen: c.fen(), turn: c.turn(), mated: c.isCheckmate() }); } const c = new Chess(); l.line.split(' ').forEach((m) => c.move(m)); items.push({ name: name + ' (linea)', line: l.line, fen: c.fen(), turn: c.turn(), mated: c.isCheckmate() }); }
  else for (const [name, l] of Object.entries(LESSONS)) for (const tr of (l.traps || [])) { const c = new Chess(); tr.line.split(' ').forEach((m) => c.move(m)); items.push({ name: name + ' – ' + tr.name.it, line: tr.line, fen: c.fen(), turn: c.turn(), want: tr.side, mated: c.isCheckmate() }); }
  const ctx = await chromium.launchPersistentContext(fs.mkdtempSync(os.tmpdir() + '/vl-'), { headless: false, args: ['--headless=new', '--no-sandbox', `--disable-extensions-except=${ext}`, `--load-extension=${ext}`] });
  const sw = ctx.serviceWorkers()[0] || await ctx.waitForEvent('serviceworker'); const id = sw.url().split('/')[2];
  const page = await ctx.newPage(); await page.goto(`chrome-extension://${id}/sidepanel.html`);
  const out = await page.evaluate(async (list) => {
    const { Engine } = await import(chrome.runtime.getURL('engine.js'));
    const e = new Engine(); const res = [];
    for (const it of list) { if (it.mated) { res.push({ ...it, ev: it.turn === 'w' ? -99 : 99, depth: 0 }); continue; } const r = await e.analyze(it.fen, 1500); const l = r[0]; const cp = l.mate !== null ? (l.mate > 0 ? 99 : -99) : l.cp / 100; res.push({ ...it, ev: +(it.turn === 'w' ? cp : -cp).toFixed(2), depth: l.depth }); }
    e.destroy(); return res;
  }, items);
  for (const r of out) console.log(String(r.ev).padStart(6), 'd' + r.depth, r.name.padEnd(34), r.line, r.want ? `(attesa: vantaggio ${r.want})` : '');
  await ctx.close();
})();
