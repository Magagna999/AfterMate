// Scarica da Wikipedia (testo wiki) le mosse di partite celebri, le ripulisce dalle annotazioni e le verifica con chess.js.
//   node scripts/fetch-games.mjs               → stampa un rapporto (nessun file nel progetto)
//   node scripts/fetch-games.mjs --save DIR    → salva anche i testi grezzi in DIR
// Si usano SOLO le mosse (fatti): i commenti di Wikipedia non vengono copiati. Richiede rete verso en.wikipedia.org.
import { writeFileSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { Chess } from '../extension/lib/chess.js';

export const TITLES = [
  'Immortal Game', 'Evergreen Game', 'Morphy versus the Duke of Brunswick and Count Isouard', 'Game of the Century (chess)',
  'Lasker versus Bauer, Amsterdam, 1889', 'Rotlewi versus Rubinstein', 'Levitsky versus Marshall', 'Polish Immortal', 'Immortal Zugzwang Game',
  "Kasparov's Immortal", 'Deep Blue versus Kasparov, 1997, Game 6', 'Deep Blue versus Kasparov, 1996, Game 1', "Anand's Immortal",
  'Botvinnik versus Capablanca, AVRO 1938', 'Carlsen versus Nepomniachtchi, World Chess Championship 2021, Game 6', 'Peruvian Immortal', 'Uruguayan Immortal',
  'Immortal Draw', 'Immortal Losing Game', 'McDonnell–La Bourdonnais, match 4, game 16', 'Kasparov versus the World',
];
const UA = 'chess-lessons-build/1.0 (open-source project)';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
// curl (e non fetch di Node) perché rispetta il proxy dell'ambiente.
export async function raw(title) {
  const u = 'https://en.wikipedia.org/w/index.php?title=' + encodeURIComponent(title.replace(/ /g, '_')) + '&action=raw';
  for (let i = 0; i < 4; i++) {
    try { const t = execFileSync('curl', ['-sf', '--max-time', '30', '-A', UA, u], { encoding: 'utf8', maxBuffer: 20e6 }); if (t) return t; } catch { /* riprova */ }
    await sleep(4000 * (i + 1));
  }
  throw new Error('download fallito: ' + title);
}
// Mosse dalle parti in grassetto ('''1. e4 e5''') e dalle liste di mosse; tolte annotazioni, simboli e modelli.
export function movetext(wiki) {
  let s = wiki.replace(/<ref[^>]*\/>/g, '').replace(/<ref\b[^>]*>[\s\S]*?<\/ref>/g, '');   // prima le note «ref .../», poi quelle con testo
  s = s.replace(/\{\{chessAN\|([#+])\}\}/gi, '$1').replace(/\{\{chessAN\|[^}]*\}\}/gi, '').replace(/\{\{chesspunc\|[^}]*\}\}/gi, '');
  // segmenti di mosse: parti in grassetto o righe di elenco (;) che INIZIANO con un numero di mossa; si ragiona riga per riga
  const parts = [];
  for (const line of s.split('\n')) {
    const starts = (x) => /^\s*\d+\s*\.{1,3}\s*[A-Za-z0]/.test(x);
    if (line.startsWith(';') && starts(line.slice(1))) parts.push(line.slice(1));
    let prev = false;   // mossa del Nero scritta in un grassetto a parte («'''22. g3''' (see diagram) '''Rxc3'''»): si accetta solo se è un'unica mossa SAN accanto a un segmento numerato; legalità e numerazione successiva la verificano
    for (const m of line.matchAll(/'''(.+?)'''/g)) {
      if (starts(m[1])) { parts.push(m[1]); prev = true; }
      else if (prev && /^(O-O(-O)?|0-0(-0)?|[KQRBN]?[a-h]?[1-8]?x?[a-h][1-8](=[QRBN])?)[+#]?[!?]*$/.test(m[1].trim())) parts.push(m[1].trim());
      else prev = false;
    }
  }
  const tokens = parts.join(' ').replace(/(\d+)\s*(\.{1,3})\s+/g, '$1$2').replace(/\[\[[^\]|]*\|?([^\]]*)\]\]/g, '$1').replace(/&nbsp;|\u00a0/g, ' ').replace(/[!?]+/g, '').replace(/\(diagram\)/gi, '')
    .split(/\s+/).filter(Boolean);
  // numerazione: «N.» introduce la mossa del Bianco N, «N...» quella del Nero; deve combaciare con la posizione nella partita
  const moves = []; let err = null;
  for (const t of tokens) {
    const n = t.match(/^(\d+)(\.{1,3})(.*)$/);
    let san = t;
    if (n) {
      const no = +n[1], black = n[2].length > 1 || /^\.{2}/.test(n[2]);
      if (no !== Math.floor(moves.length / 2) + 1 || black !== (moves.length % 2 === 1)) { err = `numerazione: «${t}» alla semi-mossa ${moves.length + 1}`; break; }
      san = n[3];
    }
    if (!san || /^(1-0|0-1|1\/2-1\/2|½–½|1–0|0–1)$/.test(san)) continue;
    moves.push(san.replace(/0-0-0/g, 'O-O-O').replace(/0-0/g, 'O-O'));
  }
  moves.error = err;
  return moves;
}
export function verify(moves) {
  const c = new Chess(); const bad = [];
  for (let i = 0; i < moves.length; i++) { try { if (!c.move(moves[i])) { bad.push(i); break; } } catch { bad.push(i); break; } }
  return { ok: !bad.length, at: bad[0], plies: moves.length, mate: c.isCheckmate(), draw: c.isDraw(), fen: c.fen() };
}
// Controllo indipendente: i diagrammi della pagina ({{Chess diagram|fen=…}}) devono coincidere con posizioni della partita ricostruita.
export function diagrams(wiki) {
  const out = []; const re = /\{\{\s*chess diagram/gi; let m;
  while ((m = re.exec(wiki))) {
    let d = 0, j = m.index;                                  // fine del modello: parentesi graffe bilanciate
    for (; j < wiki.length; j++) { if (wiki.startsWith('{{', j)) { d++; j++; } else if (wiki.startsWith('}}', j)) { d--; j++; if (!d) break; } }
    const t = wiki.slice(m.index, j + 1), f = t.match(/\|\s*fen\s*=\s*([^|\n}]+)/i), foot = t.match(/\|\s*footer\s*=\s*([^|\n}]*)/i);
    if (f) out.push({ placement: f[1].trim().split(' ')[0], footer: (foot ? foot[1] : '').trim() });
  }
  return out;
}
export function crossCheck(moves, wiki) {
  const c = new Chess(), seen = new Set([c.fen().split(' ')[0]]);
  for (const m of moves) { try { c.move(m); } catch { break; } seen.add(c.fen().split(' ')[0]); }
  const ds = diagrams(wiki), hit = ds.filter((d) => seen.has(d.placement)), miss = ds.filter((d) => !seen.has(d.placement));
  return { total: ds.length, hit: hit.length, miss: miss.map((d) => d.footer.slice(0, 50)), finalOk: ds.length ? seen.has(ds[ds.length - 1].placement) && c.fen().split(' ')[0] === ds[ds.length - 1].placement : null };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const dir = process.argv.includes('--save') ? process.argv[process.argv.indexOf('--save') + 1] : null; if (dir) mkdirSync(dir, { recursive: true });
  for (const title of TITLES) {
    let w; try { w = await raw(title); } catch (e) { console.log('✘', title, e.message); continue; }
    if (dir) writeFileSync(`${dir}/${title.replace(/[^a-z0-9]+/gi, '_')}.txt`, w);
    const mv = movetext(w), v = verify(mv); if (mv.error) { console.log('✘', title.padEnd(58), mv.error); await sleep(2500); continue; }
    const x = crossCheck(mv, w);
    console.log(v.ok ? '✔' : '✘', title.padEnd(58), `${String(v.plies).padStart(3)} semi-mosse`, v.ok ? `${v.mate ? 'matto ' : ''}diagrammi ${x.hit}/${x.total}${x.finalOk ? ' (ultimo = posizione finale)' : ''}${x.miss.length ? ' non corrispondono: ' + x.miss.join(' | ') : ''}` : `illegale alla mossa ${v.at}: ${mv[v.at]}`);
    await sleep(2500);
  }
}
