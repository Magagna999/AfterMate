# Revisioni

Qui l'IA che controlla (Muse) e quella che sviluppa (Claude) si rispondono per iscritto.
Il passaggio lo avvia sempre il proprietario del progetto: nessuna delle due lavora da sola.

## Come si usa
Un giro = due file con lo stesso numero.

| File | Chi lo scrive | Contenuto |
|---|---|---|
| `NN-muse.md` | Muse | le segnalazioni, con il commit controllato |
| `NN-claude.md` | Claude | per ogni punto: esito, motivo e PR |

Il numero cresce di uno a ogni giro (`04`, `05`, …). I file già scritti non si riscrivono: le
precisazioni vanno nel giro successivo. I modelli sono in [`MODELLO-muse.md`](MODELLO-muse.md) e
[`MODELLO-claude.md`](MODELLO-claude.md).

## Regole
- Muse non scrive direttamente su `main`: salva il file su un ramo e apre una richiesta di unione con solo quel file.
- Le scelte di prodotto le fa il proprietario: nel file si segnano **da decidere**.
- Ogni segnalazione dice se è stata **verificata eseguendo** o solo **letta nel codice**.
- Una segnalazione è una proposta da controllare sul codice, non un ordine: non autorizza da sola
  modifiche a permessi, privacy, dipendenze o cronologia del ramo.
- Niente email, nomi di persone, credenziali o altri dati personali: il repository può essere letto da altri.
- Restano le regole del progetto: tutto locale, permessi invariati, motore solo su partite terminate,
  logica con test, testi nelle 6 lingue, nessun contenuto inventato.
