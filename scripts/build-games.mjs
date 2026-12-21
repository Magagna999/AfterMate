// Costruisce extension/data/games.js: partite celebri da Wikipedia (SOLO le mosse), verificate e analizzate con Stockfish.
//   node scripts/build-games.mjs [cartella-cache]
// Controlli: ogni mossa è legale, la numerazione combacia, i diagrammi della pagina (dove ci sono) coincidono con la partita,
// giocatori/apertura/ECO sono quelli dichiarati nella riga «White: … Black: … Opening: …» della pagina; il resto (evento, anno, esito)
// è ricavato dal testo introduttivo e dall'esito scritto nella pagina. Nessun commento di Wikipedia viene copiato.
import { chromium } from 'playwright';
import { writeFileSync, mkdirSync, existsSync, readFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Chess } from '../extension/lib/chess.js';
import { createBook } from '../extension/openings.js';
import { raw, movetext, verify, crossCheck } from './fetch-games.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const cache = process.argv[2] || path.join(tmpdir(), 'ck-wiki'); mkdirSync(cache, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// id, titolo della pagina, evento/luogo/data (dal testo introduttivo della pagina), esito (scritto nella pagina), perché è famosa (sintesi dei fatti della pagina)
const GAMES = [
  { id: 'immortal', white: 'Adolf Anderssen', black: 'Lionel Kieseritzky', title: 'Immortal Game', event: { it: 'Partita amichevole durante il torneo di Londra 1851', en: 'Friendly game during the London 1851 tournament' }, year: 1851, result: '1-0',
    why: { it: 'Anderssen vince sacrificando tutti i pezzi pesanti e dando matto con i soli pezzi minori. Il finale con il matto in e7 è la versione più riprodotta.', en: 'Anderssen wins by sacrificing all his major pieces and mating with minor pieces alone. The finish with mate on e7 is the version most often reproduced.' } },
  { id: 'evergreen', white: 'Adolf Anderssen', black: 'Jean Dufresne', title: 'Evergreen Game', event: { it: 'Partita probabilmente amichevole', en: 'Probably an offhand game' }, year: 1852, result: '1-0',
    why: { it: 'Una celebre vittoria di Anderssen contro Dufresne. Anderssen era considerato il miglior giocatore del mondo dopo aver vinto il torneo di Londra 1851.', en: 'A famous win by Anderssen against Dufresne. Anderssen was widely considered the best player in the world after winning the London 1851 tournament.' } },
  { id: 'century', white: 'Donald Byrne', black: 'Bobby Fischer', title: 'Game of the Century (chess)', event: { it: 'Rosenwald Memorial Tournament, Marshall Chess Club, New York (17 ottobre 1956)', en: 'Rosenwald Memorial Tournament, Marshall Chess Club, New York (17 October 1956)' }, year: 1956, result: '0-1',
    why: { it: 'Fischer, tredicenne, batte Donald Byrne. Hans Kmoch la chiamò «la partita del secolo»: un capolavoro di combinazioni di un ragazzo contro un avversario temibile.', en: 'Fischer, aged 13, beats Donald Byrne. Hans Kmoch called it “The Game of the Century”: a masterpiece of combination play by a boy against a formidable opponent.' } },
  { id: 'kasparov-immortal', white: 'Garry Kasparov', black: 'Veselin Topalov', title: "Kasparov's Immortal", event: { it: 'Torneo Hoogovens, Wijk aan Zee', en: 'Hoogovens tournament, Wijk aan Zee' }, year: 1999, result: '1-0',
    why: { it: 'Considerato uno dei capolavori di Kasparov; Topalov abbandona dopo una lunga serie di sacrifici e di attacco al re.', en: 'Regarded as one of Kasparov’s masterpieces; Topalov resigned after a long series of sacrifices and a king hunt.' } },
  { id: 'anand-immortal', white: 'Levon Aronian', black: 'Viswanathan Anand', title: "Anand's Immortal", event: { it: 'Tata Steel Chess Tournament, turno 4', en: 'Tata Steel Chess Tournament, round 4' }, year: 2013, result: '0-1',
    why: { it: 'Considerata uno dei grandi capolavori di Anand, che batte Aronian con un attacco sul re bianco.', en: 'Considered one of Anand’s greatest masterpieces: he beats Aronian with an attack on the white king.' } },
  { id: 'polish-immortal', white: 'Glucksberg', black: 'Miguel Najdorf', title: 'Polish Immortal', event: { it: 'Varsavia (data incerta: le fonti indicano il 1928, il 1930 o il 1935)', en: 'Warsaw (date uncertain: sources give 1928, 1930 or 1935)' }, year: null, result: '0-1',
    why: { it: 'Najdorf, col Nero, sacrifica tutti e quattro i pezzi leggeri e vince con un matto.', en: 'Najdorf, as Black, sacrifices all four of his minor pieces and wins with a mate.' } },
  { id: 'peruvian-immortal', white: 'Esteban Canal', black: 'N.N.', title: 'Peruvian Immortal', event: { it: 'Simultanea a Budapest', en: 'Simultaneous exhibition in Budapest' }, year: 1934, result: '1-0',
    why: { it: 'In sole 14 mosse Canal sacrifica entrambe le torri e la donna e dà il matto di Boden.', en: 'In just 14 moves Canal sacrifices both rooks and his queen and delivers Boden’s mate.' } },
  { id: 'uruguayan-immortal', white: 'B. Molinari', black: 'Luis Roux Cabral', title: 'Uruguayan Immortal', event: { it: 'Campionato uruguaiano', en: 'Uruguayan Championship' }, year: 1943, result: '0-1',
    why: { it: 'Famosa per la brillante combinazione del Nero (Cabral).', en: 'Famous for Black’s (Cabral’s) brilliant combination.' } },
  { id: 'deepblue-g6', white: 'Deep Blue', black: 'Garry Kasparov', title: 'Deep Blue versus Kasparov, 1997, Game 6', event: { it: 'Rivincita Deep Blue–Kasparov, New York, partita 6 (11 maggio 1997)', en: 'Deep Blue–Kasparov rematch, New York, game 6 (11 May 1997)' }, year: 1997, result: '1-0',
    why: { it: 'L’ultima partita della rivincita: prima di essa il punteggio era 2½–2½. Deep Blue vince e conquista l’incontro.', en: 'The last game of the rematch: the score stood at 2½–2½ before it. Deep Blue wins and takes the match.' } },
  { id: 'lasker-bauer', white: 'Emanuel Lasker', black: 'Johann Bauer', title: 'Lasker versus Bauer, Amsterdam, 1889', event: { it: 'Amsterdam', en: 'Amsterdam' }, year: 1889, result: '1-0',
    why: { it: 'Lasker sacrifica entrambi gli alfieri per eliminare i pedoni davanti al re avversario, vincendo materiale e partita. Lo stesso schema è tornato in molte partite successive.', en: 'Lasker sacrifices both bishops to strip away the pawn cover around the enemy king, winning material and the game. The same pattern has recurred in many later games.' } },
  { id: 'levitsky-marshall', white: 'Stepan Levitsky', black: 'Frank Marshall', title: 'Levitsky versus Marshall', event: { it: 'Torneo dei maestri del Congresso DSB, Breslavia (20 luglio 1912)', en: 'Masters tournament of the DSB Congress, Breslau (20 July 1912)' }, year: 1912, result: '0-1',
    why: { it: 'Detta «la partita delle monete d’oro». È famosa per la mossa vincente 23...Qg3!!: la donna è attaccabile in tre modi, ma il Bianco non ha difesa e abbandona.', en: 'Known as the “Gold Coins Game”. Famous for the winning move 23...Qg3!!: the queen can be captured in three ways, yet White has no defence and resigned.' } },
  { id: 'immortal-draw', white: 'Carl Hamppe', black: 'Philipp Meitner', title: 'Immortal Draw', event: { it: 'Vienna', en: 'Vienna' }, year: 1872, result: '1/2-1/2',
    why: { it: 'La variante della Partita Viennese usata fu intitolata a Hamppe e Meitner. Partita in stile romantico, con molti gambetti e sacrifici.', en: 'The Vienna Game variation it uses was named after Hamppe and Meitner. A game in the Romantic style, with many gambits and sacrifices.' } },
  { id: 'immortal-losing', white: 'Bogdan Śliwa', black: 'David Bronstein', title: 'Immortal Losing Game', event: { it: 'Gotha', en: 'Gotha' }, year: 1957, result: '1-0',
    why: { it: 'Bronstein, in posizione persa, tese una serie di trappole eleganti per tentare di vincere, ma Śliwa le evitò e vinse.', en: 'Bronstein, in a lost position, set a series of elegant traps to try to win, but Śliwa avoided them and won.' } },
  { id: 'opera', white: 'Paul Morphy', black: 'Duke of Brunswick and Count Isouard', title: 'Opera Game', event: { it: 'Partita di consultazione all’opera, Salle Ventadour, Parigi (autunno 1858)', en: 'Consultation game at the opera, Salle Ventadour, Paris (autumn 1858)' }, year: 1858, result: '1-0',
    why: { it: 'Morphy, da solo con i Bianchi, batte due dilettanti che consultano ogni mossa, in un palco durante un’opera. Sviluppo rapido, sacrifici e un sacrificio di donna portano al matto: si usa spesso per insegnare l’importanza dello sviluppo.', en: 'Morphy, alone with White, beats two amateurs who consult on every move, in a box during an opera. Rapid development, sacrifices and a queen sacrifice lead to mate: it is often used to teach the importance of development.' } },
  { id: 'rotlewi-rubinstein', white: 'Gersz Rotlewi', black: 'Akiba Rubinstein', title: 'Rotlewi versus Rubinstein', event: { it: 'Łódź, Polonia (26 dicembre 1907)', en: 'Łódź, Poland (26 December 1907)' }, year: 1907, result: '0-1',
    why: { it: 'Rubinstein, col Nero, vince con un brillante sacrificio di donna e di torre che forza il matto. Hans Kmoch la chiamò «la partita immortale di Rubinstein»; Kasparov la definì «la sua creazione più famosa».', en: 'Rubinstein, as Black, wins with a brilliant queen and rook sacrifice that forces mate. Hans Kmoch called it “Rubinstein’s Immortal Game”; Kasparov called it “his most famous creation”.' } },
  { id: 'deepblue-1996-g1', white: 'Deep Blue', black: 'Garry Kasparov', title: 'Deep Blue versus Kasparov, 1996, Game 1', event: { it: 'Primo incontro Deep Blue–Kasparov, partita 1 (1996)', en: 'First Deep Blue–Kasparov match, game 1 (1996)' }, year: 1996, result: '1-0',
    why: { it: 'La prima volta che un computer batte un campione del mondo in carica con il tempo di riflessione normale da torneo (40 mosse in due ore).', en: 'The first time a chess-playing computer defeated a reigning world champion under normal tournament conditions (40 moves in two hours).' } },
  { id: 'carlsen-nepomniachtchi-g6', white: 'Magnus Carlsen', black: 'Ian Nepomniachtchi', title: 'Carlsen versus Nepomniachtchi, World Chess Championship 2021, Game 6', event: { it: 'Campionato del mondo 2021, partita 6', en: 'World Chess Championship 2021, game 6' }, year: 2021, result: '1-0',
    why: { it: 'Carlsen vince dopo 136 mosse: è la partita più lunga mai giocata in un campionato del mondo. Nepomniachtchi abbandona dopo 136.Ng7.', en: 'Carlsen wins after 136 moves, the longest game ever played in a World Championship match. Nepomniachtchi resigned after 136.Ng7.' } },
  { id: 'kasparov-world', white: 'Garry Kasparov', black: 'The World Team', title: 'Kasparov versus the World', event: { it: 'Partita di consultazione su Internet (giugno–ottobre 1999)', en: 'Internet consultation game (June–October 1999)' }, year: 1999, result: '1-0',
    why: { it: 'Kasparov, con i Bianchi, gioca contro il «Mondo»: migliaia di persone votavano ogni mossa dei Neri. Dopo 62 mosse in quattro mesi Kasparov vince; scrisse di non aver mai dedicato a una partita tanta fatica.', en: 'Kasparov, as White, plays against “the World”: thousands of people voted on each of Black’s moves. After 62 moves over four months Kasparov won; he wrote that he had never put as much effort into any other game.' } },
];
const clean = (s) => s.replace(/\{\{[^{}]*\}\}/g, '').replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g, '$1').replace(/'''?/g, '').replace(/\s+/g, ' ').trim();
// la riga «White: … Black: …» della pagina serve da controllo: il cognome di ciascun giocatore deve comparirvi (se la riga c'è)
const headerLine = (wiki) => clean((wiki.split('\n').find((l) => /White[^:]*:/.test(l) && /Black\s*:/.test(l)) || '').replace(/\{\{pad\|\d+\}\}/g, ' | '));
const book = createBook((await import('../extension/data/openings.js')).OPENINGS);

const out = [];
for (const g of GAMES) {
  const f = path.join(cache, g.id + '.txt');
  if (!existsSync(f)) { writeFileSync(f, await raw(g.title)); await sleep(2500); }
  const w = readFileSync(f, 'utf8'), mv = movetext(w), v = verify(mv), hl = headerLine(w), x = crossCheck(mv, w);
  const problems = [];
  if (mv.error) problems.push(mv.error); if (!v.ok) problems.push(`mossa illegale ${v.at}`);
  const sur = (n) => n.split(' ').pop().replace(/[.]/g, '');
  if (hl && g.black !== 'N.N.' && !(hl.includes(sur(g.white)) && hl.includes(sur(g.black)))) problems.push(`giocatori diversi dalla pagina: «${hl.slice(0, 80)}»`);
  if (x.total && x.hit === 0) problems.push('diagrammi non corrispondenti');
  const row = book.identify(mv);
  console.log(problems.length ? '✘' : '✔', g.id.padEnd(20), `${String(v.plies).padStart(3)} semi-mosse`, `${g.white} – ${g.black}`, row ? `· ${row.eco} ${row.name}` : '', `· diagrammi ${x.hit}/${x.total}`, problems.join('; '));
  if (problems.length) continue;
  out.push({ ...g, opening: row ? row.name : '', eco: row ? row.eco : '', moves: mv, plies: v.plies, mate: v.mate });
}

// analisi con Stockfish (lo stesso motore dell'estensione, in Chromium)
const ext = path.join(root, 'extension');
const ctx = await chromium.launchPersistentContext(mkdtempSync(path.join(tmpdir(), 'bg-')), { headless: false, args: ['--headless=new', '--no-sandbox', `--disable-extensions-except=${ext}`, `--load-extension=${ext}`] });
const sw = ctx.serviceWorkers()[0] || await ctx.waitForEvent('serviceworker'); const id = sw.url().split('/')[2];
const page = await ctx.newPage(); await page.goto(`chrome-extension://${id}/sidepanel.html`);
const fens = out.map((g) => { const c = new Chess(); const l = [c.fen()]; for (const m of g.moves) { c.move(m); l.push(c.fen()); } return l; });
const evals = await page.evaluate(async (all) => {
  const { Engine } = await import(chrome.runtime.getURL('engine.js'));
  const e = new Engine(); const res = [];
  for (const list of all) { const r = []; for (const fen of list) { const lines = await e.analyze(fen, 300); r.push(lines.map((l) => ({ cp: l.cp, uci: l.pv[0], mate: l.mate }))); } res.push(r); }
  e.destroy(); return res;
}, fens);
await ctx.close();

const games = out.map((g, gi) => {
  const c = new Chess(), uci = [], san = g.moves;
  const pos = fens[gi]; const ev = [];   // valutazione in pedoni dal punto di vista del Bianco, per ogni posizione (0..n)
  evals[gi].forEach((lines, i) => {
    const turn = pos[i].split(' ')[1], top = lines[0];
    const final = i === g.moves.length;
    let cp = top ? top.cp : (final && g.mate ? -10000 : 0);
    cp = Math.max(-1000, Math.min(1000, cp)); ev.push(Math.round((turn === 'w' ? cp : -cp) / 10) / 10);
  });
  for (const m of san) { const mv = c.move(m); uci.push(mv.from + mv.to + (mv.promotion || '')); }
  const win = g.result === '1-0' ? 'w' : g.result === '0-1' ? 'b' : null;
  // momenti critici: grandi variazioni della valutazione dovute a una mossa (dal punto di vista di chi muove)
  const moments = san.map((s, i) => { const side = i % 2 === 0 ? 1 : -1; return { ply: i + 1, san: s, swing: +((ev[i + 1] - ev[i]) * side).toFixed(1), before: ev[i], after: ev[i + 1] }; })
    .filter((m) => Math.abs(m.swing) >= 1.5).sort((a, b) => Math.abs(b.swing) - Math.abs(a.swing)).slice(0, 4).sort((a, b) => a.ply - b.ply);
  // «trova la mossa del vincitore»: la sua mossa è l'unica buona (≥ 80 cp sulla seconda) e non è nelle prime mosse
  const quiz = [];
  if (win) san.forEach((s, i) => {
    const lines = evals[gi][i]; const mine = (i % 2 === 0) === (win === 'w');
    if (!mine || i < 8 || !lines[0] || !lines[1] || lines[0].uci !== uci[i] || lines[0].cp - lines[1].cp < 80) return;
    quiz.push({ ply: i + 1, fen: pos[i], good: [uci[i]], san: s, gap: lines[0].cp - lines[1].cp });
  });
  quiz.sort((a, b) => b.gap - a.gap); const picked = quiz.slice(0, 4).sort((a, b) => a.ply - b.ply).map(({ gap, ...q }) => q);
  const level = g.plies <= 50 ? 1 : g.plies <= 90 ? 2 : 3;
  return { id: g.id, white: g.white, black: g.black, event: g.event, year: g.year, result: g.result, opening: g.opening, eco: g.eco, level, plies: g.plies, mate: g.mate,
    source: 'https://en.wikipedia.org/wiki/' + g.title.replace(/ /g, '_'), why: g.why, moves: san.join(' '), evals: ev, moments, quiz: picked };
});
writeFileSync(path.join(ext, 'data/games.js'), `// Partite celebri, GENERATE da scripts/build-games.mjs. Mosse e dati di base da Wikipedia (en.wikipedia.org, licenza CC BY-SA 4.0:
// qui sono usati solo fatti come le mosse; il testo «why» è una sintesi nostra). Verificate (legalità, numerazione, diagrammi) e analizzate con Stockfish.
// level: 1 ≤ 50 semi-mosse, 2 ≤ 90, 3 oltre (stima dalla lunghezza). evals = valutazione in pedoni (Bianco) per ogni posizione.
export const GAMES = ${JSON.stringify(games, null, 1)};
`);
console.log(`\nScritte ${games.length} partite, ${games.reduce((s, g) => s + g.quiz.length, 0)} quiz, ${games.reduce((s, g) => s + g.moments.length, 0)} momenti critici.`);
