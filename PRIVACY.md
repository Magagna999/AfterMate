# Informativa sulla privacy – AfterMate

**Ultimo aggiornamento:** 31 dicembre 2026

**In breve:** AfterMate gira interamente sul tuo dispositivo. Lo sviluppatore **non riceve, non raccoglie e non vende alcun dato personale**: niente account, niente server, niente analitica, niente pubblicità. I dati che l’estensione salva restano nel tuo browser e li controlli tu.

## Chi è responsabile di cosa
- **Sviluppatore del progetto:** Magagna999 (progetto indipendente e open source). **Contatto:** apri una segnalazione nel [repository del progetto](https://github.com/Magagna999/AfterMate/issues/new/choose). {{contact}}{{/contact}}
- Poiché l’estensione non invia dati allo sviluppatore, lo sviluppatore non ha accesso ai dati che AfterMate salva sul tuo dispositivo: ne hai il pieno controllo.
- I servizi che contatti su tua richiesta (chess.com, Lichess, GitHub) sono **titolari autonomi** dei dati che ricevono e hanno la loro informativa.

## Dati che restano sul tuo dispositivo
Salvati solo nel `chrome.storage.local` del tuo browser, mai inviati a nessun server nostro:
- **Username chess.com** (e, se lo usi, Lichess) che scrivi, e le **preferenze** (lingua, velocità, motore, tema della scacchiera, selettore della fonte, stato della guida iniziale e della versione già vista);
- **analisi già calcolate** e **mesi di partite scaricati** (cache a rotazione: al massimo 15 analisi e 12 mesi, entro pochi MB);
- **statistiche delle tue partite analizzate** (precisione, errori, aperture, finali), **esercizi di allenamento** e serie di giorni, **repertorio** salvato;
- i **profili per username** e il **piano della settimana** di ognuno. Non sono un accesso protetto: chiunque usi il dispositivo può scegliere qualsiasi profilo; li togli dalle Impostazioni, e un profilo rimasto senza dati si toglie da solo quando passi a un altro;
- l’**avanzamento delle partite guidate** (a che mossa sei arrivato e quante ne hai trovate);
- il **record della pratica delle coordinate** (un numero per il Bianco e uno per il Nero);
- la **partita contro il computer** in corso o appena finita (mosse, colore, livello e modalità): se ne tiene una sola, quella nuova sostituisce la precedente.

**Conservazione:** fino a quando li cancelli tu (vedi «I tuoi diritti») o rimuovi l’estensione; le cache si svuotano da sole oltre i limiti indicati.

## Pagina chess.com aperta
Lo script di contenuto legge solo l’ID della partita e i nomi dei giocatori dall’URL e dalla pagina, per precompilare i campi, e cerca la comparsa di un elemento «game over» (solo nomi di classe) per sapere che la partita è finita. Con lo stesso controllo, e con l’indirizzo della pagina, capisce se c’è una partita non ancora finita: in quel caso il computer di AfterMate non muove. Non legge né trasmette mosse, messaggi o altri contenuti.

## Web app (versione per telefono)
La web app è la stessa AfterMate aperta nel browser (`https://magagna999.github.io/AfterMate/app/`). Valgono le stesse regole, con queste differenze:
- i dati stanno nell’archivio del browser per quel sito (IndexedDB), sul tuo dispositivo; si cancellano con «Elimina tutti i dati» o cancellando i dati del sito dal browser;
- i file sono serviti da **GitHub Pages**: come ogni sito, GitHub vede il tuo indirizzo IP (vedi la sua informativa). Dopo il primo avvio una copia resta sul dispositivo per funzionare senza rete;
- non legge pagine di altri siti. Per Lichess non c’è un permesso di Chrome: il contatto avviene solo quando premi il relativo pulsante.

## Comunicazioni di rete e destinatari
- **chess.com:** l’estensione chiama solo le API pubbliche (`https://api.chess.com/pub/…`) per scaricare profilo, statistiche e partite pubbliche dell’username richiesto (anche di un avversario che vuoi studiare). chess.com vede il tuo indirizzo IP e l’username richiesto, come ogni sito.
- **Lichess (facoltativo):** solo se usi «Carica le mie partite da Lichess» (invia il nome utente Lichess che hai scritto) o «Analizza questa partita» da link o scheda lichess.org (invia l’ID della partita). Chrome chiede il permesso la prima volta, al clic, e puoi revocarlo dal riquadro Lichess della scheda Partita. Si leggono solo partite **terminate**. Non vengono inviati username di chess.com, posizioni o altri dati.
- **GitHub (solo se clicchi):** «Segnala un problema o suggerisci un’idea» apre la pagina delle segnalazioni in una nuova scheda; l’estensione non invia nulla da sola. Ciò che scrivi lì lo pubblichi tu: non inserire username o dati personali.
- Il motore Stockfish e la libreria di scacchi sono inclusi e funzionano in locale (WebAssembly): nessuna posizione viene inviata a servizi esterni.
- **Trasferimenti fuori dallo Spazio economico europeo:** le richieste partono dal tuo browser verso quei servizi, che possono avere sede o fornitori fuori dall’UE (per esempio chess.com è gestito da una società con sede negli Stati Uniti). Per quei trasferimenti valgono le loro informative: [chess.com](https://www.chess.com/legal/privacy), [Lichess](https://lichess.org/privacy), [GitHub](https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement).

## Base giuridica e archiviazione nel dispositivo
Poiché lo sviluppatore non tratta i tuoi dati, non c’è un trattamento da giustificare dal suo lato. Dal tuo lato, l’estensione usa l’archiviazione del browser solo per fornire il servizio che hai chiesto (**strettamente necessaria**, art. 5(3) direttiva ePrivacy: per questo non c’è un banner dei cookie), e il contatto con Lichess avviene solo con il tuo consenso esplicito (il permesso che Chrome ti chiede al clic).

## Dati di altre persone
Quando studi un avversario, l’estensione mostra sul tuo dispositivo dati **già pubblici** su chess.com (username, rating, partite). Non vengono raccolti né inviati a nessuno; restano in una cache locale a rotazione che puoi cancellare.

## Minori
AfterMate non è rivolta ai minori e non raccoglie dati. Chess.com e Lichess hanno i propri limiti di età e regole per i minori.

## Decisioni automatizzate
Nessuna. Statistiche, valutazioni e consigli sono calcoli locali a scopo informativo e di allenamento.

## I tuoi diritti e come esercitarli
Non avendo i tuoi dati, lo sviluppatore non può accedervi, modificarli o cancellarli per te: puoi farlo da solo, subito, nell’estensione.
- **Accesso e portabilità:** «Esporta dati» (scheda Progressi) salva statistiche, esercizi, repertorio, record e impostazioni in un file JSON sul tuo dispositivo; «Importa dati» lo rilegge. Il file non viene inviato a nessuno.
- **Cancellazione:** «Elimina tutti i dati» (Impostazioni) cancella tutto ciò che AfterMate ha salvato e revoca il permesso Lichess; «Azzera statistiche» (scheda Progressi) cancella solo le statistiche; rimuovere l’estensione o i dati del sito dalle impostazioni di Chrome cancella tutto.
- **Rettifica e opposizione:** i dati sono quelli che hai scritto tu e li modifichi direttamente.
- **Verso chess.com, Lichess e GitHub:** esercita i diritti presso di loro, secondo le loro informative.
- **Reclamo:** puoi rivolgerti all’autorità di controllo del tuo Paese (in Italia il [Garante per la protezione dei dati personali](https://www.garanteprivacy.it)).

## Sicurezza
Tutto il codice è nel pacchetto (nessun codice remoto) e le richieste di rete usano solo HTTPS. Le informazioni salvate sono quelle del tuo profilo del browser: proteggi il tuo dispositivo e il tuo account del browser. Il «Rapporto diagnostico» (Impostazioni) contiene il tuo username e gli ID delle partite: controllalo prima di condividerlo.

## Altre funzioni
- **Segno sull’icona:** a fine analisi, se non guardi il pannello, l’icona mostra un «✓». È solo un segno locale (nessuna notifica di sistema, nessun permesso in più) e si può disattivare.
- **Appunti e Lichess:** «Apri su Lichess» copia il PGN annotato negli appunti solo quando lo premi e apre `lichess.org/paste` in una nuova scheda: sei tu a incollare il testo. L’immagine da condividere è creata localmente e salvata sul tuo dispositivo; «Condividi» la passa al menu di condivisione del dispositivo e sei tu a scegliere dove inviarla.
- **Riprendere da dove eri (web app):** nel browser del dispositivo restano anche l’ultima schermata aperta, la partita in revisione e le ultime partite caricate; «Elimina tutti i dati» cancella anche queste.
- **PGN incollato:** resta tutto in locale, nulla viene inviato.

## Modifiche a questa informativa
Se cambia qualcosa di importante (per esempio un nuovo servizio contattato), la data qui sopra cambia e il riquadro «Novità» dell’estensione lo segnala. Le versioni precedenti sono nella cronologia del repository.

## Sostegno volontario
Nelle Impostazioni c’è un link «Offrimi un caffè» (https://buymeacoffee.com/chessking) che apre in una nuova scheda la pagina di donazione su Buy Me a Coffee. È facoltativo, nessuna funzione dipende da esso e l’estensione non invia nulla da sola: eventuali dati di pagamento li gestisce solo Buy Me a Coffee, secondo la sua informativa.

## Contatti
Apri una segnalazione nel [repository del progetto](https://github.com/Magagna999/AfterMate/issues/new/choose) (senza dati personali). Per segnalare una vulnerabilità usa la segnalazione privata indicata in `SECURITY.md`.
