// Gli avversari del computer (logica pura): uno per livello. Battendoli si sbloccano serie di pezzi e scacchiere.
// `pieces`/`board` = aspetto della scacchiera quando si gioca contro di loro; `prize` = cosa si vince.
export const OPPONENTS = [
  { level: 1, id: 'pallino', pieces: 'funny', board: 'meadow', prize: { pieces: 'funny', board: 'meadow' } },
  { level: 2, id: 'bit', pieces: 'pixel', board: 'screen', prize: { pieces: 'pixel', board: 'screen' } },
  { level: 3, id: 'ametista', pieces: 'royal', board: 'amethyst', prize: { pieces: 'royal', board: 'amethyst' } },
  { level: 4, id: 'granito', pieces: 'stone', board: 'granite', prize: { pieces: 'stone', board: 'granite' } },
  { level: 5, id: 'ottone', pieces: 'modern', board: 'night', prize: { board: 'night' } },
];
export const opponentOf = (level) => OPPONENTS.find((o) => o.level === +level) || OPPONENTS[1];
/** Livello più alto battuto (0 = nessuno), da un valore salvato qualsiasi. */
export const beatenOf = (v) => (Number.isInteger(v) ? Math.min(OPPONENTS.length, Math.max(0, v)) : 0);
/** Chi va battuto per avere questa serie o scacchiera; `undefined` = libera da subito. */
export const ownerOf = (kind, value) => OPPONENTS.find((o) => o.prize[kind] === value);
export const isUnlocked = (kind, value, beaten) => { const o = ownerOf(kind, value); return !o || beatenOf(beaten) >= o.level; };
