import test from 'node:test';
import assert from 'node:assert/strict';
import { Chess } from '../extension/lib/chess.js';
import { LESSONS } from '../extension/data/lessons.js';
import { GUIDES } from '../extension/data/guides.js';

const play = (line) => { const c = new Chess(); for (const m of line.split(' ')) assert.ok(c.move(m), `mossa illegale ${m} in «${line}»`); return c; };
const txt = (o) => [o.it, o.en];

test('ogni lezione appartiene a una guida esistente e ha una linea giocabile', () => {
  for (const [name, l] of Object.entries(LESSONS)) { assert.ok(GUIDES[name], name); play(l.line); }
});
test('le mosse chiave stanno dentro la linea, in ordine crescente, con testi in italiano e inglese', () => {
  for (const [name, l] of Object.entries(LESSONS)) {
    const n = l.line.split(' ').length;
    assert.ok(l.steps.length >= 3, `${name}: poche mosse chiave`);
    let prev = 0;
    for (const s of l.steps) {
      assert.ok(Number.isInteger(s.ply) && s.ply > prev && s.ply <= n, `${name}: ply ${s.ply}`); prev = s.ply;
      for (const t of txt(s)) assert.ok(t.length > 30 && t.length < 330 && /[.!?)]$/.test(t), `${name}/${s.ply}: ${t}`);
    }
  }
});
test('trappole e deviazioni: linee giocabili, testi completi, il vincitore è w o b', () => {
  for (const [name, l] of Object.entries(LESSONS)) {
    for (const tr of l.traps || []) { play(tr.line); assert.ok(['w', 'b'].includes(tr.side)); for (const t of [...txt(tr), ...txt(tr.name)]) assert.ok(t.length > 8, `${name}: ${tr.name.it}`); }
    for (const d of l.dev || []) { play(d.line); for (const t of [...txt(d), ...txt(d.name)]) assert.ok(t.length > 8, `${name}: ${d.name.it}`); }
  }
});
test('le trappole di matto finiscono davvero con un matto', () => {
  for (const tr of [LESSONS['Italian Game'].traps[0], LESSONS['Caro-Kann Defense'].traps[0]]) assert.ok(play(tr.line).isCheckmate(), tr.name.it);
  assert.ok(play(LESSONS["Petrov's Defense"].traps[0].line).inCheck());   // 5.Nc6+ è scacco (e vince la donna)
});
test('le lezioni coprono le aperture più giocate', () => {
  for (const n of ['Italian Game', 'Ruy Lopez', 'Sicilian Defense', 'French Defense', 'Caro-Kann Defense', "Queen's Gambit", 'London System', 'Scotch Game', "Petrov's Defense", 'Nimzo-Indian Defense', 'Catalan Opening']) assert.ok(LESSONS[n], n);
  assert.equal(Object.keys(LESSONS).length, Object.keys(GUIDES).length);   // ogni guida ha anche la lezione
});

test('se un commento comincia con una mossa numerata («6...Bb4+:»), è proprio la mossa mostrata', () => {
  for (const [name, l] of Object.entries(LESSONS)) {
    const sans = l.line.split(' ');
    for (const st of l.steps) for (const lang of ['it', 'en']) {
      const m = st[lang].match(/^(\d+)(\.{1,3})([^\s:]+)/); if (!m) continue;
      const want = [String(Math.ceil(st.ply / 2)), st.ply % 2 ? '.' : '...', sans[st.ply - 1]];
      assert.deepEqual([m[1], m[2], m[3].replace(/[!?]+$/, '')], want, `${name}/${lang}: «${st[lang].slice(0, 20)}» ≠ ${want.join('')}`);
    }
  }
});
