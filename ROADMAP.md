# Scaletta dei miglioramenti

In ordine consigliato. «Io» = lo può fare Claude; «Tu» = serve una persona.

## Fatto
- Allenati: tetto da 300 a 2000 esercizi, con avviso quando è pieno.
- Ricerca negli elenchi di Partite celebri, Matti, Finali e Tattica.
- Corretto: gli esercizi di studio non comparivano in Allenati a chi aveva uno username.
- Gestione di Allenati: filtro per tipo, rimozione con «Annulla».
- Spiegazioni dei puzzle nelle 6 lingue.
- Interfaccia e testi di studio anche in portoghese (Brasile).
- Mediogioco: 22 lezioni.
- Screenshot dello store nelle 6 lingue.
- Link Buy Me a Coffee attivo (Impostazioni, README, sito, informativa).
- Tattica: 45 posizioni di forchetta, inchiodatura e infilata.
- Finali di torri pratici (21 posizioni) e verifica di tutti i finali con le tablebase.

- Gioca contro il computer (cinque livelli con Elo indicativo), cinque avversari con premi (pezzi e scacchiere).
- Modalità memoria (pezzi uguali o invisibili, con domande) e pratica delle coordinate.
- Revisione finale di documenti, informativa, schede dello store e contenuto del pacchetto (licenza inclusa).

- Web app per telefono (`/app/`).
- Avviso di nuova versione nella web app e gestione della memoria piena.
- Dipendenze aggiornate (ESLint, Playwright, TypeScript, azioni di GitHub).
- Partite celebri (300) per giocatore, con partita guidata e avanzamento salvato.
- Tempi massimi per rete e motore; CI con versioni fissate.
- Profili per username, piano della settimana e ripasso a freddo.
- Confronto con la propria fascia di punteggio (dati pubblici di Lichess).

## 1. Prima di pubblicare
1. **Prova su chess.com e Lichess veri** (Tu): finora solo dati simulati. Compresa la partita contro il computer con una partita di chess.com aperta (non deve muovere) e con una finita (deve muovere). La lista è in `revisioni/AFTERMATE-PROVE-DAL-VIVO.md`. Io correggo quello che trovi.
2. **Protezione del ramo `main`** (Tu): impostazioni del repository su GitHub.
3. **Account sviluppatore Chrome e invio allo store** (Tu).

## 2. Qualità di ciò che c'è
4. **Rilettura dei testi** (Tu): un giocatore forte per i contenuti, un madrelingua per le traduzioni.

## 3. Più avanti
- **Piano settimanale più ricco** (Io): obiettivi su matti mancati e gestione del tempo; consuntivo per categoria.
- **Preferenze per profilo** (Io): velocità, analisi automatica e notifiche.
- **Nomi degli schemi di matto** in spagnolo, tedesco, francese e portoghese (Io).
- **Medie per fascia** (Io): rigenerarle ogni tanto con un mese più recente (`scripts/build-bands.mjs`).
5. **App per il Play Store** (Io + Tu): impacchettare la web app; serve un account Google Play.
6. **Firefox** (Io): richiede di adattare il pannello laterale.
