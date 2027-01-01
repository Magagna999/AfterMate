// Confronto con i giocatori della stessa fascia (logica pura). I numeri di riferimento sono in data/bands.js.
export const MIN_MINE = 10, MIN_MINE_OPENING = 5;
export const BAND_MIN = 600, BAND_MAX = 2200, BAND_STEP = 200;
const PH = ['opening', 'middle', 'end'];

/** Fascia di 200 punti: 1437 → 1400. Sotto 800 e sopra 2200 si raccoglie tutto agli estremi. */
export const bandOf = (rating) => Math.max(BAND_MIN, Math.min(BAND_MAX, Math.floor(rating / BAND_STEP) * BAND_STEP));

/** Nome di famiglia confrontabile tra chess.com («Queens Gambit Declined …») e Lichess («Queen's Gambit Declined»). */
export const familyKey = (name) => String(name || '').toLowerCase().replace(/['’.]/g, '').replace(/-/g, ' ').replace(/\s+/g, ' ').trim();

// La famiglia più lunga con cui inizia il nome dell'apertura giocata («french defense advance variation» → «french defense»).
function familyIn(open, name) {
  const words = familyKey(name).split(' ');
  for (let i = words.length; i > 0; i--) { const k = words.slice(0, i).join(' '); if (Object.hasOwn(open, k)) return k; }
  return null;
}

const avg = (a) => { const v = a.filter((x) => typeof x === 'number'); return v.length ? v.reduce((s, x) => s + x, 0) / v.length : null; };

/** Ritmo più giocato tra quelli confrontabili e punteggio più recente in quel ritmo. */
export function defaults(records, bands) {
  const count = {};
  records.forEach((r) => { if (bands[r.tc]) count[r.tc] = (count[r.tc] || 0) + 1; });
  const speed = Object.entries(count).sort((a, b) => b[1] - a[1])[0]?.[0] || null;
  if (!speed) return null;
  const last = records.filter((r) => r.tc === speed && r.myRating > 0).sort((a, b) => b.t - a.t)[0];
  return { speed, band: last ? bandOf(last.myRating) : 1200 };
}

/**
 * «Tu» contro «la fascia», sulle ultime 50 partite di quel ritmo. Con meno di MIN_MINE partite niente medie;
 * un'apertura compare solo con almeno MIN_MINE_OPENING partite dello stesso colore.
 */
export function compare(records, bands, speed, band) {
  const ref = bands[speed]?.[band];
  const mine = records.filter((r) => r.tc === speed && typeof r.acc === 'number').sort((a, b) => b.t - a.t).slice(0, 50);
  if (!ref) return { games: mine.length, ref: null, rows: [], openings: [] };
  const row = (key, you, them, lowerIsBetter) => ({ key, you, them, worse: lowerIsBetter ? you > them : you < them });
  const rows = mine.length < MIN_MINE ? [] : [
    row('acc', +avg(mine.map((r) => r.acc)).toFixed(1), ref.acc, false),
    row('err', +avg(mine.map((r) => (r.k.blunder || 0) + (r.k.mistake || 0))).toFixed(1), ref.err, true),
    ...PH.map((p, i) => { const v = avg(mine.map((r) => r.ph[p])); return v === null || ref.ph[i] === null ? null : row(p, +v.toFixed(2), ref.ph[i], true); }).filter(Boolean),
  ];
  const groups = new Map();
  mine.forEach((r) => {
    const fam = familyIn(ref.open, r.opening);
    if (!fam) return;
    const k = fam + '|' + (r.white ? 'w' : 'b');
    const g = groups.get(k) || groups.set(k, { fam, white: !!r.white, name: r.opening, n: 0, pts: 0 }).get(k);
    g.n++; g.pts += r.score;
    if (r.opening.length < g.name.length) g.name = r.opening;
  });
  const openings = [...groups.values()].filter((g) => g.n >= MIN_MINE_OPENING).map((g) => {
    const o = ref.open[g.fam], them = g.white ? o[1] : o[3], total = g.white ? o[0] : o[2];
    if (!total) return null;
    // nome della famiglia come lo scrive la partita più breve (senza la variante)
    const name = g.name.split(' ').slice(0, g.fam.split(' ').length).join(' ');
    const you = Math.round((g.pts / g.n) * 100);
    return { name, white: g.white, n: g.n, you, them, worse: you < them };
  }).filter(Boolean).sort((a, b) => (a.you - a.them) - (b.you - b.them));
  return { games: mine.length, ref, rows, openings };
}
