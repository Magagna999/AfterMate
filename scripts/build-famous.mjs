// Costruisce extension/data/famous/ dalla raccolta «Partite famose» (file Markdown, uno per partita): contesto, commento a ogni
// mossa e lezioni. Le mosse sono verificate, i commenti sbagliati corretti (famous-fixes.mjs) e ogni posizione analizzata con Stockfish.
//   node scripts/build-famous.mjs <cartella «Partite famose»> [file-cache-valutazioni.json]
import { chromium } from 'playwright';
import { readFileSync, readdirSync, writeFileSync, statSync, mkdirSync, mkdtempSync, existsSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Chess } from '../extension/lib/chess.js';
import { createBook } from '../extension/openings.js';
import { OPENINGS } from '../extension/data/openings.js';
import { GAMES as WIKI } from '../extension/data/games.js';
import { FIXES } from './famous-fixes.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = process.argv[2], cacheFile = process.argv[3] || path.join(tmpdir(), 'famous-evals.json');
if (!src) throw new Error('uso: node scripts/build-famous.mjs <cartella> [cache.json]');

// campioni del mondo, in ordine di titolo (cartelle della raccolta)
const CHAMPIONS = ['Steinitz', 'Lasker', 'Capablanca', 'Alekhine', 'Euwe', 'Botvinnik', 'Smyslov', 'Tal', 'Petrosian', 'Spassky', 'Fischer', 'Karpov', 'Kasparov', 'Kramnik', 'Anand', 'Carlsen', 'Ding Liren', 'Gukesh'];
// nomi scritti solo con l'iniziale o in altra grafia
const FULL = {
  'Movsesian,S': 'Sergei Movsesian', 'Jobava,Ba': 'Baadur Jobava', 'Eljanov,P': 'Pavel Eljanov', 'Akopian,Vl': 'Vladimir Akopian', 'Ponomariov,R': 'Ruslan Ponomariov', 'Gashimov,V': 'Vugar Gashimov', 'Bologan,V': 'Viktor Bologan',
  'Wojtaszek,R': 'Radoslaw Wojtaszek', 'Duda,J': 'Jan-Krzysztof Duda', 'Navara,D': 'David Navara', 'Almasi,Z': 'Zoltan Almasi', 'Vallejo Pons,F': 'Francisco Vallejo Pons', 'Dominguez Perez,L': 'Leinier Dominguez', 'Sutovsky,E': 'Emil Sutovsky',
  'Volokitin,And': 'Andrei Volokitin', 'Negi,P': 'Parimarjan Negi', 'Kasimdzhanov,R': 'Rustam Kasimdzhanov', 'Giri,A': 'Anish Giri', 'Nepomniachtchi,I': 'Ian Nepomniachtchi', 'Karjakin,Sergey': 'Sergey Karjakin', 'Rapport,R': 'Richard Rapport',
  'Paehtz,E': 'Elisabeth Paehtz', 'Leko,P': 'Peter Leko', 'Smirin,I': 'Ilia Smirin', 'Van Wely,L': 'Loek Van Wely', 'Krush,I': 'Irina Krush', 'Lahno,Kateri': 'Kateryna Lahno', 'Korobov,A': 'Anton Korobov', 'Malakhov,V': 'Vladimir Malakhov',
  'Milov,V': 'Vadim Milov', 'Najer,E': 'Evgeniy Najer', 'Rublevsky,S': 'Sergei Rublevsky', 'Shabalov,A': 'Alexander Shabalov', 'Tiviakov,S': 'Sergei Tiviakov', 'Tkachiev,V': 'Vladislav Tkachiev', 'Shulman,Y': 'Yuri Shulman', 'Lputian,S': 'Smbat Lputian',
  'Bruzon,L': 'Lazaro Bruzon', 'Ibragimov,I': 'Ildar Ibragimov', 'Jakovenko,D': 'Dmitry Jakovenko', 'Tomashevsky,E': 'Evgeny Tomashevsky', 'Muzychuk,M': 'Mariya Muzychuk', 'Stefanova,A': 'Antoaneta Stefanova', 'Ushenina,A': 'Anna Ushenina',
  'Novikov,I': 'Igor Novikov', 'Motylev,A': 'Alexander Motylev', 'Inarkiev,E': 'Ernesto Inarkiev', 'Vitiugov,N': 'Nikita Vitiugov', 'Alekseev,Evgeny': 'Evgeny Alekseev', 'Andreikin,D': 'Dmitry Andreikin', 'Bacrot,E': 'Etienne Bacrot',
  'Onischuk,Al': 'Alexander Onischuk', 'Akobian,V': 'Varuzhan Akobian', 'Harikrishna,P': 'Pentala Harikrishna', 'Sasikiran,K': 'Krishnan Sasikiran', 'McShane,L': 'Luke McShane', 'Koneru,H': 'Humpy Koneru', 'Nielsen,PH': 'Peter Heine Nielsen',
  'Li Chao2': 'Li Chao', 'Gelfand,B': 'Boris Gelfand', 'Morozevich,A': 'Alexander Morozevich', 'Topalov,V': 'Veselin Topalov', 'Gukesh D': 'Dommaraju Gukesh', 'Gukesh, Dommaraju': 'Dommaraju Gukesh', 'Kortschnoj, Viktor': 'Viktor Korchnoi', 'Jussupow, Artur': 'Artur Yusupov', 'Janowsky, Dawid Markelowicz': 'Dawid Janowski', 'Kasparov, Gary': 'Garry Kasparov', 'Judit Polgár': 'Judit Polgar',
  'Philidor, Francois Andre Dani': 'Francois-Andre Philidor', 'Capablanca, Jose Raul': 'Jose Raul Capablanca', 'Ding, Liren': 'Ding Liren', 'Deep Blue (IBM)': 'Deep Blue', 'Louis de La Bourdonnais': 'Louis de La Bourdonnais',
};
const nice = (raw) => {
  if (FULL[raw]) return FULL[raw];
  const m = raw.match(/^([^,]+),\s*(.+)$/);
  if (!m) return raw;
  return `${m[2].replace(/(\s+[A-Z]{1,2})+$/, '')} ${m[1]}`.replace(/\s+/g, ' ');   // «Nigel D Short» → «Nigel Short»
};
const ALIAS = { Polgar: 'Judit Polgar', Korchnoi: 'Viktor Korchnoi', Janowski: 'Dawid Janowski', Yusupov: 'Artur Yusupov', MacKenzie: 'George Henry Mackenzie' };
const slug = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const book = createBook(OPENINGS);
// nome inglese dell'apertura: se la riga riconosciuta dalle mosse ha un'altra sigla (trasposizioni), si prende la famiglia della sigla indicata
const openingEn = (sans, eco) => {
  const row = book.identify(sans);
  if (row && row.eco === eco) return row.name;
  const same = OPENINGS.filter((r) => r[0] === eco).sort((a, b) => a[2].split(' ').length - b[2].split(' ').length)[0];
  return same ? same[1].split(':')[0] : row?.name || '';
};
const list = [], folders = [];
for (const d of readdirSync(src)) {
  if (d === 'PGN' || !statSync(path.join(src, d)).isDirectory()) continue;
  folders.push(d);
  for (const f of readdirSync(path.join(src, d))) {
    const s = readFileSync(path.join(src, d, f), 'utf8').replace(/\r/g, '');
    const fm = Object.fromEntries([...s.split('---')[1].matchAll(/^(\w+):\s*(.*)$/gm)].map((m) => [m[1], m[2].replace(/^"|"$/g, '')]));
    const sec = (n) => (s.split(`\n## ${n}\n`)[1] || '').split('\n## ')[0].trim();
    const rows = sec('Mossa per mossa').split('\n').filter((l) => l.trim()).map((l) => l.match(/^- \*\*\d+(?:\.|\.\.\.) (\S+?)\*\* — (.*)$/) || (() => { throw new Error(`${f}: riga non letta «${l.slice(0, 80)}»`); })());
    const c = new Chess(), n = +f.split(' ')[0];
    for (const m of rows) if (!c.move(m[1].replace(/[!?]+$/, ''))) throw new Error(`${f}: mossa ${m[1]}`);
    const orig = rows.map((m) => m[2].trim()), comments = orig.slice();
    for (const [ply, v] of Object.entries(FIXES[n] || {})) comments[ply] = typeof v === 'number' ? orig[v] : v;
    list.push({ n, folder: d, fm, sans: c.history(), mate: c.isCheckmate(), comments, context: sec('Contesto'), lessons: sec('Lezioni da ricordare').split('\n').filter((l) => l.startsWith('- ')).map((l) => l.slice(2)) });
  }
}
list.sort((a, b) => a.n - b.n);

// analisi: quattro motori in parallelo, con cache su file (si può interrompere e ripartire)
const cache = existsSync(cacheFile) ? JSON.parse(readFileSync(cacheFile, 'utf8')) : {};
const fensOf = (sans) => { const c = new Chess(); return [c.fen(), ...sans.map((m) => (c.move(m), c.fen()))]; };
const todo = list.filter((g) => !cache[g.sans.join(' ')]);
if (todo.length) {
  const ext = path.join(root, 'extension');
  const ctx = await chromium.launchPersistentContext(mkdtempSync(path.join(tmpdir(), 'bf-')), { headless: false, args: ['--headless=new', '--no-sandbox', `--disable-extensions-except=${ext}`, `--load-extension=${ext}`] });
  const sw = ctx.serviceWorkers()[0] || await ctx.waitForEvent('serviceworker'); const id = sw.url().split('/')[2];
  let next = 0, done = 0;
  await Promise.all([0, 1, 2, 3].map(async () => {
    const page = await ctx.newPage(); await page.goto(`chrome-extension://${id}/sidepanel.html`);
    await page.evaluate(async () => { const { Engine } = await import(chrome.runtime.getURL('engine.js')); window.__e = new Engine(false, 32); });
    while (next < todo.length) {
      const g = todo[next++];
      cache[g.sans.join(' ')] = await page.evaluate(async (fens) => { const r = []; for (const fen of fens) r.push((await window.__e.analyze(fen, 200)).slice(0, 2).map((l) => ({ cp: l.cp, uci: l.pv[0] }))); return r; }, fensOf(g.sans));
      writeFileSync(cacheFile, JSON.stringify(cache));
      if (++done % 20 === 0) console.log(`analizzate ${done}/${todo.length}`);
    }
  }));
  await ctx.close();
}

// giocatori
const display = new Map();
for (const d of folders) {
  if (ALIAS[d]) { display.set(d, ALIAS[d]); continue; }
  const g = list.find((x) => x.folder === d), words = d.split(' ');
  const side = [g.fm.bianco, g.fm.nero].find((x) => words.every((w) => x.includes(w)));
  display.set(d, side ? nice(side) : d);
}
const nameKey = (name) => { const w = slug(name).split('-'); return name === 'Ding Liren' || name === 'Deep Blue' ? slug(name) : `${w.at(-1)}-${w[0][0]}`; };
const byKey = new Map([...display].map(([d, name]) => [nameKey(name), slug(d)]));
const players = folders.map((d) => ({ id: slug(d), name: display.get(d), sort: slug(d), champ: CHAMPIONS.indexOf(d) + 1 })).sort((a, b) => a.sort.localeCompare(b.sort)).map(({ sort, ...p }) => p);

const wikiKey = (moves) => moves.split(' ').slice(0, 30).join(' ').replace(/[+#]/g, '');
const wikiByKey = new Map(WIKI.map((w) => [wikiKey(w.moves), w.id]));
const used = new Set();
const index = [], chunks = [];
list.forEach((g, i) => {
  const { fm, sans } = g, evs = cache[sans.join(' ')], fens = fensOf(sans), c = new Chess();
  const ev = evs.map((lines, k) => {
    const final = k === sans.length, top = lines[0];
    const cp = Math.max(-1000, Math.min(1000, top ? top.cp : (final && g.mate ? -10000 : 0)));
    return Math.round((fens[k].split(' ')[1] === 'w' ? cp : -cp) / 10) / 10;
  });
  const uci = sans.map((s) => { const m = c.move(s); return m.from + m.to + (m.promotion || ''); });
  const moments = sans.map((s, k) => ({ ply: k + 1, swing: (ev[k + 1] - ev[k]) * (k % 2 ? -1 : 1), before: ev[k], after: ev[k + 1] }))
    .filter((m) => Math.abs(m.swing) >= 1.5).sort((a, b) => Math.abs(b.swing) - Math.abs(a.swing)).slice(0, 4).sort((a, b) => a.ply - b.ply).map(({ ply, before, after }) => ({ ply, before, after }));
  const win = fm.risultato === '1-0' ? 'w' : fm.risultato === '0-1' ? 'b' : null;
  const quiz = [];
  if (win) sans.forEach((s, k) => {
    const l = evs[k];
    if ((k % 2 === 0) !== (win === 'w') || k < 8 || !l[0] || !l[1] || l[0].uci !== uci[k] || l[0].cp - l[1].cp < 80) return;
    quiz.push({ ply: k + 1, fen: fens[k], good: [uci[k]], san: s, gap: l[0].cp - l[1].cp });
  });
  const id = 'f' + String(g.n).padStart(3, '0'), chunk = Math.floor(i / 25);
  const wiki = wikiByKey.get(wikiKey(sans.join(' '))); if (wiki) used.add(wiki);
  const white = nice(fm.bianco), black = nice(fm.nero);
  index.push({ id, p: slug(g.folder), white, black, wp: byKey.get(nameKey(white)) || '', bp: byKey.get(nameKey(black)) || '', year: +fm.anno || null, event: fm.evento, site: fm.luogo, result: fm.risultato,
    opIt: fm.apertura, opEn: openingEn(sans, fm.eco), eco: fm.eco, level: sans.length <= 50 ? 1 : sans.length <= 90 ? 2 : 3, plies: sans.length, chunk, ...(wiki ? { wiki } : {}) });
  (chunks[chunk] ||= {})[id] = { context: g.context, lessons: g.lessons, moves: sans.join(' '), comments: g.comments, evals: ev, moments,
    quiz: quiz.sort((a, b) => b.gap - a.gap).slice(0, 4).sort((a, b) => a.ply - b.ply).map(({ gap, ...q }) => q) };
});
// le partite di Wikipedia che la raccolta non ha: restano, sotto il giocatore che vi compare
const extra = WIKI.filter((w) => !used.has(w.id)).map((w) => {
  const sides = [w.white, w.black], order = w.result === '0-1' ? sides.reverse() : sides;
  const p = order.map((n) => byKey.get(nameKey(n === 'Bobby Fischer' ? 'Robert Fischer' : n))).find(Boolean) || '';
  return { wiki: w.id, p, wp: byKey.get(nameKey(w.white)) || '', bp: byKey.get(nameKey(w.black)) || '' };
});

const dir = path.join(root, 'extension/data/famous');
rmSync(dir, { recursive: true, force: true }); mkdirSync(dir, { recursive: true });
const HEAD = '// GENERATO da scripts/build-famous.mjs: non modificare a mano.\n';
writeFileSync(path.join(dir, 'index.js'), `${HEAD}// Mosse: PGN Mentor (pgnmentor.com). Contesto, commenti e lezioni: testi originali della raccolta, in italiano.\nexport const PLAYERS = ${JSON.stringify(players)};\nexport const FAMOUS = ${JSON.stringify(index)};\nexport const EXTRA = ${JSON.stringify(extra)};\n`);
chunks.forEach((c, i) => writeFileSync(path.join(dir, `c${i}.js`), `${HEAD}export default ${JSON.stringify(c)};\n`));
console.log(`${index.length} partite, ${players.length} giocatori, ${chunks.length} file; quiz ${chunks.reduce((s, c) => s + Object.values(c).reduce((t, g) => t + g.quiz.length, 0), 0)}; già su Wikipedia ${used.size}, solo Wikipedia ${extra.length}`);
console.log('senza giocatore:', extra.filter((x) => !x.p).map((x) => x.wiki).join(' '));
console.log(players.map((p) => p.name).join('; '));
