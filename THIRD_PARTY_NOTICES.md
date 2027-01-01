# Componenti di terze parti

Il progetto è distribuito con licenza **GPL-3.0-or-later** (vedi `LICENSE`), compatibile con tutti i componenti sotto.

| Componente | Percorso | Licenza |
| --- | --- | --- |
| Stockfish (motore) – build WebAssembly di *stockfish.js* (Nathan Rugg / Stockfish developers) | `extension/engine/` | GPL-3.0 |
| chess.js 1.4.0 (Jeff Hlywa) | `extension/lib/` | BSD-2-Clause |
| Pezzi «di pietra», disegni dell’autore del progetto | `extension/pieces/stone/` | GPL-3.0 (con il progetto) |
| Pezzi «moderni», «reali», «pixel», «geometrici» e «buffi», disegni originali fatti per il progetto | `extension/pieces/{modern,royal,pixel,geo,funny}/` | GPL-3.0 (con il progetto) |
| Avatar degli avversari e caselle delle scacchiere-premio, disegni originali fatti per il progetto | `extension/avatars/`, `extension/boards/` | GPL-3.0 (con il progetto) |
| Pezzi "cburnett" (Colin M. L. Burnett), via *chessground* | `extension/pieces/` | GPL-2.0+ / GPL-3.0 |
| Space Grotesk (The Space Grotesk Project Authors), font dei titoli | `extension/fonts/` | SIL OFL 1.1 |

Il codice sorgente completo dell'estensione è in questo repository (cartella `extension/`); per Stockfish.js vedi
<https://github.com/nmrugg/stockfish.js> e per Stockfish <https://github.com/official-stockfish/Stockfish>.

AfterMate non è affiliato né approvato da Chess.com. "Chess.com" è un marchio dei rispettivi proprietari; l'estensione
usa solo le API pubbliche documentate.

## Integrità dei file inclusi
Impronte SHA-256 dei file binari e delle librerie nel repository (le verifica `tests/integrity.test.mjs`).
I file del motore *lite* sono identici a quelli del pacchetto npm `stockfish@19.0.1`
(`sha512-bTwsO4e9HAwPBKls1+szcfibmaWRNzTF20rQE/XPdB3LOSoT6XTZDr1zYwriwSRRFT5MkvqrglPmJrKEVXGnyQ==`).

| File | SHA-256 |
| --- | --- |
| `extension/engine/stockfish-19-lite-single.js` | `ccb130d7ff29408531c47d859a49f91d59d4f482d05a53eb1a3231a4f624c91a` |
| `extension/engine/stockfish-19-lite-single.wasm` | `ee4f115bdb2d32cadf96cada104a05b5ec257d7ad6f57582190b49bc71f096de` |
| `extension/lib/chess.js` | `0fd3d85b712fd650987416ebdc9e85a97406dbc69cb759a2179e96cc7770f16d` |
| `extension/data/openings.js` | `8984c0b33e1f3e4016d098ab034ac6c251d1f5e31248e5138f2d7114ebff9e0a` |

`extension/data/openings.js` è generato da `scripts/build-openings.mjs` a partire dai file `a.tsv`…`e.tsv` del repository
[lichess-org/chess-openings](https://github.com/lichess-org/chess-openings) (dominio pubblico, licenza CC0): 3865 aperture e varianti,
ogni linea verificata con chess.js; SHA-256 dei sorgenti concatenati `80a43d4f6fc50d30a3fa6398eac8f7d172420df1fd2ea92fbc94f19a96ccb22c`.

`extension/data/games.js`, `extension/data/mates.js` e `extension/data/endgames.js` sono generati da `scripts/build-games.mjs`, `scripts/build-mates.mjs` e
`scripts/build-endgames.mjs` a partire da pagine di [Wikipedia](https://en.wikipedia.org) (licenza [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)):
se ne usano solo fatti (mosse delle partite, posizioni dei diagrammi, tratto e verdetto delle didascalie); i testi esplicativi sono nostri e ogni scheda
nell'app cita la pagina di origine. Posizioni e mosse sono verificate con chess.js e analizzate con Stockfish; per i finali verdetti ed esercizi sono controllati, solo in fase di sviluppo, sulle tablebase di Lichess (tablebase.lichess.ovh).

`extension/data/motifs.js` è generato da `scripts/build-motifs.mjs` a partire dal database pubblico dei puzzle di Lichess
([database.lichess.org](https://database.lichess.org/#puzzles), licenza CC0).

`extension/data/strategy.js` è generato da `scripts/build-strategy.mjs` a partire da diagrammi di Wikipedia (CC BY-SA 4.0); i testi sono nostri.

Gli stessi pezzi "cburnett" sono copiati in `docs/pieces/` per le scacchiere del sito, e il font Space Grotesk in `docs/fonts/` (licenze nelle stesse cartelle).

`extension/lib/chess.js` è `dist/esm/chess.js` del pacchetto npm `chess.js@1.4.0`, senza la sola riga finale del source map.

Motore *completo* (opzionale, non nel repository; `npm run fetch-engine` ne verifica le impronte):

| File | SHA-256 |
| --- | --- |
| `stockfish-19-single.js` | `8071dee87312f74805a859de933e1a1ef465579ab1a51fbd597388cdce9d444d` |
| `stockfish-19-single.wasm` | `991bede2f253ebb08ff01fcc48270f4b9c8e66b12d5bd5f8d6f52eb3e3b3a740` |

## Partite commentate (`extension/data/famous/`)
Generate da `scripts/build-famous.mjs`. Le mosse vengono dai file per giocatore di [PGN Mentor](https://www.pgnmentor.com) (sono fatti di gioco); contesto, commenti e
lezioni sono i testi originali della raccolta fornita dall’autore del progetto, con le correzioni di `scripts/famous-fixes.mjs`. Questi testi non sono coperti dalla licenza
GPL-3.0 del codice e non possono essere riutilizzati senza consenso. Le valutazioni sono di Stockfish.

## Approfondimenti sulle aperture (`extension/data/deepdives.js`, `extension/data/deepnotes.js`, `extension/data/findmove.js`, `extension/data/traps.js`)
I testi dell'approfondimento non sono coperti dalla licenza GPL-3.0 del codice e non possono essere riutilizzati senza consenso.

Le mosse delle partite modello e le notizie storiche riportano fatti tratti da pagine di [Wikipedia](https://en.wikipedia.org) (CC BY-SA 4.0), riscritti con parole nostre; le pagine sono elencate accanto al testo.

## Medie per fascia di punteggio
Calcolate con `scripts/build-bands.mjs` dall’archivio pubblico delle partite classificate di Lichess ([database.lichess.org](https://database.lichess.org/), licenza CC0): in `extension/data/bands.js` ci sono solo totali, nessun nome di giocatore.
