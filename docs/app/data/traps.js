// Esercizi «punisci l'errore»: `line` arriva fino alla mossa sbagliata, `sol` è la punizione (mosse di chi si
// esercita e risposte). Posizioni controllate col motore (Stockfish, profondità 21). Testi non sotto licenza GPL.
export const TRAPS = {
 "Italian Game": [
  {
   "name": {
    "it": "Matto di Légal",
    "en": "Légal’s mate"
   },
   "line": "e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6 Nxe5 Bxd1",
   "sol": "Bxf7+ Ke7 Nd5#",
   "intro": {
    "it": "Il Nero ha appena catturato la donna in d1. Sembra un affare, ma ha dimenticato il suo re.",
    "en": "Black has just taken the queen on d1. It looks like a bargain, but the king has been forgotten."
   },
   "it": "L’alfiere dà scacco in f7 e il cavallo chiude in d5: tre pezzi leggeri bastano per il matto.",
   "en": "The bishop checks on f7 and the knight finishes on d5: three minor pieces are enough for mate.",
   "pos": [
    {
     "ply": 11,
     "fen": "rn1qkbnr/ppp2p1p/3p2p1/4N3/2B1P3/2N5/PPPP1PPP/R1BbK2R w KQkq - 0 6",
     "white": true,
     "good": [
      "c4f7"
     ],
     "san": "Bxf7+"
    },
    {
     "ply": 13,
     "fen": "rn1q1bnr/ppp1kB1p/3p2p1/4N3/4P3/2N5/PPPP1PPP/R1BbK2R w KQ - 1 7",
     "white": true,
     "good": [
      "c3d5"
     ],
     "san": "Nd5#"
    }
   ]
  },
  {
   "name": {
    "it": "Gambetto Blackburne Shilling",
    "en": "Blackburne Shilling Gambit"
   },
   "line": "e4 e5 Nf3 Nc6 Bc4 Nd4 Nxe5 Qg5 Nxf7",
   "sol": "Qxg2",
   "intro": {
    "it": "Il Bianco ha giocato Nxf7, forchettando donna e torre. Il Nero ha di meglio che salvare la donna.",
    "en": "White has played Nxf7, forking queen and rook. Black has something better than saving the queen."
   },
   "it": "La donna prende g2 e attacca la torre. Dopo Rf1 Qxe4+ Be2 arriva Nf3, matto affogato.",
   "en": "The queen takes g2 and hits the rook. After Rf1 Qxe4+ Be2 comes Nf3, a smothered mate.",
   "pos": [
    {
     "ply": 10,
     "fen": "r1b1kbnr/pppp1Npp/8/6q1/2BnP3/8/PPPP1PPP/RNBQK2R b KQkq - 0 5",
     "white": false,
     "good": [
      "g5g2"
     ],
     "san": "Qxg2"
    }
   ]
  }
 ],
 "Ruy Lopez": [
  {
   "name": {
    "it": "Trappola dell’Arca di Noè",
    "en": "Noah’s Ark Trap"
   },
   "line": "e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 d4 b5 Bb3 Nxd4 Nxd4 exd4 Qxd4",
   "sol": "c5 Qc3 c4 a4 cxb3",
   "intro": {
    "it": "Il Bianco ha ripreso in d4 con la donna. L’alfiere in b3 ora è in pericolo.",
    "en": "White has recaptured on d4 with the queen. The bishop on b3 is now in danger."
   },
   "it": "I pedoni a6, b5 e c4 chiudono ogni via di fuga all’alfiere: il Nero vince il pezzo.",
   "en": "The pawns on a6, b5 and c4 cut off every escape square: Black wins the bishop.",
   "pos": [
    {
     "ply": 16,
     "fen": "r1bqkbnr/2p2ppp/p2p4/1p6/3QP3/1B6/PPP2PPP/RNB1K2R b KQkq - 0 8",
     "white": false,
     "good": [
      "c7c5"
     ],
     "san": "c5"
    },
    {
     "ply": 18,
     "fen": "r1bqkbnr/5ppp/p2p4/1pp5/4P3/1BQ5/PPP2PPP/RNB1K2R b KQkq - 1 9",
     "white": false,
     "good": [
      "c5c4"
     ],
     "san": "c4"
    },
    {
     "ply": 20,
     "fen": "r1bqkbnr/5ppp/p2p4/1p6/P1p1P3/1BQ5/1PP2PPP/RNB1K2R b KQkq - 0 10",
     "white": false,
     "good": [
      "c4b3"
     ],
     "san": "cxb3"
    }
   ]
  },
  {
   "name": {
    "it": "Cavallo senza difesa",
    "en": "The undefended knight"
   },
   "line": "e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Nxe4 Re1 Nc5 Bxc6 dxc6 Nxe5 Be7 d4 Ne4",
   "sol": "Rxe4",
   "intro": {
    "it": "Il Nero ha riportato il cavallo in e4 invece di ritirarlo al sicuro.",
    "en": "Black has put the knight back on e4 instead of retreating it to safety."
   },
   "it": "Il cavallo in e4 non ha difensori: la torre lo prende e il Bianco ha un pezzo in più.",
   "en": "The knight on e4 has no defender: the rook takes it and White is a piece up.",
   "pos": [
    {
     "ply": 19,
     "fen": "r1bqk2r/1pp1bppp/p1p5/4N3/3Pn3/8/PPP2PPP/RNBQR1K1 w kq - 1 10",
     "white": true,
     "good": [
      "e1e4"
     ],
     "san": "Rxe4"
    }
   ]
  }
 ],
 "Sicilian Defense": [
  {
   "name": {
    "it": "La trappola siberiana",
    "en": "The Siberian Trap"
   },
   "line": "e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 e6 Bc4 Qc7 O-O Nf6 Qe2 Ng4 h3",
   "sol": "Nd4 hxg4 Nxe2+",
   "intro": {
    "it": "Il Bianco ha giocato h3 per cacciare il cavallo da g4. Il Nero non lo ritira.",
    "en": "White has played h3 to chase the knight away from g4. Black does not retreat."
   },
   "it": "Il cavallo in d4 attacca la donna, e Nxd4 non si può per Qh2 matto: il Nero guadagna la donna.",
   "en": "The knight on d4 attacks the queen, and Nxd4 fails to Qh2 mate: Black wins the queen.",
   "pos": [
    {
     "ply": 18,
     "fen": "r1b1kb1r/ppqp1ppp/2n1p3/8/2B1P1n1/2N2N1P/PP2QPP1/R1B2RK1 b kq - 0 9",
     "white": false,
     "good": [
      "c6d4"
     ],
     "san": "Nd4"
    },
    {
     "ply": 20,
     "fen": "r1b1kb1r/ppqp1ppp/4p3/8/2BnP1P1/2N2N2/PP2QPP1/R1B2RK1 b kq - 0 10",
     "white": false,
     "good": [
      "d4e2"
     ],
     "san": "Nxe2+"
    }
   ]
  },
  {
   "name": {
    "it": "Il pedone e4 non è libero",
    "en": "The e4 pawn is not free"
   },
   "line": "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 O-O Qd2 Nc6 Bc4 Nxe4",
   "sol": "fxe4",
   "intro": {
    "it": "Nell’attacco Jugoslavo il Nero ha preso in e4 senza una vera combinazione.",
    "en": "In the Yugoslav Attack Black has taken on e4 without a real combination behind it."
   },
   "it": "La semplice ripresa di pedone vince un cavallo: il Nero ha solo un pedone in cambio.",
   "en": "The simple pawn recapture wins a knight: Black has only a pawn in return.",
   "pos": [
    {
     "ply": 19,
     "fen": "r1bq1rk1/pp2ppbp/2np2p1/8/2BNn3/2N1BP2/PPPQ2PP/R3K2R w KQ - 0 10",
     "white": true,
     "good": [
      "f3e4"
     ],
     "san": "fxe4"
    }
   ]
  }
 ],
 "French Defense": [
  {
   "name": {
    "it": "La donna attirata in d4",
    "en": "The queen lured to d4"
   },
   "line": "e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Bd3 cxd4 cxd4 Nxd4 Nxd4 Qxd4",
   "sol": "Bb5+ Bd7 Bxd7+ Kxd7 Qxd4",
   "intro": {
    "it": "Il Nero ha preso il secondo pedone in d4 con la donna.",
    "en": "Black has taken the second pawn on d4 with the queen."
   },
   "it": "Lo scacco in b5 scopre la donna bianca sulla colonna d: il Bianco vince la donna.",
   "en": "The check on b5 uncovers the white queen on the d-file: White wins the queen.",
   "pos": [
    {
     "ply": 17,
     "fen": "r1b1kbnr/pp3ppp/4p3/3pP3/3q4/3B4/PP3PPP/RNBQK2R w KQkq - 0 9",
     "white": true,
     "good": [
      "d3b5"
     ],
     "san": "Bb5+"
    },
    {
     "ply": 19,
     "fen": "r3kbnr/pp1b1ppp/4p3/1B1pP3/3q4/8/PP3PPP/RNBQK2R w KQkq - 2 10",
     "white": true,
     "good": [
      "b5d7"
     ],
     "san": "Bxd7+"
    },
    {
     "ply": 21,
     "fen": "r4bnr/pp1k1ppp/4p3/3pP3/3q4/8/PP3PPP/RNBQK2R w KQ - 0 11",
     "white": true,
     "good": [
      "d1d4"
     ],
     "san": "Qxd4"
    }
   ]
  }
 ],
 "Caro-Kann Defense": [
  {
   "name": {
    "it": "Matto in d6",
    "en": "Mate on d6"
   },
   "line": "e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nd7 Qe2 Ngf6",
   "sol": "Nd6#",
   "intro": {
    "it": "Il Nero ha sviluppato l’altro cavallo in f6, in modo naturale.",
    "en": "Black has developed the other knight to f6, a natural-looking move."
   },
   "it": "Il pedone e7 è inchiodato dalla donna in e2 e non può catturare: il cavallo in d6 dà matto.",
   "en": "The e7 pawn is pinned by the queen on e2 and cannot capture: the knight mates on d6.",
   "pos": [
    {
     "ply": 11,
     "fen": "r1bqkb1r/pp1npppp/2p2n2/8/3PN3/8/PPP1QPPP/R1B1KBNR w KQkq - 3 6",
     "white": true,
     "good": [
      "e4d6"
     ],
     "san": "Nd6#"
    }
   ]
  }
 ],
 "Petrov's Defense": [
  {
   "name": {
    "it": "Lo scacco di scoperta",
    "en": "The discovered check"
   },
   "line": "e4 e5 Nf3 Nf6 Nxe5 Nxe4 Qe2 Nf6",
   "sol": "Nc6+ Qe7 Nxe7",
   "intro": {
    "it": "Il Nero ha ritirato il cavallo in f6, liberando la colonna della donna bianca.",
    "en": "Black has retreated the knight to f6, opening the file for the white queen."
   },
   "it": "Il cavallo si sposta in c6 dando scacco con la donna e attaccando quella nera: la donna è persa.",
   "en": "The knight jumps to c6, giving check from the queen and hitting the black queen: she is lost.",
   "pos": [
    {
     "ply": 9,
     "fen": "rnbqkb1r/pppp1ppp/5n2/4N3/8/8/PPPPQPPP/RNB1KB1R w KQkq - 2 5",
     "white": true,
     "good": [
      "e5c6"
     ],
     "san": "Nc6+"
    },
    {
     "ply": 11,
     "fen": "rnb1kb1r/ppppqppp/2N2n2/8/8/8/PPPPQPPP/RNB1KB1R w KQkq - 4 6",
     "white": true,
     "good": [
      "c6e7"
     ],
     "san": "Nxe7"
    }
   ]
  },
  {
   "name": {
    "it": "L’inchiodatura che non c’è",
    "en": "The pin that is not there"
   },
   "line": "e4 e5 Nf3 Nf6 Nxe5 Nc6 Nxc6 dxc6 d3 Bc5 Bg5",
   "sol": "Nxe4",
   "intro": {
    "it": "Il Bianco ha inchiodato il cavallo con Bg5 e si sente al sicuro.",
    "en": "White has pinned the knight with Bg5 and feels safe."
   },
   "it": "Il cavallo si muove lo stesso: se Bxd8, segue Bxf2+ Ke2 Bg4 matto.",
   "en": "The knight moves anyway: if Bxd8, then Bxf2+ Ke2 Bg4 is mate.",
   "pos": [
    {
     "ply": 12,
     "fen": "r1bqk2r/ppp2ppp/2p2n2/2b3B1/4P3/3P4/PPP2PPP/RN1QKB1R b KQkq - 2 6",
     "white": false,
     "good": [
      "f6e4"
     ],
     "san": "Nxe4"
    }
   ]
  }
 ],
 "Philidor Defense": [
  {
   "name": {
    "it": "Matto di Légal con ...h6",
    "en": "Légal’s mate with ...h6"
   },
   "line": "e4 e5 Nf3 d6 Bc4 h6 Nc3 Bg4 Nxe5 Bxd1",
   "sol": "Bxf7+ Ke7 Nd5#",
   "intro": {
    "it": "Il Nero ha perso un tempo con ...h6 e ora ha appena preso la donna.",
    "en": "Black wasted a move on ...h6 and has just taken the queen."
   },
   "it": "Scacco in f7 e matto in d5: la donna persa non conta più.",
   "en": "Check on f7 and mate on d5: the lost queen no longer matters.",
   "pos": [
    {
     "ply": 11,
     "fen": "rn1qkbnr/ppp2pp1/3p3p/4N3/2B1P3/2N5/PPPP1PPP/R1BbK2R w KQkq - 0 6",
     "white": true,
     "good": [
      "c4f7"
     ],
     "san": "Bxf7+"
    },
    {
     "ply": 13,
     "fen": "rn1q1bnr/ppp1kBp1/3p3p/4N3/4P3/2N5/PPPP1PPP/R1BbK2R w KQ - 1 7",
     "white": true,
     "good": [
      "c3d5"
     ],
     "san": "Nd5#"
    }
   ]
  }
 ],
 "King's Gambit": [
  {
   "name": {
    "it": "Non prendere in e5",
    "en": "Do not take on e5"
   },
   "line": "e4 e5 f4 Bc5 fxe5",
   "sol": "Qh4+ g3 Qxe4+ Qe2 Qxh1",
   "intro": {
    "it": "Il Bianco ha catturato il pedone e5: un errore classico del Gambetto di Re.",
    "en": "White has captured the e5 pawn: a classic King’s Gambit mistake."
   },
   "it": "Lo scacco in h4 e poi la presa in e4 con scacco fanno cadere la torre in h1.",
   "en": "The check on h4 followed by taking on e4 with check wins the rook on h1.",
   "pos": [
    {
     "ply": 6,
     "fen": "rnbqk1nr/pppp1ppp/8/2b1P3/4P3/8/PPPP2PP/RNBQKBNR b KQkq - 0 3",
     "white": false,
     "good": [
      "d8h4"
     ],
     "san": "Qh4+"
    },
    {
     "ply": 8,
     "fen": "rnb1k1nr/pppp1ppp/8/2b1P3/4P2q/6P1/PPPP3P/RNBQKBNR b KQkq - 0 4",
     "white": false,
     "good": [
      "h4e4"
     ],
     "san": "Qxe4+"
    },
    {
     "ply": 10,
     "fen": "rnb1k1nr/pppp1ppp/8/2b1P3/4q3/6P1/PPPPQ2P/RNB1KBNR b KQkq - 1 5",
     "white": false,
     "good": [
      "e4h1"
     ],
     "san": "Qxh1"
    }
   ]
  }
 ],
 "Bishop's Opening": [
  {
   "name": {
    "it": "Il matto del barbiere",
    "en": "The scholar’s mate"
   },
   "line": "e4 e5 Bc4 Nc6 Qh5 Nf6",
   "sol": "Qxf7#",
   "intro": {
    "it": "Il Nero ha attaccato la donna con ...Nf6 senza difendere f7.",
    "en": "Black has attacked the queen with ...Nf6 without defending f7."
   },
   "it": "La donna prende in f7, protetta dall’alfiere: è matto.",
   "en": "The queen takes on f7, protected by the bishop: it is mate.",
   "pos": [
    {
     "ply": 7,
     "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4",
     "white": true,
     "good": [
      "h5f7"
     ],
     "san": "Qxf7#"
    }
   ]
  },
  {
   "name": {
    "it": "La donna entra in h5",
    "en": "The queen arrives on h5"
   },
   "line": "e4 e5 Bc4 Nf6 d3 c6 Nf3 d5 Bb3 Bd6 Nc3 dxe4 Ng5 O-O Ncxe4 Nxe4 Nxe4 h6",
   "sol": "Qh5",
   "intro": {
    "it": "Il Nero ha giocato ...h6, una mossa di attesa che indebolisce l’arrocco.",
    "en": "Black has played ...h6, a waiting move that weakens the castled king."
   },
   "it": "La donna in h5 attacca subito h6: l’alfiere c1 minaccia di sacrificarsi e il re nero è sotto attacco.",
   "en": "The queen on h5 targets h6 at once: the c1 bishop threatens to strike and the black king is under attack.",
   "pos": [
    {
     "ply": 19,
     "fen": "rnbq1rk1/pp3pp1/2pb3p/4p3/4N3/1B1P4/PPP2PPP/R1BQK2R w KQ - 0 10",
     "white": true,
     "good": [
      "d1h5"
     ],
     "san": "Qh5"
    }
   ]
  }
 ],
 "Dutch Defense": [
  {
   "name": {
    "it": "Il matto con l’alfiere in g6",
    "en": "The bishop mate on g6"
   },
   "line": "d4 f5 Bg5 h6 Bh4 g5 Bg3 f4 e3 h5 Bd3 Rh6",
   "sol": "Qxh5+ Rxh5 Bg6#",
   "intro": {
    "it": "Il Nero ha difeso il pedone h5 con la torre invece di chiudere la diagonale.",
    "en": "Black has defended the h5 pawn with the rook instead of closing the diagonal."
   },
   "it": "Il sacrificio di donna in h5 toglie la torre dalla sesta traversa: l’alfiere in g6 dà matto.",
   "en": "The queen sacrifice on h5 drags the rook off the sixth rank: the bishop mates on g6.",
   "pos": [
    {
     "ply": 13,
     "fen": "rnbqkbn1/ppppp3/7r/6pp/3P1p2/3BP1B1/PPP2PPP/RN1QK1NR w KQq - 2 7",
     "white": true,
     "good": [
      "d1h5"
     ],
     "san": "Qxh5+"
    },
    {
     "ply": 15,
     "fen": "rnbqkbn1/ppppp3/8/6pr/3P1p2/3BP1B1/PPP2PPP/RN2K1NR w KQq - 0 8",
     "white": true,
     "good": [
      "d3g6"
     ],
     "san": "Bg6#"
    }
   ]
  }
 ],
 "Queen's Gambit": [
  {
   "name": {
    "it": "La trappola dell’elefante",
    "en": "The Elephant Trap"
   },
   "line": "d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 cxd5 exd5 Nxd5",
   "sol": "Nxd5 Bxd8 Bb4+",
   "intro": {
    "it": "Il Bianco ha preso in d5 contando sull’inchiodatura del cavallo f6.",
    "en": "White has taken on d5, trusting the pin on the f6 knight."
   },
   "it": "Il cavallo prende comunque; dopo Bxd8 lo scacco in b4 restituisce la donna e il Nero resta con un pezzo in più.",
   "en": "The knight takes anyway; after Bxd8 the check on b4 wins the queen back and Black stays a piece up.",
   "pos": [
    {
     "ply": 12,
     "fen": "r1bqkb1r/pppn1ppp/5n2/3N2B1/3P4/8/PP2PPPP/R2QKBNR b KQkq - 0 6",
     "white": false,
     "good": [
      "f6d5"
     ],
     "san": "Nxd5"
    },
    {
     "ply": 14,
     "fen": "r1bBkb1r/pppn1ppp/8/3n4/3P4/8/PP2PPPP/R2QKBNR b KQkq - 0 7",
     "white": false,
     "good": [
      "f8b4"
     ],
     "san": "Bb4+"
    }
   ]
  },
  {
   "name": {
    "it": "La trappola di Lasker (Albin)",
    "en": "Lasker Trap (Albin)"
   },
   "line": "d4 d5 c4 e5 dxe5 d4 e3 Bb4+ Bd2 dxe3 Bxb4",
   "sol": "exf2+ Kxf2 Qxd1",
   "intro": {
    "it": "Il Bianco ha preso l’alfiere in b4, trascurando il pedone in e3.",
    "en": "White has taken the bishop on b4, overlooking the e3 pawn."
   },
   "it": "Lo scacco in f2 allontana il re dalla donna, che cade in d1.",
   "en": "The check on f2 pulls the king away from the queen, which falls on d1.",
   "pos": [
    {
     "ply": 12,
     "fen": "rnbqk1nr/ppp2ppp/8/4P3/1BP5/4p3/PP3PPP/RN1QKBNR b KQkq - 0 6",
     "white": false,
     "good": [
      "e3f2"
     ],
     "san": "exf2+"
    },
    {
     "ply": 14,
     "fen": "rnbqk1nr/ppp2ppp/8/4P3/1BP5/8/PP3KPP/RN1Q1BNR b kq - 0 7",
     "white": false,
     "good": [
      "d8d1"
     ],
     "san": "Qxd1"
    }
   ]
  }
 ]
};
