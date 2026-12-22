// Genera extension/data/motifs.js: forchette, inchiodature e infilate dal database pubblico dei puzzle di Lichess (CC0, database.lichess.org).
// Il tema di ogni puzzle è quello assegnato da Lichess; il livello viene dal punteggio del puzzle. Ogni posizione è ricontrollata con Stockfish:
// la mossa della soluzione è la migliore, con distacco ≥ 150 cp sulla seconda. Si legge solo l'inizio del file (un campione). Uso: node scripts/build-motifs.mjs <cache>
import { chromium } from 'playwright';
import fs from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { Chess } from '../extension/lib/chess.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), dir = process.argv[2] || 'lichess';
const PER_LEVEL = 5, BYTES = 6_000_000;
const MOTIFS = {
  fork: { n: ['Forchetta', 'Fork', 'Horquilla', 'Gabel', 'Fourchette'], x: ['Un solo pezzo attacca due bersagli insieme.', 'A single piece attacks two targets at once.', 'Una sola pieza ataca dos objetivos a la vez.', 'Eine Figur greift zwei Ziele zugleich an.', 'Une seule pièce attaque deux cibles à la fois.'] },
  pin: { n: ['Inchiodatura', 'Pin', 'Clavada', 'Fesselung', 'Clouage'], x: ['Un pezzo non può, o non vuole, muoversi perché scoprirebbe un pezzo più importante.', 'A piece cannot, or should not, move because it would expose a more valuable one.', 'Una pieza no puede, o no conviene que, se mueva porque descubriría otra más valiosa.', 'Eine Figur kann oder sollte nicht ziehen, weil dahinter eine wertvollere stünde.', 'Une pièce ne peut pas, ou ne doit pas, bouger car elle découvrirait une pièce plus importante.'] },
  skewer: { n: ['Infilata', 'Skewer', 'Enfilada', 'Spieß', 'Enfilade'], x: ['Si attacca un pezzo di valore che, spostandosi, lascia prendere quello che sta dietro.', 'A valuable piece is attacked and, when it moves away, the one behind it falls.', 'Se ataca una pieza valiosa que, al apartarse, deja capturar la que está detrás.', 'Eine wertvolle Figur wird angegriffen; weicht sie aus, fällt die dahinter.', 'On attaque une pièce de valeur qui, en s’écartant, laisse prendre celle qui est derrière.'] },
};
const FULL = ['Soluzione completa', 'Full solution', 'Solución completa', 'Vollständige Lösung', 'Solution complète'];

// scarica l'inizio del file compresso e tiene le righe intere
const csv = path.join(dir, 'puzzles-head.csv');
if (!fs.existsSync(csv)) {
  fs.mkdirSync(dir, { recursive: true });
  const bin = execFileSync('curl', ['-sfL', '-r', `0-${BYTES - 1}`, '-A', 'chess-lessons-build/1.0 (open-source project)', 'https://database.lichess.org/lichess_db_puzzle.csv.zst'], { maxBuffer: 1e8 });
  // il file è in più blocchi zstd (Node si ferma al primo): si usa il pacchetto Python «zstandard» (pip install zstandard)
  const py = 'import sys,zstandard as z\nr=z.ZstdDecompressor().stream_reader(sys.stdin.buffer,read_across_frames=True)\ntry:\n  while True:\n    c=r.read(1<<20)\n    if not c: break\n    sys.stdout.buffer.write(c)\nexcept z.ZstdError:\n  pass';   // il file è troncato: l'errore finale è atteso
  const text = execFileSync('python3', ['-I', '-c', py], { input: bin, maxBuffer: 1e9 }).toString('utf8');
  fs.writeFileSync(csv, text.slice(0, text.lastIndexOf('\n') + 1));
}
const uciMove = (c, u) => c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
const levelOf = (r) => (r < 1200 ? 1 : r < 1700 ? 2 : 3);
const cand = {};
for (const row of fs.readFileSync(csv, 'utf8').split('\n').slice(1)) {
  const [id, fen, moves, rating, dev, pop, plays, themes] = row.split(',');
  if (!themes) continue;
  const th = themes.split(' '), hit = Object.keys(MOTIFS).filter((m) => th.includes(m));
  if (hit.length !== 1 || +pop < 90 || +plays < 1000 || +dev > 80) continue;
  const mv = moves.split(' ');
  if (mv.length > 6) continue;
  const key = hit[0] + levelOf(+rating);
  (cand[key] ||= []).push({ id, fen, mv, rating: +rating, motif: hit[0], level: levelOf(+rating) });
}
const list = Object.values(cand).flatMap((a) => a.sort((x, y) => (x.id < y.id ? -1 : 1)).slice(0, PER_LEVEL * 3));
for (const p of list) {
  const c = new Chess(p.fen); uciMove(c, p.mv[0]); p.pos = c.fen();
  const sans = []; const white = c.turn() === 'w';
  p.mv.slice(1).forEach((u, i) => { const n = Math.floor((i + (white ? 0 : 1)) / 2) + 1, m = uciMove(c, u); sans.push((i + (white ? 0 : 1)) % 2 === 0 ? `${n}.${m.san}` : i === 0 ? `${n}...${m.san}` : m.san); if (i === 0) p.san = m.san; });
  p.line = sans.join(' ');
}

const ext = path.join(root, 'extension');
const ctx = await chromium.launchPersistentContext(fs.mkdtempSync(path.join(tmpdir(), 'bm-')), { headless: false, args: ['--headless=new', '--no-sandbox', `--disable-extensions-except=${ext}`, `--load-extension=${ext}`] });
const sw = ctx.serviceWorkers()[0] || await ctx.waitForEvent('serviceworker'); const eid = sw.url().split('/')[2];
const pg = await ctx.newPage(); await pg.goto(`chrome-extension://${eid}/sidepanel.html`);
await pg.evaluate(async () => { const { Engine } = await import(chrome.runtime.getURL('engine.js')); window.__e = new Engine(); });
const out = [], count = {};
for (const p of list) {
  const key = p.motif + p.level;
  if ((count[key] || 0) >= PER_LEVEL) continue;
  const lines = await pg.evaluate(async (f) => (await window.__e.analyze(f, 1500)).map((l) => ({ cp: l.cp, mate: l.mate, uci: l.pv[0] })), p.pos);
  const pov = (l) => (l.mate !== null && l.mate !== undefined ? (l.mate > 0 ? 10000 : -10000) : l.cp);
  if (!lines[0] || lines[0].uci !== p.mv[1] || pov(lines[0]) - (lines[1] ? pov(lines[1]) : -10000) < 150) continue;
  count[key] = (count[key] || 0) + 1;
  const m = MOTIFS[p.motif], n = out.filter((x) => x.motif === p.motif).length + 1, text = (i) => `${m.x[i]} ${FULL[i]}: ${p.line}`;
  out.push({ id: `li-${p.id}`, level: p.level, motif: p.motif, rating: p.rating, fen: p.pos, name: { it: `${m.n[0]} ${n}`, en: `${m.n[1]} ${n}` }, it: text(0), en: text(1), tr: { name: [`${m.n[2]} ${n}`, `${m.n[3]} ${n}`, `${m.n[4]} ${n}`], text: [text(2), text(3), text(4)] }, good: [p.mv[1]], san: p.san, source: `https://lichess.org/training/${p.id}` });
}
await ctx.close();
out.sort((a, b) => a.motif.localeCompare(b.motif) || a.rating - b.rating);
const seen = {};
for (const x of out) {   // numerazione in ordine di difficoltà
  const n = (seen[x.motif] = (seen[x.motif] || 0) + 1), m = MOTIFS[x.motif];
  x.name = { it: `${m.n[0]} ${n}`, en: `${m.n[1]} ${n}` }; x.tr.name = [`${m.n[2]} ${n}`, `${m.n[3]} ${n}`, `${m.n[4]} ${n}`];
}
fs.writeFileSync(path.join(root, 'extension/data/motifs.js'), `// Forchette, inchiodature e infilate, GENERATE da scripts/build-motifs.mjs dal database dei puzzle di Lichess (CC0, database.lichess.org).
// Tema e punteggio sono di Lichess; level: 1 sotto 1200, 2 sotto 1700, 3 oltre. Ogni soluzione è ricontrollata con Stockfish (migliore, ≥ 150 cp sulla seconda).
export const MOTIFS = ${JSON.stringify(out, null, 1)};
`);
console.log(out.length, 'posizioni', JSON.stringify(count));
