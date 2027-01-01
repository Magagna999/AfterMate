# Architettura di AfterMate

Una pagina per orientarsi nel codice. Per la storia delle scelte vedi [`docs/SVILUPPO.md`](docs/SVILUPPO.md); per la sicurezza
[`SECURITY.md`](SECURITY.md).

## Idea in tre righe
- Estensione Chrome **Manifest V3** con un **pannello laterale** (`sidepanel.html` + `app.js`). Nessun server nostro.
- Il motore **Stockfish** (WebAssembly) gira in un worker dentro l'estensione e analizza **solo partite già terminate**.
- I dati di chess.com arrivano dalle **API pubbliche**; tutto ciò che si salva sta in `chrome.storage.local`.

## Mappa delle cartelle
```
extension/
  manifest.json        permessi minimi (+ un solo permesso facoltativo per Lichess)
  background.js        service worker: apre il pannello al clic sull'icona
  content.js           script nella pagina chess.com: legge ID partita, nomi e l'indizio «game over»
  sidepanel.html/.css  l'interfaccia; ogni testo ha data-i18n
  app.js               avvio del pannello: schede, impostazioni, lingua, tema, analisi automatica
  views/               UNA scheda per file (toccano il DOM)
    shared.js            helper comuni ($, errText, clickable, pezzi, frecce, stato S)
    game.js              elenco partite, avvio/annullo analisi, azioni (immagine, Lichess, PGN, approfondisci)
    review.js            riquadri della revisione: intestazione, tempo, riepilogo, mosse, errori
    board.js             scacchiera, mosse migliori, grafico, tastiera, barra compatta
    sources.js           selettore chess.com | Lichess (utente, elenco partite, link) e PGN incollato; Lichess è facoltativo
    intro.js             primo avvio (guida in 3 passi), «Novità» della versione, link per le segnalazioni
    plan.js, compare.js  piano della settimana; confronto con la propria fascia
    profiles.js          elenco dei profili nelle Impostazioni
    openings.js          scheda Lezioni: famiglie, ricerca, varianti, «Impara»
    games.js, mates.js, endings.js, tactics.js, strategy.js   Partite celebri, Matti, Finali, Tattica e Mediogioco (dati in data/games.js, mates.js, endgames.js, tactics.js, motifs.js, strategy.js, generati da scripts/build-*.mjs; traduzioni es/de/fr/pt in data/content-i18n.js, pt-text.js, guides-i18n.js e lessons-i18n.js, scelta della lingua in studytext.js)
    scout.js, progress.js, train.js   avversario, progressi, allenamento
    manage.js            «Gestisci esercizi»: cerca, rimuovi, annulla
    play.js              partita contro il computer, con la modalità memoria e le domande
    coords.js            pratica delle coordinate
    looks.js             serie di pezzi e scacchiere (anche quelle da sbloccare)
    resume.js            web app: riprende da dove eri dopo un ricaricamento
  analysis.js …        MODULI PURI (niente DOM, dipendenze passate per parametro): si testano con node:test
  engine.js            wrapper UCI del worker Stockfish
  data/openings.js     database delle aperture (Lichess, CC0), generato da scripts/build-openings.mjs, caricato solo quando serve
  data/guides.js, lessons.js, puzzles.js   guide e lezioni (scritte a mano) e puzzle delle aperture (scripts/build-puzzles.cjs)
  data/findmove.js                        «trova la mossa» dalle partite modello (posizioni verificate col motore)
  data/traps.js                           «punisci l’errore»: trappole da giocare (verificate col motore)
  config.js, build.js  indirizzi del sito e delle donazioni; indicatore del pacchetto con motore completo
  lib/ engine/ pieces/ fonts/   codice e risorse di terzi (impronte SHA-256 in THIRD_PARTY_NOTICES.md)
  html.js              template h`…` che fa l'escape dei valori interpolati
  locales/             it, en, es, de, fr, pt (+ index.js che le registra)
web/                   quello che serve in più alla web app (finti chrome.*, service worker); scripts/build-web.mjs la genera in docs/app/
tests/                 test veloci (node:test) e tests/e2e (Chromium con l'estensione caricata)
scripts/               sito (build-site.mjs, testi in site-text.json), pacchetto per lo store, scarico del motore completo, schermate (per lingua), informativa, PDF
docs/                  sito pubblico per GitHub Pages (index.html, en.html), informativa privacy, PDF; senza risorse esterne
revisioni/             controlli del codice e risposte, lista delle prove dal vivo
store/                 testi della scheda (italiano in LISTING.md, traduzioni in listing/), screenshot, icona
.github/workflows/     test, CodeQL e release (tag vX.Y.Z → zip allegato a una release)
```

## Moduli puri (logica senza DOM)
| Modulo | Cosa fa |
|---|---|
| `analysis.js` | classifica le mosse (perdita di probabilità di vittoria), tattiche, matti mancati, PGN annotato |
| `clock.js` | tempo per mossa dal PGN, zeitnot, errori sotto pressione |
| `scouting.js`, `prep.js` | profilo e repertorio dell'avversario, piano di preparazione |
| `endgame.js`, `progress.js` | tipo di finale, statistiche compatte per partita |
| `repertoire.js` | repertorio personale: aggiunge, toglie, valida e unisce le linee salvate (max 100) |
| `anki.js` | esporta gli esercizi in un file di testo importabile in Anki (HTML protetto) |
| `training.js` | esercizi, ripasso a scatole (Leitner), serie di giorni |
| `profiles.js`, `plan.js`, `bands.js` | profili per username, piano settimanale, confronto per fascia (dati in `data/bands.js`) |
| `patterns.js` | schemi ricorrenti negli errori (dopo molte partite) |
| `pgn.js`, `lichess.js` | lettura di un PGN incollato; partite di Lichess (elenco di un utente o una partita da link/ID, solo se terminate) |
| `backup.js` | esporta/importa/unisce i dati con validazione |
| `openings.js` | libro delle aperture: riconosce la variante dalle mosse, la trova dal nome di chess.com, ricerca |
| `chesscom.js` | client delle API di chess.com (richieste una alla volta, cache LRU) |
| `watcher.js` | decide quando avviare l'analisi automatica a fine partita |
| `errlog.js`, `errtext.js` | errori ignorati ma registrati; messaggi d'errore comprensibili |
| `i18n.js` | `t(chiave, variabili)` e applicazione delle traduzioni al DOM |
| `sanitize.js` | lettura prudente dei dati salvati: un valore rovinato non blocca il pannello |
| `lru.js` | cache a rotazione con limite di elementi e di byte |
| `share.js` | dati e disegno dell'immagine da condividere |
| `play.js`, `opponents.js` | livelli, esito e PGN della partita col computer; avversari e premi |
| `clean.js` | forza i tipi dei dati scaricati (numeri e cadenza) |
| `ui.js` | componenti grafici come stringhe HTML/SVG (icone, anelli, grafici) |
| `studytext.js` | sceglie la lingua dei testi di studio |

Le viste importano i moduli puri, mai il contrario.

## Dove stanno i dati (`chrome.storage.local`)
| Chiave | Contenuto |
|---|---|
| `me`, `lang`, `board`, `speed`, `auto`, `engine`, `notify`, `lichessUser` | impostazioni |
| `st:records` | una riga compatta per partita analizzata (progressi) |
| `tr:items`, `tr:days`, `tr:removed` | esercizi con la scatola di ripasso (max 2000); esercizi svolti per giorno; rimossi a mano |
| `an:*` | analisi in cache (al massimo 15, le più vecchie escono) |
| `cc:*`, `cc:index` | mesi di archivio chess.com in cache (al massimo 12) |
| `play:game`, `beaten`, `pieces` | partita col computer in corso; avversario più forte battuto; serie di pezzi scelta |
| `profiles` | profili per username, con il piano della settimana di ognuno (al massimo 20) |
| `gm:prog` | avanzamento delle partite guidate |
| `onboarded`, `seenVersion` | guida iniziale fatta, ultima versione vista |
| `co:best` | record delle coordinate, per Bianco e per Nero |
| `rep:lines` | repertorio salvato |
| `ui:last` | solo web app: dove eri rimasto |

## Regole da non rompere
1. **Fair play**: il motore parte solo se la partita è nell'archivio delle partite finite.
2. **Niente HTML dai dati esterni**: nomi, titoli e messaggi che arrivano da fuori passano da `esc()` (o dal template `h`
   di `html.js`, che fa l'escape da solo). Lo verifica `tests/html-safety.test.mjs`.
3. **Niente rete oltre chess.com** senza una scelta esplicita dell'utente e un permesso facoltativo (partite Lichess).
4. **Ogni testo nuovo** ha una chiave in tutte le lingue con gli stessi segnaposto (lo verifica `tests/i18n.test.mjs`).
5. **Il pannello espone `body[data-ready]`** quando i listener sono pronti: i test end-to-end lo aspettano.

## Controlli prima di una modifica
```bash
npm run lint        # ESLint
npm run typecheck   # tsc sui moduli puri (JSDoc)
npm test            # test veloci
npm run test:e2e    # Chromium con l'estensione (richiede Playwright)
```
