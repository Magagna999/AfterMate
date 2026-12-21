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
 }
};
