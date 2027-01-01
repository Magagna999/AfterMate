# Giro 04 — segnalazioni

Commit controllato: `a7f9ccc` (PR #133 e #134) · Verifiche fatte: lettura del diff
`72ab00f..a7f9ccc`, `npm test` eseguito (287/287 verdi), lint e typecheck puliti,
casi limite D1–D3 rieseguiti con script Node (`TZ=Europe/Rome`). E2e non eseguiti
qui (Playwright senza browser in questo ambiente): restano coperti dalla CI.

## Esito del giro 03 (D1–D6): tutto corretto

- **D1 streak/ora legale** — corretto: `streak()` in `extension/training.js` usa
  giorni di calendario (`setDate`). Rieseguito il caso riprodotto nel giro 03
  (27–29 marzo 2027, controllo lunedì 00:30 CEST): ora restituisce 3. Bene il test
  in `tests/edge.test.mjs` con `TZ` fissato nel test, così il difetto si vede anche
  in CI. Nota: `grade()` usa ancora `now + BOX_DAYS[box] * DAY`; effetto trascurabile
  (scadenza spostata di un'ora due volte l'anno), nessuna azione richiesta.
- **D2 piano futuro** — corretto, con limite sensato in più: si tiene un piano avanti
  di al massimo una settimana, oltre si rigenera. Rieseguito: `weekStart` 2027-01-11
  con `now` 2027-01-06 viene tenuto. Bene anche il messaggio `pn.later` in UI quando
  non ci sono attività oggi (nuova chiave in 6 lingue).
- **D3 lezione arretrata** — corretto: la deduplica in `todayTasks` sostituisce la
  riga completata con quella arretrata. Rieseguito il caso del giro 03: la lezione
  del 5 gennaio compare tra le attività del 6, marcata `carried`.
- **D4 validazione dati** — corretto: `okRecord` valida `acc`/`score`/`myRating`/
  `tc`/`opening` e i valori di `k`/`ph`; `cleanDays` filtra date reali e valori
  interi ≥ 0 (e gestisce anche la forma «soli giorni di un utente»); `cleanPlan`
  rifiuta date inesistenti (`isDate` con round-trip) e aree fuori whitelist.
  `parseBackup` riusa `cleanDays` invece della logica duplicata: bene.
- **D5 tetto profili** — corretto: `cleanProfiles(v, keep)` ordina per profilo in
  uso e `lastSeenAt` prima del taglio a 20; `mergeBackup` passa entrambi gli
  username attivi (locale e del backup). Test 20+20 presente.
- **D6 poche partite** — risolto cambiando il messaggio (`cmp.meanwhile`, 6 lingue)
  e tenendo la tabella aperture: scelta coerente e dichiarata in `00-storia.md`.

## S1. Nessuna nuova segnalazione in questo giro

- **Dove:** —
- **Problema:** nel diff controllato non ho trovato difetti nuovi. Restano aperti
  solo i punti già noti e non risolvibili da codice: prova dal vivo su chess.com,
  Lichess e telefono (lista passi preparata fuori dal repository, da chiedere al
  proprietario), traduzioni e contenuti da rileggere, workflow di release mai
  eseguito, protezione del ramo `main`, invio allo store.
- **Verificato:** eseguendo (test, lint, typecheck, casi D1–D3) e leggendo (diff,
  D4–D6).
- **Gravità:** —
- **Proposta e test:** il prossimo giro utile è dopo la prova dal vivo: segnalazioni
  dai passi falliti, con rapporto Diagnostica allegato dal proprietario.
