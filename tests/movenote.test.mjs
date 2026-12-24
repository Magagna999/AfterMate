import test from 'node:test';
import assert from 'node:assert/strict';
import { noteText } from '../extension/movenote.js';

test('commenti alle partite modello: la mossa non viene ripetuta', () => {
  assert.equal(noteText('2.f4: il Gambetto di Re.', 3), 'Il Gambetto di Re.');
  assert.equal(noteText('3...Nf6: Steinitz sviluppa.', 6), 'Steinitz sviluppa.');
  assert.equal(noteText('8...Qh4+ disturba il re bianco.', 16), 'Disturba il re bianco.');
  assert.equal(noteText('30.Nc4 and Black resigns.', 59), 'Black resigns.');
  // un commento che parla di un'altra mossa resta com'è
  assert.equal(noteText('20.Bxd6 era migliore.', 41), '20.Bxd6 era migliore.');
  assert.equal(noteText('Il re va al sicuro.', 9), 'Il re va al sicuro.');
});
