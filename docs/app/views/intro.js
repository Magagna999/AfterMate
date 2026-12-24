// Primo avvio (guida in 3 passi), «Novità» della versione e link per le segnalazioni.
import { $ } from './shared.js';
import { privacyUrl, supportUrl } from '../config.js';
import { getLang, t } from '../i18n.js';
import { LICHESS_ORIGIN } from '../lichess.js';

// Va chiamata da app.js dopo aver impostato la lingua (i link dipendono da essa).
export async function initIntro() {
  const VER = chrome.runtime.getManifest().version;
  $('ver').textContent = 'AfterMate ' + VER;
  // nella web app non c'è una scheda di chess.com accanto né i permessi di Chrome: due testi cambiano
  if (globalThis.AFTERMATE_WEB) {
    document.querySelector('[data-i18n="ob.s3"]').textContent = t('ob.s3web');
    document.querySelector('[data-i18n="src.liNote"]').textContent = t('src.liNoteWeb');   // qui non c'è un permesso di Chrome
  }
  $('link-privacy').href = $('ob-privacy').href = privacyUrl(getLang());
  if (supportUrl()) { $('link-support').href = supportUrl(); $('link-support').hidden = false; }   // donazione volontaria: nessuna funzione dipende da essa
  const ob = $('onboard');
  const markSeen = () => chrome.storage.local.set({ onboarded: true, seenVersion: VER });
  // Con la guida aperta il resto della pagina non è raggiungibile (né col mouse né con Tab)
  const setInert = (v) => document.querySelectorAll('.app-header, .tabbar, main').forEach((e) => { e.inert = v; });
  function openTour() { ob.hidden = false; setInert(true); $('ob-go').focus(); }
  async function closeTour() { ob.hidden = true; setInert(false); $('whatsnew').hidden = true; await markSeen(); }
  $('ob-go').addEventListener('click', closeTour);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !ob.hidden) closeTour(); });
  $('btn-tour').addEventListener('click', openTour);
  $('wn-close').addEventListener('click', async () => { $('whatsnew').hidden = true; await markSeen(); });

  // Diritto alla cancellazione: elimina tutto ciò che l'estensione ha salvato e revoca il permesso facoltativo di Lichess.
  $('btn-wipe').addEventListener('click', async () => {
    if (!confirm(t('st.wipeAsk'))) return;
    await chrome.storage.local.clear();
    await chrome.permissions.remove({ origins: [LICHESS_ORIGIN] }).catch(() => {});
    chrome.action.setBadgeText({ text: '' });
    location.reload();
  });

  const { onboarded, seenVersion } = await chrome.storage.local.get(['onboarded', 'seenVersion']);
  if (!onboarded) openTour();
  else if (seenVersion !== VER) $('whatsnew').hidden = false;
}
