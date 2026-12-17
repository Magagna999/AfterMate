import test from 'node:test';
import assert from 'node:assert/strict';
import { Chess } from '../extension/lib/chess.js';
import { createBook } from '../extension/openings.js';
import { OPENINGS } from '../extension/data/openings.js';
import { GUIDES } from '../extension/data/guides.js';

const book = createBook(OPENINGS);
const STYLES = ['classic', 'open', 'solid', 'positional', 'dynamic', 'tactical'];

test('ogni guida riguarda una famiglia che esiste nel database', () => {
  for (const name of Object.keys(GUIDES)) assert.ok(book.family(name), name);
});
test('ogni guida ha idea, piano e cosa evitare in italiano e inglese', () => {
  for (const [name, g] of Object.entries(GUIDES)) for (const l of ['it', 'en']) {
    assert.equal(g[l].length, 3, `${name}/${l}`);
    for (const s of g[l]) assert.ok(s.length > 40 && s.length < 400 && /[.!]$/.test(s), `${name}/${l}: ${s}`);
  }
});
test('ogni guida ha colore, livello, stile e linea principale validi', () => {
  for (const [name, g] of Object.entries(GUIDES)) {
    assert.ok(['w', 'b'].includes(g.side), `${name}: side`);
    assert.ok([1, 2, 3].includes(g.level), `${name}: level`);
    assert.ok(STYLES.includes(g.style), `${name}: style`);
    assert.ok(typeof g.key === 'string' && g.key.split(' ').length >= 3, `${name}: key`);
  }
});
test('la linea principale è giocabile ed è una linea riconosciuta del database', () => {
  for (const [name, g] of Object.entries(GUIDES)) {
    const c = new Chess();
    for (const m of g.key.split(' ')) assert.ok(c.move(m), `${name}: mossa illegale ${m}`);
    // la linea deve iniziare una linea del database, anche sotto un altro nome (es. London System è sotto «Queen's Pawn Game»)
    const hit = book.families.some((f) => f.rows.some((r) => r.sans.join(' ').startsWith(g.key)));
    assert.ok(hit, `${name}: la linea «${g.key}» non è nel database`);
  }
});
test('le guide coprono le aperture principali', () => {
  for (const n of ['Italian Game', 'Ruy Lopez', 'Sicilian Defense', 'French Defense', "Queen's Gambit", "King's Indian Defense", 'London System', 'Catalan Opening', "Petrov's Defense", 'Dutch Defense']) assert.ok(GUIDES[n], n);
  assert.ok(Object.keys(GUIDES).length >= 30);
});
