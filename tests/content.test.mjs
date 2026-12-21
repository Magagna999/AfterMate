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
