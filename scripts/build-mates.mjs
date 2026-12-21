// Genera extension/data/mates.js dagli schemi di matto di Wikipedia («Checkmate pattern», CC BY-SA 4.0).
// Da Wikipedia si prende solo la POSIZIONE finale di ogni diagramma (un fatto); i testi sono nostri. Ogni posizione è verificata con chess.js
// (è davvero scacco matto) e l'esercizio «matto in 1» ha una soluzione UNICA. Uso: node scripts/build-mates.mjs <cartella-cache>
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { Chess } from '../extension/lib/chess.js';
import { sections, firstDiagram, matedFen, mateInOne, isMate, withKing } from './mates-lib.mjs';

const dir = process.argv[2] || 'wiki', f = path.join(dir, 'Checkmate_pattern.txt');
if (!fs.existsSync(f)) { fs.mkdirSync(dir, { recursive: true }); fs.writeFileSync(f, execFileSync('curl', ['-sA', 'chess-lessons-build/1.0 (open-source project)', 'https://en.wikipedia.org/w/index.php?title=Checkmate_pattern&action=raw'], { maxBuffer: 1e8 })); }
const wiki = fs.readFileSync(f, 'utf8');

// [nome nella pagina, id, livello (scelto da noi), it, en]
const P = [
  ['Queen mate', 'queen', 1, 'Re e donna contro re: la donna dà scacco accanto al re avversario, protetta dal proprio re, e non lascia caselle libere.', 'King and queen against king: the queen checks next to the enemy king, protected by her own king, leaving no free squares.'],
  ['Rook mate (box mate)', 'rook', 1, 'Re e torre contro re: il re avversario è spinto sul bordo; la torre dà scacco lungo la traversa mentre il re bianco gli chiude la fuga.', 'King and rook against king: the enemy king is driven to the edge; the rook checks along the rank while the white king shuts off its escape.'],
  ['Back-rank mate', 'backrank', 1, 'Una torre (o la donna) dà scacco sull’ultima traversa a un re bloccato dai suoi stessi pedoni.', 'A rook (or queen) checks on the back rank against a king blocked in by its own pawns.'],
  ['Ladder mate', 'ladder', 1, 'Due torri (o torre e donna) su traverse vicine: una toglie la traversa davanti al re, l’altra dà scacco matto sull’ultima.', 'Two rooks (or rook and queen) on adjacent ranks: one cuts off the rank in front of the king, the other mates on the back rank.'],
  ['Lolli\'s mate', 'lolli', 1, 'La donna dà matto in g7 protetta da un pedone in f6, mentre i pedoni neri f7 e g6 tolgono le fughe al proprio re.', 'The queen mates on g7 protected by a pawn on f6, while Black\'s own pawns on f7 and g6 take away the king\'s escape squares.'],
  ['Damiano\'s mate', 'damiano', 1, 'La donna dà matto in h7 protetta da un pedone in g6; la torre e il pedone neri chiudono le fughe del loro re.', 'The queen mates on h7 protected by a pawn on g6; Black\'s own rook and pawn block the king\'s escape.'],
  ['Arabian mate', 'arabian', 1, 'Torre e cavallo: la torre dà matto accanto al re nell’angolo, protetta dal cavallo, che copre anche la casa g8.', 'Rook and knight: the rook mates next to the king in the corner, protected by the knight, which also covers g8.'],
  ['Anderssen\'s mate', 'anderssen', 1, 'La torre dà matto in h8 protetta da un pedone in g7, a sua volta difeso dal re bianco in f6.', 'The rook mates on h8 protected by a pawn on g7, which is itself defended by the white king on f6.'],
  ['Smothered mate', 'smothered', 2, 'Un cavallo dà scacco a un re circondato dai suoi stessi pezzi, che non ha quindi nessuna casa libera.', 'A knight checks a king that is surrounded by its own pieces and therefore has no free square.'],
  ['Anastasia\'s mate', 'anastasia', 2, 'Cavallo e torre: il re sul bordo è bloccato da un suo pedone; il cavallo copre le fughe e la torre dà scacco sulla colonna.', 'Knight and rook: the king on the edge is blocked by its own pawn; the knight covers the escape squares and the rook checks on the file.'],
  ['Corner mate', 'corner', 2, 'Un cavallo dà scacco al re nell’angolo, mentre la torre sulla colonna g toglie le case g7 e g8.', 'A knight checks the king in the corner while the rook on the g-file takes away g7 and g8.'],
  ['Greco\'s mate', 'greco', 2, 'La donna dà scacco sulla colonna h e l’alfiere in c4 copre g8: il re, bloccato dal proprio pedone g7, non ha scampo.', 'The queen checks on the h-file and the bishop on c4 covers g8: the king, blocked by its own g7 pawn, has no escape.'],
  ['Opera mate', 'opera', 2, 'La torre dà matto sull’ultima traversa, protetta dall’alfiere in g5, che toglie anche la casa e7.', 'The rook mates on the back rank, protected by the bishop on g5, which also covers e7.'],
  ['Mayet\'s mate', 'mayet', 2, 'La torre dà matto in h8 protetta dall’alfiere sulla lunga diagonale, che copre anche g7.', 'The rook mates on h8, protected by the bishop on the long diagonal, which also covers g7.'],
  ['Double bishop mate', 'doublebishop', 2, 'Due alfieri: uno dà scacco sulla lunga diagonale, l’altro copre la casa g8.', 'Two bishops: one checks along the long diagonal, the other covers g8.'],
  ['Boden\'s mate', 'boden', 2, 'Due alfieri su diagonali incrociate danno matto a un re bloccato dai suoi stessi pezzi sulla traversa.', 'Two bishops on crossing diagonals mate a king blocked in by its own pieces on its rank.'],
  ['Kill box mate', 'killbox', 2, 'Donna e torre vicine formano una «scatola» intorno al re: la torre dà scacco, la donna la protegge e copre le fughe.', 'Queen and rook side by side form a “box” around the king: the rook checks, the queen protects it and covers the escapes.'],
  ['Balestra mate', 'balestra', 2, 'L’alfiere dà scacco in diagonale e la donna in h6 toglie le caselle g7, h7, h8 e f8.', 'The bishop checks along the diagonal and the queen on h6 takes away g7, h7, h8 and f8.'],
  ['Hook mate', 'hook', 2, 'Torre, cavallo e pedone: la torre dà scacco, il cavallo (protetto dal pedone) copre le fughe e blocca il re.', 'Rook, knight and pawn: the rook checks, the knight (protected by the pawn) covers the escape squares.'],
  ['Blackburne\'s mate', 'blackburne', 3, 'Due alfieri e un cavallo: l’alfiere in h7 dà scacco, il cavallo lo protegge e copre f7, l’altro alfiere copre g7 e h8.', 'Two bishops and a knight: the bishop on h7 checks, the knight protects it and covers f7, the other bishop covers g7 and h8.'],
  ['Réti\'s mate', 'reti', 3, 'Un alfiere dà matto in d8 a un re circondato dai propri pezzi; la torre sulla colonna d toglie le case d7 e d6.', 'A bishop mates on d8 against a king surrounded by its own pieces; the rook on the d-file takes away d7 and d6.'],
  ['Légal\'s mate', 'legal', 3, 'Un cavallo dà matto a un re rimasto al centro, aiutato dall’alfiere in f7 e dall’altro cavallo in e5.', 'A knight mates a king left in the centre, helped by the bishop on f7 and the other knight on e5.'],
  ['Suffocation mate', 'suffocation', 3, 'Un cavallo dà scacco e un alfiere sulla lunga diagonale copre g7 e h8: i pezzi neri soffocano il proprio re.', 'A knight checks and a bishop on the long diagonal covers g7 and h8: Black\'s own pieces suffocate the king.'],
  ['Swallow\'s tail mate (guéridon mate)', 'swallow', 3, 'La donna dà matto adiacente al re, protetta da una torre; le due torri nere bloccano le case d8 e f8.', 'The queen mates adjacent to the king, protected by a rook; Black\'s two rooks block d8 and f8.'],
  ['Triangle mate', 'triangle', 3, 'Donna e torre disegnano un triangolo intorno al re: la donna dà matto vicino al re, protetta dalla torre.', 'Queen and rook draw a triangle around the king: the queen mates close to the king, protected by the rook.'],
  ['Vuković\'s mate', 'vukovic', 3, 'Torre, cavallo e re bianco: la torre dà matto accanto al re, protetta dal re, mentre il cavallo copre d8 e f8.', 'Rook, knight and white king: the rook mates next to the king, protected by the king, while the knight covers d8 and f8.'],
];
// schemi il cui diagramma è la posizione PRIMA del matto (tocca al Bianco, matto in 1 unico): [nome, id, livello, it, en]
const PRE = [
  ['Epaulette mate', 'epaulette', 2, 'La donna dà matto davanti al re, mentre le due torri nere ai suoi lati gli tolgono le caselle di fuga: sembrano due spalline.', 'The queen mates in front of the king while Black\'s two rooks on either side take away its escape squares, like a pair of epaulettes.'],
];
const secs = new Map(sections(wiki).map((s) => [s.name, s]));
const out = [];
for (const [name, id, level, it, en] of P) {
  const s = secs.get(name); if (!s) throw new Error('sezione mancante: ' + name);
  const board = firstDiagram(s.text); if (!board) throw new Error('nessun diagramma: ' + name);
  const fen = matedFen(board); if (!isMate(fen)) throw new Error('non è matto: ' + name);
  const pre = mateInOne(board) || [];
  pre.sort((a, b) => a.uci.localeCompare(b.uci));
  const pick = pre.length <= 3 ? pre : [pre[0], pre[Math.floor(pre.length / 2)], pre[pre.length - 1]];   // fino a 3 posizioni precedenti diverse
  const base = name.replace(/ \(.*\)$/, '');
  out.push({ id, name: base, level, it, en, mated: fen, puzzles: pick, source: 'https://en.wikipedia.org/wiki/Checkmate_pattern#' + encodeURIComponent(name.replace(/ /g, '_')) });
}
for (const [name, id, level, it, en] of PRE) {
  const s = secs.get(name); if (!s) throw new Error('sezione mancante: ' + name);
  const board = withKing(firstDiagram(s.text)), fen = `${board} w - - 0 1`, c = new Chess(fen);
  const mates = c.moves({ verbose: true }).filter((m) => { const d = new Chess(fen); d.move(m); return d.isCheckmate(); });
  if (mates.length !== 1) throw new Error('matto in 1 non unico: ' + name);
  const m = mates[0]; c.move(m);
  out.push({ id, name: name.replace(/ \(.*\)$/, ''), level, it, en, mated: c.fen(), puzzles: [{ fen, uci: m.from + m.to, san: m.san }], source: 'https://en.wikipedia.org/wiki/Checkmate_pattern#' + encodeURIComponent(name.replace(/ /g, '_')) });
}
const here = path.dirname(fileURLToPath(import.meta.url));
fs.writeFileSync(path.join(here, '../extension/data/mates.js'), `// Schemi di matto, GENERATI da scripts/build-mates.mjs. Le posizioni vengono dai diagrammi di Wikipedia («Checkmate pattern», CC BY-SA 4.0): sono fatti,
// i testi sono nostri. Ogni posizione è verificata con chess.js; gli esercizi «matto in 1» (puzzles, fino a 3) hanno una soluzione unica. level: 1-3, scelto da noi (stima).
export const MATES = ${JSON.stringify(out, null, 1)};
`);
console.log(out.length, 'schemi,', out.filter((m) => m.puzzles.length).length, 'con esercizio');
