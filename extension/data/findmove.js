// «Trova la mossa» dalle partite modello degli approfondimenti (data/deepdives.js): posizioni in cui la mossa giocata è,
// secondo il motore (profondità 18-23), nettamente la migliore. game = indice della partita, ply = semi-mossa.
// Spiegazioni in italiano e inglese. Questi testi NON sono coperti dalla licenza GPL del codice (vedi THIRD_PARTY_NOTICES.md).
export const FINDMOVE = {
 "Ruy Lopez": [
  {
   "game": 1,
   "ply": 59,
   "fen": "r1b1qb1k/6p1/p2p3r/3n1N2/Pn2N2Q/6RP/1p3PP1/1B2R1K1 w - - 4 30",
   "white": true,
   "good": [
    "f5h6"
   ],
   "san": "Nxh6",
   "it": "Il cavallo si prende la torre in h6: dopo ...gxh6 il re nero resta senza riparo e gli altri pezzi bianchi entrano in attacco.",
   "en": "The knight takes the rook on h6: after ...gxh6 the black king loses its cover and the other white pieces pour in."
  },
  {
   "game": 1,
   "ply": 69,
   "fen": "r3Rb1k/8/p2p3q/3n1bN1/Pn6/6RP/1p3PPK/1B6 w - - 0 35",
   "white": true,
   "good": [
    "g5f7"
   ],
   "san": "Nf7+",
   "it": "Forchetta di cavallo su re e donna. Se il re scappa in h7, segue Bxf5+ con un attacco decisivo.",
   "en": "A knight fork of king and queen. If the king steps to h7, Bxf5+ follows with a decisive attack."
  }
 ],
 "Caro-Kann Defense": [
  {
   "game": 0,
   "ply": 28,
   "fen": "2r1kb1r/pp3ppp/1q2p3/3pPn2/3N1P2/PP1Q4/1B4PP/RN3RK1 b k - 0 14",
   "white": false,
   "good": [
    "f8c5"
   ],
   "san": "Bc5",
   "it": "L'alfiere in c5 inchioda il cavallo d4 contro il re: il Nero riconquista il pezzo e resta molto meglio.",
   "en": "The bishop on c5 pins the d4 knight to the king: Black wins the piece back and stands much better."
  },
  {
   "game": 0,
   "ply": 34,
   "fen": "2r1k2r/pp3ppp/1q2p3/3pP3/3Q1P2/PP6/6PP/RN1R2K1 b k - 0 17",
   "white": false,
   "good": [
    "c8c1"
   ],
   "san": "Rc1",
   "it": "La torre in c1 inchioda la torre d1 contro il re: il Bianco non riesce più a reggere il confronto delle donne.",
   "en": "The rook on c1 pins the d1 rook to the king, and White can no longer cope with the queen exchange."
  },
  {
   "game": 1,
   "ply": 56,
   "fen": "2k4r/1pb2pp1/p1P1pn1p/4N3/7P/2Br4/PPR2PP1/1K5R b - - 1 28",
   "white": false,
   "good": [
    "d3c3"
   ],
   "san": "Rxc3",
   "it": "La torre elimina l'alfiere in c3: dopo Rxc3 Bxe5 il Nero ha due pezzi leggeri contro una torre.",
   "en": "The rook removes the bishop on c3: after Rxc3 Bxe5 Black has two minor pieces against a rook."
  },
  {
   "game": 1,
   "ply": 130,
   "fen": "nk6/8/6p1/4p2p/4K2P/8/8/8 b - - 1 65",
   "white": false,
   "good": [
    "a8b6"
   ],
   "san": "Nb6",
   "it": "Il cavallo esce dall'angolo: se il re bianco prende in e5, lo scacco in d7 permette al Nero di coordinarsi e vincere il finale.",
   "en": "The knight leaves the corner: if the white king takes on e5, the check on d7 lets Black regroup and win the ending."
  }
 ],
 "Italian Game": [
  {
   "game": 0,
   "ply": 41,
   "fen": "1r2k1r1/pbppnp1p/1b3P2/8/Q7/B1PB1q2/P4PPP/3R2K1 w - - 0 21",
   "white": true,
   "good": [
    "a4d7"
   ],
   "san": "Qxd7+",
   "it": "Sacrificio di donna: dopo ...Kxd7 lo scacco doppio con Bf5+ porta al matto in poche mosse. È il colpo della «partita sempreverde».",
   "en": "A queen sacrifice: after ...Kxd7 the double check with Bf5+ leads to mate in a few moves. The famous blow of the Evergreen Game."
  },
  {
   "game": 1,
   "ply": 32,
   "fen": "r1bN1rk1/ppp3pp/3pP3/8/5nK1/8/PB3bPP/RN1Q3R b - - 2 16",
   "white": false,
   "good": [
    "f4e6"
   ],
   "san": "Nxe6",
   "it": "Il cavallo prende in e6 e prepara ...Nd4+: il re bianco, uscito fino in g4, resta in una rete di scacchi.",
   "en": "The knight takes on e6 and prepares ...Nd4+: the white king, marched out to g4, is caught in a net of checks."
  }
 ],
 "Sicilian Defense": [
  {
   "game": 2,
   "ply": 65,
   "fen": "4r2k/1NR2p1p/5q2/3Q4/3p4/PP1n1pPP/5P2/6K1 w - - 3 33",
   "white": true,
   "good": [
    "b7d6"
   ],
   "san": "Nd6",
   "it": "Il cavallo torna al centro e attacca la torre e8 e il pedone f7: il contrattacco nero arriva troppo tardi.",
   "en": "The knight returns to the centre, hitting the e8 rook and the f7 pawn: Black's counterattack is too slow."
  },
  {
   "game": 2,
   "ply": 69,
   "fen": "7k/2R2p1p/3N1q2/3Q4/3p4/PP3pPP/5n1K/4r3 w - - 0 35",
   "white": true,
   "good": [
    "d6f7"
   ],
   "san": "Nxf7+",
   "it": "Il cavallo si sacrifica in f7 con scacco: dopo ...Qxf7 Qd8+ il Bianco finisce per guadagnare la donna.",
   "en": "The knight strikes on f7 with check: after ...Qxf7 Qd8+ White ends up winning the queen."
  }
 ],
 "Queen's Gambit": [
  {
   "game": 0,
   "ply": 46,
   "fen": "3r2k1/1b3ppp/pb2p3/1p2P3/1P2BPnP/P1r5/1B2Q2P/R4R1K b - - 0 23",
   "white": false,
   "good": [
    "d8d2"
   ],
   "san": "Rd2",
   "it": "Anche la seconda torre si offre: la donna bianca è trascinata via e l'alfiere in b7 entra in gioco. Il Bianco non può difendere tutto.",
   "en": "The second rook is offered too: the white queen is dragged away and the b7 bishop joins in. White cannot defend everything."
  },
  {
   "game": 0,
   "ply": 48,
   "fen": "6k1/1b3ppp/pb2p3/1p2P3/1P2BPnP/P1r5/1B1Q3P/R4R1K b - - 0 24",
   "white": false,
   "good": [
    "b7e4"
   ],
   "san": "Bxe4+",
   "it": "L'alfiere dà scacco in e4 e apre la strada al matto, che arriva con la torre in h3.",
   "en": "The bishop checks on e4 and clears the way to mate, which arrives with the rook coming to h3."
  },
  {
   "game": 2,
   "ply": 36,
   "fen": "2rq1rk1/pb3ppN/4p3/1p2n3/3b1PB1/P1N5/1PQ3PP/R1B2R1K b - - 1 18",
   "white": false,
   "good": [
    "e5g4"
   ],
   "san": "Nxg4",
   "it": "Il cavallo elimina l'alfiere in g4 e punta verso f2 e h2: l'attacco sul re bianco diventa molto forte.",
   "en": "The knight removes the bishop on g4 and eyes f2 and h2: the attack on the white king becomes very strong."
  }
 ],
 "French Defense": [
  {
   "game": 1,
   "ply": 40,
   "fen": "4r1k1/pp4pp/4pr2/3R3Q/3n4/2q4B/P1P2PPP/5RK1 b - - 2 20",
   "white": false,
   "good": [
    "e8f8"
   ],
   "san": "Ref8",
   "it": "Il Nero raddoppia le torri sulla colonna f: la pressione su f2 costringe il Bianco a cedere materiale.",
   "en": "Black doubles rooks on the f-file: the pressure on f2 forces White to give up material."
  }
 ],
 "London System": [
  {
   "game": 0,
   "ply": 87,
   "fen": "6r1/R1Q3pk/5pNp/3P3P/8/2P5/p4PPK/1bq5 w - - 4 44",
   "white": true,
   "good": [
    "c7f7"
   ],
   "san": "Qf7",
   "it": "La donna arriva in f7 e attacca la torre g8 con il re nero stretto in un angolo: anche se il pedone a2 promuove, il Bianco resta molto avanti.",
   "en": "The queen arrives on f7, hitting the g8 rook with the black king boxed in: even if the a2 pawn queens, White is far ahead."
  },
  {
   "game": 1,
   "ply": 31,
   "fen": "r4rk1/pp1b1pp1/2n1p3/3p3Q/2q1N3/2P1P3/PP3PPP/R3K2R w KQ - 4 16",
   "white": true,
   "good": [
    "e4g5"
   ],
   "san": "Ng5",
   "it": "Il cavallo va in g5 e, insieme alla donna, minaccia h7 e f7: il Nero non può difendere tutto.",
   "en": "The knight jumps to g5 and, with the queen, threatens h7 and f7: Black cannot cover everything."
  },
  {
   "game": 1,
   "ply": 57,
   "fen": "r2r3Q/pp2k1p1/8/1b1pp1N1/4P3/2P5/1q3PPP/3RK2R w K - 6 29",
   "white": true,
   "good": [
    "h8g7"
   ],
   "san": "Qxg7+",
   "it": "La donna prende in g7 con scacco: il re nero è spinto al centro e il Bianco continua l'attacco con Rxd5+.",
   "en": "The queen takes on g7 with check: the black king is driven into the centre and the attack goes on with Rxd5+."
  }
 ],
 "King's Indian Defense": [
  {
   "game": 2,
   "ply": 55,
   "fen": "5rnk/pp2q1bp/3Q4/6P1/4p1NP/2r1B3/P3B3/2KR2R1 w - - 0 28",
   "white": true,
   "good": [
    "c1b1"
   ],
   "san": "Kb1",
   "it": "La difesa giusta: il re lascia la zona pericolosa andando in b1 e il Bianco resta nettamente meglio. Con Kb2 seguirebbe ...Rd3+.",
   "en": "The right defence: the king slips to b1, out of danger, and White stays clearly better. After Kb2 comes ...Rd3+."
  }
 ],
 "Slav Defense": [
  {
   "game": 1,
   "ply": 43,
   "fen": "r1b2rk1/1p2b1pp/1Pp2n2/p1P1p1q1/2NPp3/4P1P1/P2BQ1BP/R4RK1 w - - 0 22",
   "white": true,
   "good": [
    "c4e5"
   ],
   "san": "Nxe5",
   "it": "Il cavallo prende il pedone in e5 appena avanzato: il Nero non ha un modo comodo di riprenderlo.",
   "en": "The knight takes the freshly advanced e5 pawn: Black has no comfortable way to win it back."
  }
 ],
 "Nimzo-Indian Defense": [
  {
   "game": 0,
   "ply": 91,
   "fen": "8/5kPp/1n3N1B/4n3/p7/P1r4P/8/4K3 w - - 0 46",
   "white": true,
   "good": [
    "g7g8q"
   ],
   "san": "g8=Q+",
   "it": "Promozione a donna con scacco. Attenzione: con la torre (g8=R) il Nero finirebbe per stare molto meglio.",
   "en": "Queen promotion with check. Careful: promoting to a rook (g8=R) would leave Black much better."
  },
  {
   "game": 1,
   "ply": 55,
   "fen": "r1r3k1/p4qpp/Q3bp2/P3p3/n1p1P3/2P1B1P1/5P1P/1R2RBK1 w - - 1 28",
   "white": true,
   "good": [
    "b1b7"
   ],
   "san": "Rb7",
   "it": "La torre entra in b7 e attacca la donna: i pezzi neri restano passivi e il Bianco penetra.",
   "en": "The rook enters on b7 and hits the queen: Black's pieces are left passive while White breaks through."
  }
 ],
 "Grünfeld Defense": [
  {
   "game": 1,
   "ply": 57,
   "fen": "r5k1/4pp1p/1R4p1/2Pr4/N3R3/pPn3BP/Pb3PP1/6K1 w - - 5 29",
   "white": true,
   "good": [
    "a4c3"
   ],
   "san": "Nxc3",
   "it": "Il cavallo elimina il pedone passato in c3: tolto il suo pezzo più pericoloso, il Nero non ha più compenso.",
   "en": "The knight removes the passed pawn on c3: with it gone, Black's compensation disappears."
  }
 ],
 "King's Gambit": [
  {
   "game": 0,
   "ply": 27,
   "fen": "rnb1kb1r/p2p1ppp/5n2/1p3NqP/4PpP1/3P4/PPP5/RNBQ1KR1 w kq - 1 14",
   "white": true,
   "good": [
    "d1f3"
   ],
   "san": "Qf3",
   "it": "La donna va in f3 e prepara Bxf4 contro la donna nera, che ha poche case: il Nero deve cedere materiale per salvarla.",
   "en": "The queen goes to f3, preparing Bxf4 against the black queen, which is short of squares: Black must give up material to save it."
  },
  {
   "game": 0,
   "ply": 45,
   "fen": "r1bk3r/p2p1pNp/n2B1n2/1p1NP2P/6P1/3P4/P1P1K3/q5b1 w - - 0 23",
   "white": true,
   "good": [
    "d6e7"
   ],
   "san": "Be7#",
   "it": "Matto dell'«Immortale»: Anderssen ha sacrificato un alfiere, entrambe le torri e la donna, e gli bastano i tre pezzi leggeri.",
   "en": "The mate of the Immortal Game: Anderssen has given up a bishop, both rooks and the queen, and three minor pieces are enough."
  },
  {
   "game": 1,
   "ply": 64,
   "fen": "8/pp2R2p/4Nkb1/3P1p2/1B5p/8/PP1rr2P/5R1K b - - 2 32",
   "white": false,
   "good": [
    "e2h2"
   ],
   "san": "Rxh2+",
   "it": "La torre prende in h2 con scacco: dopo Kg1 segue Rdg2 matto.",
   "en": "The rook takes on h2 with check: after Kg1 comes Rdg2 mate."
  }
 ],
 "Pirc Defense": [
  {
   "game": 0,
   "ply": 75,
   "fen": "7r/3r1p1p/6p1/1p6/2q5/5PP1/1Q5P/1K1k1B2 w - - 0 38",
   "white": true,
   "good": [
    "f1c4"
   ],
   "san": "Bxc4",
   "it": "L'alfiere prende in c4: dopo ...bxc4 la donna incassa la torre in h8 e il Bianco resta meglio.",
   "en": "The bishop takes on c4: after ...bxc4 the queen collects the rook on h8 and White stays on top."
  },
  {
   "game": 1,
   "ply": 53,
   "fen": "q4r2/1b2ppkp/5np1/1ppnQ3/r7/2PB1NNP/1P3PP1/3RR1K1 w - - 0 27",
   "white": true,
   "good": [
    "d3b5"
   ],
   "san": "Bxb5",
   "it": "L'alfiere prende il pedone in b5 e attacca subito la torre in a4: il Bianco guadagna materiale.",
   "en": "The bishop takes the b5 pawn and at once attacks the a4 rook: White wins material."
  }
 ],
 "Vienna Game": [
  {
   "game": 1,
   "ply": 35,
   "fen": "r3k2r/pppbb2p/5p1p/3P4/4N1q1/3B1NP1/PPP3K1/R3Q3 w kq - 0 18",
   "white": true,
   "good": [
    "e4f6"
   ],
   "san": "Nxf6+",
   "it": "Forchetta di cavallo: scacco al re e attacco alla donna in g4, che il Bianco incassa alla mossa dopo.",
   "en": "A knight fork: check to the king and an attack on the g4 queen, which White collects next move."
  }
 ],
 "Philidor Defense": [
  {
   "game": 0,
   "ply": 19,
   "fen": "rn2kb1r/p3qppp/2p2n2/1p2p1B1/2B1P3/1QN5/PPP2PPP/R3K2R w KQkq - 0 10",
   "white": true,
   "good": [
    "c3b5"
   ],
   "san": "Nxb5",
   "it": "Morphy sacrifica il cavallo per aprire le linee verso il re nero rimasto al centro.",
   "en": "Morphy gives up the knight to open lines against the black king, still in the centre."
  },
  {
   "game": 0,
   "ply": 27,
   "fen": "4kb1r/p2rqppp/5n2/1B2p1B1/4P3/1Q6/PPP2PPP/2K4R w k - 0 14",
   "white": true,
   "good": [
    "h1d1"
   ],
   "san": "Rd1",
   "it": "La torre arriva sulla colonna d contro la torre inchiodata in d7: la pressione diventa insostenibile.",
   "en": "The rook comes to the d-file against the pinned rook on d7: the pressure becomes too much."
  },
  {
   "game": 0,
   "ply": 33,
   "fen": "1n2kb1r/p4ppp/4q3/4p1B1/4P3/8/PPP2PPP/2KR4 w k - 0 17",
   "white": true,
   "good": [
    "d1d8"
   ],
   "san": "Rd8#",
   "it": "Matto: la torre dà scacco in d8, difesa dall'alfiere in g5. È il finale della «partita dell'Opera».",
   "en": "Mate: the rook checks on d8, protected by the bishop on g5. The finish of the Opera Game."
  }
 ],
 "Four Knights Game": [
  {
   "game": 0,
   "ply": 70,
   "fen": "8/p4bpk/7p/3rP3/3N4/PPQR1P2/6KP/4q3 b - - 0 35",
   "white": false,
   "good": [
    "e1c3"
   ],
   "san": "Qxc3",
   "it": "Il Nero cambia le donne al momento giusto: dopo Rxc3 Rxd4 resta con un pezzo in più nel finale.",
   "en": "Black trades queens at the right moment: after Rxc3 Rxd4 the ending leaves Black a piece up."
  }
 ],
 "Alekhine Defense": [
  {
   "game": 0,
   "ply": 60,
   "fen": "r3r1k1/1p1n1pb1/3Pp1pp/2pb4/p4PPB/2QN3P/1PP4K/3RR3 b - - 0 30",
   "white": false,
   "good": [
    "g7c3"
   ],
   "san": "Bxc3",
   "it": "L'alfiere elimina il cavallo: dopo bxc3 il Nero blocca l'attacco con ...f6 e può occuparsi del pedone d6.",
   "en": "The bishop removes the knight: after bxc3 Black shuts down the attack with ...f6 and can deal with the d6 pawn."
  },
  {
   "game": 0,
   "ply": 70,
   "fen": "r3r3/1p1n1k2/3Pp1p1/2pbNpP1/p7/2P3BP/2P4K/3RR3 b - - 3 35",
   "white": false,
   "good": [
    "d7e5"
   ],
   "san": "Nxe5",
   "it": "Il Nero cambia il cavallo avanzato e poi mette la torre in d8 per fermare il pedone passato d6.",
   "en": "Black trades off the advanced knight and then brings a rook to d8 to stop the passed d6 pawn."
  },
  {
   "game": 0,
   "ply": 96,
   "fen": "r7/3P4/3k1Bp1/1ppbRpP1/8/2r4P/p4K2/3R4 b - - 1 48",
   "white": false,
   "good": [
    "c3c2"
   ],
   "san": "Rc2+",
   "it": "Prima lo scacco intermedio: il re bianco arretra, e solo dopo il Nero si prende il pedone d7.",
   "en": "An in-between check first: the white king is pushed back, and only then does Black take the d7 pawn."
  },
  {
   "game": 0,
   "ply": 140,
   "fen": "5Br1/6P1/8/8/2p2p2/1p6/pK2k3/2R5 b - - 7 70",
   "white": false,
   "good": [
    "f4f3"
   ],
   "san": "f3",
   "it": "Il pedone avanza: se l'alfiere torna a fermarlo, ...f2 lo costringe a sacrificarsi.",
   "en": "The pawn advances: if the bishop rushes back to stop it, ...f2 forces it to give itself up."
  },
  {
   "game": 0,
   "ply": 146,
   "fen": "8/3r4/8/2B5/4R3/1p3p2/pK2k3/8 b - - 2 73",
   "white": false,
   "good": [
    "e2f1"
   ],
   "san": "Kf1",
   "it": "Il re va in f1 per scortare il pedone f: la promozione non si può più fermare.",
   "en": "The king goes to f1 to escort the f-pawn: the promotion can no longer be stopped."
  }
 ],
 "Dutch Defense": [
  {
   "game": 0,
   "ply": 34,
   "fen": "1rb2rk1/p5pp/3qpn2/1pP5/1np2P2/2B2B1N/PPQ3PP/2KR3R b - - 0 17",
   "white": false,
   "good": [
    "b4a2"
   ],
   "san": "Nxa2+",
   "it": "Il cavallo prende in a2 con scacco e poi in c3: la protezione del re bianco viene smontata pezzo per pezzo.",
   "en": "The knight takes on a2 with check and then on c3, stripping the white king of its cover piece by piece."
  }
 ],
 "Queen's Indian Defense": [
  {
   "game": 0,
   "ply": 116,
   "fen": "8/P5n1/2P5/R3pk2/4pp2/7R/2r5/3rBK2 b - - 0 58",
   "white": false,
   "good": [
    "e4e3"
   ],
   "san": "e3",
   "it": "Il pedone avanza e apre la strada al matto contro il re bianco: il pedone a7 è troppo lento.",
   "en": "The pawn advances and opens the way to mating the white king: the a7 pawn is too slow."
  }
 ],
 "Semi-Slav Defense": [
  {
   "game": 1,
   "ply": 68,
   "fen": "8/1R3p1p/4pk2/8/PP3pn1/8/5PPP/2r2BK1 b - - 2 34",
   "white": false,
   "good": [
    "g4e3"
   ],
   "san": "Ne3",
   "it": "Il cavallo si sacrifica in e3: dopo fxe3 fxe3 il pedone passato non si ferma più senza perdere materiale.",
   "en": "The knight is offered on e3: after fxe3 fxe3 the passed pawn cannot be stopped without losing material."
  }
 ],
 "Catalan Opening": [
  {
   "game": 1,
   "ply": 51,
   "fen": "3r1rk1/q7/n2Npp1Q/p3P3/pn6/6P1/1P3PbP/2RR2K1 w - - 0 26",
   "white": true,
   "good": [
    "e5f6"
   ],
   "san": "exf6",
   "it": "Il pedone prende in f6 e minaccia matto in g7: il Nero deve cedere molto materiale.",
   "en": "The pawn takes on f6 and threatens mate on g7: Black has to give up a lot of material."
  }
 ],
 "Scandinavian Defense": [
  {
   "game": 0,
   "ply": 15,
   "fen": "rn1qkb1r/ppp2ppp/4pn2/8/2B5/2N2Q1P/PPPP1PP1/R1B1K2R w KQkq - 0 8",
   "white": true,
   "good": [
    "f3b7"
   ],
   "san": "Qxb7",
   "it": "La donna prende in b7, un pedone senza difesa; dopo Nbd7 il cavallo salta in b5 e preme su c7.",
   "en": "The queen takes on b7, an undefended pawn; after Nbd7 the knight jumps to b5 and presses on c7."
  }
 ],
 "Benoni Defense": [
  {
   "game": 0,
   "ply": 82,
   "fen": "6k1/5p2/3p4/1p1P1b1p/1PpQ2p1/1q4P1/4KP1P/2B5 b - - 13 41",
   "white": false,
   "good": [
    "f5d3"
   ],
   "san": "Bd3+",
   "it": "Lo scacco d’alfiere in d3 apre la strada alla donna: dopo Ke1 segue Qxb4+ e il Nero raccoglie pedoni con l’attacco. Il Bianco abbandonò.",
   "en": "The bishop check on d3 opens the way for the queen: after Ke1 comes Qxb4+ and Black collects pawns with an attack. White resigned."
  }
 ],
 "Réti Opening": [
  {
   "game": 0,
   "ply": 57,
   "fen": "1rq3k1/1p2rp2/2n1p1pb/pRN4p/P1PpQ3/3P2PP/5PB1/1R4K1 w - - 4 29",
   "white": true,
   "good": [
    "e4c6"
   ],
   "san": "Qxc6",
   "it": "La donna prende il cavallo in c6: se bxc6, la torre in b5 cattura in b8 e l’altra torre la sostiene, così il Bianco resta con un pezzo in più.",
   "en": "The queen takes the knight on c6: if bxc6, the b5 rook captures on b8 with the other rook behind it, leaving White a piece up."
  }
 ],
 "Scotch Game": [
  {
   "game": 1,
   "ply": 193,
   "fen": "3K4/5k2/6p1/5bPn/8/2B1R3/8/8 w - - 65 97",
   "white": true,
   "good": [
    "e3e7"
   ],
   "san": "Re7+",
   "it": "Lo scacco spinge il re nero in f8 e poi l’alfiere va in e5: il Bianco coordina torre e alfiere contro il re e i pezzi neri.",
   "en": "The check pushes the black king to f8 and then the bishop goes to e5: White coordinates rook and bishop against the king and the black pieces."
  }
 ],
 "English Opening": [
  {
   "game": 0,
   "ply": 45,
   "fen": "1r1qr1k1/1pp2pp1/1nn3bp/1N4b1/p1PPp3/P3B1PP/1PQ1NPBK/3RR3 w - - 2 23",
   "white": true,
   "good": [
    "e2f4"
   ],
   "san": "Nf4",
   "it": "Il cavallo in f4 attacca l’alfiere g6: dopo gli scambi su f4 il Bianco ha la coppia degli alfieri e può spingere d5.",
   "en": "The knight on f4 attacks the g6 bishop: after the trades on f4 White has the bishop pair and can push d5."
  },
  {
   "game": 2,
   "ply": 100,
   "fen": "8/6pk/5p1p/2B1n3/4P3/6P1/bR1KP2P/8 b - - 0 50",
   "white": false,
   "good": [
    "e5c4"
   ],
   "san": "Nc4+",
   "it": "Il cavallo dà scacco in c4 e attacca anche la torre in b2: la torre si cambia con il cavallo e la posizione è patta.",
   "en": "The knight checks from c4 and also hits the rook on b2: the rook is traded for the knight and the position is drawn."
  }
 ],
 "Modern Defense": [
  {
   "game": 0,
   "ply": 46,
   "fen": "6k1/2pB1pBp/3p2p1/3Pp2P/8/5N2/2PQ1PPK/rq6 b - - 0 23",
   "white": false,
   "good": [
    "b1h1"
   ],
   "san": "Qh1+",
   "it": "Prima di riprendere l’alfiere in g7 il Nero dà scacco in h1: il re è costretto in g3 e la presa in g7 arriva senza concedere h6 con scacco.",
   "en": "Before recapturing the bishop on g7 Black checks on h1: the king is forced to g3 and the capture on g7 follows without allowing h6 with check."
  }
 ],
 "Bogo-Indian Defense": [
  {
   "game": 0,
   "ply": 45,
   "fen": "1r4k1/q3bppp/1N2pn2/2p5/3P4/5BP1/r3PP1P/1QRR2K1 w - - 3 23",
   "white": true,
   "good": [
    "d4c5"
   ],
   "san": "dxc5",
   "it": "L’unica mossa che tiene: il Bianco libera la tensione con dxc5 e resta in equilibrio; le alternative lasciavano il Nero in netto vantaggio.",
   "en": "The only move that holds: White releases the tension with dxc5 and keeps the balance; the alternatives left Black clearly better."
  }
 ],
 "Petrov's Defense": [
  {
   "game": 1,
   "ply": 18,
   "fen": "r1b1kb1r/ppp2ppp/3p4/3N4/4n3/8/PPPPnPPP/RNB1KB1R b KQkq - 1 9",
   "white": false,
   "good": [
    "e2d4"
   ],
   "san": "Nd4",
   "it": "Il cavallo arretrato in e2 deve trovare una casa: solo d4 mantiene l’equilibrio; mosse come c6 lasciano il Bianco in forte vantaggio per il salto in c7.",
   "en": "The knight on e2 needs a square: only d4 keeps the balance; moves such as c6 leave White much better thanks to the jump to c7."
  }
 ]
};
