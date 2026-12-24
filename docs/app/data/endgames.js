// Finali classici, GENERATI da scripts/build-endgames.mjs. Posizioni, tratto e verdetto dalle didascalie dei diagrammi di Wikipedia (CC BY-SA 4.0): sono fatti;
// i testi sono nostri. Verdetti controllati con le tablebase di Lichess (esatti). level: 1-3, scelto da noi (stima). puzzle: l’unica mossa che conserva il risultato.
export const ENDGAMES = [
 {
  "id": "lucena",
  "level": 2,
  "result": "white",
  "fen": "1K1k4/1P6/8/8/8/8/r7/2R5 w - - 0 1",
  "name": {
   "it": "Posizione di Lucena",
   "en": "Lucena position"
  },
  "it": "Torre e pedone in settima contro torre, con il re forte davanti al pedone. Il Bianco vince col metodo del «ponte» con la torre.",
  "en": "Rook and a pawn on the seventh against a rook, with the strong king in front of the pawn. White wins with the “bridge” method.",
  "source": "https://en.wikipedia.org/wiki/Lucena_position",
  "puzzle": null
 },
 {
  "id": "philidor-w",
  "level": 2,
  "result": "white",
  "fen": "4k3/R7/8/3KP3/5r2/8/8/8 w - - 0 1",
  "name": {
   "it": "Torre e pedone contro torre: tratto al Bianco",
   "en": "Rook and pawn against rook: White to move"
  },
  "it": "Posizione di Philidor (1777). Con il tratto al Bianco la posizione è vinta.",
  "en": "A Philidor (1777) position. With White to move it is won.",
  "source": "https://en.wikipedia.org/wiki/Philidor_position",
  "puzzle": {
   "good": [
    "d5e6"
   ],
   "san": "Ke6"
  }
 },
 {
  "id": "philidor-b",
  "level": 2,
  "result": "draw",
  "fen": "4k3/R7/8/3KP3/5r2/8/8/8 b - - 0 1",
  "name": {
   "it": "Torre e pedone contro torre: tratto al Nero",
   "en": "Rook and pawn against rook: Black to move"
  },
  "it": "La stessa posizione con il tratto al Nero: patta. Mostra quanto conta chi muove.",
  "en": "The same position with Black to move: a draw. It shows how much the move matters.",
  "source": "https://en.wikipedia.org/wiki/Philidor_position",
  "puzzle": null
 },
 {
  "id": "philidor-q",
  "level": 3,
  "result": "white",
  "fen": "1k6/1r6/2K5/Q7/8/8/8/8 w - - 0 1",
  "name": {
   "it": "Donna contro torre",
   "en": "Queen against rook"
  },
  "it": "Posizione di Philidor (1777): il Bianco vince, con qualsiasi tratto.",
  "en": "A Philidor (1777) position: White wins, whoever is to move.",
  "source": "https://en.wikipedia.org/wiki/Philidor_position",
  "puzzle": null
 },
 {
  "id": "philidor-rb",
  "level": 3,
  "result": "white",
  "fen": "3k4/5R2/3K4/3B4/8/8/4r3/8 w - - 0 1",
  "name": {
   "it": "Torre e alfiere contro torre",
   "en": "Rook and bishop against rook"
  },
  "it": "Philidor (1749): con il tratto al Bianco si vince; secondo le tablebase, matto in 19 mosse col gioco migliore.",
  "en": "Philidor (1749): White to move wins; the tablebases give mate in 19 moves with best play.",
  "source": "https://en.wikipedia.org/wiki/Philidor_position",
  "puzzle": null
 },
 {
  "id": "opposition",
  "level": 1,
  "result": "white",
  "fen": "4k3/8/3K4/3P4/8/8/8/8 w - - 0 1",
  "name": {
   "it": "Re e pedone contro re: re davanti al pedone",
   "en": "King and pawn against king: king in front of the pawn"
  },
  "it": "Con il tratto al Bianco il re davanti al pedone conquista le case chiave. (Verdetto controllato da Stockfish.)",
  "en": "With White to move, the king in front of the pawn takes the key squares. (Verdict checked by Stockfish.)",
  "source": "https://en.wikipedia.org/wiki/Opposition_(chess)",
  "puzzle": null
 },
 {
  "id": "kp-ideal",
  "level": 1,
  "result": "white",
  "fen": "2k5/8/2K5/2P5/8/8/8/8 w - - 0 1",
  "name": {
   "it": "Re e pedone contro re: la situazione ideale",
   "en": "King and pawn against king: the ideal situation"
  },
  "it": "Il re bianco è davanti al pedone: il Bianco vince con qualsiasi tratto.",
  "en": "The white king is in front of the pawn: White wins whoever is to move.",
  "source": "https://en.wikipedia.org/wiki/King_and_pawn_versus_king_endgame",
  "puzzle": null
 },
 {
  "id": "kp-rook-pawn",
  "level": 2,
  "result": "white",
  "fen": "5k2/8/6KP/8/8/8/8/8 w - - 0 1",
  "name": {
   "it": "Pedone di torre: un’eccezione",
   "en": "Rook pawn: an exception"
  },
  "it": "Con il tratto al Bianco il pedone promuove dopo 1.h7 e il Bianco vince.",
  "en": "With White to move the pawn promotes after 1.h7 and White wins.",
  "source": "https://en.wikipedia.org/wiki/King_and_pawn_versus_king_endgame",
  "puzzle": {
   "good": [
    "h6h7"
   ],
   "san": "h7"
  }
 },
 {
  "id": "kp-mednis-w",
  "level": 2,
  "result": "draw",
  "fen": "4k3/8/4KP2/8/8/8/8/8 w - - 0 1",
  "name": {
   "it": "Re e pedone contro re (Mednis): tratto al Bianco",
   "en": "King and pawn against king (Mednis): White to move"
  },
  "it": "Con il tratto al Bianco la posizione è patta.",
  "en": "With White to move the position is a draw.",
  "source": "https://en.wikipedia.org/wiki/King_and_pawn_versus_king_endgame",
  "puzzle": null
 },
 {
  "id": "kp-mednis-b",
  "level": 2,
  "result": "white",
  "fen": "4k3/8/4KP2/8/8/8/8/8 b - - 0 1",
  "name": {
   "it": "Re e pedone contro re (Mednis): tratto al Nero",
   "en": "King and pawn against king (Mednis): Black to move"
  },
  "it": "La stessa posizione con il tratto al Nero: il Nero perde. Mostra quanto conta chi ha il tratto.",
  "en": "The same position with Black to move: Black loses. It shows how much having the move matters.",
  "source": "https://en.wikipedia.org/wiki/King_and_pawn_versus_king_endgame",
  "puzzle": null
 },
 {
  "id": "kp-ece-draw",
  "level": 2,
  "result": "draw",
  "fen": "8/8/8/8/3pk3/8/4K3/8 w - - 0 1",
  "name": {
   "it": "Re e pedone contro re (ECE)",
   "en": "King and pawn against king (ECE)"
  },
  "it": "Con il tratto al Bianco la posizione è patta.",
  "en": "With White to move the position is a draw.",
  "source": "https://en.wikipedia.org/wiki/King_and_pawn_versus_king_endgame",
  "puzzle": {
   "good": [
    "e2d2"
   ],
   "san": "Kd2"
  }
 },
 {
  "id": "kp-reti",
  "level": 3,
  "result": "draw",
  "fen": "7K/8/k1P5/7p/8/8/8/8 w - - 0 1",
  "name": {
   "it": "Lo studio di Réti (1921)",
   "en": "Réti’s study (1921)"
  },
  "it": "Re e pedone contro re e pedone: con il tratto al Bianco la posizione è patta.",
  "en": "King and pawn against king and pawn: with White to move the position is a draw.",
  "source": "https://en.wikipedia.org/wiki/King_and_pawn_versus_king_endgame",
  "puzzle": {
   "good": [
    "h8g7"
   ],
   "san": "Kg7"
  }
 },
 {
  "id": "wrong-bishop",
  "level": 2,
  "result": "draw",
  "fen": "k7/4B3/PK6/8/8/8/8/8 w - - 0 1",
  "name": {
   "it": "Alfiere «sbagliato»",
   "en": "The “wrong” bishop"
  },
  "it": "Re, alfiere e pedone di torre contro re con l’alfiere che non controlla la casa di promozione: patta con qualsiasi tratto.",
  "en": "King, bishop and rook pawn against king with a bishop that does not control the promotion square: a draw whoever is to move.",
  "source": "https://en.wikipedia.org/wiki/Wrong_bishop",
  "puzzle": null
 },
 {
  "id": "rp-vs-b",
  "level": 3,
  "result": "draw",
  "fen": "5k2/1R6/5P2/4K3/2b5/8/8/8 b - - 0 1",
  "name": {
   "it": "Torre e pedone contro alfiere",
   "en": "Rook and pawn against bishop"
  },
  "it": "Posizione tratta da de la Villa: con il tratto al Nero la posizione è patta.",
  "en": "A position from de la Villa: with Black to move the position is a draw.",
  "source": "https://en.wikipedia.org/wiki/Wrong_bishop",
  "puzzle": null
 },
 {
  "id": "qp-either",
  "level": 2,
  "result": "white",
  "fen": "K1Q5/8/8/8/8/5p2/5k2/8 b - - 0 1",
  "name": {
   "it": "Donna contro pedone",
   "en": "Queen against pawn"
  },
  "it": "Anche con il tratto al Nero, il Bianco vince.",
  "en": "Even with Black to move, White wins.",
  "source": "https://en.wikipedia.org/wiki/Queen_versus_pawn_endgame",
  "puzzle": null
 },
 {
  "id": "qp-exception",
  "level": 3,
  "result": "draw",
  "fen": "8/1Q4K1/8/8/8/2p5/8/2k5 w - - 0 1",
  "name": {
   "it": "Donna contro pedone: un’eccezione rara",
   "en": "Queen against pawn: a rare exception"
  },
  "it": "Con il tratto al Bianco è patta, perché il re bianco blocca la donna.",
  "en": "With White to move it is a draw, because the white king blocks the queen.",
  "source": "https://en.wikipedia.org/wiki/Queen_versus_pawn_endgame",
  "puzzle": null
 },
 {
  "id": "qp-horowitz-w",
  "level": 3,
  "result": "white",
  "fen": "8/6KQ/8/8/8/2p5/8/k7 w - - 0 1",
  "name": {
   "it": "Donna contro pedone (Horowitz, 1957): tratto al Bianco",
   "en": "Queen against pawn (Horowitz, 1957): White to move"
  },
  "it": "Con il tratto al Bianco si vince con 1.Qh6.",
  "en": "With White to move, 1.Qh6 wins.",
  "source": "https://en.wikipedia.org/wiki/Queen_versus_pawn_endgame",
  "puzzle": {
   "good": [
    "h7h6"
   ],
   "san": "Qh6"
  }
 },
 {
  "id": "qp-horowitz-b",
  "level": 3,
  "result": "draw",
  "fen": "8/6KQ/8/8/8/2p5/8/k7 b - - 0 1",
  "name": {
   "it": "Donna contro pedone (Horowitz, 1957): tratto al Nero",
   "en": "Queen against pawn (Horowitz, 1957): Black to move"
  },
  "it": "Con il tratto al Nero, 1...Kb2 pattisce.",
  "en": "With Black to move, 1...Kb2 draws.",
  "source": "https://en.wikipedia.org/wiki/Queen_versus_pawn_endgame",
  "puzzle": null
 },
 {
  "id": "qp-black-to-move",
  "level": 3,
  "result": "white",
  "fen": "3Q4/1K6/8/8/8/8/3kp3/8 b - - 0 1",
  "name": {
   "it": "Donna contro pedone: tratto al Nero",
   "en": "Queen against pawn: Black to move"
  },
  "it": "Con il tratto al Nero il Bianco vince.",
  "en": "With Black to move, White wins.",
  "source": "https://en.wikipedia.org/wiki/Queen_versus_pawn_endgame",
  "puzzle": null
 },
 {
  "id": "qp-lolli",
  "level": 3,
  "result": "white",
  "fen": "8/8/8/8/6K1/6Q1/2p5/3k4 w - - 0 1",
  "name": {
   "it": "Donna contro pedone (Lolli, 1763)",
   "en": "Queen against pawn (Lolli, 1763)"
  },
  "it": "Con il tratto al Bianco la posizione è vinta.",
  "en": "With White to move the position is won.",
  "source": "https://en.wikipedia.org/wiki/Queen_versus_pawn_endgame",
  "puzzle": null
 },
 {
  "id": "lucena-bridge5",
  "level": 2,
  "result": "white",
  "fen": "3K4/3P2k1/8/8/8/8/2r5/5R2 w - - 0 1",
  "name": {
   "it": "Lucena: il ponte alla quinta traversa",
   "en": "Lucena: the bridge on the fifth rank"
  },
  "it": "Con il tratto al Bianco il «ponte» si può costruire sulla quinta traversa invece che sulla quarta (de la Villa). (Verdetto controllato da Stockfish.)",
  "en": "With White to move the “bridge” can be built on the fifth rank instead of the fourth (de la Villa). (Verdict checked by Stockfish.)",
  "source": "https://en.wikipedia.org/wiki/Lucena_position",
  "puzzle": null
 },
 {
  "id": "lucena-draw",
  "level": 3,
  "result": "draw",
  "fen": "4K3/4P1k1/8/8/8/8/r7/5R2 b - - 0 1",
  "name": {
   "it": "Quasi Lucena: tratto al Nero",
   "en": "Almost Lucena: Black to move"
  },
  "it": "Posizione di de la Villa (10.4): con il tratto al Nero la partita è patta.",
  "en": "A de la Villa position (10.4): with Black to move the game is drawn.",
  "source": "https://en.wikipedia.org/wiki/Lucena_position",
  "puzzle": {
   "good": [
    "a2a8"
   ],
   "san": "Ra8+"
  }
 },
 {
  "id": "philidor-ra5",
  "level": 2,
  "result": "draw",
  "fen": "8/4k3/1R6/8/4PK2/8/8/r7 b - - 0 1",
  "name": {
   "it": "Philidor: la difesa dalla terza traversa",
   "en": "Philidor: the third-rank defence"
  },
  "it": "Con il tratto al Nero si pareggia con 1...Ra5 2.e5 Ra1, poi con scacchi da dietro.",
  "en": "With Black to move, 1...Ra5 2.e5 Ra1 draws, then Black checks from behind.",
  "source": "https://en.wikipedia.org/wiki/Philidor_position",
  "puzzle": null
 },
 {
  "id": "r-rule5",
  "level": 2,
  "result": "white",
  "fen": "3r4/8/8/6k1/3P4/3K4/8/5R2 w - - 0 1",
  "name": {
   "it": "Torri · Regola del cinque",
   "en": "Rooks · Rule of five"
  },
  "it": "Somma la traversa del pedone (la quarta) al numero di colonne di cui il re avversario è tagliato fuori: se supera cinque di solito si vince. Qui il Bianco vince.",
  "en": "Add the rank of the pawn (the fourth) to the number of files the defending king is cut off: if the sum is more than five it is usually a win. Here White wins.",
  "source": "https://en.wikipedia.org/wiki/Rook_and_pawn_versus_rook_endgame",
  "puzzle": null
 },
 {
  "id": "r-knight-pawn",
  "level": 3,
  "result": "draw",
  "fen": "1r6/8/4k3/8/1P6/1K6/8/3R4 b - - 0 1",
  "name": {
   "it": "Torri · Pedone di cavallo (Chéron, 1923)",
   "en": "Rooks · Knight pawn (Chéron, 1923)"
  },
  "it": "La regola del cinque sembrerebbe valere, ma il Nero pareggia: con il pedone di cavallo il re bianco non ha spazio per manovrare.",
  "en": "The rule of five seems to apply, but Black draws: with a knight pawn the white king has no room to manoeuvre.",
  "source": "https://en.wikipedia.org/wiki/Rook_and_pawn_versus_rook_endgame",
  "puzzle": {
   "good": [
    "e6e5"
   ],
   "san": "Ke5"
  }
 },
 {
  "id": "r-bishop-pawn",
  "level": 2,
  "result": "white",
  "fen": "4K3/2k1P3/8/8/8/8/3R4/5r2 w - - 0 1",
  "name": {
   "it": "Torri · Pedone di alfiere o centrale: vincere senza ponte",
   "en": "Rooks · Bishop or central pawn: winning without the bridge"
  },
  "it": "Con il re sulla casa di promozione e un pedone c, d, e o f il Bianco vince anche senza costruire il ponte, per esempio portando la torre in ottava.",
  "en": "With the king on the promotion square and a c-, d-, e- or f-pawn, White wins even without building the bridge, for instance by bringing the rook to the eighth rank.",
  "source": "https://en.wikipedia.org/wiki/Rook_and_pawn_versus_rook_endgame",
  "puzzle": null
 },
 {
  "id": "r-checks",
  "level": 2,
  "result": "white",
  "fen": "8/8/8/2k5/8/4K3/3R1P1r/8 w - - 0 1",
  "name": {
   "it": "Torri · Torre messa male (Capablanca)",
   "en": "Rooks · Badly placed rook (Capablanca)"
  },
  "it": "Il Bianco vince perché la torre nera non è in posizione per dare scacchi di fronte.",
  "en": "White wins because Black’s rook is not in position to give checks from the front.",
  "source": "https://en.wikipedia.org/wiki/Rook_and_pawn_versus_rook_endgame",
  "puzzle": null
 },
 {
  "id": "r-back-rank",
  "level": 2,
  "result": "draw",
  "fen": "1r4k1/R7/5KP1/8/8/8/8/8 b - - 0 1",
  "name": {
   "it": "Torri · Difesa dell’ultima traversa",
   "en": "Rooks · Back-rank defence"
  },
  "it": "Con un pedone di torre o di cavallo e il re davanti al pedone, la torre resta sulla prima traversa e impedisce gli scacchi: patta.",
  "en": "With a rook or knight pawn and the defending king in front of it, the rook stays on the back rank and stops the checks: a draw.",
  "source": "https://en.wikipedia.org/wiki/Rook_and_pawn_versus_rook_endgame",
  "puzzle": null
 },
 {
  "id": "r-averbakh-w",
  "level": 3,
  "result": "white",
  "fen": "1r3k2/R7/5P2/6K1/8/8/8/8 w - - 0 1",
  "name": {
   "it": "Torri · Averbakh e Kopaev: tratto al Bianco",
   "en": "Rooks · Averbakh and Kopaev: White to move"
  },
  "it": "Il re nero è davanti al pedone ma la torre non riesce a raggiungere la difesa di Philidor: con il tratto il Bianco vince.",
  "en": "The black king is in front of the pawn but the rook cannot reach the Philidor defence: White to move wins.",
  "source": "https://en.wikipedia.org/wiki/Rook_and_pawn_versus_rook_endgame",
  "puzzle": {
   "good": [
    "g5g6"
   ],
   "san": "Kg6"
  }
 },
 {
  "id": "r-averbakh-b",
  "level": 3,
  "result": "draw",
  "fen": "1r3k2/R7/5P2/6K1/8/8/8/8 b - - 0 1",
  "name": {
   "it": "Torri · Averbakh e Kopaev: tratto al Nero",
   "en": "Rooks · Averbakh and Kopaev: Black to move"
  },
  "it": "La stessa posizione con il tratto al Nero è patta: conta chi muove.",
  "en": "The same position with Black to move is a draw: it matters who moves.",
  "source": "https://en.wikipedia.org/wiki/Rook_and_pawn_versus_rook_endgame",
  "puzzle": null
 },
 {
  "id": "r-tarrasch-draw",
  "level": 3,
  "result": "draw",
  "fen": "8/4K1k1/4P3/8/8/8/r7/3R4 b - - 0 1",
  "name": {
   "it": "Torri · Difesa di Tarrasch (1906)",
   "en": "Rooks · Tarrasch’s defence (1906)"
  },
  "it": "Il re sta sul lato corto e la torre è lontana sul lato lungo, da dove può dare scacchi laterali: patta.",
  "en": "The king is on the short side and the rook far away on the long side, from where it can check sideways: a draw.",
  "source": "https://en.wikipedia.org/wiki/Rook_and_pawn_versus_rook_endgame",
  "puzzle": {
   "good": [
    "a2a7"
   ],
   "san": "Ra7+"
  }
 },
 {
  "id": "r-tarrasch-lose",
  "level": 3,
  "result": "white",
  "fen": "8/4K1k1/4P3/8/8/8/1r6/3R4 b - - 0 1",
  "name": {
   "it": "Torri · Torre troppo vicina (Grigoriev, 1937)",
   "en": "Rooks · Rook too close (Grigoriev, 1937)"
  },
  "it": "Come nella difesa di Tarrasch, ma con la torre in b2 invece che in a2: manca la distanza per gli scacchi e il Nero perde.",
  "en": "As in Tarrasch’s defence, but with the rook on b2 instead of a2: there is not enough checking distance and Black loses.",
  "source": "https://en.wikipedia.org/wiki/Rook_and_pawn_versus_rook_endgame",
  "puzzle": null
 },
 {
  "id": "r-last-rank",
  "level": 3,
  "result": "draw",
  "fen": "1r6/R2KPk2/8/8/8/8/8/8 b - - 0 1",
  "name": {
   "it": "Torri · Difesa dell’ultima traversa con pedone in settima",
   "en": "Rooks · Last-rank defence, pawn on the seventh"
  },
  "it": "Il Nero pareggia tenendo la torre sull’ultima traversa: una sola mossa la salva.",
  "en": "Black draws by keeping the rook on the last rank: only one move holds.",
  "source": "https://en.wikipedia.org/wiki/Rook_and_pawn_versus_rook_endgame",
  "puzzle": {
   "good": [
    "b8e8"
   ],
   "san": "Re8"
  }
 },
 {
  "id": "r-frontal",
  "level": 2,
  "result": "draw",
  "fen": "1r6/4k3/8/8/6P1/6K1/5R2/8 w - - 0 1",
  "name": {
   "it": "Torri · Difesa frontale",
   "en": "Rooks · Frontal defence"
  },
  "it": "La torre in ottava dà scacchi di fronte al re bianco: con il pedone poco avanzato il Nero pareggia. Servono almeno tre traverse tra pedone e torre.",
  "en": "The rook on the eighth rank checks the white king from the front: with a pawn that is not far advanced Black draws. There should be at least three ranks between pawn and rook.",
  "source": "https://en.wikipedia.org/wiki/Rook_and_pawn_versus_rook_endgame",
  "puzzle": null
 },
 {
  "id": "r-emms-w",
  "level": 3,
  "result": "white",
  "fen": "1r6/3k4/8/8/5P2/5K2/4R3/8 w - - 0 1",
  "name": {
   "it": "Torri · Emms: tratto al Bianco",
   "en": "Rooks · Emms: White to move"
  },
  "it": "Con il tratto il Bianco vince, e una sola mossa lo permette.",
  "en": "With the move White wins, and only one move does it.",
  "source": "https://en.wikipedia.org/wiki/Rook_and_pawn_versus_rook_endgame",
  "puzzle": {
   "good": [
    "f3g4"
   ],
   "san": "Kg4"
  }
 },
 {
  "id": "r-emms-b",
  "level": 3,
  "result": "draw",
  "fen": "1r6/3k4/8/8/5P2/5K2/4R3/8 b - - 0 1",
  "name": {
   "it": "Torri · Emms: tratto al Nero",
   "en": "Rooks · Emms: Black to move"
  },
  "it": "La stessa posizione con il tratto al Nero è patta.",
  "en": "The same position with Black to move is a draw.",
  "source": "https://en.wikipedia.org/wiki/Rook_and_pawn_versus_rook_endgame",
  "puzzle": null
 },
 {
  "id": "r-rook-pawn-draw",
  "level": 2,
  "result": "draw",
  "fen": "K7/P3k3/8/8/8/8/3R4/1r6 b - - 0 1",
  "name": {
   "it": "Torri · Pedone di torre: patta",
   "en": "Rooks · Rook pawn: a draw"
  },
  "it": "Il re bianco è chiuso davanti al proprio pedone di torre e il re nero è abbastanza vicino: patta.",
  "en": "The white king is stuck in front of its own rook pawn and the black king is close enough: a draw.",
  "source": "https://en.wikipedia.org/wiki/Rook_and_pawn_versus_rook_endgame",
  "puzzle": null
 },
 {
  "id": "r-rook-pawn-win",
  "level": 2,
  "result": "white",
  "fen": "K7/P4k2/8/8/8/4R3/8/1r6 w - - 0 1",
  "name": {
   "it": "Torri · Pedone di torre: re tagliato lontano",
   "en": "Rooks · Rook pawn: king cut off far away"
  },
  "it": "Stesso pedone di torre, ma il re nero è tagliato più lontano: il Bianco vince.",
  "en": "The same rook pawn, but the black king is cut off further away: White wins.",
  "source": "https://en.wikipedia.org/wiki/Rook_and_pawn_versus_rook_endgame",
  "puzzle": null
 },
 {
  "id": "r-vancura",
  "level": 3,
  "result": "draw",
  "fen": "R7/6k1/P4r2/8/2K5/8/8/8 b - - 0 1",
  "name": {
   "it": "Torri · Posizione di Vančura",
   "en": "Rooks · Vančura position"
  },
  "it": "Contro torre e pedone di torre con la torre davanti al pedone: la torre nera attacca il pedone di lato, da lontano, e toglie riparo al re bianco.",
  "en": "Against rook and rook pawn with the rook in front of the pawn: the black rook attacks the pawn from the side, from a distance, and denies the white king any shelter.",
  "source": "https://en.wikipedia.org/wiki/Rook_and_pawn_versus_rook_endgame",
  "puzzle": null
 },
 {
  "id": "r-purdy-w",
  "level": 3,
  "result": "white",
  "fen": "7k/R7/P7/8/8/8/5K2/r7 w - - 0 1",
  "name": {
   "it": "Torri · Purdy: tratto al Bianco",
   "en": "Rooks · Purdy: White to move"
  },
  "it": "Torre davanti al proprio pedone di torre, il finale più comune secondo Purdy. Con il tratto il Bianco vince, con una sola mossa.",
  "en": "Rook in front of its own rook pawn, the most common rook ending according to Purdy. White to move wins, with only one move.",
  "source": "https://en.wikipedia.org/wiki/Rook_and_pawn_versus_rook_endgame",
  "puzzle": {
   "good": [
    "f2e2"
   ],
   "san": "Ke2"
  }
 },
 {
  "id": "r-purdy-b",
  "level": 3,
  "result": "draw",
  "fen": "7k/R7/P7/8/8/8/5K2/r7 b - - 0 1",
  "name": {
   "it": "Torri · Purdy: tratto al Nero",
   "en": "Rooks · Purdy: Black to move"
  },
  "it": "La stessa posizione con il tratto al Nero è patta.",
  "en": "The same position with Black to move is a draw.",
  "source": "https://en.wikipedia.org/wiki/Rook_and_pawn_versus_rook_endgame",
  "puzzle": null
 },
 {
  "id": "r-grigoriev-win",
  "level": 3,
  "result": "white",
  "fen": "8/1r2K3/4P1k1/8/8/8/8/R7 w - - 0 1",
  "name": {
   "it": "Torri · Grigoriev: torre in a1",
   "en": "Rooks · Grigoriev: rook on a1"
  },
  "it": "Studio di Grigoriev (1937): con la torre in a1 il Bianco vince.",
  "en": "Grigoriev’s study (1937): with the rook on a1 White wins.",
  "source": "https://en.wikipedia.org/wiki/Rook_and_pawn_versus_rook_endgame",
  "puzzle": null
 },
 {
  "id": "r-grigoriev-draw",
  "level": 3,
  "result": "draw",
  "fen": "8/1r2K3/4P1k1/8/R7/8/8/8 w - - 0 1",
  "name": {
   "it": "Torri · Grigoriev: torre in a4",
   "en": "Rooks · Grigoriev: rook on a4"
  },
  "it": "Quasi la stessa posizione, ma con la torre in a4: è patta.",
  "en": "Almost the same position, but with the rook on a4: a draw.",
  "source": "https://en.wikipedia.org/wiki/Rook_and_pawn_versus_rook_endgame",
  "puzzle": null
 },
 {
  "id": "r-levenfish",
  "level": 3,
  "result": "white",
  "fen": "8/8/R3Pk1K/7P/8/8/8/4r3 w - - 0 1",
  "name": {
   "it": "Torri · Levenfish e Smyslov: due pedoni",
   "en": "Rooks · Levenfish and Smyslov: two pawns"
  },
  "it": "Torre e due pedoni contro torre: con il tratto il Bianco vince, ma solo con la mossa giusta del re.",
  "en": "Rook and two pawns against rook: White to move wins, but only with the right king move.",
  "source": "https://en.wikipedia.org/wiki/Rook_and_pawn_versus_rook_endgame",
  "puzzle": {
   "good": [
    "h6h7"
   ],
   "san": "Kh7"
  }
 }
];
