// Interroga le tablebase di Lichess (risultato esatto fino a 7 pezzi). Solo in fase di sviluppo, mai nel plugin. Risposte in cache su file.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

export function probe(fen, dir) {
  const f = path.join(dir, 'tb-' + fen.replace(/[^A-Za-z0-9]+/g, '_') + '.json');
  if (!fs.existsSync(f)) {
    fs.mkdirSync(dir, { recursive: true });
    const out = execFileSync('curl', ['-sfG', '-A', 'chess-lessons-build/1.0 (open-source project)', 'https://tablebase.lichess.ovh/standard', '--data-urlencode', 'fen=' + fen], { encoding: 'utf8' });
    JSON.parse(out); fs.writeFileSync(f, out);
    execFileSync('sleep', ['1']);
  }
  return JSON.parse(fs.readFileSync(f, 'utf8'));
}
// Esito per chi muove: 'win' | 'draw' | 'loss'. Con la regola delle 50 mosse «cursed-win» e «blessed-loss» sono patte.
export const outcome = (c) => (c === 'win' || c === 'maybe-win' ? 'win' : c === 'loss' || c === 'maybe-loss' ? 'loss' : 'draw');
// Le mosse che conservano l'esito: in una mossa la categoria è quella dell'avversario.
export function keeping(tb) {
  const want = { win: 'loss', draw: 'draw', loss: 'win' }[outcome(tb.category)];
  return tb.moves.filter((m) => outcome(m.category) === want);
}
