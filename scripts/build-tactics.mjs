// Genera extension/data/tactics.js: motivi tattici da Wikipedia (Decoy, Interference, Discovered attack, Windmill). Da Wikipedia si prendono la posizione
// del diagramma e la mossa chiave scritta nel testo (fatti); la spiegazione è nostra. Ogni posizione deve comparire tra i diagrammi della pagina
// e Stockfish deve trovare la STESSA mossa come migliore, con distacco ≥ 150 cp sulla seconda (o matto). Uso: node scripts/build-tactics.mjs <cache>
import { chromium } from 'playwright';
import fs from 'node:fs';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { Chess } from '../extension/lib/chess.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), dir = process.argv[2] || 'wiki';
const page_ = (title) => { const f = path.join(dir, 't-' + title + '.txt'); if (!fs.existsSync(f) || fs.statSync(f).size < 500) { fs.mkdirSync(dir, { recursive: true }); fs.writeFileSync(f, execFileSync('curl', ['-sL', '-A', 'chess-lessons-build/1.0 (open-source project)', `https://en.wikipedia.org/w/index.php?title=${title}&action=raw`], { maxBuffer: 1e8 })); } return fs.readFileSync(f, 'utf8'); };
const rowsToFen = (cells) => { const rows = []; for (let r = 0; r < 8; r++) { let s = '', e = 0; for (let f = 0; f < 8; f++) { const c = (cells[r * 8 + f] || '').trim(); if (!c) { e++; continue; } if (e) { s += e; e = 0; } s += c[1] === 'l' ? c[0].toUpperCase() : c[0]; } rows.push(s + (e || '')); } return rows.join('/'); };
function boards(w) {
  const out = []; let i = 0;
  while ((i = w.indexOf('{{Chess diagram', i)) >= 0) {
    const k = w.indexOf('}}', i);
    if (w.slice(i, i + 40).includes('\n')) {
      const j = w.indexOf('\n}}', i), body = w.slice(i, j < 0 ? k : j).split('\n').slice(1);
      const rows = body.filter((l) => l.split('|').length >= 9 && l.split('|').slice(1, 9).every((c) => /^\s*([pnbrqk][ld])?\s*$/.test(c)));
      if (rows.length >= 8) out.push(rowsToFen(rows.slice(0, 8).flatMap((l) => l.split('|').slice(1, 9))));
    }
    i = k + 2;
  }
  return out;
}
// [id, pagina, disposizione, tratto, mossa dal testo della pagina (SAN), livello, motivo, nome it, nome en, testo it, testo en]
const T = [
  ['disc-bf3', 'Discovered_attack', '4q3/8/8/4k3/4B3/4R1r1/1K4P1/8', 'w', 'Bf3+', 1, 'discovered', 'Scacco di scoperta: Bf3+', 'Discovered check: Bf3+',
    'L’alfiere si sposta in f3 e scopre lo scacco della torre in e3: la torre infila il re e, dietro di lui sulla colonna e, la donna nera. Spostato il re, la donna è perduta.', 'The bishop moves to f3 and uncovers the rook’s check from e3: the rook skewers the king and, behind it on the e-file, the black queen. Once the king moves, the queen is lost.'],
  ['disc-nc7', 'Discovered_attack', 'r1q1r1k1/1b4bp/4N1pn/p1p5/1p2pP2/1Q2P1PB/PP6/1KR5', 'w', 'Nc7+', 1, 'discovered', 'Scacco di scoperta: Nc7+', 'Discovered check: Nc7+',
    'Il cavallo dà scacco e attacca entrambe le torri; muovendosi scopre anche l’attacco dell’alfiere in h3 sulla donna nera in c8.', 'The knight checks and forks both rooks; by moving it also uncovers the bishop on h3 attacking the black queen on c8.'],
  ['decoy-rf8', 'Decoy_(chess)', '6k1/6pp/1q6/p1N5/3P4/8/6PP/5RK1', 'w', 'Rf8+', 2, 'decoy', 'Attrazione: Rf8+', 'Attraction: Rf8+',
    'La torre si sacrifica con scacco: dopo 1.Rf8+ Kxf8 (forzata) 2.Nd7+ il cavallo forca re e donna e dopo 2...Ke7 3.Nxb6 il Bianco vince la donna.', 'The rook sacrifices itself with check: after 1.Rf8+ Kxf8 (forced) 2.Nd7+ the knight forks king and queen, and after 2...Ke7 3.Nxb6 White wins the queen.'],
  ['decoy-rh1', 'Decoy_(chess)', '6k1/6p1/2q1p1P1/4Pn1Q/8/5RB1/7K/2r5', 'b', 'Rh1+', 2, 'decoy', 'Attrazione: Rh1+ (Dementiev–Dzindzichashvili, 1972)', 'Attraction: Rh1+ (Dementiev–Dzindzichashvili, 1972)',
    'Il Nero attira il re bianco con 1...Rh1+ 2.Kxh1 e poi 2...Nxg3+ (la torre bianca è inchiodata) 3.Kh2 Nxh5: la donna cade per una forchetta di cavallo.', 'Black lures the white king with 1...Rh1+ 2.Kxh1 and then 2...Nxg3+ (the white rook is pinned) 3.Kh2 Nxh5: the queen falls to a knight fork.'],
  ['decoy-qxf6', 'Decoy_(chess)', 'r1br4/1p2npkp/3Bpbp1/pqp5/2N1R3/1P1P1QP1/1PP2PBP/R5K1', 'w', 'Qxf6+', 3, 'decoy', 'Attrazione: Qxf6+ (Petrosian–Pachman, 1961)', 'Attraction: Qxf6+ (Petrosian–Pachman, 1961)',
    'Sacrificio di donna per attirare il re: 1.Qxf6+ Kxf6 2.Be5+ Kg5 3.Bg7! prepara una rete di matto.', 'A queen sacrifice to draw the king out: 1.Qxf6+ Kxf6 2.Be5+ Kg5 3.Bg7! sets up a mating net.'],
  ['decoy-rd7', 'Decoy_(chess)', 'r4rk1/pbq1bp2/1p2p1p1/6Np/2P3n1/2B4Q/PPB2PPP/3R1RK1', 'w', 'Rd7', 3, 'decoy', 'Deviazione della donna: Rd7 (Menchik–Graf, 1937)', 'Deflecting the queen: Rd7 (Menchik–Graf, 1937)',
    'La torre va in d7 per allontanare la donna nera: se 1...Qxd7 allora 2.Qxh5 con matto a seguire; 1.Qxh5 subito vincerebbe solo un pedone dopo 1...Qxh2+.', 'The rook goes to d7 to drag the black queen away: if 1...Qxd7 then 2.Qxh5 with mate to follow; the immediate 1.Qxh5 would win only a pawn after 1...Qxh2+.'],
  ['decoy-rxc4', 'Decoy_(chess)', '2r1r1k1/1p4bp/p2p1qp1/1n1P4/2P1B2P/1N1Q4/PP2R3/1K5R', 'b', 'Rxc4', 3, 'decoy', 'Due esche di seguito: 1...Rxc4! (Honfi–Barczay, 1977)', 'Two decoys in a row: 1...Rxc4! (Honfi–Barczay, 1977)',
    '1...Rxc4! 2.Qxc4 mette la donna in c4 per una forchetta di cavallo; poi 2...Qxb2+! 3.Rxb2 Na3+ 4.Kc1 Bxb2+ attira il re in b2. Il Nero resta con due pedoni in più.', '1...Rxc4! 2.Qxc4 puts the queen on c4 for a knight fork; then 2...Qxb2+! 3.Rxb2 Na3+ 4.Kc1 Bxb2+ lures the king to b2. Black ends up two pawns ahead.'],
  ['interf-nd6', 'Interference_(chess)', '2kr1b2/ppp4p/6p1/4PN2/8/7P/P2qQPP1/4R1K1', 'w', 'Nd6+', 3, 'interference', 'Interferenza: Nd6+', 'Interference: Nd6+',
    'Il cavallo si inserisce in d6 con scacco e interrompe la difesa della torre nera sulla donna: dopo 1...Rxd6 2.exd6 Qxe2 3.Rxe2 Bxd6 il Bianco guadagna la qualità per un pedone.', 'The knight interposes on d6 with check, cutting the black rook’s defence of the queen: after 1...Rxd6 2.exd6 Qxe2 3.Rxe2 Bxd6 White wins the exchange for a pawn.'],
  ['interf-nd5', 'Interference_(chess)', '1R1r4/P4p1k/6pp/5n2/1N2b3/KP6/1BPr3P/8', 'w', 'Nd5', 3, 'interference', 'Interferenza doppia: Nd5!', 'Double interference: Nd5!',
    'Il cavallo in d5 interferisce con l’alfiere che guarda la casa di promozione e con la difesa reciproca delle torri. Se 1...Bxd5 2.Rxd8 è decisiva; se 1...R8xd5 2.Rh8 è matto; il meglio è 1...R2xd5 2.a8=Q.', 'The knight on d5 interferes with the bishop guarding the promotion square and with the rooks’ mutual defence. If 1...Bxd5 2.Rxd8 is decisive; if 1...R8xd5 2.Rh8 is mate; best is 1...R2xd5 2.a8=Q.'],
  ['windmill-torre', 'Windmill_(chess)', 'r3rnk1/pb3pp1/3pp2p/1q4BQ/1P1P4/4N1R1/P4PPP/4R1K1', 'w', 'Bf6', 3, 'windmill', 'Il mulino: Bf6!! (Torre–Lasker, 1925)', 'The windmill: Bf6!! (Torre–Lasker, 1925)',
    'Sacrificio di donna per preparare il «mulino»: dopo 1...Qxh5 2.Rxg7+ Kh8 la torre alterna scacchi e scacchi di scoperta e cattura i pezzi neri uno dopo l’altro.', 'A queen sacrifice that sets up the “windmill”: after 1...Qxh5 2.Rxg7+ Kh8 the rook alternates checks and discovered checks and picks up the black pieces one by one.'],
  ['windmill-fischer', 'Windmill_(chess)', 'r3r1k1/pp3pbp/1qp3p1/2B5/2BP2b1/Q1n2N2/P4PPP/3R1K1R', 'b', 'Be6', 3, 'windmill', 'Il mulino: 17...Be6!! (Byrne–Fischer, 1956)', 'The windmill: 17...Be6!! (Byrne–Fischer, 1956)',
    'Fischer sacrifica la donna: se il Bianco accetta con 18.Bxb6 il Nero imposta il mulino con cavallo e alfiere e recupera materiale in cambio della donna.', 'Fischer sacrifices his queen: if White accepts with 18.Bxb6 Black sets up the windmill with knight and bishop and regains material for the queen.'],
];
for (const [id, title, board] of T) if (!boards(page_(title)).includes(board)) throw new Error(`${id}: disposizione non trovata in ${title}`);

const ext = path.join(root, 'extension');
const ctx = await chromium.launchPersistentContext(mkdtempSync(path.join(tmpdir(), 'bt-')), { headless: false, args: ['--headless=new', '--no-sandbox', `--disable-extensions-except=${ext}`, `--load-extension=${ext}`] });
const sw = ctx.serviceWorkers()[0] || await ctx.waitForEvent('serviceworker'); const eid = sw.url().split('/')[2];
const pg = await ctx.newPage(); await pg.goto(`chrome-extension://${eid}/sidepanel.html`);
const fens = T.map(([, , b, s]) => `${b} ${s} - - 0 1`);
const res = await pg.evaluate(async (list) => {
  const { Engine } = await import(chrome.runtime.getURL('engine.js')); const e = new Engine(); const o = [];
  for (const f of list) o.push((await e.analyze(f, 5000)).map((l) => ({ cp: l.cp, mate: l.mate, uci: l.pv[0] })));
  e.destroy(); return o;
}, fens);
await ctx.close();

const out = []; const bad = [];
T.forEach(([id, title, board, side, san, level, motif, nameIt, nameEn, it, en], i) => {
  const lines = res[i], pov = (l) => (l.mate !== null && l.mate !== undefined ? (l.mate > 0 ? 10000 : -10000) : l.cp);
  const c = new Chess(fens[i]); const mv = lines[0] && c.move({ from: lines[0].uci.slice(0, 2), to: lines[0].uci.slice(2, 4), promotion: lines[0].uci[4] });
  const second = lines[1] ? pov(lines[1]) : -100000, margin = pov(lines[0]) - second;
  const ok = mv && mv.san === san && margin >= 150;
  console.log(id.padEnd(18), side, 'page:', san.padEnd(6), 'engine:', mv ? mv.san.padEnd(6) : '?', 'eval', pov(lines[0]), 'margin', margin, ok ? 'OK' : 'MISMATCH');
  if (!ok) { bad.push(id); return; }
  out.push({ id, level, motif, fen: fens[i], name: { it: nameIt, en: nameEn }, it, en, good: [lines[0].uci], san, source: 'https://en.wikipedia.org/wiki/' + title });
});
fs.writeFileSync(path.join(root, 'extension/data/tactics.js'), `// Motivi tattici, GENERATI da scripts/build-tactics.mjs. Posizione e mossa chiave dalle pagine di Wikipedia (CC BY-SA 4.0): sono fatti; le spiegazioni sono nostre.
// Ogni posizione è controllata con Stockfish: la mossa della pagina è la migliore, con distacco ≥ 150 cp sulla seconda. level: 1-3, scelto da noi (stima).
export const TACTICS = ${JSON.stringify(out, null, 1)};
`);
console.log(out.length, 'posizioni;', bad.length ? 'scartate: ' + bad.join(', ') : 'nessuna scartata');
