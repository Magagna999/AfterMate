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
  const notice = (key, label, action) => {
    $('app-alert-text').textContent = t(key); $('app-alert').hidden = false;
    const b = $('app-alert-btn'); b.hidden = !label;
    if (label) { b.textContent = t(label); b.onclick = action; }
  };
  globalThis.addEventListener('aftermate:storage-full', () => notice('err.storage'));
  // Web app: quando il service worker di una versione nuova prende il posto di quello in uso, si propone di ricaricare.
  const sw = globalThis.AFTERMATE_WEB && navigator.serviceWorker;
  if (sw && sw.controller) {   // al primo avvio non c'è nulla da aggiornare
    sw.addEventListener('controllerchange', () => notice('web.update', 'web.reload', () => location.reload()));
    // un'app installata può restare aperta per giorni: si controlla ogni volta che torna in primo piano
    document.addEventListener('visibilitychange', () => { if (!document.hidden) sw.getRegistration().then((r) => r?.update()).catch(() => {}); });
  }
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
