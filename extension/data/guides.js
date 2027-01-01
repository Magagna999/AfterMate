// Guide brevi per le aperture: idea, piano e cosa evitare, più colore, livello, stile e linea principale.
// Chiave = famiglia del database Lichess. Scritte per AfterMate (italiano e inglese; le altre lingue sono in guides-i18n.js e pt-text.js).
// side: w = si gioca col Bianco, b = col Nero · level: 1 principiante, 2 intermedio, 3 avanzato · style: classic|open|solid|positional|dynamic|tactical
// Le più conosciute, da mettere in evidenza: è una scelta nostra e indicativa, non una statistica.
export const FAMOUS = ['Italian Game', 'Ruy Lopez', 'Sicilian Defense', 'French Defense', 'Caro-Kann Defense', "Queen's Gambit", 'London System', "King's Indian Defense"];
export const GUIDES = {
  "Italian Game": {
    side: "w", level: 1, style: "classic", key: "e4 e5 Nf3 Nc6 Bc4 Bc5",
    it: ["Il Bianco porta l'alfiere su c4 contro il punto debole f7 e prepara il centro con c3 e d4. Sviluppo naturale, ideale per cominciare.", "Sviluppa i pezzi, arrocca presto e gioca c3 seguito da d4 per prendere il centro. In alternativa d3 e Nbd2 danno un gioco lento e solido (Giuoco Pianissimo).", "Non attaccare f7 troppo presto con pezzi non sviluppati: il Nero risponde con ...d5 o ...Nxe4. Attento a ...Ng4 contro f2."],
    en: ["White aims the c4 bishop at the weak point f7 and prepares the centre with c3 and d4. Natural development, ideal for beginners.", "Develop, castle early and play c3 followed by d4 to take the centre. Alternatively d3 and Nbd2 give a slow, solid game (Giuoco Pianissimo).", "Do not attack f7 too early with undeveloped pieces: Black answers with ...d5 or ...Nxe4. Watch out for ...Ng4 against f2."],
  },
  "Ruy Lopez": {
    side: "w", level: 2, style: "positional", key: "e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7",
    it: ["Il Bianco mette pressione sul cavallo c6, che difende e5. È l'apertura classica per eccellenza, ricca di piani strategici.", "Arrocca, gioca c3 e d4 e mantieni la pressione sul centro. Di solito il Bianco ha un po' più di spazio, il Nero una posizione solida ma più passiva.", "Dopo ...a6 decidi subito se mantenere l'alfiere (Ba4) o cambiarlo. Prendere su c6 troppo presto di solito regala la coppia degli alfieri al Nero."],
    en: ["White pressures the c6 knight, which defends e5. The classic opening par excellence, rich in strategic plans.", "Castle, play c3 and d4 and keep pressure on the centre. White usually has a little more space, Black a solid but more passive position.", "After ...a6 decide at once whether to keep the bishop (Ba4) or trade it. Taking on c6 too early usually hands Black the bishop pair."],
  },
  "Scotch Game": {
    side: "w", level: 1, style: "open", key: "e4 e5 Nf3 Nc6 d4 exd4 Nxd4",
    it: ["Il Bianco apre subito il centro con d4: spazio, pezzi attivi e poca teoria da imparare.", "Dopo 4.Nxd4 sviluppa con Nc3 o Bc4 e arrocca. Se il Nero gioca ...Bc5 o ...Nf6, cerca un gioco aperto con i pezzi coordinati.", "Non muovere la donna troppo presto e non lasciare il cavallo d4 senza appoggio: ...Bc5 e ...Qf6 creano subito minacce. Finisci lo sviluppo prima di attaccare."],
    en: ["White opens the centre at once with d4: space, active pieces and little theory to learn.", "After 4.Nxd4 develop with Nc3 or Bc4 and castle. If Black plays ...Bc5 or ...Nf6, aim for open play with coordinated pieces.", "Do not move the queen too early and do not leave the d4 knight unsupported: ...Bc5 and ...Qf6 create threats at once. Finish development before attacking."],
  },
  "Sicilian Defense": {
    side: "b", level: 3, style: "tactical", key: "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6",
    it: ["Il Nero risponde a 1.e4 con ...c5: lotta asimmetrica per il centro e ricerca del contrattacco. È la difesa più ambiziosa contro 1.e4.", "Il Bianco spesso attacca il re dopo d4 e Nxd4; il Nero gioca sull'ala di donna (colonna c) e sulle debolezze avversarie. Le partite sono tese e decise dalla tattica.", "Richiede teoria: in linee come la Najdorf un solo errore è punito subito. Scegli una variante, impara le sue idee e restaci."],
    en: ["Black answers 1.e4 with ...c5: an unbalanced fight for the centre aiming for counterplay. The most ambitious defence to 1.e4.", "White often attacks the king after d4 and Nxd4; Black plays on the queenside (c-file) and against White's weaknesses. Games are sharp and decided by tactics.", "It needs theory: in lines like the Najdorf a single slip is punished at once. Pick one variation, learn its ideas and stay with it."],
  },
  "French Defense": {
    side: "b", level: 2, style: "solid", key: "e4 e6 d4 d5 Nc3 Nf6",
    it: ["Il Nero costruisce una catena di pedoni con ...e6 e ...d5 e contrattacca il centro bianco. Struttura solida, ma l'alfiere di c8 può restare chiuso.", "Colpisci la base della catena con ...c5 e, se serve, ...f6. Il Bianco spesso avanza con e5 per guadagnare spazio e attaccare sul lato di re.", "L'alfiere di c8 è il pezzo problematico: pensa a come attivarlo. Senza il colpo ...c5 si finisce passivi."],
    en: ["Black builds a pawn chain with ...e6 and ...d5 and counters White's centre. Solid structure, but the c8 bishop can stay shut in.", "Hit the base of the chain with ...c5 and, if needed, ...f6. White often pushes e5 to gain space and attack on the kingside.", "The c8 bishop is the problem piece: plan how to activate it. Without the ...c5 break you end up passive."],
  },
  "Caro-Kann Defense": {
    side: "b", level: 1, style: "solid", key: "e4 c6 d4 d5 e5 Bf5",
    it: ["Il Nero gioca ...c6 e ...d5: centro solido e struttura sana, senza chiudere l'alfiere di c8 come nella Francese.", "Dopo lo scambio in d5 o la presa in e4 porta fuori l'alfiere di c8 (per esempio ...Bf5) prima di giocare ...e6. Poi sviluppa con calma e punta a un finale sano.", "Può diventare passiva: cerca la rottura ...c5 al momento giusto. Non lasciare l'alfiere chiuso dietro la catena di pedoni."],
    en: ["Black plays ...c6 and ...d5: a solid centre and healthy structure, without shutting in the c8 bishop as in the French.", "After the exchange on d5 or the capture on e4, bring the c8 bishop out (for example ...Bf5) before playing ...e6. Then develop calmly and aim for a sound endgame.", "It can become passive: look for the ...c5 break at the right moment. Do not leave the bishop shut in behind the pawn chain."],
  },
  "Scandinavian Defense": {
    side: "b", level: 1, style: "open", key: "e4 d5 exd5 Qxd5 Nc3 Qa5",
    it: ["Il Nero sfida subito e4 con ...d5. Poca teoria da imparare e idee chiare.", "Dopo exd5 Qxd5 Nc3 la donna si ritira in a5 o d6 (o in d8) e il Nero sviluppa con calma. Obiettivo: struttura solida e pezzi attivi.", "La donna è esposta ai guadagni di tempo, come Nc3: non farle fare mosse inutili. Sviluppa i pezzi minori prima di cercare attacchi."],
    en: ["Black challenges e4 at once with ...d5. Little theory to learn and clear ideas.", "After exd5 Qxd5 Nc3 the queen retreats to a5 or d6 (or d8) and Black develops calmly. Aim: solid structure and active pieces.", "The queen is exposed to tempo-gaining moves like Nc3: do not make it move for nothing. Develop the minor pieces before looking for attacks."],
  },
  "Queen's Gambit": {
    side: "w", level: 1, style: "positional", key: "d4 d5 c4 e6 Nc3 Nf6",
    it: ["Il Bianco offre il pedone c4 per deviare il pedone d nero e controllare il centro. Quasi sempre lo riprende: non è un vero gambetto.", "Se il Nero accetta (...dxc4), riprendi il pedone con e3 e Bxc4 sviluppando. Se rifiuta (...e6), gioca Nc3 e Nf3 e cerca spazio nel centro.", "Non correre a riprendere c4 con pezzi non sviluppati: prima sviluppa. Attento a ...c5, che mette pressione sul tuo centro."],
    en: ["White offers the c4 pawn to deflect Black's d-pawn and control the centre. White almost always regains it: it is not a true gambit.", "If Black accepts (...dxc4), regain the pawn with e3 and Bxc4 while developing. If declined (...e6), play Nc3 and Nf3 and seek central space.", "Do not rush to win back c4 with undeveloped pieces: develop first. Watch ...c5, which pressures your centre."],
  },
  "Slav Defense": {
    side: "b", level: 1, style: "solid", key: "d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4",
    it: ["Il Nero difende d5 con ...c6 e lascia aperta la diagonale dell'alfiere di c8. Struttura solida e piani chiari.", "Porta l'alfiere di c8 fuori dalla catena (...Bf5 o ...Bg4) prima di giocare ...e6. Poi cambia pezzi e punta al finale.", "Con ...e6 subito l'alfiere resta chiuso (è la strada della Semi-Slava, più teorica). Controlla che il Bianco non prenda il centro con e4."],
    en: ["Black defends d5 with ...c6 and keeps the c8 bishop's diagonal open. Solid structure and clear plans.", "Bring the c8 bishop outside the chain (...Bf5 or ...Bg4) before playing ...e6. Then trade pieces and aim for the endgame.", "With ...e6 at once the bishop stays shut in (that is the road to the more theoretical Semi-Slav). Make sure White does not take the centre with e4."],
  },
  "King's Indian Defense": {
    side: "b", level: 2, style: "dynamic", key: "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O",
    it: ["Il Nero lascia al Bianco il centro, fianchetta l'alfiere di re e poi contrattacca. Difesa dinamica con gioco d'attacco sul lato di re.", "Dopo ...e5 e ...Nbd7 prepara ...f5 e attacca il re avversario. Il Bianco di solito spinge sull'ala di donna (c5).", "Se il Bianco chiude il centro con d5 devi essere rapido con ...f5. Non attaccare prima di aver sviluppato i pezzi."],
    en: ["Black lets White take the centre, fianchettoes the king's bishop and then counterattacks. A dynamic defence with kingside attacking chances.", "After ...e5 and ...Nbd7 prepare ...f5 and attack the enemy king. White usually pushes on the queenside (c5).", "If White closes the centre with d5 you must be quick with ...f5. Do not attack before your pieces are developed."],
  },
  "Nimzo-Indian Defense": {
    side: "b", level: 3, style: "positional", key: "d4 Nf6 c4 e6 Nc3 Bb4",
    it: ["Il Nero inchioda il cavallo c3 con ...Bb4 e lotta per il controllo di e4. Difesa flessibile, rispettata a ogni livello.", "Spesso si cede la coppia degli alfieri per rovinare la struttura bianca (pedoni c doppiati). Obiettivo: controllare e4 e giocare sulle debolezze.", "Dopo Bxc3 il Bianco ha la coppia degli alfieri: tieni la posizione chiusa e non aprire il gioco troppo presto."],
    en: ["Black pins the c3 knight with ...Bb4 and fights for control of e4. A flexible defence respected at every level.", "You often give up the bishop pair to damage White's structure (doubled c-pawns). Aim: control e4 and play against the weaknesses.", "After Bxc3 White has the bishop pair: keep the position closed and do not open the game too soon."],
  },
  "Grünfeld Defense": {
    side: "b", level: 3, style: "dynamic", key: "d4 Nf6 c4 g6 Nc3 d5",
    it: ["Il Nero attacca il centro bianco con ...d5 e ...Nxd5 invece di occuparlo. Difesa ipermoderna molto dinamica.", "Quando il Bianco costruisce un grande centro, colpiscilo con ...c5 e con l'alfiere di g7. Il centro può diventare un bersaglio.", "Teoria molto precisa: una mossa imprecisa può costare cara. Difficile per i principianti."],
    en: ["Black attacks White's centre with ...d5 and ...Nxd5 instead of occupying it. A very dynamic hypermodern defence.", "When White builds a big centre, hit it with ...c5 and the g7 bishop. The centre can become a target.", "Very precise theory: one inaccurate move can be costly. Hard for beginners."],
  },
  "London System": {
    side: "w", level: 1, style: "solid", key: "d4 d5 Bf4",
    it: ["Il Bianco gioca Bf4, e3 e Nf3 con lo stesso schema contro quasi tutto. Poca teoria e posizioni solide.", "Sviluppa con c3, Nbd2 e Bd3, arrocca e poi punta a e4 o a un attacco sul lato di re.", "Se il Nero gioca ...c5 e ...Qb6, b2 diventa un bersaglio e ...Nh5 o ...e5 possono mettere sotto pressione l'alfiere f4. Non restare troppo passivo."],
    en: ["White plays Bf4, e3 and Nf3 with the same set-up against almost anything. Little theory and solid positions.", "Develop with c3, Nbd2 and Bd3, castle and then aim for e4 or a kingside attack.", "If Black plays ...c5 and ...Qb6, b2 becomes a target and ...Nh5 or ...e5 can pressure the f4 bishop. Do not become too passive."],
  },
  "English Opening": {
    side: "w", level: 2, style: "positional", key: "c4 e5 Nc3 Nf6",
    it: ["Il Bianco comincia con c4 e controlla il centro dal fianco. Può trasporre in molte altre aperture.", "Con g3, Bg2 e Nc3 controlla d5. Il gioco è spesso posizionale: contano più la comprensione e i piani che la teoria.", "Non lasciare al Nero un centro troppo libero. Attento alle trasposizioni che non conosci."],
    en: ["White starts with c4 and controls the centre from the flank. It can transpose into many other openings.", "With g3, Bg2 and Nc3 control d5. Play is often positional: understanding and plans matter more than theory.", "Do not leave Black too free a centre. Beware of transpositions you do not know."],
  },
  "King's Gambit": {
    side: "w", level: 3, style: "tactical", key: "e4 e5 f4 exf4 Nf3",
    it: ["Il Bianco sacrifica un pedone con 2.f4 per aprire la colonna f e attaccare in fretta. Apertura romantica e rischiosa.", "Sviluppa rapidamente, controlla il centro con d4 e usa la colonna f contro il re nero.", "Il tuo re resta esposto: un attacco fallito si paga nel finale. Il Nero dovrebbe accettare il pedone e restituirlo al momento giusto."],
    en: ["White sacrifices a pawn with 2.f4 to open the f-file and attack quickly. A romantic, risky opening.", "Develop fast, control the centre with d4 and use the f-file against the black king.", "Your own king stays exposed: a failed attack is paid for in the endgame. Black should accept the pawn and give it back at the right moment."],
  },
  "Pirc Defense": {
    side: "b", level: 2, style: "dynamic", key: "e4 d6 d4 Nf6 Nc3 g6",
    it: ["Il Nero lascia costruire al Bianco un grande centro e poi lo attacca con ...c5 o ...e5. Difesa flessibile e dinamica.", "Sviluppa ...Nf6, ...g6, ...Bg7, arrocca e solo dopo contrasta il centro. Il Bianco può attaccare con f4 (Attacco Austriaco).", "Se il Bianco prepara un forte attacco reagisci subito con ...c5 o ...e5. Non lasciare il centro in pace troppo a lungo."],
    en: ["Black lets White build a big centre and then attacks it with ...c5 or ...e5. A flexible, dynamic defence.", "Develop ...Nf6, ...g6, ...Bg7, castle and only then challenge the centre. White may attack with f4 (Austrian Attack).", "If White prepares a strong attack react at once with ...c5 or ...e5. Do not leave the centre alone too long."],
  },
  "Vienna Game": {
    side: "w", level: 2, style: "open", key: "e4 e5 Nc3 Nf6 f4",
    it: ["Il Bianco sviluppa Nc3 prima di Nf3 e tiene aperta l'idea di f4. Si può giocare in modo tranquillo (Bc4) o d'attacco (f4).", "Con f4 punta al gioco aperto e al centro; con Bc4 e d3 gioca solido. Sviluppa, arrocca e usa la colonna f.", "Dopo f4 il Nero può rispondere con ...d5: conosci le linee principali. Non lasciare indebolito il lato di re senza motivo."],
    en: ["White develops Nc3 before Nf3 and keeps the idea of f4. You can play quietly (Bc4) or aggressively (f4).", "With f4 aim for open play and the centre; with Bc4 and d3 play solidly. Develop, castle and use the f-file.", "After f4 Black can answer with ...d5: know the main lines. Do not weaken your kingside for no reason."],
  },
  "Bishop's Opening": {
    side: "w", level: 1, style: "open", key: "e4 e5 Bc4 Nf6",
    it: ["Il Bianco sviluppa subito l'alfiere su c4, mirando a f7, e rimanda Nf3. Molto flessibile: può trasporre in Italiana o in Viennese.", "Sviluppa, gioca d3 e Nf3 e arrocca. Con f4 o d4 puoi poi cercare il centro.", "Dopo ...Nf6 il Nero può giocare ...Nxe4: controlla sempre cosa difende e4 prima di muovere. Non lasciare f2 senza protezione."],
    en: ["White develops the bishop to c4 at once, eyeing f7, and delays Nf3. Very flexible: it can transpose into the Italian or the Vienna.", "Develop, play d3 and Nf3 and castle. Later f4 or d4 can fight for the centre.", "After ...Nf6 Black can play ...Nxe4: always check what defends e4 before moving. Do not leave f2 unprotected."],
  },
  "Petrov's Defense": {
    side: "b", level: 1, style: "solid", key: "e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4",
    it: ["Il Nero risponde a 2.Nf3 contrattaccando e4 invece di difendere e5. Molto solida e favorisce posizioni simmetriche.", "Dopo 3.Nxe5 d6 il Bianco deve ritirare il cavallo; poi riprendi e4 e sviluppa con calma. L'obiettivo è una posizione sicura e un buon finale.", "Dopo 3.Nxe5 non giocare subito 3...Nxe4?: 4.Qe2 mette il Nero in difficoltà. Prima ...d6 per cacciare il cavallo, poi riprendi su e4."],
    en: ["Black answers 2.Nf3 by counterattacking e4 instead of defending e5. Very solid and leads to symmetrical positions.", "After 3.Nxe5 d6 White must retreat the knight; then retake on e4 and develop calmly. The aim is a safe position and a good endgame.", "After 3.Nxe5 do not play 3...Nxe4? at once: 4.Qe2 puts Black in trouble. Play ...d6 first to kick the knight, then retake on e4."],
  },
  "Philidor Defense": {
    side: "b", level: 1, style: "solid", key: "e4 e5 Nf3 d6 d4 Nf6 Nc3 Nbd7",
    it: ["Il Nero difende e5 con ...d6 e sviluppa con calma. Solida, ma richiede pazienza: lo spazio resta al Bianco.", "Sviluppa ...Nf6, ...Nbd7, ...Be7 e arrocca; poi colpisci il centro con ...exd4 o ...c6. Dopo un po' puoi liberare la posizione con ...d5.", "Evita di restare troppo passivo: se il Bianco avanza in e5 al momento giusto ti toglie spazio. Prepara presto ...exd4 o ...c6 e ...d5."],
    en: ["Black defends e5 with ...d6 and develops calmly. Solid, but it needs patience: White keeps the space.", "Develop ...Nf6, ...Nbd7, ...Be7 and castle; then hit the centre with ...exd4 or ...c6. Later you can free the position with ...d5.", "Avoid staying too passive: if White gets e5 in at the right moment it takes your space away. Prepare ...exd4 or ...c6 and ...d5 early."],
  },
  "Four Knights Game": {
    side: "w", level: 1, style: "classic", key: "e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5",
    it: ["Entrambi sviluppano i cavalli: gioco simmetrico e sicuro. Ottima per imparare i principi dello sviluppo.", "Dopo 4.Bb5 (Variante Spagnola) arrocca e gioca d3 o d4. Punta a un centro solido e a una piccola iniziativa.", "Non cadere in un gioco troppo simmetrico senza piani: serve una rottura chiara in d4 o f4. Attento a ...Nd4 e a ...d5 al momento giusto."],
    en: ["Both sides develop their knights: symmetrical, safe play. Great for learning the principles of development.", "After 4.Bb5 (Spanish Variation) castle and play d3 or d4. Aim for a solid centre and a small initiative.", "Do not fall into symmetrical play without a plan: you need a clear break with d4 or f4. Watch for ...Nd4 and ...d5 at the right time."],
  },
  "Alekhine Defense": {
    side: "b", level: 2, style: "dynamic", key: "e4 Nf6 e5 Nd5 d4 d6",
    it: ["Il Nero provoca e5 con ...Nf6 e lascia che il Bianco avanzi pedoni per poi attaccarli. Difesa ipermoderna con idee semplici.", "Dopo e5 Nd5 d4 d6 sviluppa con ...dxe5 o ...Bg4; punta a minare i pedoni avanzati e a cambiare i pezzi.", "Il Bianco guadagna spazio e tempi sul cavallo: non muovere il cavallo troppe volte senza motivo. Occhio all'Attacco dei Quattro Pedoni."],
    en: ["Black provokes e5 with ...Nf6 and lets White advance pawns that it then attacks. A hypermodern defence with simple ideas.", "After e5 Nd5 d4 d6 develop with ...dxe5 or ...Bg4; aim to undermine the advanced pawns and trade pieces.", "White gains space and tempi on the knight: do not move the knight too many times for no reason. Watch for the Four Pawns Attack."],
  },
  "Dutch Defense": {
    side: "b", level: 2, style: "dynamic", key: "d4 f5 g3 Nf6 Bg2 g6",
    it: ["Il Nero risponde a 1.d4 con ...f5 e punta al controllo di e4 e a un attacco sul lato di re. Apertura combattiva e poco comune.", "Con ...Nf6, ...e6 o ...g6 sviluppa e arrocca (Variante Leningrado con ...g6). Poi cerca ...d6 e ...e5 per prendere spazio.", "La mossa ...f5 indebolisce il re e la diagonale e8-h5 (attento a Qh5+ e a Bg5): controlla anche la casa e6 e la spinta e4. Non attaccare prima di aver sviluppato i pezzi."],
    en: ["Black answers 1.d4 with ...f5, aiming to control e4 and attack on the kingside. A combative, less common opening.", "Develop with ...Nf6, ...e6 or ...g6 and castle (Leningrad Variation with ...g6). Then seek ...d6 and ...e5 to gain space.", "The move ...f5 weakens the king and the e8-h5 diagonal (watch Qh5+ and Bg5); also mind the e6 square and the e4 break. Do not attack before your pieces are developed."],
  },
  "Benoni Defense": {
    side: "b", level: 3, style: "dynamic", key: "d4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6",
    it: ["Il Nero spinge ...c5 contro d4 per ottenere una struttura asimmetrica e gioco dinamico sulle colonne c ed e.", "Dopo d5 e ...exd5 cxd5 d6 sviluppa ...g6, ...Bg7 e arrocca; poi prepara ...b5 o ...Re8 e ...Nbd7. Il contrattacco sul lato di donna è la chiave.", "Il Bianco ha un centro e uno spazio maggiori: attento alla spinta e4-e5. Richiede teoria precisa."],
    en: ["Black pushes ...c5 against d4 to get an unbalanced structure and dynamic play on the c- and e-files.", "After d5 and ...exd5 cxd5 d6 develop ...g6, ...Bg7 and castle; then prepare ...b5 or ...Re8 and ...Nbd7. Queenside counterplay is the key.", "White has more centre and space: watch the e4-e5 push. It needs precise theory."],
  },
  "Queen's Indian Defense": {
    side: "b", level: 2, style: "positional", key: "d4 Nf6 c4 e6 Nf3 b6",
    it: ["Il Nero fianchetta l'alfiere di donna con ...b6 e ...Bb7 e controlla e4 con i pedoni e i pezzi. Difesa solida e flessibile.", "Sviluppa ...Bb7, ...Be7, arrocca e prepara ...d5 o ...c5. Obiettivo: un gioco chiaro e un buon controllo del centro.", "Dopo g3 il Bianco contrasta la diagonale: attento a non restare passivo. Non avere fretta di giocare ...d5: prima sviluppa e tieni sotto controllo e4."],
    en: ["Black fianchettoes the queen's bishop with ...b6 and ...Bb7 and controls e4 with pawns and pieces. A solid, flexible defence.", "Develop ...Bb7, ...Be7, castle and prepare ...d5 or ...c5. Aim for clear play and good control of the centre.", "After g3 White challenges the diagonal: do not stay passive. Do not rush ...d5: develop first and keep e4 under control."],
  },
  "Semi-Slav Defense": {
    side: "b", level: 3, style: "tactical", key: "d4 d5 c4 c6 Nf3 Nf6 Nc3 e6",
    it: ["Il Nero combina ...c6 e ...e6 per costruire un centro molto solido, accettando di chiudere l'alfiere di c8 per un contrattacco complesso.", "Dopo ...dxc4 e ...b5 (Variante Meran o Botvinnik) cerca complicazioni tattiche. Più semplici sono le linee con ...Nbd7 e ...Bd6.", "Teoria vasta e molto tattica: studia una sola linea. Non indebolire il centro con mosse come ...a6 senza preparazione."],
    en: ["Black combines ...c6 and ...e6 to build a very solid centre, accepting a shut-in c8 bishop for complex counterplay.", "After ...dxc4 and ...b5 (Meran or Botvinnik lines) look for tactical complications. Simpler are the lines with ...Nbd7 and ...Bd6.", "Vast, very tactical theory: study a single line. Do not weaken the centre with moves like ...a6 without preparation."],
  },
  "Catalan Opening": {
    side: "w", level: 3, style: "positional", key: "d4 Nf6 c4 e6 g3 d5 Bg2",
    it: ["Il Bianco fianchetta l'alfiere di re e mette pressione lungo la diagonale a8-h1, soprattutto contro d5 e il lato di donna.", "Gioca Nf3, arrocca e punta a un piccolo vantaggio posizionale. Se il Nero prende c4, riprendi il pedone con Qc2 o Nbd2 e conserva la pressione.", "Non aprire troppo presto la posizione e non perdere di vista il pedone c4. Richiede pazienza: l'iniziativa si costruisce lentamente."],
    en: ["White fianchettoes the king's bishop and pressures along the a8-h1 diagonal, especially against d5 and the queenside.", "Play Nf3, castle and aim for a small positional edge. If Black takes on c4, regain the pawn with Qc2 or Nbd2 and keep the pressure.", "Do not open the position too early and do not lose sight of the c4 pawn. It takes patience: the initiative builds slowly."],
  },
  "Réti Opening": {
    side: "w", level: 2, style: "positional", key: "Nf3 d5 c4",
    it: ["Il Bianco comincia con Nf3 e c4 per colpire il centro dai fianchi senza occuparlo subito. Apertura ipermoderna e flessibile.", "Fianchetta l'alfiere di re con g3 e Bg2, arrocca e colpisci d5 con c4. Poi cerca la rottura con d4 o b4.", "Evita mosse centrali premature e controlla le trasposizioni: dopo ...d4 il gioco cambia. Non lasciare al Nero un centro troppo libero."],
    en: ["White starts with Nf3 and c4 to hit the centre from the flanks without occupying it at once. A hypermodern, flexible opening.", "Fianchetto the king's bishop with g3 and Bg2, castle and hit d5 with c4. Then look for the d4 or b4 break.", "Avoid premature central moves and watch the transpositions: after ...d4 the game changes. Do not leave Black too free a centre."],
  },
  "Modern Defense": {
    side: "b", level: 2, style: "dynamic", key: "e4 g6 d4 Bg7",
    it: ["Il Nero fianchetta l'alfiere di re e rimanda le scelte sul centro. Molto flessibile e poco teorica, vicina alla Pirc.", "Sviluppa ...Bg7, ...d6 e ...Nf6, arrocca e poi contrasta il centro con ...c5 o ...e5. Il Bianco ha spazio: aspetta il momento giusto.", "Il Bianco può costruire un grande centro (e4, d4, f4): non essere troppo passivo. Evita di ritardare troppo lo sviluppo del cavallo di re."],
    en: ["Black fianchettoes the king's bishop and delays decisions about the centre. Very flexible and light on theory, close to the Pirc.", "Develop ...Bg7, ...d6 and ...Nf6, castle and then challenge the centre with ...c5 or ...e5. White has space: wait for the right moment.", "White can build a big centre (e4, d4, f4): do not be too passive. Avoid delaying the development of the king's knight too long."],
  },
  "Bogo-Indian Defense": {
    side: "b", level: 2, style: "solid", key: "d4 Nf6 c4 e6 Nf3 Bb4+",
    it: ["Il Nero dà scacco con ...Bb4+ dopo Nf3 e obbliga il Bianco a una scelta. Alternativa solida alla Nimzo-Indiana.", "Sviluppa ...b6, ...Bb7 o ...d5 e arrocca. Dopo Bd2 puoi cambiare gli alfieri o ritirare ...Be7: entrambe le scelte sono solide.", "Non lasciare che il Bianco prenda facilmente il centro con e4. Evita di cambiare l'alfiere senza una ragione precisa."],
    en: ["Black checks with ...Bb4+ after Nf3 and forces White to choose. A solid alternative to the Nimzo-Indian.", "Develop with ...b6, ...Bb7 or ...d5 and castle. After Bd2 you can trade bishops or retreat with ...Be7: both choices are solid.", "Do not let White take the centre easily with e4. Avoid trading the bishop without a clear reason."],
  },
};
