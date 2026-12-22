// Genera le pagine del sito (docs/) in italiano e inglese: home, aperture, schermate.
// Testi in scripts/site-text.json; le aperture vengono dalle guide dell'app (extension/data/guides.js).
//   node scripts/build-site.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { GUIDES } from '../extension/data/guides.js';
import { Chess } from '../extension/lib/chess.js';
import { supportUrl } from '../extension/config.js';

/** Indirizzo della scheda sul Chrome Web Store: vuoto finché non è pubblicata (il pulsante dice «In arrivo»). */
export const STORE_URL = '';

const SITE = 'https://magagna999.github.io/ChessKing/';
const SOURCE = 'https://github.com/Magagna999/ChessKing';   // la licenza GPL richiede che il sorgente resti raggiungibile
const TEXT = JSON.parse(readFileSync(new URL('./site-text.json', import.meta.url), 'utf8'));
const PAGES = { it: { home: 'index.html', openings: 'aperture.html', shots: 'schermate.html', privacy: 'privacy.html' }, en: { home: 'en.html', openings: 'openings.html', shots: 'screenshots.html', privacy: 'privacy-en.html' } };
const L = {
  it: {
    other: 'English', skip: 'Vai al contenuto', allOpenings: 'Le 30 aperture', top: 'Torna su', coffee: 'Offrimi un caffè', source: 'Codice sorgente (GPL-3.0)',
    titles: { home: 'ChessKing – Analisi e scouting scacchi', openings: 'Le aperture in ChessKing', shots: 'ChessKing – Schermate' },
    desc: { home: 'Estensione per Chrome: analisi post-partita con Stockfish, scouting dell’avversario, progressi, allenamento e aperture. Solo partite terminate.', openings: 'Le 30 aperture con guida e lezione disponibili in ChessKing, con la posizione di ciascuna.', shots: 'Come si presenta ChessKing: analisi, scouting, progressi, studio.' },
    op: { h: 'Le aperture', lead: 'Trenta aperture con guida breve, lezione e puzzle. In più, nel database sono incluse 3865 aperture e varianti, consultabili anche senza connessione.', w: 'Per il Bianco', b: 'Per il Nero', lv: ['Principiante', 'Intermedio', 'Avanzato'], board: 'Posizione di partenza di' },
    sh: { h: 'Schermate', lead: 'Il pannello laterale, scheda per scheda. I nomi e le partite mostrati sono dati di esempio.', items: [['app-analisi', 'Analisi', 'Frecce, valutazione e precisione dei due giocatori.'], ['app-partita-2', 'Mosse migliori', 'Le tre mosse migliori e gli errori principali.'], ['app-avversario', 'Avversario', 'Profilo, forma recente e consigli.'], ['app-progressi', 'Progressi', 'Precisione nel tempo e cosa si ripete.'], ['app-aperture', 'Aperture', 'Ogni apertura con la sua guida.'], ['app-gruppi', 'Varianti', 'Varianti raggruppate, con ricerca.'], ['app-partite', 'Partite celebri', 'Da rigiocare mossa per mossa.'], ['app-matti', 'Matti', 'Schemi ed esercizi «matto in 1».'], ['app-finali', 'Finali', 'Verdetto controllato sulle tablebase.'], ['app-studio', 'Tattica', 'Trova la mossa, poi leggi la spiegazione.'], ['app-fonti', 'Fonte delle partite', 'chess.com, Lichess o un PGN incollato.']] },
  },
  en: {
    other: 'Italiano', skip: 'Skip to content', allOpenings: 'The 30 openings', top: 'Back to top', coffee: 'Buy me a coffee', source: 'Source code (GPL-3.0)',
    titles: { home: 'ChessKing – Chess analysis & scouting', openings: 'Openings in ChessKing', shots: 'ChessKing – Screenshots' },
    desc: { home: 'Chrome extension: post-game Stockfish analysis, opponent scouting, progress, training and openings. Finished games only.', openings: 'The 30 openings with a guide and a lesson in ChessKing, each with its position.', shots: 'What ChessKing looks like: analysis, scouting, progress, study.' },
    op: { h: 'Openings', lead: 'Thirty openings with a short guide, a lesson and puzzles. The included database also has 3,865 openings and variations, available offline.', w: 'For White', b: 'For Black', lv: ['Beginner', 'Intermediate', 'Advanced'], board: 'Starting position of' },
    sh: { h: 'Screenshots', lead: 'The side panel, tab by tab. Names and games shown are sample data.', items: [['app-analisi', 'Analysis', 'Arrows, evaluation and accuracy for both players.'], ['app-partita-2', 'Best moves', 'The three best moves and the main mistakes.'], ['app-avversario', 'Opponent', 'Profile, recent form and tips.'], ['app-progressi', 'Progress', 'Accuracy over time and what keeps happening.'], ['app-aperture', 'Openings', 'Each opening with its guide.'], ['app-gruppi', 'Variations', 'Grouped variations, with search.'], ['app-partite', 'Famous games', 'Replay them move by move.'], ['app-matti', 'Mates', 'Patterns and “mate in 1” exercises.'], ['app-finali', 'Endings', 'Verdicts checked against tablebases.'], ['app-studio', 'Tactics', 'Find the move, then read why.'], ['app-fonti', 'Game source', 'chess.com, Lichess or a pasted PGN.']] },
  },
};
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const other = (lang) => (lang === 'it' ? 'en' : 'it');
const href = (lang, key) => (key === 'home' && lang === 'it' ? './' : PAGES[lang][key]);
const url = (lang, key) => SITE + (key === 'home' && lang === 'it' ? '' : PAGES[lang][key]);

function shell(lang, key, body) {
  const t = L[lang], o = other(lang), coffee = supportUrl(), nav = TEXT[lang].nav;
  const links = ['home', 'openings', 'shots'].map((k, i) => `<a href="${href(lang, k)}"${k === key ? ' aria-current="page"' : ''}>${nav[i]}</a>`).join('');
  return `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(t.titles[key])}</title><meta name="description" content="${esc(t.desc[key])}"><link rel="canonical" href="${url(lang, key)}"><link rel="alternate" hreflang="it" href="${url('it', key)}"><link rel="alternate" hreflang="en" href="${url('en', key)}"><meta property="og:type" content="website"><meta property="og:title" content="${esc(t.titles[key])}"><meta property="og:description" content="${esc(t.desc[key])}"><meta property="og:image" content="${SITE}img/${lang === 'en' ? 'en-' : ''}1-analisi.png">
<link rel="icon" href="img/logo.png"><link rel="stylesheet" href="site.css"></head><body>
<div class="wrap">
<a class="skip" href="#main">${t.skip}</a>
<header class="top"><img src="img/logo.png" alt=""><b>ChessKing</b><nav>${links}<a href="${href(o, key)}" hreflang="${o}">${t.other}</a></nav></header>
<main id="main">
${body}
</main>
<footer>${coffee ? `<a class="coffee" href="${coffee}">☕ ${t.coffee}</a> · ` : ''}${TEXT[lang].foot} <a href="${PAGES[lang].privacy}">Privacy</a> · <a href="${SOURCE}">${t.source}</a></footer>
</div></body></html>
`;
}

const img = (lang, name, alt, lazy) => `<img src="img/${lang === 'en' ? 'en-' : ''}${name}.png" alt="${esc(alt)}" width="440" height="${{ 'app-analisi': 754, 'app-partita-2': 712 }[name] || 800}"${lazy ? ' loading="lazy"' : ''}>`;
const phone = (lang, name, alt, lazy = true) => `<div class="phone">${img(lang, name, alt, lazy)}</div>`;
const cta = (lang) => (STORE_URL ? `<a class="btn" href="${STORE_URL}">${TEXT[lang].add}</a><a class="btn alt" href="${PAGES[lang].shots}">${TEXT[lang].see}</a>` : `<a class="btn" href="${PAGES[lang].shots}">${TEXT[lang].see}</a><a class="btn alt" href="${PAGES[lang].openings}">${L[lang].allOpenings}</a>`);

function home(lang) {
  const t = TEXT[lang], a = t.alt, coffee = supportUrl();
  const feature = (f, name, alt, flip, more = '') => `<section class="feature${flip ? ' flip' : ''}"><div><p class="kick">${f[0]}</p><h2>${f[1]}</h2><p class="lead">${f[2]}</p><ul>${f[3].map(([x, y]) => `<li><b>${x}</b>: ${y}</li>`).join('')}</ul>${more}</div>${phone(lang, name, alt)}</section>`;
  const link = (key, text) => `<p><a class="more" href="${PAGES[lang][key]}">${text} →</a></p>`;
  return shell(lang, 'home', `<section class="hero"><div><p class="pill">${t.pill}</p><h1>${t.h1}</h1><p class="lead">${t.lead}</p>
${cta(lang)}<p class="small">${STORE_URL ? '' : `<span class="soon">${t.soon}</span> `}${t.note}</p></div>
${phone(lang, 'app-analisi', a[0], false)}</section>
<div class="fair"><span class="ico" aria-hidden="true">🤝</span><p><b>${t.fairt}</b> ${t.fair}</p></div>
<ul class="stats">${t.stats.map(([n, s]) => `<li><b>${n}</b>${s}</li>`).join('')}</ul>
${feature(t.rev, 'app-partita-2', L[lang].sh.items[1][2], false)}
${feature(t.feats[0], 'app-avversario', a[1], true)}
${feature(t.feats[1], 'app-progressi', a[2], false, link('shots', t.see))}
${feature(t.feats[2], 'app-studio', a[3], true, link('openings', L[lang].allOpenings))}
<section class="block"><h2>${t.more}</h2><div class="grid">${t.cards.map(([i, h, d]) => `<div class="card"><span class="ico" aria-hidden="true">${i}</span><h3>${h}</h3><p>${d}</p></div>`).join('')}</div></section>
<section class="block" id="install"><h2>${t.inst}</h2><ol class="steps">${t.steps.map((s) => `<li>${s}</li>`).join('')}</ol></section>
<section class="support"${coffee ? '' : ' hidden'}><h2>${t.supt}</h2><p>${t.sup}</p><a class="btn" href="${coffee}">☕ ${L[lang].coffee}</a></section>`);
}

// Scacchiera dopo le mosse della linea principale (vista dal lato di chi gioca quell'apertura).
function board(g, label) {
  const c = new Chess();
  for (const san of g.key.split(' ')) c.move(san);
  const rows = c.board(), cells = [];
  for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) {
    const [y, x] = g.side === 'w' ? [r, f] : [7 - r, 7 - f], p = rows[y][x];
    cells.push(`<i class="${(y + x) % 2 ? 'd' : 'l'}">${p ? `<img src="pieces/${p.color}${p.type}.svg" alt="" loading="lazy">` : ''}</i>`);
  }
  return `<div class="board" role="img" aria-label="${esc(label)}">${cells.join('')}</div>`;
}
const moves = (key) => key.split(' ').map((m, i) => (i % 2 ? m : `${i / 2 + 1}.${m}`)).join(' ');

function openings(lang) {
  const t = L[lang].op;
  const group = (side) => Object.entries(GUIDES).filter(([, g]) => g.side === side).sort((a, b) => a[1].level - b[1].level || a[0].localeCompare(b[0]));
  const section = (side) => `<section class="block" id="${side}"><h2>${t[side]}</h2><div class="ops">${group(side).map(([name, g]) => `<article class="card op">${board(g, `${t.board} ${name}`)}<div><h3>${esc(name)}</h3><p class="tag">${t.lv[g.level - 1]}</p><p class="mv">${esc(moves(g.key))}</p><p>${esc(g[lang][0])}</p></div></article>`).join('')}</div><p class="up"><a class="more" href="#main">↑ ${L[lang].top}</a></p></section>`;
  return shell(lang, 'openings', `<section class="intro"><h1>${t.h}</h1><p class="lead">${t.lead}</p><p><a class="btn alt" href="#w">${t.w} (${group('w').length})</a><a class="btn alt" href="#b">${t.b} (${group('b').length})</a></p></section>
${section('w')}
${section('b')}`);
}

function shots(lang) {
  const t = L[lang].sh;
  return shell(lang, 'shots', `<section class="intro"><h1>${t.h}</h1><p class="lead">${t.lead}</p></section>
<div class="gallery">${t.items.map(([name, title, text]) => `<figure><a class="phone" href="img/${lang === 'en' ? 'en-' : ''}${name}.png">${img(lang, name, title, true)}</a><figcaption><b>${title}</b>${text}</figcaption></figure>`).join('')}</div>`);
}

export function buildSite() {
  const out = {};
  for (const lang of ['it', 'en']) { out[PAGES[lang].home] = home(lang); out[PAGES[lang].openings] = openings(lang); out[PAGES[lang].shots] = shots(lang); }
  return out;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  for (const [f, html] of Object.entries(buildSite())) writeFileSync(new URL('../docs/' + f, import.meta.url), html);
  console.log('Sito generato:', Object.keys(buildSite()).join(', '));
}
