# Storia dello sviluppo di AfterMate

Racconto passo passo di come l'estensione è stata costruita, nell'ordine in cui è successo, con le decisioni prese e i limiti
noti. Le sigle tra parentesi sono i commit (`git log` mostra i dettagli).

## Idea di partenza
Un'estensione Chrome per chess.com che analizza le partite dell'utente con Stockfish, mostrando le mosse migliori in ordine,
e che studia gli avversari. Due regole fissate subito:

- **Fair play.** Il motore lavora **solo su partite già terminate**. Durante una partita in corso l'aiuto di un motore è
  vietato da chess.com, quindi l'estensione non lo offre. Lo scouting usa soltanto le API pubbliche.
- **Tutto in locale.** Nessun server, nessun account, nessuna analitica.

Vincolo di lavoro: l'ambiente di sviluppo non può raggiungere chess.com, quindi tutto è stato verificato in Chromium con dati
simulati (vedi «Cosa non è stato verificato»).

## Fase 1 – Le fondamenta (`5ce02c9`, `9c1ff04`, `7f1ee39`)
1. Estensione Manifest V3 con **pannello laterale**, Stockfish compilato in WebAssembly e libreria chess.js.
2. Prime due schede: **Partita** (3 mosse migliori, frecce, barra della valutazione) e **Avversario** (profilo, rating, aperture).
3. Client delle API pubbliche di chess.com con richieste **una alla volta e distanziate**, cache dei mesi e messaggi chiari
   su errori 403/429.
4. Motore portato da Stockfish 16 a **Stockfish 19 lite** (rete neurale integrata); versione *full* come opzione.

## Fase 2 – Qualità dell'analisi (`2dcc344`, `9d0d4e4`, `2b29b83`, `1b838e4`, `d364ca7`)
1. Logica estratta in **moduli puri** (`analysis.js`, `scouting.js`, `clock.js`…) che ricevono le dipendenze per parametro, così
   si testano con `node:test` senza browser.
2. Classificazione delle mosse, **matti mancati**, cache delle analisi, velocità regolabile.
3. **Tattiche**: pezzo in presa, occasione mancata, mossa brillante.
4. **Analisi adattiva**: passaggio veloce su tutta la partita (risultati subito consultabili), poi approfondimento solo delle
   posizioni decisive.
5. **Gestione del tempo** dai tempi nel PGN: tempo per mossa, zeitnot, errori sotto pressione; stessa lettura per l'avversario.
6. Scouting più ricco: repertorio, scontri diretti, andamento del rating, **PGN annotato**.

## Fase 3 – Automazione, grafica, lingue (`c5a420d`, `80e89f3`, `92d88c4`, `897cf57`, `1055a88`, `4dff466`)
1. **Analisi automatica a fine partita**: con il pannello aperto, quando la partita compare nell'archivio pubblico parte da sola.
   Un piccolo script di pagina dà solo un indizio («game over» nei nomi delle classi) per anticipare il controllo; non legge mosse.
2. **Nuova grafica** con tema chiaro/scuro, icone SVG, anelli di precisione, grafico cliccabile, stati vuoti e scheletri di caricamento.
3. **Italiano e inglese** con `t(chiave, variabili)`; un test verifica che ogni chiave esista in entrambe le lingue con gli stessi segnaposto.
4. **Icona** disegnata dall'utente (ritagliata nelle misure 16–128 px) e tema **blu/viola con accento oro** coerente con essa.

## Fase 4 – Nuove funzioni (`f63ac08`, `04fd10d`, `b594f07`, `3511db9`, `98725be`, `a76fa2d`)
1. **Progressi**: ogni partita analizzata è salvata in forma compatta; precisione nel tempo, fasi dove si perdono punti,
   errori ogni 100 mosse, aperture da sistemare, **finali per tipo**.
2. **Allenati**: svista ed errori diventano esercizi (trova la mossa giusta sulla scacchiera) con **ripasso a intervalli crescenti**.
3. **Piano di preparazione** contro l'avversario, con anteprima delle linee su una piccola scacchiera.
4. **Immagine da condividere** (PNG 1080×1080 generato in locale).
5. **Apri su Lichess**: copia il PGN annotato e apre la pagina di importazione; l'utente incolla, l'estensione non invia nulla.
6. **Motore completo opzionale** (~95 MB): non è nel pacchetto dello store (niente codice remoto); si scarica con uno script e si
   attiva con un flag di build.

## Fase 5 – Pubblicazione e controlli (`928ab98`, `aec9acb`, `36bd92e`, `001846b`, `e71502c`, `d5b4ee1`, `a3cd18d`, `9ab22b1`)
1. Pacchetto per il **Chrome Web Store** (script di build, scheda, giustificazione dei permessi, licenze, screenshot generati con dati di esempio).
2. **Diagnostica** copiabile: controlla pagina attiva, API di chess.com, archivio, avvio automatico, motore e archivio locale.
3. README riscritta, **CI su GitHub** (test veloci + pacchetto leggero) e **test end-to-end** in Chromium con l'estensione caricata e chess.com simulato.
4. Un errore trovato dalla CI (richieste a file inesistenti nel pacchetto leggero) ha portato a sostituire la verifica con un flag di build.
5. Accessibilità della scacchiera di allenamento (tastiera ed etichette per lettori di schermo).

## Fase 6 – Pulizia del codice e robustezza (`d465d22` → `97b286f`, `9989b19`)
Dopo aver elencato i miglioramenti possibili, sono stati fatti in quest'ordine:

1. **Divisione di `sidepanel.js`** in `app.js` e un modulo per scheda (`views/*.js`). Un test end-to-end ha subito rivelato una
   dimenticanza (il modulo dello scouting non era importato) e il problema è stato corretto prima di pubblicare.
2. **Errori ignorati registrati** (`errlog.js`) e mostrati nel rapporto di Diagnostica.
3. **Quota di storage**: la cache dei mesi di chess.com ha ora un tetto (24 mesi, i più vecchi scartati).
4. **Sicurezza HTML**: un test statico verifica che i campi che arrivano da fuori (nomi, titoli, messaggi) passino sempre da `esc()`.
5. **Lingue in file separati** (`locales/it.js`, `locales/en.js`): per aggiungerne una basta copiare e registrarla.
6. **Test dei flussi mancanti**: cambio lingua, tema della scacchiera, pulsante Lichess.
7. **Helper condivisi** tra le viste (immagini dei pezzi, conversione delle mosse).
8. **Esporta / importa i dati** in un file JSON (`backup.js`): unione senza duplicati, validazione, i progressi di ripasso esistenti prevalgono.
9. **Pannello Impostazioni** dietro un'icona a ingranaggio: lingua, tema, velocità, motore, analisi automatica, Diagnostica.
10. **Accessibilità**: test sui contrasti (livello AA) con correzione del colore d'accento nel tema chiaro; elenchi di partite ed errori usabili da tastiera.
11. **Stima del tempo rimanente** durante l'analisi e pulsante **Annulla**.
12. **Approfondisci questa posizione**: rianalisi di 6 secondi della posizione corrente, solo a revisione completata.
13. Un test della CI è risultato instabile (cliccava prima che il pannello fosse pronto): ora il pannello espone un segnale «pronto» e i test lo attendono.
14. **Messaggi d'errore chiari** (utente inesistente, troppe richieste, server, rete), **evidenziazione del campo username** alla prima
    apertura, test del **content script** su pagine chess.com simulate con layout diversi, e **informativa privacy pubblicabile**
    (`docs/privacy.html`, generata da `PRIVACY.md` e controllata da un test).

## Fase 7 – Interfaccia e grafica
Partendo dalle schermate reali in tema scuro e chiaro (generate con Playwright), sono state fatte queste scelte di progetto:

1. **Icona delle impostazioni**: sembrava un sole, ora è un ingranaggio.
2. **Intestazione**: logo e username scorrono via; resta fissa solo la barra delle schede (prima ~165 px fissi in un pannello stretto).
3. **Revisione della partita**: l'esito della mossa corrente è dentro il riquadro della scacchiera; «Immagine», «Lichess» e «PGN» in una riga da tre.
4. **Gerarchia nello scouting**: un **consiglio principale** in evidenza e gli altri consigli più sobri, raggruppati.
5. **Stati vuoti** con la mascotte dell'icona al posto delle forme generiche.
6. **Allenati**: **serie di giorni** e obiettivo giornaliero (5 esercizi), con regola chiara: la serie resta valida fino a ieri se oggi non ti sei ancora allenato, si spezza con un giorno saltato. I giorni sono inclusi nel backup.
7. **Barra compatta** nella revisione: quando la scacchiera esce dalla vista compare sotto le schede una riga con mossa corrente, mossa migliore e valutazione; un clic riporta alla scacchiera.
8. **Rifiniture**: segnale visivo a fine analisi, token di design condivisi (spaziature, curva di movimento, altezza dei bersagli), aree cliccabili più grandi.

Restano idee di design non fatte: illustrazioni dedicate per ogni stato vuoto, animazione per le mosse brillanti.

## Fase 8 – Preparazione alla pubblicazione del codice
Controllo di cosa serve a un repository pubblico, anche per la sicurezza:

1. **`SECURITY.md`** con segnalazione privata e principi di progetto; **`CONTRIBUTING.md`**, codice di condotta, modelli per issue e pull request.
2. **Impronte SHA-256** del motore e di chess.js in `THIRD_PARTY_NOTICES.md`, con test (`tests/integrity.test.mjs`); i file del motore *lite* risultano identici al pacchetto npm `stockfish@19.0.1`. Lo script che scarica il motore completo ora **verifica le impronte** e si ferma se non corrispondono.
3. **Dependabot** (npm e GitHub Actions), **CodeQL**, e **permessi minimi** (`contents: read`) nel workflow.
4. Nessun segreto trovato nel codice e nella cronologia.
5. **Primo esito di CodeQL** (4 segnalazioni): una era reale ma innocua (un `.replace` che sostituiva una stringa con sé stessa in `analysis.js`, rimosso); le altre tre erano in `extension/lib/chess.js`, libreria di terzi non modificata (ha un'impronta verificata da un test) e non raggiunta dall'estensione. Le cartelle `extension/lib`, `extension/engine` e `extension/pieces` sono escluse dalla scansione (`.github/codeql/codeql-config.yml`). Un aggiornamento di chess.js va fatto dal progetto originale.
6. **Verifica finale**: 86 test veloci, 19 end-to-end, pacchetto `npm run pack` di 1,5 MB senza file di test, `.env` o mappe, motore completo escluso.

Da fare dalle impostazioni di GitHub o con una decisione del titolare: protezione del ramo `main`, attivare la segnalazione privata delle vulnerabilità e la scansione dei segreti, controllare perché GitHub non riconosce la licenza, dichiarare la licenza di icona e mascotte, scegliere un nome senza «chess.com» nel titolo dello store, e decidere se cambiare l'email personale visibile nel primo commit.

## Fase 9 – Confronto con i maestri (opzionale)
Richiesto esplicitamente dall'utente, dopo che era stato tenuto fuori per motivi di privacy. Scelte fatte per non tradire il principio «tutto in locale»:

1. **Spento di default**. Nelle Impostazioni c'è un interruttore che dichiara a chiare lettere che le posizioni vengono inviate a Lichess.
2. **Permesso facoltativo**: `optional_host_permissions` per `https://explorer.lichess.ovh/*`. Chrome lo chiede solo quando si attiva l'interruttore e viene rimosso quando si spegne; se l'utente rifiuta, l'opzione resta spenta. All'avvio l'opzione resta attiva solo se anche il permesso è ancora concesso.
3. **Dati minimi**: va fuori solo la posizione (FEN senza numero di mossa), niente username né partita. Un test controlla l'indirizzo delle richieste.
4. **Gentile col servizio**: richieste una alla volta, distanziate di 700 ms, attesa di 350 ms mentre si scorrono le mosse, cache in memoria.
5. **Cosa mostra**: sotto le mosse migliori, le mosse più giocate dai maestri nella posizione con percentuali bianco/patta/nero, l'evidenza della mossa che hai giocato («giocata da N maestri» oppure «nessun maestro l'ha giocata») e le partite di riferimento con link a Lichess. I nomi arrivano da fuori e passano da `esc()`.
6. Informativa privacy, scheda dello store e `SECURITY.md` aggiornate.

Limite noto: dall'ambiente di sviluppo `explorer.lichess.ovh` non era raggiungibile, quindi la funzione è provata solo con risposte simulate. Se Lichess richiede un accesso per questo servizio (risposta 401/403) l'estensione mostra un messaggio chiaro e non funziona finché non lo si gestisce.

## Fase 10 – Giro di miglioramenti (codice e funzioni)
Partendo da un elenco di cosa farebbe una persona nuova al progetto e un utente, è stato fatto tutto:

**Codice**
1. **`ARCHITECTURE.md`**: mappa delle cartelle, dei moduli puri, delle chiavi di storage e delle regole da non rompere.
2. **Template HTML sicuro** (`html.js`, `h\`…\``): ogni valore interpolato è protetto di default; usato nelle viste nuove, con test dedicati. Le viste più vecchie usano ancora `esc()` (coperte dal test statico).
3. **`views/game.js` diviso** in `game.js` (elenco, analisi, azioni), `review.js` (riquadri) e `board.js` (scacchiera e mosse migliori).
4. **ESLint funzionante** (flat config) e **controllo dei tipi** con `tsc` sui moduli puri via JSDoc: entrambi nella CI. Sono emersi e corretti un array sparso e alcune forme dei dati.
5. **Test e2e più veloci**: due alla volta (ognuno ha il suo profilo Chromium) e niente attese fisse (il content script si interroga finché risponde).

**Funzioni**
6. **Schemi ricorrenti** (`patterns.js`): dopo 12 partite, fino a 4 osservazioni (fase debole, colore, ritmo, effetto dopo una sconfitta, sviste ovunque, apertura debole) con un consiglio ciascuna.
7. **Allenamento di oggi** (`pickDaily`): 5 esercizi, i più utili prima, mai più di 2 per partita.
8. **Impara questa linea**: la linea del piano di preparazione diventa esercizi di ripasso.
9. **PGN incollato** (`pgn.js`): solo partite terminate; se non sei uno dei giocatori la revisione non salva statistiche.
10. **Partite da Lichess** (`lichess.js`, facoltativo, permesso richiesto solo al clic).
11. **Segno sull'icona** a fine analisi se non guardi il pannello (nessun permesso in più).
12. **Spagnolo, tedesco e francese**; la lingua del browser è riconosciuta; test su chiavi, segnaposto e traduzioni mancanti.

Non verificato: Lichess reale (partite e confronto) e traduzioni da parte di madrelingua.

## Come è verificato
- **107 test veloci** (`npm test`): logica pura, chiavi di traduzione, contrasti AA, sicurezza dell'HTML, backup, errori, informativa.
- **25 test end-to-end** (`npm run test:e2e`): Chromium con l'estensione caricata e API di chess.com simulate.
- **CI su GitHub**: entrambi i gruppi su ogni push della pull request.

## Cosa non è stato verificato
- **Il sito reale di chess.com.** Selettori della pagina, riconoscimento della fine partita e ritardo di comparsa nell'archivio
  pubblico sono stati provati solo su pagine simulate. È il primo test da fare: aprire una partita finita, premere **Analizza partita
  aperta** e, se serve, usare **Diagnostica** (Impostazioni) per ottenere un rapporto da condividere.
- **Il confronto con i maestri** (fase 9) è provato solo con risposte simulate di Lichess: il servizio reale non era raggiungibile
  e potrebbe richiedere un accesso.
- Il **watcher dell'analisi automatica** è coperto da un test end-to-end su una pagina chess.com simulata (rileva la partita aperta e avvia l'analisi), ma non è provato sul sito reale.

## Da fare a mano
1. Provare su chess.com reale (vedi sopra).
2. **GitHub Pages** è già attivo (cartella `/docs`): l'indirizzo pubblico dell'informativa è pronto.
3. Creare l'account sviluppatore Chrome e caricare lo zip di `npm run pack`.
4. Decidere il merge della pull request.

## Fase 11 – Aperture
- **Dati**: `scripts/build-openings.mjs` scarica i TSV di `lichess-org/chess-openings` (CC0), toglie i numeri di mossa, verifica ogni linea con chess.js e scrive `extension/data/openings.js` (357 KB, 3865 righe). Nessuna rete a runtime.
- **`openings.js`** (puro, testato): `identify` (variante più lunga che coincide con le mosse), `lookup` (dal nome di chess.com, con ripiego sul prefisso), `search` (nome o ECO), famiglie.
- **Scheda Aperture**: elenco delle famiglie, ricerca, varianti con anteprima della posizione (stessa scacchierina dell'Avversario) e «Impara con il Bianco/Nero» (esercizi `kind: 'line'` con `book: true`).
- **Collegamenti**: pulsante libro nelle aperture dell'avversario e in quelle deboli dei Progressi; sopra la revisione il nome dell'apertura giocata.
- **Guide scritte** (`data/guides.js`): idea, piano di gioco e cosa evitare per 30 aperture principali (con colore, livello, stile e linea principale con anteprima), in italiano e inglese (le altre lingue mostrano l'inglese). Testi scritti per AfterMate, consigli generali: test controllano che ogni famiglia esista e che le tre parti ci siano.

## Fase 14 – Avvio guidato, sito e release
- **Primo avvio** (`views/intro.js`): guida in 3 passi una sola volta (`onboarded` in `chrome.storage.local`), riquadro «Novità» a ogni nuova versione (`seenVersion`), link «Segnala un problema» (apre le Issues di GitHub in una scheda nuova, nessun permesso) e «Rivedi la guida». Con la guida aperta il resto della pagina è `inert`. I test e2e partono a primo avvio concluso (`withPanel({ onboard: true })` per provarlo).
- **A ogni release**: aggiornare i testi `wn.*` (un test controlla che `wn.title` citi la versione del manifest), rigenerare gli screenshot (`scripts/store-screenshots.cjs`, per lingua con `LOC`), il PDF e `docs/img`. Le schermate della guida e quelle del gioco contro il computer sul sito si rifanno con `node scripts/play-screenshots.mjs`.
- **Medie per fascia**: `extension/data/bands.js` si rigenera con `scripts/build-bands.mjs` da un mese dell’archivio di database.lichess.org (anche solo il primo GB: `zstd -dc file | node scripts/build-bands.mjs AAAA-MM`). Nessuna rete a runtime.
- **Sito** (`docs/index.html`, `docs/en.html`, GitHub Pages sulla cartella `/docs`): nessuna risorsa esterna (lo controlla `tests/site.test.mjs`).
- **Release automatica** (`.github/workflows/release.yml`): un tag `vX.Y.Z` uguale alla versione del manifest crea il pacchetto e lo allega a una release su GitHub. Non provata su GitHub: verificare alla prima release.
- **Schede dello store** nelle 5 lingue in `store/LISTING.md` (italiano) e `store/listing/` (traduzioni non riviste da madrelingua).

## Fase 15 – Repertorio, Anki, controlli
- **Il mio repertorio** (`repertoire.js`, `views/openings.js`): «Salva nel repertorio» (Bianco/Nero) su ogni variante; le linee stanno in `chrome.storage.local` alla chiave `rep:lines`, sono incluse in esporta/importa (`backup.js`) e «Allena tutto il repertorio» crea esercizi `book` con `lineItems`. Servono lo username in alto (gli esercizi sono suoi): senza, il pulsante lo dice.
- **Esporta per Anki** (`anki.js`, scheda Allenati): file `#separator:tab` con fronte (consegna, FEN, collegamento a Lichess), retro (mossa migliore, alternative) ed etichetta; ogni campo è escapato.
- **Le aperture che giochi di più** (Progressi) e **scorciatoie da tastiera** (Impostazioni).
- **Controlli nuovi**: etichette dei pulsanti brevi in ogni lingua (`tests/labels.test.mjs`), nessuno scorrimento orizzontale a 340 px in 5 lingue, accessibilità (nomi, alt, id), immagini promozionali (`scripts/promo-tiles.cjs` → `store/promo/`).
- **Non fatto**: confronto visivo automatico degli screenshot (fragile con font e animazioni), scouting di utenti Lichess (richiede più lavoro e prove con dati reali), ottimizzazione dell'avvio del motore.

## Fase 16 – Efficienza del codice
Misure fatte prima di cambiare (pannello su Chromium, dati simulati): avvio fino a «pronto» ≈ 0,2 s, memoria JS ≈ 3 MB, ricerca nelle 3865 aperture ≈ 3 ms, costruzione del libro ≈ 16 ms (una volta, al primo uso della scheda Aperture). Su questi punti non serviva intervenire; il tempo di analisi è dominato dal motore (`go movetime`).
- **Cache con limite di byte** (`lru.js`): le cache di mesi chess.com (`cc:`) e di analisi (`an:`) avevano solo un limite di elementi; 24 mesi di un giocatore attivo potevano superare la quota di 10 MB di `chrome.storage.local` e le scritture fallivano in silenzio. Ora al massimo 12 mesi e 4 MB, 15 analisi e 3 MB; il vecchio formato del registro è letto e ripulito alla prima scrittura. Un solo codice per le due cache.
- **Script di contenuto**: l'osservatore delle modifiche della pagina non fa più lavoro fuori dalle pagine di partita o dopo il suggerimento «partita finita» (prima rimetteva un timer a ogni modifica di qualsiasi pagina di chess.com). Nuovo test e2e con una pagina simulata.
- **Qualità**: ESLint più severo (variabili inutilizzate come errore, `eqeqeq`, `prefer-const`, `no-var`), controllo dei tipi esteso a 9 moduli in più, rimosso codice morto (`LOGO`).
- **Non fatto**: motore multi-thread (richiede un'altra build di Stockfish e intestazioni COOP/COEP), compressione dei dati delle aperture (≈ 90 KB nello zip), riscrittura del CSS (nessun vantaggio misurabile a runtime).

## Fase 17 – Dati rovinati e link di sostegno
- **Lettura prudente dei dati salvati** (`sanitize.js`): un test con valori rovinati in `chrome.storage.local` (stringhe al posto di elenchi, voci incomplete, tipi sbagliati) ha trovato errori reali (`filter is not a function` in Allenati, Progressi e import). Ora ogni lettura di `tr:items`, `st:records`, `tr:days`, `rep:lines` passa dai pulitori e scarta ciò che non serve; l'esportazione/importazione usa gli stessi controlli (più severi: un esercizio deve avere posizione e mosse).
- **Link «Offrimi un caffè»**: `extension/config.js` (`SUPPORT_URL`, vuoto = nessun pulsante) e `scripts/set-links.mjs --coffee <https://…>` che aggiorna in un colpo codice, informativa privacy («Sostegno volontario»), README e sito; `--coffee ''` lo toglie. Un test controlla che, se il link c'è, la privacy lo dichiari. Nessuna funzione dipende dalla donazione.

## Fase 18 – Verifica GDPR (non è una consulenza legale)
**Esito:** l'estensione tratta i dati solo sul dispositivo dell'utente e non li invia allo sviluppatore, quindi lo sviluppatore non è, di norma, titolare né responsabile di quei dati; resta però utile (e richiesto dagli store) una informativa completa. Prima dell'audit mancavano: ruoli e contatto, base giuridica, destinatari e trasferimenti extra-UE, conservazione, diritti esercitabili, reclamo, minori, versione inglese e un modo di cancellare **tutto**.
- **Informativa** in italiano e inglese (`PRIVACY.md`, `PRIVACY.en.md` → `docs/privacy*.html`); corretto anche il generatore, che non rendeva i link `[testo](url)` (restavano scritti a mano nella pagina pubblica).
- **«Elimina tutti i dati»** (Impostazioni): `chrome.storage.local.clear()` + revoca del permesso Lichess + ricarica; collegamento all'informativa nelle Impostazioni e nella guida iniziale; avviso sul rapporto diagnostico (contiene username e ID partite).
- **Controlli automatici**: `tests/network.test.mjs` (indirizzi consentiti, permessi), `tests/privacy.test.mjs` (sezioni GDPR in it/en, stessi link, pagine aggiornate), `tests/e2e` (cancellazione completa, link nella lingua giusta).
- **Da decidere/fare a mano**: l'identità e il contatto pubblici dello sviluppatore (oggi: segnalazioni su GitHub; email facoltativa con `node scripts/set-links.mjs --contact <email>`); se un giorno ci fossero raccolta di dati, account, pubblicità o un server, serve rifare la valutazione (basi giuridiche, registro dei trattamenti, eventuale DPIA); per un parere vincolante rivolgersi a un legale o al Garante.

## Fase 19 – Lezioni sulle aperture e uscita dal libro
**Autocritica sulle guide precedenti:** tre frasi generiche per apertura, nessuna mossa spiegata, nessuna trappola, nessuna verifica con il motore (solo che la linea principale fosse legale), testi scritti da me senza revisione di un giocatore forte.
- **Lezioni** (`data/lessons.js`, caricate solo alla scheda Aperture): prima per 10 aperture, poi estese a 20 (Scozzese, Viennese, Petrov, Nimzo-Indiana, Grünfeld, Inglese, Pirc, Olandese, Semi-Slava, Catalana) e infine a tutte le 30 con guida (Alfiere, Quattro Cavalli, Alekhine, Benoni, Est-Indiana di Donna, Réti, Moderna, Bogo-Indiana, Gambetto di Re, Philidor), 4–5 mosse chiave commentate (ognuna con la sua scacchiera), trappole e deviazioni. Le trappole e le linee sono state controllate con Stockfish (`node scripts/verify-lines.cjs traps|lessons|main`): i due matti sono matti, «Arca di Noè» ed «Elefante» valgono −4/−4,5, il Fegato fritto +1,2, tutte le linee principali sono tra −0,5 e +0,8. Il controllo ha già corretto un testo che prometteva un vantaggio al Bianco in una linea in realtà equilibrata (Londra).
- **Test** (`tests/lessons.test.mjs`): linee legali, mosse chiave ordinate e dentro la linea, testi completi, matti veri e **numero di mossa del commento = mossa mostrata** (questo test ha trovato 4 errori di numerazione miei nelle prime 10 lezioni e altri 2 nelle successive 10 e 2 nelle ultime 10: «5...Bb4+» invece di 6, «9.c3» invece di 8, «7.h4» invece di 6, «6.Be3 e5 7.Nb3»).
- **Uscita dal libro** (`openings.js → exit`, `views/review.js`): dalla quarta semi-mossa dice «la teoria nota arriva alla mossa N, poi il Bianco/Nero (tu) ha giocato X; il libro conosceva: …». Il libro elenca linee con un nome: un'uscita non è per forza un errore.
- **Limiti**: ogni apertura con guida ha anche la lezione (un test lo impone); le aperture del database senza guida (circa 120 famiglie) mostrano solo le varianti. Testi solo in italiano e inglese e non rivisti da un giocatore forte: il motore controlla le mosse, non la qualità didattica. Il repertorio dell'avversario non è collegato alle lezioni.

## Fase 20 – Puzzle per ogni apertura
- **Generazione** (`scripts/build-puzzles.cjs` → `data/puzzles.js`, file generato): dalle lezioni si prendono la posizione prima di ogni mossa chiave («move») e prima del colpo decisivo di una trappola («tactic», `traps[].puzzle` = semi-mossa del vincitore). Stockfish (1 s, 3 linee) li controlla: «move» vale se la mossa della lezione è tra le prime tre entro 40 cp dalla migliore (valgono anche le altre entro 40 cp); «tactic» deve essere l'unica mossa buona (almeno 80 cp sulla seconda). 140 candidati, 119 puzzle tenuti in 30 aperture; scartati 21 (per lo più le prime mosse, dove l'apertura non è la mossa «migliore» in senso assoluto, e l'Arca di Noè, dove più mosse vincono). Il motore è lo stesso di Allenati ma il risultato può variare di poco a ogni rigenerazione.
- **Uso**: pulsante in fondo alla lezione → `puzzleItems` (`training.js`) crea esercizi `kind: 'line'` con `book: true`, `puzzle`, `note` (spiegazione della lezione nella lingua) → Allenati (ripasso a scatole, obiettivo giornaliero). Servono lo username (gli esercizi sono suoi).
- **Test** (`tests/puzzles.test.mjs`): ogni apertura con lezione ≥ 2 puzzle, posizioni e mosse legali, lato giusto, **allineamento con le lezioni** (se cambi una lezione il test chiede di rigenerare), esercizi validi per i controlli sui dati salvati; e2e: dal pulsante all'esercizio con la spiegazione.
- **Limiti**: pochi puzzle per apertura (da 2 a 6) e quasi tutti «mossa di teoria», non rompicapi; i testi di spiegazione sono quelli delle lezioni (italiano e inglese).

## Checklist prima di dire «fatto»
1. `npm run lint && npm run typecheck && npm test && npm run test:e2e` tutti verdi (un test instabile si indaga, non si ignora).
2. Screenshot reali del pannello (440 px) di ogni schermata toccata, in almeno due lingue: niente testi troncati, niente elementi fuori posto.
3. Se la funzione usa dati esterni, prova con i casi limite (nomi lunghi, dati mancanti, risposta d'errore).
4. Ogni testo nuovo ha la chiave in tutte le lingue; la fonte di ogni dato incluso è in `THIRD_PARTY_NOTICES.md` con licenza e SHA-256.
5. Dire chiaramente cosa **non** è stato provato (chess.com e Lichess reali, traduzioni da madrelingua).
6. Non toccare il lavoro non salvato mentre un processo è in corso (per confronti usare una copia separata, non `git stash`).

## Fase 12 – Lichess: niente confronto con i maestri, sì analisi delle partite
- **Rimosso il confronto con i maestri** (fase 9): l'explorer di Lichess può richiedere un login e dal mio ambiente non era verificabile; meno permessi, meno servizi da mantenere. Via `masters.js`, la vista, il permesso `explorer.lichess.ovh`, l'interruttore nelle impostazioni e i test.
- **Analisi di una partita Lichess** (`lichess.js`: `parseLichessId`, `lichessGame`): link o ID nel riquadro del selettore «Lichess» (scheda Partita), oppure «Analizza partita aperta» da una scheda lichess.org (visibile solo se il permesso facoltativo è già concesso: nessun content script nuovo). Solo partite **terminate** (stato diverso da `created`/`started`), solo scacchi standard; se non sei uno dei due giocatori la revisione è dal Bianco e senza statistiche.
- **Non provato con Lichess reale** (dal mio ambiente non è raggiungibile): formato JSON di `/game/export/{id}` verificato sulla documentazione, risposte simulate nei test.

## Fase 13 – Verso la pubblicazione
- **Nome**: resta «AfterMate»; dal nome dell'estensione è stato tolto «chess.com» (chess.com chiede di non usare il suo nome per strumenti di terzi). Il nome è localizzato (`extName` in `_locales`, 5 lingue) e la descrizione cita chess.com e Lichess. Versione 1.1.0.
- **Scheda dello store** (`store/LISTING.md`) riscritta: fair play in apertura, funzioni attuali, scopo unico, permessi, dichiarazione dati, note per la revisione.
- **Screenshot**: 5 (analisi, scouting, piano, aperture, progressi), rigenerati con `scripts/store-screenshots.cjs`.
- **Pacchetto** provato: zip 1,8 MB, installato da zip senza errori, nome e versione corretti.
- **Da fare a mano**: account sviluppatore, diritti su icona e mascotte, prova su chess.com e Lichess reali.


## Fase 21 – Partite celebri
- `scripts/fetch-games.mjs` scarica da Wikipedia (curl, host `en.wikipedia.org` solo in fase di sviluppo, **non** nel plugin) il movetext e lo verifica: mosse legali, numerazione continua, cognomi, confronto con i diagrammi. Le pagine che non superano i controlli sono scartate.
- `scripts/build-games.mjs` aggiunge apertura/ECO (database interno), valutazioni di Stockfish (300 ms a posizione), momenti critici e posizioni «trova la mossa» (mossa del vincitore unica, ≥ 80 cp sulla seconda) e scrive `extension/data/games.js`.
- UI in `extension/views/games.js` (selettore Aperture | Partite celebri, filtro per livello, viewer con frecce ← →). Esercizi: `gameItems` in `training.js`.
- Limiti: 17 partite; livello stimato dalla lunghezza; i testi «perché è famosa» sono sintesi nostre dalle voci di Wikipedia, non riviste da un giocatore forte.
- **Raccolta commentata (300 partite):** `node scripts/build-famous.mjs <cartella>` legge un file Markdown per partita, verifica le mosse, applica `scripts/famous-fixes.mjs` (commenti che erano scivolati sulla mossa vicina), analizza ogni posizione (200 ms) e scrive `data/famous/index.js` più file da 25 partite, caricati solo all’apertura. Le partite di Wikipedia presenti anche nella raccolta compaiono una volta sola.
- **Partita guidata:** in `views/games.js`; chi gioca trova le mosse della partita (le mosse legali diverse sono rifiutate senza muovere il pezzo), l’altro lato avanza con «Continua».
- Limiti: i commenti sono stati controllati solo con verifiche automatiche (catture, scacchi, pezzo e casa citati), non riletti uno per uno da un giocatore forte.

## Fase 22 – Schemi di matto
- `scripts/mates-lib.mjs` legge i diagrammi di «Checkmate pattern» (Wikipedia): se manca il re bianco lo aggiunge in una casa che non cambia il matto; verifica che sia scacco matto e cerca, «spostando indietro» un pezzo, una posizione precedente in cui il matto in 1 è unico.
- `scripts/build-mates.mjs` (27 schemi scelti a mano, testi it/en nostri, livello nostro) scrive `extension/data/mates.js`. UI: `views/mates.js`; esercizi: `mateItem` in `training.js`.
- Limiti: la posizione precedente è ricostruita dal programma (non è quella di una partita); i livelli sono una stima; finali (Lucena, Philidor…) non ancora coperti; testi non riletti da un istruttore.

## Fase 23 – Finali classici
- `scripts/build-endgames.mjs`: 6 posizioni (Lucena, 2 Philidor torre+pedone con tratto diverso, donna vs torre, torre+alfiere vs torre, re+pedone). Ogni disposizione deve comparire tra i diagrammi della pagina Wikipedia; Stockfish (6 s a posizione) conferma «vince/patta» (per Philidor 1749 trova matto in 19, come scritto dalla pagina). Esercizio solo se la mossa migliore è unica (≥ 150 cp sulla seconda): oggi solo Philidor con tratto al Bianco.
- UI `views/endings.js`; esercizio `endingItem` in `training.js`.
- Limiti: 20 finali; per le fortezze (alfiere sbagliato, torre e pedone contro alfiere, un’eccezione donna contro pedone) Stockfish non può confermare la patta: vale la didascalia di Wikipedia, il motore deve solo non smentirla (valutazione sotto 3 pedoni); il verdetto di re+pedone «davanti al pedone» è solo del motore; livelli stimati; non riletti da un istruttore.

## Fase 24 – Revisione, più contenuti, varianti raggruppate
- **Aperture**: le varianti di una famiglia sono raggruppate per nome (`groupRows` in `openings.js`): «Famiglia: Variante, Sottovariante» → un gruppo per variante con la linea base per prima, in ordine di codice ECO, filtro di ricerca nella famiglia. Prima erano un elenco piatto per lunghezza, con un tetto di 60 righe (la Najdorf, nella Siciliana, non si vedeva).
- **Revisione dei testi**: riletti guide e lezioni; corretti 2 errori di sostanza nel Benoni (3.d5 non «chiude la diagonale»; il pedone e4 non c'è ancora a 5.cxd5), una frase fuorviante nella Nimzo-Indiana, un'incoerenza nella Indiana di Donna e nella Bogo-Indiana. Restano non riletti da un giocatore forte.
- **Contenuti**: 17 partite (+Opera Game, Rotlewi–Rubinstein, Deep Blue–Kasparov 1996 g.1, Carlsen–Nepomniachtchi 2021 g.6; il parser accetta ora la mossa del Nero in un grassetto a parte), 27 schemi di matto con fino a 3 esercizi ciascuno, 20 finali.

## Fase 25 – Tattica, traduzioni dei contenuti
- `scripts/build-tactics.mjs`: 11 posizioni da Decoy, Interference, Discovered attack e Windmill (Wikipedia). La disposizione deve comparire tra i diagrammi della pagina e Stockfish (5 s) deve trovare come migliore la STESSA mossa scritta nel testo della pagina, con distacco ≥ 150 cp: altrimenti la voce viene scartata (nessuna scartata). UI `views/tactics.js`, esercizio `tacticItem` (campo `drill`: `tactic` è già il campo delle sviste).
- `extension/data/content-i18n.js`: traduzioni es/de/fr di partite (evento e «perché è famosa»), matti, finali e tattica; `studytext.js` (`pick`) sceglie la lingua con ripiego sull'inglese. Il test `tests/content.test.mjs` verifica che ogni voce abbia le tre traduzioni e che le mosse citate (Qxf6+…) coincidano con l'originale.
- Partite: 18 (+Kasparov contro il Mondo). Finali: 23 (+Lucena ponte alla quinta, Lucena di de la Villa, Philidor 1...Ra5: la mossa della didascalia è anche la migliore per il motore).
- Guide alle aperture: `data/guides-i18n.js` (30 aperture × es/de/fr × 3 paragrafi), test di completezza e di coerenza delle mosse citate. Accessibilità: focus riportato su pulsante/elenco dopo ogni cambio di vista (`focusIn`), scorciatoie ← → documentate nelle Impostazioni.
- Lezioni sulle aperture: `data/lessons-i18n.js` (passi, trappole, deviazioni × es/de/fr), con test di struttura (stesso numero di voci dei dati originali) e di coerenza delle mosse citate. Codice: filtro di livello condiviso (`levelChips`) nelle quattro viste di studio.
- Limiti: traduzioni non riviste da madrelingua; solo le spiegazioni dei puzzle (derivate dalle lezioni) restano in italiano e inglese.

## Protezione del ramo main (da impostare a mano su GitHub)
Il proxy di questa sessione non permette di creare regole sul repository: vanno impostate nell'interfaccia di GitHub (Settings → Rules → Rulesets → New branch ruleset): bersaglio il ramo predefinito (`main`), attiva «Restrict deletions» e «Block force pushes», e «Require status checks to pass» con i controlli `test` e `e2e`. Il flusso di lavoro (ramo di sviluppo → pull request → merge a controlli verdi) resta invariato.

## Fase 26 – GitHub Pages
- Pages attivo su `main` / `docs` (verificato: pagina principale, `en.html`, informativa it/en, CSS, immagini e PDF rispondono 200; tutti i link e le immagini interni esistono). `docs/.nojekyll` evita l'elaborazione Jekyll; `docs/404.html` per gli indirizzi sbagliati; metadati Open Graph, canonical e hreflang sulle due pagine principali.
- Il link «Informativa privacy» dell'estensione (onboarding, Impostazioni) ora apre la pagina web (`privacyUrl` in `config.js`) invece del file nel repository.
- Nota: tutto `docs/` è pubblico, anche questo file (`SVILUPPO.md`) e i PDF; non vi si tengono dati personali.

## Fase 27 – Guida utente e screenshot
- `scripts/store-screenshots.cjs` genera anche `8-partite.png`, `9-studio.png` e i ritagli del pannello per partite, matti, finali, tattica e varianti raggruppate (didascalie nelle 5 lingue in `CAPS2`). Guida utente: nuova pagina 9, numerazione aggiornata (11 pagine).
- Le varianti con lo stesso nome ma codici ECO diversi mostrano le ultime mosse accanto a «Linea base» per distinguerle.
- Set consigliato per lo store (max 5): analisi, scouting, aperture, partite celebri, studio.

## Fase 30 – Finali di torri
- 21 posizioni dalla pagina «Rook and pawn versus rook endgame» (disposizione verificata tra i diagrammi). Dove la didascalia non dice chi muove, il tratto è scelto da noi.
- `scripts/tablebase.mjs`: verdetto ed esercizi di tutti i finali vengono dalle tablebase di Lichess (`tablebase.lichess.ovh`, solo in sviluppo, mai nel plugin). Esercizio solo se una sola mossa conserva il risultato. Superati i limiti del controllo col motore descritti sopra (fortezze).

## Fase 31 – Forchette, inchiodature, infilate
- Le pagine Wikipedia sui tre motivi hanno solo diagrammi illustrativi: la fonte è il database dei puzzle di Lichess (CC0, `database.lichess.org`, solo in sviluppo). `scripts/build-motifs.mjs` ne legge l'inizio (~119 mila puzzle; serve `pip install zstandard`), tiene quelli con un solo tema fra i tre, popolarità ≥ 90, ≥ 1000 partite, deviazione ≤ 80, e ricontrolla la soluzione con Stockfish (migliore, ≥ 150 cp sulla seconda). 5 per motivo e livello = 45 posizioni in `data/motifs.js`.
- Tema e punteggio sono di Lichess; la spiegazione è la definizione del motivo più la soluzione completa. In Allenati si allena la prima mossa.

## Fase 32 – Mediogioco
- `scripts/build-strategy.mjs`: 22 lezioni da diagrammi di Wikipedia. Le case evidenziate sono calcolate dalla posizione (pedone isolato, arretrato, passato, doppiato, colonne aperte e semiaperte, avamposto, torre in settima); se la caratteristica manca la generazione si ferma. Per i passati il risultato coincide con la didascalia. Due esercizi (sfondamento di pedoni, due torri in settima) confermati da Stockfish.
- Limiti: i piani delle strutture sono riassunti dalla pagina «Pawn structure» e **non** sono verificati da un motore; testi e traduzioni non riletti da un giocatore forte o da un madrelingua. La scacchiera dei visualizzatori non usa più chess.js (i diagrammi strutturali non hanno i re).

## Fase 33 – Screenshot nelle 5 lingue
- `scripts/store-screenshots.cjs` salva le lingue diverse dall'italiano in `store/screenshots/<lingua>/`. Aspetta la fine dell'approfondimento (prima lo scatto poteva mostrare la barra ancora in corso).
- Guardando gli scatti sono emersi e sono stati corretti: singolare/plurale nei contatori della revisione, formato delle date in es/de/fr.

## Fase 34 – Partita contro il computer
- `play.js` (logica pura) e `views/play.js` (scheda Allenati). Il motore gioca soltanto: nessuna valutazione a schermo. Usa un'istanza di Stockfish separata da quella dell'analisi.
- Livelli 1–2: «Skill Level» 0 con profondità limitata e una quota di mosse a caso; 3–4: `UCI_Elo` (minimo 1320); 5: senza limiti. Elo stimato facendo giocare le configurazioni tra loro (60–80 partite per coppia) e contro `UCI_Elo` 1320: ~640, ~880, livello 3 ~1370 contro un nominale di 1400. Il 4 e il 5 non sono misurati.
- Fair play: `content.js` dice se la pagina è una partita non finita (indirizzo di partita senza elemento «game over»); in quel caso il computer non muove. Copre solo la scheda attiva di chess.com; il selettore non è verificato sul sito reale.
- Trovato con gli screenshot: la classe `.dot` delle case di destinazione si scontrava con quella delle legende e restringeva le case anche in Allenati. Ora è `.tgt`, con un controllo nel test end-to-end.

## Fase 35 – Web app
- `scripts/build-web.mjs` copia `extension/` in `docs/app/` (pubblicata con Pages) e aggiunge `web/`: `shim.js` sostituisce le poche API di Chrome (archivio su IndexedDB), `sw.js` mette tutto in cache, manifest e icone per l'installazione. CSP nel tag `meta`: rete solo verso `api.chess.com` e `lichess.org`.
- La copia generata sta nel repository perché Pages pubblica dal ramo; `tests/web.test.mjs` fallisce se non è aggiornata, `tests/e2e/web.test.mjs` la prova in un Chromium con schermo da telefono, anche senza rete.
- Non verificati: telefono Android vero, installazione, Lichess reale (CORS).

## Coordinate e modalità memoria
- **Pratica delle coordinate** (`views/coords.js`): 3 secondi per scelta, 3 vite, vista del Bianco o del Nero; scacchiera senza lettere né numeri. Il record (`co:best`, per lato) entra in esporta/importa. Cambiando app il tempo si ferma e riparte con una casa nuova.
- **Modalità memoria** (`views/play.js`): pezzi uguali o invisibili; niente pallini e si parte da qualsiasi casa, per non rivelare dove stanno i pezzi; 3 sbirciate; domande a sorpresa ogni 3–6 mosse, durante le quali l'ultima mossa è nascosta (altrimenti la risposta era scritta sotto la scacchiera) e non si chiede un pezzo appena mosso.

## Dalla 1.1.0 alla prova dal vivo
- **Profili e piano** (`profiles.js`, `plan.js`): un profilo locale per username; piano della settimana dai propri errori, consuntivo il lunedì, ripasso «a freddo».
- **Confronto con la fascia** (`bands.js`): medie per punteggio calcolate dal dump pubblico di Lichess e incluse nel pacchetto, senza nuovi permessi. `n` conta le prestazioni dei giocatori, non le partite.
- **Revisioni incrociate** (`revisioni/`): un secondo assistente controlla il codice, le segnalazioni si verificano e si rispondono nella stessa cartella. Corretti: diagnostica senza tempo massimo, obiettivo 0/0 di domenica, ripasso spuntato dagli esercizi di studio, serie di giorni al cambio dell'ora, piano perso con l'orologio indietro, dati importati rovinati.
- **Ancora da fare:** prova dal vivo (`revisioni/AFTERMATE-PROVE-DAL-VIVO.md`), pubblicazione, rilettura di testi e traduzioni.
