// Genera extension/data/bands.js: medie per fascia di punteggio dall'archivio pubblico di Lichess (CC0, database.lichess.org).
// Uso (si può passare anche solo l'inizio di un mese, per esempio il primo GB):
//   zstd -dc lichess_db_standard_rated_AAAA-MM.pgn.zst | node scripts/build-bands.mjs AAAA-MM
// Le formule sono quelle dell'app (analysis.js, progress.js); le valutazioni sono quelle del server di Lichess, presenti
// solo nelle partite di cui qualcuno ha chiesto l'analisi.
import { createInterface } from 'node:readline';
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { winPct } from '../extension/analysis.js';
import { PHASES } from '../extension/progress.js';
import { bandOf, familyKey } from '../extension/bands.js';

const month = process.argv[2];
if (!/^\d{4}-\d{2}$/.test(month || '')) { console.error('Uso: node scripts/build-bands.mjs AAAA-MM < file.pgn'); process.exit(1); }

const MIN_OPENING = 200, MIN_BAND = 500, MIN_EVAL = 100;
const SPEEDS = ['bullet', 'blitz', 'rapid', 'classical'];
const table = {};
const cell = (speed, band) => ((table[speed] ||= {})[band] ||= { n: 0, ev: 0, acc: 0, err: 0, ph: [[0, 0], [0, 0], [0, 0]], open: {} });

let tags = {}, total = 0, used = 0, withEval = 0;

function flush(moves) {
  const h = tags; tags = {};
  total++;
  const speed = (h.Event || '').match(/^Rated (\w+) /)?.[1]?.toLowerCase();
  if (!SPEEDS.includes(speed) || h.Variant || h.FEN || h.Termination === 'Abandoned' || h.Termination === 'Rules infraction') return;
  if (h.WhiteTitle === 'BOT' || h.BlackTitle === 'BOT') return;
  const score = { '1-0': 1, '0-1': 0, '1/2-1/2': 0.5 }[h.Result];
  const elo = [+h.WhiteElo, +h.BlackElo];
  if (score === undefined || !elo[0] || !elo[1]) return;
  used++;
  const family = familyKey(String(h.Opening || '').split(/[:,]/)[0]);
  const sides = [cell(speed, bandOf(elo[0])), cell(speed, bandOf(elo[1]))];
  sides.forEach((c, s) => {
    c.n++;
    if (!family || family === '?') return;
    const o = (c.open[family] ||= [0, 0, 0, 0]);
    o[s * 2]++; o[s * 2 + 1] += s ? 1 - score : score;
  });
  if (!moves.includes('%eval')) return;
  const evals = [...moves.matchAll(/\{ (?:\[%eval (#?-?[\d.]+)\] )?(?:\[%clk [\d:]+\] )?\}/g)].map((m) => m[1]);
  if (evals.length < 10) return;
  const cp = (e) => (e[0] === '#' ? (e[1] === '-' ? -10000 : 10000) : +e * 100);
  const g = [0, 1].map(() => ({ acc: 0, n: 0, err: 0, ph: [[0, 0], [0, 0], [0, 0]] }));
  let prev = 20;   // valutazione usuale della posizione iniziale
  for (let i = 0; i < evals.length; i++) {
    if (evals[i] === undefined) continue;   // manca dopo la mossa di matto
    const now = cp(evals[i]), s = i % 2, sign = s ? -1 : 1;
    const loss = Math.max(0, winPct(sign * prev) - winPct(sign * now));
    prev = now;
    const p = g[s], f = PHASES.findIndex(([, a, b]) => i >= a && i < b);
    p.n++; p.acc += Math.max(0, Math.min(100, 103.1668 * Math.exp(-0.04354 * loss) - 3.1669));
    if (loss > 10) p.err++;   // errori e sviste insieme
    p.ph[f][0] += loss; p.ph[f][1]++;
  }
  withEval++;
  g.forEach((p, s) => {
    if (!p.n) return;
    const c = sides[s];
    c.ev++; c.acc += p.acc / p.n; c.err += p.err;
    p.ph.forEach(([sum, n], f) => { if (n) { c.ph[f][0] += sum / n; c.ph[f][1]++; } });
  });
}

for await (const line of createInterface({ input: process.stdin, crlfDelay: Infinity })) {
  if (line.startsWith('[')) { const m = line.match(/^\[(\w+) "(.*)"\]$/); if (m) tags[m[1]] = m[2]; } else if (line.startsWith('1.')) {
    flush(line);
    if (total % 1000000 === 0) console.error(total);
  }
}

const round = (x, d = 2) => +x.toFixed(d);
const speeds = {};
for (const speed of SPEEDS) {
  for (const [band, c] of Object.entries(table[speed] || {})) {
    if (c.n < MIN_BAND || c.ev < MIN_EVAL) continue;
    const open = Object.fromEntries(Object.entries(c.open).filter(([, o]) => o[0] >= MIN_OPENING || o[2] >= MIN_OPENING).sort()
      .map(([k, o]) => [k, [0, 2].flatMap((i) => (o[i] >= MIN_OPENING ? [o[i], Math.round((o[i + 1] / o[i]) * 100)] : [0, 0]))]));
    (speeds[speed] ||= {})[band] = { n: c.n, ev: c.ev, acc: round(c.acc / c.ev, 1), err: round(c.err / c.ev, 1), ph: c.ph.map(([s, n]) => (n ? round(s / n) : null)), open };
  }
}
const out = `// GENERATO da scripts/build-bands.mjs — non modificare a mano.
// Medie per fascia di punteggio dalle partite classificate di Lichess (database.lichess.org, CC0), mese ${month}.
// Per fascia: n = partite contate (una per giocatore), ev = con valutazioni, acc = precisione, err = errori e sviste a partita,
// ph = perdita media per mossa in apertura, mediogioco, finale; open = famiglia: [partite col Bianco, punti %, col Nero, punti %].
export const SOURCE = ${JSON.stringify({ month, games: used, evaluated: withEval })};
export const BANDS = ${JSON.stringify(speeds)};
`;
writeFileSync(fileURLToPath(new URL('../extension/data/bands.js', import.meta.url)), out);
console.error(`partite lette ${total}, usate ${used}, con valutazioni ${withEval}; ${(out.length / 1024).toFixed(0)} KB`);
