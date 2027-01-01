# Registro delle modifiche

Formato ispirato a [Keep a Changelog](https://keepachangelog.com/it/1.1.0/). Le date sono quelle di sviluppo.

## [1.1.0] – dicembre 2026
### Corretto
- La serie di giorni non si spezza più la notte del cambio dell’ora.
- Con l’orologio indietro (o un backup di una settimana avanti) il piano non si perde.
- Una lezione arretrata non resta nascosta se quella di oggi è già fatta.
- I dati importati rovinati (numeri, date, aree) vengono scartati; oltre 20 profili restano quello in uso e i più recenti.
- Confronto per fascia con poche partite: il messaggio dice che intanto ci sono le aperture.
- Diagnostica: la richiesta del profilo chess.com ha un tempo massimo, controlla il nome e rispetta la coda.
- Piano della settimana: niente più obiettivo di apertura 0/0 se creato di domenica.
- Piano della settimana: il ripasso conta solo gli errori delle tue partite (gli esercizi di studio non lo spuntano più).
- Confronto per fascia: la nota dice che il numero conta le prestazioni dei giocatori, non le partite, e quante sono analizzate.
- Il piano della settimana non resta più sopra la partita contro il computer e le coordinate.
- Importando un backup, l'avanzamento più recente delle partite guidate non viene più sovrascritto.
- Rete o motore che non rispondono: dopo un tempo massimo compare un messaggio, invece di un'attesa senza fine.
- chess.com: username controllato prima di usarlo, richieste davvero una alla volta, risposte incomplete gestite.
- Lichess: partite «classical» non più contate come rapid; si dice quante partite sono state saltate.

### Aggiunto
- **Tu e la tua fascia** (in Progressi): precisione, errori, fasi e aperture accanto alle medie dei giocatori di Lichess con punteggio simile, senza nuovi permessi. Il piano settimanale ne tiene conto.
- **Piano della settimana** dai propri errori: obiettivi, attività di circa 15 minuti al giorno, consuntivo il lunedì.
- **Ripasso a freddo:** le posizioni in cui hai sbagliato, senza sapere da che partita vengono finché non rispondi.
- **Profili per username** sullo stesso dispositivo, con rimozione dei soli dati di un profilo.
- **Più spazio sullo schermo:** intestazione su una riga (logo, username, impostazioni) e nome sotto ogni icona della barra in basso.
- **Partite più comode:** giocatori su due colonne, ricerca che trova subito le singole partite, partita guidata con avanzamento salvato («Riprendi»), punteggio migliore e barra di avanzamento; la casa sbagliata si illumina.
- Nomi degli schemi di matto in italiano; titoli uguali in Tattica numerati.
- Web app: agli aggiornamenti si scaricano solo i file cambiati.
- **300 partite commentate** in «Partite celebri»: una spiegazione a ogni mossa, contesto e lezioni, divise per protagonista (campioni del mondo in ordine di titolo, poi gli altri) o tutte insieme per livello, con ricerca. Commenti in italiano.
- **Partita guidata:** scegli il colore e rigiochi la partita trovando tu le mosse; l’avversario risponde come nella partita vera, con il commento di ogni mossa e un aiuto se serve.
- **Pezzi «di pietra»**: una seconda serie di pezzi, disegnati dall’autore del progetto, da scegliere in Impostazioni.
- **Altre cinque serie di pezzi:** moderni, reali, pixel, geometrici e buffi, sempre in Impostazioni.
- **Cinque avversari da battere:** Pallino, Bit, Dama Ametista, Messer Granito e Maestro Ottone, con avatar e scacchiera decorata. Vincendo per scacco matto, senza annullare mosse, si sbloccano serie di pezzi e scacchiere.
- **Pratica le coordinate** (scheda Allenati): compare il nome di una casa e va toccata sulla scacchiera; 3 secondi per scelta, 3 vite, vista del Bianco o del Nero, record salvato.
- **Modalità memoria contro il computer:** pezzi tutti uguali o invisibili, ultima mossa sempre scritta, tre sbirciate a partita; l’avversario ogni tanto chiede dov’è un pezzo e una risposta giusta rende una sbirciata.
- **Partita a tutto schermo:** contro il computer spariscono intestazione e schede, e la scacchiera si adatta: scacchiera e comandi stanno in una schermata senza scorrere. Nella scelta dell’avversario il tasto «Inizia la partita» resta sempre in vista.
- **Revisione più ordinata:** con una partita aperta restano solo i suoi comandi; gli errori principali vengono prima della notazione e toccandone uno si torna alla scacchiera.
- **La web app riprende da dove eri:** scheda, partita in revisione, elenco delle partite e avversario studiato.
- **Lezioni e allenamenti a fuoco:** con una lezione o un esercizio aperto restano scacchiera, spiegazione e comandi; la scacchiera resta ferma mentre scorri il testo.
- **Condividi:** a fine analisi il riepilogo si invia alle app del telefono.
- **Ritocchi:** «Le mie partite» di nuovo su una riga; «1 partita analizzata» al singolare; immagini di guida, sito e store aggiornate all’aspetto attuale.
- **Avviso di nuova versione** nella web app, con il pulsante «Ricarica».
- **Memoria piena**: il pannello libera le copie temporanee (partite scaricate e analisi fatte) e, se non basta, avvisa invece di perdere la modifica in silenzio.
- **Portoghese (Brasile)**: interfaccia, guide e lezioni di apertura, partite celebri, matti, finali, tattica, mediogioco, nome e descrizione nello store. Traduzione non rivista da madrelingua; gli approfondimenti lunghi restano in italiano e inglese.
- **Web app per telefono** (installabile da Chrome su Android, funziona anche senza rete): stesse schede dell’estensione, salvo le funzioni legate alla scheda di chess.com.
- **Gioca contro il computer** (scheda Allenati): cinque livelli da circa 600 a oltre 2500 Elo indicativi, colore a scelta, annulla mossa, abbandona, partita salvata e analisi a fine partita. Nessun suggerimento durante il gioco; il computer non muove se nella scheda attiva c’è una partita di chess.com non finita.
### Corretto
- Sicurezza: punteggi e cadenza ricevuti da chess.com venivano inseriti nel pannello senza protezione (nessun codice poteva partire, per la CSP).
- Il record delle coordinate è incluso in «Esporta dati» e «Importa dati».
- Il progetto si chiama **AfterMate** (prima ChessKing): nome, icone, schermate, sito e documentazione. Repository e sito ora si chiamano `AfterMate`; formato dei backup invariato.
- Aperture: approfondimento interattivo sulla Spagnola (nell’app e sul sito, con scacchiere da giocare, trappole e puzzle), «Le più famose» e suddivisione per livello.
- Tattica: il nome dell'esercizio non mostra più la mossa da trovare (elenco e Allenati, anche per gli esercizi già salvati).
- Gli esercizi aggiunti da partite celebri, matti, finali e tattica non comparivano in Allenati a chi aveva inserito il proprio username. Ora valgono per qualsiasi utente (anche quelli già salvati).
### Modificato
- Il gioco contro il computer è in evidenza nella prima schermata e in cima ad Allenati.
- La scheda «Aperture» ora si chiama «Lezioni».
- Nella ricerca avversario i messaggi di caricamento ora seguono la lingua scelta; il rapporto diagnostico è in inglese.
- Le varianti (Chess960, Re della collina…) e le partite da posizioni su misura non vengono più analizzate né contate.
- Corretti: «partita corrente» non trovata con un elenco vecchio; due analisi approfondite insieme; importando un backup tornano anche username e preferenze mancanti; se il motore non parte compare un errore; niente «0» al posto di un punteggio assente.
- Corretto: con una scheda di chess.com aperta prima di installare o ricaricare l’estensione, il computer poteva muovere durante una partita in corso; riconosciuti anche gli indirizzi con il prefisso della lingua.
- Corretti: la scelta della promozione ora si può annullare; la schermata di Allenati non ricompare sopra la partita; la web app non mescola file di due versioni e parla di Lichess senza citare i permessi di Chrome.
- Documentazione, guide PDF, sito, schede dello store e informativa privacy aggiornate per la partita contro il computer; il pacchetto ora include la licenza GPL-3.0 e le note sulle licenze di terze parti.
- Corretto: nella scacchiera di Allenati le case di destinazione erano disegnate male (restringevano la casa).
- Corretti: «Approfondisci questa posizione» bloccato cambiando partita; due partite aperte in rapida successione potevano mescolarsi; la scheda Aperture non riprovava dopo un caricamento fallito (e ora carica i dati in parallelo).
- Corretti: «Approfondisci questa posizione» restava spento se si usciva dalla partita durante il calcolo; il link alla guida dell’apertura non si vedeva se era aperta un’altra sezione di studio; premendo più volte Invio partivano più ricerche dell’avversario; in Allenati ora si sceglie il pezzo della promozione (prima sempre la donna); le partite da posizioni su misura non entrano più nella ricerca avversario; il backup ricorda anche il segnale di fine analisi.
- Sito: l’elenco delle aperture negli approfondimenti è compatto, richiudibile, in ordine alfabetico e con i nomi nella lingua della pagina.
- Sito: indice in cima a ogni approfondimento; la sezione finale ora si chiama «Le mosse chiave dell’apertura».
- Nuovi esercizi «Punisci l’errore»: 17 trappole di 11 aperture da giocare sul sito e da aggiungere ad Allenati.
- Nuovi esercizi «Trova la mossa nelle partite»: 50 posizioni dalle partite modello di 29 aperture, sul sito (con spiegazione dopo la mossa) e nell’app (in Allenati).
- Approfondimenti: ricontrollo generale col motore. Corrette una linea di Londra che lasciava un alfiere in presa, la linea di Londra con il pedone b2 avvelenato e due linee della Scandinava, più alcune frasi. Nelle partite modello la mossa non compare più due volte.
- Approfondimenti: tre partite modello in più (Chigorin–Steinitz 1892, Steinitz–Zukertort e Zukertort–Steinitz 1886) e due varianti in più per Est di Donna, Catalana e Réti.
- Approfondimenti: aggiunta la Difesa Bogo-Indiana (4.Bd2, 4.Nbd2 e altre linee, con Gukesh–Ding 2024).
- Approfondimenti: aggiunta la Difesa Moderna (4.f4, Averbakh, Monkey’s Bum e altre linee, con Kavalek–Suttles 1974).
- Approfondimenti: aggiunta l’Apertura Réti (2...d4, 2...dxc4, doppio fianchetto e altre linee, con Gukesh–Ding 2024).
- Approfondimenti: aggiunta l’Apertura Catalana (aperta, chiusa, 4...Bb4+ e altre linee, con due partite Anand–Topalov 2010).
- Approfondimenti: aggiunta la Difesa Semi-Slava (Meran, Botvinnik, Mosca, Noteboom e altre linee, con due partite Kramnik–Anand 2008).
- Approfondimenti: aggiunta la Difesa Est di Donna (4...Ba6, classica, Petrosian e altre linee, con due partite del mondiale 1986).
- Approfondimenti: aggiunta la Difesa Benoni (classica, Taimanov, Benko e altre Benoni, con Spassky–Fischer 1972).
- Approfondimenti: aggiunta la Difesa Olandese (classica, Stonewall, Leningrado e gambetti, con due partite Bronstein–Botvinnik 1951).
- Approfondimenti: aggiunta la Difesa Alekhine (quattro pedoni, cambio, moderna e altre linee, con due partite Spassky–Fischer 1972).
- Approfondimenti: aggiunta la Partita dei Quattro Cavalli (spagnola, Rubinstein, scozzese, Belgrado e altre linee, con Deep Blue–Kasparov 1996).
- Approfondimenti: aggiunta la Difesa Philidor (Antoshin, Hanham, insidie, gambetti e la partita dell’Opera).
- Approfondimenti: aggiunta la Difesa Petrov (classica, Nimzowitsch, Steinitz, Cochrane e altre linee, due partite del mondiale 2018).
- Approfondimenti: aggiunta l’Apertura d’Alfiere (berlinese, Urusov, Boden–Kieseritzky, classica e gambetti).
- Approfondimenti: aggiunta la Partita Viennese (3.f4, Frankenstein–Dracula, g3, gambetti di Steinitz e Allgaier, con Alekhine–Euwe 1935).
- Approfondimenti: aggiunta la Difesa Pirc (classico, attacco austriaco, 150 Attack, f3, Bg5, ceca; con l’immortale di Kasparov e la partita decisiva del 1978).
- Approfondimenti: aggiunto il Gambetto di Re (Kieseritzky, Muzio, Fischer, moderna, Falkbeer e rifiutato, con la partita immortale).
- Approfondimenti: aggiunta l’Apertura Inglese (Siciliana invertita, simmetrica, riccio, Mikėnas, Botvinnik e altre linee, tre partite dei mondiali 2023 e 2024).
- Approfondimenti: aggiunta la Difesa Grünfeld (cambio, sistema russo, 4.Bf4, Nadanian e altre linee, due partite del mondiale 1986).
- Approfondimenti: aggiunta la Difesa Nimzo-Indiana (Rubinstein, classica, Sämisch, Leningrado, tre partite del mondiale 2008).
- Approfondimenti: aggiunta la Difesa Slava (aperta, Chebanenko, tranquilla, cambio, semi-slava, gambetti, due partite del mondiale 1935).
- Approfondimenti: aggiunta la Partita Scozzese (Classica, Potter, Mieses, Steinitz, gambetti, due partite del mondiale 1990).
- Approfondimenti: aggiunta la Difesa Scandinava (3...Qa5, 3...Qd6, 3...Qd8, 2...Nf6, portoghese, gambetti, trappola).
- Approfondimenti: aggiunta la Difesa Est-Indiana (Classica, Sämisch, quattro pedoni, Averbach, fianchetto, tre partite del mondiale 1990).
- Approfondimenti: aggiunto il Sistema di Londra (contro ...d5 e ...Nf6, Jobava, sacrificio greco, tre partite modello).
- Approfondimenti: aggiunta la Difesa Francese (Winawer, Classica, McCutcheon, Rubinstein, Tarrasch, Spinta, trappole, tre partite modello).
- Approfondimenti: aggiunto il Gambetto di Donna (Rifiutato, Accettato, Slava e Semi-Slava, risposte dinamiche, trappole, tre partite modello).
- Nuovo logo con la scritta AfterMate nelle intestazioni; l'icona è l'alfiere dorato del logo.
- Approfondimenti: aggiunta la Difesa Siciliana (Najdorf, Dragone, altre Aperte, anti-Siciliane, gambetto Smith-Morra, tre partite modello).
- Approfondimenti: aggiunta la Partita Italiana (Giuoco Piano, gambetto Evans, Due Cavalli, trappole, partite modello).
- Approfondimenti: partite modello commentate (tre per la Spagnola, due per la Caro-Kann).
- Approfondimenti: notizie storiche sulle due aperture e sulle varianti, da Wikipedia con fonti indicate.
- Sito: tolto il riquadro grande per le donazioni; resta il piccolo link in fondo alle pagine.
- Corretti alcuni errori nei testi degli approfondimenti e aggiunti gli approfondimenti a README, guide PDF e scheda dello store.
- Nuovo approfondimento sulla difesa Caro-Kann: 17 varianti commentate mossa per mossa, nell’app e in una pagina del sito.
- Approfondimento sulla Spagnola molto più ricco: 41 voci con piani dei due colori, errori da evitare, linee più lunghe, sezione sulla Variante di Cambio, molte varianti nuove e il perché di ogni mossa.
- Sito a più pagine (home, aperture con scacchiera, schermate), generato da `scripts/build-site.mjs`; i download da GitHub sono sostituiti da «In arrivo sul Chrome Web Store» (resta il link al codice sorgente, richiesto dalla licenza GPL).
- Sito pubblico ridisegnato: schermate leggibili del pannello, numeri principali, sezioni alternate, installazione a passi. «Scarica» ora punta allo zip del codice (la pagina delle release era vuota).
- Attivato il link facoltativo «Offrimi un caffè» (https://buymeacoffee.com/chessking) nelle Impostazioni, nel README, sul sito e nell'informativa privacy.
- Documentazione riallineata: conteggi dei test, mappa del codice, sito pubblico (mediogioco) e guida alla pubblicazione (screenshot consigliati).
- **Screenshot dello store nelle 5 lingue** e immagini delle guide rigenerate (ora dopo la fine completa dell'analisi); la guida «Cosa può fare» ha una pagina sulle sezioni di studio.
- Corretti: nei contatori della revisione «1 errori» ora è «1 errore» (e simili nelle altre lingue); date e immagine da condividere seguono la lingua scelta anche in spagnolo, tedesco e francese (prima erano in formato inglese).
- **Mediogioco** (Aperture → «Mediogioco»): 22 lezioni su pedone isolato, arretrato, doppiato e passato, colonne aperte, avamposto, torre in settima e strutture tipiche con i piani; le case della caratteristica sono calcolate ed evidenziate. 2 esercizi confermati da Stockfish. Diagrammi da Wikipedia, testi nostri nelle 5 lingue.
- **Tattica**: 45 posizioni nuove di forchetta, inchiodatura e infilata dal database dei puzzle di Lichess (CC0), su tre livelli, con soluzione completa nelle 5 lingue e ricontrollo con Stockfish; in tutto 56.
- **Finali di torri pratici**: 21 posizioni nuove (regola del cinque, difesa dell’ultima traversa, difesa frontale, Vančura, Tarrasch, Grigoriev…), 7 con esercizio; i finali sono ora 44. Verdetti ed esercizi di tutti i finali sono controllati sulle tablebase di Lichess (esatte), non più solo col motore: i 23 già presenti sono risultati corretti.
- Le spiegazioni dei puzzle sulle aperture sono ora anche in spagnolo, tedesco e francese.
- Corrette tre spiegazioni dei puzzle (Benoni, Nimzo-Indiana) rimaste nella versione precedente rispetto alle lezioni.
- **Gestione di Allenati**: filtro per tipo di esercizio, elenco con ricerca, rimozione di un esercizio o di tutti quelli mostrati, con «Annulla». Gli errori rimossi non vengono riproposti dall'analisi.
- Allenati tiene fino a 2000 esercizi (prima 300); quando è pieno rimuove prima quelli già imparati e più vecchi e lo scrive.
- Campo di ricerca negli elenchi di Partite celebri, Matti, Finali e Tattica.
### Aggiunto
- **Guida utente** (PDF, 11 pagine) con la pagina su partite celebri, matti, finali e tattica e le varianti raggruppate; due nuovi screenshot per lo store (`8-partite`, `9-studio`).
- **Tattica** (scheda Aperture → «Tattica»): 11 posizioni su scoperta, esche/attrazione, interferenza e mulino, da pagine di Wikipedia; per ognuna Stockfish trova come migliore la mossa indicata dalla pagina, con distacco di almeno 1,5 pedoni sulla seconda. Soluzione da rivelare, spiegazione, invio ad Allenati.
- **Traduzioni** in spagnolo, tedesco e francese dei testi di partite, matti, finali, tattica delle 30 guide e delle 30 lezioni sulle aperture (prima solo italiano e inglese).
- **Varianti delle aperture raggruppate** per nome, con filtro nella famiglia.
- **Finali classici** (scheda Aperture → «Finali»): 23 finali (Lucena, Philidor, re e pedone, donna contro pedone, alfiere «sbagliato»…), con livello, tratto, verdetto controllato da Stockfish ed esercizio «trova la mossa migliore» dove la mossa è unica. Posizioni e verdetti dalle didascalie di Wikipedia (CC BY-SA 4.0); testi nostri; livelli stimati.
- **Schemi di matto** (scheda Aperture → «Matti»): 27 schemi (matto della donna e della torre, corridoio, affogato, Anastasia, Boden, Légal…) divisi per livello, con posizione di matto, esercizio «matto in 1» a soluzione unica e invio ad Allenati. Posizioni dai diagrammi di Wikipedia («Checkmate pattern», CC BY-SA 4.0), verificate con chess.js; testi nostri; livello scelto da noi (stima).
- **Partite celebri** (scheda Aperture → «Partite celebri»): 18 partite storiche divise per livello (principiante/intermedio/avanzato), da rigiocare mossa per mossa con grafico della valutazione, momenti critici e «Allena le mosse del vincitore» (esercizi in Allenati). Mosse da Wikipedia (CC BY-SA 4.0), verificate (legalità, numerazione, diagrammi) e analizzate con Stockfish; i testi sono nostri. Il livello è una stima dalla lunghezza della partita.
- Scheda **Aperture**: database di Lichess (3865 aperture e varianti, offline), ricerca, anteprima delle posizioni, «Impara questa linea».
- **Guide scritte per 30 aperture** (italiano e inglese) con colore, livello, stile e linea principale.
- **Selettore chess.com | Lichess** nella scheda Partita: partite da Lichess per utente o da link (permesso facoltativo, chiesto solo al clic).
- **Lezioni sulle aperture** (30 aperture): mosse chiave commentate con scacchiera, trappole verificate con Stockfish, deviazioni; **Fuori dal libro** nella revisione.
- **Puzzle per ogni apertura** (119): mosse chiave e colpi tattici delle trappole, controllati con Stockfish, da allenare in Allenati.
- **Il mio repertorio** (scheda Aperture) con «Allena tutto il repertorio»; **Esporta per Anki** (scheda Allenati); scorciatoie da tastiera nelle Impostazioni.
- **Primo avvio guidato** in 3 passi, riquadro **Novità** a ogni versione, link «Segnala un problema» e «Rivedi la guida iniziale».
- Riquadro **In sintesi** nello scouting dell’avversario; linee del piano di preparazione e del repertorio allenabili.
- **Immagini promozionali** e schede dello store in 5 lingue, sito pubblico, workflow di release, guida all’uso e guida alla pubblicazione in PDF.
### Cambiato
- Colori più vivaci e caldi; scacchiera di Allenati sempre sopra la barra in basso.
- Il nome dell’estensione non contiene più «chess.com» (nome localizzato nelle 5 lingue).
### Privacy (GDPR)
- Informativa completa in italiano e inglese; «Elimina tutti i dati» nelle Impostazioni; collegamento all'informativa nell'app; test che fanno rispettare gli indirizzi di rete dichiarati.

### Prestazioni e solidità
- Lettura prudente dei dati salvati: valori rovinati non bloccano più il pannello.
- Link facoltativo «Offrimi un caffè» nelle Impostazioni (attivabile con `scripts/set-links.mjs`).
- Cache a rotazione con limite di byte (mesi chess.com e analisi): non si supera più la quota di archiviazione del browser.
- Lo script sulle pagine di chess.com lavora solo sulle pagine di partita.

### Rimosso
- Il confronto con le partite dei maestri (richiedeva un permesso e non era affidabile).
### Sicurezza e qualità
- Nessun codice remoto; un solo permesso facoltativo (lichess.org). Test automatici (unitari ed e2e), controlli di accessibilità e CodeQL.

## [1.0.0] – 7 dicembre 2026
- Prima versione: analisi con Stockfish 19 in locale delle partite terminate, scouting dell’avversario, progressi, allenamento sugli errori, 5 lingue, tema chiaro e scuro.
