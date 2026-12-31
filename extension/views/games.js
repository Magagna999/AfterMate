// Studio delle partite celebri: per giocatore o tutte insieme, partita da scorrere con i commenti, «trova la mossa del vincitore»
// e partita guidata (muovi tu, l'avversario risponde come nella partita vera).
import { $, boardHtml, focusIn, levelChips, saveItems, searchBox, applySearch, pieceSrc } from './shared.js';
import { safeSet } from '../store.js';
import { cleanProg } from '../sanitize.js';
import { esc, icon, sparkArea } from '../ui.js';
import { Chess } from '../lib/chess.js';
import { getLang, t } from '../i18n.js';
import { pick, needsContent } from '../studytext.js';
import { gameItems } from '../training.js';

let CT = {}, data = null, all = [], lvl = 0, mode = 'players', player = null, cur = null, ply = 0, fens = [], lasts = [], play = null, prog = {};
const chunks = {};
const LV = ['op.lv1', 'op.lv2', 'op.lv3'];
const fmt = (x) => (x > 0 ? '+' : '') + x.toFixed(1);
const resTxt = (r) => (r === '1-0' ? t('op.winW') : r === '0-1' ? t('op.winB') : t('gm.draw'));
const label = (g, i) => `${Math.ceil(i / 2)}${i % 2 ? '.' : '...'}${g.moves.split(' ')[i - 1]}`;
const opening = (g) => [g.eco, getLang() === 'it' ? g.opIt || g.opening : g.opEn || g.opening].filter(Boolean).join(' ');
const byYear = (a, b) => (a.year || 9999) - (b.year || 9999);

// Un solo elenco: le partite commentate della raccolta e quelle di Wikipedia (se una partita c'è in entrambe, vale una volta).
async function load() {
  if (data) return;
  const [{ PLAYERS, FAMOUS, EXTRA }, { GAMES }] = await Promise.all([import('../data/famous/index.js'), import('../data/games.js')]);
  if (needsContent(getLang())) CT = (await import('../data/content-i18n.js')).CONTENT;
  const wiki = new Map(GAMES.map((g) => [g.id, g]));
  all = [
    ...FAMOUS.map((g) => ({ ...g, id: g.wiki || g.id, key: g.id, commented: true, why: wiki.get(g.wiki)?.why, source: wiki.get(g.wiki)?.source })),
    ...EXTRA.map((x) => ({ ...wiki.get(x.wiki), ...x, id: x.wiki })),
  ];
  data = { PLAYERS };
}
// Mosse, commenti e valutazioni di una partita commentata stanno in file da 25 partite, caricati solo quando servono.
async function full(g) {
  if (!g.commented || g.moves) return g;
  chunks[g.chunk] ||= (await import(`../data/famous/c${g.chunk}.js`)).default;
  return Object.assign(g, chunks[g.chunk][g.key]);
}

function replay(g) {
  const c = new Chess(); fens = [c.fen()]; lasts = [null];
  for (const m of g.moves.split(' ')) { const mv = c.move(m); fens.push(c.fen()); lasts.push(mv); }
}
const boardNow = (id = '') => boardHtml(fens[ply], lasts[ply] ? [lasts[ply].from, lasts[ply].to] : null, id);

// segno accanto alla partita: da riprendere, oppure finita (con la percentuale migliore)
const mark = (g) => { const x = prog[g.id]; return !x ? '' : x.p ? `<span class="gmk">${t('gm.ongoing')}</span>` : x.best !== undefined ? `<span class="gmk done">✓ ${x.best}%</span>` : ''; };
const card = (g) => `<button type="button" class="opfam gcard" data-game="${esc(g.id)}" data-k="${esc(`${opening(g)} ${g.opEn || ''}`)}">${mark(g)}<b>${esc(g.white)} – ${esc(g.black)}</b>
  <span class="ev">${g.year || '?'} · ${esc(resTxt(g.result))} · ${esc(t(LV[g.level - 1]))}${opening(g) ? ` · ${esc(opening(g))}` : ''}</span></button>`;
const tabs = () => `<div class="srcsw gmsw" role="group">${[['players', 'gm.players'], ['all', 'gm.allGames']].map(([m, k]) => `<button type="button" data-gmode="${m}" class="${mode === m ? 'on' : ''}" aria-pressed="${mode === m}">${t(k)}</button>`).join('')}</div>`;
const gamesOf = (id) => all.filter((g) => g.p === id).sort(byYear);

function playersHtml() {
  const one = (p) => { const n = gamesOf(p.id).length; return n ? `<button type="button" class="opfam gcard" data-player="${esc(p.id)}"><b>${esc(p.name)}</b><span class="ev">${t('gm.count', { n })}</span></button>` : ''; };
  const champs = data.PLAYERS.filter((p) => p.champ).sort((a, b) => a.champ - b.champ), rest = data.PLAYERS.filter((p) => !p.champ);
  const last = all.filter((g) => prog[g.id]?.p).sort((a, b) => prog[b.id].at - prog[a.id].at)[0];
  // senza ricerca si vedono i giocatori; cercando (nome, avversario, anno, apertura) compaiono direttamente le partite
  return `<div data-idle>${last ? `<button type="button" class="opfam gresume" data-resume="${esc(last.id)}"><span class="ev">${t('gm.resume')}</span><b>${esc(last.white)} – ${esc(last.black)}</b></button>` : ''}
    <h5 class="lsh">${t('gm.champions')}</h5><div class="opfams two">${champs.map(one).join('')}</div><h5 class="lsh">${t('gm.others')}</h5><div class="opfams two">${rest.map(one).join('')}</div>
    <h5 class="lsh">${t('gm.noPlayer')}</h5><div class="opfams">${all.filter((g) => !g.p).map(card).join('')}</div></div>
    <div class="opfams" data-found hidden>${all.slice().sort(byYear).map(card).join('')}</div>`;
}
function listHtml() {
  const body = mode === 'players' ? playersHtml() : `${levelChips('data-gl', lvl, 'gm.all')}<div class="opfams">${all.filter((g) => !lvl || g.level === lvl).sort(byYear).map(card).join('')}</div>`;
  return `<p class="ev">${t('gm.intro')}</p>${tabs()}${searchBox('gm-out')}${body}<p class="ev small">${t('gm.srcNote')}</p>`;
}
function playerHtml(p) {
  const own = gamesOf(p.id), also = all.filter((g) => g.p !== p.id && (g.wp === p.id || g.bp === p.id)).sort(byYear);
  return `<button type="button" class="link" id="gm-up">${icon('prev', 14)}<span>${t('gm.back')}</span></button>
    <h3 class="oph">${esc(p.name)}</h3>${p.champ ? `<div class="gchips"><span class="gchip">${t('gm.champ')}</span></div>` : ''}
    <div class="opfams">${own.map(card).join('')}</div>${also.length ? `<h5 class="lsh">${t('gm.alsoIn')}</h5><div class="opfams">${also.map(card).join('')}</div>` : ''}`;
}

const itNote = (g) => (g.commented && getLang() !== 'it' ? `<p class="ev small">${t('gm.itOnly')}</p>` : '');
const commentAt = (g, n) => (g.comments && n ? `<p><b>${esc(label(g, n))}</b> ${esc(g.comments[n - 1])}</p>` : `<p class="ev">${t('gm.start')}</p>`);
const lessonsHtml = (g) => (g.lessons?.length ? `<div class="card"><h4>${icon('bulb', 14)}${t('gm.lessons')}</h4><ul class="tips">${g.lessons.map((l) => `<li>${esc(l)}</li>`).join('')}</ul></div>` : '');

function moveListHtml(g) {
  return g.moves.split(' ').map((m, i) => `${i % 2 ? '' : `<span class="mn">${i / 2 + 1}.</span>`}<button type="button" class="gmv${i + 1 === ply ? ' on' : ''}" data-ply="${i + 1}">${esc(m)}</button>`).join(' ');
}
// luogo della partita: se l'evento nomina già la città, non la si ripete
function place(g) {
  const site = String(g.site || '').split(', ');
  if (g.event && g.event.includes(site[0])) site.shift();
  return [g.event, ...site].filter(Boolean).join(', ');
}
function detailHtml(g) {
  const ev = g.evals, e = ev[ply] ?? 0, tr = CT.games?.[g.id];
  const why = g.why ? pick(g.why, tr?.why, getLang()) : '', evt = typeof g.event === 'string' ? place(g) : pick(g.event, tr?.event, getLang());
  const moments = g.moments.map((m) => `<button type="button" class="link gmom" data-ply="${m.ply}">${esc(label(g, m.ply))}: ${esc(t('gm.moment', { a: fmt(m.before), b: fmt(m.after) }))}</button>`).join('');
  const trainBtn = g.quiz.length ? `<button type="button" class="btn block" id="gm-train"><span>${t('gm.train', { n: g.quiz.length })}</span></button><p class="ev small" id="gm-msg" role="status"></p>` : '';
  return `<button type="button" class="link" id="gm-back">${icon('prev', 14)}<span>${t('gm.back')}</span></button>
    <h3 class="oph">${esc(g.white)} – ${esc(g.black)}</h3>
    <div class="gchips"><span class="gchip">${esc(resTxt(g.result))}</span><span class="gchip">${esc(t(LV[g.level - 1]))}</span><span class="gchip">${g.year || '?'}</span></div>
    <p class="ev">${esc(evt)}${opening(g) ? ` · ${esc(opening(g))}` : ''}</p>
    <button type="button" class="btn primary block" id="gm-play"><span>${t('gm.play')}</span></button>${itNote(g)}
    <div class="stage">${boardNow('gm-board')}
    <div class="controls"><button type="button" class="icon-btn" data-go="first" aria-label="${esc(t('h.first'))}">${icon('first', 18)}</button><button type="button" class="icon-btn" data-go="prev" aria-label="${esc(t('h.prev'))}">${icon('prev', 18)}</button>
      <span id="gm-lab">${ply ? esc(label(g, ply)) : '–'}</span><button type="button" class="icon-btn" data-go="next" aria-label="${esc(t('h.next'))}">${icon('next', 18)}</button><button type="button" class="icon-btn" data-go="last" aria-label="${esc(t('h.last'))}">${icon('last', 18)}</button></div></div>
    ${g.comments ? `<div class="card gmcom" id="gm-com" aria-live="polite">${commentAt(g, ply)}</div>` : ''}
    <p class="ev gmev" id="gm-ev">${esc(t('gm.eval'))}: <b>${fmt(e)}</b></p>
    ${g.context ? `<div class="card"><h4>${icon('book', 14)}${t('gm.context')}</h4>${g.context.split(/\n\n+/).map((x) => `<p>${esc(x)}</p>`).join('')}</div>` : ''}
    ${why ? `<div class="card"><h4>${icon('bulb', 14)}${t('gm.why')}</h4><p>${esc(why)}</p></div>` : ''}
    <div class="card gmgraph">${sparkArea(ev.map((x) => Math.max(-5, Math.min(5, x))), { id: 'gmg' })}</div>
    ${moments ? `<h5 class="lsh">${t('gm.moments')}</h5><div class="gmoms">${moments}</div>` : ''}
    ${lessonsHtml(g)}
    ${trainBtn}
    <h5 class="lsh">${t('gm.movesH')}</h5><div class="gmoves" id="gm-moves">${moveListHtml(g)}</div>
    ${g.source ? `<p class="ev small">${t('gm.src')} <a href="${esc(g.source)}" target="_blank" rel="noopener noreferrer">Wikipedia</a> (CC BY-SA 4.0).</p>` : ''}`;
}

// ---------- Partita guidata ----------
// play = { side, sel, tries, hint, found, total, note }; `ply` è la posizione sulla scacchiera.
const mine = (i) => (i % 2 === 0) === (play.side === 'w');   // la semimossa i (da 0) tocca a chi gioca
const next = () => lasts[ply + 1];
const over = () => ply >= fens.length - 1;

function chooseHtml(g) {
  const sides = g.result === '0-1' ? ['b', 'w'] : ['w', 'b'], x = prog[g.id];
  const resume = x?.p ? `<button type="button" class="btn primary block" id="gm-resume"><span>${esc(t('gm.resumeAt', { n: Math.floor(x.p / 2) + 1 }))}</span></button>` : '';
  return `<button type="button" class="link" id="gm-back">${icon('prev', 14)}<span>${t('gm.exit')}</span></button>
    <h3 class="oph">${esc(g.white)} – ${esc(g.black)}</h3><p>${t('gm.choose')}</p>${resume}
    ${sides.map((s) => `<button type="button" class="btn block" data-side="${s}"><span>${esc(t(s === 'w' ? 'gm.asW' : 'gm.asB', { name: s === 'w' ? g.white : g.black }))}</span></button>`).join('')}`;
}
function guideBoard() {
  const flip = play.side === 'b', board = new Chess(fens[ply]).board(), last = lasts[ply], from = play.hint && !over() ? next().from : '';
  let h = '';
  for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) {
    const y = flip ? 7 - r : r, x = flip ? 7 - f : f, sq = 'abcdefgh'[x] + (8 - y), p = board[y][x];
    const cls = [(x + y) % 2 ? 'd' : 'l', last && (sq === last.from || sq === last.to) ? 'hl' : '', sq === play.sel ? 'sel' : '', sq === from ? 'hint' : '', sq === play.bad ? 'bad' : ''].filter(Boolean).join(' ');
    h += `<button type="button" class="${cls}" data-sq="${sq}" aria-label="${sq}">${p ? `<img src="${pieceSrc(p)}" alt="">` : ''}</button>`;
  }
  return `<div class="mini big gboard" id="gm-gboard">${h}</div>`;
}
function guideHtml(g) {
  if (!play.side) return chooseHtml(g);
  const turn = !over() && mine(ply);
  const status = over() ? t('gm.done', { n: play.found, t: play.total }) : play.note || (turn ? t('gm.yourTurn') : t('gm.theirTurn'));
  return `<button type="button" class="link" id="gm-back">${icon('prev', 14)}<span>${t('gm.exit')}</span></button>
    <div class="stage">${guideBoard()}</div>
    <div class="tbar"><i></i></div><p class="ev small gcount">${t('gm.moveOf', { n: Math.min(Math.floor(ply / 2) + 1, Math.ceil(cur.plies / 2)), t: Math.ceil(cur.plies / 2) })}</p>
    <p class="gstatus" role="status">${esc(status)}</p>
    <div class="row gbtns">${over() ? `<button type="button" class="btn primary" id="gm-again"><span>${t('gm.again')}</span></button>`
    : turn ? `<button type="button" class="btn" id="gm-hint"><span>${t(play.hint ? 'gm.show' : 'gm.hint')}</span></button>`
      : `<button type="button" class="btn primary" id="gm-next"><span>${t('gm.next')}</span></button>`}</div>
    ${g.comments ? `<div class="card gmcom" aria-live="polite">${ply ? commentAt(g, ply) : `<p>${esc(g.context.split(/\n\n+/)[0])}</p>`}</div>` : ''}
    ${over() ? `<p><b>${esc(resTxt(g.result))}</b></p>${lessonsHtml(g)}` : ''}`;
}
// Avanzamento della partita guidata: si salva a ogni mossa, così si può chiudere e riprendere.
function keep() {
  const old = prog[cur.id], done = over(), pct = play.total ? Math.round((play.found / play.total) * 100) : 0;
  const best = done ? Math.max(pct, old?.best ?? 0) : old?.best;
  prog[cur.id] = { s: play.side, p: done ? 0 : ply, f: play.found, n: play.total, at: Date.now(), ...(best === undefined ? {} : { best }) };
  safeSet({ 'gm:prog': prog });
}
function startGuide(side, from) {
  play = { side, sel: null, hint: false, found: from?.f || 0, total: from?.n || 0, tries: 0, note: '', bad: '' };
  ply = from ? Math.min(from.p, fens.length - 1) : 0; draw(); window.scrollTo(0, 0);
}
const resumeGuide = () => { const x = prog[cur.id]; startGuide(x.s, x); focusIn('gm-out', '#gm-next, #gm-hint'); };
// La mossa della partita è stata giocata (da te o dall'avversario): si passa alla posizione dopo.
function advance(own) {
  if (own) { play.total++; if (!play.tries && !play.hint) play.found++; }
  ply++; Object.assign(play, { sel: null, hint: false, tries: 0, note: '', bad: '' });
  keep(); draw();
  $('gm-out').querySelector('#gm-next, #gm-hint, #gm-again')?.focus({ preventScroll: true });
}
function tap(sq) {
  if (over() || !mine(ply)) return;
  const c = new Chess(fens[ply]), p = c.get(sq);
  if (p && p.color === c.turn()) { play.sel = play.sel === sq ? null : sq; play.note = ''; play.bad = ''; }
  else if (play.sel) {
    const m = next();
    if (play.sel === m.from && sq === m.to) return advance(true);
    if (c.moves({ square: play.sel, verbose: true }).some((x) => x.to === sq)) { play.tries++; play.note = t('gm.wrong'); play.sel = null; play.bad = sq; }
    else play.sel = null;
  }
  draw();
  $('gm-out').querySelector(`[data-sq="${sq}"]`)?.focus({ preventScroll: true });
}

// ---------- Aggiornamento e comandi ----------
function update() {   // si aggiorna solo la parte che cambia: scacchiera, etichetta, commento, valutazione, mossa evidenziata
  const g = cur; if (!g) return;
  $('gm-board').outerHTML = boardNow('gm-board');
  $('gm-lab').textContent = ply ? label(g, ply) : '–';
  if (g.comments) $('gm-com').innerHTML = commentAt(g, ply);
  $('gm-ev').innerHTML = `${esc(t('gm.eval'))}: <b>${fmt(g.evals[ply] ?? 0)}</b>`;
  document.querySelectorAll('#gm-moves .gmv').forEach((b) => b.classList.toggle('on', +b.dataset.ply === ply));
}

function render() {
  draw(); applySearch('gm-out');
}
function draw() {
  const out = $('gm-out');
  if (!data) { out.innerHTML = `<span class="ev">${t('op.loading')}</span>`; return; }
  out.innerHTML = cur ? (play ? guideHtml(cur) : detailHtml(cur)) : player ? playerHtml(player) : listHtml();
  const bar = out.querySelector('.tbar i'); if (bar) bar.style.width = `${Math.round((ply / (fens.length - 1)) * 100)}%`;
}
export async function showGames() {
  try { await load(); prog = cleanProg((await chrome.storage.local.get('gm:prog'))['gm:prog']); } catch { $('gm-out').innerHTML = `<span class="ev err">${t('op.err')}</span>`; return; }
  render();
}

async function openGame(id) {
  const g = all.find((x) => x.id === id);
  try { await full(g); } catch { $('gm-out').innerHTML = `<span class="ev err">${t('op.err')}</span>`; return; }
  cur = g; play = null; ply = 0; replay(cur); render(); focusIn('gm-out', '#gm-back'); window.scrollTo(0, 0);
}

$('gm-out').addEventListener('click', (e) => {
  const hit = (s) => e.target.closest(s);
  const f = hit('[data-gl]'); if (f) { lvl = +f.dataset.gl; render(); focusIn('gm-out', '.gf.on'); return; }
  const md = hit('[data-gmode]'); if (md) { mode = md.dataset.gmode; render(); focusIn('gm-out', '[data-gmode].on'); return; }
  const pl = hit('[data-player]'); if (pl) { player = data.PLAYERS.find((p) => p.id === pl.dataset.player); render(); focusIn('gm-out', '#gm-up'); window.scrollTo(0, 0); return; }
  if (hit('#gm-up')) { const id = player.id; player = null; render(); focusIn('gm-out', `[data-player="${id}"]`); return; }
  const c = hit('[data-game]'); if (c) { openGame(c.dataset.game); return; }
  const rs = hit('[data-resume]'); if (rs) { openGame(rs.dataset.resume).then(resumeGuide); return; }
  if (play) {   // partita guidata
    if (hit('#gm-back')) { play = null; ply = 0; render(); focusIn('gm-out', '#gm-play'); return; }
    const side = hit('[data-side]'); if (side) return startGuide(side.dataset.side);
    if (hit('#gm-resume')) return resumeGuide();
    if (hit('#gm-again')) return startGuide(play.side);
    if (hit('#gm-next')) return advance(false);
    if (hit('#gm-hint')) { if (play.hint) return advance(true); play.hint = true; play.note = t('gm.hintFrom', { sq: next().from }); play.sel = next().from; return draw(); }
    const sq = hit('[data-sq]'); if (sq) tap(sq.dataset.sq);
    return;
  }
  if (hit('#gm-back')) { const id = cur.id; cur = null; render(); focusIn('gm-out', `[data-game="${id}"]`); return; }
  if (hit('#gm-play')) { play = { side: '' }; draw(); focusIn('gm-out', '[data-side]'); window.scrollTo(0, 0); return; }
  const m = hit('[data-ply]'); if (m) { ply = +m.dataset.ply; update(); return; }
  const go = hit('[data-go]');
  if (go) { const n = cur.plies; ply = go.dataset.go === 'first' ? 0 : go.dataset.go === 'last' ? n : Math.max(0, Math.min(n, ply + (go.dataset.go === 'next' ? 1 : -1))); update(); return; }
  if (hit('#gm-train')) {
    const items = gameItems(cur, getLang());
    saveItems(items).then((fullMsg) => { $('gm-msg').textContent = t('gm.trained', { n: items.length }) + fullMsg; });
  }
});
document.addEventListener('keydown', (e) => {   // frecce ← → anche qui, quando una partita è aperta
  if (!cur || play || $('tab-openings').hidden || $('study-games').hidden || ['INPUT', 'SELECT', 'TEXTAREA'].includes(e.target.tagName)) return;
  if (e.key === 'ArrowLeft') ply = Math.max(0, ply - 1); else if (e.key === 'ArrowRight') ply = Math.min(cur.plies, ply + 1); else return;
  e.preventDefault(); update();
});
