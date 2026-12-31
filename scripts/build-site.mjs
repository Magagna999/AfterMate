// Genera le pagine del sito (docs/) in italiano e inglese: home, aperture, schermate.
// Testi in scripts/site-text.json; le aperture vengono dalle guide dell'app (extension/data/guides.js).
//   node scripts/build-site.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { GUIDES, FAMOUS } from '../extension/data/guides.js';
import { LESSONS } from '../extension/data/lessons.js';
import { PUZZLES } from '../extension/data/puzzles.js';
import { DEEPDIVES } from '../extension/data/deepdives.js';
import { DEEPNOTES } from '../extension/data/deepnotes.js';
import { FINDMOVE } from '../extension/data/findmove.js';
import { TRAPS } from '../extension/data/traps.js';
import { Chess } from '../extension/lib/chess.js';
import { supportUrl } from '../extension/config.js';
import { noteText } from '../extension/movenote.js';

/** Indirizzo della scheda sul Chrome Web Store: vuoto finché non è pubblicata (il pulsante dice «In arrivo»). */
export const STORE_URL = '';

const SITE = 'https://magagna999.github.io/AfterMate/';
const SOURCE = 'https://github.com/Magagna999/AfterMate';   // la licenza GPL richiede che il sorgente resti raggiungibile
const TEXT = JSON.parse(readFileSync(new URL('./site-text.json', import.meta.url), 'utf8'));
const PAGES = { it: { home: 'index.html', openings: 'aperture.html', shots: 'schermate.html', deep: 'approfondimenti.html', caro: 'approfondimenti-caro-kann.html', ital: 'approfondimenti-italiana.html', sici: 'approfondimenti-siciliana.html', gamb: 'approfondimenti-gambetto-donna.html', fran: 'approfondimenti-francese.html', lond: 'approfondimenti-londra.html', kind: 'approfondimenti-est-indiana.html', scan: 'approfondimenti-scandinava.html', scot: 'approfondimenti-scozzese.html', slav: 'approfondimenti-slava.html', nimzo: 'approfondimenti-nimzo-indiana.html', grun: 'approfondimenti-grunfeld.html', engl: 'approfondimenti-inglese.html', kgam: 'approfondimenti-gambetto-di-re.html', pirc: 'approfondimenti-pirc.html', vienn: 'approfondimenti-viennese.html', bishp: 'approfondimenti-apertura-dalfiere.html', petr: 'approfondimenti-petrov.html', phil: 'approfondimenti-philidor.html', knight: 'approfondimenti-quattro-cavalli.html', alekh: 'approfondimenti-alekhine.html', dutch: 'approfondimenti-olandese.html', benoni: 'approfondimenti-benoni.html', qindian: 'approfondimenti-est-di-donna.html', semislav: 'approfondimenti-semi-slava.html', catalan: 'approfondimenti-catalana.html', reti: 'approfondimenti-reti.html', moderna: 'approfondimenti-moderna.html', bogo: 'approfondimenti-bogo-indiana.html', privacy: 'privacy.html' }, en: { home: 'en.html', openings: 'openings.html', shots: 'screenshots.html', deep: 'deep-dives.html', caro: 'deep-dives-caro-kann.html', ital: 'deep-dives-italian.html', sici: 'deep-dives-sicilian.html', gamb: 'deep-dives-queens-gambit.html', fran: 'deep-dives-french.html', lond: 'deep-dives-london.html', kind: 'deep-dives-kings-indian.html', scan: 'deep-dives-scandinavian.html', scot: 'deep-dives-scotch.html', slav: 'deep-dives-slav.html', nimzo: 'deep-dives-nimzo-indian.html', grun: 'deep-dives-grunfeld.html', engl: 'deep-dives-english.html', kgam: 'deep-dives-kings-gambit.html', pirc: 'deep-dives-pirc.html', vienn: 'deep-dives-vienna.html', bishp: 'deep-dives-bishops-opening.html', petr: 'deep-dives-petrov.html', phil: 'deep-dives-philidor.html', knight: 'deep-dives-four-knights.html', alekh: 'deep-dives-alekhine.html', dutch: 'deep-dives-dutch.html', benoni: 'deep-dives-benoni.html', qindian: 'deep-dives-queens-indian.html', semislav: 'deep-dives-semi-slav.html', catalan: 'deep-dives-catalan.html', reti: 'deep-dives-reti.html', moderna: 'deep-dives-modern.html', bogo: 'deep-dives-bogo-indian.html', privacy: 'privacy-en.html' } };
const L = {
  it: {
    other: 'English', skip: 'Vai al contenuto', allOpenings: 'Le 30 aperture', top: 'Torna su', coffee: 'Offrimi un caffè', source: 'Codice sorgente (GPL-3.0)',
    titles: { home: 'AfterMate – Analisi e scouting scacchi', openings: 'Le aperture in AfterMate', shots: 'AfterMate – Schermate' },
    desc: { home: 'Estensione per Chrome: analisi post-partita con Stockfish, scouting dell’avversario, progressi, allenamento e aperture. Solo partite terminate.', openings: 'Le 30 aperture con guida e lezione disponibili in AfterMate, con la posizione di ciascuna.', shots: 'Come si presenta AfterMate: analisi, scouting, progressi, studio.' },
    op: { h: 'Le aperture', lead: 'Trenta aperture con guida breve, lezione e puzzle. In più, nel database sono incluse 3865 aperture e varianti, consultabili anche senza connessione.', w: 'Per il Bianco', b: 'Per il Nero', famous: 'Le più famose', famousNote: 'Una nostra selezione indicativa. Sono ripetute più sotto, divise per colore e livello.', deepLink: 'Approfondimento interattivo', lv: ['Principiante', 'Intermedio', 'Avanzato'], board: 'Posizione di partenza di' },
    dd: { nav: 'Approfondimenti', title: 'AfterMate – La Spagnola: approfondimento ed esercizi', desc: 'La Spagnola (Ruy Lopez): varianti spiegate, scacchiere interattive ed esercizi.', h: 'La Spagnola (Ruy Lopez)', lead: 'Apri una variante, guarda le mosse una alla volta, leggi sotto la scacchiera il perché di ciascuna, poi premi «Prova tu» e giocale sulla scacchiera: tocca il pezzo e poi la casa di arrivo.', idea: ['L’idea', 'Il piano', 'Da evitare'],  gamb: { title: 'AfterMate – Il Gambetto di Donna: approfondimento ed esercizi', desc: 'Il Gambetto di Donna: varianti spiegate, scacchiere interattive ed esercizi.', h: 'Il Gambetto di Donna' }, lond: { title: 'AfterMate – Il Sistema di Londra: approfondimento ed esercizi', desc: 'Il Sistema di Londra: varianti spiegate, scacchiere interattive ed esercizi.', h: 'Il Sistema di Londra' }, kind: { title: 'AfterMate – La Difesa Est-Indiana: approfondimento ed esercizi', desc: 'La Difesa Est-Indiana: varianti spiegate, scacchiere interattive ed esercizi.', h: 'La Difesa Est-Indiana' }, scan: { title: 'AfterMate – La Difesa Scandinava: approfondimento ed esercizi', desc: 'La Difesa Scandinava: varianti spiegate, scacchiere interattive ed esercizi.', h: 'La Difesa Scandinava' }, scot: { title: 'AfterMate – La Partita Scozzese: approfondimento ed esercizi', desc: 'La Partita Scozzese: varianti spiegate, scacchiere interattive ed esercizi.', h: 'La Partita Scozzese' }, slav: { title: 'AfterMate – La Difesa Slava: approfondimento ed esercizi', desc: 'La Difesa Slava: varianti spiegate, scacchiere interattive ed esercizi.', h: 'La Difesa Slava' }, nimzo: { title: 'AfterMate – La Difesa Nimzo-Indiana: approfondimento ed esercizi', desc: 'La Difesa Nimzo-Indiana: varianti spiegate, scacchiere interattive ed esercizi.', h: 'La Difesa Nimzo-Indiana' }, grun: { title: 'AfterMate – La Difesa Grünfeld: approfondimento ed esercizi', desc: 'La Difesa Grünfeld: varianti spiegate, scacchiere interattive ed esercizi.', h: 'La Difesa Grünfeld' }, engl: { title: 'AfterMate – L\'Apertura Inglese: approfondimento ed esercizi', desc: 'L\'Apertura Inglese: varianti spiegate, scacchiere interattive ed esercizi.', h: 'L\'Apertura Inglese' }, kgam: { title: 'AfterMate – Il Gambetto di Re: approfondimento ed esercizi', desc: 'Il Gambetto di Re: varianti spiegate, scacchiere interattive ed esercizi.', h: 'Il Gambetto di Re' }, pirc: { title: 'AfterMate – La Difesa Pirc: approfondimento ed esercizi', desc: 'La Difesa Pirc: varianti spiegate, scacchiere interattive ed esercizi.', h: 'La Difesa Pirc' }, vienn: { title: 'AfterMate – La Partita Viennese: approfondimento ed esercizi', desc: 'La Partita Viennese: varianti spiegate, scacchiere interattive ed esercizi.', h: 'La Partita Viennese' }, bishp: { title: 'AfterMate – L\'Apertura d\'Alfiere: approfondimento ed esercizi', desc: 'L\'Apertura d\'Alfiere: varianti spiegate, scacchiere interattive ed esercizi.', h: 'L\'Apertura d\'Alfiere' }, petr: { title: 'AfterMate – La Difesa Petrov: approfondimento ed esercizi', desc: 'La Difesa Petrov: varianti spiegate, scacchiere interattive ed esercizi.', h: 'La Difesa Petrov' }, phil: { title: 'AfterMate – La Difesa Philidor: approfondimento ed esercizi', desc: 'La Difesa Philidor: varianti spiegate, scacchiere interattive ed esercizi.', h: 'La Difesa Philidor' }, knight: { title: 'AfterMate – La Partita dei Quattro Cavalli: approfondimento ed esercizi', desc: 'La Partita dei Quattro Cavalli: varianti spiegate, scacchiere interattive ed esercizi.', h: 'La Partita dei Quattro Cavalli' }, alekh: { title: 'AfterMate – La Difesa Alekhine: approfondimento ed esercizi', desc: 'La Difesa Alekhine: varianti spiegate, scacchiere interattive ed esercizi.', h: 'La Difesa Alekhine' }, dutch: { title: 'AfterMate – La Difesa Olandese: approfondimento ed esercizi', desc: 'La Difesa Olandese: varianti spiegate, scacchiere interattive ed esercizi.', h: 'La Difesa Olandese' }, benoni: { title: 'AfterMate – La Difesa Benoni: approfondimento ed esercizi', desc: 'La Difesa Benoni: varianti spiegate, scacchiere interattive ed esercizi.', h: 'La Difesa Benoni' }, qindian: { title: 'AfterMate – La Difesa Est di Donna: approfondimento ed esercizi', desc: 'La Difesa Est di Donna: varianti spiegate, scacchiere interattive ed esercizi.', h: 'La Difesa Est di Donna' }, semislav: { title: 'AfterMate – La Difesa Semi-Slava: approfondimento ed esercizi', desc: 'La Difesa Semi-Slava: varianti spiegate, scacchiere interattive ed esercizi.', h: 'La Difesa Semi-Slava' }, catalan: { title: 'AfterMate – L\'Apertura Catalana: approfondimento ed esercizi', desc: 'L\'Apertura Catalana: varianti spiegate, scacchiere interattive ed esercizi.', h: 'L\'Apertura Catalana' }, reti: { title: 'AfterMate – L\'Apertura Réti: approfondimento ed esercizi', desc: 'L\'Apertura Réti: varianti spiegate, scacchiere interattive ed esercizi.', h: 'L\'Apertura Réti' }, moderna: { title: 'AfterMate – La Difesa Moderna: approfondimento ed esercizi', desc: 'La Difesa Moderna: varianti spiegate, scacchiere interattive ed esercizi.', h: 'La Difesa Moderna' }, bogo: { title: 'AfterMate – La Difesa Bogo-Indiana: approfondimento ed esercizi', desc: 'La Difesa Bogo-Indiana: varianti spiegate, scacchiere interattive ed esercizi.', h: 'La Difesa Bogo-Indiana' }, fran: { title: 'AfterMate – La Difesa Francese: approfondimento ed esercizi', desc: 'La Difesa Francese: varianti spiegate, scacchiere interattive ed esercizi.', h: 'La Difesa Francese' }, sici: { title: 'AfterMate – La Difesa Siciliana: approfondimento ed esercizi', desc: 'La Difesa Siciliana: varianti spiegate, scacchiere interattive ed esercizi.', h: 'La Difesa Siciliana' }, ital: { title: 'AfterMate – La Partita Italiana: approfondimento ed esercizi', desc: 'La Partita Italiana: varianti spiegate, scacchiere interattive ed esercizi.', h: 'La Partita Italiana' }, caro: { title: 'AfterMate – Caro-Kann: approfondimento ed esercizi', desc: 'La difesa Caro-Kann: varianti spiegate mossa per mossa, scacchiere interattive ed esercizi.', h: 'La difesa Caro-Kann' }, models: ['Partite modello', 'Mosse da'], story: ['Storia', 'Un po’ di storia', 'Notizie storiche riscritte da'], whys: 'Il perché di ogni mossa', plan: ['Piano del Bianco', 'Piano del Nero', 'Attenzione'], traps: 'Trappole', trapH: 'Punisci l’errore', trapLead: 'L’avversario ha appena sbagliato: premi «Prova tu» e gioca la punizione.', findH: 'Trova la mossa nelle partite', findLead: 'Posizioni prese dalle partite modello: la mossa giocata è nettamente la migliore. Premi «Prova tu».', findMove: 'mossa', findW: 'tocca al Bianco', findB: 'tocca al Nero', findWrong: 'Non è la mossa giusta, riprova (▶ la mostra).', puz: 'Le mosse chiave dell’apertura', pickH: 'Scegli un’altra apertura', jump: ['In questa pagina', 'Varianti', 'Partite'], puzName: 'Esercizio', nojs: 'Per giocare sulla scacchiera serve JavaScript.', js: { try: 'Prova tu', turn: 'Tocca a te.', wrong: 'Non è la mossa della lezione, riprova (▶ la mostra).', done: 'Completato. Ben fatto!', also: 'Buona anche questa. La lezione gioca', start: 'Torna all’inizio', prev: 'Mossa precedente', next: 'Mossa successiva', w: 'bianco', b: 'nero', pieces: { p: 'pedone', n: 'cavallo', b: 'alfiere', r: 'torre', q: 'donna', k: 're' } } },
    sh: { h: 'Schermate', lead: 'Il pannello laterale, scheda per scheda. I nomi e le partite mostrati sono dati di esempio.', items: [['app-analisi', 'Analisi', 'Frecce, valutazione e precisione dei due giocatori.'], ['app-partita-2', 'Mosse migliori', 'Le tre mosse migliori e gli errori principali.'], ['app-avversario', 'Avversario', 'Profilo, forma recente e consigli.'], ['app-progressi', 'Progressi', 'Precisione nel tempo e cosa si ripete.'], ['app-aperture', 'Aperture', 'Ogni apertura con la sua guida.'], ['app-gruppi', 'Varianti', 'Varianti raggruppate, con ricerca.'], ['app-partite', 'Partite celebri', 'Da rigiocare mossa per mossa.'], ['app-matti', 'Matti', 'Schemi ed esercizi «matto in 1».'], ['app-finali', 'Finali', 'Verdetto controllato sulle tablebase.'], ['app-studio', 'Tattica', 'Trova la mossa, poi leggi la spiegazione.'], ['app-avversari', 'Avversari del computer', 'Cinque personaggi, ognuno con il suo premio.'], ['app-sfida', 'La sfida', 'Contro Bit anche pezzi e scacchiera sono in pixel.'], ['app-memoria', 'Modalità memoria', 'Pezzi invisibili o tutti uguali, e l’avversario fa domande.'], ['app-coordinate', 'Coordinate', 'Tocca la casa indicata prima che scada il tempo.'], ['app-fonti', 'Fonte delle partite', 'chess.com, Lichess o un PGN incollato.']] },
  },
  en: {
    other: 'Italiano', skip: 'Skip to content', allOpenings: 'The 30 openings', top: 'Back to top', coffee: 'Buy me a coffee', source: 'Source code (GPL-3.0)',
    titles: { home: 'AfterMate – Chess analysis & scouting', openings: 'Openings in AfterMate', shots: 'AfterMate – Screenshots' },
    desc: { home: 'Chrome extension: post-game Stockfish analysis, opponent scouting, progress, training and openings. Finished games only.', openings: 'The 30 openings with a guide and a lesson in AfterMate, each with its position.', shots: 'What AfterMate looks like: analysis, scouting, progress, study.' },
    op: { h: 'Openings', lead: 'Thirty openings with a short guide, a lesson and puzzles. The included database also has 3,865 openings and variations, available offline.', w: 'For White', b: 'For Black', famous: 'Most famous', famousNote: 'Our own indicative pick. They appear again below, by colour and level.', deepLink: 'Interactive deep dive', lv: ['Beginner', 'Intermediate', 'Advanced'], board: 'Starting position of' },
    dd: { nav: 'Deep dives', title: 'AfterMate – The Ruy Lopez: deep dive and exercises', desc: 'The Ruy Lopez: variations explained, interactive boards and exercises.', h: 'The Ruy Lopez', lead: 'Open a variation, step through the moves and read the reason for each one under the board, then press “Your turn” and play them on the board: tap the piece, then the target square.', idea: ['The idea', 'The plan', 'Watch out'], gamb: { title: "AfterMate – The Queen's Gambit: deep dive and exercises", desc: "The Queen's Gambit: variations explained, interactive boards and exercises.", h: "The Queen's Gambit" }, lond: { title: 'AfterMate – The London System: deep dive and exercises', desc: 'The London System: variations explained, interactive boards and exercises.', h: 'The London System' }, kind: { title: 'AfterMate – The King\'s Indian Defence: deep dive and exercises', desc: 'The King\'s Indian Defence: variations explained, interactive boards and exercises.', h: 'The King\'s Indian Defence' }, scan: { title: 'AfterMate – The Scandinavian Defence: deep dive and exercises', desc: 'The Scandinavian Defence: variations explained, interactive boards and exercises.', h: 'The Scandinavian Defence' }, scot: { title: 'AfterMate – The Scotch Game: deep dive and exercises', desc: 'The Scotch Game: variations explained, interactive boards and exercises.', h: 'The Scotch Game' }, slav: { title: 'AfterMate – The Slav Defence: deep dive and exercises', desc: 'The Slav Defence: variations explained, interactive boards and exercises.', h: 'The Slav Defence' }, nimzo: { title: 'AfterMate – The Nimzo-Indian Defence: deep dive and exercises', desc: 'The Nimzo-Indian Defence: variations explained, interactive boards and exercises.', h: 'The Nimzo-Indian Defence' }, grun: { title: 'AfterMate – The Grünfeld Defence: deep dive and exercises', desc: 'The Grünfeld Defence: variations explained, interactive boards and exercises.', h: 'The Grünfeld Defence' }, engl: { title: 'AfterMate – The English Opening: deep dive and exercises', desc: 'The English Opening: variations explained, interactive boards and exercises.', h: 'The English Opening' }, kgam: { title: 'AfterMate – The King\'s Gambit: deep dive and exercises', desc: 'The King\'s Gambit: variations explained, interactive boards and exercises.', h: 'The King\'s Gambit' }, pirc: { title: 'AfterMate – The Pirc Defence: deep dive and exercises', desc: 'The Pirc Defence: variations explained, interactive boards and exercises.', h: 'The Pirc Defence' }, vienn: { title: 'AfterMate – The Vienna Game: deep dive and exercises', desc: 'The Vienna Game: variations explained, interactive boards and exercises.', h: 'The Vienna Game' }, bishp: { title: 'AfterMate – The Bishop\'s Opening: deep dive and exercises', desc: 'The Bishop\'s Opening: variations explained, interactive boards and exercises.', h: 'The Bishop\'s Opening' }, petr: { title: 'AfterMate – Petrov\'s Defence: deep dive and exercises', desc: 'Petrov\'s Defence: variations explained, interactive boards and exercises.', h: 'Petrov\'s Defence' }, phil: { title: 'AfterMate – The Philidor Defence: deep dive and exercises', desc: 'The Philidor Defence: variations explained, interactive boards and exercises.', h: 'The Philidor Defence' }, knight: { title: 'AfterMate – The Four Knights Game: deep dive and exercises', desc: 'The Four Knights Game: variations explained, interactive boards and exercises.', h: 'The Four Knights Game' }, alekh: { title: 'AfterMate – Alekhine\'s Defence: deep dive and exercises', desc: 'Alekhine\'s Defence: variations explained, interactive boards and exercises.', h: 'Alekhine\'s Defence' }, dutch: { title: 'AfterMate – The Dutch Defence: deep dive and exercises', desc: 'The Dutch Defence: variations explained, interactive boards and exercises.', h: 'The Dutch Defence' }, benoni: { title: 'AfterMate – The Benoni Defence: deep dive and exercises', desc: 'The Benoni Defence: variations explained, interactive boards and exercises.', h: 'The Benoni Defence' }, qindian: { title: 'AfterMate – The Queen\'s Indian Defence: deep dive and exercises', desc: 'The Queen\'s Indian Defence: variations explained, interactive boards and exercises.', h: 'The Queen\'s Indian Defence' }, semislav: { title: 'AfterMate – The Semi-Slav Defence: deep dive and exercises', desc: 'The Semi-Slav Defence: variations explained, interactive boards and exercises.', h: 'The Semi-Slav Defence' }, catalan: { title: 'AfterMate – The Catalan Opening: deep dive and exercises', desc: 'The Catalan Opening: variations explained, interactive boards and exercises.', h: 'The Catalan Opening' }, reti: { title: 'AfterMate – The Réti Opening: deep dive and exercises', desc: 'The Réti Opening: variations explained, interactive boards and exercises.', h: 'The Réti Opening' }, moderna: { title: 'AfterMate – The Modern Defence: deep dive and exercises', desc: 'The Modern Defence: variations explained, interactive boards and exercises.', h: 'The Modern Defence' }, bogo: { title: 'AfterMate – The Bogo-Indian Defence: deep dive and exercises', desc: 'The Bogo-Indian Defence: variations explained, interactive boards and exercises.', h: 'The Bogo-Indian Defence' }, fran: { title: 'AfterMate – The French Defence: deep dive and exercises', desc: 'The French Defence: variations explained, interactive boards and exercises.', h: 'The French Defence' }, sici: { title: 'AfterMate – The Sicilian Defence: deep dive and exercises', desc: 'The Sicilian Defence: variations explained, interactive boards and exercises.', h: 'The Sicilian Defence' }, ital: { title: 'AfterMate – The Italian Game: deep dive and exercises', desc: 'The Italian Game: variations explained, interactive boards and exercises.', h: 'The Italian Game' }, caro: { title: 'AfterMate – The Caro-Kann: deep dive and exercises', desc: 'The Caro-Kann Defence: variations explained move by move, interactive boards and exercises.', h: 'The Caro-Kann Defence' }, models: ['Model games', 'Moves from'], story: ['History', 'A bit of history', 'Historical facts rewritten from'], whys: 'Why each move', plan: ['White’s plan', 'Black’s plan', 'Watch out'], traps: 'Traps', trapH: 'Punish the mistake', trapLead: 'Your opponent has just gone wrong: press “Your turn” and play the punishment.', findH: 'Find the move from real games', findLead: 'Positions from the model games: the move played is clearly the best. Press “Your turn”.', findMove: 'move', findW: 'White to play', findB: 'Black to play', findWrong: 'Not the right move, try again (▶ shows it).', puz: 'Key moves of the opening', pickH: 'Choose another opening', jump: ['On this page', 'Variations', 'Games'], puzName: 'Exercise', nojs: 'JavaScript is needed to play on the board.', js: { try: 'Your turn', turn: 'Your move.', wrong: 'Not the lesson move, try again (▶ shows it).', done: 'Completed. Well done!', also: 'Also good. The lesson plays', start: 'Back to the start', prev: 'Previous move', next: 'Next move', w: 'white', b: 'black', pieces: { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' } } },
    sh: { h: 'Screenshots', lead: 'The side panel, tab by tab. Names and games shown are sample data.', items: [['app-analisi', 'Analysis', 'Arrows, evaluation and accuracy for both players.'], ['app-partita-2', 'Best moves', 'The three best moves and the main mistakes.'], ['app-avversario', 'Opponent', 'Profile, recent form and tips.'], ['app-progressi', 'Progress', 'Accuracy over time and what keeps happening.'], ['app-aperture', 'Openings', 'Each opening with its guide.'], ['app-gruppi', 'Variations', 'Grouped variations, with search.'], ['app-partite', 'Famous games', 'Replay them move by move.'], ['app-matti', 'Mates', 'Patterns and “mate in 1” exercises.'], ['app-finali', 'Endings', 'Verdicts checked against tablebases.'], ['app-studio', 'Tactics', 'Find the move, then read why.'], ['app-avversari', 'Computer opponents', 'Five characters, each with a prize.'], ['app-sfida', 'The challenge', 'Against Bit, pieces and board turn into pixels too.'], ['app-memoria', 'Memory mode', 'Invisible or identical pieces, and your opponent asks questions.'], ['app-coordinate', 'Coordinates', 'Tap the square before time runs out.'], ['app-fonti', 'Game source', 'chess.com, Lichess or a pasted PGN.']] },
  },
};
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const other = (lang) => (lang === 'it' ? 'en' : 'it');
const href = (lang, key) => (key === 'home' && lang === 'it' ? './' : PAGES[lang][key]);
const url = (lang, key) => SITE + (key === 'home' && lang === 'it' ? '' : PAGES[lang][key]);
// Gli approfondimenti: una pagina per apertura, la prima è quella raggiunta dal menu.
const DD = { deep: 'Ruy Lopez', caro: 'Caro-Kann Defense', ital: 'Italian Game', sici: 'Sicilian Defense', gamb: "Queen's Gambit", fran: 'French Defense', lond: 'London System', kind: "King's Indian Defense", scan: "Scandinavian Defense", scot: "Scotch Game", slav: "Slav Defense", nimzo: "Nimzo-Indian Defense", grun: "Gr\u00fcnfeld Defense", engl: "English Opening", kgam: "King's Gambit", pirc: "Pirc Defense", vienn: "Vienna Game", bishp: "Bishop's Opening", petr: "Petrov's Defense", phil: "Philidor Defense", knight: "Four Knights Game", alekh: "Alekhine Defense", dutch: "Dutch Defense", benoni: "Benoni Defense", qindian: "Queen's Indian Defense", semislav: "Semi-Slav Defense", catalan: "Catalan Opening", reti: "R\u00e9ti Opening", moderna: "Modern Defense", bogo: "Bogo-Indian Defense" };
const ddText = (lang, key) => ({ ...L[lang].dd, ...(L[lang].dd[key] || {}) });

function shell(lang, key, body) {
  const t = L[lang], o = other(lang), coffee = supportUrl(), nav = TEXT[lang].nav;
  const title = DD[key] ? ddText(lang, key).title : t.titles[key], desc = DD[key] ? ddText(lang, key).desc : t.desc[key];
  const links = [['home', nav[0]], ['openings', nav[1]], ['deep', t.dd.nav], ['shots', nav[2]]].map(([k, label]) => `<a href="${href(lang, k)}"${k === key || (k === 'deep' && DD[key]) ? ' aria-current="page"' : ''}>${label}</a>`).join('');
  return `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${url(lang, key)}"><link rel="alternate" hreflang="it" href="${url('it', key)}"><link rel="alternate" hreflang="en" href="${url('en', key)}"><meta property="og:type" content="website"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:image" content="${SITE}img/${lang === 'en' ? 'en-' : ''}1-analisi.png">
<link rel="icon" href="img/logo.png"><link rel="stylesheet" href="site.css"></head><body>
<div class="wrap">
<a class="skip" href="#main">${t.skip}</a>
<header class="top"><img class="wm" src="img/wordmark.png" alt="AfterMate" width="180" height="52"><nav>${links}<a href="${href(o, key)}" hreflang="${o}">${t.other}</a></nav></header>
<main id="main">
${body}
</main>
<footer>${coffee ? `<a class="coffee" href="${coffee}">☕ ${t.coffee}</a> · ` : ''}${TEXT[lang].foot} <a href="${PAGES[lang].privacy}">Privacy</a> · <a href="${SOURCE}">${t.source}</a></footer>
</div></body></html>
`;
}

const img = (lang, name, alt, lazy) => `<img src="img/${lang === 'en' ? 'en-' : ''}${name}.png" alt="${esc(alt)}" width="440" height="${{ 'app-analisi': 754, 'app-partita-2': 712 }[name] || 800}"${lazy ? ' loading="lazy"' : ''}>`;
const phone = (lang, name, alt, lazy = true) => `<div class="phone">${img(lang, name, alt, lazy)}</div>`;
const cta = (lang) => (STORE_URL ? `<a class="btn" href="${STORE_URL}">${TEXT[lang].add}</a><a class="btn alt" href="${PAGES[lang].shots}">${TEXT[lang].see}</a>` : `<a class="btn" href="${PAGES[lang].shots}">${TEXT[lang].see}</a><a class="btn alt" href="${PAGES[lang].openings}">${L[lang].allOpenings}</a>`) + `<a class="btn alt" href="app/">${TEXT[lang].web}</a>`;

function home(lang) {
  const t = TEXT[lang], a = t.alt;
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
${feature(t.play, 'app-sfida', t.play[1], false, link('shots', t.see))}
<section class="block"><h2>${t.more}</h2><div class="grid">${t.cards.map(([i, h, d]) => `<div class="card"><span class="ico" aria-hidden="true">${i}</span><h3>${h}</h3><p>${d}</p></div>`).join('')}</div></section>
<section class="block" id="install"><h2>${t.inst}</h2><ol class="steps">${t.steps.map((s) => `<li>${s}</li>`).join('')}</ol></section>`);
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
  const card = ([name, g], small) => `<article class="card op">${board(g, `${t.board} ${name}`)}<div><h3>${esc(name)}</h3><p class="tag">${t.lv[g.level - 1]}</p>${small ? '' : `<p class="mv">${esc(moves(g.key))}</p><p>${esc(g[lang][0])}</p>`}${DEEPDIVES[name] ? `<p><a class="more" href="${PAGES[lang][Object.keys(DD).find((k) => DD[k] === name)]}">${t.deepLink} →</a></p>` : ''}</div></article>`;
  const up = `<p class="up"><a class="more" href="#main">↑ ${L[lang].top}</a></p>`;
  const section = (side) => `<section class="block" id="${side}"><h2>${t[side]}</h2>${[1, 2, 3].map((n) => `<h3 class="lv">${t.lv[n - 1]}</h3><div class="ops">${group(side).filter(([, g]) => g.level === n).map((x) => card(x)).join('')}</div>`).join('')}${up}</section>`;
  const top = `<section class="block" id="famous"><h2>${t.famous}</h2><p class="small">${t.famousNote}</p><div class="ops">${FAMOUS.map((n) => card([n, GUIDES[n]], true)).join('')}</div></section>`;
  return shell(lang, 'openings', `<section class="intro"><h1>${t.h}</h1><p class="lead">${t.lead}</p><p><a class="btn alt" href="#w">${t.w} (${group('w').length})</a><a class="btn alt" href="#b">${t.b} (${group('b').length})</a></p></section>
${top}
${section('w')}
${section('b')}`);
}

// Un esercizio: tutte le posizioni di una linea, già calcolate (la pagina non deve conoscere le regole).
// `from` è la semi-mossa da cui si comincia a provare; `side` il colore di chi si esercita.
function lineEx(line, side) {
  const c = new Chess(), pos = [c.fen().split(' ')[0]], san = [], uci = [];
  for (const m of line.split(' ')) { const r = c.move(m); san.push(r.san); uci.push(r.from + r.to); pos.push(c.fen().split(' ')[0]); }
  return { pos, san, uci, side, first: 'w', offset: 0, from: Math.min(side === 'w' ? 4 : 5, san.length - 1) };
}
function puzzleEx(p) {
  const c = new Chess(p.fen), start = p.fen.split(' ')[0], side = c.turn();
  const r = c.move(p.san);
  return { pos: [start, c.fen().split(' ')[0]], san: [r.san], uci: [r.from + r.to], also: p.good.map((g) => g.slice(0, 4)).filter((g) => g !== r.from + r.to), side, first: side, offset: p.ply - 1, from: 0 };
}

function deep(lang, key) {
  const t = ddText(lang, key), name = DD[key], d = DEEPDIVES[name], g = GUIDES[name];
  const exercise = (title, ex, body) => `<details class="exd"><summary>${esc(title)}</summary>${body}<div data-ex="${esc(JSON.stringify(ex))}"><p class="mv">${esc(ex.offset ? ex.san.join(' ') : moves(ex.san.join(' ')))}</p></div></details>`;
  const plans = (x) => (x.h ? `<p><b>${t.story[0]}.</b> ${esc(x.h[lang])}</p>` : '') + ['w', 'b', 'x'].map((k, i) => (x[k] ? `<p><b>${t.plan[i]}.</b> ${esc(x[k][lang])}</p>` : '')).join('');
  const line = (x) => {
    const ex = lineEx(x.line, x.side), m = x.line.split(' ');
    ex.why = m.map((_, i) => DEEPNOTES[name][m.slice(0, i + 1).join(' ')]?.[lang === 'it' ? 0 : 1] || '');
    const list = `<details class="whys"><summary>${t.whys}</summary><ul>${ex.why.map((w, i) => (w ? `<li><b>${Math.floor(i / 2) + 1}${i % 2 ? '...' : '.'}${esc(ex.san[i])}</b> ${esc(w)}</li>` : '')).join('')}</ul></details>`;
    return exercise(x.name[lang], ex, `<p>${esc(x[lang])}</p>${plans(x)}${list}`);
  };
  const model = (x) => {
    const ex = lineEx(x.line, x.side);
    ex.why = ex.san.map((_, i) => noteText(x.notes[i + 1]?.[lang === 'it' ? 0 : 1] || '', i + 1));
    const list = `<ul class="whys">${ex.why.map((w, i) => (w ? `<li><b>${Math.floor(i / 2) + 1}${i % 2 ? '...' : '.'}${esc(ex.san[i])}</b> ${esc(w)}</li>` : '')).join('')}</ul>`;
    return exercise(x.name[lang], ex, `<p>${esc(x[lang])}</p>${list}<p class="small">${t.models[1]} <a href="${x.source}">Wikipedia</a> (CC BY-SA 4.0).</p>`);
  };
  // posizioni delle partite modello in cui trovare la mossa: la spiegazione compare dopo averla giocata
  const find = (p) => {
    const g = d.models[p.game], ex = puzzleEx(p);
    ex.also = []; ex.why = [p[lang === 'it' ? 'it' : 'en']]; ex.wrong = t.findWrong;
    return exercise(`${g.name[lang]} · ${t.findMove} ${Math.ceil(p.ply / 2)}, ${p.white ? t.findW : t.findB}`, ex, '');
  };
  // punisci l'errore: si parte dopo la mossa sbagliata; la spiegazione compare dopo l'ultima mossa della punizione
  const punish = (x) => {
    const l = lang === 'it' ? 'it' : 'en', ex = lineEx(`${x.line} ${x.sol}`, x.line.split(' ').length % 2 ? 'b' : 'w');
    ex.from = x.line.split(' ').length; ex.why = ex.san.map((_, i) => (i === ex.san.length - 1 ? x[l] : '')); ex.wrong = t.findWrong;
    return exercise(x.name[l], ex, `<p>${esc(x.intro[l])}</p>`);
  };
  // le altre aperture: nomi nella lingua della pagina, in ordine alfabetico, richiudibili (aperte solo nella prima pagina)
  const label = (k) => ddText(lang, k).h.replace(/^(La |Il |L['’]|The )/i, '').replace(/^./, (c) => c.toUpperCase());
  const pick = Object.keys(DD).sort((x, y) => label(x).localeCompare(label(y), lang)).map((k) => `<a href="${PAGES[lang][k]}"${k === key ? ' aria-current="page"' : ''}>${esc(label(k))}</a>`).join('');
  return shell(lang, key, `<article class="dd"><section class="intro"><h1>${t.h}</h1><p class="lead">${t.lead}</p><details class="picker"${key === 'deep' ? ' open' : ''}><summary>${t.pickH} (${Object.keys(DD).length})</summary><nav class="jump">${pick}</nav></details><noscript><p>${t.nojs}</p></noscript></section>
<ul class="facts">${g[lang].map((x, i) => `<li class="card"><b>${t.idea[i]}</b><p>${esc(x)}</p></li>`).join('')}</ul>
<nav class="jump" aria-label="${t.jump[0]}">${[['var', t.jump[1]], d.models.length && ['partite', t.jump[2]], FINDMOVE[name] && ['trova', t.findH], TRAPS[name] && ['punisci', t.trapH], ['trappole', t.traps], ['chiave', t.puz]].filter(Boolean).map(([id, label]) => `<a href="#${id}">${label}</a>`).join('')}</nav>
<h2>${t.story[1]}</h2><div class="card">${d.history.map((h) => `<p>${esc(h[lang])}</p>`).join('')}<p class="small">${t.story[2]} ${d.sources.map((u) => `<a href="${u}">${decodeURIComponent(u.split('/wiki/')[1]).replace(/_/g, ' ')}</a>`).join(', ')} (Wikipedia, CC BY-SA 4.0).</p></div>
${d.sections.map((s, i) => `<h2${i ? '' : ' id="var"'}>${esc(s.name[lang])}</h2>${s.items.map(line).join('')}`).join('\n')}
${d.models.length ? `<h2 id="partite">${t.models[0]}</h2>${d.models.map(model).join('')}` : ''}
${FINDMOVE[name] ? `<h2 id="trova">${t.findH}</h2><p>${t.findLead}</p>${FINDMOVE[name].map(find).join('')}` : ''}
${TRAPS[name] ? `<h2 id="punisci">${t.trapH}</h2><p>${t.trapLead}</p>${TRAPS[name].map(punish).join('')}` : ''}
<h2 id="trappole">${t.traps}</h2>${(LESSONS[name].traps || []).map((x) => exercise(x.name[lang], lineEx(x.line, x.side), `<p>${esc(x[lang])}</p>`)).join('')}
<h2 id="chiave">${t.puz}</h2>${PUZZLES[name].map((p, i) => exercise(`${t.puzName} ${i + 1}`, puzzleEx(p), '')).join('')}
<p class="up"><a class="more" href="#main">↑ ${L[lang].top}</a></p></article>
<script type="application/json" id="dd-text">${JSON.stringify(t.js).replace(/</g, '\\u003c')}</script><script src="deepdive.js"></script>`);
}

function shots(lang) {
  const t = L[lang].sh;
  return shell(lang, 'shots', `<section class="intro"><h1>${t.h}</h1><p class="lead">${t.lead}</p></section>
<div class="gallery">${t.items.map(([name, title, text]) => `<figure><a class="phone" href="img/${lang === 'en' ? 'en-' : ''}${name}.png">${img(lang, name, title, true)}</a><figcaption><b>${title}</b>${text}</figcaption></figure>`).join('')}</div>`);
}

export function buildSite() {
  const out = {};
  for (const lang of ['it', 'en']) { out[PAGES[lang].home] = home(lang); out[PAGES[lang].openings] = openings(lang); out[PAGES[lang].shots] = shots(lang); for (const k of Object.keys(DD)) out[PAGES[lang][k]] = deep(lang, k); }
  return out;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  for (const [f, html] of Object.entries(buildSite())) writeFileSync(new URL('../docs/' + f, import.meta.url), html);
  console.log('Sito generato:', Object.keys(buildSite()).join(', '));
}
