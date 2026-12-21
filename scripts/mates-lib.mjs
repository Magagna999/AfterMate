// Legge i diagrammi dei «Checkmate pattern» di Wikipedia (CC BY-SA 4.0) e ne ricava posizioni verificate con chess.js.
import { Chess } from '../extension/lib/chess.js';
const CODE = { p: 'p', n: 'n', b: 'b', r: 'r', q: 'q', k: 'k' };

export function sections(wiki) {
  const out = []; const re = /^==([^=].*?)==\s*$/gm; let m; const idx = [];
  while ((m = re.exec(wiki))) idx.push([m[1].replace(/<span.*$/, '').trim(), m.index + m[0].length]);
  idx.forEach(([name, start], i) => { out.push({ name, text: wiki.slice(start, i + 1 < idx.length ? wiki.indexOf('\n==', start) : undefined) }); });
  return out;
}
// Primo diagramma della sezione → FEN del matto finale (muove il Nero, che è in scacco matto).
export function firstDiagram(text) {
  const i = text.indexOf('{{Chess diagram'); if (i < 0) return null;
  const lines = text.slice(i).split('\n'), rows = [];
  for (const l of lines.slice(1)) {
    if (!l.startsWith('|')) continue;
    const cells = l.slice(1).split('|');
    if (cells.length >= 8 && cells.slice(0, 8).every((c) => /^\s*([pnbrqk][ld])?\s*$/.test(c))) rows.push(cells.slice(0, 8).map((c) => c.trim()));
    if (rows.length === 8) break;
  }
  if (rows.length !== 8) return null;
  return rows.map((r) => { let s = '', e = 0; for (const c of r) { if (!c) { e++; continue; } if (e) { s += e; e = 0; } const p = CODE[c[0]]; s += c[1] === 'l' ? p.toUpperCase() : p; } return s + (e || ''); }).join('/');
}
// I diagrammi di Wikipedia mostrano spesso solo i pezzi utili: se manca il re bianco lo si aggiunge sulla prima casa che non cambia nulla (matto invariato).
export function withKing(board) {
  if (board.includes('K')) return board;
  const rows = board.split('/').map((r) => r.replace(/\d/g, (d) => '.'.repeat(+d)).split(''));
  for (const [r, f] of [[7, 0], [7, 7], [0, 0], [0, 7], [3, 0], [3, 7], [7, 3], [0, 3]]) {
    if (rows[r][f] !== '.') continue;
    const g = rows.map((x) => x.slice()); g[r][f] = 'K';
    const b = g.map((x) => x.join('').replace(/\.+/g, (m) => m.length)).join('/');
    try { if (new Chess(b + ' b - - 0 1').isCheckmate()) return b; } catch { /* prova la casa successiva */ }
  }
  return board;
}
export function matedFen(board) { return `${withKing(board)} b - - 0 1`; }
export function isMate(fen) { try { const c = new Chess(fen); return c.isCheckmate(); } catch { return false; } }

const MOVES = { n: [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]], k: [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]] };
const DIRS = { b: [[1, 1], [1, -1], [-1, 1], [-1, -1]], r: [[1, 0], [-1, 0], [0, 1], [0, -1]] }; DIRS.q = [...DIRS.b, ...DIRS.r];
const sq = (f, r) => 'abcdefgh'[f] + (r + 1);
// Posizioni precedenti: sposta «all'indietro» un pezzo bianco (non pedone/re) e tieni solo quelle dove la sua mossa dà matto in modo UNICO.
export function mateInOne(board) {
  board = withKing(board);
  const mated = new Chess(matedFen(board)); if (!mated.isCheckmate()) return null;
  const grid = mated.board(), res = [];
  for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) {
    const p = grid[7 - r][f]; if (!p || p.color !== 'w' || !'nbrq'.includes(p.type)) continue;
    const dests = [];
    if (p.type === 'n') MOVES.n.forEach(([a, b]) => dests.push([f + a, r + b]));
    else for (const [a, b] of DIRS[p.type]) { for (let k = 1; k < 8; k++) { const x = f + a * k, y = r + b * k; if (x < 0 || x > 7 || y < 0 || y > 7 || grid[7 - y][x]) break; dests.push([x, y]); } }
    for (const [x, y] of dests) {
      if (x < 0 || x > 7 || y < 0 || y > 7 || grid[7 - y][x]) continue;
      const g = grid.map((row) => row.slice()); g[7 - y][x] = p; g[7 - r][f] = null;
      const fen = g.map((row) => { let s = '', e = 0; for (const c of row) { if (!c) { e++; continue; } if (e) { s += e; e = 0; } s += c.color === 'w' ? c.type.toUpperCase() : c.type; } return s + (e || ''); }).join('/') + ' w - - 0 1';
      let c; try { c = new Chess(fen); } catch { continue; }
      if (c.inCheck()) continue;
      const mates = c.moves({ verbose: true }).filter((m) => { const d = new Chess(fen); d.move(m); return d.isCheckmate(); });
      if (mates.length === 1 && mates[0].from === sq(x, y) && mates[0].to === sq(f, r)) res.push({ fen, uci: mates[0].from + mates[0].to, san: mates[0].san });
    }
  }
  return res;
}
