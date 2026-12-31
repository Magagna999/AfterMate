// Partita contro il computer (scheda Allenati). Il motore gioca e basta: nessun suggerimento né valutazione durante la partita.
// Fair play: se nella scheda attiva c'è una partita di chess.com non finita, il computer non muove.
import { $, me, pageInfo, pieceImg, setStatus } from './shared.js';
import { esc } from '../ui.js';
import { Chess } from '../lib/chess.js';
import { Engine } from '../engine.js';
import { gameFromPgn } from '../pgn.js';
import { levelOf, outcome, randomMove, toPgn } from '../play.js';
import { OPPONENTS, beatenOf, opponentOf } from '../opponents.js';
import { refreshLooks } from './looks.js';
import { t } from '../i18n.js';
import { logErr } from '../errlog.js';
import { safeSet } from '../store.js';
import { analyzeGame } from './game.js';
import { trainHome } from './train.js';

const KEY = 'play:game';
const PEEKS = 3, PEEK_MS = 3000, MODES = ['same', 'blind'];   // modalità memoria: pezzi tutti uguali o invisibili
let G = null;          // { sans, color, level, mode, peeks, resigned, ranked, undone, won: [livelli appena vinti] }
let peek = 0, note = '';   // timer della sbirciata in corso; avviso di mossa non possibile
let mark = null;           // risposta a una domanda: case giuste, casa sbagliata e timer

// Domande dell'avversario in modalità memoria: «dov'è un tuo cavallo?». G.quiz = { type, color }, G.nextQuiz = semimossa da cui farla.
const quizGap = (min) => (min + Math.floor(Math.random() * 4)) * 2;
const squaresOf = (q) => chess.board().flat().filter((p) => p && p.type === q.type && p.color === q.color).map((p) => p.square);
const HOME = { k: ['e1', 'e8'], q: ['d1', 'd8'], r: ['a1', 'h1', 'a8', 'h8'], b: ['c1', 'f1', 'c8', 'f8'], n: ['b1', 'g1', 'b8', 'g8'] };
function maybeAsk() {
  if (!memory() || G.quiz || mark || peek || busy || blocked || failed || promo || !myTurn() || G.sans.length < G.nextQuiz) return;
  const list = chess.board().flat().filter((p) => p && p.type !== 'p');
  const recent = chess.history({ verbose: true }).slice(-2).map((m) => m.to);
  const older = list.filter((p) => !squaresOf(p).some((s) => recent.includes(s)));   // non ciò che si è appena visto muovere
  const moved = older.filter((p) => !HOME[p.type].includes(p.square));   // un pezzo mai mosso sarebbe una domanda troppo facile
  const pool = moved.length ? moved : older.length ? older : list, p = pool[Math.floor(Math.random() * pool.length)];
  G.quiz = { type: p.type, color: p.color }; sel = null; note = '';
  save();
}
const quizText = () => `${foeName(opponentOf(G.level))}: ${t(`pl.q.${G.quiz.type}.${G.quiz.color === G.color ? 'you' : 'me'}`)}`;
function answer(sq) {
  const ok = squaresOf(G.quiz), good = ok.includes(sq);
  note = good ? t('pl.quizRight') : t('pl.quizWrong', { sq: ok.join(', ') });
  if (good && G.peeks > 0) G.peeks--;   // risposta giusta: si recupera una sbirciata
  G.quiz = null; G.nextQuiz = G.sans.length + quizGap(3); save();
  mark = { ok, ko: good ? '' : sq, good, timer: setTimeout(() => { mark = null; note = ''; draw(); }, good ? 1200 : 2200) };
  draw();
}
let beaten = 0, level = 2;   // avversario più forte battuto; livello scelto nella preparazione
let chess = new Chess();
let engine = null, sel = null, promo = null, busy = false, blocked = false, failed = false, run = 0, kb = null;

const save = () => safeSet({ [KEY]: G });
// pezzi nascosti: a partita finita tornano visibili
const memory = () => (MODES.includes(G.mode) && !over() ? G.mode : '');
const myTurn = () => chess.turn() === G.color;
const over = () => outcome(chess, G.resigned);

function replay(sans) {
  const c = new Chess();
  for (const s of sans) c.move(s);
  return c;
}

function statusText() {
  const o = over();
  if (o) {
    if (o.result === '1/2-1/2') return t(o.reason === 'stalemate' ? 'pl.stalemate' : 'pl.draw');
    const won = (o.result === '1-0') === (G.color === 'w');
    return t(o.reason === 'resign' ? 'pl.resigned' : won ? 'pl.won' : 'pl.lost');
  }
  if (blocked) return t('pl.blocked');
  if (failed) return t('pl.error');
  if (!myTurn()) return t('pl.thinking');
  return t(chess.inCheck() ? 'pl.check' : 'pl.yourTurn');
}

const foeName = (o) => t(`op.${o.id}`);
const prizeText = (o) => (o.prize.pieces ? t('pl.prizeBoth', { pieces: t(`st.pz${PZ[o.prize.pieces]}`), board: t(`lk.${o.prize.board}`) }) : t('pl.prizeBoard', { board: t(`lk.${o.prize.board}`) }));
const PZ = { funny: 'Funny', pixel: 'Pixel', royal: 'Royal', stone: 'Stone' };

// Vittoria con scacco matto, senza mosse annullate: si sbloccano i premi fino a quel livello.
function claim(o) {
  if (!G.ranked || G.undone || o.reason !== 'mate' || (o.result === '1-0') !== (G.color === 'w') || G.level <= beaten) return;
  G.won = OPPONENTS.filter((x) => x.level > beaten && x.level <= G.level).map((x) => x.level);
  beaten = G.level;
  save();
  safeSet({ beaten }).then(refreshLooks);
}

function drawFoe() {
  const o = opponentOf(G.level), mode = G.mode === 'same' ? t('pl.modeSame') : G.mode === 'blind' ? t('pl.modeBlind') : '';
  $('play-foe').innerHTML = `<img src="avatars/${o.id}.svg" alt="" width="44" height="44"><span><b>${esc(foeName(o))}</b><small>${esc(t('pl.elo', { elo: levelOf(G.level).rating }))}${mode ? ` · ${esc(mode)}` : ''}${G.undone && o.level > beaten ? ` · ${esc(t('pl.noPrize'))}` : ''}</small></span>`;
  const won = G.won || [];
  $('play-prize').hidden = !won.length;
  if (won.length) $('play-prize').querySelector('p').textContent = `🏆 ${t('pl.unlocked')} ${won.map((l) => prizeText(opponentOf(l))).join(' · ')}`;
}

function draw() {
  const bd = $('pboard'), flip = G.color === 'b', rows = chess.board(), o = over();
  const last = chess.history({ verbose: true }).at(-1), foe = opponentOf(G.level);
  if (o) claim(o);
  drawFoe();
  maybeAsk();
  bd.dataset.look = foe.board;
  const hidden = memory(), show = hidden && peek ? '' : hidden;
  // in memoria niente pallini: direbbero che pezzo è
  const targets = sel && !hidden ? chess.moves({ square: sel, verbose: true }).map((m) => m.to) : [];
  bd.innerHTML = '';
  for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) {
    const rr = flip ? 7 - r : r, ff = flip ? 7 - f : f, p = rows[rr][ff], sq = 'abcdefgh'[ff] + (8 - rr);
    const d = document.createElement('div'); d.className = (rr + ff) % 2 ? 'd' : 'l';
    d.dataset.sq = sq; d.tabIndex = 0; d.setAttribute('role', 'button');
    d.setAttribute('aria-label', show ? sq : t('pc.label', { sq, piece: p ? `${t('pc.' + p.type)} ${t(p.color === 'w' ? 'pc.w' : 'pc.b2')}` : t('pc.empty') }));
    // durante una domanda l'ultima mossa non si mostra: suggerirebbe la risposta
    if (last && !G.quiz && !mark && (sq === last.from || sq === last.to)) d.classList.add('hl');
    if (sq === sel) d.classList.add('sel');
    if (targets.includes(sq)) d.classList.add('tgt');
    if (mark?.ok.includes(sq)) d.classList.add('qok');
    if (mark?.ko === sq) d.classList.add('qko');
    if (f === 0) d.insertAdjacentHTML('beforeend', `<span class="co r">${8 - rr}</span>`);
    if (r === 7) d.insertAdjacentHTML('beforeend', `<span class="co f">${'abcdefgh'[ff]}</span>`);
    if (p && !show) d.appendChild(pieceImg(p, foe.pieces));
    else if (p && show === 'same') d.insertAdjacentHTML('beforeend', `<span class="disc ${p.color}"></span>`);
    d.addEventListener('click', () => click(sq));
    d.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); kb = sq; click(sq); } });
    bd.appendChild(d);
  }
  if (kb) bd.querySelector(`[data-sq="${kb}"]`)?.focus({ preventScroll: true });
  setStatus($('play-status'), note || (G.quiz && !o ? quizText() : statusText()), (!!note && !mark?.good) || ((blocked || failed) && !o));
  $('play-status').classList.toggle('quiz', !!G.quiz && !o && !note);
  $('play-moves').hidden = !!hidden;
  $('play-memory').hidden = !hidden;
  if (hidden) {
    const san = chess.history().at(-1);
    $('play-last').textContent = san && !G.quiz && !mark ? t('pl.lastMove', { san }) : '';
    $('play-peek').querySelector('span').textContent = t('pl.peek', { n: PEEKS - G.peeks });
    $('play-peek').disabled = !!peek || !!G.quiz || !!mark || G.peeks >= PEEKS;
  }
  $('play-moves').textContent = chess.history().map((s, i) => (i % 2 ? s : `${i / 2 + 1}. ${s}`)).join(' ');
  $('play-promo').hidden = !promo;
  $('play-retry').hidden = !(blocked || failed) || !!o;
  $('play-undo').disabled = G.sans.length < (G.color === 'w' ? 1 : 2) || !!G.resigned;
  $('play-resign').hidden = !!o;
  $('play-analyze').hidden = !o || !G.sans.length;
  $('play-moves').scrollLeft = $('play-moves').scrollWidth;
  fit();
}

// In partita tutto sta in una schermata: la scacchiera prende lo spazio che resta, così la pagina non scorre.
function fit() {
  const box = $('pboardbox');
  box.style.width = '';
  if (!box.getClientRects().length) return;   // partita non a schermo
  window.scrollTo(0, 0);
  const rest = $('play').getBoundingClientRect().bottom - box.offsetHeight + parseFloat(getComputedStyle($('play').closest('main')).paddingBottom);
  box.style.width = `${Math.floor(Math.max(220, Math.min(box.offsetWidth, window.innerHeight - rest)))}px`;
}
window.addEventListener('resize', fit);

function click(sq) {
  if (busy || over() || !myTurn() || mark) return;
  if (G.quiz && memory()) return answer(sq);
  note = '';
  if (promo) { promo = null; sel = null; draw(); return; }   // un tocco sulla scacchiera annulla la scelta del pezzo
  if (sel && sel !== sq) {
    const found = chess.moves({ square: sel, verbose: true }).filter((m) => m.to === sq);
    if (found.length > 1) { promo = { from: sel, to: sq }; draw(); $('play-promo').querySelector('button')?.focus(); return; }
    if (found.length) return play({ from: sel, to: sq });
    if (memory()) { note = t('pl.illegal', { from: sel, to: sq }); sel = null; draw(); return; }
  }
  // in memoria si può partire da qualsiasi casa: selezionare solo le proprie rivelerebbe dove sono
  if (memory()) { sel = sel === sq ? null : sq; draw(); return; }
  const p = chess.get(sq);
  sel = p && p.color === G.color && sel !== sq ? sq : null;
  draw();
}

function play(move) {
  chess.move(move);
  G.sans = chess.history(); sel = null; promo = null; note = '';
  save(); draw(); reply();
}

// Mossa del computer. `run` annulla le risposte di partite chiuse o mosse tornate indietro.
async function reply() {
  if (!G || over() || myTurn() || busy) return;
  const my = run;
  busy = true; failed = false;
  try {
    const info = await pageInfo();
    if (my !== run) return;
    blocked = !!(info && info.inGame);
    if (blocked) return;
    const level = levelOf(G.level), started = Date.now();
    let uci = randomMove(chess, level);
    if (!uci) { engine = engine || new Engine(false, 16); uci = await engine.bestMove(chess.fen(), level); }   // poca memoria: per giocare basta
    await new Promise((r) => setTimeout(r, Math.max(0, 450 - (Date.now() - started))));   // una pausa: la mossa istantanea disorienta
    if (my !== run) return;
    chess.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });
    G.sans = chess.history();
    save();
  } catch (e) {
    if (my === run) { logErr('partita col computer', e); failed = true; engine?.destroy(); engine = null; }
  } finally {
    if (my === run) { busy = false; draw(); }
  }
}

// Interrompe il computer (nuova partita, mossa annullata, uscita).
function cancel() {
  run++; busy = false; blocked = false; failed = false; sel = null; promo = null; kb = null; note = '';
  clearTimeout(peek); peek = 0;
  clearTimeout(mark?.timer); mark = null;
  if (engine) { engine.destroy(); engine = null; }
}

function showGame() {
  $('play-setup').hidden = true; $('play-game').hidden = false;
  chess = replay(G.sans);
  draw(); reply();
}

function drawSetup() {
  $('play-foes').innerHTML = OPPONENTS.map((o) => `<button type="button" class="foe${o.level === level ? ' on' : ''}" aria-pressed="${o.level === level}" data-level="${o.level}"><img src="avatars/${o.id}.svg" alt="" width="52" height="52"><span><b>${esc(foeName(o))} <small>${esc(t('pl.elo', { elo: levelOf(o.level).rating }))}</small></b><small>${esc(t(`op.${o.id}.d`))}</small><small class="prize">${beaten >= o.level ? `✓ ${esc(t('pl.beaten'))}` : '🔒'} ${esc(prizeText(o))}</small></span></button>`).join('');
}

function pickMode(mode) {
  $('play-mode').querySelectorAll('button').forEach((x) => { const on = x.dataset.mode === mode; x.classList.toggle('on', on); x.setAttribute('aria-pressed', String(on)); });
  $('play-modenote').hidden = !mode;
}

function showSetup() {
  cancel();
  $('play-setup').hidden = false; $('play-game').hidden = true;
  level = G?.level || 2;
  pickMode(MODES.includes(G?.mode) ? G.mode : '');
  drawSetup();
}

async function open() {
  for (const id of ['train-empty', 'train-home', 'train-play', 'play-open', 'co-open']) $(id).hidden = true;
  $('play').hidden = false;
  const store = await chrome.storage.local.get([KEY, 'beaten']), saved = store[KEY];
  beaten = beatenOf(store.beaten);
  G = saved && Array.isArray(saved.sans) && /^[wb]$/.test(saved.color) ? saved : null;
  if (G) G.peeks = Number.isInteger(G.peeks) && G.peeks >= 0 ? G.peeks : 0;
  if (G && !Number.isInteger(G.nextQuiz)) G.nextQuiz = G.sans.length + quizGap(2);
  if (G && !(/^[kqrbn]$/.test(G.quiz?.type) && /^[wb]$/.test(G.quiz?.color))) G.quiz = null;
  if (G) { try { replay(G.sans); } catch { G = null; } }
  if (G) showGame(); else showSetup();
}

function close() {
  cancel();
  $('play').hidden = true; $('train-home').hidden = false;
  trainHome();
}

// dalla prima schermata: si va in Allenati e si apre la partita
$('play-home').addEventListener('click', () => { document.querySelector('.tab[data-tab=train]').click(); $('play-open').click(); });
$('play-open').addEventListener('click', open);
$('play-back').addEventListener('click', close);
document.querySelectorAll('#play-color button').forEach((b) => b.addEventListener('click', () => {
  document.querySelectorAll('#play-color button').forEach((x) => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', String(x === b)); });
}));
$('play-mode').addEventListener('click', (e) => { const b = e.target.closest('[data-mode]'); if (b) pickMode(b.dataset.mode); });
$('play-peek').addEventListener('click', () => {
  if (!G || peek || !memory() || G.peeks >= PEEKS) return;
  G.peeks++; save();
  peek = setTimeout(() => { peek = 0; draw(); }, PEEK_MS);
  draw();
});
$('play-start').addEventListener('click', () => {
  const pick = document.querySelector('#play-color button.on').dataset.color;
  cancel();
  G = { sans: [], color: pick === 'r' ? (Math.random() < 0.5 ? 'w' : 'b') : pick, level, mode: $('play-mode').querySelector('button.on').dataset.mode, peeks: 0, quiz: null, nextQuiz: quizGap(2), resigned: null, ranked: true };
  save(); showGame();
});
$('play-undo').addEventListener('click', () => {
  if (!G) return;
  cancel();
  // si torna all'ultima posizione in cui toccava a te
  do chess.undo(); while (chess.history().length && !myTurn());
  G.sans = chess.history(); G.resigned = null; G.undone = true; G.won = null; note = ''; G.quiz = null; G.nextQuiz = Math.max(G.nextQuiz, G.sans.length + 2);
  save(); draw(); reply();
});
$('play-resign').addEventListener('click', () => { if (!G || over()) return; cancel(); G.resigned = G.color; save(); draw(); });
$('play-new').addEventListener('click', showSetup);
$('play-foes').addEventListener('click', (e) => {
  const b = e.target.closest('[data-level]');
  if (!b) return;
  level = +b.dataset.level; drawSetup();
  $('play-foes').querySelector(`[data-level="${level}"]`).focus({ preventScroll: true });
});
$('play-use').addEventListener('click', async () => {
  const { prize } = opponentOf(G.won.at(-1));
  const all = G.won.map((l) => opponentOf(l).prize);
  const pieces = prize.pieces || all.findLast((p) => p.pieces)?.pieces;
  await safeSet({ board: prize.board, ...(pieces ? { pieces } : {}) });
  await refreshLooks();
  G.won = null; save(); drawFoe(); fit();
});
$('play-retry').addEventListener('click', reply);
$('play-promo').addEventListener('click', (e) => {
  const b = e.target.closest('[data-promo]');
  if (b && promo) play({ ...promo, promotion: b.dataset.promo });
});
$('play-analyze').addEventListener('click', () => {
  const o = over();
  if (!o) return;
  const game = gameFromPgn(toPgn(G.sans, { color: G.color, you: me() || t('pl.you'), cpu: foeName(opponentOf(G.level)), result: o.result }));
  game.meColor = G.color === 'w' ? 'white' : 'black';
  game.noStats = true;   // le partite col computer non entrano nei progressi
  document.querySelector('.tab[data-tab="game"]').click();
  analyzeGame(game);
});
