// Genera extension/data/strategy.js: concetti di mediogioco. Posizioni dai diagrammi di Wikipedia (CC BY-SA 4.0); testi nostri, riassunti dalle stesse pagine.
// Le case evidenziate NON sono scritte a mano: le calcola questo script cercando la caratteristica nella posizione (pedone isolato, arretrato, passato,
// colonna aperta, avamposto…); se la caratteristica non c'è, la generazione si ferma. L'esercizio c'è solo dove Stockfish trova un'unica mossa migliore.
// Uso: node scripts/build-strategy.mjs <cartella-cache>
import { chromium } from 'playwright';
import fs from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { Chess } from '../extension/lib/chess.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), dir = process.argv[2] || 'wiki';
const page_ = (title) => { const f = path.join(dir, title + '.txt'); if (!fs.existsSync(f) || fs.statSync(f).size < 500) { fs.mkdirSync(dir, { recursive: true }); fs.writeFileSync(f, execFileSync('curl', ['-sfL', '-A', 'chess-lessons-build/1.0 (open-source project)', `https://en.wikipedia.org/w/index.php?title=${title}&action=raw`], { maxBuffer: 1e8 })); } return fs.readFileSync(f, 'utf8'); };
const rowsToFen = (cells) => { const rows = []; for (let r = 0; r < 8; r++) { let s = '', e = 0; for (let f = 0; f < 8; f++) { const c = (cells[r * 8 + f] || '').trim(); if (!/^[pnbrqk][ld]$/.test(c)) { e++; continue; } if (e) { s += e; e = 0; } s += c[1] === 'l' ? c[0].toUpperCase() : c[0]; } rows.push(s + (e || '')); } return rows.join('/'); };
function boards(w) {
  const out = []; let i = 0;
  while ((i = w.indexOf('{{Chess diagram', i)) >= 0) {
    const k = w.indexOf('}}', i);
    if (w.slice(i, i + 40).includes('\n')) {
      const j = w.indexOf('\n}}', i), body = w.slice(i, j < 0 ? k : j).split('\n').slice(1);
      const rows = body.filter((l) => l.split('|').length >= 9 && l.split('|').slice(1, 9).every((c) => /^\s*([pnbrqk][ld]|x[xo])?\s*$/.test(c)));
      if (rows.length >= 8) out.push(rowsToFen(rows.slice(0, 8).flatMap((l) => l.split('|').slice(1, 9))));
    } else { const cells = w.slice(i + 2, k).split('|').slice(4, 68); if (cells.length >= 64) out.push(rowsToFen(cells)); }
    i = k + 2;
  }
  return out;
}

// ---------- caratteristiche della posizione (calcolate, non scritte a mano) ----------
const F = 'abcdefgh';
const parse = (board) => board.split('/').flatMap((row, i) => { let f = 0; const out = []; for (const ch of row) { if (/\d/.test(ch)) { f += +ch; continue; } out.push({ t: ch.toLowerCase(), c: ch === ch.toUpperCase() ? 'w' : 'b', f, r: 7 - i }); f++; } return out; });
const sq = (p) => F[p.f] + (p.r + 1);
const ahead = (c, a, b) => (c === 'w' ? a > b : a < b);
const pawns = (ps, c) => ps.filter((p) => p.t === 'p' && (!c || p.c === c));
const isolated = (ps) => pawns(ps).filter((p) => !pawns(ps, p.c).some((q) => Math.abs(q.f - p.f) === 1));
const doubled = (ps) => pawns(ps).filter((p) => pawns(ps, p.c).some((q) => q !== p && q.f === p.f));
const passed = (ps) => pawns(ps).filter((p) => !pawns(ps).some((q) => q.c !== p.c && Math.abs(q.f - p.f) <= 1 && ahead(p.c, q.r, p.r)) && !pawns(ps, p.c).some((q) => q.f === p.f && ahead(p.c, q.r, p.r)));
const attacks = (q, f, r) => Math.abs(q.f - f) === 1 && r === q.r + (q.c === 'w' ? 1 : -1);
// arretrato: nessun pedone amico accanto alla sua altezza o dietro, e la casa davanti è controllata da un pedone avversario
const backward = (ps) => pawns(ps).filter((p) => !pawns(ps, p.c).some((q) => Math.abs(q.f - p.f) === 1 && !ahead(p.c, q.r, p.r)) && pawns(ps, p.c).some((q) => Math.abs(q.f - p.f) === 1) && pawns(ps).some((q) => q.c !== p.c && attacks(q, p.f, p.r + (p.c === 'w' ? 1 : -1))));
const fileSquares = (f) => Array.from({ length: 8 }, (_, r) => F[f] + (r + 1));
const openFiles = (ps) => [...F].map((_, f) => f).filter((f) => !pawns(ps).some((p) => p.f === f));
const halfOpen = (ps) => [...F].map((_, f) => f).filter((f) => new Set(pawns(ps).filter((p) => p.f === f).map((p) => p.c)).size === 1 && ['w', 'b'].some((c) => !pawns(ps, c).some((p) => p.f === f)) && !pawns(ps).every((p) => p.f !== f));
const rooks7 = (ps) => ps.filter((p) => p.t === 'r' && p.r === (p.c === 'w' ? 6 : 1));
// avamposto: cavallo difeso da un proprio pedone, che nessun pedone avversario potrà mai attaccare
const outposts = (ps) => ps.filter((p) => p.t === 'n' && pawns(ps, p.c).some((q) => attacks(q, p.f, p.r)) && !pawns(ps).some((q) => q.c !== p.c && Math.abs(q.f - p.f) === 1 && ahead(p.c, q.r, p.r)));
const FEATURES = {
  isolated: (ps) => isolated(ps).map(sq), doubled: (ps) => doubled(ps).map(sq), passed: (ps) => passed(ps).map(sq), backward: (ps) => backward(ps).map(sq),
  open: (ps) => openFiles(ps).flatMap(fileSquares), half: (ps) => halfOpen(ps).flatMap(fileSquares), rook7: (ps) => rooks7(ps).map(sq), outpost: (ps) => outposts(ps).map(sq),
  iqp: (ps) => isolated(ps).filter((p) => p.f === 3).map(sq),
};
// per le strutture: si indicano le case dei pedoni che la definiscono, e si controlla che lì ci sia davvero un pedone
const pawnsAt = (list) => (ps) => list.split(' ').map((s) => { if (!pawns(ps).some((p) => sq(p) === s)) throw new Error(`nessun pedone in ${s}`); return s; });

// [id, pagina, disposizione, tratto, caratteristica, livello, atteso (case o null), [nome it,en,es,de,fr], [testo it,en,es,de,fr]]
const PS = 'Pawn_structure';
const E = [
  ['isolated', 'Isolated_pawn', '8/p1p3p1/3p3p/1P5P/1PP1P1P1/8/8/8', 'w', 'isolated', 1, 'e4 a7',
    ['Pedone isolato', 'Isolated pawn', 'Peón aislado', 'Isolierter Bauer', 'Pion isolé'],
    ['Un pedone isolato non ha pedoni amici sulle colonne vicine: non può essere difeso da un pedone e chi lo attacca è più libero di chi lo difende.', 'An isolated pawn has no friendly pawn on the neighbouring files: no pawn can defend it, and the attacker is freer than the defender.', 'Un peón aislado no tiene peones propios en las columnas vecinas: ningún peón puede defenderlo y el atacante es más libre que el defensor.', 'Ein isolierter Bauer hat keine eigenen Bauern auf den Nachbarlinien: Kein Bauer kann ihn decken, und der Angreifer ist freier als der Verteidiger.', 'Un pion isolé n’a aucun pion ami sur les colonnes voisines : aucun pion ne peut le défendre et l’attaquant est plus libre que le défenseur.']],
  ['iqp', 'Isolated_pawn', 'r2q1rk1/pb1n1ppp/1p2pn2/6B1/1bBP4/2N2N2/PP3PPP/2RQR1K1', 'b', 'iqp', 2, 'd4',
    ['Pedone di donna isolato (Kramnik–Kasparov, 2000)', 'Isolated queen pawn (Kramnik–Kasparov, 2000)', 'Peón de dama aislado (Kramnik–Kasparov, 2000)', 'Isolierter Damenbauer (Kramnik–Kasparow, 2000)', 'Pion dame isolé (Kramnik–Kasparov, 2000)'],
    ['Il Bianco ha il pedone d isolato ma pezzi più sviluppati. L’isolani toglie difese al pedone, però offre case avanzate in c5 ed e5 e spazio per attaccare.', 'White has an isolated d-pawn but better development. The isolani lacks pawn support, yet it gives outpost squares on c5 and e5 and room to attack.', 'Las blancas tienen el peón d aislado pero mejor desarrollo. El aislado carece de apoyo, pero da puestos en c5 y e5 y espacio para atacar.', 'Weiß hat einen isolierten d-Bauern, aber die bessere Entwicklung. Dem Isolani fehlt die Stütze, er bietet aber Vorposten auf c5 und e5 und Angriffsraum.', 'Les Blancs ont un pion d isolé mais un meilleur développement. L’isolani manque d’appui, mais offre des avant-postes en c5 et e5 et de l’espace pour attaquer.']],
  ['isolani-plans', PS, '8/pp3ppp/4p3/8/3P4/8/PP3PPP/8', 'w', 'iqp', 2, 'd4',
    ['Isolani del Gambetto di Donna: i piani', 'Queen’s Gambit isolani: the plans', 'Aislado del Gambito de Dama: los planes', 'Isolani im Damengambit: die Pläne', 'Isolani du Gambit dame : les plans'],
    ['Bianco: rottura d4–d5, avamposto in e5, attacco al re. Nero: bloccare il pedone in d5 e cambiare pezzi per un finale favorevole.', 'White: the d4–d5 break, an outpost on e5, a kingside attack. Black: blockade the pawn on d5 and trade pieces for a good ending.', 'Blancas: ruptura d4–d5, puesto en e5, ataque al rey. Negras: bloquear el peón en d5 y cambiar piezas hacia un buen final.', 'Weiß: Durchbruch d4–d5, Vorposten auf e5, Königsangriff. Schwarz: den Bauern auf d5 blockieren und in ein günstiges Endspiel abtauschen.', 'Blancs : percée d4–d5, avant-poste en e5, attaque sur le roi. Noirs : bloquer le pion en d5 et échanger vers une bonne finale.']],
  ['doubled', 'Doubled_pawns', '4k3/1p6/p3pp1p/8/8/1PP2P1P/1P3P1P/4K3', 'w', 'doubled', 1, null,
    ['Pedoni doppiati', 'Doubled pawns', 'Peones doblados', 'Doppelbauern', 'Pions doublés'],
    ['Due pedoni dello stesso colore sulla stessa colonna. Sono spesso una debolezza, ma possono aprire una colonna per la torre o difendere case importanti.', 'Two pawns of the same colour on one file. They are often a weakness, but can open a file for a rook or guard important squares.', 'Dos peones del mismo color en una columna. Suelen ser una debilidad, pero pueden abrir una columna para la torre o defender casillas importantes.', 'Zwei gleichfarbige Bauern auf einer Linie. Oft eine Schwäche, doch sie können eine Linie für den Turm öffnen oder wichtige Felder decken.', 'Deux pions de même couleur sur une colonne. Souvent une faiblesse, mais ils peuvent ouvrir une colonne pour la tour ou défendre des cases importantes.']],
  ['backward', 'Backward_pawn', '8/8/2p5/3p4/3P4/8/8/8', 'w', 'backward', 2, 'c6',
    ['Pedone arretrato', 'Backward pawn', 'Peón retrasado', 'Rückständiger Bauer', 'Pion arriéré'],
    ['Il pedone c6 è arretrato: nessun pedone amico può sostenerlo e non può avanzare con sicurezza, perché c5 è controllata dal pedone avversario.', 'The c6 pawn is backward: no friendly pawn can support it and it cannot advance safely, because the enemy pawn controls c5.', 'El peón c6 está retrasado: ningún peón propio puede apoyarlo y no puede avanzar con seguridad, porque el peón rival controla c5.', 'Der c6-Bauer ist rückständig: Kein eigener Bauer kann ihn stützen, und er kann nicht sicher vorrücken, weil der gegnerische Bauer c5 kontrolliert.', 'Le pion c6 est arriéré : aucun pion ami ne peut le soutenir et il ne peut avancer en sécurité, car le pion adverse contrôle c5.']],
  ['passed', 'Passed_pawn', '8/8/7p/1P2Pp1P/2Pp1PP1/8/8/8', 'w', 'passed', 1, 'b5 c4 e5 d4',
    ['Pedoni passati', 'Passed pawns', 'Peones pasados', 'Freibauern', 'Pions passés'],
    ['Un pedone passato non ha pedoni avversari che possano fermarlo, né sulla sua colonna né su quelle vicine: solo i pezzi possono bloccarlo.', 'A passed pawn has no enemy pawn able to stop it, on its file or the neighbouring ones: only pieces can block it.', 'Un peón pasado no tiene peones rivales que puedan frenarlo, ni en su columna ni en las vecinas: solo las piezas pueden bloquearlo.', 'Einen Freibauern kann kein gegnerischer Bauer aufhalten, weder auf seiner Linie noch daneben: nur Figuren können ihn blockieren.', 'Aucun pion adverse ne peut arrêter un pion passé, ni sur sa colonne ni à côté : seules les pièces peuvent le bloquer.']],
  ['outside-passer', 'Passed_pawn', '8/4kp2/6p1/7p/P7/2K3P1/7P/8', 'w', 'passed', 2, 'a4',
    ['Pedone passato esterno (Fischer–Larsen, 1971)', 'Outside passed pawn (Fischer–Larsen, 1971)', 'Peón pasado alejado (Fischer–Larsen, 1971)', 'Entfernter Freibauer (Fischer–Larsen, 1971)', 'Pion passé éloigné (Fischer–Larsen, 1971)'],
    ['Il pedone a4, lontano dagli altri, attira il re nero da un lato mentre quello bianco va sull’altro: per questo il Bianco vince.', 'The a4 pawn, far from the others, draws the black king to one side while White’s king goes to the other: that is why White wins.', 'El peón a4, lejos de los demás, atrae al rey negro a un lado mientras el rey blanco va al otro: por eso ganan las blancas.', 'Der a4-Bauer, weit von den anderen, lenkt den schwarzen König auf eine Seite, während der weiße zur anderen geht: deshalb gewinnt Weiß.', 'Le pion a4, loin des autres, attire le roi noir d’un côté pendant que le roi blanc va de l’autre : c’est pourquoi les Blancs gagnent.']],
  ['breakthrough', 'Passed_pawn', '8/5ppp/8/5PPP/8/6k1/8/6K1', 'w', pawnsAt('f5 g5 h5'), 3, null,
    ['Sfondamento: creare un pedone passato', 'Breakthrough: creating a passed pawn', 'Ruptura: crear un peón pasado', 'Durchbruch: einen Freibauern schaffen', 'Percée : créer un pion passé'],
    ['Tre pedoni contro tre: con il tratto il Bianco sacrifica per far passare un pedone e vince.', 'Three pawns against three: White to move sacrifices to get one pawn through and wins.', 'Tres peones contra tres: las blancas, al turno, sacrifican para pasar un peón y ganan.', 'Drei Bauern gegen drei: Weiß am Zug opfert, um einen Bauern durchzubringen, und gewinnt.', 'Trois pions contre trois : les Blancs au trait sacrifient pour faire passer un pion et gagnent.']],
  ['open-file', 'Open_file', '8/pp3ppp/8/3p4/8/2P4P/PP3PP1/4R3', 'w', 'open', 1, null,
    ['Colonna aperta', 'Open file', 'Columna abierta', 'Offene Linie', 'Colonne ouverte'],
    ['Una colonna senza pedoni di nessun colore. È la strada di torri e donna per entrare nel campo avversario.', 'A file with no pawns of either colour. It is the road for rooks and queen into the enemy camp.', 'Una columna sin peones de ningún color. Es el camino de torres y dama hacia el campo rival.', 'Eine Linie ohne Bauern beider Farben. Der Weg für Türme und Dame ins gegnerische Lager.', 'Une colonne sans pion d’aucune couleur. C’est la voie des tours et de la dame vers le camp adverse.']],
  ['half-open', 'Half-open_file', '2r5/pp3ppp/8/3pp3/4P3/2P4P/PP3PP1/3R4', 'w', 'half', 1, null,
    ['Colonne semiaperte', 'Half-open files', 'Columnas semiabiertas', 'Halboffene Linien', 'Colonnes semi-ouvertes'],
    ['Colonne con pedoni di un solo colore: chi non ha il pedone può premere con la torre su quello avversario.', 'Files with pawns of only one colour: the side without a pawn there can press the enemy pawn with a rook.', 'Columnas con peones de un solo color: quien no tiene peón puede presionar al rival con la torre.', 'Linien mit Bauern nur einer Farbe: Wer dort keinen Bauern hat, kann den gegnerischen mit dem Turm unter Druck setzen.', 'Colonnes avec des pions d’une seule couleur : le camp sans pion peut presser le pion adverse avec sa tour.']],
  ['outpost', 'Outpost_(chess)', '3Rn3/R7/p3rpkp/Prp1p1p1/1pN5/1P3P1P/2P2KP1/8', 'w', 'outpost', 2, 'c4',
    ['L’avamposto (Anand–Ivanchuk, 2001)', 'The outpost (Anand–Ivanchuk, 2001)', 'El puesto avanzado (Anand–Ivanchuk, 2001)', 'Der Vorposten (Anand–Iwantschuk, 2001)', 'L’avant-poste (Anand–Ivantchouk, 2001)'],
    ['Il cavallo in c4 è difeso da un pedone e nessun pedone nero può cacciarlo: difende a5 e guarda la casa d6.', 'The knight on c4 is protected by a pawn and no black pawn can chase it away: it defends a5 and eyes d6.', 'El caballo en c4 está defendido por un peón y ningún peón negro puede expulsarlo: defiende a5 y vigila d6.', 'Der Springer auf c4 ist durch einen Bauern gedeckt und kann von keinem schwarzen Bauern vertrieben werden: Er deckt a5 und blickt nach d6.', 'Le cavalier en c4 est protégé par un pion et aucun pion noir ne peut le chasser : il défend a5 et vise d6.']],
  ['rook-7th', 'Rook_(chess)', '6k1/1p1R2p1/p1p5/P4p2/1r6/4P3/5KPP/8', 'w', 'rook7', 1, 'd7',
    ['Torre in settima (Polugaevsky–Evans, 1970)', 'Rook on the seventh (Polugaevsky–Evans, 1970)', 'Torre en séptima (Polugaievski–Evans, 1970)', 'Turm auf der siebten (Polugajewski–Evans, 1970)', 'Tour en septième (Polougaïevski–Evans, 1970)'],
    ['La torre sulla settima traversa attacca i pedoni ancora al loro posto e taglia fuori il re. Qui il Bianco, al tratto, pareggia.', 'A rook on the seventh rank attacks the pawns still on their squares and cuts off the king. Here White to move draws.', 'La torre en séptima ataca los peones que aún no han avanzado y corta al rey. Aquí las blancas, al turno, hacen tablas.', 'Ein Turm auf der siebten Reihe greift die noch nicht gezogenen Bauern an und schneidet den König ab. Hier hält Weiß am Zug remis.', 'Une tour en septième attaque les pions restés sur place et coupe le roi. Ici les Blancs au trait annulent.']],
  ['rooks-7th', 'Rook_(chess)', '8/pp2R2p/4Nkb1/3P1p2/1B5p/8/PP1rr2P/5R1K', 'b', 'rook7', 3, null,
    ['Due torri in settima (Chigorin–Steinitz, 1892)', 'Two rooks on the seventh (Chigorin–Steinitz, 1892)', 'Dos torres en séptima (Chigorin–Steinitz, 1892)', 'Zwei Türme auf der siebten (Tschigorin–Steinitz, 1892)', 'Deux tours en septième (Tchigorine–Steinitz, 1892)'],
    ['Due torri unite sulla penultima traversa sono devastanti: il Nero ha un colpo che decide subito la partita.', 'Two connected rooks on the seventh rank are devastating: Black has a blow that decides the game at once.', 'Dos torres unidas en la penúltima fila son devastadoras: las negras tienen un golpe que decide la partida.', 'Zwei verbundene Türme auf der vorletzten Reihe sind verheerend: Schwarz hat einen Schlag, der sofort entscheidet.', 'Deux tours liées sur l’avant-dernière rangée sont redoutables : les Noirs ont un coup qui décide la partie.']],
  ['open-d', 'Open_file', '4n3/4kp2/p3r2p/Prp1p1p1/1pN5/1P3P1P/2PR1KP1/3R4', 'w', 'open', 3, null,
    ['Aprire la colonna al momento giusto', 'Opening a file at the right moment', 'Abrir la columna en el momento justo', 'Die Linie im richtigen Moment öffnen', 'Ouvrir la colonne au bon moment'],
    ['Con la spinta in e5 il Bianco ha aperto la colonna d, raddoppiato lì le torri e piazzato il cavallo su un ottimo avamposto. Poi le torri sono entrate in settima.', 'With the e5 push White opened the d-file, doubled rooks there and got a superb outpost for the knight. The rooks then invaded the seventh rank.', 'Con el avance e5 las blancas abrieron la columna d, doblaron torres y lograron un gran puesto para el caballo. Luego las torres entraron en séptima.', 'Mit dem Vorstoß e5 öffnete Weiß die d-Linie, verdoppelte dort die Türme und bekam einen starken Vorposten für den Springer. Dann drangen die Türme auf die siebte vor.', 'Avec la poussée e5, les Blancs ont ouvert la colonne d, doublé les tours et obtenu un superbe avant-poste pour le cavalier. Puis les tours ont envahi la septième.']],
  ['carlsbad', PS, '8/pp3ppp/2p5/3p4/3P4/4P3/PP3PPP/8', 'w', pawnsAt('a2 b2 c6 d5 d4'), 2, null,
    ['Struttura Carlsbad: l’attacco di minoranza', 'Carlsbad structure: the minority attack', 'Estructura Carlsbad: el ataque de minorías', 'Karlsbader Struktur: der Minoritätsangriff', 'Structure de Carlsbad : l’attaque de minorité'],
    ['Bianco: avanzare i pochi pedoni di donna (b4–b5) per indebolire quelli neri, oppure la rottura e4 e l’avamposto in e5. Nero: avamposto in e4 e attacco al re.', 'White: push the queenside minority (b4–b5) to weaken Black’s pawns, or break with e4 and use an outpost on e5. Black: an outpost on e4 and a kingside attack.', 'Blancas: avanzar la minoría de dama (b4–b5) para debilitar los peones negros, o la ruptura e4 y un puesto en e5. Negras: puesto en e4 y ataque al rey.', 'Weiß: die Minderheit am Damenflügel vorrücken (b4–b5), um die schwarzen Bauern zu schwächen, oder der Durchbruch e4 und ein Vorposten auf e5. Schwarz: Vorposten auf e4 und Königsangriff.', 'Blancs : pousser la minorité à l’aile dame (b4–b5) pour affaiblir les pions noirs, ou la percée e4 et un avant-poste en e5. Noirs : avant-poste en e4 et attaque sur le roi.']],
  ['caro', PS, '8/pp3ppp/2p1p3/8/3P4/8/PPP2PPP/8', 'w', pawnsAt('c6 e6 d4'), 2, null,
    ['Struttura Caro-Kann', 'Caro-Kann structure', 'Estructura Caro-Kann', 'Caro-Kann-Struktur', 'Structure Caro-Kann'],
    ['Gioco lento. Bianco: avamposto in e5, spazio sul lato di re, rottura d4–d5. Nero: premere su d4 e rompere con c6–c5 o e6–e5.', 'A slow game. White: an outpost on e5, kingside space, the d4–d5 break. Black: pressure on d4 and the breaks c6–c5 or e6–e5.', 'Juego lento. Blancas: puesto en e5, espacio en el ala de rey, ruptura d4–d5. Negras: presión sobre d4 y rupturas c6–c5 o e6–e5.', 'Langsames Spiel. Weiß: Vorposten auf e5, Raum am Königsflügel, Durchbruch d4–d5. Schwarz: Druck auf d4 und die Durchbrüche c6–c5 oder e6–e5.', 'Jeu lent. Blancs : avant-poste en e5, espace à l’aile roi, percée d4–d5. Noirs : pression sur d4 et les percées c6–c5 ou e6–e5.']],
  ['maroczy', PS, '8/pp1p1ppp/4p3/8/2P1P3/8/PP3PPP/8', 'w', pawnsAt('c4 e4'), 2, null,
    ['La morsa Maróczy', 'The Maróczy bind', 'El cerrojo Maróczy', 'Die Maróczy-Bindung', 'L’étau Maróczy'],
    ['I pedoni c4 ed e4 controllano d5 e tolgono spazio. Bianco: rotture c4–c5 ed e4–e5, salto Nc3–d5. Nero: cercare b7–b5, f7–f5 o d6–d5.', 'The c4 and e4 pawns control d5 and take away space. White: the c4–c5 and e4–e5 breaks, the Nc3–d5 hop. Black: look for b7–b5, f7–f5 or d6–d5.', 'Los peones c4 y e4 controlan d5 y quitan espacio. Blancas: rupturas c4–c5 y e4–e5, salto Nc3–d5. Negras: buscar b7–b5, f7–f5 o d6–d5.', 'Die Bauern c4 und e4 kontrollieren d5 und nehmen Raum. Weiß: Durchbrüche c4–c5 und e4–e5, Sprung Nc3–d5. Schwarz: b7–b5, f7–f5 oder d6–d5 anstreben.', 'Les pions c4 et e4 contrôlent d5 et retirent de l’espace. Blancs : percées c4–c5 et e4–e5, saut Nc3–d5. Noirs : chercher b7–b5, f7–f5 ou d6–d5.']],
  ['d5-chain', PS, '8/ppp2ppp/3p4/3Pp3/4P3/8/PPP2PPP/8', 'w', pawnsAt('d5 e4 d6 e5'), 2, null,
    ['Catena di pedoni con d5 (Indiana di Re)', 'The d5 pawn chain (King’s Indian)', 'Cadena de peones con d5 (India de Rey)', 'Die d5-Kette (Königsindisch)', 'La chaîne d5 (Est-indienne)'],
    ['Posizione chiusa, attacchi su lati opposti. Bianco: avanzare sul lato di donna con c4–c5. Nero: attaccare il re con f7–f5 e g7–g5–g4.', 'A closed position with attacks on opposite wings. White: advance on the queenside with c4–c5. Black: attack the king with f7–f5 and g7–g5–g4.', 'Posición cerrada con ataques en alas opuestas. Blancas: avanzar en dama con c4–c5. Negras: atacar al rey con f7–f5 y g7–g5–g4.', 'Geschlossene Stellung mit Angriffen auf entgegengesetzten Flügeln. Weiß: am Damenflügel mit c4–c5. Schwarz: Königsangriff mit f7–f5 und g7–g5–g4.', 'Position fermée avec attaques sur des ailes opposées. Blancs : avancer à l’aile dame par c4–c5. Noirs : attaquer le roi par f7–f5 et g7–g5–g4.']],
  ['e5-chain', PS, '8/ppp2ppp/4p3/3pP3/3P4/8/PPP2PPP/8', 'w', pawnsAt('e5 d4 e6 d5'), 2, null,
    ['Catena di pedoni con e5 (Francese)', 'The e5 pawn chain (French)', 'Cadena de peones con e5 (Francesa)', 'Die e5-Kette (Französisch)', 'La chaîne e5 (Française)'],
    ['Bianco: attacco al re, anche con f4–f5. Nero: liberare l’alfiere di donna chiuso e colpire la catena con c7–c5 e f7–f6.', 'White: a kingside attack, including f4–f5. Black: trade the hemmed-in queen’s bishop and strike the chain with c7–c5 and f7–f6.', 'Blancas: ataque al rey, con f4–f5. Negras: cambiar el alfil de dama encerrado y golpear la cadena con c7–c5 y f7–f6.', 'Weiß: Königsangriff, auch mit f4–f5. Schwarz: den eingesperrten Damenläufer tauschen und die Kette mit c7–c5 und f7–f6 angreifen.', 'Blancs : attaque sur le roi, avec f4–f5. Noirs : échanger le fou dame enfermé et frapper la chaîne par c7–c5 et f7–f6.']],
  ['stonewall', PS, '8/ppp3pp/4p3/3p1p2/3P1P2/4P3/PPP3PP/8', 'w', pawnsAt('d4 e3 f4 d5 e6 f5'), 2, null,
    ['Il muro di pietra (Stonewall)', 'The Stonewall', 'El muro de piedra (Stonewall)', 'Der Steinwall (Stonewall)', 'Le mur de pierre (Stonewall)'],
    ['Posizione chiusa: cambiare l’alfiere cattivo, puntare agli avamposti e4/e5, rompere sulle colonne c e g. Attenzione a come si riprende in e4 o e5: cambia la struttura.', 'A closed position: trade the bad bishop, aim for the e4/e5 outposts, break on the c- and g-files. Choose carefully how to recapture on e4 or e5: it changes the structure.', 'Posición cerrada: cambiar el alfil malo, buscar los puestos e4/e5, romper en las columnas c y g. Cuidado al recapturar en e4 o e5: cambia la estructura.', 'Geschlossene Stellung: den schlechten Läufer tauschen, die Vorposten e4/e5 anstreben, auf der c- und g-Linie durchbrechen. Sorgfältig auf e4/e5 zurückschlagen: Die Struktur ändert sich.', 'Position fermée : échanger le mauvais fou, viser les avant-postes e4/e5, percer sur les colonnes c et g. Attention à la façon de reprendre en e4 ou e5 : la structure change.']],
  ['hedgehog', PS, '8/5ppp/pp1pp3/8/2P1P3/8/PP3PPP/8', 'w', pawnsAt('a6 b6 d6 e6 c4 e4'), 3, null,
    ['Il riccio (Hedgehog)', 'The Hedgehog', 'El erizo (Hedgehog)', 'Der Igel', 'Le hérisson'],
    ['Il Nero tiene i pedoni sulla terza traversa, compatti: cede spazio e aspetta di rompere con b6–b5 o d6–d5. Ha le stesse idee della morsa Maróczy.', 'Black keeps the pawns compact on the third rank: less space, waiting to break with b6–b5 or d6–d5. It shares the ideas of the Maróczy bind.', 'Las negras mantienen los peones compactos en la tercera fila: menos espacio, a la espera de b6–b5 o d6–d5. Comparte ideas con el cerrojo Maróczy.', 'Schwarz hält die Bauern kompakt auf der dritten Reihe: weniger Raum, in Erwartung von b6–b5 oder d6–d5. Ähnliche Ideen wie bei der Maróczy-Bindung.', 'Les Noirs gardent leurs pions compacts sur la troisième rangée : moins d’espace, en attendant b6–b5 ou d6–d5. Mêmes idées que l’étau Maróczy.']],
  ['hanging', PS, '8/pp3ppp/4p3/8/2PP4/8/P4PPP/8', 'w', pawnsAt('c4 d4'), 3, null,
    ['Pedoni sospesi', 'Hanging pawns', 'Peones colgantes', 'Hängende Bauern', 'Pions pendants'],
    ['Due pedoni affiancati senza pedoni vicini. Bianco: spingere al centro per aprire linee e attaccare il re. Nero: costringerne uno ad avanzare e bloccarli.', 'Two pawns side by side with no neighbouring pawns. White: advance in the centre to open lines and attack the king. Black: force one to advance and blockade them.', 'Dos peones juntos sin peones vecinos. Blancas: avanzar en el centro para abrir líneas y atacar al rey. Negras: obligar a uno a avanzar y bloquearlos.', 'Zwei Bauern nebeneinander ohne Nachbarn. Weiß: im Zentrum vorstoßen, Linien öffnen und den König angreifen. Schwarz: einen zum Vorrücken zwingen und sie blockieren.', 'Deux pions côte à côte sans voisins. Blancs : pousser au centre pour ouvrir des lignes et attaquer le roi. Noirs : forcer l’un à avancer et les bloquer.']],
];

for (const [id, title, board] of E) if (!boards(page_(title)).includes(board)) throw new Error(`${id}: disposizione non trovata in ${title}`);
const features = E.map(([id, , board, , feat, , expect]) => {
  const ps = parse(board), squares = typeof feat === 'function' ? feat(ps) : FEATURES[feat](ps);
  if (!squares.length) throw new Error(`${id}: caratteristica assente`);
  if (expect && expect.split(' ').sort().join() !== [...squares].sort().join()) throw new Error(`${id}: trovate ${squares}, attese ${expect}`);
  return squares;
});

// esercizio: solo per le posizioni di sfondamento e delle due torri, dove Stockfish trova un'unica mossa migliore
const DRILL = new Set(['breakthrough', 'rooks-7th']);
const ext = path.join(root, 'extension');
const ctx = await chromium.launchPersistentContext(fs.mkdtempSync(path.join(tmpdir(), 'bs-')), { headless: false, args: ['--headless=new', '--no-sandbox', `--disable-extensions-except=${ext}`, `--load-extension=${ext}`] });
const sw = ctx.serviceWorkers()[0] || await ctx.waitForEvent('serviceworker'); const eid = sw.url().split('/')[2];
const pg = await ctx.newPage(); await pg.goto(`chrome-extension://${eid}/sidepanel.html`);
await pg.evaluate(async () => { const { Engine } = await import(chrome.runtime.getURL('engine.js')); window.__e = new Engine(); });
const out = [];
for (let i = 0; i < E.length; i++) {
  const [id, title, board, side, feat, level, , names, texts] = E[i];
  const playable = board.includes('k') && board.includes('K');
  const fen = `${board} ${side} - - 0 1`;
  let puzzle = null;
  if (DRILL.has(id)) {
    const lines = await pg.evaluate(async (f) => (await window.__e.analyze(f, 6000)).map((l) => ({ cp: l.cp, mate: l.mate, uci: l.pv[0] })), fen);
    const pov = (l) => (l.mate !== null && l.mate !== undefined ? (l.mate > 0 ? 10000 : -10000) : l.cp);
    const margin = pov(lines[0]) - (lines[1] ? pov(lines[1]) : -10000);
    const c = new Chess(fen), u = lines[0].uci, m = c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
    console.log(id, m.san, 'eval', pov(lines[0]), 'margin', margin);
    if (margin < 150 || (id === 'rooks-7th' && m.san !== 'Rxh2+')) throw new Error(`${id}: esercizio non confermato`);
    puzzle = { good: [u], san: m.san };
  }
  out.push({ id, level, concept: typeof feat === 'function' ? 'structure' : feat, fen, playable, squares: features[i], name: { it: names[0], en: names[1] }, it: texts[0], en: texts[1], tr: { name: names.slice(2), text: texts.slice(2) }, puzzle, source: 'https://en.wikipedia.org/wiki/' + title });
}
await ctx.close();
fs.writeFileSync(path.join(root, 'extension/data/strategy.js'), `// Concetti di mediogioco, GENERATI da scripts/build-strategy.mjs. Posizioni dai diagrammi di Wikipedia (CC BY-SA 4.0); testi nostri.
// «squares»: le case della caratteristica, calcolate sulla posizione. level: 1-3, scelto da noi (stima).
export const STRATEGY = ${JSON.stringify(out, null, 1)};
`);
console.log(out.length, 'lezioni,', out.filter((x) => x.puzzle).length, 'con esercizio');
