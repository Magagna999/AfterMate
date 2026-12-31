import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { Chess } from '../extension/lib/chess.js';
import { PLAYERS, FAMOUS, EXTRA } from '../extension/data/famous/index.js';
import { GAMES } from '../extension/data/games.js';

const chunks = {};
for (const f of readdirSync('extension/data/famous').filter((x) => /^c\d+\.js$/.test(x))) chunks[+f.slice(1, -3)] = (await import(`../extension/data/famous/${f}`)).default;
const players = new Set(PLAYERS.map((p) => p.id));

test('indice: 300 partite con id unici, ognuna sotto un giocatore esistente', () => {
  assert.equal(FAMOUS.length, 300);
  assert.equal(new Set(FAMOUS.map((g) => g.id)).size, 300);
  for (const g of FAMOUS) {
    assert.ok(players.has(g.p), `${g.id} ${g.p}`);
    for (const x of [g.wp, g.bp]) assert.ok(!x || players.has(x), `${g.id} ${x}`);
    assert.match(g.result, /^(1-0|0-1|1\/2-1\/2)$/, g.id);
    assert.ok(g.white && g.black && [1, 2, 3].includes(g.level), g.id);
  }
  assert.equal(PLAYERS.filter((p) => p.champ).length, 18);
});

test('ogni partita: mosse legali, un commento per mossa, valutazioni, momenti ed esercizi coerenti', () => {
  for (const g of FAMOUS) {
    const d = chunks[g.chunk][g.id], c = new Chess(), sans = d.moves.split(' ');
    for (const m of sans) assert.equal(c.move(m).san, m, `${g.id} ${m}`);
    assert.equal(sans.length, g.plies, g.id);
    assert.equal(d.comments.length, sans.length, g.id);
    assert.ok(d.comments.every((x) => x.trim().length > 10), g.id);
    assert.equal(d.evals.length, sans.length + 1, g.id);
    assert.ok(d.context && d.lessons.length, g.id);
    if (c.isCheckmate()) assert.equal(g.result, sans.length % 2 ? '1-0' : '0-1', g.id);
    for (const m of d.moments) assert.ok(m.ply >= 1 && m.ply <= sans.length, g.id);
    for (const q of d.quiz) assert.equal(q.san, sans[q.ply - 1], g.id);
  }
});

test('le partite di Wikipedia restano tutte, senza doppioni', () => {
  const ids = [...FAMOUS.filter((g) => g.wiki).map((g) => g.wiki), ...EXTRA.map((x) => x.wiki)];
  assert.deepEqual(ids.sort(), GAMES.map((g) => g.id).sort());
});
