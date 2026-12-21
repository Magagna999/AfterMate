// Traduzioni (es, de, fr) delle lezioni in data/lessons.js. Per apertura: s = passi, t = trappole {n: nome, x: testo}, d = deviazioni {n, x}; ogni voce è [es, de, fr]
// nello stesso ordine dei dati originali. Le mosse restano in notazione inglese. Non riviste da madrelingua.
export const LESSONS_TR = {
  'Italian Game': {
    s: [
      ['3.Bc4: el alfil apunta a f7, el punto más débil de las negras (defendido solo por el rey). Desarrolla una pieza y prepara el enroque.', '3.Bc4: Der Läufer zielt auf f7, Schwarz’ schwächsten Punkt (nur vom König gedeckt). Er entwickelt eine Figur und bereitet die Rochade vor.', '3.Bc4 : le fou vise f7, le point le plus faible des Noirs (défendu seulement par le roi). Il développe une pièce et prépare le roque.'],
      ['4.c3: prepara d4 para tomar el centro. La alternativa lenta es 4.d3 (Giuoco Pianissimo): menos teoría, juego de maniobra.', '4.c3: bereitet d4 vor, um das Zentrum zu nehmen. Die langsame Alternative ist 4.d3 (Giuoco Pianissimo): weniger Theorie, Manövrierspiel.', '4.c3 : prépare d4 pour prendre le centre. L’alternative lente est 4.d3 (Giuoco Pianissimo) : moins de théorie, jeu de manœuvre.'],
      ['5.d4: la ruptura central. Tras ...exd4 cxd4 las blancas tienen un bonito centro de peones y más espacio.', '5.d4: der zentrale Durchbruch. Nach ...exd4 cxd4 hat Weiß ein schönes Bauernzentrum und mehr Raum.', '5.d4 : la rupture centrale. Après ...exd4 cxd4, les Blancs ont un beau centre de pions et plus d’espace.'],
      ['6...Bb4+: el jaque típico de las negras, que gana tiempo. Tras 7.Bd2 Bxd2+ 8.Nbxd2 las blancas mantienen el centro.', '6...Bb4+: Schwarz’ typisches Schach, das Tempo gewinnt. Nach 7.Bd2 Bxd2+ 8.Nbxd2 behält Weiß das Zentrum.', '6...Bb4+ : l’échec typique des Noirs, qui gagne du temps. Après 7.Bd2 Bxd2+ 8.Nbxd2, les Blancs gardent le centre.'],
      ['8...d5!: la jugada liberadora. Las negras disputan el centro y alcanzan una posición igualada.', '8...d5!: der befreiende Zug. Schwarz greift das Zentrum an und erreicht eine ausgeglichene Stellung.', '8...d5! : le coup libérateur. Les Noirs contestent le centre et atteignent une position égale.'],
    ],
    t: [
      { n: ['Mate de Légal', 'Légals Matt', 'Mat de Légal'], x: ['Si las negras ignoran la amenaza con 4...g6?, las blancas sacrifican la dama: 5.Nxe5! Bxd1 6.Bxf7+ Ke7 7.Nd5 es mate solo con piezas menores. Lección: antes de clavar la dama con ...Bg4, comprueba qué pasa en e5.', 'Ignoriert Schwarz die Drohung mit 4...g6?, opfert Weiß die Dame: 5.Nxe5! Bxd1 6.Bxf7+ Ke7 7.Nd5 ist Matt allein mit Leichtfiguren. Lehre: Prüfe vor der Fesselung der Dame mit ...Bg4, was auf e5 geschieht.', 'Si les Noirs ignorent la menace par 4...g6?, les Blancs sacrifient la dame : 5.Nxe5! Bxd1 6.Bxf7+ Ke7 7.Nd5 est mat avec les seules pièces mineures. Leçon : avant de clouer la dame par ...Bg4, vérifie ce qui se passe en e5.'] },
      { n: ['Ataque del Hígado Frito', 'Fegatello-Angriff', 'Attaque du foie frit'], x: ['Contra los Dos Caballos (3...Nf6) 4.Ng5 d5 5.exd5 Nxd5?! 6.Nxf7 expone el rey negro. Es muy teórica: las negras pueden evitarla con 5...Na5 (luego ...c6 y ...h6 tras la retirada del alfil).', 'Gegen das Zweispringerspiel (3...Nf6) entblößt 4.Ng5 d5 5.exd5 Nxd5?! 6.Nxf7 den schwarzen König. Sie ist sehr theoretisch: Schwarz kann sie mit 5...Na5 vermeiden (danach ...c6 und ...h6 nach dem Rückzug des Läufers).', 'Contre la défense des deux cavaliers (3...Nf6), 4.Ng5 d5 5.exd5 Nxd5?! 6.Nxf7 expose le roi noir. Elle est très théorique : les Noirs peuvent l’éviter par 5...Na5 (puis ...c6 et ...h6 après la retraite du fou).'] },
    ],
    d: [
      { n: ['Las negras juegan 3...Nf6 (Dos Caballos)', 'Schwarz spielt 3...Nf6 (Zweispringerspiel)', 'Les Noirs jouent 3...Nf6 (Deux Cavaliers)'], x: ['Si las negras responden 3...Nf6, 4.d3 es el camino sólido (mismo esquema que el Giuoco Pianissimo); 4.Ng5 es más agresiva pero exige teoría.', 'Antwortet Schwarz 3...Nf6, ist 4.d3 der solide Weg (dasselbe Schema wie das Giuoco Pianissimo); 4.Ng5 ist aggressiver, verlangt aber Theorie.', 'Si les Noirs répondent 3...Nf6, 4.d3 est la voie solide (même schéma que le Giuoco Pianissimo) ; 4.Ng5 est plus agressive mais demande de la théorie.'] },
    ],
  },
  'Ruy Lopez': {
    s: [
      ['3.Bb5: el alfil ataca el caballo que defiende e5. No gana el peón de inmediato, pero quita a las negras un defensor del centro.', '3.Bb5: Der Läufer greift den Springer an, der e5 deckt. Er gewinnt den Bauern nicht sofort, nimmt Schwarz aber einen Verteidiger des Zentrums.', '3.Bb5 : le fou attaque le cavalier qui défend e5. Il ne gagne pas le pion tout de suite, mais ôte aux Noirs un défenseur du centre.'],
      ['4.Ba4: tras ...a6 el alfil se retira manteniendo la presión. Capturar enseguida en c6 regala la pareja de alfiles a las negras.', '4.Ba4: Nach ...a6 zieht sich der Läufer zurück und hält den Druck. Ein sofortiger Tausch auf c6 schenkt Schwarz das Läuferpaar.', '4.Ba4 : après ...a6, le fou se retire en gardant la pression. Prendre aussitôt en c6 offre la paire de fous aux Noirs.'],
      ['5.O-O: las blancas enrocan. Si las negras toman 5...Nxe4, las blancas obtienen compensación con 6.d4.', '5.O-O: Weiß rochiert. Nimmt Schwarz 5...Nxe4, erhält Weiß mit 6.d4 Kompensation.', '5.O-O : les Blancs roquent. Si les Noirs prennent 5...Nxe4, les Blancs obtiennent une compensation avec 6.d4.'],
      ['6.Re1: la torre defiende e4 y las negras ya no pueden tomarlo. Luego las blancas juegan Bb3, c3 y d4.', '6.Re1: Der Turm deckt e4, sodass Schwarz es nicht mehr nehmen kann. Dann folgen Bb3, c3 und d4.', '6.Re1 : la tour défend e4 et les Noirs ne peuvent plus le prendre. Les Blancs jouent ensuite Bb3, c3 et d4.'],
      ['8.c3: prepara d4 y deja a Bb3 la casilla c2. Es el plan clásico de la Española cerrada: mantener la tensión y construir el centro.', '8.c3: bereitet d4 vor und gibt dem Läufer auf b3 das Feld c2. Der klassische Plan der geschlossenen Spanischen: die Spannung halten und das Zentrum aufbauen.', '8.c3 : prépare d4 et laisse à Bb3 la case c2. C’est le plan classique de l’Espagnole fermée : garder la tension et construire le centre.'],
    ],
    t: [
      { n: ['Trampa del Arca de Noé', 'Arche-Noah-Falle', 'Piège de l’Arche de Noé'], x: ['Contra la Española con ...d6, si las blancas juegan d4 con prisa, las negras pueden atrapar el alfil de b3 con peones: ...b5, ...c5 y ...c4. Las negras ganan una pieza.', 'Gegen die Spanische mit ...d6 kann Schwarz, wenn Weiß hastig d4 spielt, den Läufer auf b3 mit Bauern einfangen: ...b5, ...c5 und ...c4. Schwarz gewinnt eine Figur.', 'Contre l’Espagnole avec ...d6, si les Blancs jouent d4 trop vite, les Noirs peuvent piéger le fou b3 avec des pions : ...b5, ...c5 et ...c4. Les Noirs gagnent une pièce.'] },
    ],
    d: [
      { n: ['Las negras juegan 3...Nf6 (Berlín)', 'Schwarz spielt 3...Nf6 (Berliner)', 'Les Noirs jouent 3...Nf6 (Berlin)'], x: ['En la Berlinesa se llega pronto a un final sin damas: sólido para las negras (el «muro de Berlín»), con una pequeña ventaja para las blancas. No busques un ataque: juega el final.', 'In der Berliner Verteidigung kommt man bald in ein Endspiel ohne Damen: solide für Schwarz (die „Berliner Mauer“), mit kleinem Vorteil für Weiß. Such keinen Angriff: Spiel das Endspiel.', 'Dans la Berlinoise, on arrive vite à une finale sans dames : solide pour les Noirs (le « mur de Berlin »), avec un léger avantage pour les Blancs. Ne cherche pas l’attaque : joue la finale.'] },
    ],
  },
  'Sicilian Defense': {
    s: [
      ['1...c5: las negras no copian a las blancas: eligen una lucha desequilibrada, con juego en la columna c (flanco de dama).', '1...c5: Schwarz kopiert Weiß nicht: Er wählt einen unausgeglichenen Kampf mit Spiel auf der c-Linie (Damenflügel).', '1...c5 : les Noirs ne copient pas les Blancs : ils choisissent une lutte déséquilibrée, avec du jeu sur la colonne c (aile dame).'],
      ['3.d4: las blancas abren el centro, cambiando un peón de ala (c) por uno central (d).', '3.d4: Weiß öffnet das Zentrum und tauscht einen Flügelbauern (c) gegen einen zentralen (d).', '3.d4 : les Blancs ouvrent le centre, échangeant un pion d’aile (c) contre un pion central (d).'],
      ['4.Nxd4: caballo central y ventaja de desarrollo para las blancas; las negras tienen la columna c semiabierta y más espacio en el flanco de dama.', '4.Nxd4: zentraler Springer und Entwicklungsvorsprung für Weiß; Schwarz hat die halboffene c-Linie und mehr Raum am Damenflügel.', '4.Nxd4 : cavalier central et avance de développement pour les Blancs ; les Noirs ont la colonne c semi-ouverte et plus d’espace à l’aile dame.'],
      ['5...a6 (Najdorf): quita b5 a las blancas, prepara ...e5 o ...b5 y deja flexibles las opciones de las negras.', '5...a6 (Najdorf): nimmt Weiß das Feld b5, bereitet ...e5 oder ...b5 vor und lässt Schwarz alle Optionen offen.', '5...a6 (Najdorf) : retire b5 aux Blancs, prépare ...e5 ou ...b5 et laisse les options des Noirs ouvertes.'],
      ['6...e5: tras 6.Be3 las negras toman espacio central y expulsan el caballo; las blancas tienen una estructura sólida y suelen atacar con f3, Qd2 y g4.', '6...e5: Nach 6.Be3 nimmt Schwarz zentralen Raum und vertreibt den Springer; Weiß hat eine solide Struktur und greift oft mit f3, Qd2 und g4 an.', '6...e5 : après 6.Be3, les Noirs prennent de l’espace au centre et chassent le cavalier ; les Blancs ont une structure solide et attaquent souvent par f3, Qd2 et g4.'],
    ],
    t: [],
    d: [
      { n: ['Las blancas juegan 2.c3 (Alapin)', 'Weiß spielt 2.c3 (Alapin)', 'Les Blancs jouent 2.c3 (Alapine)'], x: ['Con 2.c3 las blancas preparan d4 sin permitir ...cxd4 Nxd4. Las negras pueden responder 2...d5 (como aquí) o 2...Nf6: en ambos casos el centro se abre enseguida.', 'Mit 2.c3 bereitet Weiß d4 vor, ohne ...cxd4 Nxd4 zuzulassen. Schwarz kann mit 2...d5 (wie hier) oder 2...Nf6 antworten: In beiden Fällen öffnet sich das Zentrum sofort.', 'Avec 2.c3, les Blancs préparent d4 sans permettre ...cxd4 Nxd4. Les Noirs peuvent répondre 2...d5 (comme ici) ou 2...Nf6 : dans les deux cas, le centre s’ouvre aussitôt.'] },
    ],
  },
  'French Defense': {
    s: [
      ['2...d5: las negras disputan e4 enseguida. La estructura e6–d5 es sólida, pero el alfil de casillas blancas (c8) queda encerrado tras los peones.', '2...d5: Schwarz greift e4 sofort an. Die Struktur e6–d5 ist solide, aber der weißfeldrige Läufer (c8) bleibt hinter den Bauern eingesperrt.', '2...d5 : les Noirs contestent e4 aussitôt. La structure e6–d5 est solide, mais le fou des cases blanches (c8) reste enfermé derrière les pions.'],
      ['3.Nc3 defiende e4; 3...Nf6 lo ataca de nuevo. Las blancas deben decidir: empujar e5, cambiar o defender.', '3.Nc3 deckt e4; 3...Nf6 greift es erneut an. Weiß muss sich entscheiden: e5 vorstoßen, tauschen oder decken.', '3.Nc3 défend e4 ; 3...Nf6 l’attaque de nouveau. Les Blancs doivent décider : pousser e5, échanger ou défendre.'],
      ['5.e5: las blancas ganan espacio y el caballo de f6 debe retirarse. Las negras aceptan la cadena de peones d4–e5 y la atacarán por la base.', '5.e5: Weiß gewinnt Raum und der Springer auf f6 muss zurück. Schwarz nimmt die Bauernkette d4–e5 hin und greift sie an der Basis an.', '5.e5 : les Blancs gagnent de l’espace et le cavalier f6 doit se retirer. Les Noirs acceptent la chaîne de pions d4–e5 et l’attaqueront à la base.'],
      ['8...c5: golpea la base de la cadena (d4). Es el contrajuego típico de las negras en la Francesa: sin ...c5 se queda uno pasivo.', '8...c5: greift die Basis der Kette (d4) an. Das typische Gegenspiel von Schwarz in der Französischen: Ohne ...c5 bleibt man passiv.', '8...c5 : frappe la base de la chaîne (d4). C’est le contre-jeu typique des Noirs dans la Française : sans ...c5, on reste passif.'],
    ],
    t: [],
    d: [
      { n: ['Las blancas juegan 3.e5 (Avance)', 'Weiß spielt 3.e5 (Vorstoßvariante)', 'Les Blancs jouent 3.e5 (Avance)'], x: ['En el Avance las blancas ganan espacio. Las negras golpean enseguida la base con ...c5 y añaden presión con ...Nc6 y ...Qb6 contra d4 y b2.', 'In der Vorstoßvariante gewinnt Weiß Raum. Schwarz greift sofort die Basis mit ...c5 an und erhöht den Druck mit ...Nc6 und ...Qb6 gegen d4 und b2.', 'Dans l’Avance, les Blancs gagnent de l’espace. Les Noirs frappent aussitôt la base par ...c5 et ajoutent de la pression avec ...Nc6 et ...Qb6 contre d4 et b2.'] },
    ],
  },
  'Caro-Kann Defense': {
    s: [
      ['1...c6: prepara ...d5 con un peón que lo apoya sin encerrar el alfil de casillas blancas, a diferencia de la Francesa.', '1...c6: bereitet ...d5 mit einem Bauern vor, der es stützt, ohne den weißfeldrigen Läufer einzusperren, anders als in der Französischen.', '1...c6 : prépare ...d5 avec un pion qui le soutient sans enfermer le fou des cases blanches, contrairement à la Française.'],
      ['3...dxe4: las negras sacan el peón del centro y las blancas deben recapturar con el caballo.', '3...dxe4: Schwarz nimmt den Bauern aus dem Zentrum und Weiß muss mit dem Springer zurücknehmen.', '3...dxe4 : les Noirs retirent le pion du centre et les Blancs doivent reprendre avec le cavalier.'],
      ['4...Bf5: el alfil sale de la cadena de peones antes de ...e6. Es el motivo de ser de la Caro-Kann.', '4...Bf5: Der Läufer verlässt die Bauernkette vor ...e6. Das ist der ganze Sinn der Caro-Kann.', '4...Bf5 : le fou sort de la chaîne de pions avant ...e6. C’est toute la raison d’être de la Caro-Kann.'],
      ['5.Ng3 Bg6: el alfil se pone a salvo y sigue vigilando la diagonal hacia e4.', '5.Ng3 Bg6: Der Läufer bringt sich in Sicherheit und behält die Diagonale Richtung e4 im Blick.', '5.Ng3 Bg6 : le fou se met à l’abri et continue de surveiller la diagonale vers e4.'],
      ['6.h4 h6: las blancas amenazan h5 para atrapar el alfil; ...h6 le deja la retirada a h7.', '6.h4 h6: Weiß droht mit h5, den Läufer einzufangen; ...h6 gibt ihm den Rückzug nach h7.', '6.h4 h6 : les Blancs menacent h5 pour piéger le fou ; ...h6 lui laisse la retraite en h7.'],
    ],
    t: [
      { n: ['Mate en d6', 'Matt auf d6', 'Mat en d6'], x: ['Tras 4...Nd7 5.Qe2 las negras no deben jugar 5...Ngf6??: 6.Nd6 es mate, porque el caballo de d7 bloquea la huida del rey y la dama de e2 controla la columna e (el rey no puede ir a e7). Mejor 5...e6 o 5...Nb6.', 'Nach 4...Nd7 5.Qe2 darf Schwarz nicht 5...Ngf6?? spielen: 6.Nd6 ist Matt, weil der Springer auf d7 dem König die Flucht versperrt und die Dame auf e2 die e-Linie kontrolliert (der König kann nicht nach e7). Besser ist 5...e6 oder 5...Nb6.', 'Après 4...Nd7 5.Qe2, les Noirs ne doivent pas jouer 5...Ngf6?? : 6.Nd6 est mat, car le cavalier d7 bloque la fuite du roi et la dame e2 contrôle la colonne e (le roi ne peut pas aller en e7). Mieux vaut 5...e6 ou 5...Nb6.'] },
    ],
    d: [
      { n: ['Las blancas juegan 3.e5 (Avance)', 'Weiß spielt 3.e5 (Vorstoßvariante)', 'Les Blancs jouent 3.e5 (Avance)'], x: ['En el Avance las negras sacan el alfil con 3...Bf5 antes de cerrarse con ...e6 y luego golpean la base de la cadena con ...c5.', 'In der Vorstoßvariante bringt Schwarz den Läufer mit 3...Bf5 heraus, bevor er sich mit ...e6 schließt, und greift dann die Basis der Kette mit ...c5 an.', 'Dans l’Avance, les Noirs sortent le fou par 3...Bf5 avant de se fermer par ...e6, puis frappent la base de la chaîne par ...c5.'] },
    ],
  },
  'Scandinavian Defense': {
    s: [
      ['1...d5: las negras desafían e4 enseguida y cambian un peón. Poca teoría que memorizar: la idea es sencilla.', '1...d5: Schwarz fordert e4 sofort heraus und tauscht einen Bauern. Wenig Theorie zum Auswendiglernen: Die Idee ist einfach.', '1...d5 : les Noirs défient aussitôt e4 et échangent un pion. Peu de théorie à mémoriser : l’idée est simple.'],
      ['2...Qxd5: recaptura enseguida, pero la dama sale muy pronto y puede ser atacada.', '2...Qxd5: schlägt sofort zurück, aber die Dame kommt sehr früh heraus und kann angegriffen werden.', '2...Qxd5 : reprend aussitôt, mais la dame sort très tôt et peut être attaquée.'],
      ['3.Nc3: ataca la dama y gana un tiempo. Las negras deben moverla de nuevo.', '3.Nc3: greift die Dame an und gewinnt ein Tempo. Schwarz muss sie erneut ziehen.', '3.Nc3 : attaque la dame et gagne un temps. Les Noirs doivent la déplacer de nouveau.'],
      ['3...Qa5: la dama sigue activa y controla la diagonal a5–e1. Alternativas: 3...Qd6 y 3...Qd8.', '3...Qa5: Die Dame bleibt aktiv und kontrolliert die Diagonale a5–e1. Alternativen: 3...Qd6 und 3...Qd8.', '3...Qa5 : la dame reste active et contrôle la diagonale a5–e1. Alternatives : 3...Qd6 et 3...Qd8.'],
      ['Las negras desarrollan ...Nf6, ...c6, ...Bf5 y obtienen una posición sólida; la dama ya está colocada y ahora puede ayudar.', 'Schwarz entwickelt ...Nf6, ...c6, ...Bf5 und erreicht eine solide Stellung; die Dame steht schon gut und kann nun mithelfen.', 'Les Noirs développent ...Nf6, ...c6, ...Bf5 et obtiennent une position solide ; la dame est déjà bien placée et peut maintenant aider.'],
    ],
    t: [], d: [],
  },
  'Queen\'s Gambit': {
    s: [
      ['2.c4: las blancas atacan d5 para desviar el peón negro y tomar el centro con c y d. No es un verdadero gambito: el peón casi siempre se recupera.', '2.c4: Weiß greift d5 an, um den schwarzen Bauern abzulenken und das Zentrum mit c und d zu nehmen. Kein echtes Gambit: Der Bauer wird fast immer zurückgewonnen.', '2.c4 : les Blancs attaquent d5 pour dévier le pion noir et prendre le centre avec c et d. Ce n’est pas un vrai gambit : le pion se reprend presque toujours.'],
      ['2...e6 (Rehusado): defiende d5 con una estructura sólida; el precio es que el alfil de casillas blancas (c8) queda encerrado.', '2...e6 (Abgelehnt): deckt d5 mit solider Struktur; der Preis ist der eingesperrte weißfeldrige Läufer (c8).', '2...e6 (Refusé) : défend d5 avec une structure solide ; le prix est le fou des cases blanches (c8) qui reste enfermé.'],
      ['4.Bg5: clava el caballo de f6 y aumenta la presión sobre d5. Es el esquema clásico de las blancas.', '4.Bg5: fesselt den Springer auf f6 und erhöht den Druck auf d5. Das klassische Schema von Weiß.', '4.Bg5 : cloue le cavalier f6 et augmente la pression sur d5. C’est la mise en place classique des Blancs.'],
      ['Las blancas tienen más espacio; las negras son sólidas. El plan negro es liberar el juego con ...dxc4 y ...e5 (o cambiar piezas para aliviar la posición).', 'Weiß hat mehr Raum; Schwarz ist solide. Der schwarze Plan ist, das Spiel mit ...dxc4 und ...e5 zu befreien (oder Figuren zu tauschen, um die Enge zu mildern).', 'Les Blancs ont plus d’espace ; les Noirs sont solides. Le plan noir est de libérer le jeu par ...dxc4 et ...e5 (ou d’échanger des pièces pour alléger la position).'],
    ],
    t: [
      { n: ['Trampa del Elefante', 'Elefantenfalle', 'Piège de l’Éléphant'], x: ['Si las blancas toman el peón d5 con el caballo (6.Nxd5?), las negras dan jaque y ganan una pieza: 6...Nxd5! 7.Bxd8 Bb4+ 8.Qd2 Bxd2+ 9.Kxd2 Kxd8. La dama parece perdida, pero las negras la recuperan con creces.', 'Nimmt Weiß den d5-Bauern mit dem Springer (6.Nxd5?), gibt Schwarz Schach und gewinnt eine Figur: 6...Nxd5! 7.Bxd8 Bb4+ 8.Qd2 Bxd2+ 9.Kxd2 Kxd8. Die Dame scheint verloren, doch Schwarz holt sie mit Zinsen zurück.', 'Si les Blancs prennent le pion d5 avec le cavalier (6.Nxd5?), les Noirs donnent échec et gagnent une pièce : 6...Nxd5! 7.Bxd8 Bb4+ 8.Qd2 Bxd2+ 9.Kxd2 Kxd8. La dame semble perdue, mais les Noirs la regagnent avec intérêts.'] },
    ],
    d: [
      { n: ['Las negras toman 2...dxc4 (Aceptado)', 'Schwarz nimmt 2...dxc4 (Angenommen)', 'Les Noirs prennent 2...dxc4 (Accepté)'], x: ['Si las negras aceptan el peón, no tengas prisa por recuperarlo: desarrolla con Nf3 y e3 y recaptura con Bxc4. Las negras han cedido espacio central y necesitarán ...c5 para liberar el juego.', 'Nimmt Schwarz den Bauern an, eile nicht, ihn zurückzugewinnen: Entwickle mit Nf3 und e3 und nimm mit Bxc4 zurück. Schwarz hat zentralen Raum abgegeben und braucht ...c5, um das Spiel zu befreien.', 'Si les Noirs acceptent le pion, ne te presse pas de le regagner : développe par Nf3 et e3 et reprends par Bxc4. Les Noirs ont cédé de l’espace au centre et auront besoin de ...c5 pour libérer le jeu.'] },
    ],
  },
  'Slav Defense': {
    s: [
      ['2...c6: defiende d5 sin encerrar el alfil de casillas blancas. Es la idea de la Eslava frente al Gambito de Dama rehusado.', '2...c6: deckt d5, ohne den weißfeldrigen Läufer einzusperren. Das ist die Idee der Slawischen gegenüber dem abgelehnten Damengambit.', '2...c6 : défend d5 sans enfermer le fou des cases blanches. C’est l’idée de la Slave par rapport au Gambit dame refusé.'],
      ['4...dxc4: ahora las negras pueden intentar conservar el peón con ...b5 si las blancas no reaccionan, o simplemente desarrollar con calma.', '4...dxc4: Jetzt kann Schwarz versuchen, den Bauern mit ...b5 zu halten, falls Weiß nicht reagiert, oder einfach in Ruhe entwickeln.', '4...dxc4 : les Noirs peuvent maintenant tenter de garder le pion par ...b5 si les Blancs ne réagissent pas, ou simplement se développer calmement.'],
      ['5.a4: impide ...b5 y mantiene bajo control el peón c4: las blancas lo recuperarán cuando llegue el momento.', '5.a4: verhindert ...b5 und hält den c4-Bauern unter Kontrolle: Weiß holt ihn zurück, wenn die Zeit gekommen ist.', '5.a4 : empêche ...b5 et garde le pion c4 sous contrôle : les Blancs le reprendront le moment venu.'],
      ['5...Bf5: el alfil sale antes de ...e6 y es el verdadero motivo por el que las negras eligieron la Eslava.', '5...Bf5: Der Läufer kommt vor ...e6 heraus und ist der eigentliche Grund, warum Schwarz die Slawische gewählt hat.', '5...Bf5 : le fou sort avant ...e6 et c’est la vraie raison pour laquelle les Noirs ont choisi la Slave.'],
      ['7.Bxc4 Bb4: las blancas han recuperado el peón, las negras han desarrollado todas sus piezas con una estructura sana.', '7.Bxc4 Bb4: Weiß hat den Bauern zurückgewonnen, Schwarz alle Figuren mit gesunder Struktur entwickelt.', '7.Bxc4 Bb4 : les Blancs ont regagné le pion, les Noirs ont développé toutes leurs pièces avec une structure saine.'],
    ],
    t: [], d: [],
  },
  'London System': {
    s: [
      ['2.Bf4: el alfil de casillas oscuras sale antes de e3, así no queda encerrado. Es la idea de todo el sistema.', '2.Bf4: Der dunkelfeldrige Läufer kommt vor e3 heraus und wird so nicht eingesperrt. Das ist die Idee des ganzen Systems.', '2.Bf4 : le fou des cases noires sort avant e3 pour ne pas rester enfermé. C’est l’idée de tout le système.'],
      ['3.e3: refuerza el centro y prepara Bd3. Las blancas juegan casi las mismas jugadas contra cualquier defensa.', '3.e3: stärkt das Zentrum und bereitet Bd3 vor. Weiß spielt gegen jede Verteidigung fast dieselben Züge.', '3.e3 : renforce le centre et prépare Bd3. Les Blancs jouent presque les mêmes coups contre n’importe quelle défense.'],
      ['5.Bg3: tras ...Bd6 el alfil se retira. Si las negras lo cambian, hxg3 abre la columna h y refuerza el control de e5.', '5.Bg3: Nach ...Bd6 zieht sich der Läufer zurück. Tauscht Schwarz ihn, öffnet hxg3 die h-Linie und stärkt die Kontrolle über e5.', '5.Bg3 : après ...Bd6, le fou se retire. Si les Noirs l’échangent, hxg3 ouvre la colonne h et renforce le contrôle de e5.'],
      ['7.c3: completa la «pirámide» de peones c3–d4–e3 y protege d4. Después Bd3, Qe2 y un avance con e4 o la idea Ne5.', '7.c3: vervollständigt die Bauern-„Pyramide“ c3–d4–e3 und schützt d4. Danach Bd3, Qe2 und ein Vorstoß mit e4 oder die Idee Ne5.', '7.c3 : complète la « pyramide » de pions c3–d4–e3 et protège d4. Ensuite Bd3, Qe2 et une avancée avec e4 ou l’idée Ne5.'],
    ],
    t: [],
    d: [
      { n: ['Las negras juegan ...c5 y ...Qb6', 'Schwarz spielt ...c5 und ...Qb6', 'Les Noirs jouent ...c5 et ...Qb6'], x: ['La dama negra ataca b2: responde Qb3 (o Qc1) y no pierdas el peón. Si las negras cambian damas con ...c4, tienen peones doblados en b6 y b7 pero a cambio la columna a abierta: la posición es equilibrada.', 'Schwarz’ Dame greift b2 an: Antworte Qb3 (oder Qc1) und verliere den Bauern nicht. Tauscht Schwarz mit ...c4 die Damen, hat er Doppelbauern auf b6 und b7, dafür aber die offene a-Linie: Die Stellung ist ausgeglichen.', 'La dame noire attaque b2 : réponds Qb3 (ou Qc1) et ne perds pas le pion. Si les Noirs échangent les dames par ...c4, ils ont des pions doublés en b6 et b7 mais en échange la colonne a ouverte : la position est équilibrée.'] },
    ],
  },
  'King\'s Indian Defense': {
    s: [
      ['2...g6 y 3...Bg7: las negras fianchettan el alfil de rey y no ocupan el centro. Dejan que las blancas lo construyan para atacarlo después.', '2...g6 und 3...Bg7: Schwarz fianchettiert den Königsläufer und besetzt das Zentrum nicht. Er lässt Weiß es aufbauen und greift es später an.', '2...g6 et 3...Bg7 : les Noirs fianchettent le fou roi et n’occupent pas le centre. Ils laissent les Blancs le construire pour l’attaquer ensuite.'],
      ['4.e4: las blancas construyen el gran centro (c4, d4, e4). Es el desafío que las negras aceptan a propósito.', '4.e4: Weiß baut das große Zentrum auf (c4, d4, e4). Das ist die Herausforderung, die Schwarz absichtlich annimmt.', '4.e4 : les Blancs bâtissent le grand centre (c4, d4, e4). C’est le défi que les Noirs acceptent exprès.'],
      ['6...e5: ataca d4 con el peón, la ruptura central típica. Si las blancas juegan d5, el centro se cierra.', '6...e5: greift d4 mit dem Bauern an, der typische zentrale Durchbruch. Spielt Weiß d5, schließt sich das Zentrum.', '6...e5 : attaque d4 avec le pion, la rupture centrale typique. Si les Blancs jouent d5, le centre se ferme.'],
      ['8.d5: las blancas cierran el centro. Ahora atacan en el flanco de dama con c5 y las negras en el de rey con ...f5 y ...g5.', '8.d5: Weiß schließt das Zentrum. Nun greift Weiß am Damenflügel mit c5 an, Schwarz am Königsflügel mit ...f5 und ...g5.', '8.d5 : les Blancs ferment le centre. Ils attaquent maintenant à l’aile dame par c5, les Noirs à l’aile roi par ...f5 et ...g5.'],
      ['8...Ne7: prepara ...Nd7 y ...f5. Una carrera de ataques: gana quien sea más rápido, así que no pierdas tiempo.', '8...Ne7: bereitet ...Nd7 und ...f5 vor. Ein Angriffswettlauf: Wer schneller ist, gewinnt, also verliere keine Zeit.', '8...Ne7 : prépare ...Nd7 et ...f5. Une course d’attaques : le plus rapide gagne, ne perds donc pas de temps.'],
    ],
    t: [],
    d: [
      { n: ['Las blancas juegan 3.g3 (Fianchetto)', 'Weiß spielt 3.g3 (Fianchetto)', 'Les Blancs jouent 3.g3 (Fianchetto)'], x: ['En la línea del fianchetto el juego es más lento y menos táctico. Las negras mantienen el mismo plan: ...d6, ...Nbd7 y ...e5, sin prisa.', 'In der Fianchetto-Variante ist das Spiel langsamer und weniger taktisch. Schwarz behält denselben Plan bei: ...d6, ...Nbd7 und ...e5, ohne Eile.', 'Dans la ligne du fianchetto, le jeu est plus lent et moins tactique. Les Noirs gardent le même plan : ...d6, ...Nbd7 et ...e5, sans hâte.'] },
    ],
  },
  'Scotch Game': {
    s: [
      ['3.d4: las blancas disputan el centro enseguida. Si las negras toman, el caballo recaptura y se vuelve central.', '3.d4: Weiß fordert das Zentrum sofort heraus. Nimmt Schwarz, schlägt der Springer zurück und wird zentral.', '3.d4 : les Blancs contestent le centre aussitôt. Si les Noirs prennent, le cavalier reprend et devient central.'],
      ['4.Nxd4: caballo en el centro y más espacio. Las blancas abren el juego estando ya mejor desarrolladas.', '4.Nxd4: zentraler Springer und mehr Raum. Weiß öffnet das Spiel, wenn er bereits besser entwickelt ist.', '4.Nxd4 : cavalier au centre et plus d’espace. Les Blancs ouvrent le jeu alors qu’ils sont déjà mieux développés.'],
      ['4...Bc5: el alfil ataca el caballo y presiona el centro: las blancas deben defenderlo.', '4...Bc5: Der Läufer greift den Springer an und drückt auf das Zentrum: Weiß muss ihn decken.', '4...Bc5 : le fou attaque le cavalier et presse le centre : les Blancs doivent le défendre.'],
      ['5.Be3: defiende el caballo y desarrolla; las negras suelen responder ...Qf6 para atacar d4 y c3.', '5.Be3: deckt den Springer und entwickelt; Schwarz antwortet oft mit ...Qf6, um d4 und c3 anzugreifen.', '5.Be3 : défend le cavalier et développe ; les Noirs répondent souvent ...Qf6 pour attaquer d4 et c3.'],
      ['6.c3: defiende d4 y prepara Bc4 y O-O. Las blancas tienen el espacio, las negras un juego fácil y activo.', '6.c3: deckt d4 und bereitet Bc4 und O-O vor. Weiß hat den Raum, Schwarz leichtes, aktives Spiel.', '6.c3 : défend d4 et prépare Bc4 et O-O. Les Blancs ont l’espace, les Noirs un jeu facile et actif.'],
    ],
    t: [],
    d: [
      { n: ['Las negras juegan 4...Nf6 (Mieses)', 'Schwarz spielt 4...Nf6 (Mieses)', 'Les Noirs jouent 4...Nf6 (Mieses)'], x: ['En la variante Mieses las negras tienen peones c doblados pero también actividad: tras 8.c4 Ba6 las blancas no pueden enrocar fácilmente. Juego abierto y táctico.', 'In der Mieses-Variante hat Schwarz Doppelbauern auf der c-Linie, aber auch Aktivität: Nach 8.c4 Ba6 kann Weiß nicht leicht rochieren. Offenes, taktisches Spiel.', 'Dans la variante Mieses, les Noirs ont des pions c doublés mais aussi de l’activité : après 8.c4 Ba6, les Blancs ne peuvent pas roquer facilement. Jeu ouvert et tactique.'] },
    ],
  },
  'Vienna Game': {
    s: [
      ['2.Nc3: desarrolla y mantiene abierta la elección entre f4 (el gambito) y Bc4/g3 (juego tranquilo) sin comprometer aún el caballo de rey.', '2.Nc3: entwickelt und lässt die Wahl zwischen f4 (das Gambit) und Bc4/g3 (ruhiges Spiel) offen, ohne den Königsspringer schon festzulegen.', '2.Nc3 : développe et laisse ouvert le choix entre f4 (le gambit) et Bc4/g3 (jeu tranquille) sans engager encore le cavalier roi.'],
      ['3.f4: el Gambito Vienés. Las blancas abren la columna f y apuntan a un centro con e4 y d4.', '3.f4: das Wiener Gambit. Weiß öffnet die f-Linie und strebt ein Zentrum mit e4 und d4 an.', '3.f4 : le Gambit viennois. Les Blancs ouvrent la colonne f et visent un centre avec e4 et d4.'],
      ['3...d5: la respuesta clásica: las negras contraatacan enseguida en el centro en lugar de defenderse.', '3...d5: die klassische Antwort: Schwarz greift sofort im Zentrum an, statt sich zu verteidigen.', '3...d5 : la réponse classique : les Noirs contre-attaquent aussitôt au centre au lieu de se défendre.'],
      ['4...Nxe4: las negras recuperan el peón y llevan el caballo al centro. Las blancas han gastado un tiempo y debilitado el rey.', '4...Nxe4: Schwarz holt den Bauern zurück und bringt den Springer ins Zentrum. Weiß hat ein Tempo verbraucht und den König geschwächt.', '4...Nxe4 : les Noirs regagnent le pion et amènent le cavalier au centre. Les Blancs ont dépensé un temps et affaibli le roi.'],
      ['6.d4: las blancas toman el centro; las negras enrocan y siguen con ...f5 para apoyar el caballo avanzado.', '6.d4: Weiß nimmt das Zentrum; Schwarz rochiert und folgt mit ...f5, um den vorgerückten Springer zu stützen.', '6.d4 : les Blancs prennent le centre ; les Noirs roquent et poursuivent par ...f5 pour soutenir le cavalier avancé.'],
    ],
    t: [], d: [],
  },
  'Petrov\'s Defense': {
    s: [
      ['2...Nf6: en lugar de defender e5 las negras contraatacan e4. Una defensa sólida que lleva a posiciones simétricas.', '2...Nf6: Statt e5 zu decken, greift Schwarz e4 an. Eine solide Verteidigung, die zu symmetrischen Stellungen führt.', '2...Nf6 : au lieu de défendre e5, les Noirs contre-attaquent e4. Une défense solide qui mène à des positions symétriques.'],
      ['3.Nxe5: las blancas toman el peón. Las negras no deben recapturar enseguida en e4 (mira la trampa): primero ...d6.', '3.Nxe5: Weiß nimmt den Bauern. Schwarz darf nicht sofort auf e4 zurücknehmen (siehe die Falle): zuerst ...d6.', '3.Nxe5 : les Blancs prennent le pion. Les Noirs ne doivent pas reprendre aussitôt en e4 (vois le piège) : d’abord ...d6.'],
      ['3...d6: las negras expulsan el caballo y preparan la recaptura en e4.', '3...d6: Schwarz vertreibt den Springer und bereitet die Rückeroberung auf e4 vor.', '3...d6 : les Noirs chassent le cavalier et préparent la reprise en e4.'],
      ['4...Nxe4: el material está igualado y la posición es simétrica; las blancas tienen una pequeña ventaja de desarrollo.', '4...Nxe4: Das Material ist ausgeglichen und die Stellung symmetrisch; Weiß hat einen kleinen Entwicklungsvorsprung.', '4...Nxe4 : le matériel est égal et la position symétrique ; les Blancs ont une petite avance de développement.'],
      ['5...d5: las negras toman el centro. Tras 6.Bd3 Be7 7.O-O Nc6 el juego es equilibrado y sólido.', '5...d5: Schwarz nimmt das Zentrum. Nach 6.Bd3 Be7 7.O-O Nc6 ist das Spiel ausgeglichen und solide.', '5...d5 : les Noirs prennent le centre. Après 6.Bd3 Be7 7.O-O Nc6, le jeu est équilibré et solide.'],
    ],
    t: [
      { n: ['Trampa de la dama en e7', 'Damenfalle auf e7', 'Piège de la dame en e7'], x: ['Si las negras recapturan enseguida 3...Nxe4? las blancas juegan 4.Qe2! La dama ataca el caballo: tras 4...Nf6?? 5.Nc6+ descubre jaque y gana la dama. Las negras tendrían que jugar 4...Qe7 y aceptar una posición peor: por eso 3...d6 va primero.', 'Nimmt Schwarz sofort mit 3...Nxe4? zurück, spielt Weiß 4.Qe2! Die Dame greift den Springer an: Nach 4...Nf6?? 5.Nc6+ folgt Abzugsschach mit Damengewinn. Schwarz müsste 4...Qe7 spielen und eine schlechtere Stellung hinnehmen: Deshalb kommt 3...d6 zuerst.', 'Si les Noirs reprennent aussitôt 3...Nxe4?, les Blancs jouent 4.Qe2! La dame attaque le cavalier : après 4...Nf6?? 5.Nc6+ découvre l’échec et gagne la dame. Les Noirs devraient jouer 4...Qe7 et accepter une position moins bonne : c’est pourquoi 3...d6 vient d’abord.'] },
    ],
    d: [],
  },
  'Nimzo-Indian Defense': {
    s: [
      ['3...Bb4: clava el caballo de c3, que defiende e4, y se prepara para controlar el centro con piezas. Es la jugada que define la Nimzo-India.', '3...Bb4: fesselt den Springer auf c3, der e4 deckt, und bereitet vor, das Zentrum mit Figuren zu kontrollieren. Der Zug, der die Nimzo-Indische definiert.', '3...Bb4 : cloue le cavalier c3, qui défend e4, et se prépare à contrôler le centre avec des pièces. C’est le coup qui définit la Nimzo-indienne.'],
      ['4.e3 (Rubinstein): la elección sólida de las blancas: siguen Bd3 y Nf3 sin decidir todavía si aceptar los peones doblados.', '4.e3 (Rubinstein): die solide Wahl von Weiß: Bd3 und Nf3 folgen, ohne schon zu entscheiden, ob er Doppelbauern akzeptiert.', '4.e3 (Rubinstein) : le choix solide des Blancs : Bd3 et Nf3 suivent sans décider encore d’accepter les pions doublés.'],
      ['8...Bxc3: las negras ceden el alfil para dañar la estructura: tras bxc3 las blancas tienen peones c doblados.', '8...Bxc3: Schwarz gibt den Läufer ab, um die Struktur zu beschädigen: Nach bxc3 hat Weiß Doppelbauern auf der c-Linie.', '8...Bxc3 : les Noirs cèdent le fou pour abîmer la structure : après bxc3, les Blancs ont des pions c doublés.'],
      ['9.bxc3: las blancas tienen la pareja de alfiles y un centro móvil (c3, e3, d4), pero peones débiles que cuidar.', '9.bxc3: Weiß hat das Läuferpaar und ein bewegliches Zentrum (c3, e3, d4), aber schwache Bauern zu hüten.', '9.bxc3 : les Blancs ont la paire de fous et un centre mobile (c3, e3, d4), mais des pions faibles à surveiller.'],
    ],
    t: [], d: [],
  },
  'Grünfeld Defense': {
    s: [
      ['3...d5: la jugada que define la Grünfeld. Las negras no ocupan el centro, sino que lo desafían enseguida con piezas y ...Nxd5.', '3...d5: der Zug, der die Grünfeld definiert. Schwarz besetzt das Zentrum nicht, sondern fordert es sofort mit Figuren und ...Nxd5 heraus.', '3...d5 : le coup qui définit la Grünfeld. Les Noirs n’occupent pas le centre mais le défient aussitôt avec des pièces et ...Nxd5.'],
      ['5.e4: las blancas construyen un gran centro (c3, d4, e4) con tempo sobre el caballo de d5. Parece muy fuerte, pero se convierte en un blanco.', '5.e4: Weiß baut ein großes Zentrum (c3, d4, e4) mit Tempo gegen den Springer auf d5. Es wirkt sehr stark, wird aber zum Angriffsziel.', '5.e4 : les Blancs bâtissent un grand centre (c3, d4, e4) avec gain de temps sur le cavalier d5. Il paraît très fort mais devient une cible.'],
      ['6...Bg7: el alfil presiona por la diagonal larga hacia el centro y la torre de a1; todo el juego negro apunta a d4.', '6...Bg7: Der Läufer drückt auf der langen Diagonale Richtung Zentrum und den Turm auf a1; das ganze schwarze Spiel zielt auf d4.', '6...Bg7 : le fou presse sur la grande diagonale vers le centre et la tour a1 ; tout le jeu noir vise d4.'],
      ['7...c5: golpea la base del centro. Si las blancas no pueden mantenerlo, las piezas negras toman el mando.', '7...c5: greift die Basis des Zentrums an. Kann Weiß es nicht halten, übernehmen die schwarzen Figuren das Kommando.', '7...c5 : frappe la base du centre. Si les Blancs ne peuvent pas le maintenir, les pièces noires prennent le dessus.'],
    ],
    t: [], d: [],
  },
  'English Opening': {
    s: [
      ['1.c4: las blancas controlan d5 desde el flanco sin ocupar el centro. A menudo se convierte en una «Siciliana con los colores cambiados», con las blancas jugando con el tiempo de más.', '1.c4: Weiß kontrolliert d5 von der Flanke aus, ohne das Zentrum zu besetzen. Oft wird daraus eine „Sizilianisch mit vertauschten Farben“, in der Weiß mit dem Mehrtempo spielt.', '1.c4 : les Blancs contrôlent d5 depuis le flanc sans occuper le centre. Cela devient souvent une « Sicilienne avec les couleurs inversées », les Blancs jouant avec le temps en plus.'],
      ['4.g3: el fianchetto: el alfil de g2 presiona por la diagonal larga y controla d5. Es el esquema clásico de la Inglesa.', '4.g3: das Fianchetto: Der Läufer auf g2 drückt auf der langen Diagonale und kontrolliert d5. Das klassische Schema der Englischen.', '4.g3 : le fianchetto : le fou g2 presse sur la grande diagonale et contrôle d5. C’est la mise en place classique de l’Anglaise.'],
      ['5.cxd5: las blancas abren la columna c y ganan espacio en el flanco de dama.', '5.cxd5: Weiß öffnet die c-Linie und gewinnt Raum am Damenflügel.', '5.cxd5 : les Blancs ouvrent la colonne c et gagnent de l’espace à l’aile dame.'],
      ['6...Nb6: el caballo se retira y mantiene d5 bajo control: la partida sigue equilibrada y estratégica.', '6...Nb6: Der Springer zieht sich zurück und hält d5 unter Kontrolle: Die Partie bleibt ausgeglichen und strategisch.', '6...Nb6 : le cavalier se retire et garde d5 sous contrôle : la partie reste équilibrée et stratégique.'],
    ],
    t: [], d: [],
  },
  'Pirc Defense': {
    s: [
      ['1...d6: las negras esperan y dejan el centro a las blancas, que atacarán después con ...c5 o ...e5. Una defensa flexible.', '1...d6: Schwarz wartet und überlässt Weiß das Zentrum, das er später mit ...c5 oder ...e5 angreifen wird. Eine flexible Verteidigung.', '1...d6 : les Noirs attendent et laissent le centre aux Blancs, qu’ils attaqueront plus tard par ...c5 ou ...e5. Une défense souple.'],
      ['3...g6: prepara el fianchetto: el alfil de g7 atacará el centro blanco.', '3...g6: bereitet das Fianchetto vor: Der Läufer auf g7 wird das weiße Zentrum angreifen.', '3...g6 : prépare le fianchetto : le fou g7 attaquera le centre blanc.'],
      ['4.f4: el Ataque Austríaco: las blancas toman mucho espacio y amenazan e5. Las negras deben reaccionar con ...c5 o ...Nc6 en el momento justo.', '4.f4: der Österreichische Angriff: Weiß nimmt viel Raum und droht e5. Schwarz muss im richtigen Moment mit ...c5 oder ...Nc6 reagieren.', '4.f4 : l’Attaque autrichienne : les Blancs prennent beaucoup d’espace et menacent e5. Les Noirs doivent réagir par ...c5 ou ...Nc6 au bon moment.'],
      ['5...O-O: las negras enrocan pronto, a salvo, y solo después disputan el centro.', '5...O-O: Schwarz rochiert früh in Sicherheit und bekämpft erst danach das Zentrum.', '5...O-O : les Noirs roquent tôt, en sécurité, et ne contestent le centre qu’ensuite.'],
    ],
    t: [], d: [],
  },
  'Dutch Defense': {
    s: [
      ['1...f5: las negras controlan e4 y buscan juego de ataque en el flanco de rey. Sin embargo, la jugada debilita el rey y la diagonal e8–h5.', '1...f5: Schwarz kontrolliert e4 und sucht Angriffsspiel am Königsflügel. Der Zug schwächt jedoch den König und die Diagonale e8–h5.', '1...f5 : les Noirs contrôlent e4 et cherchent un jeu d’attaque à l’aile roi. Le coup affaiblit toutefois le roi et la diagonale e8–h5.'],
      ['3...g6 (Leningrado): el alfil de g7 controla la diagonal y el rey está más seguro tras enrocar.', '3...g6 (Leningrader): Der Läufer auf g7 kontrolliert die Diagonale und der König ist nach der Rochade sicherer.', '3...g6 (Leningrad) : le fou g7 contrôle la diagonale et le roi est plus en sécurité après le roque.'],
      ['6...d6: prepara ...Qe8 y ...e5, la ruptura central que libera el juego.', '6...d6: bereitet ...Qe8 und ...e5 vor, den zentralen Durchbruch, der das Spiel befreit.', '6...d6 : prépare ...Qe8 et ...e5, la rupture centrale qui libère le jeu.'],
      ['7...Qe8: la dama se dirige hacia h5 o g6 y prepara el ataque en el flanco de rey junto con ...Nc6/...Na6 y ...e5.', '7...Qe8: Die Dame zieht Richtung h5 oder g6 und bereitet zusammen mit ...Nc6/...Na6 und ...e5 den Angriff am Königsflügel vor.', '7...Qe8 : la dame se dirige vers h5 ou g6 et prépare l’attaque à l’aile roi avec ...Nc6/...Na6 et ...e5.'],
    ],
    t: [], d: [],
  },
  'Semi-Slav Defense': {
    s: [
      ['4...e6: la Semieslava: una estructura muy sólida, pero el alfil de casillas blancas (c8) queda encerrado: lo liberarán con ...dxc4 y ...b5.', '4...e6: die Halbslawische: eine sehr solide Struktur, doch der weißfeldrige Läufer (c8) bleibt eingesperrt: Schwarz befreit ihn mit ...dxc4 und ...b5.', '4...e6 : la Semi-Slave : une structure très solide, mais le fou des cases blanches (c8) reste enfermé : les Noirs le libéreront par ...dxc4 et ...b5.'],
      ['6.Bd3: amenaza tomar en c4 en cuanto las negras muevan el peón.', '6.Bd3: droht, auf c4 zu nehmen, sobald Schwarz den Bauern zieht.', '6.Bd3 : menace de prendre en c4 dès que les Noirs jouent le pion.'],
      ['6...dxc4: las negras toman y ganan un tiempo sobre el alfil, que debe recapturar.', '6...dxc4: Schwarz nimmt und gewinnt ein Tempo gegen den Läufer, der zurücknehmen muss.', '6...dxc4 : les Noirs prennent et gagnent un temps sur le fou, qui doit reprendre.'],
      ['7...b5: la Meran: las negras defienden el peón extra y ganan espacio en el flanco de dama, pero aflojan su estructura.', '7...b5: die Meran: Schwarz deckt den Mehrbauern und gewinnt Raum am Damenflügel, lockert aber seine Struktur.', '7...b5 : la Meran : les Noirs défendent le pion de plus et gagnent de l’espace à l’aile dame, mais relâchent leur structure.'],
    ],
    t: [], d: [],
  },
  'Catalan Opening': {
    s: [
      ['3.g3: el fianchetto del alfil de rey: la jugada que define la Catalana.', '3.g3: das Fianchetto des Königsläufers: der Zug, der das Katalanische definiert.', '3.g3 : le fianchetto du fou roi : le coup qui définit la Catalane.'],
      ['4.Bg2: el alfil presiona por la diagonal larga contra d5 y b7: juego de presión, no de ataque rápido.', '4.Bg2: Der Läufer drückt auf der langen Diagonale gegen d5 und b7: Druckspiel, kein schneller Angriff.', '4.Bg2 : le fou presse sur la grande diagonale contre d5 et b7 : jeu de pression, pas d’attaque rapide.'],
      ['6...dxc4: las negras toman el peón (Catalana abierta). Las blancas lo recuperan pronto, con Qc2 o Qa4, y mantienen la presión.', '6...dxc4: Schwarz nimmt den Bauern (Offenes Katalanisch). Weiß gewinnt ihn bald mit Qc2 oder Qa4 zurück und behält den Druck.', '6...dxc4 : les Noirs prennent le pion (Catalane ouverte). Les Blancs le regagnent vite, par Qc2 ou Qa4, et gardent la pression.'],
      ['7.Qc2: ataca el peón c4 y prepara Qxc4: las negras deben defenderlo con ...a6 y ...b5 o devolverlo.', '7.Qc2: greift den c4-Bauern an und bereitet Qxc4 vor: Schwarz muss ihn mit ...a6 und ...b5 decken oder zurückgeben.', '7.Qc2 : attaque le pion c4 et prépare Qxc4 : les Noirs doivent le défendre par ...a6 et ...b5 ou le rendre.'],
    ],
    t: [], d: [],
  },
  'Bishop\'s Opening': {
    s: [
      ['2.Bc4: el alfil apunta a f7 como en la Italiana, pero el caballo de rey queda libre: las blancas pueden transponer a la Italiana, la Vienesa o el Gambito de Rey.', '2.Bc4: Der Läufer zielt wie im Italienischen auf f7, doch der Königsspringer bleibt frei: Weiß kann ins Italienische, Wiener oder Königsgambit überleiten.', '2.Bc4 : le fou vise f7 comme dans l’Italienne, mais le cavalier roi reste libre : les Blancs peuvent transposer en Italienne, Viennoise ou Gambit du roi.'],
      ['3.d3: una jugada sólida: defiende e4 y prepara Nf3 y O-O sin prisa.', '3.d3: ein solider Zug: Er deckt e4 und bereitet Nf3 und O-O ohne Eile vor.', '3.d3 : un coup solide : il défend e4 et prépare Nf3 et O-O sans hâte.'],
      ['4...d5: las negras disputan el centro enseguida. Las blancas no deben ceder la pareja de alfiles demasiado pronto.', '4...d5: Schwarz greift das Zentrum sofort an. Weiß sollte das Läuferpaar nicht zu früh abgeben.', '4...d5 : les Noirs contestent le centre aussitôt. Les Blancs ne doivent pas céder la paire de fous trop tôt.'],
      ['5.Bb3: el alfil se retira pero sigue en la diagonal a2–g8: tras O-O las blancas tienen un juego cómodo.', '5.Bb3: Der Läufer zieht sich zurück, bleibt aber auf der Diagonale a2–g8: Nach O-O hat Weiß ein bequemes Spiel.', '5.Bb3 : le fou se retire mais reste sur la diagonale a2–g8 : après O-O, les Blancs ont un jeu confortable.'],
    ],
    t: [],
    d: [
      { n: ['Las negras juegan 2...Bc5', 'Schwarz spielt 2...Bc5', 'Les Noirs jouent 2...Bc5'], x: ['Si las negras responden 2...Bc5 y luego ...Nc6, se transpone al Giuoco Piano de la Italiana: juega c3, d3 (o d4) y sigue el plan clásico.', 'Antwortet Schwarz 2...Bc5 und danach ...Nc6, geht es ins Giuoco Piano des Italienischen über: Spiele c3, d3 (oder d4) und folge dem klassischen Plan.', 'Si les Noirs répondent 2...Bc5 puis ...Nc6, on transpose dans le Giuoco Piano de l’Italienne : joue c3, d3 (ou d4) et suis le plan classique.'] },
    ],
  },
  'Four Knights Game': {
    s: [
      ['3...Nf6: ambos bandos han desarrollado los caballos antes que los alfiles. Posición simétrica y segura, ideal para aprender el desarrollo.', '3...Nf6: Beide Seiten haben die Springer vor den Läufern entwickelt. Eine symmetrische, sichere Stellung, ideal, um die Entwicklung zu lernen.', '3...Nf6 : les deux camps ont développé les cavaliers avant les fous. Position symétrique et sûre, idéale pour apprendre le développement.'],
      ['4.Bb5: la Variante Española: el alfil clava el caballo de c6, que defiende e5.', '4.Bb5: die Spanische Variante: Der Läufer fesselt den Springer auf c6, der e5 deckt.', '4.Bb5 : la variante espagnole : le fou cloue le cavalier c6, qui défend e5.'],
      ['4...Bb4: las negras copian la jugada: ahora también el caballo de c3 está clavado. El juego sigue simétrico.', '4...Bb4: Schwarz kopiert den Zug: Nun ist auch der Springer auf c3 gefesselt. Das Spiel bleibt symmetrisch.', '4...Bb4 : les Noirs copient le coup : maintenant le cavalier c3 est cloué lui aussi. Le jeu reste symétrique.'],
      ['7.Bg5: clava el caballo de f6: las negras suelen responder con ...Bxc3 para doblar los peones blancos.', '7.Bg5: fesselt den Springer auf f6: Schwarz antwortet oft mit ...Bxc3, um Weiß’ Bauern zu verdoppeln.', '7.Bg5 : cloue le cavalier f6 : les Noirs répondent souvent par ...Bxc3 pour doubler les pions blancs.'],
      ['8.bxc3: las blancas tienen peones doblados pero la pareja de alfiles y la columna b abierta: las posibilidades son iguales.', '8.bxc3: Weiß hat Doppelbauern, aber das Läuferpaar und die offene b-Linie: Die Chancen sind ausgeglichen.', '8.bxc3 : les Blancs ont des pions doublés mais la paire de fous et la colonne b ouverte : les chances sont égales.'],
    ],
    t: [],
    d: [
      { n: ['Las blancas juegan 4.d4 (Cuatro Caballos Escocesa)', 'Weiß spielt 4.d4 (Schottische Vierspringer)', 'Les Blancs jouent 4.d4 (Quatre Cavaliers écossaise)'], x: ['En la Cuatro Caballos Escocesa el juego se abre enseguida: tras 4.d4 exd4 5.Nxd4 las negras responden ...Bb4, y tras los cambios en c6 tienen peones doblados pero buen juego con ...d5.', 'In der Schottischen Vierspringer-Partie öffnet sich das Spiel sofort: Nach 4.d4 exd4 5.Nxd4 antwortet Schwarz ...Bb4, und nach dem Tausch auf c6 hat er Doppelbauern, aber gutes Spiel mit ...d5.', 'Dans les Quatre Cavaliers écossaise, le jeu s’ouvre aussitôt : après 4.d4 exd4 5.Nxd4, les Noirs répondent ...Bb4, et après les échanges en c6, ils ont des pions doublés mais un bon jeu avec ...d5.'] },
    ],
  },
  'Alekhine Defense': {
    s: [
      ['1...Nf6: las negras atacan e4 enseguida e invitan a las blancas a empujar e5: una defensa «hipermoderna».', '1...Nf6: Schwarz greift e4 sofort an und lädt Weiß ein, e5 vorzustoßen: eine „hypermoderne“ Verteidigung.', '1...Nf6 : les Noirs attaquent e4 aussitôt et invitent les Blancs à pousser e5 : une défense « hypermoderne ».'],
      ['2.e5: las blancas ganan espacio con tempo sobre el caballo.', '2.e5: Weiß gewinnt Raum mit Tempo gegen den Springer.', '2.e5 : les Blancs gagnent de l’espace avec gain de temps sur le cavalier.'],
      ['2...Nd5: el caballo va al centro. Las blancas seguirán con c4 para expulsarlo y ganar aún más espacio.', '2...Nd5: Der Springer geht ins Zentrum. Weiß wird mit c4 fortfahren, um ihn zu vertreiben und noch mehr Raum zu gewinnen.', '2...Nd5 : le cavalier va au centre. Les Blancs continueront par c4 pour le chasser et gagner encore plus d’espace.'],
      ['3...d6: tras 3.d4 las negras atacan la punta de la cadena (e5). Los peones avanzados blancos son fuertes pero también blancos.', '3...d6: Nach 3.d4 greift Schwarz die Spitze der Kette (e5) an. Die vorgerückten weißen Bauern sind stark, aber auch Angriffsziele.', '3...d6 : après 3.d4, les Noirs attaquent la pointe de la chaîne (e5). Les pions blancs avancés sont forts mais aussi des cibles.'],
      ['4...Bg4: el alfil se desarrolla fuera de la cadena de peones y presiona el caballo que defiende el centro.', '4...Bg4: Der Läufer entwickelt sich außerhalb der Bauernkette und drückt auf den Springer, der das Zentrum deckt.', '4...Bg4 : le fou se développe hors de la chaîne de pions et presse le cavalier qui défend le centre.'],
    ],
    t: [],
    d: [
      { n: ['Ataque de los Cuatro Peones (c4 y f4)', 'Vierbauernangriff (c4 und f4)', 'Attaque des quatre pions (c4 et f4)'], x: ['Con cuatro peones avanzados (c4, d4, e5, f4) las blancas tienen un gran centro pero deben defenderlo bien. Las negras lo golpean con ...dxe5, ...Nc6 y ...Bf5, contando con errores de desarrollo de las blancas.', 'Mit vier vorgerückten Bauern (c4, d4, e5, f4) hat Weiß ein großes Zentrum, muss es aber gut verteidigen. Schwarz greift es mit ...dxe5, ...Nc6 und ...Bf5 an und rechnet mit Entwicklungsfehlern von Weiß.', 'Avec quatre pions avancés (c4, d4, e5, f4), les Blancs ont un grand centre mais doivent bien le défendre. Les Noirs le frappent par ...dxe5, ...Nc6 et ...Bf5, comptant sur les erreurs de développement des Blancs.'] },
    ],
  },
  'Benoni Defense': {
    s: [
      ['2...c5: las negras desafían el peón d4 enseguida. Si las blancas avanzan d5 se obtiene una estructura desequilibrada y juego dinámico.', '2...c5: Schwarz fordert den d4-Bauern sofort heraus. Rückt Weiß mit d5 vor, entstehen eine unausgeglichene Struktur und dynamisches Spiel.', '2...c5 : les Noirs défient aussitôt le pion d4. Si les Blancs avancent d5, on obtient une structure déséquilibrée et un jeu dynamique.'],
      ['3.d5: las blancas ganan espacio y cierran el centro: el peón negro c5 ya no puede capturar en d4, y la estructura se vuelve asimétrica.', '3.d5: Weiß gewinnt Raum und schließt das Zentrum: Schwarz’ c5-Bauer kann nicht mehr auf d4 schlagen, und die Struktur wird asymmetrisch.', '3.d5 : les Blancs gagnent de l’espace et ferment le centre : le pion noir c5 ne peut plus prendre en d4, et la structure devient asymétrique.'],
      ['5.cxd5: las blancas tienen un peón avanzado en d5 y jugarán e4 para construir el centro; las negras tienen mayoría de peones en el flanco de dama (a, b, c).', '5.cxd5: Weiß hat einen vorgerückten Bauern auf d5 und wird e4 spielen, um das Zentrum aufzubauen; Schwarz hat eine Bauernmehrheit am Damenflügel (a, b, c).', '5.cxd5 : les Blancs ont un pion avancé en d5 et joueront e4 pour bâtir le centre ; les Noirs ont une majorité de pions à l’aile dame (a, b, c).'],
      ['6.e4: las blancas toman el centro. Las negras aún tienen la columna e semiabierta y la actividad del alfil de g7.', '6.e4: Weiß nimmt das Zentrum. Schwarz hat noch die halboffene e-Linie und die Aktivität des Läufers auf g7.', '6.e4 : les Blancs prennent le centre. Les Noirs ont encore la colonne e semi-ouverte et l’activité du fou g7.'],
      ['7...Bg7: el alfil toma la diagonal larga; el plan negro es ...b5, ...Re8 y contrajuego en el flanco de dama.', '7...Bg7: Der Läufer nimmt die lange Diagonale; Schwarz’ Plan ist ...b5, ...Re8 und Gegenspiel am Damenflügel.', '7...Bg7 : le fou prend la grande diagonale ; le plan noir est ...b5, ...Re8 et un contre-jeu à l’aile dame.'],
    ],
    t: [], d: [],
  },
  'Queen\'s Indian Defense': {
    s: [
      ['3...b6: prepara el fianchetto del alfil de dama, que controlará e4 y la diagonal larga a8–h1.', '3...b6: bereitet das Fianchetto des Damenläufers vor, der e4 und die lange Diagonale a8–h1 kontrollieren wird.', '3...b6 : prépare le fianchetto du fou dame, qui contrôlera e4 et la grande diagonale a8–h1.'],
      ['4.g3: las blancas responden con su propio fianchetto: el alfil de g2 quiere neutralizar el alfil negro de b7.', '4.g3: Weiß antwortet mit eigenem Fianchetto: Der Läufer auf g2 will Schwarz’ Läufer auf b7 neutralisieren.', '4.g3 : les Blancs répondent par leur propre fianchetto : le fou g2 veut neutraliser le fou noir b7.'],
      ['7...Ne4: el caballo va a e4 para cambiar piezas y aliviar la posición, controlando el centro con poco espacio.', '7...Ne4: Der Springer geht nach e4, um Figuren zu tauschen und die Stellung zu entlasten, und kontrolliert das Zentrum mit wenig Raum.', '7...Ne4 : le cavalier va en e4 pour échanger des pièces et alléger la position, contrôlant le centre avec peu d’espace.'],
      ['9...c5: las negras liberan el juego y golpean el centro. Posición equilibrada, estratégica y con pocos riesgos tácticos.', '9...c5: Schwarz befreit das Spiel und greift das Zentrum an. Ausgeglichene, strategische Stellung mit wenigen taktischen Risiken.', '9...c5 : les Noirs libèrent le jeu et frappent le centre. Position équilibrée, stratégique, avec peu de risques tactiques.'],
    ],
    t: [], d: [],
  },
  'Réti Opening': {
    s: [
      ['1.Nf3: una jugada flexible: mantiene abiertos muchos caminos (Réti, Inglesa, India de Rey invertida) y no compromete los peones centrales.', '1.Nf3: ein flexibler Zug: Er hält viele Wege offen (Réti, Englisch, umgekehrtes Königsindisch) und legt die Zentrumsbauern nicht fest.', '1.Nf3 : un coup souple : il garde de nombreuses voies ouvertes (Réti, Anglaise, Est-indienne inversée) et n’engage pas les pions centraux.'],
      ['2.c4: ataca d5 desde el flanco, como en el Gambito de Dama, pero sin haber jugado d4.', '2.c4: greift d5 von der Flanke an, wie im Damengambit, aber ohne d4 gespielt zu haben.', '2.c4 : attaque d5 depuis le flanc, comme dans le Gambit dame, mais sans avoir joué d4.'],
      ['3.g3: el fianchetto: el alfil de g2 presiona por la diagonal larga contra el centro negro.', '3.g3: das Fianchetto: Der Läufer auf g2 drückt auf der langen Diagonale gegen Schwarz’ Zentrum.', '3.g3 : le fianchetto : le fou g2 presse sur la grande diagonale contre le centre noir.'],
      ['6.b3: el segundo alfil se prepara para ir a b2: ambos alfiles presionan por las diagonales largas y las blancas deciden después cómo abrir el centro.', '6.b3: Der zweite Läufer bereitet sich auf b2 vor: Beide Läufer drücken auf den langen Diagonalen, und Weiß entscheidet später, wie er das Zentrum öffnet.', '6.b3 : le second fou se prépare à aller en b2 : les deux fous pressent sur les grandes diagonales et les Blancs décident ensuite comment ouvrir le centre.'],
    ],
    t: [], d: [],
  },
  'Modern Defense': {
    s: [
      ['1...g6: las negras aplazan cualquier decisión sobre el centro y preparan el fianchetto: la Moderna es flexible y ligera de teoría.', '1...g6: Schwarz verschiebt jede Entscheidung über das Zentrum und bereitet das Fianchetto vor: Die Moderne ist flexibel und theoriearm.', '1...g6 : les Noirs reportent toute décision sur le centre et préparent le fianchetto : la Moderne est souple et légère en théorie.'],
      ['2...Bg7: el alfil golpea d4 por la diagonal larga. Las blancas pueden ocupar el centro con peones: las negras lo atacarán después.', '2...Bg7: Der Läufer greift d4 auf der langen Diagonale an. Weiß darf das Zentrum mit Bauern besetzen: Schwarz greift es später an.', '2...Bg7 : le fou frappe d4 sur la grande diagonale. Les Blancs peuvent occuper le centre avec des pions : les Noirs l’attaqueront plus tard.'],
      ['3...d6: una jugada elástica: las negras pueden quedarse en la Moderna (con ...a6 y ...b5) o transponer a la Pirc con ...Nf6.', '3...d6: ein elastischer Zug: Schwarz kann in der Modernen bleiben (mit ...a6 und ...b5) oder mit ...Nf6 ins Pirc überleiten.', '3...d6 : un coup élastique : les Noirs peuvent rester en Moderne (avec ...a6 et ...b5) ou transposer en Pirc par ...Nf6.'],
      ['4...Nf6: aquí la Moderna se convierte en una Pirc clásica: las negras enrocan y luego golpean el centro con ...c5, ...e5 o ...c6 y ...Qa5.', '4...Nf6: Hier wird die Moderne zu einem klassischen Pirc: Schwarz rochiert und greift dann das Zentrum mit ...c5, ...e5 oder ...c6 und ...Qa5 an.', '4...Nf6 : ici la Moderne devient une Pirc classique : les Noirs roquent puis frappent le centre par ...c5, ...e5 ou ...c6 et ...Qa5.'],
    ],
    t: [], d: [],
  },
  'Bogo-Indian Defense': {
    s: [
      ['3...Bb4+: la Bogo-India: el jaque obliga a las blancas a elegir cómo responder (Bd2, Nbd2 o Nc3).', '3...Bb4+: die Bogo-Indische: Das Schach zwingt Weiß zu wählen, wie er antwortet (Bd2, Nbd2 oder Nc3).', '3...Bb4+ : la Bogo-indienne : l’échec oblige les Blancs à choisir comment répondre (Bd2, Nbd2 ou Nc3).'],
      ['4.Bd2: la respuesta más común: el alfil bloquea el jaque y puede recapturar en c3 sin destrozar los peones.', '4.Bd2: die häufigste Antwort: Der Läufer blockiert das Schach und kann auf c3 zurücknehmen, ohne die Bauern zu zerstören.', '4.Bd2 : la réponse la plus courante : le fou bloque l’échec et peut reprendre en c3 sans ruiner les pions.'],
      ['4...Qe7: la dama defiende el alfil y prepara ...Nc6 y ...Bxc3. Una jugada típica de esta defensa.', '4...Qe7: Die Dame deckt den Läufer und bereitet ...Nc6 und ...Bxc3 vor. Ein typischer Zug dieser Verteidigung.', '4...Qe7 : la dame défend le fou et prépare ...Nc6 et ...Bxc3. Un coup typique de cette défense.'],
      ['7...Ne4: tras cambiar el alfil las negras ponen el caballo en e4 y toman el control del centro. Partida equilibrada.', '7...Ne4: Nach dem Läufertausch stellt Schwarz den Springer auf e4 und übernimmt die Kontrolle über das Zentrum. Ausgeglichene Partie.', '7...Ne4 : après l’échange du fou, les Noirs placent le cavalier en e4 et prennent le contrôle du centre. Partie équilibrée.'],
    ],
    t: [], d: [],
  },
  'King\'s Gambit': {
    s: [
      ['2.f4: el Gambito de Rey: las blancas ofrecen un peón para abrir la columna f y dominar el centro con d4.', '2.f4: das Königsgambit: Weiß bietet einen Bauern an, um die f-Linie zu öffnen und das Zentrum mit d4 zu beherrschen.', '2.f4 : le Gambit du roi : les Blancs offrent un pion pour ouvrir la colonne f et dominer le centre par d4.'],
      ['2...exf4: las negras aceptan el peón. El rey blanco queda debilitado, pero las blancas obtienen desarrollo e iniciativa.', '2...exf4: Schwarz nimmt den Bauern an. Weiß’ König wird geschwächt, doch Weiß erhält Entwicklung und Initiative.', '2...exf4 : les Noirs acceptent le pion. Le roi blanc est affaibli, mais les Blancs obtiennent développement et initiative.'],
      ['3...g5: las negras intentan conservar el peón con una cadena de peones; las blancas responden socavándola.', '3...g5: Schwarz versucht, den Bauern mit einer Bauernkette zu behalten; Weiß antwortet, indem er sie untergräbt.', '3...g5 : les Noirs tentent de garder le pion avec une chaîne de pions ; les Blancs répondent en la sapant.'],
      ['4.h4: ataca la cadena de g5: tras ...g4 el caballo salta a e5 con fuerte iniciativa (Kieseritzky).', '4.h4: greift die Kette auf g5 an: Nach ...g4 springt der Springer nach e5 mit starker Initiative (Kieseritzky).', '4.h4 : attaque la chaîne de g5 : après ...g4, le cavalier saute en e5 avec une forte initiative (Kieseritzky).'],
      ['6...d5: las negras contraatacan en el centro: el juego es muy táctico y las negras no deben aferrarse con demasiado afán al peón de más.', '6...d5: Schwarz greift im Zentrum an: Das Spiel ist sehr taktisch, und Schwarz sollte nicht zu eifrig am Mehrbauern festhalten.', '6...d5 : les Noirs contre-attaquent au centre : le jeu est très tactique et les Noirs ne doivent pas s’accrocher trop avidement au pion de plus.'],
    ],
    t: [],
    d: [
      { n: ['Las negras rehúsan con 2...Bc5', 'Schwarz lehnt mit 2...Bc5 ab', 'Les Noirs refusent par 2...Bc5'], x: ['En la línea rehusada las negras evitan el peón y apuntan a f2. Las blancas desarrollan con Nf3 y c3 y preparan d4 sin dejar el rey en peligro.', 'In der abgelehnten Variante weicht Schwarz dem Bauern aus und zielt auf f2. Weiß entwickelt mit Nf3 und c3 und bereitet d4 vor, ohne den König in Gefahr zu lassen.', 'Dans la ligne refusée, les Noirs évitent le pion et visent f2. Les Blancs développent par Nf3 et c3 et préparent d4 sans laisser le roi en danger.'] },
    ],
  },
  'Philidor Defense': {
    s: [
      ['2...d6: las negras defienden e5 con un peón en lugar de una pieza: sólido, pero deja más espacio a las blancas.', '2...d6: Schwarz deckt e5 mit einem Bauern statt mit einer Figur: solide, überlässt Weiß aber mehr Raum.', '2...d6 : les Noirs défendent e5 avec un pion au lieu d’une pièce : solide, mais cela laisse plus d’espace aux Blancs.'],
      ['3.d4: las blancas disputan el centro. Si las negras toman, las blancas tienen más espacio y desarrollo más rápido.', '3.d4: Weiß greift das Zentrum an. Nimmt Schwarz, hat Weiß mehr Raum und schnellere Entwicklung.', '3.d4 : les Blancs contestent le centre. Si les Noirs prennent, les Blancs ont plus d’espace et un développement plus rapide.'],
      ['4...Nbd7: la Variante Hanham: el caballo defiende e5 sin bloquear el alfil de c8; las negras construyen una posición compacta.', '4...Nbd7: die Hanham-Variante: Der Springer deckt e5, ohne den Läufer auf c8 zu blockieren; Schwarz baut eine kompakte Stellung auf.', '4...Nbd7 : la variante Hanham : le cavalier défend e5 sans bloquer le fou c8 ; les Noirs bâtissent une position compacte.'],
      ['6...O-O: las negras enrocan y esperan el momento de romper con ...exd4 o ...c6 y ...d5.', '6...O-O: Schwarz rochiert und wartet auf den Moment, mit ...exd4 oder ...c6 und ...d5 durchzubrechen.', '6...O-O : les Noirs roquent et attendent le moment de rompre par ...exd4 ou ...c6 et ...d5.'],
    ],
    t: [
      { n: ['Mate de Légal', 'Légals Matt', 'Mat de Légal'], x: ['Contra 2...d6 las blancas pueden jugar 3.Bc4. Si las negras clavan la dama con 3...Bg4 y luego juegan 4...g6?, 5.Nxe5! Bxd1 6.Bxf7+ Ke7 7.Nd5 es mate. Lección: antes de clavar la dama, comprueba qué pasa en e5.', 'Gegen 2...d6 kann Weiß 3.Bc4 spielen. Fesselt Schwarz die Dame mit 3...Bg4 und spielt dann 4...g6?, ist 5.Nxe5! Bxd1 6.Bxf7+ Ke7 7.Nd5 Matt. Lehre: Prüfe vor der Damenfesselung, was auf e5 geschieht.', 'Contre 2...d6, les Blancs peuvent jouer 3.Bc4. Si les Noirs clouent la dame par 3...Bg4 puis jouent 4...g6?, 5.Nxe5! Bxd1 6.Bxf7+ Ke7 7.Nd5 est mat. Leçon : avant de clouer la dame, vérifie ce qui se passe en e5.'] },
    ],
    d: [],
  },
};
