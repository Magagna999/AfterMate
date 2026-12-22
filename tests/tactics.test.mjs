import test from 'node:test';
import assert from 'node:assert/strict';
import { Chess } from '../extension/lib/chess.js';
import { TACTICS } from '../extension/data/tactics.js';
import { tacticItem, hideMove } from '../extension/training.js';

test('tattica: posizioni legali, mossa chiave legale e coerente con la SAN', () => {
  assert.ok(TACTICS.length >= 10);
  const ids = new Set();
  for (const x of TACTICS) {
    assert.ok(!ids.has(x.id)); ids.add(x.id);
    assert.ok([1, 2, 3].includes(x.level) && x.it && x.en && x.name.it && x.name.en, x.id);
    assert.match(x.source, /^https:\/\/en\.wikipedia\.org\/wiki\//);
    const c = new Chess(x.fen), m = c.move({ from: x.good[0].slice(0, 2), to: x.good[0].slice(2, 4), promotion: x.good[0][4] });
    assert.equal(m.san, x.san, x.id);
  }
  for (const l of [1, 2, 3]) assert.ok(TACTICS.some((x) => x.level === l));
});
test('tacticItem: forma attesa, senza toccare il campo tactic', () => {
  const x = TACTICS[0], it = tacticItem(x, 'it', 1000);
  assert.ok(it.drill && it.kind === 'line' && it.tactic === null && it.good.length === 1 && it.note && it.opp === hideMove(x.name.it, x.san) && !it.opp.includes(x.san));
});

test('forchette, inchiodature, infilate (puzzle Lichess): soluzione legale, tre livelli, cinque lingue', async () => {
  const { MOTIFS } = await import('../extension/data/motifs.js');
  const all = [...TACTICS, ...MOTIFS];
  assert.equal(new Set(all.map((x) => x.id)).size, all.length);
  for (const motif of ['fork', 'pin', 'skewer']) for (const level of [1, 2, 3]) assert.ok(MOTIFS.filter((x) => x.motif === motif && x.level === level).length >= 3, `${motif} ${level}`);
  for (const x of MOTIFS) {
    assert.match(x.source, /^https:\/\/lichess\.org\/training\//);
    assert.ok(x.it && x.en && x.name.it && x.tr.name.length === 3 && x.tr.text.length === 3, x.id);
    const c = new Chess(x.fen), m = c.move({ from: x.good[0].slice(0, 2), to: x.good[0].slice(2, 4), promotion: x.good[0][4] });
    assert.equal(m.san, x.san, x.id);
    for (const s of [x.it, x.en, ...x.tr.text]) assert.ok(s.includes(x.san), `${x.id}: la soluzione non è nel testo`);
    assert.ok(!x.name.it.includes(x.san));
  }
});
