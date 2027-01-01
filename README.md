<p align="center"><img src="docs/img/wordmark.png" width="420" alt="AfterMate"></p>

# AfterMate – analisi e scouting per chess.com

Estensione Chrome (Manifest V3, pannello laterale) per **migliorare agli scacchi su chess.com**: analizza le tue partite
**già terminate** con Stockfish, studia l'avversario dai dati pubblici, misura i tuoi progressi e ti fa allenare sui tuoi errori. Puoi anche giocare contro il computer.
Tutto gira nel browser, senza server né account. Interfaccia in **italiano, inglese, spagnolo, tedesco, francese e portoghese (Brasile)**.

![Analisi partita](store/screenshots/1-analisi.png)

> **Stato del progetto.** Il codice è completo e coperto da 287 test automatici veloci e 91 test end-to-end (eseguiti anche in CI
> su GitHub); l'interfaccia è stata verificata in Chromium con dati simulati. Non è ancora stato provato su chess.com reale (l'ambiente di sviluppo non ci può accedere): al primo uso
> esegui la **Diagnostica** (vedi sotto) e segnala eventuali problemi.

## Funzioni

### Scheda «Partita» – analisi con Stockfish 19 (locale, WebAssembly)
- Le **3 mosse migliori** in ordine, con valutazione e variante, frecce sulla scacchiera e barra della valutazione.
- **Analisi a tempo adattivo**: passaggio veloce su tutta la partita (risultati subito consultabili), poi approfondimento
  automatico delle sole posizioni decisive (errori, sviste, matti mancati, tattiche).
- Mosse classificate (migliore, buona, imprecisione, errore, svista), **matti mancati**, **tattiche** (pezzo in presa,
  occasione mancata, mossa brillante), precisione per colore, grafico del vantaggio cliccabile, notazione cliccabile.
- **Gestione del tempo** (dai tempi nel PGN): tempo speso per mossa, zeitnot, mossa più lunga, errori sotto pressione.
- **Analisi automatica a fine partita** (disattivabile): con il pannello aperto su una partita, appena compare
  nell'archivio pubblico delle partite finite parte l'analisi.
- **Esporta PGN annotato** (eval, ?!/?/??, mossa migliore), **Apri su Lichess** (copia il PGN e apre la pagina di
  importazione; incolli tu) e **Immagine da condividere** (PNG 1080×1080 con esito, precisione, errori e grafico).
- **Partite di Lichess** (*facoltativo*): incolla il link di una partita terminata (o apri la partita su lichess.org dopo aver concesso il permesso) e viene analizzata come una di chess.com, con le stesse regole di fair play; solo scacchi standard. Si può anche caricare l'elenco delle proprie partite.
- **Cosa si ripete** (scheda Progressi, dopo 12 partite): fase debole, colore, ritmo, effetto di una sconfitta, sviste ricorrenti, apertura debole, ognuno con un consiglio.
- **Lezioni** (tutte le 30 aperture con guida): mosse chiave commentate con la scacchiera, **trappole** verificate con Stockfish e cosa fare se l'avversario devia. In **revisione**, sotto il nome dell'apertura, «Fuori dal libro» dice dove la partita esce dalla teoria nota e quali mosse conosceva il libro.
- **Puzzle per ogni apertura** (119, in tutte le 30 aperture): il pulsante «Allena i puzzle di questa apertura» in fondo alla lezione li trasforma in esercizi di Allenati, con la spiegazione della lezione dopo la risposta. Sono mosse chiave della teoria (valgono anche le alternative entro 0,4 pedoni dalla migliore) e colpi tattici delle trappole (unica mossa buona). Generati e controllati con Stockfish (`node scripts/build-puzzles.cjs`).
- **Approfondimenti** (Italiana, Spagnola, Siciliana, Caro-Kann, Gambetto di Donna, Francese, Sistema di Londra, Est-Indiana, Scandinava, Scozzese, Slava, Nimzo-Indiana, Grünfeld, Inglese, Gambetto di Re, Pirc, Viennese, Apertura d'Alfiere, Petrov, Philidor, Quattro Cavalli, Alekhine, Olandese, Benoni, Est di Donna, Semi-Slava, Catalana, Réti, Moderna e Bogo-Indiana): per ogni variante i piani dei due colori, gli errori da evitare e il perché di ogni mossa, nell’app e sul [sito](https://magagna999.github.io/AfterMate/approfondimenti.html) con scacchiere da giocare. In 29 aperture ci sono anche gli esercizi «Trova la mossa» presi dalle partite modello, e in 11 quelli «Punisci l’errore» sulle trappole. Testi in italiano e inglese.
- **Il mio repertorio** (scheda Lezioni): da ogni variante «Salva nel repertorio» (Bianco o Nero); le linee salvate stanno in cima all'elenco, con anteprima, e «Allena tutto il repertorio» le trasforma in esercizi. Fa parte di esporta/importa dati.
- **Esporta per Anki** (scheda Allenati): file di testo con fronte (consegna, posizione FEN e collegamento a Lichess), retro (mossa migliore e alternative) ed etichetta, da importare in Anki.
- **Scorciatoie da tastiera** elencate nelle Impostazioni.
- **Allenamento di oggi** (5 esercizi scelti tra i più utili) e **Impara questa linea**: la linea del piano di preparazione diventa esercizi.
- **Fonte delle partite**: nella scheda Partita il selettore **chess.com | Lichess** sceglie da dove prendere le partite. Con Lichess inserisci il tuo utente e carichi le partite, oppure incolli il link di una partita terminata (il permesso si chiede solo al clic). Sotto, «Incolla un PGN» analizza un PGN (solo partite terminate).
- **Primo avvio e novità**: una guida in 3 passi la prima volta, un riquadro «Novità» a ogni nuova versione; nelle Impostazioni trovi «Rivedi la guida iniziale» e «Segnala un problema o suggerisci un’idea» (apre le Issues di GitHub).
- **Segno sull'icona** a fine analisi se non stai guardando il pannello.
- **Stima del tempo rimanente** durante l'analisi e pulsante **Annulla**.
- **Approfondisci questa posizione**: rianalizza a fondo la posizione corrente (solo a revisione completata, non altera il riepilogo).
- Cache delle analisi, velocità regolabile, 4 temi di scacchiera.

### Scheda «Avversario» – scouting dai dati pubblici
- Profilo, rating e andamento nel tempo, forma recente, come vince e come perde, scontri diretti con te.
- Aperture e **repertorio** (prima mossa, risposte a 1.e4/1.d4, linee più giocate con frequenza e punteggio).
- Gestione del tempo dell'avversario (quanto va in zeitnot, quanto gioca in fretta).
- **Consiglio principale** in evidenza (il punto più sfruttabile) e gli altri consigli raggruppati in modo più sobrio.
- **Piano di preparazione**: cosa giocare con il bianco (la prima mossa contro cui rende meno), cosa aspettarti con il
  nero e il suo punto debole, consigli sul ritmo; le linee tipiche si aprono su una piccola scacchiera.

![Scouting](store/screenshots/3-scouting.png)
![Piano di preparazione](store/screenshots/6-piano.png)

### Scheda «Lezioni»
- Il database aperto di Lichess (CC0) è **dentro l'estensione**: 3865 aperture e varianti, 149 famiglie, anche senza connessione.
- Cerca per nome o codice ECO (es. «Najdorf», «B90»), scorri le varianti, guarda la posizione su una scacchiera e premi **Impara con il Bianco / il Nero**: ogni tua mossa della linea diventa un esercizio in Allenati.
- Per 30 aperture principali (Italiana, Spagnola, Siciliana, Francese, Caro-Kann, Gambetto di Donna, Londra, Indiana di Re…) c'è una **guida breve**: l'idea, il piano di gioco e cosa evitare (nelle 6 lingue).
- **Partite celebri** (selettore in alto): 300 partite commentate mossa per mossa, divise per protagonista (prima i campioni del mondo) o tutte insieme per livello, con il contesto, le lezioni da ricordare, grafico della valutazione, momenti critici, «Allena le mosse del vincitore» e la **partita guidata**: scegli il colore, trovi tu le mosse giocate e leggi il commento di ognuna. I commenti sono in italiano.
![Partite celebri](store/screenshots/8-partite.png)
![Matti, finali e tattica](store/screenshots/9-studio.png)

- Dai pulsanti con il libro nelle aperture dell'avversario, nelle aperture deboli dei Progressi e sopra la revisione si salta alla variante giusta.

### Scheda «Progressi»
Ogni partita analizzata viene salvata in locale in forma compatta. Il riepilogo mostra precisione media e andamento,
**dove perdi più punti** (apertura / mediogioco / finale), errori ogni 100 mosse, risultati per colore e ritmo,
**aperture da sistemare** e statistiche per **tipo di finale** (pedoni, torri, donne, alfieri, cavalli…).

**Tu e la tua fascia**: precisione, errori, fasi e aperture accanto alle medie dei giocatori di Lichess con punteggio simile, calcolate
dall'archivio pubblico (CC0) e incluse nell'estensione (`scripts/build-bands.mjs`), senza nuovi permessi. I punteggi di Lichess non coincidono
con quelli di chess.com e il motore è diverso: sono un riferimento di massima.

![Progressi](store/screenshots/5-progressi.png)

### Scheda «Allenati»
Ogni tua svista o errore diventa un **esercizio**: stessa posizione, trova la mossa giusta cliccando sulla scacchiera
(sono accettate la migliore e le alternative quasi equivalenti). Ripasso a intervalli crescenti (1, 3, 7, 14, 30 giorni;
subito se sbagli). In cima alla scheda trovi la **serie di giorni di allenamento** e l'obiettivo giornaliero (5 esercizi).

**Piano della settimana**: dopo 3 partite analizzate, fino a tre obiettivi (errori, fase più debole, apertura) e attività di circa 15 minuti
al giorno; si rinnova il lunedì con il consuntivo. **Ripasso a freddo**: le posizioni sbagliate, senza contesto finché non rispondi.

### Pratica le coordinate (scheda Allenati)
Compare il nome di una casa e va toccata sulla scacchiera senza lettere né numeri: 3 secondi per scelta, 3 vite, vista del Bianco, del Nero o a caso. Il record resta sul dispositivo, separato per lato.

### Gioca contro il computer (prima schermata o scheda Allenati)
Colore a scelta (o a caso), cinque avversari (uno per livello) da battere per sbloccare serie di pezzi e scacchiere, **annulla mossa**, **abbandona** e, a partita finita, **analizzala** come le altre. La partita resta salvata se chiudi il pannello. Durante il gioco non ci sono suggerimenti né valutazioni, e il computer non muove se nella scheda attiva c'è una partita di chess.com non finita. Le partite col computer non entrano nelle statistiche dei Progressi.

**Modalità memoria:** sotto il colore si sceglie tra pezzi normali, **tutti uguali** (dischetti) o **invisibili**. Niente pallini delle mosse, resta scritta solo l'ultima mossa, tre sbirciate di 3 secondi a partita; ogni tanto arriva una domanda («Dove si trova la regina nera?») e una risposta giusta rende una sbirciata. A fine partita i pezzi ricompaiono e la vittoria vale per i premi.

| Livello | Elo indicativo | Come è ottenuto |
|---|---|---|
| 1 Principiante | ~600 | Stockfish al minimo, profondità 1, una mossa su 5 a caso |
| 2 Facile | ~900 | Stockfish al minimo, profondità 3, una mossa su 10 a caso |
| 3 Medio | ~1400 | limite di forza di Stockfish (`UCI_Elo` 1400) |
| 4 Difficile | ~1900 | limite di forza di Stockfish (`UCI_Elo` 1900) |
| 5 Massimo | 2500+ | Stockfish senza limiti, 1,5 s a mossa |

I livelli 1–3 sono stati stimati con qualche centinaio di partite tra le configurazioni, avendo come riferimento Stockfish limitato a 1320; il 4 e il 5 non sono stati misurati. Sono Elo «da motore», non punteggi di chess.com o Lichess: l'ordine è affidabile, il numero è orientativo.

### Impostazioni (icona a ingranaggio) e dati
Ogni username scritto in alto è un **profilo locale** con esercizi, statistiche e piano propri (non è un accesso protetto).
Un profilo rimasto senza dati (per esempio un nome scritto male) si toglie da solo quando passi a un altro.
Lingua, tema della scacchiera, velocità, motore, analisi automatica e **Diagnostica** sono raccolti in un unico pannello.
Nella scheda Progressi, **Esporta dati / Importa dati** salvano e ripristinano statistiche, esercizi e impostazioni in un file JSON
sul tuo dispositivo (utile se cambi computer o reinstalli).

### Grafica e usabilità
Intestazione che scorre via con la pagina (resta fissa solo la barra delle schede, per avere più spazio), mascotte negli stati vuoti, esito della mossa corrente dentro il riquadro della scacchiera, azioni finali in una riga, segnale visivo a fine analisi, una **barra compatta** (mossa, migliore, valutazione) che compare quando la scacchiera esce dalla vista, aree cliccabili di almeno 36–38 px e movimento ridotto rispettato.

### Robustezza e accessibilità
Messaggi d'errore chiari (utente inesistente, troppe richieste, server o rete non raggiungibili), campo username evidenziato alla prima
apertura, elenchi e scacchiera di allenamento usabili da tastiera, contrasti verificati a livello AA in tema chiaro e scuro.

## Web app (telefono)
`https://magagna999.github.io/AfterMate/app/` è la stessa AfterMate nel browser del telefono: su Android, dal menu di Chrome, **Installa app** (o «Aggiungi a schermata Home»). Dopo il primo avvio funziona anche senza rete, tranne il download delle partite. I dati restano sul telefono e **non** si sincronizzano con l'estensione: per spostarli usa Esporta / Importa dati.

Rispetto all'estensione mancano le funzioni che richiedono una scheda di chess.com accanto: «Analizza partita aperta», rilevamento dell'avversario, analisi automatica e Diagnostica. Anche il blocco del computer durante una partita di chess.com non c'è. L'autore l'ha provata in parte su iPhone Safari; la prova completa è ancora da fare (Android non provato).

Si genera da `extension/` più `web/` con `node scripts/build-web.mjs` (cartella `docs/app/`, da non modificare a mano; un test controlla che sia aggiornata).

## Fair play
L'analisi con motore è volutamente limitata alle **partite già terminate** (lette dall'archivio pubblico): durante una
partita in corso l'aiuto di un engine è vietato dal regolamento di chess.com. Lo scouting usa solo dati pubblici.

## Installazione (sviluppo / uso personale)
1. `chrome://extensions` → attiva **Modalità sviluppatore**.
2. **Carica estensione non pacchettizzata** → seleziona la cartella `extension/`.
3. Apri chess.com, clicca l'icona per aprire il pannello laterale e inserisci il tuo username.

Requisiti: Chrome ≥ 114. Per sviluppare/testare: Node ≥ 20.

## Primo test su chess.com (consigliato)
La lista completa, passo per passo (chess.com, Lichess, iPhone), è in [`revisioni/AFTERMATE-PROVE-DAL-VIVO.md`](revisioni/AFTERMATE-PROVE-DAL-VIVO.md). In breve:

1. Apri una **tua partita già finita** (`…/game/live/ID`) e premi **Analizza partita aperta**.
2. Se qualcosa non funziona, in fondo al pannello apri **Diagnostica** → «Esegui diagnostica» → «Copia» e allega il
   rapporto alla segnalazione: controlla pagina attiva, API di chess.com, archivio, avvio automatico, motore e archivio locale.
3. Prova **Gioca contro il computer** con una tua partita di chess.com ancora in corso nella scheda attiva (il computer non deve muovere) e con una finita (deve muovere): il riconoscimento della fine partita nella pagina non è verificato sul sito reale.
4. Punti non verificabili in sviluppo: risposta dell'archivio delle partite, ritardo tra fine partita e comparsa
   nell'archivio, riconoscimento «game over» nella pagina (se non scatta, il controllo lento di riserva lo compensa).

## Motore completo (opzionale)
Di serie c'è Stockfish 19 *lite* (~2 MB). La versione *full* (~95 MB) è più forte ma più lenta e pesante e **non è nel
pacchetto dello store** (niente codice remoto). Per usarla:
```bash
npm run fetch-engine   # scarica i file in extension/engine/ (ignorati da git) e attiva il menu in extension/build.js (non committare quella modifica)
npm run pack:full      # zip con il motore completo (oppure carica extension/ come estensione non pacchettizzata)
```
Nel pannello compare il menu **Motore**. A parità di tempo il completo raggiunge una profondità minore ma valuta meglio:
conviene con velocità «Profonda».

## Sviluppo e test
```bash
npm run lint                          # ESLint
npm run typecheck                     # tsc sui moduli puri (JSDoc)
npm test                              # 287 test automatici veloci (logica pura, contrasti, sicurezza HTML, Node ≥ 20)
npm install && npx playwright install chromium
npm run test:e2e                      # test end-to-end in Chromium con l'estensione caricata e chess.com simulato
npm run pack                          # dist/aftermate-<versione>.zip per il Chrome Web Store
node scripts/store-screenshots.cjs    # rigenera gli screenshot 1280×800 (dati di esempio; LOC=en-US, es-ES, de-DE, fr-FR, pt-BR per le altre lingue)
node scripts/build-pdf.cjs            # rigenera i PDF di docs/ dai sorgenti in docs/pdf/
zstd -dc lichess_db_standard_rated_AAAA-MM.pgn.zst | node scripts/build-bands.mjs AAAA-MM   # medie per fascia
```
Struttura di `extension/`:

| File | Ruolo |
|---|---|
| `sidepanel.html/.css` | struttura e stile del pannello (temi, tema chiaro/scuro) |
| `analysis.js`, `clock.js`, `endgame.js` | valutazione mosse, tempo, finali (puri) |
| `scouting.js`, `prep.js` | profilo avversario e piano di preparazione (puri) |
| `progress.js`, `training.js`, `share.js` | statistiche, esercizi, immagine (parte pura testata) |
| `profiles.js`, `plan.js`, `bands.js` | profili per username, piano settimanale, confronto per fascia (puri) |
| `app.js`, `views/*.js` | interfaccia del pannello: bootstrap, tab Partita / Avversario / Progressi / Allenati / Lezioni |
| `openings.js`, `studytext.js`, `data/*.js` | libro delle aperture; lingua dei testi di studio; aperture, lezioni, partite, matti, finali, tattica e mediogioco |
| `backup.js` | esporta/importa progressi e allenamento in un file JSON (parte pura testata) |
| `play.js`, `views/play.js` | partita contro il computer: livelli, esito, PGN (parte pura testata) e interfaccia, modalità memoria |
| `views/coords.js` | pratica delle coordinate |
| `watcher.js` | avvio automatico a fine partita (timer iniettabili) |
| `chesscom.js` | client delle API pubbliche (throttling, cache, errori) |
| `engine.js`, `engine/`, `lib/`, `pieces/` | wrapper UCI, Stockfish WASM, chess.js, pezzi SVG |
| `i18n.js`, `locales/*.js` | traduzioni, un file per lingua (test sulle chiavi) |
| `errlog.js`, `errtext.js` | registro degli errori ignorati e messaggi d'errore comprensibili |
| `diagnostics.js`, `content.js`, `background.js` | diagnostica, script di pagina, pannello laterale |

I test end-to-end (`tests/e2e/`) coprono: le partite Lichess (permesso solo al clic, partita in corso rifiutata), tutte le schede in italiano/inglese e tema chiaro/scuro, errore dell'API, analisi completa con export di PGN e immagine, stima del tempo e annullamento, analisi approfondita, scouting, allenamento da tastiera, progressi, esportazione/importazione dei dati, lingua e tema, Lichess, schemi ricorrenti, allenamento di oggi, impara-una-linea, PGN incollato, partite da Lichess, accesso da tastiera, analisi automatica a fine partita e content script su pagine chess.com simulate protezione da HTML iniettato nei dati di chess.com e le sezioni di studio (aperture, partite celebri, matti, finali, tattica, mediogioco). Due test statici controllano anche che i campi esterni nell'HTML passino sempre da `esc()` e che i contrasti rispettino il livello AA.

Le funzioni pure ricevono le dipendenze per parametro, quindi si testano senza browser; `tests/i18n.test.mjs` verifica che
ogni testo esista in tutte le lingue con gli stessi segnaposto.

## Privacy
Nessun server, nessuna analitica. Username, preferenze, cache, statistiche, esercizi e la partita col computer stanno solo nel
`chrome.storage.local`; la rete è usata solo per le API pubbliche di chess.com (e, solo se usi le funzioni facoltative su Lichess, per scaricare le tue partite — il solo nome utente — o una partita — il solo ID). Dettagli in [`PRIVACY.md`](PRIVACY.md).

**GDPR.** L'informativa ([`PRIVACY.md`](PRIVACY.md), inglese in [`PRIVACY.en.md`](PRIVACY.en.md)) dichiara ruoli, dati, destinatari, trasferimenti, conservazione, base giuridica, diritti e reclamo. I diritti si esercitano nell'estensione: **Esporta dati** (accesso e portabilità), **Elimina tutti i dati** (cancellazione, revoca anche del permesso Lichess) e **Azzera statistiche**. I test fanno rispettare le promesse: `tests/network.test.mjs` (solo gli indirizzi dichiarati, permessi minimi) e `tests/privacy.test.mjs` (informativa completa e allineata alle pagine pubbliche).

## Pubblicazione sul Chrome Web Store
Testi della scheda e giustificazione dei permessi in [`store/LISTING.md`](store/LISTING.md) (traduzioni in `store/listing/`; pagina pubblica in `docs/index.html`), icona 1024 px in
`store/icon-1024.png`, screenshot in `store/screenshots/`. L'informativa è già pronta come pagina web in `docs/privacy.html`
(generata da `PRIVACY.md` con `node scripts/build-privacy.mjs`; un test controlla che sia aggiornata). Per ottenere l'URL pubblico:
il sito è pubblicato con GitHub Pages (branch `main`, cartella `/docs`, con `docs/.nojekyll`): pagina principale `https://magagna999.github.io/AfterMate/`, informativa `https://magagna999.github.io/AfterMate/privacy.html` (inglese: `privacy-en.html`). Il pannello dell'estensione apre quelle pagine. Da fare a mano: creare l'account sviluppatore Chrome (una tantum).

## Storia del progetto
Il racconto passo passo di come è stato costruito, con le decisioni prese e i limiti noti, è in [`docs/SVILUPPO.md`](docs/SVILUPPO.md).

## Sicurezza e contributi
Le revisioni del codice fatte da un secondo assistente e le risposte sono in [`revisioni/`](revisioni/README.md).

Come segnalare una vulnerabilità: [`SECURITY.md`](SECURITY.md). Per contribuire: [`CONTRIBUTING.md`](CONTRIBUTING.md) e [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md). Le impronte SHA-256 del motore e delle librerie sono in [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md) e controllate da un test.

<!--coffee-->
## Sostegno
AfterMate è gratuito. Se ti è utile puoi [offrirmi un caffè](https://buymeacoffee.com/chessking): è facoltativo e non sblocca nulla.
<!--/coffee-->

## Licenza
GPL-3.0-or-later (include Stockfish, GPL). Licenze di terze parti in [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md).
Progetto indipendente, non affiliato a Chess.com.
