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
// [id, pagina, disposizione, tratto, verdetto (win = vince chi muove, lose = perde chi muove, draw, draw-caption = patta dalla didascalia, il motore non la smentisce (valutazione sotto 3 pedoni: Stockfish non vede le fortezze), engine-win = solo il motore), livello, nome it, nome en, testo it, testo en]
// Posizione, tratto e verdetto sono quelli della didascalia del diagramma, tranne dove indicato «engine».
const E = [
  ['lucena', 'Lucena_position', '1K1k4/1P6/8/8/8/8/r7/2R5', 'w', 'win', 2, 'Posizione di Lucena', 'Lucena position', 'Torre e pedone in settima contro torre, con il re forte davanti al pedone. Il Bianco vince col metodo del «ponte» con la torre.', 'Rook and a pawn on the seventh against a rook, with the strong king in front of the pawn. White wins with the “bridge” method.'],
  ['philidor-w', 'Philidor_position', '4k3/R7/8/3KP3/5r2/8/8/8', 'w', 'win', 2, 'Torre e pedone contro torre: tratto al Bianco', 'Rook and pawn against rook: White to move', 'Posizione di Philidor (1777). Con il tratto al Bianco la posizione è vinta.', 'A Philidor (1777) position. With White to move it is won.'],
  ['philidor-b', 'Philidor_position', '4k3/R7/8/3KP3/5r2/8/8/8', 'b', 'draw', 2, 'Torre e pedone contro torre: tratto al Nero', 'Rook and pawn against rook: Black to move', 'La stessa posizione con il tratto al Nero: patta. Mostra quanto conta chi muove.', 'The same position with Black to move: a draw. It shows how much the move matters.'],
  ['philidor-q', 'Philidor_position', '1k6/1r6/2K5/Q7/8/8/8/8', 'w', 'win', 3, 'Donna contro torre', 'Queen against rook', 'Posizione di Philidor (1777): il Bianco vince, con qualsiasi tratto.', 'A Philidor (1777) position: White wins, whoever is to move.'],
  ['philidor-rb', 'Philidor_position', '3k4/5R2/3K4/3B4/8/8/4r3/8', 'w', 'win', 3, 'Torre e alfiere contro torre', 'Rook and bishop against rook', 'Philidor (1749): con il tratto al Bianco si vince; secondo le tablebase, matto in 19 mosse col gioco migliore.', 'Philidor (1749): White to move wins; the tablebases give mate in 19 moves with best play.'],
  ['opposition', 'Opposition_(chess)', '4k3/8/3K4/3P4/8/8/8/8', 'w', 'engine-win', 1, 'Re e pedone contro re: re davanti al pedone', 'King and pawn against king: king in front of the pawn', 'Con il tratto al Bianco il re davanti al pedone conquista le case chiave. (Verdetto controllato da Stockfish.)', 'With White to move, the king in front of the pawn takes the key squares. (Verdict checked by Stockfish.)'],
  ['kp-ideal', 'King_and_pawn_versus_king_endgame', '2k5/8/2K5/2P5/8/8/8/8', 'w', 'win', 1, 'Re e pedone contro re: la situazione ideale', 'King and pawn against king: the ideal situation', 'Il re bianco è davanti al pedone: il Bianco vince con qualsiasi tratto.', 'The white king is in front of the pawn: White wins whoever is to move.'],
  ['kp-rook-pawn', 'King_and_pawn_versus_king_endgame', '5k2/8/6KP/8/8/8/8/8', 'w', 'win', 2, 'Pedone di torre: un’eccezione', 'Rook pawn: an exception', 'Con il tratto al Bianco il pedone promuove dopo 1.h7 e il Bianco vince.', 'With White to move the pawn promotes after 1.h7 and White wins.'],
  ['kp-mednis-w', 'King_and_pawn_versus_king_endgame', '4k3/8/4KP2/8/8/8/8/8', 'w', 'draw', 2, 'Re e pedone contro re (Mednis): tratto al Bianco', 'King and pawn against king (Mednis): White to move', 'Con il tratto al Bianco la posizione è patta.', 'With White to move the position is a draw.'],
  ['kp-mednis-b', 'King_and_pawn_versus_king_endgame', '4k3/8/4KP2/8/8/8/8/8', 'b', 'lose', 2, 'Re e pedone contro re (Mednis): tratto al Nero', 'King and pawn against king (Mednis): Black to move', 'La stessa posizione con il tratto al Nero: il Nero perde. Mostra quanto conta chi ha il tratto.', 'The same position with Black to move: Black loses. It shows how much having the move matters.'],
  ['kp-ece-draw', 'King_and_pawn_versus_king_endgame', '8/8/8/8/3pk3/8/4K3/8', 'w', 'draw', 2, 'Re e pedone contro re (ECE)', 'King and pawn against king (ECE)', 'Con il tratto al Bianco la posizione è patta.', 'With White to move the position is a draw.'],
  ['kp-reti', 'King_and_pawn_versus_king_endgame', '7K/8/k1P5/7p/8/8/8/8', 'w', 'draw', 3, 'Lo studio di Réti (1921)', 'Réti’s study (1921)', 'Re e pedone contro re e pedone: con il tratto al Bianco la posizione è patta.', 'King and pawn against king and pawn: with White to move the position is a draw.'],
  ['wrong-bishop', 'Wrong_bishop', 'k7/4B3/PK6/8/8/8/8/8', 'w', 'draw-caption', 2, 'Alfiere «sbagliato»', 'The “wrong” bishop', 'Re, alfiere e pedone di torre contro re con l’alfiere che non controlla la casa di promozione: patta con qualsiasi tratto.', 'King, bishop and rook pawn against king with a bishop that does not control the promotion square: a draw whoever is to move.'],
  ['rp-vs-b', 'Wrong_bishop', '5k2/1R6/5P2/4K3/2b5/8/8/8', 'b', 'draw-caption', 3, 'Torre e pedone contro alfiere', 'Rook and pawn against bishop', 'Posizione tratta da de la Villa: con il tratto al Nero la posizione è patta.', 'A position from de la Villa: with Black to move the position is a draw.'],
  ['qp-either', 'Queen_versus_pawn_endgame', 'K1Q5/8/8/8/8/5p2/5k2/8', 'b', 'lose', 2, 'Donna contro pedone', 'Queen against pawn', 'Anche con il tratto al Nero, il Bianco vince.', 'Even with Black to move, White wins.'],
  ['qp-exception', 'Queen_versus_pawn_endgame', '8/1Q4K1/8/8/8/2p5/8/2k5', 'w', 'draw-caption', 3, 'Donna contro pedone: un’eccezione rara', 'Queen against pawn: a rare exception', 'Con il tratto al Bianco è patta, perché il re bianco blocca la donna.', 'With White to move it is a draw, because the white king blocks the queen.'],
  ['qp-horowitz-w', 'Queen_versus_pawn_endgame', '8/6KQ/8/8/8/2p5/8/k7', 'w', 'win', 3, 'Donna contro pedone (Horowitz, 1957): tratto al Bianco', 'Queen against pawn (Horowitz, 1957): White to move', 'Con il tratto al Bianco si vince con 1.Qh6.', 'With White to move, 1.Qh6 wins.'],
  ['qp-horowitz-b', 'Queen_versus_pawn_endgame', '8/6KQ/8/8/8/2p5/8/k7', 'b', 'draw', 3, 'Donna contro pedone (Horowitz, 1957): tratto al Nero', 'Queen against pawn (Horowitz, 1957): Black to move', 'Con il tratto al Nero, 1...Kb2 pattisce.', 'With Black to move, 1...Kb2 draws.'],
  ['qp-black-to-move', 'Queen_versus_pawn_endgame', '3Q4/1K6/8/8/8/8/3kp3/8', 'b', 'lose', 3, 'Donna contro pedone: tratto al Nero', 'Queen against pawn: Black to move', 'Con il tratto al Nero il Bianco vince.', 'With Black to move, White wins.'],
  ['qp-lolli', 'Queen_versus_pawn_endgame', '8/8/8/8/6K1/6Q1/2p5/3k4', 'w', 'win', 3, 'Donna contro pedone (Lolli, 1763)', 'Queen against pawn (Lolli, 1763)', 'Con il tratto al Bianco la posizione è vinta.', 'With White to move the position is won.'],
  ['lucena-bridge5', 'Lucena_position', '3K4/3P2k1/8/8/8/8/2r5/5R2', 'w', 'engine-win', 2, 'Lucena: il ponte alla quinta traversa', 'Lucena: the bridge on the fifth rank', 'Con il tratto al Bianco il «ponte» si può costruire sulla quinta traversa invece che sulla quarta (de la Villa). (Verdetto controllato da Stockfish.)', 'With White to move the “bridge” can be built on the fifth rank instead of the fourth (de la Villa). (Verdict checked by Stockfish.)'],
  ['lucena-draw', 'Lucena_position', '4K3/4P1k1/8/8/8/8/r7/5R2', 'b', 'draw', 3, 'Quasi Lucena: tratto al Nero', 'Almost Lucena: Black to move', 'Posizione di de la Villa (10.4): con il tratto al Nero la partita è patta.', 'A de la Villa position (10.4): with Black to move the game is drawn.'],
  ['philidor-ra5', 'Philidor_position', '8/4k3/1R6/8/4PK2/8/8/r7', 'b', 'draw', 2, 'Philidor: la difesa dalla terza traversa', 'Philidor: the third-rank defence', 'Con il tratto al Nero si pareggia con 1...Ra5 2.e5 Ra1, poi con scacchi da dietro.', 'With Black to move, 1...Ra5 2.e5 Ra1 draws, then Black checks from behind.'],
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
E.forEach(([id, title, board, side, verdict, level, nameIt, nameEn, it, en], i) => {
  const lines = res[i], top = lines[0], fen = fens[i];
  const pov = (l) => (l.mate !== null && l.mate !== undefined ? (l.mate > 0 ? 10000 : -10000) : l.cp);  // dal punto di vista di chi muove
  const v = pov(top), won = v >= 300, drawn = Math.abs(v) <= 60;
  const lost = v <= -300, ok = verdict.endsWith('win') ? won : verdict === 'draw' ? drawn : verdict === 'draw-caption' ? Math.abs(v) < 300 : verdict === 'lose' ? lost : false;
  console.log(id, side, 'eval', v, 'mate', top.mate, 'best', top.uci, 'second', lines[1] ? pov(lines[1]) : '-', ok ? 'OK' : 'MISMATCH');
  if (!ok) throw new Error(`${id}: il motore non conferma «${verdict}»`);
  // esercizio: mossa migliore unica (le alternative perdono almeno 150 cp rispetto alla migliore, o cambiano l'esito)
  const second = lines[1] ? pov(lines[1]) : -100000, unique = verdict !== 'lose' && (lines.length === 1 || v - second >= 150);
  const c = new Chess(fen), mv = c.move({ from: top.uci.slice(0, 2), to: top.uci.slice(2, 4), promotion: top.uci[4] });
  out.push({ id, level, result: won ? (side === 'w' ? 'white' : 'black') : lost ? (side === 'w' ? 'black' : 'white') : 'draw', fen, name: { it: nameIt, en: nameEn }, it, en, source: 'https://en.wikipedia.org/wiki/' + title, puzzle: unique ? { good: [top.uci], san: mv.san } : null });
});
fs.writeFileSync(path.join(root, 'extension/data/endgames.js'), `// Finali classici, GENERATI da scripts/build-endgames.mjs. Posizioni, tratto e verdetto dalle didascalie dei diagrammi di Wikipedia (CC BY-SA 4.0): sono fatti;
// i testi sono nostri. Controllati con Stockfish (vince/patta). level: 1-3, scelto da noi (stima). puzzle: mossa migliore unica (≥ 150 cp sulla seconda).
export const ENDGAMES = ${JSON.stringify(out, null, 1)};
`);
console.log(out.length, 'finali,', out.filter((x) => x.puzzle).length, 'con esercizio');
