// Aspetto scelto in Impostazioni (pezzi e scacchiera), con i lucchetti di ciò che va ancora vinto.
import { $, setPieces } from './shared.js';
import { beatenOf, isUnlocked, ownerOf } from '../opponents.js';
import { t } from '../i18n.js';

const buttons = () => [...document.querySelectorAll('#themes button')];
const setBoard = (b) => { document.documentElement.dataset.board = b; buttons().forEach((x) => { x.classList.toggle('on', x.dataset.b === b); x.setAttribute('aria-pressed', String(x.dataset.b === b)); }); };
const foeName = (o) => t(`op.${o.id}`);

/** Rilegge la scelta salvata; una serie non (più) sbloccata torna a quella di base. */
export async function refreshLooks() {
  const s = await chrome.storage.local.get(['board', 'pieces', 'beaten']), beaten = beatenOf(s.beaten);
  for (const x of buttons()) {
    const ok = isUnlocked('board', x.dataset.b, beaten), name = t(`lk.${x.dataset.b}`);
    x.disabled = !ok; x.classList.toggle('locked', !ok);
    x.title = ok ? name : `${name} · ${t('lk.need', { name: foeName(ownerOf('board', x.dataset.b)) })}`;
    x.setAttribute('aria-label', x.title);
  }
  for (const o of $('pieces').options) {
    const ok = isUnlocked('pieces', o.value, beaten), label = t(o.dataset.i18n);
    o.disabled = !ok;
    o.textContent = ok ? label : `🔒 ${label} (${foeName(ownerOf('pieces', o.value))})`;
  }
  setBoard(buttons().some((x) => x.dataset.b === s.board && !x.disabled) ? s.board : 'green');
  setPieces(isUnlocked('pieces', s.pieces, beaten) ? s.pieces : 'classic');
  $('pieces').value = document.documentElement.dataset.pieces;
}

export async function initLooks() {
  buttons().forEach((x) => x.addEventListener('click', () => { setBoard(x.dataset.b); chrome.storage.local.set({ board: x.dataset.b }); }));
  $('pieces').addEventListener('change', () => { setPieces($('pieces').value); chrome.storage.local.set({ pieces: $('pieces').value }); });
  await refreshLooks();
}
