import test from 'node:test';
import assert from 'node:assert/strict';
import { CONTENT } from '../extension/data/content-i18n.js';
import { GAMES } from '../extension/data/games.js';
import { MATES } from '../extension/data/mates.js';
import { ENDGAMES } from '../extension/data/endgames.js';
import { TACTICS } from '../extension/data/tactics.js';
import { pick, needsContent } from '../extension/studytext.js';

const tuple = (t, where) => { assert.ok(Array.isArray(t) && t.length === 3 && t.every((s) => typeof s === 'string' && s.length >= 4), where); };
const sameMoves = (a, b) => (a.match(/\b(?:O-O(?:-O)?|[KQRBN]?[a-h]?[1-8]?x?[a-h][1-8](?:=[QRBN])?[+#]?)\b/g) || []).filter((m) => /[+#=]|[a-h][1-8]/.test(m) && /^[KQRBN]|x|[a-h][1-8]/.test(m));

test('traduzioni dei contenuti: ogni voce ha es/de/fr, nessuna in più', () => {
  const sets = { games: GAMES, mates: MATES, endings: ENDGAMES, tactics: TACTICS };
  for (const [k, list] of Object.entries(sets)) {
    assert.deepEqual(Object.keys(CONTENT[k]).sort(), list.map((x) => x.id).sort(), `${k}: id non allineati`);
    for (const x of list) {
      const c = CONTENT[k][x.id];
      if (k === 'games') { tuple(c.event, `${x.id}.event`); tuple(c.why, `${x.id}.why`); }
      else if (k === 'mates') tuple(c, x.id);
      else { tuple(c.name, `${x.id}.name`); tuple(c.text, `${x.id}.text`); }
    }
  }
});

test('traduzioni: le mosse citate nel testo inglese compaiono uguali nelle altre lingue', () => {
  const chk = (en, tr, where) => { const m = sameMoves(en); for (const lang of tr) for (const mv of m) if (/[+#=x]/.test(mv) || /^[KQRBN]/.test(mv)) assert.ok(lang.includes(mv), `${where}: manca ${mv}`); };
  for (const x of TACTICS) { chk(x.en, CONTENT.tactics[x.id].text, x.id); }
  for (const x of ENDGAMES) { chk(x.en, CONTENT.endings[x.id].text, x.id); }
});

test('pick: it/en dal dato, es/de/fr dalla traduzione, altrimenti inglese', () => {
  const b = { it: 'ciao', en: 'hello' };
  assert.equal(pick(b, ['hola', 'hallo', 'salut'], 'it'), 'ciao');
  assert.equal(pick(b, ['hola', 'hallo', 'salut'], 'de'), 'hallo');
  assert.equal(pick(b, ['hola', 'hallo', 'salut'], 'fr'), 'salut');
  assert.equal(pick(b, undefined, 'es'), 'hello');
  assert.equal(pick(b, ['', 'x', 'y'], 'es'), 'hello');
  assert.ok(needsContent('es') && !needsContent('it') && !needsContent('en'));
});

import { GUIDES } from '../extension/data/guides.js';
import { GUIDES_TR } from '../extension/data/guides-i18n.js';
test('guide tradotte: ogni apertura ha es/de/fr con 3 paragrafi e le mosse citate coincidono', () => {
  assert.deepEqual(Object.keys(GUIDES_TR).sort(), Object.keys(GUIDES).sort());
  for (const [name, langs] of Object.entries(GUIDES_TR)) {
    assert.equal(langs.length, 3, name);
    langs.forEach((paras) => {
      assert.equal(paras.length, 3, name); assert.ok(paras.every((p) => p.length > 20), name);
      paras.forEach((p, i) => { for (const mv of GUIDES[name].en[i].match(/(?:\.\.\.|\b)[a-h]x?[a-h]?[1-8]\b|\b[KQRBN][a-h]?x?[a-h][1-8][+#]?|\bO-O\b/g) || []) if (/^[KQRBN]/.test(mv)) assert.ok(p.includes(mv), `${name}: manca ${mv}`); });
    });
  }
});

import { LESSONS } from '../extension/data/lessons.js';
import { LESSONS_TR } from '../extension/data/lessons-i18n.js';
test('lezioni tradotte: stessa struttura dei dati, es/de/fr per ogni testo, mosse citate coincidenti', () => {
  const moves = (s) => (s.match(/\b[KQRBN][a-h]?x?[a-h][1-8][+#]?|\bO-O(?:-O)?\b|\b[a-h]x[a-h][1-8][+#]?(?:=[QRBN])?|\b[a-h][1-8][+#]?(?:=[QRBN])?\b/g) || []).filter((m) => /^[KQRBN]|^O-O/.test(m));
  const tuple = (t, w) => { assert.ok(Array.isArray(t) && t.length === 3 && t.every((s) => typeof s === 'string' && s.length > 3), w); };
  assert.deepEqual(Object.keys(LESSONS_TR).sort(), Object.keys(LESSONS).sort());
  for (const [name, l] of Object.entries(LESSONS)) {
    const T = LESSONS_TR[name];
    assert.equal(T.s.length, l.steps.length, `${name}: passi`); assert.equal(T.t.length, (l.traps || []).length, `${name}: trappole`); assert.equal(T.d.length, (l.dev || []).length, `${name}: deviazioni`);
    l.steps.forEach((s, i) => { tuple(T.s[i], `${name} s${i}`); T.s[i].forEach((x, k) => { for (const mv of moves(s.en)) assert.ok(x.includes(mv), `${name} s${i} [${k}]: manca ${mv}`); }); });
    (l.traps || []).forEach((s, i) => { tuple(T.t[i].n, `${name} t${i}.n`); tuple(T.t[i].x, `${name} t${i}.x`); T.t[i].x.forEach((x, k) => { for (const mv of moves(s.en)) assert.ok(x.includes(mv), `${name} t${i} [${k}]: manca ${mv}`); }); });
    (l.dev || []).forEach((s, i) => { tuple(T.d[i].n, `${name} d${i}.n`); tuple(T.d[i].x, `${name} d${i}.x`); T.d[i].x.forEach((x, k) => { for (const mv of moves(s.en)) assert.ok(x.includes(mv), `${name} d${i} [${k}]: manca ${mv}`); }); });
  }
});

import { PUZZLES } from '../extension/data/puzzles.js';
import { puzzleText } from '../extension/studytext.js';
test('puzzle: ogni spiegazione ha la traduzione es/de/fr (ripresa dalla lezione)', () => {
  for (const [fam, list] of Object.entries(PUZZLES)) for (const p of list) {
    assert.ok([...LESSONS[fam].steps, ...(LESSONS[fam].traps || [])].some((s) => s.it === p.it && s.en === p.en), `${fam} ${p.ply}: testo diverso dalla lezione (rigenera o allinea i puzzle)`);
    for (const lang of ['es', 'de', 'fr', 'pt']) {
      const x = puzzleText(p, LESSONS[fam], LESSONS_TR[fam], lang);
      assert.ok(x && x !== p.en, `${fam} ${p.ply} ${lang}: senza traduzione`);
    }
  }
});

import { PT_TEXT } from '../extension/data/pt-text.js';
import { MOTIFS } from '../extension/data/motifs.js';
import { STRATEGY } from '../extension/data/strategy.js';
test('portoghese: ogni testo di studio inglese ha la traduzione, con le stesse mosse', () => {
  const en = [];
  for (const g of Object.values(GUIDES)) en.push(...g.en);
  for (const l of Object.values(LESSONS)) { en.push(...l.steps.map((s) => s.en)); for (const x of [...(l.traps || []), ...(l.dev || [])]) en.push(x.name.en, x.en); }
  for (const list of Object.values(PUZZLES)) en.push(...list.map((p) => p.en));
  for (const g of GAMES) en.push(g.why.en, g.event.en);
  en.push(...MATES.map((m) => m.en));
  for (const x of [...ENDGAMES, ...TACTICS, ...MOTIFS, ...STRATEGY]) en.push(x.name.en, x.en);
  const moves = (s) => (s.match(/\b[KQRBN][a-h1-8]?x?[a-h][1-8]|\bO-O(?:-O)?|\b[a-h]x[a-h][1-8]/g) || []);
  for (const s of en) {
    assert.ok(PT_TEXT[s], `manca: ${s}`);
    for (const mv of moves(s)) assert.ok(PT_TEXT[s].includes(mv), `${mv} manca in: ${PT_TEXT[s]}`);
    assert.equal(pick({ en: s }, undefined, 'pt'), PT_TEXT[s]);
  }
});
