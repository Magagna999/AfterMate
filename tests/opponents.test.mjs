import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { OPPONENTS, beatenOf, isUnlocked, ownerOf } from '../extension/opponents.js';
import { LEVELS } from '../extension/play.js';
import { buildBackup, parseBackup } from '../extension/backup.js';

const file = (f) => existsSync(new URL(`../extension/${f}`, import.meta.url));

test('un avversario per livello, con avatar, caselle e pezzi presenti', () => {
  assert.deepEqual(OPPONENTS.map((o) => o.level), LEVELS.map((l) => l.id));
  for (const o of OPPONENTS) {
    assert.ok(file(`avatars/${o.id}.svg`), o.id);
    for (const c of ['l', 'd']) assert.ok(file(`boards/${o.board}-${c}.svg`), o.board);
    assert.ok(file(`pieces/${o.pieces}/wk.${o.pieces === 'stone' ? 'webp' : 'svg'}`), o.pieces);
  }
});

test('sblocchi: liberi da subito, poi un premio per avversario battuto', () => {
  for (const p of ['classic', 'modern', 'geo']) assert.ok(isUnlocked('pieces', p, 0), p);
  for (const b of ['green', 'brown', 'blue', 'slate']) assert.ok(isUnlocked('board', b, 0), b);
  assert.ok(!isUnlocked('pieces', 'funny', 0) && isUnlocked('pieces', 'funny', 1));
  assert.ok(!isUnlocked('pieces', 'stone', 3) && isUnlocked('pieces', 'stone', 4));
  assert.ok(isUnlocked('pieces', 'funny', 4), 'battere un livello alto vale anche per i più bassi');
  assert.equal(ownerOf('board', 'night').id, 'ottone');
  assert.deepEqual([beatenOf(undefined), beatenOf('3'), beatenOf(-2), beatenOf(99)], [0, 0, 0, 5]);
});

test('gli avversari battuti entrano nel backup', () => {
  const b = parseBackup(JSON.stringify(buildBackup({ beaten: 3 }, '1.1.0')));
  assert.equal(b.settings.beaten, 3);
});
