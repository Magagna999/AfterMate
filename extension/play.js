// Partita contro il computer (logica pura): livelli, mosse «distratte» dei livelli facili, esito e PGN finale.

// depth/movetime = quanto pensa; skill = «Skill Level» di Stockfish; elo = limite di forza UCI_Elo; random = quota di mosse a caso.
// `rating` è l'Elo indicativo mostrato. 1–3 misurati facendoli giocare tra loro e contro Stockfish limitato a 1320;
// il 4 è il limite dichiarato da Stockfish (non misurato); il 5 è il motore senza limiti.
export const LEVELS = [
  { id: 1, rating: '600', skill: 0, depth: 1, random: 0.2 },
  { id: 2, rating: '900', skill: 0, depth: 3, random: 0.1 },
  { id: 3, rating: '1400', elo: 1400, movetime: 500, random: 0 },
  { id: 4, rating: '1900', elo: 1900, movetime: 700, random: 0 },
  { id: 5, rating: '2500+', movetime: 1500, random: 0 },
];
export const levelOf = (id) => LEVELS.find((l) => l.id === +id) || LEVELS[1];

const uciOf = (m) => m.from + m.to + (m.promotion || '');

/** Ai livelli facili, ogni tanto una mossa legale a caso; `null` = la mossa la sceglie il motore. */
export function randomMove(chess, level, rng = Math.random) {
  if (!level.random || rng() >= level.random) return null;
  const list = chess.moves({ verbose: true });
  return list.length ? uciOf(list[Math.floor(rng() * list.length)]) : null;
}

/** `{ result: '1-0'|'0-1'|'1/2-1/2', reason: 'mate'|'stalemate'|'draw'|'resign' }`, oppure `null` se si gioca ancora. */
export function outcome(chess, resigned = null) {
  if (chess.isCheckmate()) return { result: chess.turn() === 'w' ? '0-1' : '1-0', reason: 'mate' };
  if (chess.isStalemate()) return { result: '1/2-1/2', reason: 'stalemate' };
  if (chess.isDraw() || chess.isThreefoldRepetition()) return { result: '1/2-1/2', reason: 'draw' };
  if (resigned) return { result: resigned === 'w' ? '0-1' : '1-0', reason: 'resign' };
  return null;
}

/** PGN di una partita finita: si può analizzare come un PGN incollato. */
export function toPgn(sans, { color, you, cpu, result, date = new Date() }) {
  const name = (s) => String(s).replace(/["\\[\]]/g, '');
  const tags = [['Event', 'AfterMate'], ['Date', date.toISOString().slice(0, 10).replace(/-/g, '.')], ['White', name(color === 'w' ? you : cpu)], ['Black', name(color === 'w' ? cpu : you)], ['Result', result]];
  const moves = sans.map((s, i) => (i % 2 ? s : `${i / 2 + 1}. ${s}`)).join(' ');
  return `${tags.map(([k, v]) => `[${k} "${v}"]`).join('\n')}\n\n${moves} ${result}`;
}
