// Libro delle aperture (logica pura): riconosce l'apertura dalle mosse, trova una variante dal nome e permette la ricerca.
// Dati: extension/data/openings.js (database aperto lichess-org/chess-openings, CC0), caricati solo quando servono.

/** @typedef {{eco:string, name:string, sans:string[], family:string, short:string}} OpeningRow */

/** Nome «normalizzato» per confronti: minuscolo, senza accenti né punteggiatura. */
export const norm = (s) => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/['’`]/g, '')
  .replace(/[^a-z0-9]+/g, ' ').replace(/\bpawn opening\b/, 'pawn game').trim();

/**
 * Raggruppa le varianti di una famiglia secondo il nome: «Famiglia: Variante, Sottovariante, …» → gruppo «Variante», con la riga base
 * (senza sottovariante) per prima. I gruppi sono in ordine di codice ECO, poi di lunghezza. Le righe senza variante (la famiglia stessa) vengono prima.
 * @param {OpeningRow[]} rows
 * @returns {{title:string, eco:string, rows:{row:OpeningRow, sub:string}[]}[]}
 */
export function groupRows(rows) {
  const g = new Map();
  for (const r of rows) {
    const i = r.short.indexOf(','), title = i < 0 ? r.short : r.short.slice(0, i).trim(), sub = i < 0 ? '' : r.short.slice(i + 1).trim();
    (g.get(title) || g.set(title, []).get(title)).push({ row: r, sub });
  }
  const out = [...g].map(([title, list]) => {
    list.sort((a, b) => (a.sub ? 1 : 0) - (b.sub ? 1 : 0) || a.row.sans.length - b.row.sans.length || (a.row.eco < b.row.eco ? -1 : 1));
    return { title, eco: list.map((x) => x.row.eco).sort()[0], rows: list, len: Math.min(...list.map((x) => x.row.sans.length)) };
  });
  out.sort((a, b) => (a.title ? 1 : 0) - (b.title ? 1 : 0) || (a.eco < b.eco ? -1 : a.eco > b.eco ? 1 : a.len - b.len || (a.title < b.title ? -1 : 1)));
  return out.map(({ title, eco, rows: rs }) => ({ title, eco, rows: rs }));
}

/**
 * @param {string[][]} data righe [eco, nome, mosse in SAN]
 */
export function createBook(data) {
  /** @type {OpeningRow[]} */
  const rows = data.map(([eco, name, moves]) => {
    const i = name.indexOf(':');
    return { eco, name, sans: moves.split(' '), family: i < 0 ? name : name.slice(0, i), short: i < 0 ? '' : name.slice(i + 1).trim() };
  });
  const byMoves = new Map(), byKey = new Map(), fam = new Map();
  let maxLen = 0;
  for (const r of rows) {
    const mk = r.sans.join(' ');
    if (!byMoves.has(mk)) byMoves.set(mk, r);
    const k = norm(r.name), old = byKey.get(k);
    if (!old || r.sans.length < old.sans.length) byKey.set(k, r);
    maxLen = Math.max(maxLen, r.sans.length);
    const f = fam.get(r.family) || fam.set(r.family, { name: r.family, key: norm(r.family), rows: [] }).get(r.family);
    f.rows.push(r);
  }
  const families = [...fam.values()].map((f) => {
    f.rows.sort((a, b) => a.sans.length - b.sans.length || (a.eco < b.eco ? -1 : 1));
    const ecos = f.rows.map((r) => r.eco).sort();
    return { name: f.name, key: f.key, eco: ecos[0] === ecos[ecos.length - 1] ? ecos[0] : `${ecos[0]}–${ecos[ecos.length - 1]}`, count: f.rows.length, main: f.rows[0], rows: f.rows };
  }).sort((a, b) => (a.eco < b.eco ? -1 : a.eco > b.eco ? 1 : a.name < b.name ? -1 : 1));
  const famByName = new Map(families.map((f) => [f.name, f]));
  const famByKey = new Map(families.map((f) => [f.key, f]));

  // Per ogni inizio di partita noto, quali mosse seguono nel libro (con quante varianti): costruito solo alla prima richiesta.
  let next = null;
  const nextMoves = () => {
    if (next) return next;
    next = new Map();
    for (const r of rows) for (let k = 0; k < r.sans.length; k++) {
      const key = r.sans.slice(0, k).join(' '), m = next.get(key) || next.set(key, new Map()).get(key);
      m.set(r.sans[k], (m.get(r.sans[k]) || 0) + 1);
    }
    return next;
  };

  return {
    size: rows.length, families,
    family: (name) => famByName.get(name) || null,
    /** La variante più specifica che coincide con l'inizio delle mosse giocate (SAN). */
    identify(sans) {
      for (let n = Math.min(sans.length, maxLen); n > 0; n--) { const r = byMoves.get(sans.slice(0, n).join(' ')); if (r) return r; }
      return null;
    },
    /**
     * Dove la partita esce dal libro: { inBook: semi-mosse conosciute, played: mossa giocata, options: [{san, n}] le mosse note
     * in quel punto, dalle più frequenti }. null se tutta la partita è nel libro. Il libro elenca le linee con un nome:
     * un'uscita non è per forza un errore.
     */
    exit(sans) {
      const idx = nextMoves();
      let n = 0;
      while (n < sans.length && idx.get(sans.slice(0, n).join(' '))?.has(sans[n])) n++;
      if (n >= sans.length) return null;
      const opts = [...(idx.get(sans.slice(0, n).join(' ')) || [])].map(([san, c]) => ({ san, n: c })).sort((a, b) => b.n - a.n || (a.san < b.san ? -1 : 1));
      return { inBook: n, played: sans[n], options: opts.slice(0, 3) };
    },
    /** Dal nome di chess.com («Italian Game Two Knights Defense») alla riga più vicina; null se non c'è. */
    lookup(name) {
      const w = norm(name).split(' ').filter(Boolean);
      for (let n = w.length; n > 0; n--) {
        const p = w.slice(0, n).join(' ');
        if (byKey.has(p)) return byKey.get(p);
        let best = null;
        for (const [k, r] of byKey) if (k.startsWith(p + ' ') && (!best || r.sans.length < best.sans.length)) best = r;
        if (best) return best;
      }
      return null;
    },
    familyOf: (row) => (row ? famByName.get(row.family) || famByKey.get(norm(row.family)) || null : null),
    /** Famiglie e varianti che contengono il testo (nome o codice ECO). */
    search(q, { maxRows = 40 } = {}) {
      const s = norm(q);
      if (!s) return { families, rows: [] };
      const eco = /^[a-e]\d{1,2}$/i.test(q.trim()) ? q.trim().toUpperCase() : null;
      const fs = families.filter((f) => f.key.includes(s) || (eco && f.rows.some((r) => r.eco.startsWith(eco))));
      const rs = rows.filter((r) => (eco ? r.eco.startsWith(eco) : norm(r.name).includes(s))).slice(0, maxRows);
      return { families: fs, rows: rs };
    },
  };
}

let loading = null;
/** Carica i dati la prima volta che servono (357 KB): il pannello parte comunque subito. */
export function loadBook() {
  if (!loading) loading = import('./data/openings.js').then((m) => createBook(m.OPENINGS));
  return loading;
}
