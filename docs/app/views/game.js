import { lichessGame } from '../lichess.js';
import { lruPut } from '../lru.js';
import { $, S, isWhite, errText, clickable, date, me, outcomeOf, pageInfo, resName, setStatus, useFull, localeTag, pieceSrc } from './shared.js';
import { TC_ICON, esc, icon } from '../ui.js';
import { Chess } from '../lib/chess.js';
import { Engine } from '../engine.js';
import { annotatedPgn, classify as classifyImpl, evalWhite as evalWhiteImpl, refine } from '../analysis.js';
import { fmtSecs } from '../clock.js';
import { gameIdOf, isStandard, recentGames } from '../chesscom.js';
import { t } from '../i18n.js';
import { logErr } from '../errlog.js';
import { recordProgress } from './progress.js';
import { renderShareBlob, shareData } from '../share.js';
import { renderHead, summarize } from './review.js';
import { drawGraph, render, sanOf, showBest } from './board.js';

export async function loadList() {
  if (!me()) { setStatus($('game-status'), t('p.needMe')); return null; }
  setStatus($('game-status'), '');
  $('game-empty').hidden = true;
  $('game-list').innerHTML = '<div class="skel"></div>'.repeat(4);
  try { S.games = (await recentGames(me(), { months: 2, max: 40 })).filter(isStandard); }
  catch (e) {
    $('game-list').innerHTML = ''; $('game-empty').hidden = false;
    setStatus($('game-status'), errText(e), true);
    return null;
  }
  paintList();
  return S.games;
}
export function paintList() {
  setStatus($('game-status'), S.games.length ? '' : t('p.noGames'));
  $('game-list').hidden = false;
  const ul = $('game-list'); ul.innerHTML = '';
  $('game-empty').hidden = S.games.length > 0;
  S.games.slice(0, 15).forEach((g, i) => {
    const white = isWhite(g);
    const opp = white ? g.black : g.white, mine = white ? g.white : g.black;
    const o = outcomeOf(mine.result);
    const li = document.createElement('li');
    li.style.animationDelay = i * 25 + 'ms';
    li.innerHTML = `<span class="chip ${white ? 'w' : 'b'}"><img src="${pieceSrc({ color: white ? 'w' : 'b', type: 'k' })}" width="22" height="22" alt="${t(white ? 'p.white' : 'p.black')}"></span>
      <div class="mid"><b>${esc(opp.username)} ${opp.rating ? ` <span class="ev">(${esc(opp.rating)})</span>` : ''}</b><span>${icon(TC_ICON[g.time_class] || 'clock', 12)} ${esc(g.time_class)} · ${date(g.end_time)} · ${esc(resName(mine.result))}</span></div>
      <span class="res ${o}">${t('p.' + o)}</span>`;
    clickable(li, () => analyzeGame(g));
    ul.appendChild(li);
  });
}
$('btn-refresh').addEventListener('click', loadList);

// Partita Lichess (da link o dalla scheda aperta): solo se terminata; il permesso per lichess.org lo ha già chiesto chi chiama.
export async function analyzeLichessId(id) {
  setStatus($('game-status'), t('p.running'));
  try {
    const { lichessUser } = await chrome.storage.local.get('lichessUser');
    const g = await lichessGame(id, lichessUser || '');
    g.noStats = !g.meColor; g.meColor = g.meColor || 'white';   // se non sei uno dei due giocatori: revisione dal Bianco, senza statistiche
    $('more-src').open = false; setStatus($('game-status'), ''); analyzeGame(g);
  } catch (e) {
    logErr('lichess', e);
    const k = e && e.code === 'unfinished' ? 'src.liUnfinished' : e && e.code === 'variant' ? 'src.liVariant' : e && e.status === 404 ? 'src.liNoGame' : e && e.status === 429 ? 'src.liBusy' : 'src.liErr';
    setStatus($('game-status'), t(k), true);
  }
}

$('btn-current').addEventListener('click', async () => {
  const info = await pageInfo();
  if (info && info.lichessId) { analyzeLichessId(info.lichessId); return; }
  if (!info || !info.gameId) { setStatus($('game-status'), t('p.openGame')); return; }
  const same = (x) => gameIdOf(x) === info.gameId;
  let g = S.games.find(same);
  if (!g) {   // l'elenco può essere di prima che la partita finisse (o di Lichess): si riscarica
    const list = await loadList();
    if (!list) return;
    g = list.find(same);
  }
  if (!g) {
    setStatus($('game-status'), t('p.notFound'));
    return;
  }
  analyzeGame(g);
});

async function saveCache(key, an) {
  try { await lruPut(chrome.storage.local, 'an:index', key, an, { maxItems: 15, maxBytes: 3e6 }); }   // 15 analisi e 3 MB al massimo
  catch (e) { logErr('cache analisi', e); }
}

// Segnale discreto a fine analisi se non stai guardando il pannello: un «✓» sull'icona (nessun permesso in più).
export function notifyDone() {
  if (!document.hidden || !$('notify').checked) return;
  chrome.action.setBadgeBackgroundColor({ color: '#2e9d57' }); chrome.action.setBadgeText({ text: '✓' });
}
const clearBadge = () => chrome.action.setBadgeText({ text: '' });
document.addEventListener('visibilitychange', () => { if (!document.hidden) clearBadge(); });
clearBadge();

export const evalWhite = (i) => evalWhiteImpl(S.R, i);
export const classify = (i) => classifyImpl(S.R, i);

export async function analyzeGame(g) {
  if (!isStandard(g)) { setStatus($('game-status'), t('src.liVariant'), true); return; }
  const chess = new Chess();
  try { chess.loadPgn(g.pgn); } catch (e) { setStatus($('game-status'), t('p.badPgn'), true); return; }   // prima di toccare la revisione aperta
  const my = ++S.run;
  if (S.engine) S.engine.destroy();
  S.engine = new Engine(useFull());
  const hist = chess.history({ verbose: true });
  const rep = new Chess();
  const fens = [rep.fen()], sans = [];
  for (const m of hist) { rep.move(m.san); fens.push(rep.fen()); sans.push(m.san); }
  const finalOver = rep.isGameOver(), finalMate = rep.isCheckmate();

  const white = isWhite(g);
  S.R = { g, fens, sans, hist, an: [], cur: 0, white };
  $('game-empty').hidden = true; $('game-list').hidden = true;
  $('review').hidden = false; setStatus($('game-status'), ''); $('btn-pgn').disabled = true; $('btn-share').disabled = true; $('btn-social').disabled = true; $('btn-lichess').disabled = true;
  $('progress').classList.remove('done'); $('bar').style.width = '0%'; $('prog-label').textContent = t('p.running');
  renderHead(); $('acc').innerHTML = ''; $('best').innerHTML = ''; $('mistakes').innerHTML = ''; $('brilliants').innerHTML = '';
  $('review').scrollIntoView({ block: 'start' });
  render();

  const movetime = +$('speed').value;
  const ckey = `an:${gameIdOf(g) || g.url}:${movetime}:v2${useFull() ? 'f' : ''}`;
  const cached = (await chrome.storage.local.get(ckey))[ckey];
  if (my !== S.run) return;   // nel frattempo è stata aperta un'altra partita
  S.R.finalMate = finalMate; S.R.finalTurn = rep.turn();
  if (Array.isArray(cached) && cached.length === fens.length) {
    S.R.an = cached;
    $('bar').style.width = '100%';
    $('progress').classList.add('done');
    summarize(); drawGraph(); render(); recordProgress(); prepareShare();
    return;
  }
  try { await runEngine(my, fens, finalOver, movetime, ckey); }
  catch (err) {   // il motore non parte o si blocca (es. poca memoria): si dice, invece di restare «in corso»
    if (my !== S.run) return;   // motore chiuso perché si è passati ad altro
    logErr('motore', err);
    backToList(); setStatus($('game-status'), errText(err), true);
  }
}

async function runEngine(my, fens, finalOver, movetime, ckey) {
  // Passaggio 1: tutta la partita a tempo ridotto
  const t0 = performance.now();
  for (let i = 0; i < fens.length; i++) {
    if (my !== S.run) return;
    const isLast = i === fens.length - 1;
    if (isLast && finalOver) { S.R.an[i] = null; }
    else S.R.an[i] = await S.engine.analyze(fens[i], movetime);
    $('bar').style.width = Math.round(((i + 1) / fens.length) * 70) + '%';
    // stima: tempo medio per posizione × posizioni rimaste, +25% per l'approfondimento finale
    const eta = ((performance.now() - t0) / (i + 1)) * (fens.length - i - 1) * 1.25 / 1000;
    $('prog-label').textContent = t('p.step', { i: i + 1, n: fens.length }) + (i < fens.length - 1 ? t('p.eta', { s: fmtSecs(Math.max(1, Math.round(eta))) }) : '');
    if (i === S.R.cur || i % 4 === 0) { drawGraph(); showBest(); }
  }
  if (my !== S.run) return;
  summarize(); drawGraph(); render();           // risultati già consultabili
  // Passaggio 2: approfondimento delle sole posizioni critiche (errori, matti mancati, tattiche)
  const ms = Math.min(3000, Math.max(1200, movetime * 4));
  await refine(S.R, (fen, ms2) => S.engine.analyze(fen, ms2), { ms }, (k, n) => {
    $('bar').style.width = 70 + Math.round((k / n) * 30) + '%';
    $('prog-label').textContent = t('p.refine', { k, n });
  }, () => my !== S.run);
  if (my !== S.run) return;
  saveCache(ckey, S.R.an);
  $('progress').classList.add('done');
  notifyDone();
  $('acc').classList.remove('pop'); void $('acc').offsetWidth; $('acc').classList.add('pop');   // piccolo segnale visivo di analisi completata
  summarize(); drawGraph(); render(); recordProgress(); prepareShare();
}

function backToList() { $('review').hidden = true; $('game-list').hidden = false; $('game-empty').hidden = S.games.length > 0; if (S.engine) { S.engine.destroy(); S.engine = null; } S.run++; }

// Immagine di riepilogo: si prepara appena l'analisi è pronta, così «Condividi» può aprire subito il menu del telefono
// (Safari lo consente solo se non passa tempo tra il tocco e l'apertura).
const canShareFiles = !!navigator.canShare && navigator.canShare({ files: [new File([''], 'a.png', { type: 'image/png' })] });
$('btn-social').hidden = !canShareFiles;
const shareName = (R) => `aftermate_${R.g.white.username}_vs_${R.g.black.username}.png`;
async function shareFile(R) {
  const L = { locale: localeTag(), acc: t('sh.acc'), blunder: t('sh.blunder'), mistake: t('sh.mistake'), inacc: t('sh.inacc'), brill: t('sh.brill'), footer: t('sh.footer') };
  return new File([await renderShareBlob(shareData(R, R.cl), L, 'icons/logo.png')], shareName(R), { type: 'image/png' });
}
async function prepareShare() {
  const R = S.R;
  try { R.share = await shareFile(R); } catch (e) { logErr('immagine', e); }
}
function download(file) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(file);
  a.download = file.name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
$('btn-share').addEventListener('click', async () => {
  if (!S.R || !S.R.cl) return;
  download(S.R.share || await shareFile(S.R));
});
$('btn-social').addEventListener('click', async () => {
  if (!S.R || !S.R.cl) return;
  const file = S.R.share || await shareFile(S.R);
  try { await navigator.share({ files: [file] }); }
  catch (e) { if (e.name !== 'AbortError') { logErr('condivisione', e); download(file); } }   // menu non disponibile: si salva l'immagine
});
$('btn-lichess').addEventListener('click', async () => {
  if (!S.R || !S.R.cl) return;
  try {
    await navigator.clipboard.writeText(annotatedPgn(S.R, S.R.cl, S.R.g.pgn, (i, u) => sanOf(i, u)));
    setStatus($('game-status'), t('li.msg'));
  } catch { setStatus($('game-status'), t('li.fail'), true); }
  chrome.tabs.create({ url: 'https://lichess.org/paste' });
});
// Analisi approfondita della posizione corrente: solo a revisione completata (partita già finita), non altera il riepilogo né la cache.
$('btn-deep').addEventListener('click', async () => {
  if (!S.R || !S.engine || !$('progress').classList.contains('done')) return;
  const i = S.R.cur, run = S.run, btn = $('btn-deep');
  if (!S.R.an[i]) return;
  deepRunning = true; btn.disabled = true; $('deep-label').textContent = t('p.deepRun');
  try {
    const r = await S.engine.analyze(S.R.fens[i], 6000);
    if (run === S.run) (S.R.deep = S.R.deep || {})[i] = r;
  } catch (e) { if (run === S.run) logErr('analisi approfondita', e); }
  deepRunning = false;
  $('deep-label').textContent = t('p.deep'); updateDeep(); showBest();
});
// un solo calcolo alla volta: cambiando mossa mentre approfondisce, il pulsante resta spento
let deepRunning = false;
export const updateDeep = () => { $('btn-deep').disabled = deepRunning || !S.R || !S.engine || !$('progress').classList.contains('done') || !S.R.an[S.R.cur] || !!(S.R.deep && S.R.deep[S.R.cur]); };
$('btn-back').addEventListener('click', backToList);
$('btn-cancel').addEventListener('click', backToList);   // annulla l'analisi in corso e torna all'elenco
$('btn-pgn').addEventListener('click', () => {
  if (!S.R || !S.R.cl) return;
  const txt = annotatedPgn(S.R, S.R.cl, S.R.g.pgn, (i, u) => sanOf(i, u));
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([txt], { type: 'application/x-chess-pgn' }));
  a.download = `${S.R.g.white.username}_vs_${S.R.g.black.username}_${gameIdOf(S.R.g) || t('p.fileGame')}.pgn`;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
});
