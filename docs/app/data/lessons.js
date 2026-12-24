// Lezioni sulle aperture principali: mosse chiave commentate, trappole e cosa fare se l'avversario devia.
// Chiave = famiglia di data/guides.js. «line»: mosse SAN; steps[].ply = numero di semi-mosse da giocare per mostrare la posizione.
// traps[].side = chi vince (w/b). Le linee sono controllate dai test (legali) e con Stockfish (scripts/verify-lines.cjs).
export const LESSONS = {
 "Italian Game": {
  "line": "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2 d5",
  "steps": [
   {
    "ply": 5,
    "it": "3.Bc4: l'alfiere punta f7, il punto più debole del Nero (difeso solo dal re). Sviluppa un pezzo e prepara l'arrocco.",
    "en": "3.Bc4: the bishop eyes f7, Black's weakest point (guarded only by the king). It develops a piece and prepares castling."
   },
   {
    "ply": 7,
    "it": "4.c3: prepara d4 per prendere il centro. L'alternativa lenta è 4.d3 (Giuoco Pianissimo): meno teoria, gioco di manovra.",
    "en": "4.c3: prepares d4 to take the centre. The slow alternative is 4.d3 (Giuoco Pianissimo): less theory, manoeuvring play."
   },
   {
    "ply": 9,
    "it": "5.d4: la rottura centrale. Dopo ...exd4 cxd4 il Bianco ha un bel centro di pedoni e lo spazio.",
    "en": "5.d4: the central break. After ...exd4 cxd4 White has a fine pawn centre and more space."
   },
   {
    "ply": 12,
    "it": "6...Bb4+: lo scacco tipico del Nero, che guadagna tempo. Dopo 7.Bd2 Bxd2+ 8.Nbxd2 il Bianco tiene il centro.",
    "en": "6...Bb4+: Black's typical check, gaining time. After 7.Bd2 Bxd2+ 8.Nbxd2 White keeps the centre."
   },
   {
    "ply": 16,
    "it": "8...d5!: la mossa liberatrice. Il Nero contrasta il centro e raggiunge una posizione equilibrata.",
    "en": "8...d5!: the freeing move. Black challenges the centre and reaches an equal position."
   }
  ],
  "traps": [
   {
    "name": {
     "it": "Matto di Légal",
     "en": "Légal's mate"
    },
    "side": "w",
    "puzzle": 9,
    "line": "e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6 Nxe5 Bxd1 Bxf7+ Ke7 Nd5",
    "it": "Se il Nero ignora la minaccia e gioca 4...g6?, il Bianco sacrifica la donna: 5.Nxe5! Bxd1 6.Bxf7+ Ke7 7.Nd5 è matto con soli pezzi minori. Lezione: non lasciare un pezzo inchiodato (Bg4 contro Dd1) senza controllare cosa succede in e5.",
    "en": "If Black ignores the threat with 4...g6?, White sacrifices the queen: 5.Nxe5! Bxd1 6.Bxf7+ Ke7 7.Nd5 is mate with minor pieces only. Lesson: before pinning the queen with ...Bg4, check what happens on e5."
   },
   {
    "name": {
     "it": "Attacco al fegato fritto",
     "en": "Fried Liver Attack"
    },
    "side": "w",
    "line": "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3",
    "it": "Contro i Due Cavalli (3...Nf6) 4.Ng5 d5 5.exd5 Nxd5?! 6.Nxf7 espone il re nero. È molto teorica: il Nero può evitarla con 5...Na5 (con ...c6 e ...h6 dopo il ritiro dell'alfiere).",
    "en": "Against the Two Knights (3...Nf6) 4.Ng5 d5 5.exd5 Nxd5?! 6.Nxf7 exposes the black king. It is very theoretical: Black can avoid it with 5...Na5 (then ...c6 and ...h6 after the bishop retreats)."
   }
  ],
  "dev": [
   {
    "name": {
     "it": "Il Nero gioca 3...Nf6 (Due Cavalli)",
     "en": "Black plays 3...Nf6 (Two Knights)"
    },
    "line": "e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 c3 d6",
    "it": "Se il Nero risponde 3...Nf6, 4.d3 è la via solida (stesso schema del Giuoco Pianissimo); 4.Ng5 è più aggressiva ma richiede teoria.",
    "en": "If Black answers 3...Nf6, 4.d3 is the solid way (same set-up as the Giuoco Pianissimo); 4.Ng5 is more aggressive but needs theory."
   }
  ]
 },
 "Ruy Lopez": {
  "line": "e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O",
  "steps": [
   {
    "ply": 5,
    "it": "3.Bb5: l'alfiere attacca il cavallo che difende e5. Non minaccia di vincere subito il pedone, ma toglie al Nero un difensore del centro.",
    "en": "3.Bb5: the bishop attacks the knight that defends e5. It does not win the pawn at once, but it removes a defender of Black's centre."
   },
   {
    "ply": 7,
    "it": "4.Ba4: dopo ...a6 l'alfiere si ritira mantenendo la pressione. Prendere subito su c6 cede la coppia degli alfieri al Nero.",
    "en": "4.Ba4: after ...a6 the bishop retreats while keeping the pressure. Capturing on c6 at once gives Black the bishop pair."
   },
   {
    "ply": 9,
    "it": "5.O-O: il Bianco arrocca. Se il Nero prende 5...Nxe4, il Bianco ha compensazione con 6.d4.",
    "en": "5.O-O: White castles. If Black takes 5...Nxe4, White gets compensation with 6.d4."
   },
   {
    "ply": 11,
    "it": "6.Re1: la torre difende e4, così il Nero non può più prenderlo. Poi il Bianco gioca Bb3, c3 e d4.",
    "en": "6.Re1: the rook defends e4 so Black can no longer take it. Then White plays Bb3, c3 and d4."
   },
   {
    "ply": 15,
    "it": "8.c3: prepara d4 e lascia a Bb3 la casa c2. È il piano classico della Spagnola chiusa: tenere la tensione e costruire il centro.",
    "en": "8.c3: prepares d4 and gives the b3 bishop the c2 square. It is the classical plan of the closed Ruy Lopez: keep the tension and build the centre."
   }
  ],
  "traps": [
   {
    "name": {
     "it": "Trappola dell'Arca di Noè",
     "en": "Noah's Ark Trap"
    },
    "side": "b",
    "puzzle": 22,
    "line": "e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 d4 b5 Bb3 Nxd4 Nxd4 exd4 Qxd4 c5 Qd5 Be6 Qc6+ Bd7 Qd5 c4",
    "it": "Contro la Spagnola con ...d6, se il Bianco gioca d4 in fretta, il Nero può intrappolare l'alfiere b3 con i pedoni: ...b5, ...c5 e ...c4. Il Nero vince un pezzo.",
    "en": "Against the Ruy Lopez with ...d6, if White rushes d4, Black can trap the b3 bishop with pawns: ...b5, ...c5 and ...c4. Black wins a piece."
   }
  ],
  "dev": [
   {
    "name": {
     "it": "Il Nero gioca 3...Nf6 (Berlino)",
     "en": "Black plays 3...Nf6 (Berlin)"
    },
    "line": "e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5 Qxd8+ Kxd8",
    "it": "Nella Berlino si arriva presto a un finale senza donne: solido per il Nero (il «muro di Berlino»), con una piccola pressione per il Bianco. Non cercare un attacco: gioca il finale.",
    "en": "In the Berlin you soon reach a queenless endgame: solid for Black (the “Berlin Wall”), with a small edge for White. Do not look for an attack: play the endgame."
   }
  ]
 },
 "Sicilian Defense": {
  "line": "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3 e5 Nb3 Be6",
  "steps": [
   {
    "ply": 2,
    "it": "1...c5: il Nero non copia il Bianco: sceglie una lotta asimmetrica, con gioco sulla colonna c (lato di donna).",
    "en": "1...c5: Black does not copy White: it chooses an unbalanced fight, with play on the c-file (queenside)."
   },
   {
    "ply": 5,
    "it": "3.d4: il Bianco apre il centro, cedendo un pedone laterale (c) in cambio di uno centrale (d).",
    "en": "3.d4: White opens the centre, trading a wing pawn (c) for a central one (d)."
   },
   {
    "ply": 7,
    "it": "4.Nxd4: cavallo centrale e vantaggio di sviluppo per il Bianco; il Nero ha la colonna c semiaperta e più spazio sul lato di donna.",
    "en": "4.Nxd4: a central knight and a lead in development for White; Black has the half-open c-file and more room on the queenside."
   },
   {
    "ply": 10,
    "it": "5...a6 (Najdorf): toglie b5 al Bianco, prepara ...e5 o ...b5 e lascia flessibile la scelta del Nero.",
    "en": "5...a6 (Najdorf): takes b5 from White, prepares ...e5 or ...b5 and keeps Black's options open."
   },
   {
    "ply": 12,
    "it": "6...e5: dopo 6.Be3 il Nero prende spazio al centro e caccia il cavallo; il Bianco ha una struttura solida e attacca spesso con f3, Qd2 e g4.",
    "en": "6...e5: after 6.Be3 Black takes central space and kicks the knight; White has a solid structure and often attacks with f3, Qd2 and g4."
   }
  ],
  "traps": [],
  "dev": [
   {
    "name": {
     "it": "Il Bianco gioca 2.c3 (Alapin)",
     "en": "White plays 2.c3 (Alapin)"
    },
    "line": "e4 c5 c3 d5 exd5 Qxd5 d4 Nf6",
    "it": "Contro 2.c3 il Bianco prepara d4 senza permettere ...cxd4 Nxd4. Il Nero può rispondere 2...d5 (come qui) o 2...Nf6: in entrambi i casi il centro si apre subito.",
    "en": "With 2.c3 White prepares d4 without allowing ...cxd4 Nxd4. Black can answer 2...d5 (as here) or 2...Nf6: either way the centre opens at once."
   }
  ]
 },
 "French Defense": {
  "line": "e4 e6 d4 d5 Nc3 Nf6 Bg5 Be7 e5 Nfd7 Bxe7 Qxe7 f4 O-O Nf3 c5",
  "steps": [
   {
    "ply": 4,
    "it": "2...d5: il Nero contesta subito e4. La struttura e6–d5 è solida, ma l'alfiere campochiaro (c8) resta chiuso dietro i pedoni.",
    "en": "2...d5: Black challenges e4 at once. The e6–d5 structure is solid, but the light-squared bishop (c8) stays shut in behind the pawns."
   },
   {
    "ply": 5,
    "it": "3.Nc3 difende e4; 3...Nf6 lo attacca di nuovo. Il Bianco deve decidere: spingere e5, scambiare o difendere.",
    "en": "3.Nc3 defends e4; 3...Nf6 attacks it again. White must decide: push e5, exchange or defend."
   },
   {
    "ply": 9,
    "it": "5.e5: il Bianco guadagna spazio e il cavallo f6 deve ritirarsi. Il Nero accetta la catena di pedoni d4–e5 e la colpirà alla base.",
    "en": "5.e5: White gains space and the f6 knight must retreat. Black accepts the d4–e5 pawn chain and will hit it at its base."
   },
   {
    "ply": 16,
    "it": "8...c5: colpisce la base della catena (d4). È il contro-gioco tipico del Nero nella Francese: senza ...c5 si resta passivi.",
    "en": "8...c5: hits the base of the chain (d4). It is Black's typical counterplay in the French: without ...c5 you stay passive."
   }
  ],
  "traps": [],
  "dev": [
   {
    "name": {
     "it": "Il Bianco gioca 3.e5 (Avanzata)",
     "en": "White plays 3.e5 (Advance)"
    },
    "line": "e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6",
    "it": "Nell'Avanzata il Bianco prende spazio. Il Nero colpisce subito la base con ...c5 e mette pressione con ...Nc6 e ...Qb6 su d4 e b2.",
    "en": "In the Advance White takes space. Black hits the base at once with ...c5 and adds pressure with ...Nc6 and ...Qb6 against d4 and b2."
   }
  ]
 },
 "Caro-Kann Defense": {
  "line": "e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng3 Bg6 h4 h6 Nf3 Nd7",
  "steps": [
   {
    "ply": 2,
    "it": "1...c6: prepara ...d5 con un pedone che lo difende senza chiudere l'alfiere campochiaro, come invece accade nella Francese.",
    "en": "1...c6: prepares ...d5 with a pawn that supports it without shutting in the light-squared bishop, unlike in the French."
   },
   {
    "ply": 6,
    "it": "3...dxe4: il Nero toglie il pedone dal centro e il Bianco deve riprendere col cavallo.",
    "en": "3...dxe4: Black removes the pawn from the centre and White must recapture with the knight."
   },
   {
    "ply": 8,
    "it": "4...Bf5: l'alfiere esce fuori dalla catena di pedoni prima di ...e6. È il motivo per cui si gioca la Caro-Kann.",
    "en": "4...Bf5: the bishop comes out of the pawn chain before ...e6. This is the whole point of the Caro-Kann."
   },
   {
    "ply": 9,
    "it": "5.Ng3 Bg6: l'alfiere si mette al sicuro e continua a controllare la diagonale verso e4.",
    "en": "5.Ng3 Bg6: the bishop reaches safety and keeps eyeing the diagonal towards e4."
   },
   {
    "ply": 11,
    "it": "6.h4 h6: il Bianco minaccia h5 per intrappolare l'alfiere; ...h6 gli lascia la ritirata su h7.",
    "en": "6.h4 h6: White threatens h5 to trap the bishop; ...h6 gives it the h7 retreat."
   }
  ],
  "traps": [
   {
    "name": {
     "it": "Matto in d6",
     "en": "Mate on d6"
    },
    "side": "w",
    "puzzle": 11,
    "line": "e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nd7 Qe2 Ngf6 Nd6",
    "it": "Dopo 4...Nd7 5.Qe2 il Nero non deve giocare 5...Ngf6??: 6.Nd6 è matto, perché il cavallo in d7 blocca la fuga del re e la donna in e2 controlla la colonna e (il re non può andare in e7). Meglio 5...e6 o 5...Nb6.",
    "en": "After 4...Nd7 5.Qe2 Black must not play 5...Ngf6??: 6.Nd6 is mate, because the d7 knight blocks the king's escape and the queen on e2 controls the e-file (the king cannot go to e7). Better is 5...e6 or 5...Nb6."
   }
  ],
  "dev": [
   {
    "name": {
     "it": "Il Bianco gioca 3.e5 (Avanzata)",
     "en": "White plays 3.e5 (Advance)"
    },
    "line": "e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 c5",
    "it": "Nell'Avanzata il Nero porta fuori l'alfiere con 3...Bf5 prima di chiudersi con ...e6, poi colpisce la base della catena con ...c5.",
    "en": "In the Advance Black brings the bishop out with 3...Bf5 before closing with ...e6, then hits the base of the chain with ...c5."
   }
  ]
 },
 "Scandinavian Defense": {
  "line": "e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 c6 Bc4 Bf5",
  "steps": [
   {
    "ply": 2,
    "it": "1...d5: il Nero sfida subito e4 e cambia un pedone. Nessuna teoria da imparare a lungo: l'idea è semplice.",
    "en": "1...d5: Black challenges e4 at once and trades a pawn. Little theory to memorise: the idea is simple."
   },
   {
    "ply": 4,
    "it": "2...Qxd5: riprende subito il pedone, ma la donna esce molto presto e può essere attaccata.",
    "en": "2...Qxd5: recaptures at once, but the queen comes out very early and can be attacked."
   },
   {
    "ply": 5,
    "it": "3.Nc3: attacca la donna e guadagna un tempo. Il Nero deve spostarla di nuovo.",
    "en": "3.Nc3: attacks the queen and gains a tempo. Black has to move it again."
   },
   {
    "ply": 6,
    "it": "3...Qa5: la donna resta attiva e controlla la diagonale a5–e1. Alternative: 3...Qd6 e 3...Qd8.",
    "en": "3...Qa5: the queen stays active and controls the a5–e1 diagonal. Alternatives: 3...Qd6 and 3...Qd8."
   },
   {
    "ply": 12,
    "it": "Il Nero sviluppa ...Nf6, ...c6, ...Bf5 e ottiene una posizione solida; la donna è già a posto e può ora aiutare.",
    "en": "Black develops ...Nf6, ...c6, ...Bf5 and gets a solid position; the queen is already placed and can now help."
   }
  ],
  "traps": [],
  "dev": []
 },
 "Queen's Gambit": {
  "line": "d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 Nbd7 Rc1 c6",
  "steps": [
   {
    "ply": 3,
    "it": "2.c4: il Bianco attacca d5 per deviare il pedone nero e prendere il centro con c e d. Non è un vero gambetto: il pedone si riprende quasi sempre.",
    "en": "2.c4: White attacks d5 to deflect Black's pawn and take the centre with c and d. It is not a true gambit: the pawn is almost always regained."
   },
   {
    "ply": 4,
    "it": "2...e6 (Rifiutato): difende d5 con una struttura solida; il prezzo è l'alfiere campochiaro (c8) che resta chiuso.",
    "en": "2...e6 (Declined): defends d5 with a solid structure; the price is the light-squared bishop (c8) staying shut in."
   },
   {
    "ply": 7,
    "it": "4.Bg5: inchioda il cavallo f6 e aumenta la pressione su d5. È la sistemazione classica del Bianco.",
    "en": "4.Bg5: pins the f6 knight and increases the pressure on d5. It is White's classical set-up."
   },
   {
    "ply": 14,
    "it": "Il Bianco ha più spazio; il Nero è solido. Il piano nero è liberare il gioco con ...dxc4 e ...e5 (o scambiare pezzi per alleggerire la posizione).",
    "en": "White has more space; Black is solid. Black's plan is to free the game with ...dxc4 and ...e5 (or to trade pieces to relieve the cramp)."
   }
  ],
  "traps": [
   {
    "name": {
     "it": "Trappola dell'Elefante",
     "en": "Elephant Trap"
    },
    "side": "b",
    "puzzle": 12,
    "line": "d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 cxd5 exd5 Nxd5 Nxd5 Bxd8 Bb4+ Qd2 Bxd2+ Kxd2 Kxd8",
    "it": "Se il Bianco prende il pedone d5 con il cavallo (6.Nxd5?), il Nero dà scacco e vince un pezzo: 6...Nxd5! 7.Bxd8 Bb4+ 8.Qd2 Bxd2+ 9.Kxd2 Kxd8. La donna sembra persa ma il Nero la ricompra con interessi.",
    "en": "If White takes the d5 pawn with the knight (6.Nxd5?), Black checks and wins a piece: 6...Nxd5! 7.Bxd8 Bb4+ 8.Qd2 Bxd2+ 9.Kxd2 Kxd8. The queen seems lost but Black wins it back with interest."
   }
  ],
  "dev": [
   {
    "name": {
     "it": "Il Nero prende 2...dxc4 (Accettato)",
     "en": "Black takes 2...dxc4 (Accepted)"
    },
    "line": "d4 d5 c4 dxc4 Nf3 Nf6 e3 e6 Bxc4 c5",
    "it": "Se il Nero accetta il pedone, non cercare di recuperarlo a tutti i costi: sviluppa con Nf3 ed e3 e riprendi con Bxc4. Il Nero ha ceduto spazio al centro e dovrà liberarsi con ...c5.",
    "en": "If Black accepts the pawn, do not hurry to win it back: develop with Nf3 and e3 and recapture with Bxc4. Black has given up central space and will need ...c5 to free the game."
   }
  ]
 },
 "Slav Defense": {
  "line": "d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5 e3 e6 Bxc4 Bb4",
  "steps": [
   {
    "ply": 4,
    "it": "2...c6: difende d5 senza chiudere l'alfiere campochiaro. Questa è l'idea della Slava rispetto al Gambetto rifiutato.",
    "en": "2...c6: defends d5 without shutting in the light-squared bishop. This is the Slav's idea compared with the Queen's Gambit Declined."
   },
   {
    "ply": 8,
    "it": "4...dxc4: ora il Nero può tenere il pedone con ...b5 se il Bianco non reagisce, oppure sviluppare con calma.",
    "en": "4...dxc4: Black can now try to keep the pawn with ...b5 if White does not react, or just develop calmly."
   },
   {
    "ply": 9,
    "it": "5.a4: impedisce ...b5 e tiene sotto controllo il pedone c4: il Bianco lo riprenderà quando sarà il momento.",
    "en": "5.a4: prevents ...b5 and keeps the c4 pawn under control: White will take it back when the time is right."
   },
   {
    "ply": 10,
    "it": "5...Bf5: l'alfiere esce prima di ...e6, ed è il vero motivo per cui il Nero ha scelto la Slava.",
    "en": "5...Bf5: the bishop comes out before ...e6 and is the real reason Black chose the Slav."
   },
   {
    "ply": 13,
    "it": "7.Bxc4 Bb4: il Bianco ha ripreso il pedone, il Nero ha sviluppato tutti i pezzi con una struttura sana.",
    "en": "7.Bxc4 Bb4: White has regained the pawn, Black has developed all pieces with a healthy structure."
   }
  ],
  "traps": [],
  "dev": []
 },
 "London System": {
  "line": "d4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6 Bg3 O-O Nbd2 c5 c3 Nc6",
  "steps": [
   {
    "ply": 3,
    "it": "2.Bf4: l'alfiere campochiaro esce prima di giocare e3, così non resta chiuso. È l'idea di tutto il sistema.",
    "en": "2.Bf4: the dark-squared bishop comes out before e3, so it is not shut in. It is the idea of the whole system."
   },
   {
    "ply": 5,
    "it": "3.e3: rafforza il centro e prepara Bd3. Il Bianco gioca quasi le stesse mosse contro qualsiasi difesa.",
    "en": "3.e3: strengthens the centre and prepares Bd3. White plays almost the same moves against any defence."
   },
   {
    "ply": 9,
    "it": "5.Bg3: dopo ...Bd6 l'alfiere si ritira. Se il Nero lo cambia, hxg3 apre la colonna h e rafforza il controllo di e5.",
    "en": "5.Bg3: after ...Bd6 the bishop retreats. If Black trades it, hxg3 opens the h-file and strengthens control of e5."
   },
   {
    "ply": 13,
    "it": "7.c3: completa la «piramide» di pedoni c3–d4–e3 e protegge d4. Poi Bd3, Qe2 e un'avanzata in e4 o l'idea Ne5.",
    "en": "7.c3: completes the c3–d4–e3 pawn «pyramid» and protects d4. Then Bd3, Qe2 and an advance with e4 or the Ne5 idea."
   }
  ],
  "traps": [],
  "dev": [
   {
    "name": {
     "it": "Il Nero gioca ...c5 e ...Qb6",
     "en": "Black plays ...c5 and ...Qb6"
    },
    "line": "d4 d5 Bf4 c5 e3 Nc6 c3 Qb6 Qb3 c4 Qxb6 axb6",
    "it": "La donna nera attacca b2: rispondi Qb3 (o Qc1) e non perdere il pedone. Se il Nero cambia le donne con ...c4, ha i pedoni doppiati su b6 e b7 ma in cambio la colonna a aperta: la posizione è equilibrata.",
    "en": "Black's queen attacks b2: answer Qb3 (or Qc1) and do not lose the pawn. If Black trades queens with ...c4, it gets doubled pawns on b6 and b7 but an open a-file in return: the position is balanced."
   }
  ]
 },
 "King's Indian Defense": {
  "line": "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7",
  "steps": [
   {
    "ply": 4,
    "it": "2...g6 e 3...Bg7: il Nero fianchetta l'alfiere di re e non occupa il centro. Lo lascerà costruire al Bianco per poi attaccarlo.",
    "en": "2...g6 and 3...Bg7: Black fianchettoes the king's bishop and does not occupy the centre. It lets White build it up and attacks it later."
   },
   {
    "ply": 7,
    "it": "4.e4: il Bianco costruisce il grande centro (c4, d4, e4). È la sfida che il Nero accetta di proposito.",
    "en": "4.e4: White builds the big centre (c4, d4, e4). This is the challenge Black accepts on purpose."
   },
   {
    "ply": 12,
    "it": "6...e5: attacca d4 con il pedone, la rottura centrale tipica. Se il Bianco gioca d5, il centro si chiude.",
    "en": "6...e5: attacks d4 with the pawn, the typical central break. If White plays d5, the centre closes."
   },
   {
    "ply": 15,
    "it": "8.d5: il Bianco chiude il centro. Ora lui attacca sul lato di donna con c5, il Nero sul lato di re con ...f5 e ...g5.",
    "en": "8.d5: White closes the centre. Now White attacks on the queenside with c5, Black on the kingside with ...f5 and ...g5."
   },
   {
    "ply": 16,
    "it": "8...Ne7: prepara ...Nd7 e ...f5. Una corsa agli attacchi: vince chi è più veloce, quindi non perdere tempo.",
    "en": "8...Ne7: prepares ...Nd7 and ...f5. A race of attacks: whoever is faster wins, so do not lose time."
   }
  ],
  "traps": [],
  "dev": [
   {
    "name": {
     "it": "Il Bianco gioca 3.g3 (Fianchetto)",
     "en": "White plays 3.g3 (Fianchetto)"
    },
    "line": "d4 Nf6 c4 g6 g3 Bg7 Bg2 O-O Nc3 d6 Nf3",
    "it": "Nella variante del fianchetto il gioco è più lento e meno tattico. Il Nero mantiene lo stesso piano: ...d6, ...Nbd7 e ...e5, senza fretta.",
    "en": "In the fianchetto line play is slower and less tactical. Black keeps the same plan: ...d6, ...Nbd7 and ...e5, without hurry."
   }
  ]
 },
 "Scotch Game": {
  "line": "e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3 Qf6 c3 Nge7 Bc4 Ne5",
  "steps": [
   {
    "ply": 5,
    "it": "3.d4: il Bianco sfida subito il centro. Se il Nero prende, il cavallo riprende e diventa centrale.",
    "en": "3.d4: White challenges the centre at once. If Black takes, the knight recaptures and becomes central."
   },
   {
    "ply": 7,
    "it": "4.Nxd4: cavallo in centro e più spazio. Il Bianco apre il gioco quando è già sviluppato meglio.",
    "en": "4.Nxd4: a central knight and more space. White opens the game while ahead in development."
   },
   {
    "ply": 8,
    "it": "4...Bc5: l'alfiere attacca il cavallo e pesa sul centro: il Bianco deve difenderlo.",
    "en": "4...Bc5: the bishop attacks the knight and presses on the centre: White has to defend it."
   },
   {
    "ply": 9,
    "it": "5.Be3: difende il cavallo e sviluppa; il Nero risponde spesso con ...Qf6 per attaccare d4 e c3.",
    "en": "5.Be3: defends the knight and develops; Black often answers ...Qf6 to hit d4 and c3."
   },
   {
    "ply": 11,
    "it": "6.c3: difende d4 e prepara Bc4 e O-O. Il Bianco ha lo spazio, il Nero un gioco facile e attivo.",
    "en": "6.c3: defends d4 and prepares Bc4 and O-O. White has the space, Black easy and active play."
   }
  ],
  "traps": [],
  "dev": [
   {
    "name": {
     "it": "Il Nero gioca 4...Nf6 (Mieses)",
     "en": "Black plays 4...Nf6 (Mieses)"
    },
    "line": "e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nxc6 bxc6 e5 Qe7 Qe2 Nd5 c4 Ba6",
    "it": "Nella variante Mieses il Nero ha i pedoni doppiati su c ma anche la coppia degli alfieri e attività: dopo 8.c4 Ba6 il re bianco non può arroccare facilmente. Gioco aperto e tattico.",
    "en": "In the Mieses variation Black has doubled c-pawns but also activity: after 8.c4 Ba6 White cannot castle easily. Open, tactical play."
   }
  ]
 },
 "Vienna Game": {
  "line": "e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4 Nf3 Be7 d4 O-O Bd3 f5",
  "steps": [
   {
    "ply": 3,
    "it": "2.Nc3: sviluppa e tiene aperta la scelta tra f4 (gambetto) e Bc4/g3 (gioco tranquillo) senza impegnare ancora il cavallo di re.",
    "en": "2.Nc3: develops and keeps the choice open between f4 (the gambit) and Bc4/g3 (quiet play) without committing the king's knight yet."
   },
   {
    "ply": 5,
    "it": "3.f4: il Gambetto Viennese. Il Bianco apre la colonna f e punta a un centro con e4 e d4.",
    "en": "3.f4: the Vienna Gambit. White opens the f-file and aims for a centre with e4 and d4."
   },
   {
    "ply": 6,
    "it": "3...d5: la risposta classica: il Nero contrattacca subito al centro invece di difendere.",
    "en": "3...d5: the classical reply: Black counterattacks in the centre at once instead of defending."
   },
   {
    "ply": 8,
    "it": "4...Nxe4: il Nero riprende il pedone e porta il cavallo al centro. Il Bianco ha speso un tempo e indebolito il re.",
    "en": "4...Nxe4: Black regains the pawn and brings the knight to the centre. White has spent a tempo and weakened the king."
   },
   {
    "ply": 11,
    "it": "6.d4: il Bianco prende il centro; il Nero arrocca e continua con ...f5 per tenere il cavallo avanzato.",
    "en": "6.d4: White takes the centre; Black castles and continues with ...f5 to support the advanced knight."
   }
  ],
  "traps": [],
  "dev": []
 },
 "Petrov's Defense": {
  "line": "e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Nc6 O-O Be7",
  "steps": [
   {
    "ply": 4,
    "it": "2...Nf6: invece di difendere e5 il Nero contrattacca e4. È una difesa solida, che porta a posizioni simmetriche.",
    "en": "2...Nf6: instead of defending e5 Black counterattacks e4. A solid defence that leads to symmetrical positions."
   },
   {
    "ply": 5,
    "it": "3.Nxe5: il Bianco prende il pedone. Ora il Nero non deve riprendere subito in e4 (vedi la trappola): prima ...d6.",
    "en": "3.Nxe5: White takes the pawn. Black must not recapture on e4 at once (see the trap): first ...d6."
   },
   {
    "ply": 6,
    "it": "3...d6: il Nero caccia il cavallo e prepara la ripresa in e4.",
    "en": "3...d6: Black kicks the knight and prepares to recapture on e4."
   },
   {
    "ply": 8,
    "it": "4...Nxe4: il materiale è pari e la posizione simmetrica; il Bianco ha un piccolo vantaggio di sviluppo.",
    "en": "4...Nxe4: material is level and the position symmetrical; White has a small lead in development."
   },
   {
    "ply": 10,
    "it": "5...d5: il Nero occupa il centro. Dopo 6.Bd3 Be7 7.O-O Nc6 il gioco è equilibrato e solido.",
    "en": "5...d5: Black takes the centre. After 6.Bd3 Be7 7.O-O Nc6 the game is balanced and solid."
   }
  ],
  "traps": [
   {
    "name": {
     "it": "Donna in presa su e7",
     "en": "Queen trap on e7"
    },
    "side": "w",
    "puzzle": 9,
    "line": "e4 e5 Nf3 Nf6 Nxe5 Nxe4 Qe2 Nf6 Nc6+",
    "it": "Se il Nero riprende subito 3...Nxe4? il Bianco gioca 4.Qe2! La donna attacca il cavallo: dopo 4...Nf6?? 5.Nc6+ scopre scacco e cattura la donna. Il Nero dovrebbe giocare 4...Qe7 e accettare di restare in svantaggio: per questo si gioca prima 3...d6.",
    "en": "If Black recaptures at once 3...Nxe4? White plays 4.Qe2! The queen attacks the knight: after 4...Nf6?? 5.Nc6+ discovers check and wins the queen. Black would have to play 4...Qe7 and accept a worse position: that is why 3...d6 comes first."
   }
  ],
  "dev": []
 },
 "Nimzo-Indian Defense": {
  "line": "d4 Nf6 c4 e6 Nc3 Bb4 e3 O-O Bd3 d5 Nf3 c5 O-O Nc6 a3 Bxc3 bxc3 dxc4 Bxc4 Qc7",
  "steps": [
   {
    "ply": 6,
    "it": "3...Bb4: inchioda il cavallo c3, che difende e4, e prepara a controllare il centro con i pezzi. È la mossa che definisce la Nimzo-Indiana.",
    "en": "3...Bb4: pins the c3 knight, which guards e4, and prepares to control the centre with pieces. It is the move that defines the Nimzo-Indian."
   },
   {
    "ply": 7,
    "it": "4.e3 (Rubinstein): la scelta solida del Bianco: sviluppa Bd3 e Nf3 senza ancora decidere se accettare i pedoni doppiati.",
    "en": "4.e3 (Rubinstein): White's solid choice: Bd3 and Nf3 follow without yet deciding whether to accept doubled pawns."
   },
   {
    "ply": 16,
    "it": "8...Bxc3: il Nero cede l'alfiere per rovinare la struttura: dopo bxc3 il Bianco ha pedoni doppiati sulla colonna c.",
    "en": "8...Bxc3: Black gives up the bishop to damage the structure: after bxc3 White has doubled c-pawns."
   },
   {
    "ply": 17,
    "it": "9.bxc3: il Bianco ha la coppia degli alfieri e un centro mobile (c3, e3, d4), ma pedoni deboli da difendere.",
    "en": "9.bxc3: White has the bishop pair and a mobile centre (c3, e3, d4), but weak pawns to look after."
   }
  ],
  "traps": [],
  "dev": []
 },
 "Grünfeld Defense": {
  "line": "d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Nf3 c5",
  "steps": [
   {
    "ply": 6,
    "it": "3...d5: la mossa che definisce la Grünfeld. Il Nero non occupa il centro ma lo sfida subito con i pezzi e con ...Nxd5.",
    "en": "3...d5: the move that defines the Grünfeld. Black does not occupy the centre but challenges it at once with pieces and ...Nxd5."
   },
   {
    "ply": 9,
    "it": "5.e4: il Bianco costruisce un grande centro (c3, d4, e4) con tempo sul cavallo d5. Sembra molto forte, ma diventa un bersaglio.",
    "en": "5.e4: White builds a big centre (c3, d4, e4) with tempo on the d5 knight. It looks very strong but becomes a target."
   },
   {
    "ply": 12,
    "it": "6...Bg7: l'alfiere preme sulla diagonale lunga verso il centro e la torre a1; tutto il gioco nero è contro d4.",
    "en": "6...Bg7: the bishop presses along the long diagonal towards the centre and the a1 rook; all of Black's play is aimed at d4."
   },
   {
    "ply": 14,
    "it": "7...c5: colpisce la base del centro. Se il Bianco non lo mantiene, i pezzi neri prendono il sopravvento.",
    "en": "7...c5: hits the base of the centre. If White cannot keep it, Black's pieces take over."
   }
  ],
  "traps": [],
  "dev": []
 },
 "English Opening": {
  "line": "c4 e5 Nc3 Nf6 Nf3 Nc6 g3 d5 cxd5 Nxd5 Bg2 Nb6",
  "steps": [
   {
    "ply": 1,
    "it": "1.c4: il Bianco controlla d5 dal fianco senza occupare il centro. Spesso diventa una «Siciliana col colore invertito», con il Bianco che gioca col tempo in più.",
    "en": "1.c4: White controls d5 from the flank without occupying the centre. It often becomes a “Sicilian with colours reversed”, with White playing with the extra tempo."
   },
   {
    "ply": 7,
    "it": "4.g3: il fianchetto: l'alfiere in g2 preme sulla diagonale lunga e controlla d5. È l'assetto classico dell'Inglese.",
    "en": "4.g3: the fianchetto: the g2 bishop presses along the long diagonal and controls d5. It is the classical English set-up."
   },
   {
    "ply": 9,
    "it": "5.cxd5: il Bianco apre la colonna c e ottiene un vantaggio di spazio sul lato di donna.",
    "en": "5.cxd5: White opens the c-file and gains queenside space."
   },
   {
    "ply": 12,
    "it": "6...Nb6: il cavallo riprende la casa e tiene d5 sotto controllo: il gioco resta equilibrato e strategico.",
    "en": "6...Nb6: the knight retreats and keeps d5 under control: the game stays balanced and strategic."
   }
  ],
  "traps": [],
  "dev": []
 },
 "Pirc Defense": {
  "line": "e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 O-O Bd3 Na6",
  "steps": [
   {
    "ply": 2,
    "it": "1...d6: il Nero aspetta e lascia al Bianco il centro, che attaccherà dopo con ...c5 o ...e5. È una difesa flessibile.",
    "en": "1...d6: Black waits and lets White have the centre, which it will hit later with ...c5 or ...e5. A flexible defence."
   },
   {
    "ply": 6,
    "it": "3...g6: prepara il fianchetto: l'alfiere in g7 attaccherà il centro bianco.",
    "en": "3...g6: prepares the fianchetto: the g7 bishop will attack White's centre."
   },
   {
    "ply": 7,
    "it": "4.f4: l'Attacco Austriaco: il Bianco prende molto spazio e minaccia e5. Il Nero deve reagire con ...c5 o ...Nc6 al momento giusto.",
    "en": "4.f4: the Austrian Attack: White grabs a lot of space and threatens e5. Black must react with ...c5 or ...Nc6 at the right moment."
   },
   {
    "ply": 10,
    "it": "5...O-O: il Nero arrocca presto, al sicuro, e solo dopo contrasta il centro.",
    "en": "5...O-O: Black castles early, safe, and only then challenges the centre."
   }
  ],
  "traps": [],
  "dev": []
 },
 "Dutch Defense": {
  "line": "d4 f5 g3 Nf6 Bg2 g6 Nf3 Bg7 O-O O-O c4 d6 Nc3 Qe8",
  "steps": [
   {
    "ply": 2,
    "it": "1...f5: il Nero controlla e4 e cerca il gioco d'attacco sul lato di re. La mossa però indebolisce il re e la diagonale e8–h5.",
    "en": "1...f5: Black controls e4 and seeks attacking play on the kingside. The move weakens the king and the e8–h5 diagonal, though."
   },
   {
    "ply": 6,
    "it": "3...g6 (Leningrado): l'alfiere in g7 controlla la diagonale e il re è più al sicuro dopo l'arrocco.",
    "en": "3...g6 (Leningrad): the g7 bishop controls the diagonal and the king is safer after castling."
   },
   {
    "ply": 12,
    "it": "6...d6: prepara ...Qe8 e ...e5, la rottura centrale che libera il gioco.",
    "en": "6...d6: prepares ...Qe8 and ...e5, the central break that frees the game."
   },
   {
    "ply": 14,
    "it": "7...Qe8: la donna va verso h5 o g6 e prepara l'attacco sul lato di re insieme a ...Nc6/...Na6 e ...e5.",
    "en": "7...Qe8: the queen heads towards h5 or g6 and prepares the kingside attack together with ...Nc6/...Na6 and ...e5."
   }
  ],
  "traps": [],
  "dev": []
 },
 "Semi-Slav Defense": {
  "line": "d4 d5 c4 c6 Nf3 Nf6 Nc3 e6 e3 Nbd7 Bd3 dxc4 Bxc4 b5 Bd3 a6",
  "steps": [
   {
    "ply": 8,
    "it": "4...e6: la Semi-Slava: struttura molto solida, ma l'alfiere campochiaro (c8) resta chiuso: lo libererà con ...dxc4 e ...b5.",
    "en": "4...e6: the Semi-Slav: a very solid structure, but the light-squared bishop (c8) stays shut in: Black will free it with ...dxc4 and ...b5."
   },
   {
    "ply": 11,
    "it": "6.Bd3: minaccia di prendere in c4 appena il Nero muove il pedone.",
    "en": "6.Bd3: threatens to take on c4 as soon as Black moves the pawn."
   },
   {
    "ply": 12,
    "it": "6...dxc4: il Nero prende e guadagna un tempo sull'alfiere, che deve riprendere.",
    "en": "6...dxc4: Black takes and gains a tempo on the bishop, which must recapture."
   },
   {
    "ply": 14,
    "it": "7...b5: la variante Meran: il Nero difende il pedone extra e prende spazio sul lato di donna, ma allenta la struttura.",
    "en": "7...b5: the Meran: Black defends the extra pawn and takes queenside space, but loosens its structure."
   }
  ],
  "traps": [],
  "dev": []
 },
 "Catalan Opening": {
  "line": "d4 Nf6 c4 e6 g3 d5 Bg2 Be7 Nf3 O-O O-O dxc4 Qc2 a6",
  "steps": [
   {
    "ply": 5,
    "it": "3.g3: il fianchetto dell'alfiere di re: la mossa che definisce la Catalana.",
    "en": "3.g3: the king's bishop fianchetto: the move that defines the Catalan."
   },
   {
    "ply": 7,
    "it": "4.Bg2: l'alfiere preme sulla diagonale lunga contro d5 e b7: gioco di pressione, non di attacco rapido.",
    "en": "4.Bg2: the bishop presses along the long diagonal against d5 and b7: pressure play, not a quick attack."
   },
   {
    "ply": 12,
    "it": "6...dxc4: il Nero prende il pedone (Catalana aperta). Il Bianco lo recupera subito, con Qc2 o Qa4, e conserva la pressione.",
    "en": "6...dxc4: Black takes the pawn (Open Catalan). White regains it soon, with Qc2 or Qa4, and keeps the pressure."
   },
   {
    "ply": 13,
    "it": "7.Qc2: attacca il pedone c4 e prepara Qxc4: il Nero deve difenderlo con ...a6 e ...b5 o restituirlo.",
    "en": "7.Qc2: attacks the c4 pawn and prepares Qxc4: Black must defend it with ...a6 and ...b5 or give it back."
   }
  ],
  "traps": [],
  "dev": []
 },
 "Bishop's Opening": {
  "line": "e4 e5 Bc4 Nf6 d3 c6 Nf3 d5 Bb3 Bd6 O-O O-O",
  "steps": [
   {
    "ply": 3,
    "it": "2.Bc4: l'alfiere punta f7 come nell'Italiana, ma il cavallo di re resta libero: il Bianco può trasporre in Italiana, Viennese o Gambetto di Re.",
    "en": "2.Bc4: the bishop eyes f7 as in the Italian, but the king's knight stays free: White can transpose into the Italian, Vienna or King's Gambit."
   },
   {
    "ply": 5,
    "it": "3.d3: mossa solida: difende e4 e prepara Nf3 e O-O senza fretta.",
    "en": "3.d3: a solid move: it defends e4 and prepares Nf3 and O-O without hurry."
   },
   {
    "ply": 8,
    "it": "4...d5: il Nero contesta subito il centro. Il Bianco non deve cedere la coppia degli alfieri troppo presto.",
    "en": "4...d5: Black challenges the centre at once. White should not give up the bishop pair too early."
   },
   {
    "ply": 9,
    "it": "5.Bb3: l'alfiere si ritira ma resta sulla diagonale a2–g8: dopo O-O il Bianco ha un gioco comodo.",
    "en": "5.Bb3: the bishop retreats but stays on the a2–g8 diagonal: after O-O White has a comfortable game."
   }
  ],
  "traps": [],
  "dev": [
   {
    "name": {
     "it": "Il Nero gioca 2...Bc5",
     "en": "Black plays 2...Bc5"
    },
    "line": "e4 e5 Bc4 Bc5 Nf3 Nc6 c3 Nf6 d3",
    "it": "Se il Nero risponde 2...Bc5 e poi ...Nc6, si trasporta nel Giuoco Piano dell'Italiana: gioca c3, d3 (o d4) e segui il piano classico.",
    "en": "If Black answers 2...Bc5 and then ...Nc6, the game transposes into the Giuoco Piano of the Italian: play c3, d3 (or d4) and follow the classical plan."
   }
  ]
 },
 "Four Knights Game": {
  "line": "e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O O-O d3 d6 Bg5 Bxc3 bxc3 Qe7",
  "steps": [
   {
    "ply": 6,
    "it": "3...Nf6: entrambi hanno sviluppato i cavalli prima degli alfieri. Posizione simmetrica e sicura, ottima per imparare lo sviluppo.",
    "en": "3...Nf6: both sides have developed their knights before the bishops. A symmetrical, safe position, ideal for learning development."
   },
   {
    "ply": 7,
    "it": "4.Bb5: la Variante Spagnola: l'alfiere inchioda il cavallo c6, che difende e5.",
    "en": "4.Bb5: the Spanish Variation: the bishop pins the c6 knight, which defends e5."
   },
   {
    "ply": 8,
    "it": "4...Bb4: il Nero copia la mossa: ora anche il cavallo c3 è inchiodato. Il gioco resta simmetrico.",
    "en": "4...Bb4: Black copies the move: now the c3 knight is pinned too. Play stays symmetrical."
   },
   {
    "ply": 13,
    "it": "7.Bg5: inchioda il cavallo f6: il Nero risponde spesso con ...Bxc3 per far doppiare i pedoni.",
    "en": "7.Bg5: pins the f6 knight: Black often answers with ...Bxc3 to double White's pawns."
   },
   {
    "ply": 15,
    "it": "8.bxc3: il Bianco ha pedoni doppiati ma la coppia degli alfieri e la colonna b aperta: le chances sono eque.",
    "en": "8.bxc3: White has doubled pawns but the bishop pair and the open b-file: chances are equal."
   }
  ],
  "traps": [],
  "dev": [
   {
    "name": {
     "it": "Il Bianco gioca 4.d4 (Scozzese dei Quattro Cavalli)",
     "en": "White plays 4.d4 (Scotch Four Knights)"
    },
    "line": "e4 e5 Nf3 Nc6 Nc3 Nf6 d4 exd4 Nxd4 Bb4 Nxc6 bxc6 Bd3 d5",
    "it": "Nella Scozzese dei Quattro Cavalli il gioco si apre subito: dopo 4.d4 exd4 5.Nxd4 il Nero risponde ...Bb4, e dopo gli scambi sul c6 il Nero ha pedoni doppiati ma buon gioco con ...d5.",
    "en": "In the Scotch Four Knights the game opens at once: after 4.d4 exd4 5.Nxd4 Black answers ...Bb4, and after the exchanges on c6 Black has doubled pawns but good play with ...d5."
   }
  ]
 },
 "Alekhine Defense": {
  "line": "e4 Nf6 e5 Nd5 d4 d6 Nf3 Bg4 Be2 e6 O-O Be7 c4 Nb6",
  "steps": [
   {
    "ply": 2,
    "it": "1...Nf6: il Nero attacca subito e4 e invita il Bianco a spingere in e5: è una difesa «ipermoderna».",
    "en": "1...Nf6: Black attacks e4 at once and invites White to push e5: a “hypermodern” defence."
   },
   {
    "ply": 3,
    "it": "2.e5: il Bianco guadagna spazio con tempo sul cavallo.",
    "en": "2.e5: White gains space with a tempo on the knight."
   },
   {
    "ply": 4,
    "it": "2...Nd5: il cavallo va al centro. Il Bianco continuerà con c4 per cacciarlo e prendere ancora più spazio.",
    "en": "2...Nd5: the knight goes to the centre. White will continue with c4 to kick it and gain even more space."
   },
   {
    "ply": 6,
    "it": "3...d6: dopo 3.d4 il Nero attacca la punta della catena (e5). I pedoni bianchi avanzati sono forti ma anche bersagli.",
    "en": "3...d6: after 3.d4 Black attacks the tip of the chain (e5). White's advanced pawns are strong but also targets."
   },
   {
    "ply": 8,
    "it": "4...Bg4: l'alfiere si sviluppa fuori dalla catena di pedoni e preme sul cavallo che difende il centro.",
    "en": "4...Bg4: the bishop develops outside the pawn chain and presses on the knight that defends the centre."
   }
  ],
  "traps": [],
  "dev": [
   {
    "name": {
     "it": "Quattro Pedoni (c4 e f4)",
     "en": "Four Pawns Attack (c4 and f4)"
    },
    "line": "e4 Nf6 e5 Nd5 d4 d6 c4 Nb6 f4 dxe5 fxe5 Nc6 Be3 Bf5",
    "it": "Con quattro pedoni avanzati (c4, d4, e4→e5, f4) il Bianco ha un grande centro ma deve difenderlo bene. Il Nero lo colpisce con ...dxe5, ...Nc6 e ...Bf5, e conta sugli errori di sviluppo del Bianco.",
    "en": "With four advanced pawns (c4, d4, e5, f4) White has a big centre but must defend it well. Black hits it with ...dxe5, ...Nc6 and ...Bf5, counting on White's mistakes in development."
   }
  ]
 },
 "Benoni Defense": {
  "line": "d4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 e4 g6 Nf3 Bg7 Be2 O-O O-O",
  "steps": [
   {
    "ply": 4,
    "it": "2...c5: il Nero sfida subito il pedone d4. Se il Bianco avanza d5 si ottiene una struttura asimmetrica e gioco dinamico.",
    "en": "2...c5: Black challenges the d4 pawn at once. If White advances d5 an unbalanced structure and dynamic play follow."
   },
   {
    "ply": 5,
    "it": "3.d5: il Bianco guadagna spazio e chiude il centro: il pedone nero c5 non può più catturare in d4 e la struttura diventa asimmetrica.",
    "en": "3.d5: White gains space and closes the centre: Black's c5 pawn can no longer capture on d4, and the structure becomes asymmetrical."
   },
   {
    "ply": 9,
    "it": "5.cxd5: il Bianco ha un pedone avanzato in d5 e giocherà e4 per costruire il centro; il Nero ha una maggioranza di pedoni sul lato di donna (a, b, c).",
    "en": "5.cxd5: White has an advanced pawn on d5 and will play e4 to build the centre; Black has a pawn majority on the queenside (a, b, c)."
   },
   {
    "ply": 11,
    "it": "6.e4: il Bianco occupa il centro. Il Nero ha ancora la sua colonna e semiaperta e il gioco dell'alfiere in g7.",
    "en": "6.e4: White takes the centre. Black still has the half-open e-file and the g7 bishop's activity."
   },
   {
    "ply": 14,
    "it": "7...Bg7: l'alfiere prende la diagonale lunga; il piano nero è ...b5, ...Re8 e il contrattacco sul lato di donna.",
    "en": "7...Bg7: the bishop takes the long diagonal; Black's plan is ...b5, ...Re8 and queenside counterplay."
   }
  ],
  "traps": [],
  "dev": []
 },
 "Queen's Indian Defense": {
  "line": "d4 Nf6 c4 e6 Nf3 b6 g3 Bb7 Bg2 Be7 O-O O-O Nc3 Ne4 Qc2 Nxc3 Qxc3 c5",
  "steps": [
   {
    "ply": 6,
    "it": "3...b6: prepara il fianchetto dell'alfiere di donna, che controllerà e4 e la diagonale lunga a8–h1.",
    "en": "3...b6: prepares the queen's bishop fianchetto, which will control e4 and the long a8–h1 diagonal."
   },
   {
    "ply": 7,
    "it": "4.g3: il Bianco contrasta con il proprio fianchetto: l'alfiere g2 vuole neutralizzare l'alfiere nero in b7.",
    "en": "4.g3: White answers with its own fianchetto: the g2 bishop wants to neutralise Black's b7 bishop."
   },
   {
    "ply": 14,
    "it": "7...Ne4: il cavallo va in e4 per cambiare pezzi e alleggerire la posizione, controllando il centro con poco spazio.",
    "en": "7...Ne4: the knight goes to e4 to trade pieces and relieve the position, controlling the centre with little space."
   },
   {
    "ply": 18,
    "it": "9...c5: il Nero libera il gioco e colpisce il centro. Posizione equilibrata, strategica, senza grandi rischi tattici.",
    "en": "9...c5: Black frees the game and hits the centre. A balanced, strategic position with few tactical risks."
   }
  ],
  "traps": [],
  "dev": []
 },
 "Réti Opening": {
  "line": "Nf3 d5 c4 e6 g3 Nf6 Bg2 Be7 O-O O-O b3 c5",
  "steps": [
   {
    "ply": 1,
    "it": "1.Nf3: una mossa flessibile: tiene aperte molte strade (Réti, Inglese, Indiana di Re invertita) e non impegna i pedoni centrali.",
    "en": "1.Nf3: a flexible move: it keeps many paths open (Réti, English, reversed King's Indian) and does not commit the central pawns."
   },
   {
    "ply": 3,
    "it": "2.c4: attacca d5 dal fianco, come nel Gambetto di Donna, ma senza aver giocato d4.",
    "en": "2.c4: attacks d5 from the flank, as in the Queen's Gambit, but without having played d4."
   },
   {
    "ply": 5,
    "it": "3.g3: il fianchetto: l'alfiere in g2 preme sulla diagonale lunga contro il centro nero.",
    "en": "3.g3: the fianchetto: the g2 bishop presses along the long diagonal against Black's centre."
   },
   {
    "ply": 11,
    "it": "6.b3: il secondo alfiere si prepara in b2: i due alfieri premono sulle diagonali lunghe e il Bianco decide dopo come aprire il centro.",
    "en": "6.b3: the second bishop prepares to go to b2: both bishops press on the long diagonals and White decides later how to open the centre."
   }
  ],
  "traps": [],
  "dev": []
 },
 "Modern Defense": {
  "line": "e4 g6 d4 Bg7 Nc3 d6 Nf3 Nf6 Be2 O-O O-O c6",
  "steps": [
   {
    "ply": 2,
    "it": "1...g6: il Nero rimanda ogni decisione sul centro e prepara il fianchetto: la Moderna è flessibile e poco teorica.",
    "en": "1...g6: Black postpones any decision about the centre and prepares the fianchetto: the Modern is flexible and light on theory."
   },
   {
    "ply": 4,
    "it": "2...Bg7: l'alfiere attacca d4 dalla diagonale lunga. Il Bianco può occupare il centro con pedoni: sarà il Nero a colpirlo dopo.",
    "en": "2...Bg7: the bishop hits d4 along the long diagonal. White may occupy the centre with pawns: Black will hit it later."
   },
   {
    "ply": 6,
    "it": "3...d6: mossa elastica: il Nero può restare in Moderna (con ...a6 e ...b5) o trasporre in Pirc con ...Nf6.",
    "en": "3...d6: a flexible move: Black can stay in the Modern (with ...a6 and ...b5) or transpose into the Pirc with ...Nf6."
   },
   {
    "ply": 8,
    "it": "4...Nf6: qui la Moderna diventa una Pirc classica: il Nero arrocca e poi colpisce il centro con ...c5, ...e5 o ...c6 e ...Qa5.",
    "en": "4...Nf6: here the Modern becomes a classical Pirc: Black castles and then hits the centre with ...c5, ...e5 or ...c6 and ...Qa5."
   }
  ],
  "traps": [],
  "dev": []
 },
 "Bogo-Indian Defense": {
  "line": "d4 Nf6 c4 e6 Nf3 Bb4+ Bd2 Qe7 g3 Nc6 Nc3 Bxc3 Bxc3 Ne4",
  "steps": [
   {
    "ply": 6,
    "it": "3...Bb4+: la Bogo-Indiana: lo scacco costringe il Bianco a scegliere come pararlo (Bd2, Nbd2 o Nc3).",
    "en": "3...Bb4+: the Bogo-Indian: the check forces White to choose how to meet it (Bd2, Nbd2 or Nc3)."
   },
   {
    "ply": 7,
    "it": "4.Bd2: la risposta più comune: l'alfiere para lo scacco e può poi riprendere in c3 senza rovinare i pedoni.",
    "en": "4.Bd2: the most common reply: the bishop blocks the check and can recapture on c3 without wrecking the pawns."
   },
   {
    "ply": 8,
    "it": "4...Qe7: la donna difende l'alfiere e prepara ...Nc6 e ...Bxc3. È una mossa tipica di questa difesa.",
    "en": "4...Qe7: the queen defends the bishop and prepares ...Nc6 and ...Bxc3. A typical move in this defence."
   },
   {
    "ply": 14,
    "it": "7...Ne4: dopo aver cambiato l'alfiere il Nero porta il cavallo in e4 e prende il controllo del centro. Gioco equilibrato.",
    "en": "7...Ne4: after trading the bishop Black puts the knight on e4 and takes control of the centre. A balanced game."
   }
  ],
  "traps": [],
  "dev": []
 },
 "King's Gambit": {
  "line": "e4 e5 f4 exf4 Nf3 g5 h4 g4 Ne5 Nf6 Bc4 d5 exd5 Bd6",
  "steps": [
   {
    "ply": 3,
    "it": "2.f4: il Gambetto di Re: il Bianco offre un pedone per aprire la colonna f e dominare il centro con d4.",
    "en": "2.f4: the King's Gambit: White offers a pawn to open the f-file and dominate the centre with d4."
   },
   {
    "ply": 4,
    "it": "2...exf4: il Nero accetta il pedone. Il re bianco si indebolisce, ma il Bianco ottiene sviluppo e iniziativa.",
    "en": "2...exf4: Black accepts the pawn. White's king is weakened, but White gets development and the initiative."
   },
   {
    "ply": 6,
    "it": "3...g5: il Nero cerca di tenere il pedone con la catena di pedoni; il Bianco risponde minando la catena.",
    "en": "3...g5: Black tries to keep the pawn with a pawn chain; White replies by undermining it."
   },
   {
    "ply": 7,
    "it": "4.h4: attacca la catena g5: dopo ...g4 il cavallo salta in e5 con forte iniziativa (Kieseritzky).",
    "en": "4.h4: attacks the g5 chain: after ...g4 the knight jumps to e5 with a strong initiative (Kieseritzky)."
   },
   {
    "ply": 12,
    "it": "6...d5: il Nero contrattacca al centro: il gioco è molto tattico e il Nero non deve avere fretta di aggrapparsi al pedone in più.",
    "en": "6...d5: Black counterattacks in the centre: play is very tactical and Black should not cling to the extra pawn too eagerly."
   }
  ],
  "traps": [],
  "dev": [
   {
    "name": {
     "it": "Il Nero rifiuta con 2...Bc5",
     "en": "Black declines with 2...Bc5"
    },
    "line": "e4 e5 f4 Bc5 Nf3 d6 c3 Nf6 d4 Bb6",
    "it": "Nel Gambetto Rifiutato il Nero evita il pedone e punta f2. Il Bianco sviluppa con Nf3 e c3 e prepara d4 senza lasciare il re in pericolo.",
    "en": "In the Declined line Black avoids the pawn and aims at f2. White develops with Nf3 and c3 and prepares d4 without leaving the king in danger."
   }
  ]
 },
 "Philidor Defense": {
  "line": "e4 e5 Nf3 d6 d4 Nf6 Nc3 Nbd7 Bc4 Be7 O-O O-O Qe2 c6",
  "steps": [
   {
    "ply": 4,
    "it": "2...d6: il Nero difende e5 con un pedone invece che con un pezzo: solido, ma lascia più spazio al Bianco.",
    "en": "2...d6: Black defends e5 with a pawn instead of a piece: solid, but it leaves White more space."
   },
   {
    "ply": 5,
    "it": "3.d4: il Bianco sfida il centro. Se il Nero prende, il Bianco ha più spazio e uno sviluppo più rapido.",
    "en": "3.d4: White challenges the centre. If Black takes, White has more space and faster development."
   },
   {
    "ply": 8,
    "it": "4...Nbd7: la variante Hanham: il cavallo difende e5 senza ostacolare l'alfiere c8; il Nero costruisce una posizione compatta.",
    "en": "4...Nbd7: the Hanham Variation: the knight defends e5 without blocking the c8 bishop; Black builds a compact position."
   },
   {
    "ply": 12,
    "it": "6...O-O: il Nero arrocca e aspetta il momento di rompere con ...exd4 o ...c6 e ...d5.",
    "en": "6...O-O: Black castles and waits for the moment to break with ...exd4 or ...c6 and ...d5."
   }
  ],
  "traps": [
   {
    "name": {
     "it": "Matto di Légal",
     "en": "Légal's mate"
    },
    "side": "w",
    "puzzle": 9,
    "line": "e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6 Nxe5 Bxd1 Bxf7+ Ke7 Nd5",
    "it": "Contro 2...d6 il Bianco può giocare 3.Bc4. Se il Nero inchioda la donna con 3...Bg4 e poi gioca 4...g6?, 5.Nxe5! Bxd1 6.Bxf7+ Ke7 7.Nd5 è matto. Lezione: prima di inchiodare la donna, controlla cosa succede in e5.",
    "en": "Against 2...d6 White can play 3.Bc4. If Black pins the queen with 3...Bg4 and then plays 4...g6?, 5.Nxe5! Bxd1 6.Bxf7+ Ke7 7.Nd5 is mate. Lesson: before pinning the queen, check what happens on e5."
   }
  ],
  "dev": []
 }
};
