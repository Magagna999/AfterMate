// Esporta gli esercizi in un file di testo che Anki sa importare («File → Importa»): fronte, retro, etichetta.
import { sanFor } from './training.js';

const clean = (s) => String(s ?? '').replace(/[\t\r\n]+/g, ' ');
const esc = (s) => clean(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const lichessUrl = (fen) => 'https://lichess.org/analysis/standard/' + encodeURI(String(fen).replace(/ /g, '_'));

/**
 * items: esercizi di Allenati. text: { findW, findB, link, also } = testi già tradotti.
 * Fronte: consegna + posizione (FEN) + collegamento alla scacchiera di analisi; retro: mossa migliore e alternative accettabili.
 */
export function ankiTsv(items, text) {
  const rows = items.map((it) => {
    const alt = (it.good || []).slice(1).map((u) => sanFor(it.fen, u)).filter((s) => s && s !== it.bestSan);
    const front = `${esc(it.white ? text.findW : text.findB)}<br><code>${esc(it.fen)}</code><br><a href="${esc(lichessUrl(it.fen))}">${esc(text.link)}</a>`;
    const back = `<b>${esc(it.bestSan)}</b>${it.ev ? ` (${esc(it.ev)})` : ''}${alt.length ? `<br>${esc(text.also)} ${esc(alt.join(', '))}` : ''}`;
    return [front, back, 'AfterMate'].join('\t');
  });
  return ['#separator:tab', '#html:true', '#tags column:3', ...rows].join('\n') + '\n';
}
