// Genera extension/data/endgames.js: finali classici da Wikipedia (Lucena, Philidor…). Da Wikipedia si prendono posizione, tratto e verdetto scritti nella
// didascalia del diagramma (fatti); i testi sono nostri. Ogni posizione è controllata (a) contro il diagramma della pagina e (b) con Stockfish
// (vince / patta). L'esercizio «trova la mossa» c'è solo se la mossa migliore è unica. Uso: node scripts/build-endgames.mjs <cartella-cache>
import { chromium } from 'playwright';
import fs from 'node:fs';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { Chess } from '../extension/lib/chess.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), dir = process.argv[2] || 'wiki';
const page_ = (title) => { const f = path.join(dir, title + '.txt'); if (!fs.existsSync(f)) { fs.mkdirSync(dir, { recursive: true }); fs.writeFileSync(f, execFileSync('curl', ['-sA', 'chess-lessons-build/1.0 (open-source project)', `https://en.wikipedia.org/w/index.php?title=${title}&action=raw`], { maxBuffer: 1e8 })); } return fs.readFileSync(f, 'utf8'); };
const rowsToFen = (cells) => { const rows = []; for (let r = 0; r < 8; r++) { let s = '', e = 0; for (let f = 0; f < 8; f++) { const c = (cells[r * 8 + f] || '').trim(); if (!c) { e++; continue; } if (e) { s += e; e = 0; } s += c[1] === 'l' ? c[0].toUpperCase() : c[0]; } rows.push(s + (e || '')); } return rows.join('/'); };
// tutte le disposizioni dei diagrammi di una pagina (formato a righe e formato compatto)
function boards(w) {
  const out = []; let i = 0;
  while ((i = w.indexOf('{{Chess diagram', i)) >= 0) {
    const k = w.indexOf('}}', i);
    if (w.slice(i, i + 40).includes('\n')) {
      const j = w.indexOf('\n}}', i), body = w.slice(i, j < 0 ? k : j).split('\n').slice(1);
      const rows = body.filter((l) => l.split('|').length >= 9 && l.split('|').slice(1, 9).every((c) => /^\s*([pnbrqk][ld])?\s*$/.test(c)));
      if (rows.length >= 8) out.push(rowsToFen(rows.slice(0, 8).flatMap((l) => l.split('|').slice(1, 9))));
    } else { const cells = w.slice(i + 2, k).split('|').slice(4, 68); if (cells.length >= 64) out.push(rowsToFen(cells)); }
    i = k + 2;
  }
  return out;
}
// [id, pagina, disposizione, tratto, verdetto atteso (didascalia o «motore»), livello, it, en]
const E = [
  ['lucena', 'Lucena_position', '1K1k4/1P6/8/8/8/8/r7/2R5', 'w', 'win', 2, 'Posizione di Lucena: torre e pedone in settima contro torre, con il re forte davanti al pedone. Il Bianco vince col metodo del «ponte» con la torre.', 'The Lucena position: rook and a pawn on the seventh against a rook, with the strong king in front of the pawn. White wins with the “bridge” method.'],
  ['philidor-w', 'Philidor_position', '4k3/R7/8/3KP3/5r2/8/8/8', 'w', 'win', 2, 'Torre e pedone contro torre (Philidor, 1777). Con il tratto al Bianco la posizione è vinta.', 'Rook and pawn against rook (Philidor, 1777). With White to move the position is won.'],
  ['philidor-b', 'Philidor_position', '4k3/R7/8/3KP3/5r2/8/8/8', 'b', 'draw', 2, 'La stessa posizione con il tratto al Nero: patta. Mostra quanto conta chi muove.', 'The same position with Black to move: a draw. It shows how much the move matters.'],
  ['philidor-q', 'Philidor_position', '1k6/1r6/2K5/Q7/8/8/8/8', 'w', 'win', 3, 'Donna contro torre (Philidor, 1777): il Bianco vince, con qualsiasi tratto.', 'Queen against rook (Philidor, 1777): White wins, whoever is to move.'],
  ['philidor-rb', 'Philidor_position', '3k4/5R2/3K4/3B4/8/8/4r3/8', 'w', 'win', 3, 'Torre e alfiere contro torre (Philidor, 1749): con il tratto al Bianco si vince; secondo le tablebase, matto in 19 mosse col gioco migliore.', 'Rook and bishop against rook (Philidor, 1749): White to move wins; the tablebases give mate in 19 moves with best play.'],
  ['opposition', 'Opposition_(chess)', '4k3/8/3K4/3P4/8/8/8/8', 'w', 'engine-win', 1, 'Re e pedone contro re, con il tratto al Bianco: il re bianco davanti al pedone prende le case chiave. (Verdetto controllato da Stockfish.)', 'King and pawn against king, White to move: the white king in front of the pawn takes the key squares. (Verdict checked by Stockfish.)'],
];
// (a) la disposizione deve comparire tra i diagrammi della pagina
for (const [id, title, board] of E) if (!boards(page_(title)).includes(board)) throw new Error(`${id}: disposizione non trovata in ${title}`);

const ext = path.join(root, 'extension');
const ctx = await chromium.launchPersistentContext(mkdtempSync(path.join(tmpdir(), 'be-')), { headless: false, args: ['--headless=new', '--no-sandbox', `--disable-extensions-except=${ext}`, `--load-extension=${ext}`] });
const sw = ctx.serviceWorkers()[0] || await ctx.waitForEvent('serviceworker'); const eid = sw.url().split('/')[2];
const pg = await ctx.newPage(); await pg.goto(`chrome-extension://${eid}/sidepanel.html`);
const fens = E.map(([, , b, s]) => `${b} ${s} - - 0 1`);
const res = await pg.evaluate(async (list) => {
  const { Engine } = await import(chrome.runtime.getURL('engine.js')); const e = new Engine(); const o = [];
  for (const f of list) o.push((await e.analyze(f, 6000)).map((l) => ({ cp: l.cp, mate: l.mate, uci: l.pv[0] })));
  e.destroy(); return o;
}, fens);
await ctx.close();

const out = [];
E.forEach(([id, title, board, side, verdict, level, it, en], i) => {
  const lines = res[i], top = lines[0], fen = fens[i];
  const pov = (l) => (l.mate !== null && l.mate !== undefined ? (l.mate > 0 ? 10000 : -10000) : l.cp);  // dal punto di vista di chi muove
  const v = pov(top), won = v >= 300, drawn = Math.abs(v) <= 60;
  const ok = verdict.endsWith('win') ? won : verdict === 'draw' ? drawn : false;
  console.log(id, side, 'eval', v, 'mate', top.mate, 'best', top.uci, 'second', lines[1] ? pov(lines[1]) : '-', ok ? 'OK' : 'MISMATCH');
  if (!ok) throw new Error(`${id}: il motore non conferma «${verdict}»`);
  // esercizio: mossa migliore unica (le alternative perdono almeno 150 cp rispetto alla migliore, o cambiano l'esito)
  const second = lines[1] ? pov(lines[1]) : -100000, unique = lines.length === 1 || v - second >= 150;
  const c = new Chess(fen), mv = c.move({ from: top.uci.slice(0, 2), to: top.uci.slice(2, 4), promotion: top.uci[4] });
  out.push({ id, level, result: won ? (side === 'w' ? 'white' : 'black') : 'draw', fen, it, en, source: 'https://en.wikipedia.org/wiki/' + title, puzzle: unique ? { good: [top.uci], san: mv.san } : null });
});
fs.writeFileSync(path.join(root, 'extension/data/endgames.js'), `// Finali classici, GENERATI da scripts/build-endgames.mjs. Posizioni, tratto e verdetto dalle didascalie dei diagrammi di Wikipedia (CC BY-SA 4.0): sono fatti;
// i testi sono nostri. Controllati con Stockfish (vince/patta). level: 1-3, scelto da noi (stima). puzzle: mossa migliore unica (≥ 150 cp sulla seconda).
export const ENDGAMES = ${JSON.stringify(out, null, 1)};
`);
console.log(out.length, 'finali,', out.filter((x) => x.puzzle).length, 'con esercizio');
