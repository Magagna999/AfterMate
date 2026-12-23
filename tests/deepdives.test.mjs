import test from 'node:test';
import assert from 'node:assert/strict';
import { Chess } from '../extension/lib/chess.js';
import { DEEPDIVES } from '../extension/data/deepdives.js';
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
