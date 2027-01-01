// Allenamento sui propri errori (logica pura): posizioni in cui hai sbagliato + ripasso a intervalli.
import { Chess } from './lib/chess.js';
import { winPct } from './analysis.js';
import { pick } from './studytext.js';

export const DAY = 86400000;
export const BOX_DAYS = [0, 1, 3, 7, 14, 30];
const cpOf = (l) => (l.mate !== null && l.mate !== undefined ? (l.mate > 0 ? 10000 : -10000) : l.cp);
const evText = (l) => (l.mate !== null && l.mate !== undefined ? '#' + l.mate : (l.cp > 0 ? '+' : '') + (l.cp / 100).toFixed(2));

export function sanFor(fen, uci) {
  try { return new Chess(fen).move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] }).san; } catch { return uci; }
}

// Un esercizio per ogni tua svista/errore (o matto mancato) con le mosse accettabili.
export function makeItems(R, cl, gameId, me, { tol = 3 } = {}) {
  const par = R.white ? 0 : 1, out = [];
  cl.forEach((c, i) => {
    if (!c || i % 2 !== par) return;
    if (!(c.cls === 'blunder' || c.cls === 'mistake' || c.missedMate)) return;
    const lines = R.an[i];
    if (!lines || !lines.length || !R.hist[i]) return;
    const w0 = winPct(cpOf(lines[0]));
    const good = lines.filter((l) => w0 - winPct(cpOf(l)) <= tol).map((l) => l.pv[0]);
    const m = R.hist[i];
    out.push({
      id: `${gameId}:${i}`, me: String(me).toLowerCase(), fen: R.fens[i], white: !!R.white,
      good, bestSan: sanFor(R.fens[i], lines[0].pv[0]), ev: evText(lines[0]),
      played: m.from + m.to + (m.promotion || ''), playedSan: R.sans[i], loss: +c.loss.toFixed(1), ply: i,
      tactic: c.tactic || null, missedMate: !!c.missedMate, url: R.g.url || '', t: R.g.end_time || 0, opp: (R.white ? R.g.black : R.g.white).username,
      box: 0, due: 0,
    });
  });
  return out;
}

export const isCorrect = (item, uci) => item.good.includes(uci);

export function grade(item, ok, now = Date.now()) {
  const box = ok ? Math.min(item.box + 1, BOX_DAYS.length - 1) : 0;
  return { ...item, box, due: ok ? now + BOX_DAYS[box] * DAY : now, seen: (item.seen || 0) + 1, hits: (item.hits || 0) + (ok ? 1 : 0) };
}

// Gli esercizi dei propri errori appartengono a un username; quelli di studio (partite, matti, finali, tattica) non ne hanno e valgono per tutti.
export const isMine = (x, me) => x.me === '' || x.me === String(me).toLowerCase();

export function pickDue(items, me, now = Date.now(), n = 10) {
  return items.filter((x) => isMine(x, me) && x.due <= now)
    .sort((a, b) => a.box - b.box || b.loss - a.loss).slice(0, n);
}

// Esercizi di oggi: pochi (DAILY_GOAL), i più utili prima e non tutti dalla stessa partita.
// Punteggio: scaduti > mai visti/sbagliati spesso > errori più gravi > più recenti; al massimo 2 per partita.
export function pickDaily(items, me, now = Date.now(), n = 5, { perGame = 2 } = {}) {
  const score = (x) => {
    const seen = x.seen || 0, miss = seen ? 1 - (x.hits || 0) / seen : 0.5;
    return 100 - x.box * 12 + miss * 30 + Math.min(x.loss || 0, 60) / 3 + Math.max(0, 10 - (now - (x.t || 0) * 1000) / (7 * DAY)) + (x.kind === 'line' ? 5 : 0);
  };
  const due = items.filter((x) => isMine(x, me) && x.due <= now).sort((a, b) => score(b) - score(a));
  const out = [], per = new Map();
  for (const x of due) {
    const g = String(x.id).slice(0, String(x.id).lastIndexOf(':'));
    if ((per.get(g) || 0) >= perGame) continue;
    per.set(g, (per.get(g) || 0) + 1); out.push(x);
    if (out.length >= n) return out;
  }
  for (const x of due) if (out.length < n && !out.includes(x)) out.push(x);   // se mancano, completa anche oltre il limite per partita
  return out;
}

// Dalla linea di preparazione ("1.e4 e5 2.Nf3 Nc6") un esercizio per ogni mossa tua: «trova la mossa della linea».
export function lineItems(line, white, me, opp, now = Date.now(), book = false) {
  const sans = String(line || '').split(/\s+/).map((x) => x.replace(/^\d+\.(\.\.)?/, '')).filter(Boolean);
  const c = new Chess(), out = [], tag = String(line).replace(/[^a-z0-9]/gi, '').slice(0, 24);
  for (let i = 0; i < sans.length; i++) {
    const fen = c.fen(); let mv;
    try { mv = c.move(sans[i]); } catch { break; }
    if (!mv) break;
    if ((i % 2 === 0) === !!white) {
      const uci = mv.from + mv.to + (mv.promotion || '');
      out.push({ id: `${book ? 'book' : 'prep'}-${opp}-${tag}:${i}`, kind: 'line', me: String(me).toLowerCase(), fen, white: !!white, good: [uci], bestSan: mv.san, ev: '', played: '', playedSan: '', loss: 0, ply: i,
        tactic: null, missedMate: false, t: Math.floor(now / 1000), opp, box: 0, due: 0, ...(book ? { book: true } : {}) });
    }
  }
  return out;
}

// Esercizi dai puzzle di un'apertura (data/puzzles.js): stessa forma degli esercizi «linea», con la spiegazione della lezione in `note`.
export function puzzleItems(list, me, family, lang = 'it', now = Date.now(), note = (p) => p[lang === 'it' ? 'it' : 'en']) {
  return list.map((p) => ({
    id: `puz-${family}-${p.kind}-${p.ply}`, kind: 'line', me: String(me).toLowerCase(), fen: p.fen, white: !!p.white, good: p.good.slice(), bestSan: p.san,
    ev: '', played: '', playedSan: '', loss: 0, ply: p.ply - 1, tactic: null, missedMate: false, t: Math.floor(now / 1000), opp: family, box: 0, due: 0,
    book: true, puzzle: p.kind, note: String(note(p) || '').slice(0, 400),
  }));
}

// Esercizi «trova la mossa» dalle partite modello degli approfondimenti (data/findmove.js): la nota dice da quale partita vengono.
export function findItems(list, models, me, family, lang = 'it', now = Date.now()) {
  return puzzleItems(list.map((p) => ({ ...p, kind: `find${p.game}` })), me, family, lang, now, (p) => `${models[p.game].name[lang]}. ${p[lang]}`);
}

// Esercizi «punisci l'errore» (data/traps.js): un esercizio per ogni mossa di chi si esercita.
export function trapItems(list, me, family, lang = 'it', now = Date.now()) {
  return list.flatMap((x, k) => puzzleItems(x.pos.map((p) => ({ ...p, kind: `trap${k}` })), me, family, lang, now, () => `${x.name[lang === 'it' ? 'it' : 'en']}. ${x[lang === 'it' ? 'it' : 'en']}`));
}

// Esercizi «trova la mossa» da una partita celebre (data/games.js): posizioni già verificate dal motore, spiegazione in `note`.
export function gameItems(g, lang = 'it', now = Date.now()) {
  const who = (w) => (w ? g.white : g.black);
  return g.quiz.map((q) => {
    const white = q.fen.split(' ')[1] === 'w';
    return {
      id: `game-${g.id}-${q.ply}`, kind: 'line', me: '', fen: q.fen, white, good: q.good.slice(), bestSan: q.san, ev: '', played: '', playedSan: '', loss: 0, ply: q.ply - 1,
      tactic: null, missedMate: false, t: Math.floor(now / 1000), opp: `${g.white} – ${g.black}${g.year ? ` (${g.year})` : ''}`, box: 0, due: 0,
      book: true, game: true, puzzle: 'game',
      note: ({ it: `Nella partita ${who(white)} gioca qui ${q.san}.`, es: `En la partida ${who(white)} juega aquí ${q.san}.`, de: `In der Partie spielt ${who(white)} hier ${q.san}.`, fr: `Dans la partie, ${who(white)} joue ici ${q.san}.`, pt: `Na partida, ${who(white)} joga ${q.san} aqui.` })[lang] || `In the game ${who(white)} plays ${q.san} here.`,
    };
  });
}

// Esercizio «matto in 1» da uno schema (data/mates.js): posizione unica e verificata, spiegazione in `note`.
export function mateItems(m, lang = 'it', now = Date.now(), tr) {
  return (m.puzzles || []).map((p, i) => ({
    id: `mate-${m.id}-${i}`, kind: 'line', me: '', fen: p.fen, white: true, good: [p.uci], bestSan: p.san, ev: '', played: '', playedSan: '', loss: 0, ply: 0,
    tactic: null, missedMate: false, t: Math.floor(now / 1000), opp: m.name, box: 0, due: 0, book: true, mate: true, puzzle: 'mate', note: pick(m, tr, lang).slice(0, 400),
  }));
}

// Esercizio «trova la mossa migliore» da un finale classico (data/endgames.js).
export function endingItem(e, lang = 'it', now = Date.now(), tr) {
  if (!e.puzzle) return null;
  return {
    id: `end-${e.id}`, kind: 'line', me: '', fen: e.fen, white: e.fen.split(' ')[1] === 'w', good: e.puzzle.good.slice(), bestSan: e.puzzle.san, ev: '', played: '', playedSan: '', loss: 0, ply: 0,
    tactic: null, missedMate: false, t: Math.floor(now / 1000), opp: pick(e.name, tr?.name, lang), box: 0, due: 0, book: true, ending: true, puzzle: 'ending', note: pick(e, tr?.text, lang).slice(0, 400),
  };
}

// I nomi dei motivi tattici contengono la mossa («Attrazione: Rf8+ (…)»): la si toglie finché la soluzione non è svelata.
export const hideMove = (name, san) => String(name).replace(new RegExp(`\\s*:\\s*(?:\\d+\\.\\.\\.)?${String(san).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}[!?]*`), '');

// Esercizio «trova la mossa» da un motivo tattico (data/tactics.js).
export function tacticItem(x, lang = 'it', now = Date.now(), tr) {
  return {
    id: `tac-${x.id}`, kind: 'line', me: '', fen: x.fen, white: x.fen.split(' ')[1] === 'w', good: x.good.slice(), bestSan: x.san, ev: '', played: '', playedSan: '', loss: 0, ply: 0,
    tactic: null, missedMate: false, t: Math.floor(now / 1000), opp: hideMove(pick(x.name, tr?.name, lang), x.san), box: 0, due: 0, book: true, drill: true, puzzle: 'tactic', note: pick(x, tr?.text, lang).slice(0, 400),
  };
}

// Tipo di esercizio, per filtrare e gestire Allenati.
export const KINDS = ['error', 'opening', 'prep', 'game', 'mate', 'ending', 'tactic', 'strategy'];
export function kindOf(x) {
  if (x.game) return 'game';
  if (x.mate) return 'mate';
  if (x.ending) return 'ending';
  if (x.strategy) return 'strategy';
  if (x.drill) return 'tactic';
  if (x.book) return 'opening';
  return x.kind === 'line' ? 'prep' : 'error';
}

/** Un errore di una propria partita: è ciò che il piano chiama «ripasso» (non contano studio, aperture e preparazione). */
export const isOwnError = (x) => x.me !== '' && kindOf(x) === 'error';

// Esercizi rimossi a mano: l'analisi non li ripropone (un'aggiunta voluta dalle schede di studio invece sì).
export const addRemoved = (list, ids, cap = 4000) => [...new Set([...list, ...ids])].slice(-cap);

// Tetto degli esercizi salvati (circa 430 byte l'uno: ~900 KB, ben dentro i 10 MB di chrome.storage.local insieme alle cache).
export const MAX_ITEMS = 2000;
// Esercizio dalle lezioni di mediogioco (data/strategy.js).
export function strategyItem(x, lang = 'it', now = Date.now()) {
  if (!x.puzzle) return null;
  const name = pick(x.name, x.tr?.name, lang);
  return {
    id: `str-${x.id}`, kind: 'line', me: '', fen: x.fen, white: x.fen.split(' ')[1] === 'w', good: x.puzzle.good.slice(), bestSan: x.puzzle.san, ev: '', played: '', playedSan: '', loss: 0, ply: 0,
    tactic: null, missedMate: false, t: Math.floor(now / 1000), opp: name, box: 0, due: 0, book: true, strategy: true, puzzle: 'strategy', note: pick(x, x.tr?.text, lang).slice(0, 400),
  };
}

export function mergeItems(old, fresh, cap = MAX_ITEMS) {
  const byId = new Map(old.map((x) => [x.id, x]));
  fresh.forEach((x) => { if (!byId.has(x.id)) byId.set(x.id, x); });     // non sovrascrive i progressi di ripasso
  const all = [...byId.values()].sort((a, b) => b.t - a.t);
  if (all.length <= cap) return all;
  const learned = (x) => ((x.box || 0) >= 3 ? 1 : 0);     // se non ci stanno: escono prima quelli già imparati, poi i più vecchi
  const keep = new Set([...all].sort((a, b) => learned(a) - learned(b)).slice(0, cap));
  return all.filter((x) => keep.has(x));
}

// ---------- Costanza: giorni di allenamento ----------
export const DAILY_GOAL = 5;
export const dayKey = (ts) => { const d = new Date(ts); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };

// days: { 'YYYY-MM-DD': esercizi svolti }. Aggiunge un esercizio al giorno di `ts` e tiene solo gli ultimi `keep` giorni.
export function addPractice(days, ts, keep = 120) {
  const k = dayKey(ts), next = { ...days, [k]: (days[k] || 0) + 1 };
  return Object.fromEntries(Object.entries(next).sort().slice(-keep));
}

// Giorni consecutivi con almeno un esercizio, fino a oggi; se oggi non ci si è ancora allenati la serie resta valida fino a ieri.
export function streak(days, now = Date.now()) {
  const d = new Date(now), back = () => d.setDate(d.getDate() - 1);   // giorni di calendario: 24 ore sbagliano al cambio dell'ora
  let n = 0;
  if (!days[dayKey(d)]) back();
  while (days[dayKey(d)]) { n++; back(); }
  return n;
}
