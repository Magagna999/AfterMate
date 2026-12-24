// Puzzle delle aperture, GENERATI da scripts/build-puzzles.cjs dalle lezioni (data/lessons.js) e controllati con Stockfish. Non modificare a mano.
// Chiave = famiglia di data/guides.js. kind: move = mossa chiave della lezione; tactic = colpo decisivo di una trappola.
export const PUZZLES = {
 "Italian Game": [
  {
   "kind": "move",
   "ply": 7,
   "fen": "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
   "white": true,
   "good": [
    "c2c3",
    "b1c3",
    "d2d3"
   ],
   "san": "c3",
   "it": "4.c3: prepara d4 per prendere il centro. L'alternativa lenta è 4.d3 (Giuoco Pianissimo): meno teoria, gioco di manovra.",
   "en": "4.c3: prepares d4 to take the centre. The slow alternative is 4.d3 (Giuoco Pianissimo): less theory, manoeuvring play."
  },
  {
   "kind": "move",
   "ply": 9,
   "fen": "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R w KQkq - 1 5",
   "white": true,
   "good": [
    "b2b4",
    "d2d3",
    "d2d4"
   ],
   "san": "d4",
   "it": "5.d4: la rottura centrale. Dopo ...exd4 cxd4 il Bianco ha un bel centro di pedoni e lo spazio.",
   "en": "5.d4: the central break. After ...exd4 cxd4 White has a fine pawn centre and more space."
  },
  {
   "kind": "move",
   "ply": 12,
   "fen": "r1bqk2r/pppp1ppp/2n2n2/2b5/2BPP3/5N2/PP3PPP/RNBQK2R b KQkq - 0 6",
   "white": false,
   "good": [
    "c5b4"
   ],
   "san": "Bb4+",
   "it": "6...Bb4+: lo scacco tipico del Nero, che guadagna tempo. Dopo 7.Bd2 Bxd2+ 8.Nbxd2 il Bianco tiene il centro.",
   "en": "6...Bb4+: Black's typical check, gaining time. After 7.Bd2 Bxd2+ 8.Nbxd2 White keeps the centre."
  },
  {
   "kind": "move",
   "ply": 16,
   "fen": "r1bqk2r/pppp1ppp/2n2n2/8/2BPP3/5N2/PP1N1PPP/R2QK2R b KQkq - 0 8",
   "white": false,
   "good": [
    "d7d5",
    "f6e4"
   ],
   "san": "d5",
   "it": "8...d5!: la mossa liberatrice. Il Nero contrasta il centro e raggiunge una posizione equilibrata.",
   "en": "8...d5!: the freeing move. Black challenges the centre and reaches an equal position."
  },
  {
   "kind": "tactic",
   "ply": 9,
   "fen": "rn1qkbnr/ppp2p1p/3p2p1/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 5",
   "white": true,
   "good": [
    "f3e5"
   ],
   "san": "Nxe5",
   "it": "Se il Nero ignora la minaccia e gioca 4...g6?, il Bianco sacrifica la donna: 5.Nxe5! Bxd1 6.Bxf7+ Ke7 7.Nd5 è matto con soli pezzi minori. Lezione: non lasciare un pezzo inchiodato (Bg4 contro Dd1) senza controllare cosa succede in e5.",
   "en": "If Black ignores the threat with 4...g6?, White sacrifices the queen: 5.Nxe5! Bxd1 6.Bxf7+ Ke7 7.Nd5 is mate with minor pieces only. Lesson: before pinning the queen with ...Bg4, check what happens on e5."
  }
 ],
 "Ruy Lopez": [
  {
   "kind": "move",
   "ply": 5,
   "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",
   "white": true,
   "good": [
    "f1b5",
    "d2d4",
    "f1c4"
   ],
   "san": "Bb5",
   "it": "3.Bb5: l'alfiere attacca il cavallo che difende e5. Non minaccia di vincere subito il pedone, ma toglie al Nero un difensore del centro.",
   "en": "3.Bb5: the bishop attacks the knight that defends e5. It does not win the pawn at once, but it removes a defender of Black's centre."
  },
  {
   "kind": "move",
   "ply": 7,
   "fen": "r1bqkbnr/1ppp1ppp/p1n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 4",
   "white": true,
   "good": [
    "b5a4",
    "b5c6",
    "b5c4"
   ],
   "san": "Ba4",
   "it": "4.Ba4: dopo ...a6 l'alfiere si ritira mantenendo la pressione. Prendere subito su c6 cede la coppia degli alfieri al Nero.",
   "en": "4.Ba4: after ...a6 the bishop retreats while keeping the pressure. Capturing on c6 at once gives Black the bishop pair."
  },
  {
   "kind": "move",
   "ply": 9,
   "fen": "r1bqkb1r/1ppp1ppp/p1n2n2/4p3/B3P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 2 5",
   "white": true,
   "good": [
    "e1g1",
    "d2d3",
    "b1c3"
   ],
   "san": "O-O",
   "it": "5.O-O: il Bianco arrocca. Se il Nero prende 5...Nxe4, il Bianco ha compensazione con 6.d4.",
   "en": "5.O-O: White castles. If Black takes 5...Nxe4, White gets compensation with 6.d4."
  },
  {
   "kind": "move",
   "ply": 11,
   "fen": "r1bqk2r/1pppbppp/p1n2n2/4p3/B3P3/5N2/PPPP1PPP/RNBQ1RK1 w kq - 4 6",
   "white": true,
   "good": [
    "f1e1",
    "d2d3",
    "d2d4"
   ],
   "san": "Re1",
   "it": "6.Re1: la torre difende e4, così il Nero non può più prenderlo. Poi il Bianco gioca Bb3, c3 e d4.",
   "en": "6.Re1: the rook defends e4 so Black can no longer take it. Then White plays Bb3, c3 and d4."
  },
  {
   "kind": "move",
   "ply": 15,
   "fen": "r1bqk2r/2p1bppp/p1np1n2/1p2p3/4P3/1B3N2/PPPP1PPP/RNBQR1K1 w kq - 0 8",
   "white": true,
   "good": [
    "c2c3",
    "a2a4",
    "a2a3"
   ],
   "san": "c3",
   "it": "8.c3: prepara d4 e lascia a Bb3 la casa c2. È il piano classico della Spagnola chiusa: tenere la tensione e costruire il centro.",
   "en": "8.c3: prepares d4 and gives the b3 bishop the c2 square. It is the classical plan of the closed Ruy Lopez: keep the tension and build the centre."
  }
 ],
 "Sicilian Defense": [
  {
   "kind": "move",
   "ply": 2,
   "fen": "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1",
   "white": false,
   "good": [
    "e7e6",
    "c7c5",
    "e7e5"
   ],
   "san": "c5",
   "it": "1...c5: il Nero non copia il Bianco: sceglie una lotta asimmetrica, con gioco sulla colonna c (lato di donna).",
   "en": "1...c5: Black does not copy White: it chooses an unbalanced fight, with play on the c-file (queenside)."
  },
  {
   "kind": "move",
   "ply": 5,
   "fen": "rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 3",
   "white": true,
   "good": [
    "d2d4",
    "f1b5",
    "b1c3"
   ],
   "san": "d4",
   "it": "3.d4: il Bianco apre il centro, cedendo un pedone laterale (c) in cambio di uno centrale (d).",
   "en": "3.d4: White opens the centre, trading a wing pawn (c) for a central one (d)."
  },
  {
   "kind": "move",
   "ply": 7,
   "fen": "rnbqkbnr/pp2pppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq - 0 4",
   "white": true,
   "good": [
    "f3d4",
    "d1d4",
    "f1c4"
   ],
   "san": "Nxd4",
   "it": "4.Nxd4: cavallo centrale e vantaggio di sviluppo per il Bianco; il Nero ha la colonna c semiaperta e più spazio sul lato di donna.",
   "en": "4.Nxd4: a central knight and a lead in development for White; Black has the half-open c-file and more room on the queenside."
  },
  {
   "kind": "move",
   "ply": 10,
   "fen": "rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq - 2 5",
   "white": false,
   "good": [
    "a7a6",
    "e7e6",
    "b8c6"
   ],
   "san": "a6",
   "it": "5...a6 (Najdorf): toglie b5 al Bianco, prepara ...e5 o ...b5 e lascia flessibile la scelta del Nero.",
   "en": "5...a6 (Najdorf): takes b5 from White, prepares ...e5 or ...b5 and keeps Black's options open."
  },
  {
   "kind": "move",
   "ply": 12,
   "fen": "rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq - 1 6",
   "white": false,
   "good": [
    "e7e5",
    "f6g4",
    "b8c6"
   ],
   "san": "e5",
   "it": "6...e5: dopo 6.Be3 il Nero prende spazio al centro e caccia il cavallo; il Bianco ha una struttura solida e attacca spesso con f3, Qd2 e g4.",
   "en": "6...e5: after 6.Be3 Black takes central space and kicks the knight; White has a solid structure and often attacks with f3, Qd2 and g4."
  }
 ],
 "French Defense": [
  {
   "kind": "move",
   "ply": 4,
   "fen": "rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq - 0 2",
   "white": false,
   "good": [
    "d7d5",
    "a7a6",
    "f8e7"
   ],
   "san": "d5",
   "it": "2...d5: il Nero contesta subito e4. La struttura e6–d5 è solida, ma l'alfiere campochiaro (c8) resta chiuso dietro i pedoni.",
   "en": "2...d5: Black challenges e4 at once. The e6–d5 structure is solid, but the light-squared bishop (c8) stays shut in behind the pawns."
  },
  {
   "kind": "move",
   "ply": 5,
   "fen": "rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq - 0 3",
   "white": true,
   "good": [
    "e4e5",
    "b1c3",
    "b1d2"
   ],
   "san": "Nc3",
   "it": "3.Nc3 difende e4; 3...Nf6 lo attacca di nuovo. Il Bianco deve decidere: spingere e5, scambiare o difendere.",
   "en": "3.Nc3 defends e4; 3...Nf6 attacks it again. White must decide: push e5, exchange or defend."
  },
  {
   "kind": "move",
   "ply": 9,
   "fen": "rnbqk2r/ppp1bppp/4pn2/3p2B1/3PP3/2N5/PPP2PPP/R2QKBNR w KQkq - 4 5",
   "white": true,
   "good": [
    "e4e5"
   ],
   "san": "e5",
   "it": "5.e5: il Bianco guadagna spazio e il cavallo f6 deve ritirarsi. Il Nero accetta la catena di pedoni d4–e5 e la colpirà alla base.",
   "en": "5.e5: White gains space and the f6 knight must retreat. Black accepts the d4–e5 pawn chain and will hit it at its base."
  },
  {
   "kind": "move",
   "ply": 16,
   "fen": "rnb2rk1/pppnqppp/4p3/3pP3/3P1P2/2N2N2/PPP3PP/R2QKB1R b KQ - 2 8",
   "white": false,
   "good": [
    "c7c5",
    "f7f6"
   ],
   "san": "c5",
   "it": "8...c5: colpisce la base della catena (d4). È il contro-gioco tipico del Nero nella Francese: senza ...c5 si resta passivi.",
   "en": "8...c5: hits the base of the chain (d4). It is Black's typical counterplay in the French: without ...c5 you stay passive."
  }
 ],
 "Caro-Kann Defense": [
  {
   "kind": "move",
   "ply": 6,
   "fen": "rnbqkbnr/pp2pppp/2p5/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq - 1 3",
   "white": false,
   "good": [
    "d5e4"
   ],
   "san": "dxe4",
   "it": "3...dxe4: il Nero toglie il pedone dal centro e il Bianco deve riprendere col cavallo.",
   "en": "3...dxe4: Black removes the pawn from the centre and White must recapture with the knight."
  },
  {
   "kind": "move",
   "ply": 8,
   "fen": "rnbqkbnr/pp2pppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq - 0 4",
   "white": false,
   "good": [
    "c8f5",
    "g8f6",
    "a7a5"
   ],
   "san": "Bf5",
   "it": "4...Bf5: l'alfiere esce fuori dalla catena di pedoni prima di ...e6. È il motivo per cui si gioca la Caro-Kann.",
   "en": "4...Bf5: the bishop comes out of the pawn chain before ...e6. This is the whole point of the Caro-Kann."
  },
  {
   "kind": "move",
   "ply": 9,
   "fen": "rn1qkbnr/pp2pppp/2p5/5b2/3PN3/8/PPP2PPP/R1BQKBNR w KQkq - 1 5",
   "white": true,
   "good": [
    "e4g3",
    "d1f3",
    "e4c3"
   ],
   "san": "Ng3",
   "it": "5.Ng3 Bg6: l'alfiere si mette al sicuro e continua a controllare la diagonale verso e4.",
   "en": "5.Ng3 Bg6: the bishop reaches safety and keeps eyeing the diagonal towards e4."
  },
  {
   "kind": "move",
   "ply": 11,
   "fen": "rn1qkbnr/pp2pppp/2p3b1/8/3P4/6N1/PPP2PPP/R1BQKBNR w KQkq - 3 6",
   "white": true,
   "good": [
    "g1f3",
    "c1f4",
    "h2h4"
   ],
   "san": "h4",
   "it": "6.h4 h6: il Bianco minaccia h5 per intrappolare l'alfiere; ...h6 gli lascia la ritirata su h7.",
   "en": "6.h4 h6: White threatens h5 to trap the bishop; ...h6 gives it the h7 retreat."
  },
  {
   "kind": "tactic",
   "ply": 11,
   "fen": "r1bqkb1r/pp1npppp/2p2n2/8/3PN3/8/PPP1QPPP/R1B1KBNR w KQkq - 3 6",
   "white": true,
   "good": [
    "e4d6"
   ],
   "san": "Nd6#",
   "it": "Dopo 4...Nd7 5.Qe2 il Nero non deve giocare 5...Ngf6??: 6.Nd6 è matto, perché il cavallo in d7 blocca la fuga del re e la donna in e2 controlla la colonna e (il re non può andare in e7). Meglio 5...e6 o 5...Nb6.",
   "en": "After 4...Nd7 5.Qe2 Black must not play 5...Ngf6??: 6.Nd6 is mate, because the d7 knight blocks the king's escape and the queen on e2 controls the e-file (the king cannot go to e7). Better is 5...e6 or 5...Nb6."
  }
 ],
 "Scandinavian Defense": [
  {
   "kind": "move",
   "ply": 4,
   "fen": "rnbqkbnr/ppp1pppp/8/3P4/8/8/PPPP1PPP/RNBQKBNR b KQkq - 0 2",
   "white": false,
   "good": [
    "g8f6",
    "d8d5",
    "c7c6"
   ],
   "san": "Qxd5",
   "it": "2...Qxd5: riprende subito il pedone, ma la donna esce molto presto e può essere attaccata.",
   "en": "2...Qxd5: recaptures at once, but the queen comes out very early and can be attacked."
  },
  {
   "kind": "move",
   "ply": 5,
   "fen": "rnb1kbnr/ppp1pppp/8/3q4/8/8/PPPP1PPP/RNBQKBNR w KQkq - 0 3",
   "white": true,
   "good": [
    "b1c3",
    "g1f3",
    "d2d4"
   ],
   "san": "Nc3",
   "it": "3.Nc3: attacca la donna e guadagna un tempo. Il Nero deve spostarla di nuovo.",
   "en": "3.Nc3: attacks the queen and gains a tempo. Black has to move it again."
  },
  {
   "kind": "move",
   "ply": 6,
   "fen": "rnb1kbnr/ppp1pppp/8/3q4/8/2N5/PPPP1PPP/R1BQKBNR b KQkq - 1 3",
   "white": false,
   "good": [
    "d5d8",
    "d5a5",
    "d5d6"
   ],
   "san": "Qa5",
   "it": "3...Qa5: la donna resta attiva e controlla la diagonale a5–e1. Alternative: 3...Qd6 e 3...Qd8.",
   "en": "3...Qa5: the queen stays active and controls the a5–e1 diagonal. Alternatives: 3...Qd6 and 3...Qd8."
  },
  {
   "kind": "move",
   "ply": 12,
   "fen": "rnb1kb1r/pp2pppp/2p2n2/q7/2BP4/2N2N2/PPP2PPP/R1BQK2R b KQkq - 1 6",
   "white": false,
   "good": [
    "c8f5",
    "c8g4"
   ],
   "san": "Bf5",
   "it": "Il Nero sviluppa ...Nf6, ...c6, ...Bf5 e ottiene una posizione solida; la donna è già a posto e può ora aiutare.",
   "en": "Black develops ...Nf6, ...c6, ...Bf5 and gets a solid position; the queen is already placed and can now help."
  }
 ],
 "Queen's Gambit": [
  {
   "kind": "move",
   "ply": 3,
   "fen": "rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq - 0 2",
   "white": true,
   "good": [
    "c2c4",
    "g1f3",
    "c1f4"
   ],
   "san": "c4",
   "it": "2.c4: il Bianco attacca d5 per deviare il pedone nero e prendere il centro con c e d. Non è un vero gambetto: il pedone si riprende quasi sempre.",
   "en": "2.c4: White attacks d5 to deflect Black's pawn and take the centre with c and d. It is not a true gambit: the pawn is almost always regained."
  },
  {
   "kind": "move",
   "ply": 4,
   "fen": "rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq - 0 2",
   "white": false,
   "good": [
    "e7e6",
    "c7c6",
    "d5c4"
   ],
   "san": "e6",
   "it": "2...e6 (Rifiutato): difende d5 con una struttura solida; il prezzo è l'alfiere campochiaro (c8) che resta chiuso.",
   "en": "2...e6 (Declined): defends d5 with a solid structure; the price is the light-squared bishop (c8) staying shut in."
  },
  {
   "kind": "move",
   "ply": 7,
   "fen": "rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq - 2 4",
   "white": true,
   "good": [
    "c4d5",
    "g1f3",
    "c1g5"
   ],
   "san": "Bg5",
   "it": "4.Bg5: inchioda il cavallo f6 e aumenta la pressione su d5. È la sistemazione classica del Bianco.",
   "en": "4.Bg5: pins the f6 knight and increases the pressure on d5. It is White's classical set-up."
  },
  {
   "kind": "move",
   "ply": 14,
   "fen": "r1bq1rk1/pppnbppp/4pn2/3p2B1/2PP4/2N1PN2/PP3PPP/2RQKB1R b K - 4 7",
   "white": false,
   "good": [
    "h7h6",
    "c7c6",
    "d5c4"
   ],
   "san": "c6",
   "it": "Il Bianco ha più spazio; il Nero è solido. Il piano nero è liberare il gioco con ...dxc4 e ...e5 (o scambiare pezzi per alleggerire la posizione).",
   "en": "White has more space; Black is solid. Black's plan is to free the game with ...dxc4 and ...e5 (or to trade pieces to relieve the cramp)."
  },
  {
   "kind": "tactic",
   "ply": 12,
   "fen": "r1bqkb1r/pppn1ppp/5n2/3N2B1/3P4/8/PP2PPPP/R2QKBNR b KQkq - 0 6",
   "white": false,
   "good": [
    "f6d5"
   ],
   "san": "Nxd5",
   "it": "Se il Bianco prende il pedone d5 con il cavallo (6.Nxd5?), il Nero dà scacco e vince un pezzo: 6...Nxd5! 7.Bxd8 Bb4+ 8.Qd2 Bxd2+ 9.Kxd2 Kxd8. La donna sembra persa ma il Nero la ricompra con interessi.",
   "en": "If White takes the d5 pawn with the knight (6.Nxd5?), Black checks and wins a piece: 6...Nxd5! 7.Bxd8 Bb4+ 8.Qd2 Bxd2+ 9.Kxd2 Kxd8. The queen seems lost but Black wins it back with interest."
  }
 ],
 "Slav Defense": [
  {
   "kind": "move",
   "ply": 4,
   "fen": "rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq - 0 2",
   "white": false,
   "good": [
    "c7c6",
    "e7e6",
    "d5c4"
   ],
   "san": "c6",
   "it": "2...c6: difende d5 senza chiudere l'alfiere campochiaro. Questa è l'idea della Slava rispetto al Gambetto rifiutato.",
   "en": "2...c6: defends d5 without shutting in the light-squared bishop. This is the Slav's idea compared with the Queen's Gambit Declined."
  },
  {
   "kind": "move",
   "ply": 8,
   "fen": "rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq - 3 4",
   "white": false,
   "good": [
    "d5c4",
    "e7e6",
    "g7g6"
   ],
   "san": "dxc4",
   "it": "4...dxc4: ora il Nero può tenere il pedone con ...b5 se il Bianco non reagisce, oppure sviluppare con calma.",
   "en": "4...dxc4: Black can now try to keep the pawn with ...b5 if White does not react, or just develop calmly."
  },
  {
   "kind": "move",
   "ply": 9,
   "fen": "rnbqkb1r/pp2pppp/2p2n2/8/2pP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq - 0 5",
   "white": true,
   "good": [
    "a2a4",
    "e2e4",
    "g2g3"
   ],
   "san": "a4",
   "it": "5.a4: impedisce ...b5 e tiene sotto controllo il pedone c4: il Bianco lo riprenderà quando sarà il momento.",
   "en": "5.a4: prevents ...b5 and keeps the c4 pawn under control: White will take it back when the time is right."
  },
  {
   "kind": "move",
   "ply": 10,
   "fen": "rnbqkb1r/pp2pppp/2p2n2/8/P1pP4/2N2N2/1P2PPPP/R1BQKB1R b KQkq - 0 5",
   "white": false,
   "good": [
    "c8f5",
    "e7e6",
    "c6c5"
   ],
   "san": "Bf5",
   "it": "5...Bf5: l'alfiere esce prima di ...e6, ed è il vero motivo per cui il Nero ha scelto la Slava.",
   "en": "5...Bf5: the bishop comes out before ...e6 and is the real reason Black chose the Slav."
  },
  {
   "kind": "move",
   "ply": 13,
   "fen": "rn1qkb1r/pp3ppp/2p1pn2/5b2/P1pP4/2N1PN2/1P3PPP/R1BQKB1R w KQkq - 0 7",
   "white": true,
   "good": [
    "f1c4",
    "h2h3",
    "c1d2"
   ],
   "san": "Bxc4",
   "it": "7.Bxc4 Bb4: il Bianco ha ripreso il pedone, il Nero ha sviluppato tutti i pezzi con una struttura sana.",
   "en": "7.Bxc4 Bb4: White has regained the pawn, Black has developed all pieces with a healthy structure."
  }
 ],
 "London System": [
  {
   "kind": "move",
   "ply": 3,
   "fen": "rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq - 0 2",
   "white": true,
   "good": [
    "c2c4",
    "g1f3",
    "c1f4"
   ],
   "san": "Bf4",
   "it": "2.Bf4: l'alfiere campochiaro esce prima di giocare e3, così non resta chiuso. È l'idea di tutto il sistema.",
   "en": "2.Bf4: the dark-squared bishop comes out before e3, so it is not shut in. It is the idea of the whole system."
  },
  {
   "kind": "move",
   "ply": 5,
   "fen": "rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq - 2 3",
   "white": true,
   "good": [
    "g1f3",
    "e2e3",
    "b1d2"
   ],
   "san": "e3",
   "it": "3.e3: rafforza il centro e prepara Bd3. Il Bianco gioca quasi le stesse mosse contro qualsiasi difesa.",
   "en": "3.e3: strengthens the centre and prepares Bd3. White plays almost the same moves against any defence."
  },
  {
   "kind": "move",
   "ply": 9,
   "fen": "rnbqk2r/ppp2ppp/3bpn2/3p4/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQkq - 2 5",
   "white": true,
   "good": [
    "f1d3",
    "b1d2",
    "f4g3"
   ],
   "san": "Bg3",
   "it": "5.Bg3: dopo ...Bd6 l'alfiere si ritira. Se il Nero lo cambia, hxg3 apre la colonna h e rafforza il controllo di e5.",
   "en": "5.Bg3: after ...Bd6 the bishop retreats. If Black trades it, hxg3 opens the h-file and strengthens control of e5."
  },
  {
   "kind": "move",
   "ply": 13,
   "fen": "rnbq1rk1/pp3ppp/3bpn2/2pp4/3P4/4PNB1/PPPN1PPP/R2QKB1R w KQ - 0 7",
   "white": true,
   "good": [
    "d4c5",
    "c2c3",
    "f1e2"
   ],
   "san": "c3",
   "it": "7.c3: completa la «piramide» di pedoni c3–d4–e3 e protegge d4. Poi Bd3, Qe2 e un'avanzata in e4 o l'idea Ne5.",
   "en": "7.c3: completes the c3–d4–e3 pawn «pyramid» and protects d4. Then Bd3, Qe2 and an advance with e4 or the Ne5 idea."
  }
 ],
 "King's Indian Defense": [
  {
   "kind": "move",
   "ply": 4,
   "fen": "rnbqkb1r/pppppppp/5n2/8/2PP4/8/PP2PPPP/RNBQKBNR b KQkq - 0 2",
   "white": false,
   "good": [
    "e7e6",
    "c7c6",
    "g7g6"
   ],
   "san": "g6",
   "it": "2...g6 e 3...Bg7: il Nero fianchetta l'alfiere di re e non occupa il centro. Lo lascerà costruire al Bianco per poi attaccarlo.",
   "en": "2...g6 and 3...Bg7: Black fianchettoes the king's bishop and does not occupy the centre. It lets White build it up and attacks it later."
  },
  {
   "kind": "move",
   "ply": 7,
   "fen": "rnbqk2r/ppppppbp/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq - 2 4",
   "white": true,
   "good": [
    "e2e4",
    "h2h4",
    "g1f3"
   ],
   "san": "e4",
   "it": "4.e4: il Bianco costruisce il grande centro (c4, d4, e4). È la sfida che il Nero accetta di proposito.",
   "en": "4.e4: White builds the big centre (c4, d4, e4). This is the challenge Black accepts on purpose."
  },
  {
   "kind": "move",
   "ply": 12,
   "fen": "rnbq1rk1/ppp1ppbp/3p1np1/8/2PPP3/2N2N2/PP2BPPP/R1BQK2R b KQ - 3 6",
   "white": false,
   "good": [
    "e7e5",
    "b8a6",
    "f8e8"
   ],
   "san": "e5",
   "it": "6...e5: attacca d4 con il pedone, la rottura centrale tipica. Se il Bianco gioca d5, il centro si chiude.",
   "en": "6...e5: attacks d4 with the pawn, the typical central break. If White plays d5, the centre closes."
  },
  {
   "kind": "move",
   "ply": 15,
   "fen": "r1bq1rk1/ppp2pbp/2np1np1/4p3/2PPP3/2N2N2/PP2BPPP/R1BQ1RK1 w - - 2 8",
   "white": true,
   "good": [
    "d4d5",
    "c1e3",
    "d4e5"
   ],
   "san": "d5",
   "it": "8.d5: il Bianco chiude il centro. Ora lui attacca sul lato di donna con c5, il Nero sul lato di re con ...f5 e ...g5.",
   "en": "8.d5: White closes the centre. Now White attacks on the queenside with c5, Black on the kingside with ...f5 and ...g5."
  },
  {
   "kind": "move",
   "ply": 16,
   "fen": "r1bq1rk1/ppp2pbp/2np1np1/3Pp3/2P1P3/2N2N2/PP2BPPP/R1BQ1RK1 b - - 0 8",
   "white": false,
   "good": [
    "c6e7",
    "c6b8"
   ],
   "san": "Ne7",
   "it": "8...Ne7: prepara ...Nd7 e ...f5. Una corsa agli attacchi: vince chi è più veloce, quindi non perdere tempo.",
   "en": "8...Ne7: prepares ...Nd7 and ...f5. A race of attacks: whoever is faster wins, so do not lose time."
  }
 ],
 "Scotch Game": [
  {
   "kind": "move",
   "ply": 5,
   "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",
   "white": true,
   "good": [
    "f1b5",
    "d2d4",
    "f1c4"
   ],
   "san": "d4",
   "it": "3.d4: il Bianco sfida subito il centro. Se il Nero prende, il cavallo riprende e diventa centrale.",
   "en": "3.d4: White challenges the centre at once. If Black takes, the knight recaptures and becomes central."
  },
  {
   "kind": "move",
   "ply": 7,
   "fen": "r1bqkbnr/pppp1ppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq - 0 4",
   "white": true,
   "good": [
    "f3d4",
    "f1c4",
    "c2c3"
   ],
   "san": "Nxd4",
   "it": "4.Nxd4: cavallo in centro e più spazio. Il Bianco apre il gioco quando è già sviluppato meglio.",
   "en": "4.Nxd4: a central knight and more space. White opens the game while ahead in development."
  },
  {
   "kind": "move",
   "ply": 9,
   "fen": "r1bqk1nr/pppp1ppp/2n5/2b5/3NP3/8/PPP2PPP/RNBQKB1R w KQkq - 1 5",
   "white": true,
   "good": [
    "d4b3",
    "d4c6",
    "c1e3"
   ],
   "san": "Be3",
   "it": "5.Be3: difende il cavallo e sviluppa; il Nero risponde spesso con ...Qf6 per attaccare d4 e c3.",
   "en": "5.Be3: defends the knight and develops; Black often answers ...Qf6 to hit d4 and c3."
  },
  {
   "kind": "move",
   "ply": 11,
   "fen": "r1b1k1nr/pppp1ppp/2n2q2/2b5/3NP3/4B3/PPP2PPP/RN1QKB1R w KQkq - 3 6",
   "white": true,
   "good": [
    "c2c3"
   ],
   "san": "c3",
   "it": "6.c3: difende d4 e prepara Bc4 e O-O. Il Bianco ha lo spazio, il Nero un gioco facile e attivo.",
   "en": "6.c3: defends d4 and prepares Bc4 and O-O. White has the space, Black easy and active play."
  }
 ],
 "Vienna Game": [
  {
   "kind": "move",
   "ply": 3,
   "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2",
   "white": true,
   "good": [
    "g1f3",
    "f1c4",
    "b1c3"
   ],
   "san": "Nc3",
   "it": "2.Nc3: sviluppa e tiene aperta la scelta tra f4 (gambetto) e Bc4/g3 (gioco tranquillo) senza impegnare ancora il cavallo di re.",
   "en": "2.Nc3: develops and keeps the choice open between f4 (the gambit) and Bc4/g3 (quiet play) without committing the king's knight yet."
  },
  {
   "kind": "move",
   "ply": 5,
   "fen": "rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq - 2 3",
   "white": true,
   "good": [
    "g1f3",
    "f1c4",
    "f2f4"
   ],
   "san": "f4",
   "it": "3.f4: il Gambetto Viennese. Il Bianco apre la colonna f e punta a un centro con e4 e d4.",
   "en": "3.f4: the Vienna Gambit. White opens the f-file and aims for a centre with e4 and d4."
  },
  {
   "kind": "move",
   "ply": 6,
   "fen": "rnbqkb1r/pppp1ppp/5n2/4p3/4PP2/2N5/PPPP2PP/R1BQKBNR b KQkq - 0 3",
   "white": false,
   "good": [
    "d7d5"
   ],
   "san": "d5",
   "it": "3...d5: la risposta classica: il Nero contrattacca subito al centro invece di difendere.",
   "en": "3...d5: the classical reply: Black counterattacks in the centre at once instead of defending."
  },
  {
   "kind": "move",
   "ply": 8,
   "fen": "rnbqkb1r/ppp2ppp/5n2/3pP3/4P3/2N5/PPPP2PP/R1BQKBNR b KQkq - 0 4",
   "white": false,
   "good": [
    "f6e4"
   ],
   "san": "Nxe4",
   "it": "4...Nxe4: il Nero riprende il pedone e porta il cavallo al centro. Il Bianco ha speso un tempo e indebolito il re.",
   "en": "4...Nxe4: Black regains the pawn and brings the knight to the centre. White has spent a tempo and weakened the king."
  },
  {
   "kind": "move",
   "ply": 11,
   "fen": "rnbqk2r/ppp1bppp/8/3pP3/4n3/2N2N2/PPPP2PP/R1BQKB1R w KQkq - 2 6",
   "white": true,
   "good": [
    "d1e2",
    "d2d4",
    "d2d3"
   ],
   "san": "d4",
   "it": "6.d4: il Bianco prende il centro; il Nero arrocca e continua con ...f5 per tenere il cavallo avanzato.",
   "en": "6.d4: White takes the centre; Black castles and continues with ...f5 to support the advanced knight."
  }
 ],
 "Petrov's Defense": [
  {
   "kind": "move",
   "ply": 4,
   "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2",
   "white": false,
   "good": [
    "b8c6",
    "g8f6",
    "d7d6"
   ],
   "san": "Nf6",
   "it": "2...Nf6: invece di difendere e5 il Nero contrattacca e4. È una difesa solida, che porta a posizioni simmetriche.",
   "en": "2...Nf6: instead of defending e5 Black counterattacks e4. A solid defence that leads to symmetrical positions."
  },
  {
   "kind": "move",
   "ply": 5,
   "fen": "rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",
   "white": true,
   "good": [
    "f3e5",
    "d2d4",
    "b1c3"
   ],
   "san": "Nxe5",
   "it": "3.Nxe5: il Bianco prende il pedone. Ora il Nero non deve riprendere subito in e4 (vedi la trappola): prima ...d6.",
   "en": "3.Nxe5: White takes the pawn. Black must not recapture on e4 at once (see the trap): first ...d6."
  },
  {
   "kind": "move",
   "ply": 6,
   "fen": "rnbqkb1r/pppp1ppp/5n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R b KQkq - 0 3",
   "white": false,
   "good": [
    "d7d6",
    "d8e7"
   ],
   "san": "d6",
   "it": "3...d6: il Nero caccia il cavallo e prepara la ripresa in e4.",
   "en": "3...d6: Black kicks the knight and prepares to recapture on e4."
  },
  {
   "kind": "move",
   "ply": 8,
   "fen": "rnbqkb1r/ppp2ppp/3p1n2/8/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 4",
   "white": false,
   "good": [
    "f6e4"
   ],
   "san": "Nxe4",
   "it": "4...Nxe4: il materiale è pari e la posizione simmetrica; il Bianco ha un piccolo vantaggio di sviluppo.",
   "en": "4...Nxe4: material is level and the position symmetrical; White has a small lead in development."
  },
  {
   "kind": "move",
   "ply": 10,
   "fen": "rnbqkb1r/ppp2ppp/3p4/8/3Pn3/5N2/PPP2PPP/RNBQKB1R b KQkq - 0 5",
   "white": false,
   "good": [
    "f8e7",
    "d6d5",
    "c8f5"
   ],
   "san": "d5",
   "it": "5...d5: il Nero occupa il centro. Dopo 6.Bd3 Be7 7.O-O Nc6 il gioco è equilibrato e solido.",
   "en": "5...d5: Black takes the centre. After 6.Bd3 Be7 7.O-O Nc6 the game is balanced and solid."
  },
  {
   "kind": "tactic",
   "ply": 9,
   "fen": "rnbqkb1r/pppp1ppp/5n2/4N3/8/8/PPPPQPPP/RNB1KB1R w KQkq - 2 5",
   "white": true,
   "good": [
    "e5c6"
   ],
   "san": "Nc6+",
   "it": "Se il Nero riprende subito 3...Nxe4? il Bianco gioca 4.Qe2! La donna attacca il cavallo: dopo 4...Nf6?? 5.Nc6+ scopre scacco e cattura la donna. Il Nero dovrebbe giocare 4...Qe7 e accettare di restare in svantaggio: per questo si gioca prima 3...d6.",
   "en": "If Black recaptures at once 3...Nxe4? White plays 4.Qe2! The queen attacks the knight: after 4...Nf6?? 5.Nc6+ discovers check and wins the queen. Black would have to play 4...Qe7 and accept a worse position: that is why 3...d6 comes first."
  }
 ],
 "Nimzo-Indian Defense": [
  {
   "kind": "move",
   "ply": 6,
   "fen": "rnbqkb1r/pppp1ppp/4pn2/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq - 1 3",
   "white": false,
   "good": [
    "f8b4",
    "d7d5"
   ],
   "san": "Bb4",
   "it": "3...Bb4: inchioda il cavallo c3, che difende e4, e prepara a controllare il centro con i pezzi. È la mossa che definisce la Nimzo-Indiana.",
   "en": "3...Bb4: pins the c3 knight, which guards e4, and prepares to control the centre with pieces. It is the move that defines the Nimzo-Indian."
  },
  {
   "kind": "move",
   "ply": 7,
   "fen": "rnbqk2r/pppp1ppp/4pn2/8/1bPP4/2N5/PP2PPPP/R1BQKBNR w KQkq - 2 4",
   "white": true,
   "good": [
    "e2e3",
    "g1f3",
    "c1d2"
   ],
   "san": "e3",
   "it": "4.e3 (Rubinstein): la scelta solida del Bianco: sviluppa Bd3 e Nf3 senza ancora decidere se accettare i pedoni doppiati.",
   "en": "4.e3 (Rubinstein): White's solid choice: Bd3 and Nf3 follow without yet deciding whether to accept doubled pawns."
  },
  {
   "kind": "move",
   "ply": 16,
   "fen": "r1bq1rk1/pp3ppp/2n1pn2/2pp4/1bPP4/P1NBPN2/1P3PPP/R1BQ1RK1 b - - 0 8",
   "white": false,
   "good": [
    "b4c3",
    "b4a5",
    "c5d4"
   ],
   "san": "Bxc3",
   "it": "8...Bxc3: il Nero cede l'alfiere per rovinare la struttura: dopo bxc3 il Bianco ha pedoni doppiati sulla colonna c.",
   "en": "8...Bxc3: Black gives up the bishop to damage the structure: after bxc3 White has doubled c-pawns."
  },
  {
   "kind": "move",
   "ply": 17,
   "fen": "r1bq1rk1/pp3ppp/2n1pn2/2pp4/2PP4/P1bBPN2/1P3PPP/R1BQ1RK1 w - - 0 9",
   "white": true,
   "good": [
    "b2c3",
    "c4d5"
   ],
   "san": "bxc3",
   "it": "9.bxc3: il Bianco ha la coppia degli alfieri e un centro mobile (c3, e3, d4), ma pedoni deboli da difendere.",
   "en": "9.bxc3: White has the bishop pair and a mobile centre (c3, e3, d4), but weak pawns to look after."
  }
 ],
 "Grünfeld Defense": [
  {
   "kind": "move",
   "ply": 6,
   "fen": "rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq - 1 3",
   "white": false,
   "good": [
    "d7d5",
    "f8g7",
    "d7d6"
   ],
   "san": "d5",
   "it": "3...d5: la mossa che definisce la Grünfeld. Il Nero non occupa il centro ma lo sfida subito con i pezzi e con ...Nxd5.",
   "en": "3...d5: the move that defines the Grünfeld. Black does not occupy the centre but challenges it at once with pieces and ...Nxd5."
  },
  {
   "kind": "move",
   "ply": 9,
   "fen": "rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N5/PP2PPPP/R1BQKBNR w KQkq - 0 5",
   "white": true,
   "good": [
    "g1f3",
    "e2e4",
    "h2h3"
   ],
   "san": "e4",
   "it": "5.e4: il Bianco costruisce un grande centro (c3, d4, e4) con tempo sul cavallo d5. Sembra molto forte, ma diventa un bersaglio.",
   "en": "5.e4: White builds a big centre (c3, d4, e4) with tempo on the d5 knight. It looks very strong but becomes a target."
  },
  {
   "kind": "move",
   "ply": 12,
   "fen": "rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2P5/P4PPP/R1BQKBNR b KQkq - 0 6",
   "white": false,
   "good": [
    "f8g7",
    "c7c5"
   ],
   "san": "Bg7",
   "it": "6...Bg7: l'alfiere preme sulla diagonale lunga verso il centro e la torre a1; tutto il gioco nero è contro d4.",
   "en": "6...Bg7: the bishop presses along the long diagonal towards the centre and the a1 rook; all of Black's play is aimed at d4."
  },
  {
   "kind": "move",
   "ply": 14,
   "fen": "rnbqk2r/ppp1ppbp/6p1/8/3PP3/2P2N2/P4PPP/R1BQKB1R b KQkq - 2 7",
   "white": false,
   "good": [
    "c7c5",
    "c8g4",
    "e8g8"
   ],
   "san": "c5",
   "it": "7...c5: colpisce la base del centro. Se il Bianco non lo mantiene, i pezzi neri prendono il sopravvento.",
   "en": "7...c5: hits the base of the centre. If White cannot keep it, Black's pieces take over."
  }
 ],
 "English Opening": [
  {
   "kind": "move",
   "ply": 7,
   "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p3/2P5/2N2N2/PP1PPPPP/R1BQKB1R w KQkq - 4 4",
   "white": true,
   "good": [
    "g2g3",
    "d2d4",
    "e2e3"
   ],
   "san": "g3",
   "it": "4.g3: il fianchetto: l'alfiere in g2 preme sulla diagonale lunga e controlla d5. È l'assetto classico dell'Inglese.",
   "en": "4.g3: the fianchetto: the g2 bishop presses along the long diagonal and controls d5. It is the classical English set-up."
  },
  {
   "kind": "move",
   "ply": 9,
   "fen": "r1bqkb1r/ppp2ppp/2n2n2/3pp3/2P5/2N2NP1/PP1PPP1P/R1BQKB1R w KQkq - 0 5",
   "white": true,
   "good": [
    "c4d5",
    "d2d4"
   ],
   "san": "cxd5",
   "it": "5.cxd5: il Bianco apre la colonna c e ottiene un vantaggio di spazio sul lato di donna.",
   "en": "5.cxd5: White opens the c-file and gains queenside space."
  },
  {
   "kind": "move",
   "ply": 12,
   "fen": "r1bqkb1r/ppp2ppp/2n5/3np3/8/2N2NP1/PP1PPPBP/R1BQK2R b KQkq - 1 6",
   "white": false,
   "good": [
    "d5b6",
    "c8e6",
    "d5f6"
   ],
   "san": "Nb6",
   "it": "6...Nb6: il cavallo riprende la casa e tiene d5 sotto controllo: il gioco resta equilibrato e strategico.",
   "en": "6...Nb6: the knight retreats and keeps d5 under control: the game stays balanced and strategic."
  }
 ],
 "Pirc Defense": [
  {
   "kind": "move",
   "ply": 6,
   "fen": "rnbqkb1r/ppp1pppp/3p1n2/8/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq - 2 3",
   "white": false,
   "good": [
    "e7e5",
    "g7g6",
    "e7e6"
   ],
   "san": "g6",
   "it": "3...g6: prepara il fianchetto: l'alfiere in g7 attaccherà il centro bianco.",
   "en": "3...g6: prepares the fianchetto: the g7 bishop will attack White's centre."
  },
  {
   "kind": "move",
   "ply": 7,
   "fen": "rnbqkb1r/ppp1pp1p/3p1np1/8/3PP3/2N5/PPP2PPP/R1BQKBNR w KQkq - 0 4",
   "white": true,
   "good": [
    "f2f4",
    "c1e3",
    "c1g5"
   ],
   "san": "f4",
   "it": "4.f4: l'Attacco Austriaco: il Bianco prende molto spazio e minaccia e5. Il Nero deve reagire con ...c5 o ...Nc6 al momento giusto.",
   "en": "4.f4: the Austrian Attack: White grabs a lot of space and threatens e5. Black must react with ...c5 or ...Nc6 at the right moment."
  },
  {
   "kind": "move",
   "ply": 10,
   "fen": "rnbqk2r/ppp1ppbp/3p1np1/8/3PPP2/2N2N2/PPP3PP/R1BQKB1R b KQkq - 2 5",
   "white": false,
   "good": [
    "c7c5",
    "e8g8",
    "b8c6"
   ],
   "san": "O-O",
   "it": "5...O-O: il Nero arrocca presto, al sicuro, e solo dopo contrasta il centro.",
   "en": "5...O-O: Black castles early, safe, and only then challenges the centre."
  }
 ],
 "Dutch Defense": [
  {
   "kind": "move",
   "ply": 12,
   "fen": "rnbq1rk1/ppppp1bp/5np1/5p2/2PP4/5NP1/PP2PPBP/RNBQ1RK1 b - - 0 6",
   "white": false,
   "good": [
    "d7d6",
    "a7a5",
    "d8e8"
   ],
   "san": "d6",
   "it": "6...d6: prepara ...Qe8 e ...e5, la rottura centrale che libera il gioco.",
   "en": "6...d6: prepares ...Qe8 and ...e5, the central break that frees the game."
  },
  {
   "kind": "move",
   "ply": 14,
   "fen": "rnbq1rk1/ppp1p1bp/3p1np1/5p2/2PP4/2N2NP1/PP2PPBP/R1BQ1RK1 b - - 1 7",
   "white": false,
   "good": [
    "a7a5",
    "c7c6",
    "d8e8"
   ],
   "san": "Qe8",
   "it": "7...Qe8: la donna va verso h5 o g6 e prepara l'attacco sul lato di re insieme a ...Nc6/...Na6 e ...e5.",
   "en": "7...Qe8: the queen heads towards h5 or g6 and prepares the kingside attack together with ...Nc6/...Na6 and ...e5."
  }
 ],
 "Semi-Slav Defense": [
  {
   "kind": "move",
   "ply": 8,
   "fen": "rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq - 3 4",
   "white": false,
   "good": [
    "d5c4",
    "e7e6",
    "a7a6"
   ],
   "san": "e6",
   "it": "4...e6: la Semi-Slava: struttura molto solida, ma l'alfiere campochiaro (c8) resta chiuso: lo libererà con ...dxc4 e ...b5.",
   "en": "4...e6: the Semi-Slav: a very solid structure, but the light-squared bishop (c8) stays shut in: Black will free it with ...dxc4 and ...b5."
  },
  {
   "kind": "move",
   "ply": 11,
   "fen": "r1bqkb1r/pp1n1ppp/2p1pn2/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQkq - 1 6",
   "white": true,
   "good": [
    "f1d3",
    "d1c2",
    "f1e2"
   ],
   "san": "Bd3",
   "it": "6.Bd3: minaccia di prendere in c4 appena il Nero muove il pedone.",
   "en": "6.Bd3: threatens to take on c4 as soon as Black moves the pawn."
  },
  {
   "kind": "move",
   "ply": 12,
   "fen": "r1bqkb1r/pp1n1ppp/2p1pn2/3p4/2PP4/2NBPN2/PP3PPP/R1BQK2R b KQkq - 2 6",
   "white": false,
   "good": [
    "d5c4",
    "f8e7",
    "f8b4"
   ],
   "san": "dxc4",
   "it": "6...dxc4: il Nero prende e guadagna un tempo sull'alfiere, che deve riprendere.",
   "en": "6...dxc4: Black takes and gains a tempo on the bishop, which must recapture."
  },
  {
   "kind": "move",
   "ply": 14,
   "fen": "r1bqkb1r/pp1n1ppp/2p1pn2/8/2BP4/2N1PN2/PP3PPP/R1BQK2R b KQkq - 0 7",
   "white": false,
   "good": [
    "b7b5",
    "f8e7",
    "f8d6"
   ],
   "san": "b5",
   "it": "7...b5: la variante Meran: il Nero difende il pedone extra e prende spazio sul lato di donna, ma allenta la struttura.",
   "en": "7...b5: the Meran: Black defends the extra pawn and takes queenside space, but loosens its structure."
  }
 ],
 "Catalan Opening": [
  {
   "kind": "move",
   "ply": 7,
   "fen": "rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/6P1/PP2PP1P/RNBQKBNR w KQkq - 0 4",
   "white": true,
   "good": [
    "g1f3",
    "f1g2"
   ],
   "san": "Bg2",
   "it": "4.Bg2: l'alfiere preme sulla diagonale lunga contro d5 e b7: gioco di pressione, non di attacco rapido.",
   "en": "4.Bg2: the bishop presses along the long diagonal against d5 and b7: pressure play, not a quick attack."
  },
  {
   "kind": "move",
   "ply": 12,
   "fen": "rnbq1rk1/ppp1bppp/4pn2/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1 b - - 5 6",
   "white": false,
   "good": [
    "a7a5",
    "c7c6",
    "d5c4"
   ],
   "san": "dxc4",
   "it": "6...dxc4: il Nero prende il pedone (Catalana aperta). Il Bianco lo recupera subito, con Qc2 o Qa4, e conserva la pressione.",
   "en": "6...dxc4: Black takes the pawn (Open Catalan). White regains it soon, with Qc2 or Qa4, and keeps the pressure."
  },
  {
   "kind": "move",
   "ply": 13,
   "fen": "rnbq1rk1/ppp1bppp/4pn2/8/2pP4/5NP1/PP2PPBP/RNBQ1RK1 w - - 0 7",
   "white": true,
   "good": [
    "f3e5",
    "d1c2",
    "d1a4"
   ],
   "san": "Qc2",
   "it": "7.Qc2: attacca il pedone c4 e prepara Qxc4: il Nero deve difenderlo con ...a6 e ...b5 o restituirlo.",
   "en": "7.Qc2: attacks the c4 pawn and prepares Qxc4: Black must defend it with ...a6 and ...b5 or give it back."
  }
 ],
 "Bishop's Opening": [
  {
   "kind": "move",
   "ply": 5,
   "fen": "rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR w KQkq - 2 3",
   "white": true,
   "good": [
    "d2d3",
    "b1c3",
    "d1e2"
   ],
   "san": "d3",
   "it": "3.d3: mossa solida: difende e4 e prepara Nf3 e O-O senza fretta.",
   "en": "3.d3: a solid move: it defends e4 and prepares Nf3 and O-O without hurry."
  },
  {
   "kind": "move",
   "ply": 8,
   "fen": "rnbqkb1r/pp1p1ppp/2p2n2/4p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R b KQkq - 1 4",
   "white": false,
   "good": [
    "d7d5",
    "f8e7",
    "d8c7"
   ],
   "san": "d5",
   "it": "4...d5: il Nero contesta subito il centro. Il Bianco non deve cedere la coppia degli alfieri troppo presto.",
   "en": "4...d5: Black challenges the centre at once. White should not give up the bishop pair too early."
  },
  {
   "kind": "move",
   "ply": 9,
   "fen": "rnbqkb1r/pp3ppp/2p2n2/3pp3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq - 0 5",
   "white": true,
   "good": [
    "c4b3",
    "e4d5"
   ],
   "san": "Bb3",
   "it": "5.Bb3: l'alfiere si ritira ma resta sulla diagonale a2–g8: dopo O-O il Bianco ha un gioco comodo.",
   "en": "5.Bb3: the bishop retreats but stays on the a2–g8 diagonal: after O-O White has a comfortable game."
  }
 ],
 "Four Knights Game": [
  {
   "kind": "move",
   "ply": 6,
   "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R b KQkq - 3 3",
   "white": false,
   "good": [
    "g8f6",
    "f8b4"
   ],
   "san": "Nf6",
   "it": "3...Nf6: entrambi hanno sviluppato i cavalli prima degli alfieri. Posizione simmetrica e sicura, ottima per imparare lo sviluppo.",
   "en": "3...Nf6: both sides have developed their knights before the bishops. A symmetrical, safe position, ideal for learning development."
  },
  {
   "kind": "move",
   "ply": 7,
   "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq - 4 4",
   "white": true,
   "good": [
    "f1b5",
    "d2d4",
    "a2a4"
   ],
   "san": "Bb5",
   "it": "4.Bb5: la Variante Spagnola: l'alfiere inchioda il cavallo c6, che difende e5.",
   "en": "4.Bb5: the Spanish Variation: the bishop pins the c6 knight, which defends e5."
  },
  {
   "kind": "move",
   "ply": 8,
   "fen": "r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/2N2N2/PPPP1PPP/R1BQK2R b KQkq - 5 4",
   "white": false,
   "good": [
    "f8d6",
    "c6d4",
    "f8b4"
   ],
   "san": "Bb4",
   "it": "4...Bb4: il Nero copia la mossa: ora anche il cavallo c3 è inchiodato. Il gioco resta simmetrico.",
   "en": "4...Bb4: Black copies the move: now the c3 knight is pinned too. Play stays symmetrical."
  },
  {
   "kind": "move",
   "ply": 13,
   "fen": "r1bq1rk1/ppp2ppp/2np1n2/1B2p3/1b2P3/2NP1N2/PPP2PPP/R1BQ1RK1 w - - 0 7",
   "white": true,
   "good": [
    "c3e2",
    "b5c6",
    "c1g5"
   ],
   "san": "Bg5",
   "it": "7.Bg5: inchioda il cavallo f6: il Nero risponde spesso con ...Bxc3 per far doppiare i pedoni.",
   "en": "7.Bg5: pins the f6 knight: Black often answers with ...Bxc3 to double White's pawns."
  },
  {
   "kind": "move",
   "ply": 15,
   "fen": "r1bq1rk1/ppp2ppp/2np1n2/1B2p1B1/4P3/2bP1N2/PPP2PPP/R2Q1RK1 w - - 0 8",
   "white": true,
   "good": [
    "b2c3"
   ],
   "san": "bxc3",
   "it": "8.bxc3: il Bianco ha pedoni doppiati ma la coppia degli alfieri e la colonna b aperta: le chances sono eque.",
   "en": "8.bxc3: White has doubled pawns but the bishop pair and the open b-file: chances are equal."
  }
 ],
 "Alekhine Defense": [
  {
   "kind": "move",
   "ply": 3,
   "fen": "rnbqkb1r/pppppppp/5n2/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 1 2",
   "white": true,
   "good": [
    "e4e5"
   ],
   "san": "e5",
   "it": "2.e5: il Bianco guadagna spazio con tempo sul cavallo.",
   "en": "2.e5: White gains space with a tempo on the knight."
  },
  {
   "kind": "move",
   "ply": 4,
   "fen": "rnbqkb1r/pppppppp/5n2/4P3/8/8/PPPP1PPP/RNBQKBNR b KQkq - 0 2",
   "white": false,
   "good": [
    "f6d5"
   ],
   "san": "Nd5",
   "it": "2...Nd5: il cavallo va al centro. Il Bianco continuerà con c4 per cacciarlo e prendere ancora più spazio.",
   "en": "2...Nd5: the knight goes to the centre. White will continue with c4 to kick it and gain even more space."
  },
  {
   "kind": "move",
   "ply": 6,
   "fen": "rnbqkb1r/pppppppp/8/3nP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 3",
   "white": false,
   "good": [
    "d7d6",
    "d5b6"
   ],
   "san": "d6",
   "it": "3...d6: dopo 3.d4 il Nero attacca la punta della catena (e5). I pedoni bianchi avanzati sono forti ma anche bersagli.",
   "en": "3...d6: after 3.d4 Black attacks the tip of the chain (e5). White's advanced pawns are strong but also targets."
  }
 ],
 "Benoni Defense": [
  {
   "kind": "move",
   "ply": 5,
   "fen": "rnbqkb1r/pp1ppppp/5n2/2p5/2PP4/8/PP2PPPP/RNBQKBNR w KQkq - 0 3",
   "white": true,
   "good": [
    "d4d5"
   ],
   "san": "d5",
   "it": "3.d5: il Bianco guadagna spazio e chiude il centro: il pedone nero c5 non può più catturare in d4 e la struttura diventa asimmetrica.",
   "en": "3.d5: White gains space and closes the centre: Black's c5 pawn can no longer capture on d4, and the structure becomes asymmetrical."
  },
  {
   "kind": "move",
   "ply": 9,
   "fen": "rnbqkb1r/pp1p1ppp/5n2/2pp4/2P5/2N5/PP2PPPP/R1BQKBNR w KQkq - 0 5",
   "white": true,
   "good": [
    "c4d5"
   ],
   "san": "cxd5",
   "it": "5.cxd5: il Bianco ha un pedone avanzato in d5 e giocherà e4 per costruire il centro; il Nero ha una maggioranza di pedoni sul lato di donna (a, b, c).",
   "en": "5.cxd5: White has an advanced pawn on d5 and will play e4 to build the centre; Black has a pawn majority on the queenside (a, b, c)."
  },
  {
   "kind": "move",
   "ply": 11,
   "fen": "rnbqkb1r/pp3ppp/3p1n2/2pP4/8/2N5/PP2PPPP/R1BQKBNR w KQkq - 0 6",
   "white": true,
   "good": [
    "e2e4",
    "g1f3",
    "h2h3"
   ],
   "san": "e4",
   "it": "6.e4: il Bianco occupa il centro. Il Nero ha ancora la sua colonna e semiaperta e il gioco dell'alfiere in g7.",
   "en": "6.e4: White takes the centre. Black still has the half-open e-file and the g7 bishop's activity."
  },
  {
   "kind": "move",
   "ply": 14,
   "fen": "rnbqkb1r/pp3p1p/3p1np1/2pP4/4P3/2N2N2/PP3PPP/R1BQKB1R b KQkq - 1 7",
   "white": false,
   "good": [
    "f8g7",
    "a7a6",
    "b8d7"
   ],
   "san": "Bg7",
   "it": "7...Bg7: l'alfiere prende la diagonale lunga; il piano nero è ...b5, ...Re8 e il contrattacco sul lato di donna.",
   "en": "7...Bg7: the bishop takes the long diagonal; Black's plan is ...b5, ...Re8 and queenside counterplay."
  }
 ],
 "Queen's Indian Defense": [
  {
   "kind": "move",
   "ply": 6,
   "fen": "rnbqkb1r/pppp1ppp/4pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq - 1 3",
   "white": false,
   "good": [
    "d7d5",
    "f8e7",
    "b7b6"
   ],
   "san": "b6",
   "it": "3...b6: prepara il fianchetto dell'alfiere di donna, che controllerà e4 e la diagonale lunga a8–h1.",
   "en": "3...b6: prepares the queen's bishop fianchetto, which will control e4 and the long a8–h1 diagonal."
  },
  {
   "kind": "move",
   "ply": 7,
   "fen": "rnbqkb1r/p1pp1ppp/1p2pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R w KQkq - 0 4",
   "white": true,
   "good": [
    "g2g3",
    "a2a3",
    "b1c3"
   ],
   "san": "g3",
   "it": "4.g3: il Bianco contrasta con il proprio fianchetto: l'alfiere g2 vuole neutralizzare l'alfiere nero in b7.",
   "en": "4.g3: White answers with its own fianchetto: the g2 bishop wants to neutralise Black's b7 bishop."
  },
  {
   "kind": "move",
   "ply": 14,
   "fen": "rn1q1rk1/pbppbppp/1p2pn2/8/2PP4/2N2NP1/PP2PPBP/R1BQ1RK1 b - - 6 7",
   "white": false,
   "good": [
    "f6e4",
    "d7d5",
    "e7b4"
   ],
   "san": "Ne4",
   "it": "7...Ne4: il cavallo va in e4 per cambiare pezzi e alleggerire la posizione, controllando il centro con poco spazio.",
   "en": "7...Ne4: the knight goes to e4 to trade pieces and relieve the position, controlling the centre with little space."
  },
  {
   "kind": "move",
   "ply": 18,
   "fen": "rn1q1rk1/pbppbppp/1p2p3/8/2PP4/2Q2NP1/PP2PPBP/R1B2RK1 b - - 0 9",
   "white": false,
   "good": [
    "c7c5",
    "b8a6",
    "b7e4"
   ],
   "san": "c5",
   "it": "9...c5: il Nero libera il gioco e colpisce il centro. Posizione equilibrata, strategica, senza grandi rischi tattici.",
   "en": "9...c5: Black frees the game and hits the centre. A balanced, strategic position with few tactical risks."
  }
 ],
 "Réti Opening": [
  {
   "kind": "move",
   "ply": 1,
   "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
   "white": true,
   "good": [
    "e2e4",
    "d2d4",
    "g1f3"
   ],
   "san": "Nf3",
   "it": "1.Nf3: una mossa flessibile: tiene aperte molte strade (Réti, Inglese, Indiana di Re invertita) e non impegna i pedoni centrali.",
   "en": "1.Nf3: a flexible move: it keeps many paths open (Réti, English, reversed King's Indian) and does not commit the central pawns."
  },
  {
   "kind": "move",
   "ply": 11,
   "fen": "rnbq1rk1/ppp1bppp/4pn2/3p4/2P5/5NP1/PP1PPPBP/RNBQ1RK1 w - - 5 6",
   "white": true,
   "good": [
    "d2d4",
    "b2b3",
    "d2d3"
   ],
   "san": "b3",
   "it": "6.b3: il secondo alfiere si prepara in b2: i due alfieri premono sulle diagonali lunghe e il Bianco decide dopo come aprire il centro.",
   "en": "6.b3: the second bishop prepares to go to b2: both bishops press on the long diagonals and White decides later how to open the centre."
  }
 ],
 "Modern Defense": [
  {
   "kind": "move",
   "ply": 4,
   "fen": "rnbqkbnr/pppppp1p/6p1/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq - 0 2",
   "white": false,
   "good": [
    "f8g7",
    "d7d6",
    "d7d5"
   ],
   "san": "Bg7",
   "it": "2...Bg7: l'alfiere attacca d4 dalla diagonale lunga. Il Bianco può occupare il centro con pedoni: sarà il Nero a colpirlo dopo.",
   "en": "2...Bg7: the bishop hits d4 along the long diagonal. White may occupy the centre with pawns: Black will hit it later."
  },
  {
   "kind": "move",
   "ply": 6,
   "fen": "rnbqk1nr/ppppppbp/6p1/8/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq - 2 3",
   "white": false,
   "good": [
    "d7d6",
    "d7d5",
    "c7c5"
   ],
   "san": "d6",
   "it": "3...d6: mossa elastica: il Nero può restare in Moderna (con ...a6 e ...b5) o trasporre in Pirc con ...Nf6.",
   "en": "3...d6: a flexible move: Black can stay in the Modern (with ...a6 and ...b5) or transpose into the Pirc with ...Nf6."
  },
  {
   "kind": "move",
   "ply": 8,
   "fen": "rnbqk1nr/ppp1ppbp/3p2p1/8/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq - 1 4",
   "white": false,
   "good": [
    "g8f6",
    "a7a6",
    "c7c6"
   ],
   "san": "Nf6",
   "it": "4...Nf6: qui la Moderna diventa una Pirc classica: il Nero arrocca e poi colpisce il centro con ...c5, ...e5 o ...c6 e ...Qa5.",
   "en": "4...Nf6: here the Modern becomes a classical Pirc: Black castles and then hits the centre with ...c5, ...e5 or ...c6 and ...Qa5."
  }
 ],
 "Bogo-Indian Defense": [
  {
   "kind": "move",
   "ply": 7,
   "fen": "rnbqk2r/pppp1ppp/4pn2/8/1bPP4/5N2/PP2PPPP/RNBQKB1R w KQkq - 2 4",
   "white": true,
   "good": [
    "b1d2",
    "c1d2",
    "b1c3"
   ],
   "san": "Bd2",
   "it": "4.Bd2: la risposta più comune: l'alfiere para lo scacco e può poi riprendere in c3 senza rovinare i pedoni.",
   "en": "4.Bd2: the most common reply: the bishop blocks the check and can recapture on c3 without wrecking the pawns."
  },
  {
   "kind": "move",
   "ply": 14,
   "fen": "r1b1k2r/ppppqppp/2n1pn2/8/2PP4/2B2NP1/PP2PP1P/R2QKB1R b KQkq - 0 7",
   "white": false,
   "good": [
    "f6e4",
    "e8g8"
   ],
   "san": "Ne4",
   "it": "7...Ne4: dopo aver cambiato l'alfiere il Nero porta il cavallo in e4 e prende il controllo del centro. Gioco equilibrato.",
   "en": "7...Ne4: after trading the bishop Black puts the knight on e4 and takes control of the centre. A balanced game."
  }
 ],
 "King's Gambit": [
  {
   "kind": "move",
   "ply": 4,
   "fen": "rnbqkbnr/pppp1ppp/8/4p3/4PP2/8/PPPP2PP/RNBQKBNR b KQkq - 0 2",
   "white": false,
   "good": [
    "e5f4",
    "d7d5"
   ],
   "san": "exf4",
   "it": "2...exf4: il Nero accetta il pedone. Il re bianco si indebolisce, ma il Bianco ottiene sviluppo e iniziativa.",
   "en": "2...exf4: Black accepts the pawn. White's king is weakened, but White gets development and the initiative."
  },
  {
   "kind": "move",
   "ply": 6,
   "fen": "rnbqkbnr/pppp1ppp/8/8/4Pp2/5N2/PPPP2PP/RNBQKB1R b KQkq - 1 3",
   "white": false,
   "good": [
    "g7g5",
    "d7d5",
    "d7d6"
   ],
   "san": "g5",
   "it": "3...g5: il Nero cerca di tenere il pedone con la catena di pedoni; il Bianco risponde minando la catena.",
   "en": "3...g5: Black tries to keep the pawn with a pawn chain; White replies by undermining it."
  },
  {
   "kind": "move",
   "ply": 12,
   "fen": "rnbqkb1r/pppp1p1p/5n2/4N3/2B1PppP/8/PPPP2P1/RNBQK2R b KQkq - 3 6",
   "white": false,
   "good": [
    "d7d5"
   ],
   "san": "d5",
   "it": "6...d5: il Nero contrattacca al centro: il gioco è molto tattico e il Nero non deve avere fretta di aggrapparsi al pedone in più.",
   "en": "6...d5: Black counterattacks in the centre: play is very tactical and Black should not cling to the extra pawn too eagerly."
  }
 ],
 "Philidor Defense": [
  {
   "kind": "move",
   "ply": 4,
   "fen": "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2",
   "white": false,
   "good": [
    "b8c6",
    "g8f6",
    "d7d6"
   ],
   "san": "d6",
   "it": "2...d6: il Nero difende e5 con un pedone invece che con un pezzo: solido, ma lascia più spazio al Bianco.",
   "en": "2...d6: Black defends e5 with a pawn instead of a piece: solid, but it leaves White more space."
  },
  {
   "kind": "move",
   "ply": 5,
   "fen": "rnbqkbnr/ppp2ppp/3p4/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 3",
   "white": true,
   "good": [
    "d2d4",
    "f1c4",
    "b1c3"
   ],
   "san": "d4",
   "it": "3.d4: il Bianco sfida il centro. Se il Nero prende, il Bianco ha più spazio e uno sviluppo più rapido.",
   "en": "3.d4: White challenges the centre. If Black takes, White has more space and faster development."
  },
  {
   "kind": "move",
   "ply": 8,
   "fen": "rnbqkb1r/ppp2ppp/3p1n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R b KQkq - 2 4",
   "white": false,
   "good": [
    "b8d7",
    "b8c6",
    "e5d4"
   ],
   "san": "Nbd7",
   "it": "4...Nbd7: la variante Hanham: il cavallo difende e5 senza ostacolare l'alfiere c8; il Nero costruisce una posizione compatta.",
   "en": "4...Nbd7: the Hanham Variation: the knight defends e5 without blocking the c8 bishop; Black builds a compact position."
  },
  {
   "kind": "move",
   "ply": 12,
   "fen": "r1bqk2r/pppnbppp/3p1n2/4p3/2BPP3/2N2N2/PPP2PPP/R1BQ1RK1 b kq - 6 6",
   "white": false,
   "good": [
    "c7c6",
    "e8g8",
    "h7h6"
   ],
   "san": "O-O",
   "it": "6...O-O: il Nero arrocca e aspetta il momento di rompere con ...exd4 o ...c6 e ...d5.",
   "en": "6...O-O: Black castles and waits for the moment to break with ...exd4 or ...c6 and ...d5."
  },
  {
   "kind": "tactic",
   "ply": 9,
   "fen": "rn1qkbnr/ppp2p1p/3p2p1/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 5",
   "white": true,
   "good": [
    "f3e5"
   ],
   "san": "Nxe5",
   "it": "Contro 2...d6 il Bianco può giocare 3.Bc4. Se il Nero inchioda la donna con 3...Bg4 e poi gioca 4...g6?, 5.Nxe5! Bxd1 6.Bxf7+ Ke7 7.Nd5 è matto. Lezione: prima di inchiodare la donna, controlla cosa succede in e5.",
   "en": "Against 2...d6 White can play 3.Bc4. If Black pins the queen with 3...Bg4 and then plays 4...g6?, 5.Nxe5! Bxd1 6.Bxf7+ Ke7 7.Nd5 is mate. Lesson: before pinning the queen, check what happens on e5."
  }
 ]
};
