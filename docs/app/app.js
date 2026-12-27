// Avvio del pannello laterale: lingua, tema, schede, preferenze, avvio automatico e diagnostica.
import { createAutoAnalyzer } from './watcher.js';
import { recentGames, gameIdOf } from './chesscom.js';
import { runDiagnostics } from './diagnostics.js';
import { HAS_FULL } from './build.js';
import { t, setLang, getLang, detectLang, applyI18n } from './i18n.js';
import { icon, avatar } from './ui.js';
import { analyzeGame } from './views/game.js';
import { $, me, pageInfo, setPieces } from './views/shared.js';
import { renderProgress } from './views/progress.js';
import { trainHome } from './views/train.js';
import './views/play.js';
import './views/scout.js';
import './views/sources.js';
import { initIntro } from './views/intro.js';
import { showOpenings } from './views/openings.js';
import { showGames } from './views/games.js';
import { showMates } from './views/mates.js';
import { showEndings } from './views/endings.js';
import { showTactics } from './views/tactics.js';
import { showStrategy } from './views/strategy.js';


// Lingua: scelta salvata, altrimenti quella del browser (italiano → it, altrimenti en).
setLang(detectLang((await chrome.storage.local.get('lang')).lang, navigator.language));
applyI18n(); $('lang').value = getLang();
// Le schede inattive mostrano solo l'icona: il nome compare al passaggio del mouse.
document.querySelectorAll('.tab').forEach((b) => { b.title = b.textContent.trim(); });
// Tema scacchiera
const setBoard = (b) => { document.documentElement.dataset.board = b; document.querySelectorAll('#themes button').forEach((x) => x.classList.toggle('on', x.dataset.b === b)); };
setBoard((await chrome.storage.local.get('board')).board || 'green');
document.querySelectorAll('#themes button').forEach((x) => x.addEventListener('click', () => { setBoard(x.dataset.b); chrome.storage.local.set({ board: x.dataset.b }); }));
// Serie dei pezzi
const pieces = (await chrome.storage.local.get('pieces')).pieces;
setPieces(pieces); $('pieces').value = document.documentElement.dataset.pieces;
$('pieces').addEventListener('change', () => { setPieces($('pieces').value); chrome.storage.local.set({ pieces: $('pieces').value }); });
$('lang').addEventListener('change', async () => { await chrome.storage.local.set({ lang: $('lang').value }); location.reload(); });

// ---------- Icone, logo, tab ----------
document.querySelectorAll('[data-icon]').forEach((el) => { el.outerHTML = icon(el.dataset.icon, 18); });
function showTab(name) {
  document.querySelectorAll('.tab').forEach((x) => { const on = x.dataset.tab === name; x.classList.toggle('active', on); x.setAttribute('aria-selected', on); });
  $('tab-game').hidden = name !== 'game';
  $('tab-scout').hidden = name !== 'scout';
  $('tab-progress').hidden = name !== 'progress';
  $('tab-train').hidden = name !== 'train';
  $('tab-openings').hidden = name !== 'openings';
  $('tab-settings').hidden = name !== 'settings';
  $('btn-settings').setAttribute('aria-pressed', name === 'settings');
  if (name === 'progress') renderProgress();
  if (name === 'train') trainHome();
  if (name === 'openings') { showOpenings(); if (!$('study-games').hidden) showGames(); if (!$('study-mates').hidden) showMates(); if (!$('study-endings').hidden) showEndings(); if (!$('study-tactics').hidden) showTactics(); if (!$('study-strategy').hidden) showStrategy(); }
}
document.querySelectorAll('#study-sw button').forEach((b) => b.addEventListener('click', () => {
  const k = b.dataset.study;
  document.querySelectorAll('#study-sw button').forEach((x) => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', String(x === b)); });
  $('study-games').hidden = k !== 'games'; $('study-mates').hidden = k !== 'mates'; $('study-endings').hidden = k !== 'endings'; $('study-tactics').hidden = k !== 'tactics'; $('study-strategy').hidden = k !== 'strategy'; $('study-openings').hidden = k !== 'openings';
  if (k === 'games') showGames(); else if (k === 'mates') showMates(); else if (k === 'endings') showEndings(); else if (k === 'tactics') showTactics(); else if (k === 'strategy') showStrategy();
}));
let lastTab = 'game';
document.querySelectorAll('.tab').forEach((b) => b.addEventListener('click', () => { lastTab = b.dataset.tab; showTab(lastTab); }));
$('btn-settings').addEventListener('click', () => showTab($('tab-settings').hidden ? 'settings' : lastTab));
const paintMe = () => { $('me-avatar').innerHTML = $('me').value.trim() ? avatar($('me').value.trim(), 28) : ''; };
chrome.storage.local.get(['me', 'speed', 'auto', 'notify']).then(async ({ me, speed, auto: a, notify }) => {
  if (notify === false) $('notify').checked = false;
  if (me) $('me').value = me; if (speed) $('speed').value = speed; if (a === false) $('auto').checked = false;
  paintMe(); auto.reset();
  // prima apertura: evidenzia il campo username, unico passo necessario per iniziare
  if (!me) { document.querySelector('.account').classList.add('attn'); $('me').addEventListener('input', () => document.querySelector('.account').classList.remove('attn'), { once: true }); }
});
$('speed').addEventListener('change', () => chrome.storage.local.set({ speed: $('speed').value }));
$('me').addEventListener('input', paintMe);
$('me').addEventListener('change', () => { chrome.storage.local.set({ me: $('me').value.trim() }); auto.reset(); });
$('notify').addEventListener('change', () => chrome.storage.local.set({ notify: $('notify').checked }));
$('auto').addEventListener('change', () => { chrome.storage.local.set({ auto: $('auto').checked }); auto.reset(); });

if (HAS_FULL) {
  $('engine-sel').hidden = false;
  chrome.storage.local.get('engine').then(({ engine: k }) => { if (k === 'full') $('engine-kind').value = 'full'; });
}
$('engine-kind').addEventListener('change', () => chrome.storage.local.set({ engine: $('engine-kind').value }));

// ---------- Analisi automatica a fine partita ----------
function setWatch(s) {
  const el = $('watch');
  el.hidden = !s.text;
  el.className = 'watch ' + s.state;
  $('watch-text').textContent = s.text;
}
const auto = createAutoAnalyzer({
  getInfo: pageInfo, getMe: me, isEnabled: () => $('auto').checked,
  fetchGames: (u) => recentGames(u, { months: new Date().getUTCDate() <= 1 ? 2 : 1, max: 60 }),
  gameIdOf,
  onFound: async (g) => { showTab('game'); await analyzeGame(g); },
  onStatus: setWatch,
});
chrome.runtime.onMessage.addListener((msg) => { if (msg && msg.type === 'gameOverHint') auto.hint(msg.gameId); });
chrome.tabs.onActivated.addListener(() => auto.pageChanged());
chrome.tabs.onUpdated.addListener((_id, ch, tab) => { if (tab.active && (ch.url || ch.status === 'complete')) auto.pageChanged(); });

// Torna all'elenco partite.
// ---------- Diagnostica ----------
$('btn-diag').addEventListener('click', async () => {
  $('diag-out').textContent = t('p.running'); $('btn-copy').disabled = true;
  $('diag-out').textContent = await runDiagnostics({ pageInfo, me: me() });
  $('btn-copy').disabled = false;
});
$('btn-copy').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText($('diag-out').textContent); $('btn-copy').lastChild.textContent = t('p.copied'); setTimeout(() => ($('btn-copy').lastChild.textContent = t('h.copy')), 1500); } catch { /* ignora */ }
});

await initIntro();
document.body.dataset.ready = '1';   // il pannello è pronto: tutti i gestori sono collegati (usato dai test)
