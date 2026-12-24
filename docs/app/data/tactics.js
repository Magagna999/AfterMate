// Motivi tattici, GENERATI da scripts/build-tactics.mjs. Posizione e mossa chiave dalle pagine di Wikipedia (CC BY-SA 4.0): sono fatti; le spiegazioni sono nostre.
// Ogni posizione è controllata con Stockfish: la mossa della pagina è la migliore, con distacco ≥ 150 cp sulla seconda. level: 1-3, scelto da noi (stima).
export const TACTICS = [
 {
  "id": "disc-bf3",
  "level": 1,
  "motif": "discovered",
  "fen": "4q3/8/8/4k3/4B3/4R1r1/1K4P1/8 w - - 0 1",
  "name": {
   "it": "Scacco di scoperta: Bf3+",
   "en": "Discovered check: Bf3+"
  },
  "it": "L’alfiere si sposta in f3 e scopre lo scacco della torre in e3: la torre infila il re e, dietro di lui sulla colonna e, la donna nera. Spostato il re, la donna è perduta.",
  "en": "The bishop moves to f3 and uncovers the rook’s check from e3: the rook skewers the king and, behind it on the e-file, the black queen. Once the king moves, the queen is lost.",
  "good": [
   "e4f3"
  ],
  "san": "Bf3+",
  "source": "https://en.wikipedia.org/wiki/Discovered_attack"
 },
 {
  "id": "disc-nc7",
  "level": 1,
  "motif": "discovered",
  "fen": "r1q1r1k1/1b4bp/4N1pn/p1p5/1p2pP2/1Q2P1PB/PP6/1KR5 w - - 0 1",
  "name": {
   "it": "Scacco di scoperta: Nc7+",
   "en": "Discovered check: Nc7+"
  },
  "it": "Il cavallo dà scacco e attacca entrambe le torri; muovendosi scopre anche l’attacco dell’alfiere in h3 sulla donna nera in c8.",
  "en": "The knight checks and forks both rooks; by moving it also uncovers the bishop on h3 attacking the black queen on c8.",
  "good": [
   "e6c7"
  ],
  "san": "Nc7+",
  "source": "https://en.wikipedia.org/wiki/Discovered_attack"
 },
 {
  "id": "decoy-rf8",
  "level": 2,
  "motif": "decoy",
  "fen": "6k1/6pp/1q6/p1N5/3P4/8/6PP/5RK1 w - - 0 1",
  "name": {
   "it": "Attrazione: Rf8+",
   "en": "Attraction: Rf8+"
  },
  "it": "La torre si sacrifica con scacco: dopo 1.Rf8+ Kxf8 (forzata) 2.Nd7+ il cavallo forca re e donna e dopo 2...Ke7 3.Nxb6 il Bianco vince la donna.",
  "en": "The rook sacrifices itself with check: after 1.Rf8+ Kxf8 (forced) 2.Nd7+ the knight forks king and queen, and after 2...Ke7 3.Nxb6 White wins the queen.",
  "good": [
   "f1f8"
  ],
  "san": "Rf8+",
  "source": "https://en.wikipedia.org/wiki/Decoy_(chess)"
 },
 {
  "id": "decoy-rh1",
  "level": 2,
  "motif": "decoy",
  "fen": "6k1/6p1/2q1p1P1/4Pn1Q/8/5RB1/7K/2r5 b - - 0 1",
  "name": {
   "it": "Attrazione: Rh1+ (Dementiev–Dzindzichashvili, 1972)",
   "en": "Attraction: Rh1+ (Dementiev–Dzindzichashvili, 1972)"
  },
  "it": "Il Nero attira il re bianco con 1...Rh1+ 2.Kxh1 e poi 2...Nxg3+ (la torre bianca è inchiodata) 3.Kh2 Nxh5: la donna cade per una forchetta di cavallo.",
  "en": "Black lures the white king with 1...Rh1+ 2.Kxh1 and then 2...Nxg3+ (the white rook is pinned) 3.Kh2 Nxh5: the queen falls to a knight fork.",
  "good": [
   "c1h1"
  ],
  "san": "Rh1+",
  "source": "https://en.wikipedia.org/wiki/Decoy_(chess)"
 },
 {
  "id": "decoy-qxf6",
  "level": 3,
  "motif": "decoy",
  "fen": "r1br4/1p2npkp/3Bpbp1/pqp5/2N1R3/1P1P1QP1/1PP2PBP/R5K1 w - - 0 1",
  "name": {
   "it": "Attrazione: Qxf6+ (Petrosian–Pachman, 1961)",
   "en": "Attraction: Qxf6+ (Petrosian–Pachman, 1961)"
  },
  "it": "Sacrificio di donna per attirare il re: 1.Qxf6+ Kxf6 2.Be5+ Kg5 3.Bg7! prepara una rete di matto.",
  "en": "A queen sacrifice to draw the king out: 1.Qxf6+ Kxf6 2.Be5+ Kg5 3.Bg7! sets up a mating net.",
  "good": [
   "f3f6"
  ],
  "san": "Qxf6+",
  "source": "https://en.wikipedia.org/wiki/Decoy_(chess)"
 },
 {
  "id": "decoy-rd7",
  "level": 3,
  "motif": "decoy",
  "fen": "r4rk1/pbq1bp2/1p2p1p1/6Np/2P3n1/2B4Q/PPB2PPP/3R1RK1 w - - 0 1",
  "name": {
   "it": "Deviazione della donna: Rd7 (Menchik–Graf, 1937)",
   "en": "Deflecting the queen: Rd7 (Menchik–Graf, 1937)"
  },
  "it": "La torre va in d7 per allontanare la donna nera: se 1...Qxd7 allora 2.Qxh5 con matto a seguire; 1.Qxh5 subito vincerebbe solo un pedone dopo 1...Qxh2+.",
  "en": "The rook goes to d7 to drag the black queen away: if 1...Qxd7 then 2.Qxh5 with mate to follow; the immediate 1.Qxh5 would win only a pawn after 1...Qxh2+.",
  "good": [
   "d1d7"
  ],
  "san": "Rd7",
  "source": "https://en.wikipedia.org/wiki/Decoy_(chess)"
 },
 {
  "id": "decoy-rxc4",
  "level": 3,
  "motif": "decoy",
  "fen": "2r1r1k1/1p4bp/p2p1qp1/1n1P4/2P1B2P/1N1Q4/PP2R3/1K5R b - - 0 1",
  "name": {
   "it": "Due esche di seguito: 1...Rxc4! (Honfi–Barczay, 1977)",
   "en": "Two decoys in a row: 1...Rxc4! (Honfi–Barczay, 1977)"
  },
  "it": "1...Rxc4! 2.Qxc4 mette la donna in c4 per una forchetta di cavallo; poi 2...Qxb2+! 3.Rxb2 Na3+ 4.Kc1 Bxb2+ attira il re in b2. Il Nero resta con due pedoni in più.",
  "en": "1...Rxc4! 2.Qxc4 puts the queen on c4 for a knight fork; then 2...Qxb2+! 3.Rxb2 Na3+ 4.Kc1 Bxb2+ lures the king to b2. Black ends up two pawns ahead.",
  "good": [
   "c8c4"
  ],
  "san": "Rxc4",
  "source": "https://en.wikipedia.org/wiki/Decoy_(chess)"
 },
 {
  "id": "interf-nd6",
  "level": 3,
  "motif": "interference",
  "fen": "2kr1b2/ppp4p/6p1/4PN2/8/7P/P2qQPP1/4R1K1 w - - 0 1",
  "name": {
   "it": "Interferenza: Nd6+",
   "en": "Interference: Nd6+"
  },
  "it": "Il cavallo si inserisce in d6 con scacco e interrompe la difesa della torre nera sulla donna: dopo 1...Rxd6 2.exd6 Qxe2 3.Rxe2 Bxd6 il Bianco guadagna la qualità per un pedone.",
  "en": "The knight interposes on d6 with check, cutting the black rook’s defence of the queen: after 1...Rxd6 2.exd6 Qxe2 3.Rxe2 Bxd6 White wins the exchange for a pawn.",
  "good": [
   "f5d6"
  ],
  "san": "Nd6+",
  "source": "https://en.wikipedia.org/wiki/Interference_(chess)"
 },
 {
  "id": "interf-nd5",
  "level": 3,
  "motif": "interference",
  "fen": "1R1r4/P4p1k/6pp/5n2/1N2b3/KP6/1BPr3P/8 w - - 0 1",
  "name": {
   "it": "Interferenza doppia: Nd5!",
   "en": "Double interference: Nd5!"
  },
  "it": "Il cavallo in d5 interferisce con l’alfiere che guarda la casa di promozione e con la difesa reciproca delle torri. Se 1...Bxd5 2.Rxd8 è decisiva; se 1...R8xd5 2.Rh8 è matto; il meglio è 1...R2xd5 2.a8=Q.",
  "en": "The knight on d5 interferes with the bishop guarding the promotion square and with the rooks’ mutual defence. If 1...Bxd5 2.Rxd8 is decisive; if 1...R8xd5 2.Rh8 is mate; best is 1...R2xd5 2.a8=Q.",
  "good": [
   "b4d5"
  ],
  "san": "Nd5",
  "source": "https://en.wikipedia.org/wiki/Interference_(chess)"
 },
 {
  "id": "windmill-torre",
  "level": 3,
  "motif": "windmill",
  "fen": "r3rnk1/pb3pp1/3pp2p/1q4BQ/1P1P4/4N1R1/P4PPP/4R1K1 w - - 0 1",
  "name": {
   "it": "Il mulino: Bf6!! (Torre–Lasker, 1925)",
   "en": "The windmill: Bf6!! (Torre–Lasker, 1925)"
  },
  "it": "Sacrificio di donna per preparare il «mulino»: dopo 1...Qxh5 2.Rxg7+ Kh8 la torre alterna scacchi e scacchi di scoperta e cattura i pezzi neri uno dopo l’altro.",
  "en": "A queen sacrifice that sets up the “windmill”: after 1...Qxh5 2.Rxg7+ Kh8 the rook alternates checks and discovered checks and picks up the black pieces one by one.",
  "good": [
   "g5f6"
  ],
  "san": "Bf6",
  "source": "https://en.wikipedia.org/wiki/Windmill_(chess)"
 },
 {
  "id": "windmill-fischer",
  "level": 3,
  "motif": "windmill",
  "fen": "r3r1k1/pp3pbp/1qp3p1/2B5/2BP2b1/Q1n2N2/P4PPP/3R1K1R b - - 0 1",
  "name": {
   "it": "Il mulino: 17...Be6!! (Byrne–Fischer, 1956)",
   "en": "The windmill: 17...Be6!! (Byrne–Fischer, 1956)"
  },
  "it": "Fischer sacrifica la donna: se il Bianco accetta con 18.Bxb6 il Nero imposta il mulino con cavallo e alfiere e recupera materiale in cambio della donna.",
  "en": "Fischer sacrifices his queen: if White accepts with 18.Bxb6 Black sets up the windmill with knight and bishop and regains material for the queen.",
  "good": [
   "g4e6"
  ],
  "san": "Be6",
  "source": "https://en.wikipedia.org/wiki/Windmill_(chess)"
 }
];
