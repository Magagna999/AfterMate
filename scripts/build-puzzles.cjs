// Genera extension/data/puzzles.js dai testi delle lezioni (data/lessons.js), controllando ogni posizione con Stockfish.
//   node scripts/build-puzzles.cjs
// - «move»: la posizione prima di ogni mossa chiave della lezione; vale la mossa della lezione e le altre entro 40 centipedoni dalla migliore.
//   Se la mossa della lezione non è tra le prime tre del motore (o è peggiore di 40 cp) il puzzle viene scartato e segnalato.
// - «tactic»: la posizione prima del colpo decisivo di una trappola (traps[].puzzle = semi-mossa); deve essere l'unica mossa buona
//   (almeno 80 cp meglio della seconda).
const { chromium } = require('playwright');
const fs = require('fs'), os = require('os'), path = require('path');
const ext = path.resolve(__dirname, '../extension');
(async () => {
  const { Chess } = await import(ext + '/lib/chess.js');
  const { LESSONS } = await import(ext + '/data/lessons.js');
  const items = [];
  for (const [fam, l] of Object.entries(LESSONS)) {
    const sans = l.line.split(' ');
    const before = (line, ply) => { const c = new Chess(); line.slice(0, ply - 1).forEach((m) => c.move(m)); const f = c.fen(); const mv = c.move(line[ply - 1]); return { fen: f, uci: mv.from + mv.to + (mv.promotion || ''), san: mv.san, white: ply % 2 === 1 }; };
    for (const st of l.steps) items.push({ fam, kind: 'move', ply: st.ply, ...before(sans, st.ply), it: st.it, en: st.en });
    for (const tr of l.traps || []) if (tr.puzzle) items.push({ fam, kind: 'tactic', ply: tr.puzzle, ...before(tr.line.split(' '), tr.puzzle), it: tr.it, en: tr.en });
  }
  const ctx = await chromium.launchPersistentContext(fs.mkdtempSync(os.tmpdir() + '/bp-'), { headless: false, args: ['--headless=new', '--no-sandbox', `--disable-extensions-except=${ext}`, `--load-extension=${ext}`] });
  const sw = ctx.serviceWorkers()[0] || await ctx.waitForEvent('serviceworker'); const id = sw.url().split('/')[2];
  const page = await ctx.newPage(); await page.goto(`chrome-extension://${id}/sidepanel.html`);
  const res = await page.evaluate(async (list) => {
    const { Engine } = await import(chrome.runtime.getURL('engine.js'));
    const e = new Engine(); const out = [];
    for (const it of list) { const r = await e.analyze(it.fen, 1000); out.push(r.map((l) => ({ cp: l.cp, uci: l.pv[0] }))); }
    e.destroy(); return out;
  }, items);
  const PUZ = {}, dropped = [];
  items.forEach((it, i) => {
    const lines = res[i], top = lines[0]; if (!top) { dropped.push(`${it.fam} ${it.ply}: nessuna analisi`); return; }
    const mine = lines.find((l) => l.uci === it.uci);
    let good;
    if (it.kind === 'tactic') {
      if (top.uci !== it.uci || (lines[1] && top.cp - lines[1].cp < 80)) { dropped.push(`${it.fam} ${it.ply} (tattica): non è l'unica mossa buona (${lines.map((l) => l.uci + ':' + l.cp).join(' ')})`); return; }
      good = [it.uci];
    } else {
      if (!mine || top.cp - mine.cp > 40) { dropped.push(`${it.fam} ${it.ply}: ${it.san} non è tra le migliori (${lines.map((l) => l.uci + ':' + l.cp).join(' ')})`); return; }
      good = lines.filter((l) => top.cp - l.cp <= 40).map((l) => l.uci); if (!good.includes(it.uci)) good.unshift(it.uci);
    }
    (PUZ[it.fam] = PUZ[it.fam] || []).push({ kind: it.kind, ply: it.ply, fen: it.fen, white: it.white, good, san: it.san, it: it.it, en: it.en });
  });
  fs.writeFileSync(path.join(ext, 'data/puzzles.js'), `// Puzzle delle aperture, GENERATI da scripts/build-puzzles.cjs dalle lezioni (data/lessons.js) e controllati con Stockfish. Non modificare a mano.
// Chiave = famiglia di data/guides.js. kind: move = mossa chiave della lezione; tactic = colpo decisivo di una trappola.
export const PUZZLES = ${JSON.stringify(PUZ, null, 1)};
`);
  const n = Object.values(PUZ).reduce((s, a) => s + a.length, 0);
  console.log(`Puzzle scritti: ${n} in ${Object.keys(PUZ).length} aperture. Scartati: ${dropped.length}`); dropped.forEach((d) => console.log(' - ' + d));
  await ctx.close();
})();
