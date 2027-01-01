# Scheda Chrome Web Store

Versione del pacchetto: **1.1.0**. Screenshot da caricare (max 5, 1280×800): `store/screenshots/` → 1-analisi, 3-scouting, 7-aperture, 8-partite, 9-studio (di riserva: 5-progressi, 6-piano, 10-fascia, 11-settimana). Per le schede nelle altre lingue: stessi nomi in `store/screenshots/en/`, `es/`, `de/`, `fr/`, `pt/`. Icona: `store/icon-1024.png` (128 px nel pacchetto).

## Nome (campo localizzato `extName`)
- it: AfterMate – Analisi e scouting scacchi
- en: AfterMate – Chess analysis & scouting
- es: AfterMate – Análisis y scouting de ajedrez
- de: AfterMate – Schachanalyse & Scouting
- fr: AfterMate – Analyse et scouting d'échecs
- pt: AfterMate – Análise e scouting de xadrez

(Il nome non contiene «chess.com»: chess.com chiede di non usare il suo nome per strumenti di terzi. Il nome nel testo descrittivo resta ammesso.)

## Descrizione breve (≤132 caratteri, in `_locales/*/messages.json`)
Analisi post-partita con Stockfish e scouting dell'avversario per chess.com e Lichess. Nessun aiuto sulle partite in corso.

## Descrizione dettagliata
**Fair play prima di tutto**: AfterMate analizza **solo partite già terminate**. Il motore non parte mai su una partita in corso e non offre alcun aiuto durante il gioco.

AfterMate aggiunge un pannello laterale a Chrome per migliorare agli scacchi: analizzi le tue partite, studi l'avversario, misuri i progressi, ti alleni sugli errori e studi le aperture.

**Analisi partita (Stockfish 19, in locale)**
• Le 3 mosse migliori in ordine, con valutazione e variante, e frecce sulla scacchiera
• Analisi adattiva: veloce su tutta la partita, più profonda sulle posizioni decisive
• Mosse classificate: migliore, buona, imprecisione, errore, svista
• Matti mancati, pezzi lasciati in presa, occasioni mancate e mosse brillanti
• Precisione per colore, grafico del vantaggio, lista mosse cliccabile
• Gestione del tempo: grafico per mossa, zeitnot ed errori sotto pressione
• Esporta il PGN annotato, aprilo su Lichess o crea un'immagine da condividere
• Analisi automatica a fine partita (disattivabile), stima del tempo e pulsante Annulla

**Scouting avversario (dati pubblici di chess.com)**
• Profilo, rating, andamento nel tempo, forma recente
• Riquadro «In sintesi», consigli automatici e piano di preparazione: cosa giocare con bianco e nero, cosa aspettarti, come usare il suo clock
• Repertorio: prima mossa, risposte a 1.e4/1.d4, linee più giocate con punteggio

**Aperture**
• Database aperto di Lichess incluso (3865 aperture e varianti), anche senza connessione
• Ricerca per nome o codice ECO, anteprima della posizione, guide brevi per 30 aperture principali, con livello e linea principale (nelle 6 lingue)
• Lezioni per 30 aperture: mosse chiave con scacchiera, trappole, cosa fare se l'avversario devia; nella revisione, dove la partita esce dalla teoria
• Approfondimenti su Italiana, Spagnola, Siciliana, Caro-Kann, Gambetto di Donna, Francese, Sistema di Londra, Est-Indiana, Scandinava, Scozzese, Slava, Nimzo-Indiana, Grünfeld, Inglese, Gambetto di Re, Pirc, Viennese, Apertura d'Alfiere, Petrov, Philidor, Quattro Cavalli, Alekhine, Olandese, Benoni, Est di Donna, Semi-Slava, Catalana, Réti, Moderna e Bogo-Indiana: piani dei due colori, errori da evitare e il perché di ogni mossa (in italiano e inglese), più esercizi «trova la mossa» da partite storiche
• Puzzle per ogni apertura (mosse chiave e colpi tattici), da allenare con ripasso a intervalli crescenti
• «Impara questa linea»: la linea diventa esercizi di ripasso
• 300 partite celebri commentate mossa per mossa (in italiano), divise per giocatore, anche da giocare in modo guidato; schemi di matto (27), finali classici, tattica e mediogioco, divisi per livello, con esercizi; mosse e posizioni da Wikipedia (CC BY-SA 4.0) e dai puzzle di Lichess (CC0)
• «Il mio repertorio»: salva le linee che giochi (Bianco o Nero) e allenale tutte insieme

**Progressi e allenamento**
• Precisione nel tempo, fase in cui perdi più punti, errori ricorrenti, aperture da sistemare
• Tu e la tua fascia: le tue medie accanto a quelle dei giocatori di Lichess di punteggio simile
• Piano della settimana costruito sui tuoi errori e ripasso «a freddo»
• Profili per username sullo stesso dispositivo
• Le tue sviste diventano esercizi con ripasso a intervalli crescenti, allenamento di oggi e serie di giorni
• Pratica delle coordinate: tocca la casa indicata in 3 secondi, con 3 vite, dal lato del Bianco o del Nero
• Esporta e importa i dati in un file sul tuo dispositivo; esporta gli esercizi per Anki

**Gioca contro il computer**
• Cinque livelli (Elo indicativo da circa 600 a oltre 2500), con il colore che vuoi: annulli una mossa, abbandoni, e a fine partita la analizzi
• Durante il gioco nessun suggerimento né valutazione
• Modalità memoria: pezzi tutti uguali o invisibili, tre sbirciate e domande a sorpresa su dove si trova un pezzo

**Altre fonti (facoltative)**
• Selettore chess.com | Lichess nella scheda Partita (utente Lichess, elenco delle tue partite, link di una partita) e PGN incollato: solo partite terminate; il permesso per lichess.org è chiesto solo quando usi la funzione

**Privacy**
Tutto gira nel tuo browser. Nessun account, nessuna analitica, nessun dato personale raccolto o venduto. L'estensione contatta solo le API pubbliche di chess.com e, solo se lo chiedi tu, lichess.org.

Interfaccia in italiano, inglese, spagnolo, tedesco, francese e portoghese (Brasile). Alcuni contenuti di studio non sono in tutte le lingue: i commenti delle 300 partite celebri sono solo in italiano, gli approfondimenti sulle aperture in italiano e inglese.

Progetto indipendente, non affiliato a Chess.com né a Lichess. Open source (GPL-3.0). Le guide sulle aperture sono consigli generali.

## Scopo unico (campo «Single purpose»)
Analizzare partite di scacchi già terminate e aiutare a prepararsi e allenarsi: analisi con il motore Stockfish, partite di allenamento contro il computer, scouting dell'avversario dai dati pubblici, statistiche personali, studio delle aperture ed esercizi.

## Giustificazione dei permessi
- `sidePanel`: mostra l'interfaccia nel pannello laterale.
- `storage`: salva in locale username, preferenze, cache delle analisi, statistiche dei progressi ed esercizi di allenamento.
- `host: https://www.chess.com/*`: legge ID partita e nomi giocatori dalla pagina aperta per precompilare i campi e riconosce se la partita è finita; non legge né invia mosse.
- `host: https://api.chess.com/*`: scarica profilo, statistiche e partite pubbliche.
- `optional host: https://lichess.org/*`: **richiesto a runtime solo quando l'utente preme «Carica le mie partite da Lichess» o «Analizza questa partita»**; invia solo il nome utente Lichess scritto dall'utente o l'ID della partita, per scaricare partite terminate. Revocabile dall'utente.
- `wasm-unsafe-eval` (CSP): necessario per eseguire Stockfish in WebAssembly.

## Uso di codice remoto
Nessuno: tutto il codice (incluso il motore WASM e il database delle aperture) è nel pacchetto.

## Dichiarazione sull'uso dei dati (scheda «Privacy practices»)
Risposte consigliate: controllale con le domande che mostra il pannello al momento dell'invio.
- Dati raccolti dall'estensione e trasmessi fuori dal dispositivo: **nessuno** di tipo personale. Gli username inseriti dall'utente vanno solo alle API pubbliche di chess.com (e a Lichess, se l'utente usa quella funzione) per ottenere i dati richiesti.
- Contenuto del sito: l'ID partita e i nomi dei giocatori letti dalla pagina chess.com restano nel dispositivo.
- Spuntare le tre certificazioni: non vendo dati a terzi; non li uso per scopi non legati alla funzione principale; non li uso per valutare l'affidabilità creditizia.
- URL dell'informativa privacy: `https://magagna999.github.io/AfterMate/privacy.html` (pagina `docs/privacy.html`, pubblicata con GitHub Pages dalla cartella `/docs`: attiva e verificata).

## Categoria
Giochi (o Strumenti)

## Lingue
Interfaccia e scheda in italiano, inglese, spagnolo, tedesco, francese e portoghese (`_locales/`). Guide e lezioni sulle aperture sono nelle 6 lingue, puzzle compresi.

## Note per la revisione (campo facoltativo)
Il motore è usato solo su partite terminate (verificato dall'archivio di chess.com o dallo stato della partita su Lichess). Nessun codice remoto, nessuna analitica. Il solo permesso facoltativo (lichess.org) è chiesto al clic dell'utente.
