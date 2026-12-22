// Concetti di mediogioco, GENERATI da scripts/build-strategy.mjs. Posizioni dai diagrammi di Wikipedia (CC BY-SA 4.0); testi nostri.
// «squares»: le case della caratteristica, calcolate sulla posizione. level: 1-3, scelto da noi (stima).
export const STRATEGY = [
 {
  "id": "isolated",
  "level": 1,
  "concept": "isolated",
  "fen": "8/p1p3p1/3p3p/1P5P/1PP1P1P1/8/8/8 w - - 0 1",
  "playable": false,
  "squares": [
   "a7",
   "e4"
  ],
  "name": {
   "it": "Pedone isolato",
   "en": "Isolated pawn"
  },
  "it": "Un pedone isolato non ha pedoni amici sulle colonne vicine: non può essere difeso da un pedone e chi lo attacca è più libero di chi lo difende.",
  "en": "An isolated pawn has no friendly pawn on the neighbouring files: no pawn can defend it, and the attacker is freer than the defender.",
  "tr": {
   "name": [
    "Peón aislado",
    "Isolierter Bauer",
    "Pion isolé"
   ],
   "text": [
    "Un peón aislado no tiene peones propios en las columnas vecinas: ningún peón puede defenderlo y el atacante es más libre que el defensor.",
    "Ein isolierter Bauer hat keine eigenen Bauern auf den Nachbarlinien: Kein Bauer kann ihn decken, und der Angreifer ist freier als der Verteidiger.",
    "Un pion isolé n’a aucun pion ami sur les colonnes voisines : aucun pion ne peut le défendre et l’attaquant est plus libre que le défenseur."
   ]
  },
  "puzzle": null,
  "source": "https://en.wikipedia.org/wiki/Isolated_pawn"
 },
 {
  "id": "iqp",
  "level": 2,
  "concept": "iqp",
  "fen": "r2q1rk1/pb1n1ppp/1p2pn2/6B1/1bBP4/2N2N2/PP3PPP/2RQR1K1 b - - 0 1",
  "playable": true,
  "squares": [
   "d4"
  ],
  "name": {
   "it": "Pedone di donna isolato (Kramnik–Kasparov, 2000)",
   "en": "Isolated queen pawn (Kramnik–Kasparov, 2000)"
  },
  "it": "Il Bianco ha il pedone d isolato ma pezzi più sviluppati. L’isolani toglie difese al pedone, però offre case avanzate in c5 ed e5 e spazio per attaccare.",
  "en": "White has an isolated d-pawn but better development. The isolani lacks pawn support, yet it gives outpost squares on c5 and e5 and room to attack.",
  "tr": {
   "name": [
    "Peón de dama aislado (Kramnik–Kasparov, 2000)",
    "Isolierter Damenbauer (Kramnik–Kasparow, 2000)",
    "Pion dame isolé (Kramnik–Kasparov, 2000)"
   ],
   "text": [
    "Las blancas tienen el peón d aislado pero mejor desarrollo. El aislado carece de apoyo, pero da puestos en c5 y e5 y espacio para atacar.",
    "Weiß hat einen isolierten d-Bauern, aber die bessere Entwicklung. Dem Isolani fehlt die Stütze, er bietet aber Vorposten auf c5 und e5 und Angriffsraum.",
    "Les Blancs ont un pion d isolé mais un meilleur développement. L’isolani manque d’appui, mais offre des avant-postes en c5 et e5 et de l’espace pour attaquer."
   ]
  },
  "puzzle": null,
  "source": "https://en.wikipedia.org/wiki/Isolated_pawn"
 },
 {
  "id": "isolani-plans",
  "level": 2,
  "concept": "iqp",
  "fen": "8/pp3ppp/4p3/8/3P4/8/PP3PPP/8 w - - 0 1",
  "playable": false,
  "squares": [
   "d4"
  ],
  "name": {
   "it": "Isolani del Gambetto di Donna: i piani",
   "en": "Queen’s Gambit isolani: the plans"
  },
  "it": "Bianco: rottura d4–d5, avamposto in e5, attacco al re. Nero: bloccare il pedone in d5 e cambiare pezzi per un finale favorevole.",
  "en": "White: the d4–d5 break, an outpost on e5, a kingside attack. Black: blockade the pawn on d5 and trade pieces for a good ending.",
  "tr": {
   "name": [
    "Aislado del Gambito de Dama: los planes",
    "Isolani im Damengambit: die Pläne",
    "Isolani du Gambit dame : les plans"
   ],
   "text": [
    "Blancas: ruptura d4–d5, puesto en e5, ataque al rey. Negras: bloquear el peón en d5 y cambiar piezas hacia un buen final.",
    "Weiß: Durchbruch d4–d5, Vorposten auf e5, Königsangriff. Schwarz: den Bauern auf d5 blockieren und in ein günstiges Endspiel abtauschen.",
    "Blancs : percée d4–d5, avant-poste en e5, attaque sur le roi. Noirs : bloquer le pion en d5 et échanger vers une bonne finale."
   ]
  },
  "puzzle": null,
  "source": "https://en.wikipedia.org/wiki/Pawn_structure"
 },
 {
  "id": "doubled",
  "level": 1,
  "concept": "doubled",
  "fen": "4k3/1p6/p3pp1p/8/8/1PP2P1P/1P3P1P/4K3 w - - 0 1",
  "playable": true,
  "squares": [
   "b3",
   "f3",
   "h3",
   "b2",
   "f2",
   "h2"
  ],
  "name": {
   "it": "Pedoni doppiati",
   "en": "Doubled pawns"
  },
  "it": "Due pedoni dello stesso colore sulla stessa colonna. Sono spesso una debolezza, ma possono aprire una colonna per la torre o difendere case importanti.",
  "en": "Two pawns of the same colour on one file. They are often a weakness, but can open a file for a rook or guard important squares.",
  "tr": {
   "name": [
    "Peones doblados",
    "Doppelbauern",
    "Pions doublés"
   ],
   "text": [
    "Dos peones del mismo color en una columna. Suelen ser una debilidad, pero pueden abrir una columna para la torre o defender casillas importantes.",
    "Zwei gleichfarbige Bauern auf einer Linie. Oft eine Schwäche, doch sie können eine Linie für den Turm öffnen oder wichtige Felder decken.",
    "Deux pions de même couleur sur une colonne. Souvent une faiblesse, mais ils peuvent ouvrir une colonne pour la tour ou défendre des cases importantes."
   ]
  },
  "puzzle": null,
  "source": "https://en.wikipedia.org/wiki/Doubled_pawns"
 },
 {
  "id": "backward",
  "level": 2,
  "concept": "backward",
  "fen": "8/8/2p5/3p4/3P4/8/8/8 w - - 0 1",
  "playable": false,
  "squares": [
   "c6"
  ],
  "name": {
   "it": "Pedone arretrato",
   "en": "Backward pawn"
  },
  "it": "Il pedone c6 è arretrato: nessun pedone amico può sostenerlo e non può avanzare con sicurezza, perché c5 è controllata dal pedone avversario.",
  "en": "The c6 pawn is backward: no friendly pawn can support it and it cannot advance safely, because the enemy pawn controls c5.",
  "tr": {
   "name": [
    "Peón retrasado",
    "Rückständiger Bauer",
    "Pion arriéré"
   ],
   "text": [
    "El peón c6 está retrasado: ningún peón propio puede apoyarlo y no puede avanzar con seguridad, porque el peón rival controla c5.",
    "Der c6-Bauer ist rückständig: Kein eigener Bauer kann ihn stützen, und er kann nicht sicher vorrücken, weil der gegnerische Bauer c5 kontrolliert.",
    "Le pion c6 est arriéré : aucun pion ami ne peut le soutenir et il ne peut avancer en sécurité, car le pion adverse contrôle c5."
   ]
  },
  "puzzle": null,
  "source": "https://en.wikipedia.org/wiki/Backward_pawn"
 },
 {
  "id": "passed",
  "level": 1,
  "concept": "passed",
  "fen": "8/8/7p/1P2Pp1P/2Pp1PP1/8/8/8 w - - 0 1",
  "playable": false,
  "squares": [
   "b5",
   "e5",
   "c4",
   "d4"
  ],
  "name": {
   "it": "Pedoni passati",
   "en": "Passed pawns"
  },
  "it": "Un pedone passato non ha pedoni avversari che possano fermarlo, né sulla sua colonna né su quelle vicine: solo i pezzi possono bloccarlo.",
  "en": "A passed pawn has no enemy pawn able to stop it, on its file or the neighbouring ones: only pieces can block it.",
  "tr": {
   "name": [
    "Peones pasados",
    "Freibauern",
    "Pions passés"
   ],
   "text": [
    "Un peón pasado no tiene peones rivales que puedan frenarlo, ni en su columna ni en las vecinas: solo las piezas pueden bloquearlo.",
    "Einen Freibauern kann kein gegnerischer Bauer aufhalten, weder auf seiner Linie noch daneben: nur Figuren können ihn blockieren.",
    "Aucun pion adverse ne peut arrêter un pion passé, ni sur sa colonne ni à côté : seules les pièces peuvent le bloquer."
   ]
  },
  "puzzle": null,
  "source": "https://en.wikipedia.org/wiki/Passed_pawn"
 },
 {
  "id": "outside-passer",
  "level": 2,
  "concept": "passed",
  "fen": "8/4kp2/6p1/7p/P7/2K3P1/7P/8 w - - 0 1",
  "playable": true,
  "squares": [
   "a4"
  ],
  "name": {
   "it": "Pedone passato esterno (Fischer–Larsen, 1971)",
   "en": "Outside passed pawn (Fischer–Larsen, 1971)"
  },
  "it": "Il pedone a4, lontano dagli altri, attira il re nero da un lato mentre quello bianco va sull’altro: per questo il Bianco vince.",
  "en": "The a4 pawn, far from the others, draws the black king to one side while White’s king goes to the other: that is why White wins.",
  "tr": {
   "name": [
    "Peón pasado alejado (Fischer–Larsen, 1971)",
    "Entfernter Freibauer (Fischer–Larsen, 1971)",
    "Pion passé éloigné (Fischer–Larsen, 1971)"
   ],
   "text": [
    "El peón a4, lejos de los demás, atrae al rey negro a un lado mientras el rey blanco va al otro: por eso ganan las blancas.",
    "Der a4-Bauer, weit von den anderen, lenkt den schwarzen König auf eine Seite, während der weiße zur anderen geht: deshalb gewinnt Weiß.",
    "Le pion a4, loin des autres, attire le roi noir d’un côté pendant que le roi blanc va de l’autre : c’est pourquoi les Blancs gagnent."
   ]
  },
  "puzzle": null,
  "source": "https://en.wikipedia.org/wiki/Passed_pawn"
 },
 {
  "id": "breakthrough",
  "level": 3,
  "concept": "structure",
  "fen": "8/5ppp/8/5PPP/8/6k1/8/6K1 w - - 0 1",
  "playable": true,
  "squares": [
   "f5",
   "g5",
   "h5"
  ],
  "name": {
   "it": "Sfondamento: creare un pedone passato",
   "en": "Breakthrough: creating a passed pawn"
  },
  "it": "Tre pedoni contro tre: con il tratto il Bianco sacrifica per far passare un pedone e vince.",
  "en": "Three pawns against three: White to move sacrifices to get one pawn through and wins.",
  "tr": {
   "name": [
    "Ruptura: crear un peón pasado",
    "Durchbruch: einen Freibauern schaffen",
    "Percée : créer un pion passé"
   ],
   "text": [
    "Tres peones contra tres: las blancas, al turno, sacrifican para pasar un peón y ganan.",
    "Drei Bauern gegen drei: Weiß am Zug opfert, um einen Bauern durchzubringen, und gewinnt.",
    "Trois pions contre trois : les Blancs au trait sacrifient pour faire passer un pion et gagnent."
   ]
  },
  "puzzle": {
   "good": [
    "g5g6"
   ],
   "san": "g6"
  },
  "source": "https://en.wikipedia.org/wiki/Passed_pawn"
 },
 {
  "id": "open-file",
  "level": 1,
  "concept": "open",
  "fen": "8/pp3ppp/8/3p4/8/2P4P/PP3PP1/4R3 w - - 0 1",
  "playable": false,
  "squares": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e5",
   "e6",
   "e7",
   "e8"
  ],
  "name": {
   "it": "Colonna aperta",
   "en": "Open file"
  },
  "it": "Una colonna senza pedoni di nessun colore. È la strada di torri e donna per entrare nel campo avversario.",
  "en": "A file with no pawns of either colour. It is the road for rooks and queen into the enemy camp.",
  "tr": {
   "name": [
    "Columna abierta",
    "Offene Linie",
    "Colonne ouverte"
   ],
   "text": [
    "Una columna sin peones de ningún color. Es el camino de torres y dama hacia el campo rival.",
    "Eine Linie ohne Bauern beider Farben. Der Weg für Türme und Dame ins gegnerische Lager.",
    "Une colonne sans pion d’aucune couleur. C’est la voie des tours et de la dame vers le camp adverse."
   ]
  },
  "puzzle": null,
  "source": "https://en.wikipedia.org/wiki/Open_file"
 },
 {
  "id": "half-open",
  "level": 1,
  "concept": "half",
  "fen": "2r5/pp3ppp/8/3pp3/4P3/2P4P/PP3PP1/3R4 w - - 0 1",
  "playable": false,
  "squares": [
   "c1",
   "c2",
   "c3",
   "c4",
   "c5",
   "c6",
   "c7",
   "c8",
   "d1",
   "d2",
   "d3",
   "d4",
   "d5",
   "d6",
   "d7",
   "d8"
  ],
  "name": {
   "it": "Colonne semiaperte",
   "en": "Half-open files"
  },
  "it": "Colonne con pedoni di un solo colore: chi non ha il pedone può premere con la torre su quello avversario.",
  "en": "Files with pawns of only one colour: the side without a pawn there can press the enemy pawn with a rook.",
  "tr": {
   "name": [
    "Columnas semiabiertas",
    "Halboffene Linien",
    "Colonnes semi-ouvertes"
   ],
   "text": [
    "Columnas con peones de un solo color: quien no tiene peón puede presionar al rival con la torre.",
    "Linien mit Bauern nur einer Farbe: Wer dort keinen Bauern hat, kann den gegnerischen mit dem Turm unter Druck setzen.",
    "Colonnes avec des pions d’une seule couleur : le camp sans pion peut presser le pion adverse avec sa tour."
   ]
  },
  "puzzle": null,
  "source": "https://en.wikipedia.org/wiki/Half-open_file"
 },
 {
  "id": "outpost",
  "level": 2,
  "concept": "outpost",
  "fen": "3Rn3/R7/p3rpkp/Prp1p1p1/1pN5/1P3P1P/2P2KP1/8 w - - 0 1",
  "playable": true,
  "squares": [
   "c4"
  ],
  "name": {
   "it": "L’avamposto (Anand–Ivanchuk, 2001)",
   "en": "The outpost (Anand–Ivanchuk, 2001)"
  },
  "it": "Il cavallo in c4 è difeso da un pedone e nessun pedone nero può cacciarlo: difende a5 e guarda la casa d6.",
  "en": "The knight on c4 is protected by a pawn and no black pawn can chase it away: it defends a5 and eyes d6.",
  "tr": {
   "name": [
    "El puesto avanzado (Anand–Ivanchuk, 2001)",
    "Der Vorposten (Anand–Iwantschuk, 2001)",
    "L’avant-poste (Anand–Ivantchouk, 2001)"
   ],
   "text": [
    "El caballo en c4 está defendido por un peón y ningún peón negro puede expulsarlo: defiende a5 y vigila d6.",
    "Der Springer auf c4 ist durch einen Bauern gedeckt und kann von keinem schwarzen Bauern vertrieben werden: Er deckt a5 und blickt nach d6.",
    "Le cavalier en c4 est protégé par un pion et aucun pion noir ne peut le chasser : il défend a5 et vise d6."
   ]
  },
  "puzzle": null,
  "source": "https://en.wikipedia.org/wiki/Outpost_(chess)"
 },
 {
  "id": "rook-7th",
  "level": 1,
  "concept": "rook7",
  "fen": "6k1/1p1R2p1/p1p5/P4p2/1r6/4P3/5KPP/8 w - - 0 1",
  "playable": true,
  "squares": [
   "d7"
  ],
  "name": {
   "it": "Torre in settima (Polugaevsky–Evans, 1970)",
   "en": "Rook on the seventh (Polugaevsky–Evans, 1970)"
  },
  "it": "La torre sulla settima traversa attacca i pedoni ancora al loro posto e taglia fuori il re. Qui il Bianco, al tratto, pareggia.",
  "en": "A rook on the seventh rank attacks the pawns still on their squares and cuts off the king. Here White to move draws.",
  "tr": {
   "name": [
    "Torre en séptima (Polugaievski–Evans, 1970)",
    "Turm auf der siebten (Polugajewski–Evans, 1970)",
    "Tour en septième (Polougaïevski–Evans, 1970)"
   ],
   "text": [
    "La torre en séptima ataca los peones que aún no han avanzado y corta al rey. Aquí las blancas, al turno, hacen tablas.",
    "Ein Turm auf der siebten Reihe greift die noch nicht gezogenen Bauern an und schneidet den König ab. Hier hält Weiß am Zug remis.",
    "Une tour en septième attaque les pions restés sur place et coupe le roi. Ici les Blancs au trait annulent."
   ]
  },
  "puzzle": null,
  "source": "https://en.wikipedia.org/wiki/Rook_(chess)"
 },
 {
  "id": "rooks-7th",
  "level": 3,
  "concept": "rook7",
  "fen": "8/pp2R2p/4Nkb1/3P1p2/1B5p/8/PP1rr2P/5R1K b - - 0 1",
  "playable": true,
  "squares": [
   "e7",
   "d2",
   "e2"
  ],
  "name": {
   "it": "Due torri in settima (Chigorin–Steinitz, 1892)",
   "en": "Two rooks on the seventh (Chigorin–Steinitz, 1892)"
  },
  "it": "Due torri unite sulla penultima traversa sono devastanti: il Nero ha un colpo che decide subito la partita.",
  "en": "Two connected rooks on the seventh rank are devastating: Black has a blow that decides the game at once.",
  "tr": {
   "name": [
    "Dos torres en séptima (Chigorin–Steinitz, 1892)",
    "Zwei Türme auf der siebten (Tschigorin–Steinitz, 1892)",
    "Deux tours en septième (Tchigorine–Steinitz, 1892)"
   ],
   "text": [
    "Dos torres unidas en la penúltima fila son devastadoras: las negras tienen un golpe que decide la partida.",
    "Zwei verbundene Türme auf der vorletzten Reihe sind verheerend: Schwarz hat einen Schlag, der sofort entscheidet.",
    "Deux tours liées sur l’avant-dernière rangée sont redoutables : les Noirs ont un coup qui décide la partie."
   ]
  },
  "puzzle": {
   "good": [
    "e2h2"
   ],
   "san": "Rxh2+"
  },
  "source": "https://en.wikipedia.org/wiki/Rook_(chess)"
 },
 {
  "id": "open-d",
  "level": 3,
  "concept": "open",
  "fen": "4n3/4kp2/p3r2p/Prp1p1p1/1pN5/1P3P1P/2PR1KP1/3R4 w - - 0 1",
  "playable": true,
  "squares": [
   "d1",
   "d2",
   "d3",
   "d4",
   "d5",
   "d6",
   "d7",
   "d8"
  ],
  "name": {
   "it": "Aprire la colonna al momento giusto",
   "en": "Opening a file at the right moment"
  },
  "it": "Con la spinta in e5 il Bianco ha aperto la colonna d, raddoppiato lì le torri e piazzato il cavallo su un ottimo avamposto. Poi le torri sono entrate in settima.",
  "en": "With the e5 push White opened the d-file, doubled rooks there and got a superb outpost for the knight. The rooks then invaded the seventh rank.",
  "tr": {
   "name": [
    "Abrir la columna en el momento justo",
    "Die Linie im richtigen Moment öffnen",
    "Ouvrir la colonne au bon moment"
   ],
   "text": [
    "Con el avance e5 las blancas abrieron la columna d, doblaron torres y lograron un gran puesto para el caballo. Luego las torres entraron en séptima.",
    "Mit dem Vorstoß e5 öffnete Weiß die d-Linie, verdoppelte dort die Türme und bekam einen starken Vorposten für den Springer. Dann drangen die Türme auf die siebte vor.",
    "Avec la poussée e5, les Blancs ont ouvert la colonne d, doublé les tours et obtenu un superbe avant-poste pour le cavalier. Puis les tours ont envahi la septième."
   ]
  },
  "puzzle": null,
  "source": "https://en.wikipedia.org/wiki/Open_file"
 },
 {
  "id": "carlsbad",
  "level": 2,
  "concept": "structure",
  "fen": "8/pp3ppp/2p5/3p4/3P4/4P3/PP3PPP/8 w - - 0 1",
  "playable": false,
  "squares": [
   "a2",
   "b2",
   "c6",
   "d5",
   "d4"
  ],
  "name": {
   "it": "Struttura Carlsbad: l’attacco di minoranza",
   "en": "Carlsbad structure: the minority attack"
  },
  "it": "Bianco: avanzare i pochi pedoni di donna (b4–b5) per indebolire quelli neri, oppure la rottura e4 e l’avamposto in e5. Nero: avamposto in e4 e attacco al re.",
  "en": "White: push the queenside minority (b4–b5) to weaken Black’s pawns, or break with e4 and use an outpost on e5. Black: an outpost on e4 and a kingside attack.",
  "tr": {
   "name": [
    "Estructura Carlsbad: el ataque de minorías",
    "Karlsbader Struktur: der Minoritätsangriff",
    "Structure de Carlsbad : l’attaque de minorité"
   ],
   "text": [
    "Blancas: avanzar la minoría de dama (b4–b5) para debilitar los peones negros, o la ruptura e4 y un puesto en e5. Negras: puesto en e4 y ataque al rey.",
    "Weiß: die Minderheit am Damenflügel vorrücken (b4–b5), um die schwarzen Bauern zu schwächen, oder der Durchbruch e4 und ein Vorposten auf e5. Schwarz: Vorposten auf e4 und Königsangriff.",
    "Blancs : pousser la minorité à l’aile dame (b4–b5) pour affaiblir les pions noirs, ou la percée e4 et un avant-poste en e5. Noirs : avant-poste en e4 et attaque sur le roi."
   ]
  },
  "puzzle": null,
  "source": "https://en.wikipedia.org/wiki/Pawn_structure"
 },
 {
  "id": "caro",
  "level": 2,
  "concept": "structure",
  "fen": "8/pp3ppp/2p1p3/8/3P4/8/PPP2PPP/8 w - - 0 1",
  "playable": false,
  "squares": [
   "c6",
   "e6",
   "d4"
  ],
  "name": {
   "it": "Struttura Caro-Kann",
   "en": "Caro-Kann structure"
  },
  "it": "Gioco lento. Bianco: avamposto in e5, spazio sul lato di re, rottura d4–d5. Nero: premere su d4 e rompere con c6–c5 o e6–e5.",
  "en": "A slow game. White: an outpost on e5, kingside space, the d4–d5 break. Black: pressure on d4 and the breaks c6–c5 or e6–e5.",
  "tr": {
   "name": [
    "Estructura Caro-Kann",
    "Caro-Kann-Struktur",
    "Structure Caro-Kann"
   ],
   "text": [
    "Juego lento. Blancas: puesto en e5, espacio en el ala de rey, ruptura d4–d5. Negras: presión sobre d4 y rupturas c6–c5 o e6–e5.",
    "Langsames Spiel. Weiß: Vorposten auf e5, Raum am Königsflügel, Durchbruch d4–d5. Schwarz: Druck auf d4 und die Durchbrüche c6–c5 oder e6–e5.",
    "Jeu lent. Blancs : avant-poste en e5, espace à l’aile roi, percée d4–d5. Noirs : pression sur d4 et les percées c6–c5 ou e6–e5."
   ]
  },
  "puzzle": null,
  "source": "https://en.wikipedia.org/wiki/Pawn_structure"
 },
 {
  "id": "maroczy",
  "level": 2,
  "concept": "structure",
  "fen": "8/pp1p1ppp/4p3/8/2P1P3/8/PP3PPP/8 w - - 0 1",
  "playable": false,
  "squares": [
   "c4",
   "e4"
  ],
  "name": {
   "it": "La morsa Maróczy",
   "en": "The Maróczy bind"
  },
  "it": "I pedoni c4 ed e4 controllano d5 e tolgono spazio. Bianco: rotture c4–c5 ed e4–e5, salto Nc3–d5. Nero: cercare b7–b5, f7–f5 o d6–d5.",
  "en": "The c4 and e4 pawns control d5 and take away space. White: the c4–c5 and e4–e5 breaks, the Nc3–d5 hop. Black: look for b7–b5, f7–f5 or d6–d5.",
  "tr": {
   "name": [
    "El cerrojo Maróczy",
    "Die Maróczy-Bindung",
    "L’étau Maróczy"
   ],
   "text": [
    "Los peones c4 y e4 controlan d5 y quitan espacio. Blancas: rupturas c4–c5 y e4–e5, salto Nc3–d5. Negras: buscar b7–b5, f7–f5 o d6–d5.",
    "Die Bauern c4 und e4 kontrollieren d5 und nehmen Raum. Weiß: Durchbrüche c4–c5 und e4–e5, Sprung Nc3–d5. Schwarz: b7–b5, f7–f5 oder d6–d5 anstreben.",
    "Les pions c4 et e4 contrôlent d5 et retirent de l’espace. Blancs : percées c4–c5 et e4–e5, saut Nc3–d5. Noirs : chercher b7–b5, f7–f5 ou d6–d5."
   ]
  },
  "puzzle": null,
  "source": "https://en.wikipedia.org/wiki/Pawn_structure"
 },
 {
  "id": "d5-chain",
  "level": 2,
  "concept": "structure",
  "fen": "8/ppp2ppp/3p4/3Pp3/4P3/8/PPP2PPP/8 w - - 0 1",
  "playable": false,
  "squares": [
   "d5",
   "e4",
   "d6",
   "e5"
  ],
  "name": {
   "it": "Catena di pedoni con d5 (Indiana di Re)",
   "en": "The d5 pawn chain (King’s Indian)"
  },
  "it": "Posizione chiusa, attacchi su lati opposti. Bianco: avanzare sul lato di donna con c4–c5. Nero: attaccare il re con f7–f5 e g7–g5–g4.",
  "en": "A closed position with attacks on opposite wings. White: advance on the queenside with c4–c5. Black: attack the king with f7–f5 and g7–g5–g4.",
  "tr": {
   "name": [
    "Cadena de peones con d5 (India de Rey)",
    "Die d5-Kette (Königsindisch)",
    "La chaîne d5 (Est-indienne)"
   ],
   "text": [
    "Posición cerrada con ataques en alas opuestas. Blancas: avanzar en dama con c4–c5. Negras: atacar al rey con f7–f5 y g7–g5–g4.",
    "Geschlossene Stellung mit Angriffen auf entgegengesetzten Flügeln. Weiß: am Damenflügel mit c4–c5. Schwarz: Königsangriff mit f7–f5 und g7–g5–g4.",
    "Position fermée avec attaques sur des ailes opposées. Blancs : avancer à l’aile dame par c4–c5. Noirs : attaquer le roi par f7–f5 et g7–g5–g4."
   ]
  },
  "puzzle": null,
  "source": "https://en.wikipedia.org/wiki/Pawn_structure"
 },
 {
  "id": "e5-chain",
  "level": 2,
  "concept": "structure",
  "fen": "8/ppp2ppp/4p3/3pP3/3P4/8/PPP2PPP/8 w - - 0 1",
  "playable": false,
  "squares": [
   "e5",
   "d4",
   "e6",
   "d5"
  ],
  "name": {
   "it": "Catena di pedoni con e5 (Francese)",
   "en": "The e5 pawn chain (French)"
  },
  "it": "Bianco: attacco al re, anche con f4–f5. Nero: liberare l’alfiere di donna chiuso e colpire la catena con c7–c5 e f7–f6.",
  "en": "White: a kingside attack, including f4–f5. Black: trade the hemmed-in queen’s bishop and strike the chain with c7–c5 and f7–f6.",
  "tr": {
   "name": [
    "Cadena de peones con e5 (Francesa)",
    "Die e5-Kette (Französisch)",
    "La chaîne e5 (Française)"
   ],
   "text": [
    "Blancas: ataque al rey, con f4–f5. Negras: cambiar el alfil de dama encerrado y golpear la cadena con c7–c5 y f7–f6.",
    "Weiß: Königsangriff, auch mit f4–f5. Schwarz: den eingesperrten Damenläufer tauschen und die Kette mit c7–c5 und f7–f6 angreifen.",
    "Blancs : attaque sur le roi, avec f4–f5. Noirs : échanger le fou dame enfermé et frapper la chaîne par c7–c5 et f7–f6."
   ]
  },
  "puzzle": null,
  "source": "https://en.wikipedia.org/wiki/Pawn_structure"
 },
 {
  "id": "stonewall",
  "level": 2,
  "concept": "structure",
  "fen": "8/ppp3pp/4p3/3p1p2/3P1P2/4P3/PPP3PP/8 w - - 0 1",
  "playable": false,
  "squares": [
   "d4",
   "e3",
   "f4",
   "d5",
   "e6",
   "f5"
  ],
  "name": {
   "it": "Il muro di pietra (Stonewall)",
   "en": "The Stonewall"
  },
  "it": "Posizione chiusa: cambiare l’alfiere cattivo, puntare agli avamposti e4/e5, rompere sulle colonne c e g. Attenzione a come si riprende in e4 o e5: cambia la struttura.",
  "en": "A closed position: trade the bad bishop, aim for the e4/e5 outposts, break on the c- and g-files. Choose carefully how to recapture on e4 or e5: it changes the structure.",
  "tr": {
   "name": [
    "El muro de piedra (Stonewall)",
    "Der Steinwall (Stonewall)",
    "Le mur de pierre (Stonewall)"
   ],
   "text": [
    "Posición cerrada: cambiar el alfil malo, buscar los puestos e4/e5, romper en las columnas c y g. Cuidado al recapturar en e4 o e5: cambia la estructura.",
    "Geschlossene Stellung: den schlechten Läufer tauschen, die Vorposten e4/e5 anstreben, auf der c- und g-Linie durchbrechen. Sorgfältig auf e4/e5 zurückschlagen: Die Struktur ändert sich.",
    "Position fermée : échanger le mauvais fou, viser les avant-postes e4/e5, percer sur les colonnes c et g. Attention à la façon de reprendre en e4 ou e5 : la structure change."
   ]
  },
  "puzzle": null,
  "source": "https://en.wikipedia.org/wiki/Pawn_structure"
 },
 {
  "id": "hedgehog",
  "level": 3,
  "concept": "structure",
  "fen": "8/5ppp/pp1pp3/8/2P1P3/8/PP3PPP/8 w - - 0 1",
  "playable": false,
  "squares": [
   "a6",
   "b6",
   "d6",
   "e6",
   "c4",
   "e4"
  ],
  "name": {
   "it": "Il riccio (Hedgehog)",
   "en": "The Hedgehog"
  },
  "it": "Il Nero tiene i pedoni sulla terza traversa, compatti: cede spazio e aspetta di rompere con b6–b5 o d6–d5. Ha le stesse idee della morsa Maróczy.",
  "en": "Black keeps the pawns compact on the third rank: less space, waiting to break with b6–b5 or d6–d5. It shares the ideas of the Maróczy bind.",
  "tr": {
   "name": [
    "El erizo (Hedgehog)",
    "Der Igel",
    "Le hérisson"
   ],
   "text": [
    "Las negras mantienen los peones compactos en la tercera fila: menos espacio, a la espera de b6–b5 o d6–d5. Comparte ideas con el cerrojo Maróczy.",
    "Schwarz hält die Bauern kompakt auf der dritten Reihe: weniger Raum, in Erwartung von b6–b5 oder d6–d5. Ähnliche Ideen wie bei der Maróczy-Bindung.",
    "Les Noirs gardent leurs pions compacts sur la troisième rangée : moins d’espace, en attendant b6–b5 ou d6–d5. Mêmes idées que l’étau Maróczy."
   ]
  },
  "puzzle": null,
  "source": "https://en.wikipedia.org/wiki/Pawn_structure"
 },
 {
  "id": "hanging",
  "level": 3,
  "concept": "structure",
  "fen": "8/pp3ppp/4p3/8/2PP4/8/P4PPP/8 w - - 0 1",
  "playable": false,
  "squares": [
   "c4",
   "d4"
  ],
  "name": {
   "it": "Pedoni sospesi",
   "en": "Hanging pawns"
  },
  "it": "Due pedoni affiancati senza pedoni vicini. Bianco: spingere al centro per aprire linee e attaccare il re. Nero: costringerne uno ad avanzare e bloccarli.",
  "en": "Two pawns side by side with no neighbouring pawns. White: advance in the centre to open lines and attack the king. Black: force one to advance and blockade them.",
  "tr": {
   "name": [
    "Peones colgantes",
    "Hängende Bauern",
    "Pions pendants"
   ],
   "text": [
    "Dos peones juntos sin peones vecinos. Blancas: avanzar en el centro para abrir líneas y atacar al rey. Negras: obligar a uno a avanzar y bloquearlos.",
    "Zwei Bauern nebeneinander ohne Nachbarn. Weiß: im Zentrum vorstoßen, Linien öffnen und den König angreifen. Schwarz: einen zum Vorrücken zwingen und sie blockieren.",
    "Deux pions côte à côte sans voisins. Blancs : pousser au centre pour ouvrir des lignes et attaquer le roi. Noirs : forcer l’un à avancer et les bloquer."
   ]
  },
  "puzzle": null,
  "source": "https://en.wikipedia.org/wiki/Pawn_structure"
 }
];
