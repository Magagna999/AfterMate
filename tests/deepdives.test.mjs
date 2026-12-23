import test from 'node:test';
import assert from 'node:assert/strict';
import { Chess } from '../extension/lib/chess.js';
import { DEEPDIVES } from '../extension/data/deepdives.js';
import { DEEPNOTES } from '../extension/data/deepnotes.js';
import { GUIDES } from '../extension/data/guides.js';

const play = (line) => { const c = new Chess(); for (const m of line.split(' ')) assert.ok(c.move(m), `mossa illegale ${m} in «${line}»`); };

test('approfondimenti: apertura con guida, linee legali, testi it/en', () => {
  for (const [name, d] of Object.entries(DEEPDIVES)) {
    assert.ok(GUIDES[name], name);
    for (const r of d.repertoire) play(r.line);
    for (const x of d.sections.flatMap((s) => s.items)) { play(x.line); assert.ok(x.it.length > 30 && x.en.length > 30, x.name.it); assert.ok(['w', 'b'].includes(x.side)); }
    for (const x of d.sections.flatMap((s) => s.items)) for (const k of ['w', 'b', 'x']) if (x[k]) assert.ok(x[k].it && x[k].en, `${x.name.en} ${k}`);
  }
});

test('approfondimenti: partite modello legali, con commenti it/en e fonte', () => {
  for (const d of Object.values(DEEPDIVES)) for (const g of d.models) {
    play(g.line); const m = g.line.split(' ');
    assert.ok(g.it && g.en && ['w', 'b'].includes(g.side) && g.source.startsWith('https://en.wikipedia.org/wiki/'), g.name.it);
    for (const [p, n] of Object.entries(g.notes)) assert.ok(+p >= 1 && +p <= m.length && n[0] && n[1], `${g.name.en} ${p}`);
  }
});

test('approfondimenti: ogni mossa di ogni linea ha la sua spiegazione', () => {
  for (const [name, d] of Object.entries(DEEPDIVES)) {
    for (const x of d.sections.flatMap((s) => s.items)) x.line.split(' ').forEach((_, i, m) => {
      const n = DEEPNOTES[name][m.slice(0, i + 1).join(' ')];
      assert.ok(n && n[0] && n[1], `${x.name.en}, semi-mossa ${i + 1}`);
    });
  }
});
