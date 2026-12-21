import test from 'node:test';
import assert from 'node:assert/strict';
import { Chess } from '../extension/lib/chess.js';
import { PUZZLES } from '../extension/data/puzzles.js';
import { LESSONS } from '../extension/data/lessons.js';
import { puzzleItems } from '../extension/training.js';
import { cleanItems } from '../extension/sanitize.js';

const before = (line, ply) => { const c = new Chess(); line.split(' ').slice(0, ply - 1).forEach((m) => c.move(m)); return c; };

test('ogni apertura con lezione ha almeno due puzzle', () => {
  for (const fam of Object.keys(LESSONS)) assert.ok((PUZZLES[fam] || []).length >= 2, fam);
  for (const fam of Object.keys(PUZZLES)) assert.ok(LESSONS[fam], `puzzle senza lezione: ${fam}`);
});
test('ogni puzzle: posizione legale, tocca al lato giusto, mosse buone legali, spiegazione in it/en', () => {
  for (const [fam, list] of Object.entries(PUZZLES)) for (const p of list) {
    const c = new Chess(p.fen);
    assert.equal(c.turn() === 'w', p.white, `${fam}/${p.ply}: lato`);
    assert.ok(p.good.length >= 1 && p.good.length <= 4, `${fam}/${p.ply}: mosse buone`);
    for (const u of p.good) assert.ok(c.moves({ verbose: true }).some((m) => m.from + m.to + (m.promotion || '') === u), `${fam}/${p.ply}: ${u} illegale`);
    assert.ok(['move', 'tactic'].includes(p.kind));
    for (const k of ['it', 'en']) assert.ok(p[k].length > 30, `${fam}/${p.ply}: testo ${k}`);
  }
});
test('i puzzle sono allineati alle lezioni (se cambi una lezione rigenera: node scripts/build-puzzles.cjs)', () => {
  for (const [fam, list] of Object.entries(PUZZLES)) {
    const l = LESSONS[fam];
    for (const p of list) {
      const line = p.kind === 'move' ? l.line : l.traps.find((t) => t.puzzle === p.ply)?.line;
      assert.ok(line, `${fam}/${p.ply}: lezione non trovata`);
      const c = before(line, p.ply);
      assert.equal(c.fen(), p.fen, `${fam}/${p.ply}: la posizione non coincide con la lezione`);
      assert.equal(c.move(line.split(' ')[p.ply - 1]).san, p.san);
      assert.ok(p.good.includes(new Chess(p.fen).moves({ verbose: true }).filter((m) => m.san === p.san).map((m) => m.from + m.to + (m.promotion || ''))[0]), `${fam}/${p.ply}: la mossa della lezione deve essere tra le buone`);
    }
  }
});
test('le trappole con puzzle hanno la semi-mossa del vincitore', () => {
  for (const [fam, l] of Object.entries(LESSONS)) for (const t of l.traps || []) if (t.puzzle) {
    assert.ok(t.puzzle <= t.line.split(' ').length, `${fam}: puzzle oltre la linea`);
    assert.equal(t.puzzle % 2 === 1, t.side === 'w', `${fam}/${t.name.it}: la mossa del puzzle deve essere del vincitore`);
  }
});
test('puzzleItems: esercizi validi per Allenati, con spiegazione nella lingua scelta', () => {
  const list = PUZZLES['Italian Game'];
  const it = puzzleItems(list, 'Giulia', 'Italian Game', 'it', 1700000000000), en = puzzleItems(list, 'Giulia', 'Italian Game', 'de', 1700000000000);
  assert.equal(it.length, list.length); assert.equal(cleanItems(it).length, it.length);          // passano i controlli dei dati salvati
  assert.equal(new Set(it.map((x) => x.id)).size, it.length);
  assert.ok(it.every((x) => x.me === 'giulia' && x.book && x.kind === 'line' && x.t === 1700000000));
  assert.equal(it[0].note, list[0].it); assert.equal(en[0].note, list[0].en);                    // le altre lingue mostrano l'inglese
});
