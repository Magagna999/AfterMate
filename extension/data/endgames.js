// Finali classici, GENERATI da scripts/build-endgames.mjs. Posizioni, tratto e verdetto dalle didascalie dei diagrammi di Wikipedia (CC BY-SA 4.0): sono fatti;
// i testi sono nostri. Controllati con Stockfish (vince/patta). level: 1-3, scelto da noi (stima). puzzle: mossa migliore unica (≥ 150 cp sulla seconda).
export const ENDGAMES = [
 {
  "id": "lucena",
  "level": 2,
  "result": "white",
  "fen": "1K1k4/1P6/8/8/8/8/r7/2R5 w - - 0 1",
  "it": "Posizione di Lucena: torre e pedone in settima contro torre, con il re forte davanti al pedone. Il Bianco vince col metodo del «ponte» con la torre.",
  "en": "The Lucena position: rook and a pawn on the seventh against a rook, with the strong king in front of the pawn. White wins with the “bridge” method.",
  "source": "https://en.wikipedia.org/wiki/Lucena_position",
  "puzzle": null
 },
 {
  "id": "philidor-w",
  "level": 2,
  "result": "white",
  "fen": "4k3/R7/8/3KP3/5r2/8/8/8 w - - 0 1",
  "it": "Torre e pedone contro torre (Philidor, 1777). Con il tratto al Bianco la posizione è vinta.",
  "en": "Rook and pawn against rook (Philidor, 1777). With White to move the position is won.",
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
  "it": "Donna contro torre (Philidor, 1777): il Bianco vince, con qualsiasi tratto.",
  "en": "Queen against rook (Philidor, 1777): White wins, whoever is to move.",
  "source": "https://en.wikipedia.org/wiki/Philidor_position",
  "puzzle": null
 },
 {
  "id": "philidor-rb",
  "level": 3,
  "result": "white",
  "fen": "3k4/5R2/3K4/3B4/8/8/4r3/8 w - - 0 1",
  "it": "Torre e alfiere contro torre (Philidor, 1749): con il tratto al Bianco si vince; secondo le tablebase, matto in 19 mosse col gioco migliore.",
  "en": "Rook and bishop against rook (Philidor, 1749): White to move wins; the tablebases give mate in 19 moves with best play.",
  "source": "https://en.wikipedia.org/wiki/Philidor_position",
  "puzzle": null
 },
 {
  "id": "opposition",
  "level": 1,
  "result": "white",
  "fen": "4k3/8/3K4/3P4/8/8/8/8 w - - 0 1",
  "it": "Re e pedone contro re, con il tratto al Bianco: il re bianco davanti al pedone prende le case chiave. (Verdetto controllato da Stockfish.)",
  "en": "King and pawn against king, White to move: the white king in front of the pawn takes the key squares. (Verdict checked by Stockfish.)",
  "source": "https://en.wikipedia.org/wiki/Opposition_(chess)",
  "puzzle": null
 }
];
