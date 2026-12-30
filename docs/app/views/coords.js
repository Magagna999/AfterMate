// Allenamento delle coordinate: compare il nome di una casa e va toccata sulla scacchiera senza lettere né numeri.
// Tre vite, tre secondi per scelta; il punto di vista è del Bianco, del Nero o a caso.
import { $ } from './shared.js';
import { t } from '../i18n.js';
import { safeSet } from '../store.js';

const SECONDS = 3, LIVES = 3, FILES = 'abcdefgh';
let side = 'w', G = null, timer = 0;

const okBest = (v) => ({ w: Number.isInteger(v?.w) && v.w > 0 ? v.w : 0, b: Number.isInteger(v?.b) && v.b > 0 ? v.b : 0 });
const loadBest = async () => okBest((await chrome.storage.local.get('co:best'))['co:best']);
export const coordsOpen = () => !$('coords').hidden;

async function showBest() {
  const best = await loadBest();
  $('co-best').textContent = t('co.best', { w: best.w, b: best.b });
}
function open() {
  for (const id of ['train-empty', 'train-home', 'train-play', 'play-open', 'co-open', 'co-game']) $(id).hidden = true;
  $('coords').hidden = false; $('co-setup').hidden = false;
  showBest(); window.scrollTo(0, 0);
}
export function stopCoords() {
  clearTimeout(timer); G = null;
  if ($('coords').hidden) return;
  $('coords').hidden = true; $('train-home').hidden = false;
}
function draw(flip) {
  const cells = [];
  for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) {
    const file = flip ? 7 - f : f, rank = flip ? r + 1 : 8 - r, sq = FILES[file] + rank;
    // a1 è scura: colonna 0 + traversa 1 dà un numero dispari
    cells.push(`<button type="button" class="${(file + rank) % 2 ? 'd' : 'l'}" data-sq="${sq}" aria-label="${sq}"></button>`);
  }
  $('co-board').innerHTML = cells.join('');
}
const cell = (sq) => $('co-board').querySelector(`[data-sq="${sq}"]`);
const hearts = () => { $('co-lives').textContent = '♥'.repeat(G.lives) + '♡'.repeat(LIVES - G.lives); $('co-lives').setAttribute('aria-label', t('co.lives', { n: G.lives })); };

function start() {
  const view = side === 'r' ? (Math.random() < 0.5 ? 'w' : 'b') : side;
  G = { view, lives: LIVES, score: 0, sq: '', busy: false };
  $('co-setup').hidden = true; $('co-game').hidden = false; $('co-over').hidden = true; $('co-play').hidden = false;
  draw(view === 'b');
  $('co-view').textContent = t(view === 'w' ? 'p.white' : 'p.black');
  $('co-score').textContent = '0'; hearts(); ask(); window.scrollTo(0, 0);
}
function ask() {
  if (!G) return;
  clearTimeout(timer);
  $('co-board').querySelectorAll('.ok,.ko').forEach((c) => c.classList.remove('ok', 'ko'));
  let sq = G.sq;
  while (sq === G.sq) sq = FILES[Math.floor(Math.random() * 8)] + (1 + Math.floor(Math.random() * 8));
  G.sq = sq; G.busy = false;
  $('co-target').textContent = sq; $('co-msg').textContent = '';
  const bar = $('co-time'); bar.style.animation = 'none'; void bar.offsetWidth; bar.style.animation = `co-time ${SECONDS}s linear forwards`;
  timer = setTimeout(() => answer(null), SECONDS * 1000);
}
function answer(sq) {
  if (!G || G.busy) return;
  clearTimeout(timer); G.busy = true;
  $('co-time').style.animationPlayState = 'paused';
  const good = sq === G.sq;
  cell(G.sq).classList.add('ok');
  if (good) G.score++;
  else {
    G.lives--;
    if (sq) cell(sq).classList.add('ko');
    $('co-msg').textContent = t(sq ? 'co.wrong' : 'co.timeout', { sq: G.sq });
  }
  $('co-score').textContent = String(G.score); hearts();
  timer = setTimeout(G.lives ? ask : end, good ? 250 : 1200);
}
async function end() {
  const { score, view } = G, best = await loadBest();
  if (!G) return;
  const record = score > best[view];
  if (record) await safeSet({ 'co:best': { ...best, [view]: score } });
  $('co-play').hidden = true; $('co-over').hidden = false;
  $('co-result').textContent = t('co.over', { n: score });
  $('co-record').hidden = !record;
  G = null; $('co-again').focus();
}

$('co-open').addEventListener('click', open);
$('co-back').addEventListener('click', () => document.querySelector('.tab[data-tab=train]').click());
$('co-start').addEventListener('click', start);
$('co-again').addEventListener('click', start);
$('co-board').addEventListener('click', (e) => { const sq = e.target.closest('[data-sq]')?.dataset.sq; if (sq) answer(sq); });
$('co-color').addEventListener('click', (e) => {
  const b = e.target.closest('[data-color]'); if (!b) return;
  side = b.dataset.color;
  $('co-color').querySelectorAll('button').forEach((x) => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', String(x === b)); });
});
// uscendo dalla schermata (altra app, schermo spento) il tempo si ferma e riparte con una casa nuova
document.addEventListener('visibilitychange', () => {
  if (!G) return;
  if (document.hidden) clearTimeout(timer); else if (G.lives) ask(); else end();
});
