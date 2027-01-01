# AfterMate — Prove dal vivo (chess.com, Lichess, iPhone Safari)

Lista ordinata per la prima prova reale di AfterMate 1.1.0 (confrontata con il codice di `main`; le pagine di chess.com restano da vedere dal vivo). Ogni passo ha:
**Azione** → **Risultato atteso** → **Se fallisce, annota** (sempre: screenshot
del pannello e della pagina, orario, e rapporto Diagnostica copiato da
Impostazioni → Diagnostica → «Esegui diagnostica» → «Copia»; il rapporto
contiene username e ID partita: controllalo prima di condividerlo).

Consigli generali:
- Esegui le sezioni in ordine: le prime preparano i dati per le successive.
- Non usare mai l'analisi durante una partita in corso vera: la sezione
  fair play si prova solo con partite amichevoli/non classificate o contro
  il computer di chess.com, e serve a verificare che AfterMate **rifiuti**.
- Segna per ogni passo: OK / KO / parziale, con una riga di note.

---

## 0. Preparazione

0.1 **Azione**: installa l'estensione in Chrome (pacchetto o cartella
`extension/` in modalità sviluppatore), apri il pannello laterale.
**Atteso**: guida iniziale in 3 passi, poi il pannello con le schede
(Analisi partita, Avversario, Progressi, Allenati, Lezioni) e l'ingranaggio delle Impostazioni in alto. Nessun errore.
**Se fallisce**: screenshot, versione Chrome (`chrome://version`), se il
pannello resta bianco annota eventuali errori in `chrome://extensions`.

0.2 **Azione**: scrivi il tuo username chess.com nel campo in alto, scegli
lingua italiano e una velocità di analisi media.
**Atteso**: username accettato e ricordato chiudendo e riaprendo il pannello.
**Se fallisce**: annota username usato (maiuscole/minuscole) e messaggio.

0.3 **Azione**: Impostazioni → Diagnostica → «Esegui diagnostica».
**Atteso**: tutte le righe con ✔ (pagina attiva può dare ✘ se non sei su
chess.com: è normale), tempi in ms, «Profile API» e «Archives API» ok,
motore Stockfish con profondità e mossa.
**Se fallisce**: copia l'intero rapporto: è la prima cosa da allegare.

## 1. Fair play (da verificare per primo)

1.1 **Azione**: scrivi il tuo username, apri su chess.com una partita
**amichevole non classificata contro una persona**, ancora in corso, e premi
«Analizza partita aperta».
**Atteso**: «Partita non trovata tra quelle terminate (o ancora in corso)…»;
nessuna analisi e nessuna valutazione.
**Se fallisce** (analizza o mostra valutazioni): **fermati**, screenshot di
pagina e pannello, URL, rapporto Diagnostica. È il difetto più grave.

1.2 **Azione**: con la stessa partita nella scheda attiva, apri «Gioca contro
il computer» e fai una mossa. **Annota l'indirizzo** della pagina chess.com.
**Atteso**: il computer non muove e compare il messaggio sulla partita non
finita, con «Riprova». Il blocco riconosce gli indirizzi `/game/…`, `/live/…`
e `/daily/…`.
**Se fallisce**: l'indirizzo è il dato più importante. Se durante la partita
resta, per esempio, `/play/online`, il blocco non scatta: segnalalo subito.
Nota: le partite contro i bot di chess.com stanno di norma su `/play/computer`
e lì il computer di AfterMate muove: non servono per questa prova. La
protezione vale solo se la partita è nella scheda attiva.

1.3 **Azione**: termina la partita, resta sulla pagina e premi «Riprova».
**Atteso**: il computer muove. Se è ancora bloccato, ricarica la pagina
chess.com (lo suggerisce il messaggio) e premi di nuovo «Riprova».
**Se fallisce**: screenshot della pagina a partita finita.

1.4 **Azione**: in «Analisi partita» → «Altre fonti», incolla in «Incolla un PGN» il PGN di una partita senza
risultato finale (o con `*`).
**Atteso**: rifiuto con messaggio chiaro (solo partite terminate).
**Se fallisce**: allega il PGN usato.

## 2. Analisi di una partita finita (chess.com)

2.1 **Azione**: apri una **tua partita già finita** (`…/game/live/ID`),
premi «Analizza partita aperta». Deve essere tra le tue ultime 40 partite degli
ultimi due mesi.
**Atteso**: giocatori e risultato riconosciuti, analisi avviata con stima
del tempo e pulsante Annulla; a fine analisi: precisione, classificazione
delle mosse, errori evidenziati, grafico, PGN annotato scaricabile/copiabile.
**Se fallisce**: URL partita, screenshot, Diagnostica eseguita **con quella
scheda attiva** (la riga «Active page / content script» deve mostrare
gameId e giocatori).

2.2 **Azione**: durante un'analisi lunga premi **Annulla**.
**Atteso**: analisi interrotta subito, pannello di nuovo usabile, nessun
dato mezzo salvato.
**Se fallisce**: annota se il pannello resta bloccato e per quanto.

2.3 **Azione**: ripeti 2.1 con una partita **daily** finita; poi apri una
partita di **altri due giocatori** e premi lo stesso pulsante.
**Atteso**: la daily viene analizzata; quella altrui risulta «Partita non
trovata»: il pulsante cerca solo tra le tue. (Per una partita altrui si
incolla il PGN.)
**Se fallisce**: URL di entrambe, screenshot.

2.4 **Azione**: analizza 3–5 tue partite finite di ritmi diversi
(blitz/rapid) caricandole dall'elenco partite nel pannello.
**Atteso**: elenco (ultimi due mesi, al massimo 40, solo scacchi standard) con date, avversari, risultati corretti rispetto a
chess.com; ogni analisi aggiunge statistiche in Progressi ed esercizi in
Allenati.
**Se fallisce**: confronta elenco AfterMate vs archivio chess.com e annota
differenze (partite mancanti, ritmi sbagliati, date sbagliate).

2.5 **Azione**: attiva **analisi automatica** nelle Impostazioni, gioca una
partita breve (amichevole) fino alla fine restando sulla pagina.
**Atteso**: a fine partita l'analisi parte da sola entro pochi secondi;
segno ✓ sull'icona se il pannello non è in primo piano.
**Se fallisce**: annota ritardo tra fine partita e avvio (o mancato avvio),
se hai dovuto ricaricare, screenshot pagina a fine partita, Diagnostica.

2.6 **Azione**: disattiva l'analisi automatica, finisci un'altra partita.
**Atteso**: nessuna analisi automatica.
**Se fallisce**: screenshot e orario.

## 3. Scouting avversario

3.1 **Azione**: scheda Avversario, inserisci lo username di un giocatore
chess.com reale con molte partite.
**Atteso**: profilo, rating per ritmo, forma recente, aperture preferite,
punti deboli e consigli di preparazione, in tempi ragionevoli (richieste
distanziate: qualche secondo è normale).
**Se fallisce**: username usato, messaggio d'errore, Diagnostica.

3.2 **Azione**: inserisci uno username **inesistente** e poi uno con
caratteri strani (spazi, simboli).
**Atteso**: messaggio «utente non trovato / controlla lo username», nessun
blocco, nessuna richiesta infinita.
**Se fallisce**: annota messaggio esatto e tempi.

3.3 **Azione**: apri la pagina profilo di un avversario su chess.com
(`/member/…`) e, nella scheda Avversario, premi «Rileva l'avversario dalla
pagina aperta».
**Atteso**: lo username compare nel campo.
**Se fallisce**: URL profilo, screenshot.

3.4 **Azione**: dalla preparazione avversario, genera «Impara questa linea».
**Atteso**: esercizi creati in Allenati, coerenti con la linea mostrata.
**Se fallisce**: screenshot linea ed esercizi.

## 4. Profili per username

4.1 **Azione**: con il tuo profilo attivo e qualche dato (partite analizzate,
esercizi), cambia username in alto con un secondo username chess.com reale.
**Atteso**: statistiche, piano ed errori del primo profilo spariscono dalla
vista. Restano visibili, perché comuni: esercizi di studio (matti, finali,
tattica, partite), repertorio, record delle coordinate e premi.
**Se fallisce**: screenshot prima/dopo, cosa è rimasto visibile.

4.2 **Azione**: torna al primo username.
**Atteso**: ritrovi intatti statistiche, esercizi, piano e serie di giorni.
**Se fallisce**: annota cosa manca.

4.3 **Azione**: scrivi uno username inventato (mai usato), poi passa a un
altro profilo e apri Impostazioni → elenco profili.
**Atteso**: il profilo inventato senza dati **non compare** più (si toglie
da solo, come dichiarato in README/privacy).
**Se fallisce**: screenshot elenco profili.

4.4 **Azione**: rimuovi un profilo con dati dalle Impostazioni (usane uno di
prova) e conferma.
**Atteso**: rimossi solo esercizi/record/giorni/piano di quel profilo;
l'altro profilo intatto; repertorio e coordinate (condivisi) intatti.
**Se fallisce**: cosa è stato cancellato di troppo o di troppo poco.

## 5. Piano della settimana e ripasso

5.1 **Azione**: con almeno 3 tue partite analizzate, apri Allenati.
**Atteso**: riquadro piano con obiettivi (errori, fase debole, eventuale
apertura debole) con avanzamenti tipo `0/10`, attività di oggi, nota
esplicativa. Nessun obiettivo `0/0`.
**Se fallisce**: screenshot piano, giorno della settimana, quante partite
analizzate hai.

5.2 **Azione**: avvia «Ripasso dei tuoi errori» dal piano; poi, da
«Inizia l'allenamento», svolgi (se ne hai) anche un esercizio di studio: dal
piano partono solo i tuoi errori.
**Atteso**: l'avanzamento del piano sale solo con gli errori delle tue
partite; la serie di giorni conta entrambi.
**Se fallisce**: annota tipo di esercizio svolto e contatori prima/dopo.

5.3 **Azione**: segna una lezione del piano come fatta (pulsante ✓), chiudi
e riapri il pannello.
**Atteso**: lezione resta segnata, obiettivo fase avanzato.
**Se fallisce**: screenshot.

5.4 **Azione**: avvia il **ripasso a freddo**. Compare subito se hai analizzato
partite giocate almeno una settimana fa i cui errori non hai ancora ripassato.
**Atteso**: posizioni senza contesto (non si capisce da che partita vengono,
nessuna mossa svelata nel titolo); dopo la risposta compaiono mossa giocata
allora, mossa migliore e link alla partita; l'attività a freddo del piano
avanza.
**Se fallisce**: screenshot prima e dopo la risposta.

5.5 **Azione**: il lunedì successivo (o cambiando data di sistema solo se
sai cosa fai: meglio aspettare), riapri Allenati.
**Atteso**: nuovo piano della settimana, consuntivo della precedente
(errori a partita prima → dopo, partite giocate) o messaggio se non hai
giocato.
**Se fallisce**: screenshot, date coinvolte.

## 6. Confronto con la fascia («Tu e la tua fascia»)

6.1 **Azione**: Progressi → riquadro confronto, con almeno 10 partite
analizzate dello stesso ritmo.
**Atteso**: tabella Tu/Fascia (precisione, errori, fasi), aperture con
almeno 5 partite dello stesso colore, selettori ritmo e fascia, nota con
mese dei dati Lichess, numero di prestazioni e di quelle analizzate.
**Se fallisce**: screenshot, quante partite analizzate per ritmo.

6.2 **Azione**: cambia fascia a mano di ±200 e cambia ritmo.
**Atteso**: numeri aggiornati, fascia scelta rispettata, nessun `NaN` o
cella vuota inspiegata.
**Se fallisce**: screenshot con valori anomali.

6.3 **Azione**: con un profilo con poche partite (<10 dello stesso ritmo),
apri il confronto.
**Atteso**: «Servono almeno 10 partite… (ne hai N)», nessuna media; se hai
almeno 5 partite con la stessa apertura e colore compare la tabella aperture.
**Se fallisce**: screenshot.

## 7. Lichess

7.1 **Azione**: scheda Partita, selettore fonte **Lichess**, inserisci il
tuo username Lichess e carica le partite.
**Atteso**: al primo uso Chrome chiede il permesso per lichess.org (solo
quello); elenco partite terminate con ritmi corretti (classical non deve
risultare rapid); partite saltate dichiarate se presenti.
**Se fallisce**: screenshot richiesta permesso, elenco, eventuali ritmi
sbagliati confrontati con Lichess.

7.2 **Azione**: analizza una partita Lichess finita dall'elenco e una
incollando il link di una partita terminata.
**Atteso**: analisi completa come per chess.com; esercizi attribuiti al
profilo giusto.
**Se fallisce**: link partita, screenshot, messaggio.

7.3 **Azione**: incolla il link di una partita Lichess **in corso**.
**Atteso**: rifiuto (solo partite terminate), nessun suggerimento.
**Se fallisce**: **fermati**, screenshot e link: difetto grave come 1.1.

7.4 **Azione**: nega il permesso lichess.org quando Chrome lo chiede (o
revocalo da `chrome://extensions`), poi riprova a caricare partite Lichess.
**Atteso**: messaggio chiaro, possibilità di riprovare concedendo il
permesso, resto dell'app funzionante.
**Se fallisce**: screenshot e messaggio esatto.

## 8. Backup, dati, impostazioni

8.1 **Azione**: Progressi → **Esporta dati**; poi, in un profilo Chrome
pulito o dopo «Elimina tutti i dati» (solo se hai l'export!), **Importa
dati** dal file.
**Atteso**: statistiche, esercizi, profili, piano e username ripristinati.
Delle impostazioni si applicano solo quelle che mancano; chiudi e riapri per
vederle tutte.
**Se fallisce**: conserva il file JSON e annota cosa manca dopo l'import.

8.2 **Azione**: importa un file non valido (un .txt rinominato, un JSON
casuale).
**Atteso**: errore chiaro, dati esistenti intatti.
**Se fallisce**: screenshot e file usato.

8.3 **Azione**: cambia lingua (es. inglese, poi portoghese), tema scacchiera,
velocità analisi (il motore si sceglie solo nel pacchetto con motore completo);
riavvia Chrome.
**Atteso**: impostazioni ricordate, interfaccia interamente nella lingua
scelta (segnala eventuali stringhe rimaste in italiano fuori dai contenuti
di studio dichiarati).
**Se fallisce**: screenshot delle stringhe non tradotte, con scheda e lingua.

8.4 **Azione**: gioca contro il computer a due livelli diversi, prova
modalità memoria e pratica coordinate.
**Atteso**: partite complete senza blocchi, promozioni gestite, record
coordinate salvato.
**Se fallisce**: annota livello, mossa in cui si blocca, screenshot.

## 9. Web app su iPhone Safari

URL: `https://magagna999.github.io/AfterMate/app/`
Nota: su iPhone non esiste l'estensione: niente «Analizza partita aperta»,
rilevamento avversario, analisi automatica, Diagnostica, né blocco del
computer durante partite chess.com. Tutto il resto deve esserci.

9.1 **Azione**: apri l'URL in Safari, completa la guida iniziale, scrivi il
tuo username e carica/analizza una partita finita (chess.com o Lichess).
**Atteso**: layout leggibile senza zoom, scacchiera usabile col dito,
analisi completata sul telefono in tempi accettabili, nessun ricaricamento
spontaneo.
**Se fallisce**: modello iPhone, versione iOS/Safari, screenshot, tempi.

9.2 **Azione**: Safari → Condividi → **Aggiungi a schermata Home**; apri
AfterMate dall'icona.
**Atteso**: si apre a tutto schermo come app, di norma l'app sulla schermata Home
ha un archivio **separato** da Safari, quindi trovarla vuota è probabile. Prima
fai «Esporta dati» in Safari e poi «Importa dati» nell'app.
**Se fallisce**: screenshot, se i dati ci sono o no.

9.3 **Azione**: attiva **modalità aereo**, chiudi e riapri la web app
(dall'icona e da Safari).
**Atteso**: app funzionante offline (lezioni, esercizi già presenti, gioco
contro il computer); solo il download di nuove partite richiede rete, con
messaggio chiaro.
**Se fallisce**: cosa resta bianco/bloccato, screenshot.

9.4 **Azione**: disattiva la modalità aereo; dopo una nuova pubblicazione
della web app (o ricaricando), tieni l'app aperta, mettila in background e
riportala in primo piano.
**Atteso**: avviso «È disponibile una nuova versione» con pulsante
Ricarica; dopo la ricarica, versione nuova e dati intatti.
**Se fallisce**: annota se l'avviso non compare mai o compare a ogni avvio.

9.5 **Azione**: usa Allenati/piano/ripasso a freddo e confronto fascia sul
telefono con i dati importati da desktop (Esporta su PC → Importa su
telefono).
**Atteso**: stessi profili e progressi del desktop (se sul telefono esiste già
lo stesso profilo usato più di recente, vale il suo piano); attività del
piano segnabili dal telefono.
**Se fallisce**: differenze riscontrate, screenshot.

9.6 **Azione**: lascia la web app inutilizzata alcuni giorni (o, per una
prova rapida, cancella i dati del sito dalle impostazioni Safari solo dopo
un export) e riaprila.
**Atteso**: dati ancora presenti; se Safari li ha cancellati, l'app riparte
pulita senza errori e l'import da backup ripristina tutto.
**Se fallisce**: dopo quanti giorni, cosa è sparito.

9.7 **Azione**: ruota il telefono, prova tema chiaro/scuro di iOS, caratteri
grandi (Impostazioni → Accessibilità → Testo più grande).
**Atteso**: layout usabile in entrambi gli orientamenti, testi leggibili,
nessun pulsante tagliato.
**Se fallisce**: screenshot nei casi problematici.

## 10. Lezioni e gioco

10.1 **Azione**: scheda Lezioni: apri un'apertura, una partita celebre
(«Gioca la partita»), un matto, un finale e una tattica; aggiungi un esercizio.
**Atteso**: scacchiere e testi leggibili; l'esercizio compare in Allenati.
**Se fallisce**: nome della lezione e screenshot.

10.2 **Azione**: analizza una partita e usa «Condividi» / «Salva immagine».
**Atteso**: immagine con esito e precisione.
**Se fallisce**: screenshot.

10.3 **Azione**: batti un avversario del computer con lo **scacco matto**, senza usare «Annulla mossa».
**Atteso**: pezzi e scacchiera sbloccati e selezionabili nelle Impostazioni.
**Se fallisce**: avversario e screenshot.

## 11. Chiusura

11.1 Raccogli: elenco OK/KO per sezione, screenshot, rapporti Diagnostica,
URL delle partite usate, versioni (Chrome, iOS). I difetti fair play
(1.1, 1.2, 7.3) e i blocchi totali vanno segnalati subito; il resto in un
unico elenco ordinato per sezione.
