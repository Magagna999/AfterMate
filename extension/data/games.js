// Partite celebri, GENERATE da scripts/build-games.mjs. Mosse e dati di base da Wikipedia (en.wikipedia.org, licenza CC BY-SA 4.0:
// qui sono usati solo fatti come le mosse; il testo «why» è una sintesi nostra). Verificate (legalità, numerazione, diagrammi) e analizzate con Stockfish.
// level: 1 ≤ 50 semi-mosse, 2 ≤ 90, 3 oltre (stima dalla lunghezza). evals = valutazione in pedoni (Bianco) per ogni posizione.
export const GAMES = [
 {
  "id": "immortal",
  "white": "Adolf Anderssen",
  "black": "Lionel Kieseritzky",
  "event": {
   "it": "Partita amichevole durante il torneo di Londra 1851",
   "en": "Friendly game during the London 1851 tournament"
  },
  "year": 1851,
  "result": "1-0",
  "opening": "King's Gambit Accepted: Bishop's Gambit, Bryan Countergambit",
  "eco": "C33",
  "level": 1,
  "plies": 45,
  "mate": true,
  "source": "https://en.wikipedia.org/wiki/Immortal_Game",
  "why": {
   "it": "Anderssen vince sacrificando tutti i pezzi pesanti e dando matto con i soli pezzi minori. Il finale con il matto in e7 è la versione più riprodotta.",
   "en": "Anderssen wins by sacrificing all his major pieces and mating with minor pieces alone. The finish with mate on e7 is the version most often reproduced."
  },
  "moves": "e4 e5 f4 exf4 Bc4 Qh4+ Kf1 b5 Bxb5 Nf6 Nf3 Qh6 d3 Nh5 Nh4 Qg5 Nf5 c6 g4 Nf6 Rg1 cxb5 h4 Qg6 h5 Qg5 Qf3 Ng8 Bxf4 Qf6 Nc3 Bc5 Nd5 Qxb2 Bd6 Bxg1 e5 Qxa1+ Ke2 Na6 Nxg7+ Kd8 Qf6+ Nxf6 Be7#",
  "evals": [
   0.4,
   0.3,
   0.3,
   -0.5,
   -0.7,
   -0.4,
   -0.3,
   -0.3,
   0.3,
   0.3,
   0.3,
   0.3,
   0.4,
   -0.3,
   0.5,
   -0.7,
   -0.3,
   -0.4,
   -0.2,
   -1,
   -0.2,
   -0.2,
   1.7,
   1.7,
   1.6,
   1.9,
   2.3,
   2.2,
   2.9,
   2.6,
   2.9,
   2.7,
   4.3,
   3.3,
   3.1,
   0,
   2.2,
   0.2,
   0.8,
   0.4,
   10,
   10,
   10,
   10,
   10,
   10
  ],
  "moments": [
   {
    "ply": 35,
    "san": "Bd6",
    "swing": -3.1,
    "before": 3.1,
    "after": 0
   },
   {
    "ply": 36,
    "san": "Bxg1",
    "swing": -2.2,
    "before": 0,
    "after": 2.2
   },
   {
    "ply": 37,
    "san": "e5",
    "swing": -2,
    "before": 2.2,
    "after": 0.2
   },
   {
    "ply": 40,
    "san": "Na6",
    "swing": -9.6,
    "before": 0.4,
    "after": 10
   }
  ],
  "quiz": [
   {
    "ply": 17,
    "fen": "rnb1kb1r/p1pp1ppp/8/1B4qn/4Pp1N/3P4/PPP3PP/RNBQ1K1R w kq - 3 9",
    "good": [
     "h4f5"
    ],
    "san": "Nf5"
   },
   {
    "ply": 25,
    "fen": "rnb1kb1r/p2p1ppp/5nq1/1p3N2/4PpPP/3P4/PPP5/RNBQ1KR1 w kq - 1 13",
    "good": [
     "h4h5"
    ],
    "san": "h5"
   },
   {
    "ply": 41,
    "fen": "r1b1k1nr/p2p1ppp/n2B4/1p1NPN1P/6P1/3P1Q2/P1P1K3/q5b1 w kq - 2 21",
    "good": [
     "f5g7"
    ],
    "san": "Nxg7+"
   },
   {
    "ply": 45,
    "fen": "r1bk3r/p2p1pNp/n2B1n2/1p1NP2P/6P1/3P4/P1P1K3/q5b1 w - - 0 23",
    "good": [
     "d6e7"
    ],
    "san": "Be7#"
   }
  ]
 },
 {
  "id": "evergreen",
  "white": "Adolf Anderssen",
  "black": "Jean Dufresne",
  "event": {
   "it": "Partita probabilmente amichevole",
   "en": "Probably an offhand game"
  },
  "year": 1852,
  "result": "1-0",
  "opening": "Italian Game: Evans Gambit, Dufresne Defense",
  "eco": "C52",
  "level": 1,
  "plies": 47,
  "mate": true,
  "source": "https://en.wikipedia.org/wiki/Evergreen_Game",
  "why": {
   "it": "Una celebre vittoria di Anderssen contro Dufresne. Anderssen era considerato il miglior giocatore del mondo dopo aver vinto il torneo di Londra 1851.",
   "en": "A famous win by Anderssen against Dufresne. Anderssen was widely considered the best player in the world after winning the London 1851 tournament."
  },
  "moves": "e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 exd4 O-O d3 Qb3 Qf6 e5 Qg6 Re1 Nge7 Ba3 b5 Qxb5 Rb8 Qa4 Bb6 Nbd2 Bb7 Ne4 Qf5 Bxd3 Qh5 Nf6+ gxf6 exf6 Rg8 Rad1 Qxf3 Rxe7+ Nxe7 Qxd7+ Kxd7 Bf5+ Ke8 Bd7+ Kf8 Bxe7#",
  "evals": [
   0.4,
   0.4,
   0.4,
   0.4,
   0.4,
   0.2,
   0.2,
   -0.1,
   -0.1,
   -0.1,
   -0.1,
   0,
   0.1,
   -0.3,
   0.3,
   0.3,
   0.3,
   0.3,
   0.3,
   -0.1,
   0,
   -0.7,
   0.7,
   0.6,
   0.5,
   0.9,
   1.2,
   0.9,
   1.6,
   1.3,
   4.4,
   4.7,
   5.5,
   0.7,
   0.6,
   0.6,
   0.7,
   0,
   4.3,
   2.6,
   10,
   10,
   10,
   10,
   10,
   10,
   10,
   10
  ],
  "moments": [
   {
    "ply": 30,
    "san": "Qf5",
    "swing": -3.1,
    "before": 1.3,
    "after": 4.4
   },
   {
    "ply": 33,
    "san": "Nf6+",
    "swing": -4.8,
    "before": 5.5,
    "after": 0.7
   },
   {
    "ply": 38,
    "san": "Qxf3",
    "swing": -4.3,
    "before": 0,
    "after": 4.3
   },
   {
    "ply": 40,
    "san": "Nxe7",
    "swing": -7.4,
    "before": 2.6,
    "after": 10
   }
  ],
  "quiz": [
   {
    "ply": 41,
    "fen": "1r2k1r1/pbppnp1p/1b3P2/8/Q7/B1PB1q2/P4PPP/3R2K1 w - - 0 21",
    "good": [
     "a4d7"
    ],
    "san": "Qxd7+"
   },
   {
    "ply": 43,
    "fen": "1r4r1/pbpknp1p/1b3P2/8/8/B1PB1q2/P4PPP/3R2K1 w - - 0 22",
    "good": [
     "d3f5"
    ],
    "san": "Bf5+"
   },
   {
    "ply": 45,
    "fen": "1r2k1r1/pbp1np1p/1b3P2/5B2/8/B1P2q2/P4PPP/3R2K1 w - - 2 23",
    "good": [
     "f5d7"
    ],
    "san": "Bd7+"
   },
   {
    "ply": 47,
    "fen": "1r3kr1/pbpBnp1p/1b3P2/8/8/B1P2q2/P4PPP/3R2K1 w - - 4 24",
    "good": [
     "a3e7"
    ],
    "san": "Bxe7#"
   }
  ]
 },
 {
  "id": "century",
  "white": "Donald Byrne",
  "black": "Bobby Fischer",
  "event": {
   "it": "Rosenwald Memorial Tournament, Marshall Chess Club, New York (17 ottobre 1956)",
   "en": "Rosenwald Memorial Tournament, Marshall Chess Club, New York (17 October 1956)"
  },
  "year": 1956,
  "result": "0-1",
  "opening": "Zukertort Opening",
  "eco": "A05",
  "level": 2,
  "plies": 82,
  "mate": true,
  "source": "https://en.wikipedia.org/wiki/Game_of_the_Century_(chess)",
  "why": {
   "it": "Fischer, tredicenne, batte Donald Byrne. Hans Kmoch la chiamò «la partita del secolo»: un capolavoro di combinazioni di un ragazzo contro un avversario temibile.",
   "en": "Fischer, aged 13, beats Donald Byrne. Hans Kmoch called it “The Game of the Century”: a masterpiece of combination play by a boy against a formidable opponent."
  },
  "moves": "Nf3 Nf6 c4 g6 Nc3 Bg7 d4 O-O Bf4 d5 Qb3 dxc4 Qxc4 c6 e4 Nbd7 Rd1 Nb6 Qc5 Bg4 Bg5 Na4 Qa3 Nxc3 bxc3 Nxe4 Bxe7 Qb6 Bc4 Nxc3 Bc5 Rfe8+ Kf1 Be6 Bxb6 Bxc4+ Kg1 Ne2+ Kf1 Nxd4+ Kg1 Ne2+ Kf1 Nc3+ Kg1 axb6 Qb4 Ra4 Qxb6 Nxd1 h3 Rxa2 Kh2 Nxf2 Re1 Rxe1 Qd8+ Bf8 Nxe1 Bd5 Nf3 Ne4 Qb8 b5 h4 h5 Ne5 Kg7 Kg1 Bc5+ Kf1 Ng3+ Ke1 Bb4+ Kd1 Bb3+ Kc1 Ne2+ Kb1 Nc3+ Kc1 Rc2#",
  "evals": [
   0.3,
   0.2,
   0.2,
   0.2,
   0.4,
   0.4,
   0.5,
   0.3,
   0.4,
   0.2,
   0,
   -0.1,
   0.1,
   0.1,
   0.2,
   0.2,
   0.6,
   0.7,
   0.7,
   0.3,
   0.3,
   -1.7,
   -2.2,
   -2.6,
   -2.8,
   -2.4,
   -2.4,
   -2.9,
   -2.4,
   -2.4,
   -2.2,
   -2.2,
   -2.3,
   -2.4,
   -2.5,
   -5.8,
   -6.1,
   -5.9,
   -6.5,
   -6.6,
   -6.6,
   -7.2,
   -6.8,
   -7.2,
   -7.5,
   -7.3,
   -7,
   -7.1,
   -6.4,
   -6.9,
   -6.7,
   -7.2,
   -6.9,
   -7.5,
   -7.4,
   -7.5,
   -8,
   -8.1,
   -8.2,
   -8.1,
   -8.2,
   -8.4,
   -8.3,
   -8.5,
   -8.2,
   -8.7,
   -9.1,
   -10,
   -10,
   -10,
   -10,
   -10,
   -10,
   -10,
   -10,
   -10,
   -10,
   -10,
   -10,
   -10,
   -10,
   -10,
   -10
  ],
  "moments": [
   {
    "ply": 21,
    "san": "Bg5",
    "swing": -2,
    "before": 0.3,
    "after": -1.7
   },
   {
    "ply": 35,
    "san": "Bxb6",
    "swing": -3.3,
    "before": -2.5,
    "after": -5.8
   }
  ],
  "quiz": [
   {
    "ply": 24,
    "fen": "r2q1rk1/pp2ppbp/2p2np1/6B1/n2PP1b1/Q1N2N2/PP3PPP/3RKB1R b K - 8 12",
    "good": [
     "a4c3"
    ],
    "san": "Nxc3"
   },
   {
    "ply": 34,
    "fen": "r3r1k1/pp3pbp/1qp3p1/2B5/2BP2b1/Q1n2N2/P4PPP/3R1K1R b - - 3 17",
    "good": [
     "g4e6"
    ],
    "san": "Be6"
   },
   {
    "ply": 36,
    "fen": "r3r1k1/pp3pbp/1Bp1b1p1/8/2BP4/Q1n2N2/P4PPP/3R1K1R b - - 0 18",
    "good": [
     "e6c4"
    ],
    "san": "Bxc4+"
   },
   {
    "ply": 38,
    "fen": "r3r1k1/pp3pbp/1Bp3p1/8/2bP4/Q1n2N2/P4PPP/3R2KR b - - 1 19",
    "good": [
     "c3e2"
    ],
    "san": "Ne2+"
   }
  ]
 },
 {
  "id": "kasparov-immortal",
  "white": "Garry Kasparov",
  "black": "Veselin Topalov",
  "event": {
   "it": "Torneo Hoogovens, Wijk aan Zee",
   "en": "Hoogovens tournament, Wijk aan Zee"
  },
  "year": 1999,
  "result": "1-0",
  "opening": "Pirc Defense",
  "eco": "B07",
  "level": 2,
  "plies": 87,
  "mate": false,
  "source": "https://en.wikipedia.org/wiki/Kasparov's_Immortal",
  "why": {
   "it": "Considerato uno dei capolavori di Kasparov; Topalov abbandona dopo una lunga serie di sacrifici e di attacco al re.",
   "en": "Regarded as one of Kasparov’s masterpieces; Topalov resigned after a long series of sacrifices and a king hunt."
  },
  "moves": "e4 d6 d4 Nf6 Nc3 g6 Be3 Bg7 Qd2 c6 f3 b5 Nge2 Nbd7 Bh6 Bxh6 Qxh6 Bb7 a3 e5 O-O-O Qe7 Kb1 a6 Nc1 O-O-O Nb3 exd4 Rxd4 c5 Rd1 Nb6 g3 Kb8 Na5 Ba8 Bh3 d5 Qf4+ Ka7 Rhe1 d4 Nd5 Nbxd5 exd5 Qd6 Rxd4 cxd4 Re7+ Kb6 Qxd4+ Kxa5 b4+ Ka4 Qc3 Qxd5 Ra7 Bb7 Rxb7 Qc4 Qxf6 Kxa3 Qxa6+ Kxb4 c3+ Kxc3 Qa1+ Kd2 Qb2+ Kd1 Bf1 Rd2 Rd7 Rxd7 Bxc4 bxc4 Qxh8 Rd3 Qa8 c3 Qa4+ Ke1 f4 f5 Kc1 Rd2 Qa7",
  "evals": [
   0.3,
   0.3,
   0.4,
   0.4,
   0.5,
   0.4,
   0.6,
   0.5,
   0.6,
   0.6,
   0.7,
   0.4,
   0.4,
   0.2,
   0.3,
   0.3,
   0.3,
   0.3,
   0.6,
   0.3,
   0.7,
   0.3,
   0.4,
   0.3,
   0.5,
   0,
   0.5,
   0.1,
   0.2,
   0.2,
   0.3,
   0.2,
   0.3,
   0.1,
   0.3,
   -0.1,
   -0.2,
   -0.6,
   -0.5,
   -0.5,
   -0.6,
   -0.6,
   -0.5,
   -0.8,
   -0.8,
   -0.8,
   -0.7,
   -1.5,
   -1.6,
   0,
   0.2,
   0.5,
   0.6,
   0.6,
   0.6,
   0.2,
   0.2,
   0.2,
   0.1,
   0.1,
   0.4,
   0.4,
   0.7,
   0.8,
   0.7,
   -0.1,
   -0.1,
   -0.1,
   -0.1,
   -0.1,
   -0.1,
   -0.1,
   3.2,
   3.2,
   3.1,
   3,
   3.1,
   3.1,
   3.4,
   3.6,
   3.6,
   3.7,
   4.1,
   3.8,
   4.2,
   4.5,
   4.5,
   4.1
  ],
  "moments": [
   {
    "ply": 49,
    "san": "Re7+",
    "swing": 1.6,
    "before": -1.6,
    "after": 0
   },
   {
    "ply": 72,
    "san": "Rd2",
    "swing": -3.3,
    "before": -0.1,
    "after": 3.2
   }
  ],
  "quiz": [
   {
    "ply": 17,
    "fen": "r1bqk2r/p2npp1p/2pp1npb/1p6/3PP3/2N2P2/PPPQN1PP/R3KB1R w KQkq - 0 9",
    "good": [
     "d2h6"
    ],
    "san": "Qxh6"
   },
   {
    "ply": 69,
    "fen": "3r3r/1R3p1p/6p1/1p6/2q5/5PPB/3k3P/QK6 w - - 2 35",
    "good": [
     "a1b2"
    ],
    "san": "Qb2+"
   },
   {
    "ply": 71,
    "fen": "3r3r/1R3p1p/6p1/1p6/2q5/5PPB/1Q5P/1K1k4 w - - 4 36",
    "good": [
     "h3f1"
    ],
    "san": "Bf1"
   },
   {
    "ply": 75,
    "fen": "7r/3r1p1p/6p1/1p6/2q5/5PP1/1Q5P/1K1k1B2 w - - 0 38",
    "good": [
     "f1c4"
    ],
    "san": "Bxc4"
   }
  ]
 },
 {
  "id": "anand-immortal",
  "white": "Levon Aronian",
  "black": "Viswanathan Anand",
  "event": {
   "it": "Tata Steel Chess Tournament, turno 4",
   "en": "Tata Steel Chess Tournament, round 4"
  },
  "year": 2013,
  "result": "0-1",
  "opening": "Semi-Slav Defense",
  "eco": "D43",
  "level": 1,
  "plies": 46,
  "mate": false,
  "source": "https://en.wikipedia.org/wiki/Anand's_Immortal",
  "why": {
   "it": "Considerata uno dei grandi capolavori di Anand, che batte Aronian con un attacco sul re bianco.",
   "en": "Considered one of Anand’s greatest masterpieces: he beats Aronian with an attack on the white king."
  },
  "moves": "d4 d5 c4 c6 Nf3 Nf6 Nc3 e6 e3 Nbd7 Bd3 dxc4 Bxc4 b5 Bd3 Bd6 O-O O-O Qc2 Bb7 a3 Rc8 Ng5 c5 Nxh7 Ng4 f4 cxd4 exd4 Bc5 Be2 Nde5 Bxg4 Bxd4+ Kh1 Nxg4 Nxf8 f5 Ng6 Qf6 h3 Qxg6 Qe2 Qh5 Qd3 Be3",
  "evals": [
   0.3,
   0.2,
   0.2,
   0.2,
   0.3,
   0.3,
   0.4,
   0.3,
   0.3,
   0.3,
   0.2,
   0.2,
   0.3,
   0.3,
   0.3,
   0.2,
   0.3,
   0.3,
   0.3,
   0.4,
   0.3,
   0.2,
   0.4,
   0.3,
   0.2,
   -0.1,
   0,
   -0.1,
   -0.8,
   -1,
   -0.6,
   -1.8,
   -0.9,
   -1.1,
   -0.6,
   -0.5,
   -0.6,
   -1.8,
   -3,
   -3.5,
   -3.8,
   -4.2,
   -4.5,
   -4.3,
   -3.6,
   -7.8,
   -7.8
  ],
  "moments": [
   {
    "ply": 45,
    "san": "Qd3",
    "swing": -4.2,
    "before": -3.6,
    "after": -7.8
   }
  ],
  "quiz": [
   {
    "ply": 36,
    "fen": "2rq1rk1/pb3ppN/4p3/1p2n3/3b1PB1/P1N5/1PQ3PP/R1B2R1K b - - 1 18",
    "good": [
     "e5g4"
    ],
    "san": "Nxg4"
   },
   {
    "ply": 38,
    "fen": "2rq1Nk1/pb3pp1/4p3/1p6/3b1Pn1/P1N5/1PQ3PP/R1B2R1K b - - 0 19",
    "good": [
     "f7f5"
    ],
    "san": "f5"
   },
   {
    "ply": 40,
    "fen": "2rq2k1/pb4p1/4p1N1/1p3p2/3b1Pn1/P1N5/1PQ3PP/R1B2R1K b - - 1 20",
    "good": [
     "d8f6"
    ],
    "san": "Qf6"
   },
   {
    "ply": 42,
    "fen": "2r3k1/pb4p1/4pqN1/1p3p2/3b1Pn1/P1N4P/1PQ3P1/R1B2R1K b - - 0 21",
    "good": [
     "f6g6"
    ],
    "san": "Qxg6"
   }
  ]
 },
 {
  "id": "polish-immortal",
  "white": "Glucksberg",
  "black": "Miguel Najdorf",
  "event": {
   "it": "Varsavia (data incerta: le fonti indicano il 1928, il 1930 o il 1935)",
   "en": "Warsaw (date uncertain: sources give 1928, 1930 or 1935)"
  },
  "year": null,
  "result": "0-1",
  "opening": "Dutch Defense: Queen's Knight Variation",
  "eco": "A85",
  "level": 1,
  "plies": 44,
  "mate": true,
  "source": "https://en.wikipedia.org/wiki/Polish_Immortal",
  "why": {
   "it": "Najdorf, col Nero, sacrifica tutti e quattro i pezzi leggeri e vince con un matto.",
   "en": "Najdorf, as Black, sacrifices all four of his minor pieces and wins with a mate."
  },
  "moves": "d4 f5 c4 Nf6 Nc3 e6 Nf3 d5 e3 c6 Bd3 Bd6 O-O O-O Ne2 Nbd7 Ng5 Bxh2+ Kh1 Ng4 f4 Qe8 g3 Qh5 Kg2 Bg1 Nxg1 Qh2+ Kf3 e5 dxe5 Ndxe5+ fxe5 Nxe5+ Kf4 Ng6+ Kf3 f4 exf4 Bg4+ Kxg4 Ne5+ fxe5 h5#",
  "evals": [
   0.3,
   0.2,
   0.5,
   0.5,
   0.4,
   0.4,
   0.4,
   0.4,
   0.8,
   0.4,
   0.4,
   0.4,
   0.4,
   0.4,
   0.5,
   0.4,
   0.5,
   -1.2,
   -1.1,
   -1.7,
   -1.2,
   -1.8,
   -2.2,
   -2.5,
   -2.7,
   -2.6,
   -2.4,
   -4.7,
   -5.5,
   -5.6,
   -5.8,
   -5.8,
   -5.9,
   -6.2,
   -5.8,
   -5.8,
   -6.2,
   -5.9,
   -5.8,
   -6.4,
   -6.7,
   -10,
   -10,
   -10,
   -10
  ],
  "moments": [
   {
    "ply": 17,
    "san": "Ng5",
    "swing": -1.7,
    "before": 0.5,
    "after": -1.2
   },
   {
    "ply": 27,
    "san": "Nxg1",
    "swing": -2.3,
    "before": -2.4,
    "after": -4.7
   },
   {
    "ply": 41,
    "san": "Kxg4",
    "swing": -3.3,
    "before": -6.7,
    "after": -10
   }
  ],
  "quiz": [
   {
    "ply": 30,
    "fen": "r1b2rk1/pp1n2pp/2p1p3/3p1pN1/2PP1Pn1/3BPKP1/PP5q/R1BQ1RN1 b - - 2 15",
    "good": [
     "e6e5"
    ],
    "san": "e5"
   },
   {
    "ply": 40,
    "fen": "r1b2rk1/pp4pp/2p3n1/3p2N1/2P2P2/3B1KP1/PP5q/R1BQ1RN1 b - - 0 20",
    "good": [
     "c8g4"
    ],
    "san": "Bg4+"
   },
   {
    "ply": 42,
    "fen": "r4rk1/pp4pp/2p3n1/3p2N1/2P2PK1/3B2P1/PP5q/R1BQ1RN1 b - - 0 21",
    "good": [
     "g6e5"
    ],
    "san": "Ne5+"
   },
   {
    "ply": 44,
    "fen": "r4rk1/pp4pp/2p5/3pP1N1/2P3K1/3B2P1/PP5q/R1BQ1RN1 b - - 0 22",
    "good": [
     "h7h5"
    ],
    "san": "h5#"
   }
  ]
 },
 {
  "id": "peruvian-immortal",
  "white": "Esteban Canal",
  "black": "N.N.",
  "event": {
   "it": "Simultanea a Budapest",
   "en": "Simultaneous exhibition in Budapest"
  },
  "year": 1934,
  "result": "1-0",
  "opening": "Scandinavian Defense: Main Line",
  "eco": "B01",
  "level": 1,
  "plies": 27,
  "mate": true,
  "source": "https://en.wikipedia.org/wiki/Peruvian_Immortal",
  "why": {
   "it": "In sole 14 mosse Canal sacrifica entrambe le torri e la donna e dà il matto di Boden.",
   "en": "In just 14 moves Canal sacrifices both rooks and his queen and delivers Boden’s mate."
  },
  "moves": "e4 d5 exd5 Qxd5 Nc3 Qa5 d4 c6 Nf3 Bg4 Bf4 e6 h3 Bxf3 Qxf3 Bb4 Be2 Nd7 a3 O-O-O axb4 Qxa1+ Kd2 Qxh1 Qxc6+ bxc6 Ba6#",
  "evals": [
   0.3,
   0.2,
   0.6,
   0.6,
   0.7,
   0.7,
   0.5,
   0.6,
   0.7,
   0.5,
   1,
   0.5,
   0.5,
   0.5,
   0.6,
   0.6,
   0.7,
   0.7,
   0.9,
   0.7,
   1.8,
   0.6,
   3,
   3.8,
   10,
   10,
   10,
   10
  ],
  "moments": [
   {
    "ply": 22,
    "san": "Qxa1+",
    "swing": -2.4,
    "before": 0.6,
    "after": 3
   },
   {
    "ply": 24,
    "san": "Qxh1",
    "swing": -6.2,
    "before": 3.8,
    "after": 10
   }
  ],
  "quiz": [
   {
    "ply": 15,
    "fen": "rn2kbnr/pp3ppp/2p1p3/q7/3P1B2/2N2b1P/PPP2PP1/R2QKB1R w KQkq - 0 8",
    "good": [
     "d1f3"
    ],
    "san": "Qxf3"
   },
   {
    "ply": 23,
    "fen": "2kr2nr/pp1n1ppp/2p1p3/8/1P1P1B2/2N2Q1P/1PP1BPP1/q3K2R w K - 0 12",
    "good": [
     "e1d2"
    ],
    "san": "Kd2"
   },
   {
    "ply": 25,
    "fen": "2kr2nr/pp1n1ppp/2p1p3/8/1P1P1B2/2N2Q1P/1PPKBPP1/7q w - - 0 13",
    "good": [
     "f3c6"
    ],
    "san": "Qxc6+"
   },
   {
    "ply": 27,
    "fen": "2kr2nr/p2n1ppp/2p1p3/8/1P1P1B2/2N4P/1PPKBPP1/7q w - - 0 14",
    "good": [
     "e2a6"
    ],
    "san": "Ba6#"
   }
  ]
 },
 {
  "id": "uruguayan-immortal",
  "white": "B. Molinari",
  "black": "Luis Roux Cabral",
  "event": {
   "it": "Campionato uruguaiano",
   "en": "Uruguayan Championship"
  },
  "year": 1943,
  "result": "0-1",
  "opening": "Indian Defense: Knights Variation",
  "eco": "A46",
  "level": 2,
  "plies": 59,
  "mate": false,
  "source": "https://en.wikipedia.org/wiki/Uruguayan_Immortal",
  "why": {
   "it": "Famosa per la brillante combinazione del Nero (Cabral).",
   "en": "Famous for Black’s (Cabral’s) brilliant combination."
  },
  "moves": "d4 Nf6 Nf3 d5 c4 c6 Nc3 Nbd7 e3 e6 Bd3 dxc4 Bxc4 b5 Bd3 a6 O-O c5 b3 Bb7 Qe2 Qb6 Rd1 Be7 a4 b4 Nb1 Rc8 Nbd2 cxd4 Nc4 Qa7 Nxd4 O-O Bd2 a5 Nb5 Qa8 Nbd6 Bxg2 Nxc8 Rxc8 Re1 Bf3 Qf1 Qd5 e4 Rxc4 bxc4 Qh5 Bf4 Ng4 Be2 Nde5 h3 Bc5 Bg3 Nxf2 Bxf2",
  "evals": [
   0.2,
   0.1,
   0.1,
   0.1,
   0.1,
   0.1,
   0.2,
   0.2,
   0.5,
   0.2,
   0.2,
   0.2,
   0.2,
   0.1,
   0.2,
   0.2,
   0.2,
   0.2,
   0.1,
   -0.4,
   -0.4,
   -0.4,
   -0.1,
   -0.3,
   -0.3,
   -0.4,
   -0.4,
   -0.4,
   -0.2,
   -0.2,
   -0.1,
   -0.3,
   -0.3,
   -0.4,
   -0.3,
   -0.5,
   -0.2,
   -0.2,
   0,
   -1.2,
   -0.9,
   -1.3,
   -1.4,
   -3.3,
   -3.2,
   -3.6,
   -2.8,
   -3,
   -2.6,
   -2.5,
   -2.6,
   -2.6,
   -0.9,
   -1,
   -0.8,
   -4.8,
   -3.8,
   -7,
   -6,
   -10
  ],
  "moments": [
   {
    "ply": 43,
    "san": "Re1",
    "swing": -1.9,
    "before": -1.4,
    "after": -3.3
   },
   {
    "ply": 55,
    "san": "h3",
    "swing": -4,
    "before": -0.8,
    "after": -4.8
   },
   {
    "ply": 57,
    "san": "Bg3",
    "swing": -3.2,
    "before": -3.8,
    "after": -7
   },
   {
    "ply": 59,
    "san": "Bxf2",
    "swing": -4,
    "before": -6,
    "after": -10
   }
  ],
  "quiz": [
   {
    "ply": 42,
    "fen": "q1N2rk1/3nbppp/4pn2/p7/PpN5/1P1BP3/3BQPbP/R2R2K1 b - - 0 21",
    "good": [
     "f8c8"
    ],
    "san": "Rxc8"
   },
   {
    "ply": 50,
    "fen": "6k1/3nbppp/4pn2/p2q4/PpP1P3/3B1b2/3B1P1P/R3RQK1 b - - 0 25",
    "good": [
     "d5h5"
    ],
    "san": "Qh5"
   }
  ]
 },
 {
  "id": "deepblue-g6",
  "white": "Deep Blue",
  "black": "Garry Kasparov",
  "event": {
   "it": "Rivincita Deep Blue–Kasparov, New York, partita 6 (11 maggio 1997)",
   "en": "Deep Blue–Kasparov rematch, New York, game 6 (11 May 1997)"
  },
  "year": 1997,
  "result": "1-0",
  "opening": "Caro-Kann Defense",
  "eco": "B15",
  "level": 1,
  "plies": 37,
  "mate": false,
  "source": "https://en.wikipedia.org/wiki/Deep_Blue_versus_Kasparov,_1997,_Game_6",
  "why": {
   "it": "L’ultima partita della rivincita: prima di essa il punteggio era 2½–2½. Deep Blue vince e conquista l’incontro.",
   "en": "The last game of the rematch: the score stood at 2½–2½ before it. Deep Blue wins and takes the match."
  },
  "moves": "e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nd7 Ng5 Ngf6 Bd3 e6 N1f3 h6 Nxe6 Qe7 O-O fxe6 Bg6+ Kd8 Bf4 b5 a4 Bb7 Re1 Nd5 Bg3 Kc8 axb5 cxb5 Qd3 Bc6 Bf5 exf5 Rxe7 Bxe7 c4",
  "evals": [
   0.2,
   0.2,
   0.4,
   0.5,
   0.3,
   0.1,
   0.1,
   0.1,
   0.3,
   0.3,
   0.3,
   0.3,
   0.3,
   0.4,
   0.9,
   0.9,
   1.4,
   1.1,
   1,
   1.1,
   1.3,
   1.4,
   2.4,
   2.1,
   2.3,
   2.3,
   2.4,
   2.4,
   2.7,
   2.9,
   2.9,
   2.1,
   3.5,
   3.7,
   3.9,
   3.1,
   5,
   4.7
  ],
  "moments": [
   {
    "ply": 36,
    "san": "Bxe7",
    "swing": -1.9,
    "before": 3.1,
    "after": 5
   }
  ],
  "quiz": [
   {
    "ply": 17,
    "fen": "r1b1kb1r/pp1nqpp1/2p1Nn1p/8/3P4/3B1N2/PPP2PPP/R1BQK2R w KQkq - 1 9",
    "good": [
     "e1g1"
    ],
    "san": "O-O"
   },
   {
    "ply": 27,
    "fen": "r2k1b1r/pb1nq1p1/2p1p1Bp/1p1n4/P2P1B2/5N2/1PP2PPP/R2QR1K1 w - - 3 14",
    "good": [
     "f4g3"
    ],
    "san": "Bg3"
   },
   {
    "ply": 35,
    "fen": "r1k2b1r/p2nq1p1/2b4p/1p1n1p2/3P4/3Q1NB1/1PP2PPP/R3R1K1 w - - 0 18",
    "good": [
     "e1e7"
    ],
    "san": "Rxe7"
   },
   {
    "ply": 37,
    "fen": "r1k4r/p2nb1p1/2b4p/1p1n1p2/3P4/3Q1NB1/1PP2PPP/R5K1 w - - 0 19",
    "good": [
     "c2c4"
    ],
    "san": "c4"
   }
  ]
 },
 {
  "id": "lasker-bauer",
  "white": "Emanuel Lasker",
  "black": "Johann Bauer",
  "event": {
   "it": "Amsterdam",
   "en": "Amsterdam"
  },
  "year": 1889,
  "result": "1-0",
  "opening": "Bird Opening: Dutch Variation",
  "eco": "A03",
  "level": 2,
  "plies": 75,
  "mate": false,
  "source": "https://en.wikipedia.org/wiki/Lasker_versus_Bauer,_Amsterdam,_1889",
  "why": {
   "it": "Lasker sacrifica entrambi gli alfieri per eliminare i pedoni davanti al re avversario, vincendo materiale e partita. Lo stesso schema è tornato in molte partite successive.",
   "en": "Lasker sacrifices both bishops to strip away the pawn cover around the enemy king, winning material and the game. The same pattern has recurred in many later games."
  },
  "moves": "f4 d5 e3 Nf6 b3 e6 Bb2 Be7 Bd3 b6 Nc3 Bb7 Nf3 Nbd7 O-O O-O Ne2 c5 Ng3 Qc7 Ne5 Nxe5 Bxe5 Qc6 Qe2 a6 Nh5 Nxh5 Bxh7+ Kxh7 Qxh5+ Kg8 Bxg7 Kxg7 Qg4+ Kh7 Rf3 e5 Rh3+ Qh6 Rxh6+ Kxh6 Qd7 Bf6 Qxb7 Kg7 Rf1 Rab8 Qd7 Rfd8 Qg4+ Kf8 fxe5 Bg7 e6 Rb7 Qg6 f6 Rxf6+ Bxf6 Qxf6+ Ke8 Qh8+ Ke7 Qg7+ Kxe6 Qxb7 Rd6 Qxa6 d4 exd4 cxd4 h4 d3 Qxd3",
  "evals": [
   0.2,
   -0.4,
   -0.2,
   -0.3,
   -0.2,
   -0.3,
   -0.2,
   -0.2,
   -0.1,
   -0.3,
   0.1,
   -0.3,
   -0.3,
   -0.2,
   -0.1,
   -0.1,
   -0.1,
   -0.4,
   0,
   -0.1,
   -0.1,
   -0.1,
   1.2,
   0.2,
   0.3,
   0,
   1.5,
   1.4,
   5.7,
   5.5,
   5.9,
   5.3,
   5.3,
   5.4,
   5.4,
   5.3,
   5.7,
   5.6,
   5.6,
   5.8,
   5.6,
   5.4,
   5.4,
   5.3,
   6.2,
   6.2,
   6.4,
   5.7,
   6.6,
   6,
   9.5,
   8.7,
   8.6,
   8.2,
   8.1,
   8.3,
   8,
   7.9,
   8,
   8.8,
   8.3,
   8.9,
   8.8,
   9,
   9.1,
   9,
   8.9,
   8.8,
   8.9,
   9,
   9.3,
   9.3,
   9.7,
   9.9,
   10,
   7.9
  ],
  "moments": [
   {
    "ply": 26,
    "san": "a6",
    "swing": -1.5,
    "before": 0,
    "after": 1.5
   },
   {
    "ply": 28,
    "san": "Nxh5",
    "swing": -4.3,
    "before": 1.4,
    "after": 5.7
   },
   {
    "ply": 50,
    "san": "Rfd8",
    "swing": -3.5,
    "before": 6,
    "after": 9.5
   },
   {
    "ply": 75,
    "san": "Qxd3",
    "swing": -2.1,
    "before": 10,
    "after": 7.9
   }
  ],
  "quiz": [
   {
    "ply": 29,
    "fen": "r4rk1/1b2bppp/ppq1p3/2ppB2n/5P2/1P1BP3/P1PPQ1PP/R4RK1 w - - 0 15",
    "good": [
     "d3h7"
    ],
    "san": "Bxh7+"
   },
   {
    "ply": 31,
    "fen": "r4r2/1b2bppk/ppq1p3/2ppB2n/5P2/1P2P3/P1PPQ1PP/R4RK1 w - - 0 16",
    "good": [
     "e2h5"
    ],
    "san": "Qxh5+"
   },
   {
    "ply": 33,
    "fen": "r4rk1/1b2bpp1/ppq1p3/2ppB2Q/5P2/1P2P3/P1PP2PP/R4RK1 w - - 1 17",
    "good": [
     "e5g7"
    ],
    "san": "Bxg7"
   },
   {
    "ply": 39,
    "fen": "r4r2/1b2bp1k/ppq5/2ppp3/5PQ1/1P2PR2/P1PP2PP/R5K1 w - - 0 20",
    "good": [
     "f3h3"
    ],
    "san": "Rh3+"
   }
  ]
 },
 {
  "id": "levitsky-marshall",
  "white": "Stepan Levitsky",
  "black": "Frank Marshall",
  "event": {
   "it": "Torneo dei maestri del Congresso DSB, Breslavia (20 luglio 1912)",
   "en": "Masters tournament of the DSB Congress, Breslau (20 July 1912)"
  },
  "year": 1912,
  "result": "0-1",
  "opening": "Horwitz Defense",
  "eco": "A40",
  "level": 1,
  "plies": 46,
  "mate": false,
  "source": "https://en.wikipedia.org/wiki/Levitsky_versus_Marshall",
  "why": {
   "it": "Detta «la partita delle monete d’oro». È famosa per la mossa vincente 23...Qg3!!: la donna è attaccabile in tre modi, ma il Bianco non ha difesa e abbandona.",
   "en": "Known as the “Gold Coins Game”. Famous for the winning move 23...Qg3!!: the queen can be captured in three ways, yet White has no defence and resigned."
  },
  "moves": "d4 e6 e4 d5 Nc3 c5 Nf3 Nc6 exd5 exd5 Be2 Nf6 O-O Be7 Bg5 O-O dxc5 Be6 Nd4 Bxc5 Nxe6 fxe6 Bg4 Qd6 Bh3 Rae8 Qd2 Bb4 Bxf6 Rxf6 Rad1 Qc5 Qe2 Bxc3 bxc3 Qxc3 Rxd5 Nd4 Qh5 Ref8 Re5 Rh6 Qg5 Rxh3 Rc5 Qg3",
  "evals": [
   0.2,
   0.1,
   0.3,
   0.3,
   0.4,
   0.3,
   1,
   0.6,
   0.7,
   0.7,
   0.7,
   0.1,
   0.1,
   0.1,
   0.2,
   0.1,
   0.3,
   0.2,
   0.5,
   0,
   0,
   -0.1,
   -0.1,
   -0.4,
   -0.3,
   -0.2,
   -0.3,
   -0.4,
   -0.1,
   -0.1,
   -0.1,
   -0.6,
   -0.5,
   -0.6,
   -0.5,
   -0.5,
   0.1,
   0,
   0.1,
   -3,
   -3.3,
   -4.9,
   -5.1,
   -5.2,
   -5,
   -5.5,
   -5.4
  ],
  "moments": [
   {
    "ply": 39,
    "san": "Qh5",
    "swing": -3.1,
    "before": 0.1,
    "after": -3
   },
   {
    "ply": 41,
    "san": "Re5",
    "swing": -1.6,
    "before": -3.3,
    "after": -4.9
   }
  ],
  "quiz": [
   {
    "ply": 10,
    "fen": "r1bqkbnr/pp3ppp/2n1p3/2pP4/3P4/2N2N2/PPP2PPP/R1BQKB1R b KQkq - 0 5",
    "good": [
     "e6d5"
    ],
    "san": "exd5"
   },
   {
    "ply": 22,
    "fen": "r2q1rk1/pp3ppp/2n1Nn2/2bp2B1/8/2N5/PPP1BPPP/R2Q1RK1 b - - 0 11",
    "good": [
     "f7e6"
    ],
    "san": "fxe6"
   },
   {
    "ply": 40,
    "fen": "4r1k1/pp4pp/4pr2/3R3Q/3n4/2q4B/P1P2PPP/5RK1 b - - 2 20",
    "good": [
     "e8f8"
    ],
    "san": "Ref8"
   },
   {
    "ply": 42,
    "fen": "5rk1/pp4pp/4pr2/4R2Q/3n4/2q4B/P1P2PPP/5RK1 b - - 4 21",
    "good": [
     "f6h6"
    ],
    "san": "Rh6"
   }
  ]
 },
 {
  "id": "immortal-draw",
  "white": "Carl Hamppe",
  "black": "Philipp Meitner",
  "event": {
   "it": "Vienna",
   "en": "Vienna"
  },
  "year": 1872,
  "result": "1/2-1/2",
  "opening": "Vienna Game: Hamppe-Meitner Variation",
  "eco": "C25",
  "level": 1,
  "plies": 36,
  "mate": false,
  "source": "https://en.wikipedia.org/wiki/Immortal_Draw",
  "why": {
   "it": "La variante della Partita Viennese usata fu intitolata a Hamppe e Meitner. Partita in stile romantico, con molti gambetti e sacrifici.",
   "en": "The Vienna Game variation it uses was named after Hamppe and Meitner. A game in the Romantic style, with many gambits and sacrifices."
  },
  "moves": "e4 e5 Nc3 Bc5 Na4 Bxf2+ Kxf2 Qh4+ Ke3 Qf4+ Kd3 d5 Kc3 Qxe4 Kb3 Na6 a3 Qxa4+ Kxa4 Nc5+ Kb4 a5+ Kxc5 Ne7 Bb5+ Kd8 Bc6 b6+ Kb5 Nxc6 Kxc6 Bb7+ Kb5 Ba6+ Kc6 Bb7+",
  "evals": [
   0.3,
   0.3,
   0.3,
   0.2,
   0.3,
   -1,
   -1.3,
   -0.9,
   -0.6,
   -0.7,
   -0.6,
   -0.6,
   -0.6,
   -0.8,
   0.7,
   -0.9,
   1.7,
   1.3,
   2.9,
   2.2,
   2.3,
   2.3,
   2.5,
   3.2,
   3.2,
   2.7,
   3,
   2.6,
   4.1,
   4.3,
   5,
   5,
   0,
   0,
   0,
   0,
   0
  ],
  "moments": [
   {
    "ply": 15,
    "san": "Kb3",
    "swing": -1.6,
    "before": 0.7,
    "after": -0.9
   },
   {
    "ply": 16,
    "san": "Na6",
    "swing": -2.6,
    "before": -0.9,
    "after": 1.7
   },
   {
    "ply": 18,
    "san": "Qxa4+",
    "swing": -1.6,
    "before": 1.3,
    "after": 2.9
   },
   {
    "ply": 32,
    "san": "Bb7+",
    "swing": 5,
    "before": 5,
    "after": 0
   }
  ],
  "quiz": []
 },
 {
  "id": "immortal-losing",
  "white": "Bogdan Śliwa",
  "black": "David Bronstein",
  "event": {
   "it": "Gotha",
   "en": "Gotha"
  },
  "year": 1957,
  "result": "1-0",
  "opening": "Dutch Defense: Fianchetto Attack",
  "eco": "A81",
  "level": 2,
  "plies": 57,
  "mate": false,
  "source": "https://en.wikipedia.org/wiki/Immortal_Losing_Game",
  "why": {
   "it": "Bronstein, in posizione persa, tese una serie di trappole eleganti per tentare di vincere, ma Śliwa le evitò e vinse.",
   "en": "Bronstein, in a lost position, set a series of elegant traps to try to win, but Śliwa avoided them and won."
  },
  "moves": "d4 f5 g3 g6 Bg2 Bg7 Nc3 Nf6 Bg5 Nc6 Qd2 d6 h4 e6 O-O-O h6 Bf4 Bd7 e4 fxe4 Nxe4 Nd5 Ne2 Qe7 c4 Nb6 c5 dxc5 Bxc7 O-O Bd6 Qf7 Bxf8 Rxf8 dxc5 Nd5 f4 Rd8 N2c3 Ndb4 Nd6 Qf8 Nxb7 Nd4 Nxd8 Bb5 Nxe6 Bd3 Bd5 Qf5 Nxd4+ Qxd5 Nc2 Bxc3 bxc3 Qxa2 cxb4",
  "evals": [
   0.2,
   0.2,
   0.5,
   0.4,
   0.5,
   0.5,
   0.6,
   0.2,
   0.4,
   0.2,
   0.7,
   0.5,
   0.7,
   0.5,
   0.5,
   0.2,
   0.2,
   0.2,
   0.2,
   0,
   0.1,
   0,
   0.4,
   0.4,
   0.4,
   0.4,
   0.9,
   0.9,
   1.5,
   1.8,
   3.8,
   3.3,
   3.7,
   3.4,
   3.6,
   3.9,
   3.8,
   3.8,
   3.9,
   3.8,
   4.2,
   4.6,
   4.7,
   4.1,
   5.1,
   4.1,
   5.4,
   6.4,
   7.5,
   5.9,
   7.4,
   7.2,
   6.9,
   8.6,
   9,
   7.5,
   10,
   10
  ],
  "moments": [
   {
    "ply": 30,
    "san": "O-O",
    "swing": -2,
    "before": 1.8,
    "after": 3.8
   },
   {
    "ply": 49,
    "san": "Bd5",
    "swing": -1.6,
    "before": 7.5,
    "after": 5.9
   },
   {
    "ply": 53,
    "san": "Nc2",
    "swing": 1.7,
    "before": 6.9,
    "after": 8.6
   },
   {
    "ply": 56,
    "san": "Qxa2",
    "swing": -2.5,
    "before": 7.5,
    "after": 10
   }
  ],
  "quiz": [
   {
    "ply": 33,
    "fen": "r4rk1/pp1b1qb1/1nnBp1pp/2p5/3PN2P/6P1/PP1QNPB1/2KR3R w - - 3 17",
    "good": [
     "d6f8"
    ],
    "san": "Bxf8"
   },
   {
    "ply": 35,
    "fen": "5rk1/pp1b1qb1/1nn1p1pp/2p5/3PN2P/6P1/PP1QNPB1/2KR3R w - - 0 18",
    "good": [
     "d4c5"
    ],
    "san": "dxc5"
   },
   {
    "ply": 55,
    "fen": "6k1/p7/6pp/2Pq4/1n3P1P/2bb2P1/PPNQ4/2KR3R w - - 0 28",
    "good": [
     "b2c3"
    ],
    "san": "bxc3"
   },
   {
    "ply": 57,
    "fen": "6k1/p7/6pp/2P5/1n3P1P/2Pb2P1/q1NQ4/2KR3R w - - 0 29",
    "good": [
     "c3b4"
    ],
    "san": "cxb4"
   }
  ]
 },
 {
  "id": "opera",
  "white": "Paul Morphy",
  "black": "Duke of Brunswick and Count Isouard",
  "event": {
   "it": "Partita di consultazione all’opera, Salle Ventadour, Parigi (autunno 1858)",
   "en": "Consultation game at the opera, Salle Ventadour, Paris (autumn 1858)"
  },
  "year": 1858,
  "result": "1-0",
  "opening": "Philidor Defense",
  "eco": "C41",
  "level": 1,
  "plies": 33,
  "mate": true,
  "source": "https://en.wikipedia.org/wiki/Opera_Game",
  "why": {
   "it": "Morphy, da solo con i Bianchi, batte due dilettanti che consultano ogni mossa, in un palco durante un’opera. Sviluppo rapido, sacrifici e un sacrificio di donna portano al matto: si usa spesso per insegnare l’importanza dello sviluppo.",
   "en": "Morphy, alone with White, beats two amateurs who consult on every move, in a box during an opera. Rapid development, sacrifices and a queen sacrifice lead to mate: it is often used to teach the importance of development."
  },
  "moves": "e4 e5 Nf3 d6 d4 Bg4 dxe5 Bxf3 Qxf3 dxe5 Bc4 Nf6 Qb3 Qe7 Nc3 c6 Bg5 b5 Nxb5 cxb5 Bxb5+ Nbd7 O-O-O Rd8 Rxd7 Rxd7 Rd1 Qe6 Bxd7+ Nxd7 Qb8+ Nxb8 Rd8#",
  "evals": [
   0.2,
   0.3,
   0.3,
   0.3,
   0.4,
   0.5,
   0.9,
   0.8,
   1.7,
   1.4,
   1.3,
   1.1,
   2.2,
   2.2,
   3.2,
   2.4,
   2.5,
   2.6,
   4.1,
   4.4,
   5.3,
   5.4,
   6.6,
   7,
   7.5,
   7.2,
   7.1,
   7.7,
   10,
   3.1,
   10,
   10,
   10,
   10
  ],
  "moments": [
   {
    "ply": 18,
    "san": "b5",
    "swing": -1.5,
    "before": 2.6,
    "after": 4.1
   },
   {
    "ply": 28,
    "san": "Qe6",
    "swing": -2.3,
    "before": 7.7,
    "after": 10
   },
   {
    "ply": 29,
    "san": "Bxd7+",
    "swing": -6.9,
    "before": 10,
    "after": 3.1
   },
   {
    "ply": 30,
    "san": "Nxd7",
    "swing": -6.9,
    "before": 3.1,
    "after": 10
   }
  ],
  "quiz": [
   {
    "ply": 21,
    "fen": "rn2kb1r/p3qppp/5n2/1p2p1B1/2B1P3/1Q6/PPP2PPP/R3K2R w KQkq - 0 11",
    "good": [
     "c4b5"
    ],
    "san": "Bxb5+"
   },
   {
    "ply": 27,
    "fen": "4kb1r/p2rqppp/5n2/1B2p1B1/4P3/1Q6/PPP2PPP/2K4R w k - 0 14",
    "good": [
     "h1d1"
    ],
    "san": "Rd1"
   },
   {
    "ply": 31,
    "fen": "4kb1r/p2n1ppp/4q3/4p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 0 16",
    "good": [
     "b3b8"
    ],
    "san": "Qb8+"
   },
   {
    "ply": 33,
    "fen": "1n2kb1r/p4ppp/4q3/4p1B1/4P3/8/PPP2PPP/2KR4 w k - 0 17",
    "good": [
     "d1d8"
    ],
    "san": "Rd8#"
   }
  ]
 },
 {
  "id": "rotlewi-rubinstein",
  "white": "Gersz Rotlewi",
  "black": "Akiba Rubinstein",
  "event": {
   "it": "Łódź, Polonia (26 dicembre 1907)",
   "en": "Łódź, Poland (26 December 1907)"
  },
  "year": 1907,
  "result": "0-1",
  "opening": "Queen's Pawn Game: Zukertort Variation",
  "eco": "D02",
  "level": 1,
  "plies": 50,
  "mate": false,
  "source": "https://en.wikipedia.org/wiki/Rotlewi_versus_Rubinstein",
  "why": {
   "it": "Rubinstein, col Nero, vince con un brillante sacrificio di donna e di torre che forza il matto. Hans Kmoch la chiamò «la partita immortale di Rubinstein»; Kasparov la definì «la sua creazione più famosa».",
   "en": "Rubinstein, as Black, wins with a brilliant queen and rook sacrifice that forces mate. Hans Kmoch called it “Rubinstein’s Immortal Game”; Kasparov called it “his most famous creation”."
  },
  "moves": "d4 d5 Nf3 e6 e3 c5 c4 Nc6 Nc3 Nf6 dxc5 Bxc5 a3 a6 b4 Bd6 Bb2 O-O Qd2 Qe7 Bd3 dxc4 Bxc4 b5 Bd3 Rd8 Qe2 Bb7 O-O Ne5 Nxe5 Bxe5 f4 Bc7 e4 Rac8 e5 Bb6+ Kh1 Ng4 Be4 Qh4 g3 Rxc3 gxh4 Rd2 Qxd2 Bxe4+ Qg2 Rh3",
  "evals": [
   0.3,
   0.2,
   0.3,
   0.1,
   0.2,
   0.1,
   0.2,
   0.2,
   0.3,
   0.3,
   0.2,
   0.2,
   0.2,
   0.1,
   0.3,
   0.2,
   0.2,
   0.3,
   0.2,
   0,
   -0.1,
   -0.7,
   -0.7,
   -0.8,
   -0.8,
   -0.9,
   -0.7,
   -0.6,
   -0.5,
   -0.6,
   -0.5,
   -0.5,
   -0.6,
   -1.4,
   -1.3,
   -2.1,
   -2.2,
   -3.6,
   -3.4,
   -3.3,
   -3.5,
   -3.3,
   -3.6,
   -7,
   -6.9,
   -10,
   -10,
   -10,
   -10,
   -10,
   -10
  ],
  "moments": [
   {
    "ply": 43,
    "san": "g3",
    "swing": -3.4,
    "before": -3.6,
    "after": -7
   },
   {
    "ply": 45,
    "san": "gxh4",
    "swing": -3.1,
    "before": -6.9,
    "after": -10
   }
  ],
  "quiz": [
   {
    "ply": 32,
    "fen": "r2r2k1/1b2qppp/p2bpn2/1p2N3/1P6/P1NBP3/1B2QPPP/R4RK1 b - - 0 16",
    "good": [
     "d6e5"
    ],
    "san": "Bxe5"
   },
   {
    "ply": 44,
    "fen": "2rr2k1/1b3ppp/pb2p3/1p2P3/1P2BPnq/P1N3P1/1B2Q2P/R4R1K b - - 0 22",
    "good": [
     "c8c3"
    ],
    "san": "Rxc3"
   },
   {
    "ply": 46,
    "fen": "3r2k1/1b3ppp/pb2p3/1p2P3/1P2BPnP/P1r5/1B2Q2P/R4R1K b - - 0 23",
    "good": [
     "d8d2"
    ],
    "san": "Rd2"
   },
   {
    "ply": 48,
    "fen": "6k1/1b3ppp/pb2p3/1p2P3/1P2BPnP/P1r5/1B1Q3P/R4R1K b - - 0 24",
    "good": [
     "b7e4"
    ],
    "san": "Bxe4+"
   }
  ]
 },
 {
  "id": "deepblue-1996-g1",
  "white": "Deep Blue",
  "black": "Garry Kasparov",
  "event": {
   "it": "Primo incontro Deep Blue–Kasparov, partita 1 (1996)",
   "en": "First Deep Blue–Kasparov match, game 1 (1996)"
  },
  "year": 1996,
  "result": "1-0",
  "opening": "Sicilian Defense: Alapin Variation, Barmen Defense, Modern Line",
  "eco": "B22",
  "level": 2,
  "plies": 73,
  "mate": false,
  "source": "https://en.wikipedia.org/wiki/Deep_Blue_versus_Kasparov,_1996,_Game_1",
  "why": {
   "it": "La prima volta che un computer batte un campione del mondo in carica con il tempo di riflessione normale da torneo (40 mosse in due ore).",
   "en": "The first time a chess-playing computer defeated a reigning world champion under normal tournament conditions (40 moves in two hours)."
  },
  "moves": "e4 c5 c3 d5 exd5 Qxd5 d4 Nf6 Nf3 Bg4 Be2 e6 h3 Bh5 O-O Nc6 Be3 cxd4 cxd4 Bb4 a3 Ba5 Nc3 Qd6 Nb5 Qe7 Ne5 Bxe2 Qxe2 O-O Rac1 Rac8 Bg5 Bb6 Bxf6 gxf6 Nc4 Rfd8 Nxb6 axb6 Rfd1 f5 Qe3 Qf6 d5 Rxd5 Rxd5 exd5 b3 Kh8 Qxb6 Rg8 Qc5 d4 Nd6 f4 Nxb7 Ne5 Qd5 f3 g3 Nd3 Rc7 Re8 Nd6 Re1+ Kh2 Nxf2 Nxf7+ Kg7 Ng5+ Kh6 Rxh7+",
  "evals": [
   0.3,
   0.3,
   0.4,
   0.1,
   0.2,
   0.3,
   0.3,
   0.2,
   0.2,
   0.2,
   0.6,
   0.3,
   0.3,
   0.3,
   0.3,
   0.2,
   0.2,
   0.3,
   0.2,
   0.2,
   0.2,
   0.1,
   0.1,
   0.1,
   0.2,
   0.2,
   0.2,
   0.3,
   0.3,
   0.2,
   0.3,
   0.3,
   0.3,
   0.4,
   0.9,
   0.8,
   0.8,
   0.7,
   0.7,
   0.7,
   0.7,
   0.7,
   0.7,
   0.7,
   0.7,
   0.7,
   0.7,
   0.8,
   0.8,
   0.2,
   0,
   0,
   0,
   0,
   1.1,
   1.1,
   1.1,
   1,
   1.2,
   0.8,
   1.1,
   1.2,
   1.3,
   1,
   4.6,
   4.4,
   4.6,
   4.4,
   4.5,
   4.5,
   6.3,
   5.7,
   6.8,
   7.6
  ],
  "moments": [
   {
    "ply": 64,
    "san": "Re8",
    "swing": -3.6,
    "before": 1,
    "after": 4.6
   },
   {
    "ply": 70,
    "san": "Kg7",
    "swing": -1.8,
    "before": 4.5,
    "after": 6.3
   }
  ],
  "quiz": [
   {
    "ply": 29,
    "fen": "r3k2r/pp2qppp/2n1pn2/bN2N3/3P4/P3B2P/1P2bPP1/R2Q1RK1 w kq - 0 15",
    "good": [
     "d1e2"
    ],
    "san": "Qxe2"
   },
   {
    "ply": 61,
    "fen": "6rk/1N3p1p/5q2/3Qn3/3p4/PP3p1P/5PP1/2R3K1 w - - 0 31",
    "good": [
     "g2g3"
    ],
    "san": "g3"
   },
   {
    "ply": 65,
    "fen": "4r2k/1NR2p1p/5q2/3Q4/3p4/PP1n1pPP/5P2/6K1 w - - 3 33",
    "good": [
     "b7d6"
    ],
    "san": "Nd6"
   },
   {
    "ply": 69,
    "fen": "7k/2R2p1p/3N1q2/3Q4/3p4/PP3pPP/5n1K/4r3 w - - 0 35",
    "good": [
     "d6f7"
    ],
    "san": "Nxf7+"
   }
  ]
 },
 {
  "id": "carlsen-nepomniachtchi-g6",
  "white": "Magnus Carlsen",
  "black": "Ian Nepomniachtchi",
  "event": {
   "it": "Campionato del mondo 2021, partita 6",
   "en": "World Chess Championship 2021, game 6"
  },
  "year": 2021,
  "result": "1-0",
  "opening": "Indian Defense: Knights Variation",
  "eco": "A46",
  "level": 3,
  "plies": 271,
  "mate": false,
  "source": "https://en.wikipedia.org/wiki/Carlsen_versus_Nepomniachtchi,_World_Chess_Championship_2021,_Game_6",
  "why": {
   "it": "Carlsen vince dopo 136 mosse: è la partita più lunga mai giocata in un campionato del mondo. Nepomniachtchi abbandona dopo 136.Ng7.",
   "en": "Carlsen wins after 136 moves, the longest game ever played in a World Championship match. Nepomniachtchi resigned after 136.Ng7."
  },
  "moves": "d4 Nf6 Nf3 d5 g3 e6 Bg2 Be7 O-O O-O b3 c5 dxc5 Bxc5 c4 dxc4 Qc2 Qe7 Nbd2 Nc6 Nxc4 b5 Nce5 Nb4 Qb2 Bb7 a3 Nc6 Nd3 Bb6 Bg5 Rfd8 Bxf6 gxf6 Rac1 Nd4 Nxd4 Bxd4 Qa2 Bxg2 Kxg2 Qb7+ Kg1 Qe4 Qc2 a5 Rfd1 Kg7 Rd2 Rac8 Qxc8 Rxc8 Rxc8 Qd5 b4 a4 e3 Be5 h4 h5 Kh2 Bb2 Rc5 Qd6 Rd1 Bxa3 Rxb5 Qd7 Rc5 e5 Rc2 Qd5 Rdd2 Qb3 Ra2 e4 Nc5 Qxb4 Nxe4 Qb3 Rac2 Bf8 Nc5 Qb5 Nd3 a3 Nf4 Qa5 Ra2 Bb4 Rd3 Kh6 Rd1 Qa4 Rda1 Bd6 Kg1 Qb3 Ne2 Qd3 Nd4 Kh7 Kh2 Qe4 Rxa3 Qxh4+ Kg1 Qe4 Ra4 Be5 Ne2 Qc2 R1a2 Qb3 Kg2 Qd5+ f3 Qd1 f4 Bc7 Kf2 Bb6 Ra1 Qb3 Re4 Kg7 Re8 f5 Raa8 Qb4 Rac8 Ba5 Rc1 Bb6 Re5 Qb3 Re8 Qd5 Rcc8 Qh1 Rc1 Qd5 Rb1 Ba7 Re7 Bc5 Re5 Qd3 Rb7 Qc2 Rb5 Ba7 Ra5 Bb6 Rab5 Ba7 Rxf5 Qd3 Rxf7+ Kxf7 Rb7+ Kg6 Rxa7 Qd5 Ra6+ Kh7 Ra1 Kg6 Nd4 Qb7 Ra2 Qh1 Ra6+ Kf7 Nf3 Qb1 Rd6 Kg7 Rd5 Qa2+ Rd2 Qb1 Re2 Qb6 Rc2 Qb1 Nd4 Qh1 Rc7+ Kf6 Rc6+ Kf7 Nf3 Qb1 Ng5+ Kg7 Ne6+ Kf7 Nd4 Qh1 Rc7+ Kf6 Nf3 Qb1 Rd7 Qb2+ Rd2 Qb1 Ng1 Qb4 Rd1 Qb3 Rd6+ Kg7 Rd4 Qb2+ Ne2 Qb1 e4 Qh1 Rd7+ Kg8 Rd4 Qh2+ Ke3 h4 gxh4 Qh3+ Kd2 Qxh4 Rd3 Kf8 Rf3 Qd8+ Ke3 Qa5 Kf2 Qa7+ Re3 Qd7 Ng3 Qd2+ Kf3 Qd1+ Re2 Qb3+ Kg2 Qb7 Rd2 Qb3 Rd5 Ke7 Re5+ Kf7 Rf5+ Ke8 e5 Qa2+ Kh3 Qe6 Kh4 Qh6+ Nh5 Qh7 e6 Qg6 Rf7 Kd8 f5 Qg1 Ng7",
  "evals": [
   0.3,
   0.2,
   0.2,
   0.2,
   0.2,
   0,
   0.2,
   0.3,
   0.3,
   0.3,
   0.4,
   0,
   0.1,
   0.1,
   0.1,
   0.1,
   0.1,
   0.1,
   0,
   0.1,
   0.1,
   0.1,
   0.1,
   0.2,
   0.2,
   0.2,
   0.1,
   0.2,
   0.1,
   -0.1,
   -0.1,
   -0.2,
   -0.2,
   -0.2,
   -0.2,
   -0.2,
   -0.2,
   0,
   0,
   0,
   0,
   0,
   0,
   0,
   0,
   -0.1,
   0,
   0,
   0.1,
   0,
   0.1,
   0.1,
   0.1,
   0.1,
   0.1,
   0,
   0,
   -0.2,
   0.6,
   -0.1,
   0.4,
   0.1,
   0.9,
   1.1,
   1.2,
   -0.7,
   -0.7,
   -0.8,
   -0.8,
   -0.8,
   -0.3,
   -0.6,
   0.2,
   0.2,
   0.2,
   0.1,
   1.5,
   1.7,
   1.6,
   0.1,
   0.3,
   0.1,
   0.2,
   0,
   0,
   0,
   0.1,
   0,
   0,
   0,
   0,
   0,
   0,
   0,
   0,
   0,
   0.1,
   0,
   0,
   0,
   0.1,
   0,
   0,
   0,
   0.8,
   0.7,
   0.5,
   0.6,
   0.9,
   0.9,
   0.9,
   0.5,
   0.8,
   0.7,
   0.9,
   0.3,
   0.5,
   0.2,
   0.1,
   0.1,
   0.2,
   0.2,
   0.5,
   0.1,
   0.4,
   0.4,
   0.6,
   0.3,
   0.5,
   0.2,
   0.4,
   0.1,
   0.5,
   0.1,
   0.2,
   0.1,
   0.1,
   0,
   0,
   0,
   0.1,
   0.1,
   0,
   0,
   0.9,
   0.5,
   0.4,
   0.5,
   0.6,
   0.3,
   0.3,
   0.2,
   0.3,
   0.2,
   0.1,
   0.1,
   0.3,
   0.1,
   0.2,
   0.2,
   0.2,
   0.2,
   0.3,
   0.2,
   0.4,
   0,
   0.4,
   0.3,
   0.4,
   0.3,
   0.4,
   0.3,
   0.3,
   0.2,
   0.2,
   0.2,
   0.2,
   0.2,
   0.2,
   0.2,
   0.2,
   0.2,
   0.2,
   0.2,
   0.3,
   0.2,
   0.2,
   0.2,
   0.2,
   0.2,
   0.3,
   0.3,
   0.3,
   0.2,
   0.3,
   0,
   0.3,
   0.3,
   0.3,
   0.2,
   0.3,
   0.3,
   0.2,
   0.2,
   0.2,
   0.2,
   0.3,
   0.2,
   0.2,
   0.2,
   0.4,
   0.2,
   0.3,
   0.2,
   0.3,
   0.3,
   0.3,
   0.2,
   0.4,
   0.2,
   0.4,
   0.2,
   0.1,
   0,
   0.4,
   0.3,
   0.3,
   0.2,
   0.2,
   0.2,
   0.3,
   0.2,
   0.3,
   0.3,
   0.4,
   0.3,
   0.8,
   0.6,
   1.2,
   0.9,
   1.3,
   0.8,
   0.9,
   0.7,
   0.7,
   0.6,
   0.6,
   0.7,
   1.3,
   1.1,
   1.2,
   1.3,
   1.4,
   1.1,
   1.2,
   1.1,
   1.2,
   1.2,
   1.2,
   1.3,
   1.3,
   1.4,
   2.1,
   1.6,
   2.1,
   2,
   5.1,
   5.9,
   7,
   5.4,
   10,
   7.3
  ],
  "moments": [
   {
    "ply": 65,
    "san": "Rd1",
    "swing": -1.9,
    "before": 1.2,
    "after": -0.7
   },
   {
    "ply": 266,
    "san": "Qg6",
    "swing": -3.1,
    "before": 2,
    "after": 5.1
   },
   {
    "ply": 270,
    "san": "Qg1",
    "swing": -4.6,
    "before": 5.4,
    "after": 10
   },
   {
    "ply": 271,
    "san": "Ng7",
    "swing": -2.7,
    "before": 10,
    "after": 7.3
   }
  ],
  "quiz": [
   {
    "ply": 41,
    "fen": "r2r2k1/p3qp1p/4pp2/1p6/3b4/PP1N2P1/Q3PPbP/2R2RK1 w - - 0 21",
    "good": [
     "g1g2"
    ],
    "san": "Kxg2"
   },
   {
    "ply": 53,
    "fen": "2r5/5pkp/4pp2/pp6/3bq3/PP1N2P1/3RPP1P/2R3K1 w - - 0 27",
    "good": [
     "c1c8"
    ],
    "san": "Rxc8"
   },
   {
    "ply": 181,
    "fen": "8/6k1/8/3R3p/5P2/4PNP1/q4K2/8 w - - 17 91",
    "good": [
     "d5d2"
    ],
    "san": "Rd2"
   },
   {
    "ply": 269,
    "fen": "3k4/5R2/4P1q1/7N/5P1K/8/8/8 w - - 3 135",
    "good": [
     "f4f5"
    ],
    "san": "f5"
   }
  ]
 },
 {
  "id": "kasparov-world",
  "white": "Garry Kasparov",
  "black": "The World Team",
  "event": {
   "it": "Partita di consultazione su Internet (giugno–ottobre 1999)",
   "en": "Internet consultation game (June–October 1999)"
  },
  "year": 1999,
  "result": "1-0",
  "opening": "Sicilian Defense: Moscow Variation, Sokolsky Variation",
  "eco": "B52",
  "level": 3,
  "plies": 123,
  "mate": false,
  "source": "https://en.wikipedia.org/wiki/Kasparov_versus_the_World",
  "why": {
   "it": "Kasparov, con i Bianchi, gioca contro il «Mondo»: migliaia di persone votavano ogni mossa dei Neri. Dopo 62 mosse in quattro mesi Kasparov vince; scrisse di non aver mai dedicato a una partita tanta fatica.",
   "en": "Kasparov, as White, plays against “the World”: thousands of people voted on each of Black’s moves. After 62 moves over four months Kasparov won; he wrote that he had never put as much effort into any other game."
  },
  "moves": "e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Qxd7 c4 Nc6 Nc3 Nf6 O-O g6 d4 cxd4 Nxd4 Bg7 Nde2 Qe6 Nd5 Qxe4 Nc7+ Kd7 Nxa8 Qxc4 Nb6+ axb6 Nc3 Ra8 a4 Ne4 Nxe4 Qxe4 Qb3 f5 Bg5 Qb4 Qf7 Be5 h3 Rxa4 Rxa4 Qxa4 Qxh7 Bxb2 Qxg6 Qe4 Qf7 Bd4 Qb3 f4 Qf7 Be5 h4 b5 h5 Qc4 Qf5+ Qe6 Qxe6+ Kxe6 g3 fxg3 fxg3 b4 Bf4 Bd4+ Kh1 b3 g4 Kd5 g5 e6 h6 Ne7 Rd1 e5 Be3 Kc4 Bxd4 exd4 Kg2 b2 Kf3 Kc3 h7 Ng6 Ke4 Kc2 Rh1 d3 Kf5 b1=Q Rxb1 Kxb1 Kxg6 d2 h8=Q d1=Q Qh7 b5 Kf6+ Kb2 Qh2+ Ka1 Qf4 b4 Qxb4 Qf3+ Kg7 d5 Qd4+ Kb1 g6 Qe4 Qg1+ Kb2 Qf2+ Kc1 Kf6 d4 g7",
  "evals": [
   0.3,
   0.3,
   0.4,
   0.4,
   0.4,
   0.1,
   0.1,
   0.1,
   0.1,
   0.2,
   0.3,
   0.3,
   0.4,
   0,
   0.1,
   0.2,
   0.1,
   0.1,
   0.1,
   0,
   0,
   0.1,
   0.3,
   0.1,
   0.1,
   0,
   0,
   0,
   -0.1,
   -0.1,
   0.1,
   0.1,
   0.2,
   0.2,
   0.2,
   0.1,
   0.5,
   0.4,
   0.5,
   0.5,
   0.5,
   0.5,
   0.8,
   0.8,
   1,
   0.8,
   0.8,
   0.8,
   0.7,
   0.6,
   0.9,
   1,
   1.3,
   0.8,
   1.1,
   0.6,
   0.6,
   0.5,
   0.5,
   0.5,
   0.5,
   0.6,
   0.6,
   0.1,
   0.4,
   0.5,
   0.4,
   0.4,
   0.4,
   0.7,
   0.7,
   0.6,
   0.6,
   0.6,
   1.8,
   0.9,
   1.1,
   0.4,
   0.5,
   0.6,
   0.6,
   0.6,
   0.6,
   0.6,
   0.6,
   0.6,
   0.7,
   0.6,
   0.6,
   0.6,
   0.7,
   0.5,
   0.7,
   0.6,
   0.7,
   0.6,
   0.7,
   0.7,
   0.6,
   0.6,
   0.5,
   0.6,
   0.7,
   0.6,
   0.5,
   0.6,
   0.7,
   0.3,
   0.7,
   0.7,
   0.5,
   0.6,
   0.9,
   0.5,
   0.4,
   0.5,
   0.7,
   0.6,
   1.1,
   1,
   2.8,
   2.8,
   2.8,
   2.9
  ],
  "moments": [
   {
    "ply": 120,
    "san": "Kc1",
    "swing": -1.8,
    "before": 1,
    "after": 2.8
   }
  ],
  "quiz": [
   {
    "ply": 17,
    "fen": "r3kb1r/pp1qpp1p/2np1np1/8/2PpP3/2N2N2/PP3PPP/R1BQ1RK1 w kq - 0 9",
    "good": [
     "f3d4"
    ],
    "san": "Nxd4"
   },
   {
    "ply": 77,
    "fen": "8/1p2n3/3pp2P/3k2P1/3b1B2/1p6/8/5R1K w - - 1 39",
    "good": [
     "f1d1"
    ],
    "san": "Rd1"
   },
   {
    "ply": 93,
    "fen": "8/1p5P/3p2n1/6P1/4K3/3p4/1pk5/7R w - - 0 47",
    "good": [
     "e4f5"
    ],
    "san": "Kf5"
   },
   {
    "ply": 95,
    "fen": "8/1p5P/3p2n1/5KP1/8/3p4/2k5/1q5R w - - 0 48",
    "good": [
     "h1b1"
    ],
    "san": "Rxb1"
   }
  ]
 }
];
