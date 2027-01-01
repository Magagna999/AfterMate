// Genera gli screenshot 1280x800 per il Chrome Web Store con dati di esempio (richiede `playwright`).
// Lingua con LOC (it-IT predefinita, en-US, es-ES, de-DE, fr-FR, pt-BR): l'italiano va in store/screenshots/, le altre in store/screenshots/<lingua>/.
const { chromium } = require('playwright');
const path = require('path');
const dir = path.resolve(__dirname, '../extension'), lang = (process.env.LOC || 'it').slice(0, 2), outDir = path.resolve(__dirname, '../store/screenshots', lang === 'it' ? '' : lang);
require('fs').mkdirSync(outDir, { recursive: true });

const H = (eco) => `[Event "Live Chess"]\n[White "Giulia"]\n[Black "Marco"]\n[ECOUrl "https://www.chess.com/openings/${eco}"]\n\n`;
const LINES = [
  [H('Italian-Game-Two-Knights-Defense') + '1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Nxd5 6. Nxf7 Kxf7 7. Qf3+ Ke6 8. Nc3 Nb4 9. O-O c6 10. d4 Kd7 11. Bf4 Bd6 12. Rad1 1-0', 'e4'],
  [H('Sicilian-Defense-Najdorf-Variation') + '1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 a6 6. Be3 e5 7. Nb3 Be6 8. f3 Be7 9. Qd2 O-O 10. O-O-O Nbd7 1-0', 'e4'],
  [H('French-Defense-Advance-Variation') + '1. e4 e6 2. d4 d5 3. e5 c5 4. c3 Nc6 5. Nf3 Qb6 6. Be2 cxd4 7. cxd4 Nh6 8. b3 Nf5 9. Bb2 Bd7 1-0', 'e4'],
  [H('Queens-Gambit-Declined') + '1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Bg5 Be7 5. e3 O-O 6. Nf3 h6 7. Bh4 b6 8. cxd5 Nxd5 9. Bxe7 Qxe7 1-0', 'd4'],
  [H('Kings-Indian-Defense-Classical-Variation') + '1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Nf3 O-O 6. Be2 e5 7. O-O Nc6 8. d5 Ne7 9. Ne1 Nd7 1-0', 'd4'],
];
const RES = ['win', 'win', 'resigned', 'timeout', 'win', 'checkmated', 'win', 'win', 'abandoned', 'win'];
const mk = (i, marcoWhite) => {
  const [pgn] = LINES[(i * 7 + (marcoWhite ? 1 : 0)) % LINES.length];
  const r = RES[(i * 3) % RES.length], marcoWins = r === 'win';
  const marco = { username: 'Marco', rating: 1480 + (i % 12) * 6, result: marcoWins ? 'win' : r === 'win' ? 'win' : r };
  const rival = { username: 'Giulia', rating: 1500 + (i % 7) * 4, result: marcoWins ? 'resigned' : 'win' };
  return { url: 'https://www.chess.com/game/live/' + (900 + i), pgn, rules: 'chess', time_class: i % 3 ? 'blitz' : 'rapid', end_time: 1760000000 + i * 5000,
    white: marcoWhite ? marco : rival, black: marcoWhite ? rival : marco };
};
const games = Array.from({ length: 60 }, (_, i) => mk(i, i % 2 === 0));
const PGN = LINES[0][0];
const REVIEW = { ...mk(1, false), pgn: PGN, white: { username: 'Giulia', rating: 1500, result: 'win' }, black: { username: 'Marco', rating: 1492, result: 'resigned' }, url: 'https://www.chess.com/game/live/9999', end_time: 1769000000 };
games.unshift(REVIEW);

// Didascalie degli screenshot nella lingua scelta (LOC): [analisi, scouting, piano, aperture, progressi]
const CAPS = {
  it: [['Le mosse migliori, in ordine', 'Analisi con Stockfish 19 sulle tue partite finite: frecce, valutazione e varianti.'], ['Studia il tuo avversario', 'Profilo, rating, forma recente e consigli automatici dai dati pubblici.'], ['Piano di preparazione', 'Cosa giocare contro di lui, cosa aspettarti e come usare il suo clock.'], ['Aperture con guide', 'Database Lichess incluso, varianti con anteprima e «Impara questa linea».'], ['Misura i tuoi progressi', 'Precisione nel tempo, fase in cui perdi più punti e aperture da sistemare.']],
  en: [['The best moves, in order', 'Stockfish 19 analysis of your finished games: arrows, evaluation and variations.'], ['Study your opponent', 'Profile, rating, recent form and automatic tips from public data.'], ['Preparation plan', 'What to play against them, what to expect and how to use their clock.'], ['Openings with guides', 'Lichess database included, variations with preview and “Learn this line”.'], ['Measure your progress', 'Accuracy over time, the phase where you lose most points and openings to fix.']],
  es: [['Las mejores jugadas, en orden', 'Análisis con Stockfish 19 de tus partidas terminadas: flechas, evaluación y variantes.'], ['Estudia a tu rival', 'Perfil, rating, forma reciente y consejos automáticos con datos públicos.'], ['Plan de preparación', 'Qué jugar contra él, qué esperar y cómo usar su reloj.'], ['Aperturas con guías', 'Base de datos de Lichess incluida, variantes con vista previa y «Aprender esta línea».'], ['Mide tu progreso', 'Precisión en el tiempo, fase en la que pierdes más puntos y aperturas por mejorar.']],
  de: [['Die besten Züge, der Reihe nach', 'Stockfish-19-Analyse deiner beendeten Partien: Pfeile, Bewertung und Varianten.'], ['Studiere deinen Gegner', 'Profil, Wertung, aktuelle Form und automatische Tipps aus öffentlichen Daten.'], ['Vorbereitungsplan', 'Was du gegen ihn spielst, was dich erwartet und wie du seine Uhr nutzt.'], ['Eröffnungen mit Leitfäden', 'Lichess-Datenbank enthalten, Varianten mit Vorschau und „Diese Variante lernen“.'], ['Miss deinen Fortschritt', 'Genauigkeit im Zeitverlauf, Phase mit den meisten Punktverlusten und Eröffnungen zum Verbessern.']],
  fr: [['Les meilleurs coups, dans l’ordre', 'Analyse Stockfish 19 de tes parties terminées : flèches, évaluation et variantes.'], ['Étudie ton adversaire', 'Profil, classement, forme récente et conseils automatiques à partir de données publiques.'], ['Plan de préparation', 'Quoi jouer contre lui, à quoi s’attendre et comment utiliser sa pendule.'], ['Ouvertures avec guides', 'Base Lichess incluse, variantes avec aperçu et « Apprendre cette ligne ».'], ['Mesure tes progrès', 'Précision dans le temps, phase où tu perds le plus de points et ouvertures à améliorer.']],
  pt: [['Os melhores lances, em ordem', 'Análise com Stockfish 19 das suas partidas encerradas: setas, avaliação e variantes.'], ['Estude seu adversário', 'Perfil, rating, fase recente e dicas automáticas a partir de dados públicos.'], ['Plano de preparação', 'O que jogar contra ele, o que esperar e como usar o relógio dele.'], ['Aberturas com guias', 'Banco do Lichess incluído, variantes com prévia e “Aprender esta linha”.'], ['Meça seu progresso', 'Precisão ao longo do tempo, fase em que você perde mais pontos e aberturas a corrigir.']],
};
const CAPT = CAPS[(process.env.LOC || 'it').slice(0, 2)] || CAPS.it;
// Didascalie per le schermate delle sezioni di studio: [partite celebri, matti/finali/tattica]
const CAPS2 = {
  it: [['Partite celebri, mossa per mossa', '300 partite commentate, per giocatore, con valutazione del motore e momenti critici.'], ['Matti, finali e tattica', 'Schemi da riconoscere ed esercizi «trova la mossa», divisi per difficoltà.']],
  en: [['Famous games, move by move', '300 annotated games by player, with engine evaluation and critical moments.'], ['Mates, endings and tactics', 'Patterns to recognise and “find the move” exercises, grouped by difficulty.']],
  es: [['Partidas famosas, jugada a jugada', '300 partidas comentadas, por jugador, con evaluación del motor y momentos críticos.'], ['Mates, finales y táctica', 'Patrones para reconocer y ejercicios «encuentra la jugada», por dificultad.']],
  de: [['Berühmte Partien, Zug für Zug', '300 kommentierte Partien nach Spielern, mit Engine-Bewertung und kritischen Momenten.'], ['Matts, Endspiele und Taktik', 'Muster zum Erkennen und „Finde den Zug“-Übungen, nach Schwierigkeit geordnet.']],
  fr: [['Parties célèbres, coup par coup', '300 parties commentées, par joueur, avec évaluation du moteur et moments critiques.'], ['Mats, finales et tactique', 'Schémas à reconnaître et exercices « trouve le coup », classés par difficulté.']],
  pt: [['Partidas famosas, lance a lance', '300 partidas comentadas, por jogador, com avaliação do motor e momentos críticos.'], ['Mates, finais e tática', 'Padrões para reconhecer e exercícios “ache o lance”, por dificuldade.']],
};
const CAPT2 = CAPS2[(process.env.LOC || 'it').slice(0, 2)] || CAPS2.it;
// Didascalie delle funzioni nuove: [confronto per fascia, piano della settimana]
const CAPS3 = {
  it: [['Tu e la tua fascia', 'Le tue medie accanto a quelle dei giocatori di Lichess con un punteggio simile.'], ['Il tuo piano della settimana', 'Obiettivi e attività di 15 minuti costruiti sui tuoi errori.']],
  en: [['You and your rating band', 'Your averages next to Lichess players with a similar rating.'], ['Your weekly plan', 'Goals and 15-minute tasks built on your mistakes.']],
  es: [['Tú y tu franja', 'Tus medias junto a las de jugadores de Lichess de puntuación similar.'], ['Tu plan semanal', 'Objetivos y tareas de 15 minutos a partir de tus errores.']],
  de: [['Du und deine Wertungsklasse', 'Deine Werte neben denen ähnlich starker Lichess-Spieler.'], ['Dein Wochenplan', 'Ziele und 15-Minuten-Aufgaben aus deinen Fehlern.']],
  fr: [['Toi et ta tranche de niveau', 'Tes moyennes à côté de celles de joueurs Lichess de niveau similaire.'], ['Ton plan de la semaine', 'Objectifs et tâches de 15 minutes bâtis sur tes erreurs.']],
  pt: [['Você e sua faixa', 'Suas médias ao lado das de jogadores do Lichess com rating parecido.'], ['Seu plano da semana', 'Metas e tarefas de 15 minutos a partir dos seus erros.']],
};
const CAPT3 = CAPS3[(process.env.LOC || 'it').slice(0, 2)] || CAPS3.it;
const CAP = (t, s) => `<div style="position:fixed;left:60px;top:300px;width:560px;font:700 44px/1.15 system-ui;color:#fff">${t}<div style="font:400 22px/1.4 system-ui;color:#b8bcf0;margin-top:18px">${s}</div></div>`;
const BG = 'html{background:radial-gradient(circle at 20% 30%,#3b2f8f,#0e1030 60%)!important}body{max-width:440px;margin:0 60px 0 auto!important;background:var(--bg);box-shadow:0 0 60px #000a;min-height:100vh}.tabbar{left:auto!important;right:72px!important;width:416px!important}';

(async () => {
  const ctx = await chromium.launchPersistentContext('/tmp/cks-profile', { headless: false, viewport: { width: 1280, height: 800 }, locale: process.env.LOC || 'it-IT',
    args: ['--headless=new', '--no-sandbox', `--disable-extensions-except=${dir}`, `--load-extension=${dir}`] });
  const sw = ctx.serviceWorkers()[0] || await ctx.waitForEvent('serviceworker'); const id = sw.url().split('/')[2];
  await ctx.route('https://api.chess.com/**', (r) => {
    const u = r.request().url(), j = (o) => r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(o) });
    if (u.endsWith('/archives')) return j({ archives: ['https://api.chess.com/pub/player/marco/games/2026/12'] });
    if (u.includes('/games/')) return j({ games });
    if (u.endsWith('/stats')) return j({ chess_blitz: { last: { rating: 1512 }, best: { rating: 1620 }, record: { win: 410, loss: 380, draw: 40 } }, chess_rapid: { last: { rating: 1560 }, best: { rating: 1601 }, record: { win: 120, loss: 98, draw: 10 } } });
    return j({ username: 'Marco', title: null, joined: 1500000000, last_online: 1765000000, status: 'basic', country: 'https://api.chess.com/pub/country/IT', followers: 12 });
  });
  const page = await ctx.newPage();
  await page.emulateMedia({ colorScheme: process.env.SCHEME || 'dark' });
  const open = async () => { await page.goto(`chrome-extension://${id}/sidepanel.html`); await page.addStyleTag({ content: BG }); };
  const cap = (t, s) => page.evaluate((h) => document.body.insertAdjacentHTML('beforeend', h), CAP(t, s));
  const shot = (n) => page.screenshot({ path: path.join(process.env.OUT || outDir, n) });
  // ritaglio del solo pannello (per i PDF): p-<nome>.png
  const panel = async (n) => { const b = await page.evaluate(() => { const r = document.body.getBoundingClientRect(); return { x: r.x, w: r.width }; }); await page.screenshot({ path: path.join(process.env.OUT || outDir, 'p-' + n), clip: { x: Math.round(b.x), y: 0, width: Math.round(b.w), height: 800 } }); };

  await open();
  // niente guida di primo avvio né «Novità» negli screenshot
  await page.evaluate(() => chrome.storage.local.set({ onboarded: true, src: 'chess', seenVersion: chrome.runtime.getManifest().version }));
  await page.reload(); await page.addStyleTag({ content: BG });
  if (process.env.FULL) { await page.click('#btn-settings'); await page.waitForSelector('#engine-sel:not([hidden])'); await page.selectOption('#engine-kind', 'full'); await page.click('#btn-settings'); }
  await page.fill('#me', 'Giulia'); await page.dispatchEvent('#me', 'change');
  await page.click('#btn-refresh'); await page.waitForSelector('#game-list li');
  await page.click('#game-list li:nth-child(1)');
  await page.waitForFunction(() => document.getElementById('progress').classList.contains('done'), null, { timeout: 120000 });   // anche l'approfondimento
  await page.locator('#moves .mv').nth(10).click();
  if (process.env.DEBUG_DEPTH) console.log('DEPTH', (await page.innerText('#best')).replace(/\n+/g, ' | '));
  await page.evaluate(() => { document.getElementById('graph').scrollIntoView({ block: 'start' }); window.scrollBy(0, -150); });
  await cap(...CAPT[0]);
  await page.waitForTimeout(800);
  await shot('1-analisi.png'); await panel('partita-1.png');
  await page.evaluate(() => { const b = document.getElementById('best'); document.scrollingElement.scrollTop = b.getBoundingClientRect().top + scrollY - 130; }); await page.waitForTimeout(500); await panel('partita-2.png'); await page.evaluate(() => window.scrollTo(0, 0));

  { const [dl] = await Promise.all([page.waitForEvent('download'), page.click('#btn-share')]); await dl.saveAs(path.join(process.env.OUT || outDir, 'share-example.png')); }

  await open();
  await page.click('[data-tab=scout]'); await page.fill('#opp', 'Marco'); await page.click('#btn-scout');
  await page.waitForSelector('.tips'); await page.evaluate(() => window.scrollTo(0, 0));
  await cap(...CAPT[1]);
  await page.waitForTimeout(1000);
  await shot('3-scouting.png'); await panel('avversario.png');

  await open();
  await page.click('[data-tab=scout]'); await page.fill('#opp', 'Marco'); await page.click('#btn-scout');
  await page.waitForSelector('.lineprev'); await page.click('.lineprev summary');
  await page.evaluate(() => { const d = document.querySelector('.lineprev'); d.closest('.card').scrollIntoView({ block: 'start' }); window.scrollBy(0, -150); });
  await cap(...CAPT[2]);
  await page.waitForTimeout(900);
  await shot('6-piano.png');

  // Aperture: famiglia con guida scritta
  await open();
  await page.click('[data-tab=openings]'); await page.waitForSelector('.opfam'); await page.click('.opfam[data-fam="Sicilian Defense"]');
  await page.waitForSelector('#op-out .tips'); await page.waitForTimeout(700); await page.evaluate(() => window.scrollTo(0, 0));
  await cap(...CAPT[3]);
  await page.waitForTimeout(500);
  await shot('7-aperture.png'); await panel('aperture.png');

  // Aperture: varianti raggruppate (filtro «najdorf», gruppo aperto)
  await open();
  await page.click('[data-tab=openings]'); await page.waitForSelector('.opfam'); await page.click('.opfam[data-fam="Sicilian Defense"]');
  await page.waitForSelector('details.opgrp'); await page.fill('#op-fq', 'najdorf'); await page.waitForTimeout(400);
  await page.evaluate(() => { const g = document.querySelector('details.opgrp'); g.open = true; document.getElementById('op-fq').scrollIntoView({ block: 'start' }); window.scrollBy(0, -20); });
  await page.waitForTimeout(500); await panel('gruppi.png');

  // Partite celebri: la Sempreverde, alla mossa 22 (il Bianco sacrifica la donna)
  const study = async (sw) => { await open(); await page.click('[data-tab=openings]'); await page.click(`[data-study=${sw}]`); };
  await study('games'); await page.click('[data-gmode=all]'); await page.click('[data-game="evergreen"]');
  await page.waitForSelector('#gm-moves'); await page.click('#gm-moves [data-ply="43"]');
  await page.evaluate(() => { document.getElementById('gm-out').querySelector('h3').scrollIntoView({ block: 'start' }); window.scrollBy(0, 30); });
  await cap(...CAPT2[0]); await page.waitForTimeout(600); await shot('8-partite.png'); await panel('partite.png');

  // Matti: matto affogato, «trova il matto in 1» con la soluzione
  await study('mates'); await page.waitForSelector('[data-mate="smothered"]'); await page.click('[data-mate="smothered"]');
  await page.click('[data-mode=find]'); await page.click('#mt-show');
  await page.evaluate(() => { document.getElementById('mt-out').querySelector('h3').scrollIntoView({ block: 'start' }); window.scrollBy(0, 20); });
  await page.waitForTimeout(500); await panel('matti.png');

  // Finali: Philidor, con il tratto al Bianco
  await study('endings'); await page.waitForSelector('[data-end="philidor-w"]'); await page.click('[data-end="philidor-w"]'); await page.click('#eg-show');
  await page.evaluate(() => { document.getElementById('eg-out').querySelector('h3').scrollIntoView({ block: 'start' }); window.scrollBy(0, 20); });
  await page.waitForTimeout(500); await panel('finali.png');

  // Tattica: l'attrazione Rf8+ (con la soluzione e la spiegazione)
  await study('tactics'); await page.waitForSelector('[data-tac="decoy-rf8"]'); await page.click('[data-tac="decoy-rf8"]'); await page.click('#tc-show');
  await page.evaluate(() => { document.getElementById('tc-out').querySelector('h3').scrollIntoView({ block: 'start' }); window.scrollBy(0, 20); });
  await cap(...CAPT2[1]); await page.waitForTimeout(600); await shot('9-studio.png'); await panel('tattica.png');

  // Progressi: dati dimostrativi + partita realmente analizzata sopra
  await page.evaluate(async () => {
    const ops = ['Italian Game', 'Sicilian Defense', 'French Defense', 'Queens Gambit'];
    const accs = [64, 61, 70, 66, 72, 69, 75, 71, 78, 74, 80];
    const recs = accs.map((a, i) => ({ id: 'demo' + i, me: 'giulia', t: 1760000000 + i * 86400, myRating: 1450, white: i % 2 === 0, tc: 'blitz', opp: 'x', score: a > 68 ? 1 : i % 4 === 0 ? 0.5 : 0, result: 'win', acc: a, moves: 32, opening: ops[i % 2], eg: i % 3 === 2 ? null : { type: i % 2 ? 'rook' : 'pawn', ply: 60, loss: 2.5 + (i % 4), n: 12 },
      ph: { opening: 1.2 + (i % 3) * 0.3, middle: 5.5 - i * 0.2, end: 3 + (i % 2) }, k: { blunder: i % 3 === 0 ? 1 : 0, mistake: 1 + (i % 2), inacc: 2, brill: i % 5 === 0 ? 1 : 0 } }));
    const { 'st:records': old = [] } = await chrome.storage.local.get('st:records');
    await chrome.storage.local.set({ 'st:records': [...old, ...recs] });
  });
  await open();
  await page.click('[data-tab=progress]'); await page.waitForSelector('#prog-out .card');
  await page.evaluate(() => window.scrollTo(0, 0));
  await cap(...CAPT[4]);
  await page.waitForTimeout(1200);
  await shot('5-progressi.png'); await panel('progressi.png');
  await open();
  await page.click('[data-tab=progress]'); await page.waitForSelector('#cmp-box table');
  await page.evaluate(() => { document.body.style.paddingBottom = '500px'; document.getElementById('cmp-box').scrollIntoView({ block: 'start' }); window.scrollBy(0, -110); });
  await cap(...CAPT3[0]); await page.waitForTimeout(1200); await shot('10-fascia.png');
  await open();
  await page.click('[data-tab=train]'); await page.waitForSelector('#plan-box .ptasks li');
  await page.evaluate(() => { document.getElementById('plan-box').scrollIntoView({ block: 'start' }); window.scrollBy(0, -110); });
  await cap(...CAPT3[1]); await page.waitForTimeout(1200); await shot('11-settimana.png');
  await open(); await page.click('.srcsw [data-src=lichess]'); await page.waitForTimeout(500); await panel('fonti.png');
  if (process.env.DEBUG_TXT) console.log((await page.innerText('#prog-out')).replace(/\n+/g, ' | '));
  await ctx.close();
})().catch((e) => { console.error(e); process.exit(1); });
