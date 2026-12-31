// Correzioni ai commenti della raccolta «partite famose»: commenti spostati di una mossa o che descrivevano un'altra mossa.
// Chiave: numero della partita → semimossa (da 0) → testo, oppure il numero della semimossa originale da cui prenderlo.
export const FIXES = {
  17: { 11: 'La spinta ...b5 guadagna spazio sull’ala di donna e prepara ...b4 e il controgioco contro il futuro arrocco lungo.',
    13: 'Il cavallo va in d7: sostiene la spinta ...e5, copre f6 e completa lo sviluppo dell’ala di donna.' },
  23: { 47: 'La donna va in e7: collega le torri e sostiene la spinta centrale, restando vicino al proprio re.',
    48: 'La torre va sulla colonna f, aperta dopo fxe3, cercando attività.', 49: 'Carlsen inizia il piano vincente: ...c5 prepara ...c4, fissando le debolezze bianche.',
    50: 'Il re si sposta in h2, togliendosi dalla diagonale g1-a7, e si prepara a un lungo finale.', 51: 'La spinta ...c4 guadagna spazio e fissa i pedoni bianchi d3 ed e3, limitando torri e donna.',
    52: 'Anand reagisce al centro con d4, aprendo linee prima di restare soffocato.', 53: 'Scambio delle torri in a1: meno pezzi, più peso alla struttura pedonale.',
    54: 'Ripresa obbligata con la torre rimasta.', 55: 'La donna nera va in b7: dalla grande diagonale preme su e4 e sorveglia il centro.',
    56: 'La torre va in d1 dietro il pedone d4, pronta a sostenerlo o a scambiare.' },
  29: { 89: 'Il re va in g8, davanti al pedone g7, e resta bloccato a fermare la promozione.' },
  32: { 84: 'Il cavallo in d8 difende e6 e punta a rientrare con efficacia vicino al re nero: Euwe gioca con precisione da finale.',
    86: 'Il cavallo va in b7: dopo la manovra potrà saltare in d6, da dove colpisce la torre e8 e il pedone b5.' },
  111: { 6: 10, 8: 6, 10: 8 },
  190: { 108: 109, 109: 108, 110: 111, 111: 110, 112: 113, 113: 112 },
  191: { 2: 4, 4: 2 },
  193: { 45: 46, 46: 45 },
  221: { 22: 'La spinta f3 rinforza e4 e toglie al Nero la casa g4: Ivkov consolida il centro prima di muovere la donna.' },
  222: { 26: 'Il Bianco riprende al centro con il pedone e guadagna spazio: il pedone in d5 toglie case ai pezzi neri.',
    28: 'La spinta h3 chiede all’alfiere di decidere dove andare, senza concedere lo scambio alle sue condizioni.' },
  224: { 10: 'L’alfiere cattura il cavallo in f6: Torre cede la coppia degli alfieri per semplificare e conservare il cavallo centrale in e4.' },
  225: { 84: 'La donna torna in h4: difende il lato di re, preme su f6 e tiene d’occhio il pedone passato e2.' },
};
