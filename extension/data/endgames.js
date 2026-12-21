// Finali classici, GENERATI da scripts/build-endgames.mjs. Posizioni, tratto e verdetto dalle didascalie dei diagrammi di Wikipedia (CC BY-SA 4.0): sono fatti;
// i testi sono nostri. Controllati con Stockfish (vince/patta). level: 1-3, scelto da noi (stima). puzzle: mossa migliore unica (≥ 150 cp sulla seconda).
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
 }
];
