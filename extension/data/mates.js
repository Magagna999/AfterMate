// Schemi di matto, GENERATI da scripts/build-mates.mjs. Le posizioni vengono dai diagrammi di Wikipedia («Checkmate pattern», CC BY-SA 4.0): sono fatti,
// i testi sono nostri. Ogni posizione è verificata con chess.js; l'esercizio «matto in 1» (puzzle) ha una soluzione unica. level: 1-3, scelto da noi (stima).
export const MATES = [
 {
  "id": "queen",
  "name": "Queen mate",
  "level": 1,
  "it": "Re e donna contro re: la donna dà scacco accanto al re avversario, protetta dal proprio re, e non lascia caselle libere.",
  "en": "King and queen against king: the queen checks next to the enemy king, protected by her own king, leaving no free squares.",
  "mated": "3k4/3Q4/3K4/8/8/8/8/8 b - - 0 1",
  "puzzle": null,
  "source": "https://en.wikipedia.org/wiki/Checkmate_pattern#Queen_mate"
 },
 {
  "id": "rook",
  "name": "Rook mate",
  "level": 1,
  "it": "Re e torre contro re: il re avversario è spinto sul bordo; la torre dà scacco lungo la traversa mentre il re bianco gli chiude la fuga.",
  "en": "King and rook against king: the enemy king is driven to the edge; the rook checks along the rank while the white king shuts off its escape.",
  "mated": "R2k4/8/3K4/8/8/8/8/8 b - - 0 1",
  "puzzle": {
   "fen": "3k4/8/3K4/8/8/8/8/R7 w - - 0 1",
   "uci": "a1a8",
   "san": "Ra8#"
  },
  "source": "https://en.wikipedia.org/wiki/Checkmate_pattern#Rook_mate_(box_mate)"
 },
 {
  "id": "backrank",
  "name": "Back-rank mate",
  "level": 1,
  "it": "Una torre (o la donna) dà scacco sull’ultima traversa a un re bloccato dai suoi stessi pedoni.",
  "en": "A rook (or queen) checks on the back rank against a king blocked in by its own pawns.",
  "mated": "3R2k1/5ppp/8/8/8/8/8/K7 b - - 0 1",
  "puzzle": {
   "fen": "6k1/5ppp/8/8/8/8/8/K2R4 w - - 0 1",
   "uci": "d1d8",
   "san": "Rd8#"
  },
  "source": "https://en.wikipedia.org/wiki/Checkmate_pattern#Back-rank_mate"
 },
 {
  "id": "ladder",
  "name": "Ladder mate",
  "level": 1,
  "it": "Due torri (o torre e donna) su traverse vicine: una toglie la traversa davanti al re, l’altra dà scacco matto sull’ultima.",
  "en": "Two rooks (or rook and queen) on adjacent ranks: one cuts off the rank in front of the king, the other mates on the back rank.",
  "mated": "R5k1/1R6/8/8/8/8/8/K7 b - - 0 1",
  "puzzle": {
   "fen": "6k1/1R6/8/8/8/8/R7/K7 w - - 0 1",
   "uci": "a2a8",
   "san": "Ra8#"
  },
  "source": "https://en.wikipedia.org/wiki/Checkmate_pattern#Ladder_mate"
 },
 {
  "id": "lolli",
  "name": "Lolli's mate",
  "level": 1,
  "it": "La donna dà matto in g7 protetta da un pedone in f6, mentre i pedoni neri f7 e g6 tolgono le fughe al proprio re.",
  "en": "The queen mates on g7 protected by a pawn on f6, while Black's own pawns on f7 and g6 take away the king's escape squares.",
  "mated": "6k1/5pQ1/5Pp1/8/8/8/8/K7 b - - 0 1",
  "puzzle": {
   "fen": "5Qk1/5p2/5Pp1/8/8/8/8/K7 w - - 0 1",
   "uci": "f8g7",
   "san": "Qg7#"
  },
  "source": "https://en.wikipedia.org/wiki/Checkmate_pattern#Lolli's_mate"
 },
 {
  "id": "damiano",
  "name": "Damiano's mate",
  "level": 1,
  "it": "La donna dà matto in h7 protetta da un pedone in g6; la torre e il pedone neri chiudono le fughe del loro re.",
  "en": "The queen mates on h7 protected by a pawn on g6; Black's own rook and pawn block the king's escape.",
  "mated": "5rk1/6pQ/6P1/8/8/8/8/K7 b - - 0 1",
  "puzzle": {
   "fen": "5rk1/6p1/6P1/8/8/8/8/K6Q w - - 0 1",
   "uci": "h1h7",
   "san": "Qh7#"
  },
  "source": "https://en.wikipedia.org/wiki/Checkmate_pattern#Damiano's_mate"
 },
 {
  "id": "arabian",
  "name": "Arabian mate",
  "level": 1,
  "it": "Torre e cavallo: la torre dà matto accanto al re nell’angolo, protetta dal cavallo, che copre anche la casa g8.",
  "en": "Rook and knight: the rook mates next to the king in the corner, protected by the knight, which also covers g8.",
  "mated": "7k/7R/5N2/8/8/8/8/K7 b - - 0 1",
  "puzzle": {
   "fen": "7k/R7/5N2/8/8/8/8/K7 w - - 0 1",
   "uci": "a7h7",
   "san": "Rh7#"
  },
  "source": "https://en.wikipedia.org/wiki/Checkmate_pattern#Arabian_mate"
 },
 {
  "id": "anderssen",
  "name": "Anderssen's mate",
  "level": 1,
  "it": "La torre dà matto in h8 protetta da un pedone in g7, a sua volta difeso dal re bianco in f6.",
  "en": "The rook mates on h8 protected by a pawn on g7, which is itself defended by the white king on f6.",
  "mated": "6kR/6P1/5K2/8/8/8/8/8 b - - 0 1",
  "puzzle": {
   "fen": "6k1/6P1/5K2/8/8/8/8/7R w - - 0 1",
   "uci": "h1h8",
   "san": "Rh8#"
  },
  "source": "https://en.wikipedia.org/wiki/Checkmate_pattern#Anderssen's_mate"
 },
 {
  "id": "smothered",
  "name": "Smothered mate",
  "level": 2,
  "it": "Un cavallo dà scacco a un re circondato dai suoi stessi pezzi, che non ha quindi nessuna casa libera.",
  "en": "A knight checks a king that is surrounded by its own pieces and therefore has no free square.",
  "mated": "6rk/5Npp/8/8/8/8/8/K7 b - - 0 1",
  "puzzle": {
   "fen": "6rk/6pp/3N4/8/8/8/8/K7 w - - 0 1",
   "uci": "d6f7",
   "san": "Nf7#"
  },
  "source": "https://en.wikipedia.org/wiki/Checkmate_pattern#Smothered_mate"
 },
 {
  "id": "anastasia",
  "name": "Anastasia's mate",
  "level": 2,
  "it": "Cavallo e torre: il re sul bordo è bloccato da un suo pedone; il cavallo copre le fughe e la torre dà scacco sulla colonna.",
  "en": "Knight and rook: the king on the edge is blocked by its own pawn; the knight covers the escape squares and the rook checks on the file.",
  "mated": "8/4N1pk/8/7R/8/8/8/K7 b - - 0 1",
  "puzzle": {
   "fen": "8/4N1pk/8/R7/8/8/8/K7 w - - 0 1",
   "uci": "a5h5",
   "san": "Rh5#"
  },
  "source": "https://en.wikipedia.org/wiki/Checkmate_pattern#Anastasia's_mate"
 },
 {
  "id": "corner",
  "name": "Corner mate",
  "level": 2,
  "it": "Un cavallo dà scacco al re nell’angolo, mentre la torre sulla colonna g toglie le case g7 e g8.",
  "en": "A knight checks the king in the corner while the rook on the g-file takes away g7 and g8.",
  "mated": "7k/5N1p/8/8/8/8/8/K5R1 b - - 0 1",
  "puzzle": {
   "fen": "7k/5N1p/8/8/8/8/8/KR6 w - - 0 1",
   "uci": "b1g1",
   "san": "Rg1#"
  },
  "source": "https://en.wikipedia.org/wiki/Checkmate_pattern#Corner_mate"
 },
 {
  "id": "greco",
  "name": "Greco's mate",
  "level": 2,
  "it": "La donna dà scacco sulla colonna h e l’alfiere in c4 copre g8: il re, bloccato dal proprio pedone g7, non ha scampo.",
  "en": "The queen checks on the h-file and the bishop on c4 covers g8: the king, blocked by its own g7 pawn, has no escape.",
  "mated": "7k/6p1/8/7Q/2B5/8/8/K7 b - - 0 1",
  "puzzle": {
   "fen": "7k/6p1/8/Q7/2B5/8/8/K7 w - - 0 1",
   "uci": "a5h5",
   "san": "Qh5#"
  },
  "source": "https://en.wikipedia.org/wiki/Checkmate_pattern#Greco's_mate"
 },
 {
  "id": "opera",
  "name": "Opera mate",
  "level": 2,
  "it": "La torre dà matto sull’ultima traversa, protetta dall’alfiere in g5, che toglie anche la casa e7.",
  "en": "The rook mates on the back rank, protected by the bishop on g5, which also covers e7.",
  "mated": "3Rk3/5p2/8/6B1/8/8/8/K7 b - - 0 1",
  "puzzle": {
   "fen": "R3k3/5p2/8/6B1/8/8/8/K7 w - - 0 1",
   "uci": "a8d8",
   "san": "Rd8#"
  },
  "source": "https://en.wikipedia.org/wiki/Checkmate_pattern#Opera_mate"
 },
 {
  "id": "mayet",
  "name": "Mayet's mate",
  "level": 2,
  "it": "La torre dà matto in h8 protetta dall’alfiere sulla lunga diagonale, che copre anche g7.",
  "en": "The rook mates on h8, protected by the bishop on the long diagonal, which also covers g7.",
  "mated": "6kR/5p2/8/8/8/8/1B6/K7 b - - 0 1",
  "puzzle": {
   "fen": "6kR/5p2/8/8/8/B7/8/K7 w - - 0 1",
   "uci": "a3b2",
   "san": "Bb2#"
  },
  "source": "https://en.wikipedia.org/wiki/Checkmate_pattern#Mayet's_mate"
 },
 {
  "id": "doublebishop",
  "name": "Double bishop mate",
  "level": 2,
  "it": "Due alfieri: uno dà scacco sulla lunga diagonale, l’altro copre la casa g8.",
  "en": "Two bishops: one checks along the long diagonal, the other covers g8.",
  "mated": "7k/7p/8/3B4/8/2B5/8/K7 b - - 0 1",
  "puzzle": {
   "fen": "7k/7p/8/B2B4/8/8/8/K7 w - - 0 1",
   "uci": "a5c3",
   "san": "Bc3#"
  },
  "source": "https://en.wikipedia.org/wiki/Checkmate_pattern#Double_bishop_mate"
 },
 {
  "id": "boden",
  "name": "Boden's mate",
  "level": 2,
  "it": "Due alfieri su diagonali incrociate danno matto a un re bloccato dai suoi stessi pezzi sulla traversa.",
  "en": "Two bishops on crossing diagonals mate a king blocked in by its own pieces on its rank.",
  "mated": "2kr4/3p4/B7/8/5B2/8/8/K7 b - - 0 1",
  "puzzle": {
   "fen": "2kr4/3p4/8/1B6/5B2/8/8/K7 w - - 0 1",
   "uci": "b5a6",
   "san": "Ba6#"
  },
  "source": "https://en.wikipedia.org/wiki/Checkmate_pattern#Boden's_mate"
 },
 {
  "id": "killbox",
  "name": "Kill box mate",
  "level": 2,
  "it": "Donna e torre vicine formano una «scatola» intorno al re: la torre dà scacco, la donna la protegge e copre le fughe.",
  "en": "Queen and rook side by side form a “box” around the king: the rook checks, the queen protects it and covers the escapes.",
  "mated": "8/8/R7/k7/2Q5/8/8/K7 b - - 0 1",
  "puzzle": {
   "fen": "8/8/R7/k7/8/8/8/K1Q5 w - - 0 1",
   "uci": "c1c4",
   "san": "Qc4#"
  },
  "source": "https://en.wikipedia.org/wiki/Checkmate_pattern#Kill_box_mate"
 },
 {
  "id": "balestra",
  "name": "Balestra mate",
  "level": 2,
  "it": "L’alfiere dà scacco in diagonale e la donna in h6 toglie le caselle g7, h7, h8 e f8.",
  "en": "The bishop checks along the diagonal and the queen on h6 takes away g7, h7, h8 and f8.",
  "mated": "6k1/8/4B2Q/8/8/8/8/K7 b - - 0 1",
  "puzzle": {
   "fen": "6k1/8/4B3/8/8/8/8/K1Q5 w - - 0 1",
   "uci": "c1h6",
   "san": "Qh6#"
  },
  "source": "https://en.wikipedia.org/wiki/Checkmate_pattern#Balestra_mate"
 },
 {
  "id": "hook",
  "name": "Hook mate",
  "level": 2,
  "it": "Torre, cavallo e pedone: la torre dà scacco, il cavallo (protetto dal pedone) copre le fughe e blocca il re.",
  "en": "Rook, knight and pawn: the rook checks, the knight (protected by the pawn) covers the escape squares.",
  "mated": "4R3/4kp2/5N2/4P3/8/8/8/K7 b - - 0 1",
  "puzzle": {
   "fen": "R7/4kp2/5N2/4P3/8/8/8/K7 w - - 0 1",
   "uci": "a8e8",
   "san": "Re8#"
  },
  "source": "https://en.wikipedia.org/wiki/Checkmate_pattern#Hook_mate"
 },
 {
  "id": "blackburne",
  "name": "Blackburne's mate",
  "level": 3,
  "it": "Due alfieri e un cavallo: l’alfiere in h7 dà scacco, il cavallo lo protegge e copre f7, l’altro alfiere copre g7 e h8.",
  "en": "Two bishops and a knight: the bishop on h7 checks, the knight protects it and covers f7, the other bishop covers g7 and h8.",
  "mated": "5rk1/7B/8/6N1/8/8/1B6/K7 b - - 0 1",
  "puzzle": {
   "fen": "5rk1/7B/8/6N1/8/B7/8/K7 w - - 0 1",
   "uci": "a3b2",
   "san": "Bb2#"
  },
  "source": "https://en.wikipedia.org/wiki/Checkmate_pattern#Blackburne's_mate"
 },
 {
  "id": "reti",
  "name": "Réti's mate",
  "level": 3,
  "it": "Un alfiere dà matto in d8 a un re circondato dai propri pezzi; la torre sulla colonna d toglie le case d7 e d6.",
  "en": "A bishop mates on d8 against a king surrounded by its own pieces; the rook on the d-file takes away d7 and d6.",
  "mated": "1nbB4/1pk5/2p5/8/8/8/8/K2R4 b - - 0 1",
  "puzzle": {
   "fen": "1nbB4/1pk5/2p5/8/8/8/8/KR6 w - - 0 1",
   "uci": "b1d1",
   "san": "Rd1#"
  },
  "source": "https://en.wikipedia.org/wiki/Checkmate_pattern#R%C3%A9ti's_mate"
 },
 {
  "id": "legal",
  "name": "Légal's mate",
  "level": 3,
  "it": "Un cavallo dà matto a un re rimasto al centro, aiutato dall’alfiere in f7 e dall’altro cavallo in e5.",
  "en": "A knight mates a king left in the centre, helped by the bishop on f7 and the other knight on e5.",
  "mated": "3q1b2/4kB2/3p4/3NN3/8/8/8/K7 b - - 0 1",
  "puzzle": {
   "fen": "3q1b2/4kB2/3p4/4N3/1N6/8/8/K7 w - - 0 1",
   "uci": "b4d5",
   "san": "Nd5#"
  },
  "source": "https://en.wikipedia.org/wiki/Checkmate_pattern#L%C3%A9gal's_mate"
 },
 {
  "id": "suffocation",
  "name": "Suffocation mate",
  "level": 3,
  "it": "Un cavallo dà scacco e un alfiere sulla lunga diagonale copre g7 e h8: i pezzi neri soffocano il proprio re.",
  "en": "A knight checks and a bishop on the long diagonal covers g7 and h8: Black's own pieces suffocate the king.",
  "mated": "5rk1/4Np1p/8/8/8/2B5/8/K7 b - - 0 1",
  "puzzle": {
   "fen": "5rk1/4Np1p/8/B7/8/8/8/K7 w - - 0 1",
   "uci": "a5c3",
   "san": "Bc3#"
  },
  "source": "https://en.wikipedia.org/wiki/Checkmate_pattern#Suffocation_mate"
 },
 {
  "id": "swallow",
  "name": "Swallow's tail mate",
  "level": 3,
  "it": "La donna dà matto adiacente al re, protetta da una torre; le due torri nere bloccano le case d8 e f8.",
  "en": "The queen mates adjacent to the king, protected by a rook; Black's two rooks block d8 and f8.",
  "mated": "3r1r2/4k3/R3Q3/8/8/8/8/K7 b - - 0 1",
  "puzzle": {
   "fen": "3r1r2/4k3/R7/8/8/8/Q7/K7 w - - 0 1",
   "uci": "a2e6",
   "san": "Qe6#"
  },
  "source": "https://en.wikipedia.org/wiki/Checkmate_pattern#Swallow's_tail_mate_(gu%C3%A9ridon_mate)"
 },
 {
  "id": "triangle",
  "name": "Triangle mate",
  "level": 3,
  "it": "Donna e torre disegnano un triangolo intorno al re: la donna dà matto vicino al re, protetta dalla torre.",
  "en": "Queen and rook draw a triangle around the king: the queen mates close to the king, protected by the rook.",
  "mated": "3R4/4kp2/3Q4/8/8/8/8/K7 b - - 0 1",
  "puzzle": {
   "fen": "3R4/4kp2/8/8/8/Q7/8/K7 w - - 0 1",
   "uci": "a3d6",
   "san": "Qd6#"
  },
  "source": "https://en.wikipedia.org/wiki/Checkmate_pattern#Triangle_mate"
 },
 {
  "id": "vukovic",
  "name": "Vuković's mate",
  "level": 3,
  "it": "Torre, cavallo e re bianco: la torre dà matto accanto al re, protetta dal re, mentre il cavallo copre d8 e f8.",
  "en": "Rook, knight and white king: the rook mates next to the king, protected by the king, while the knight covers d8 and f8.",
  "mated": "4k3/4R3/4NK2/8/8/8/8/8 b - - 0 1",
  "puzzle": {
   "fen": "4k3/R7/4NK2/8/8/8/8/8 w - - 0 1",
   "uci": "a7e7",
   "san": "Re7#"
  },
  "source": "https://en.wikipedia.org/wiki/Checkmate_pattern#Vukovi%C4%87's_mate"
 }
];
