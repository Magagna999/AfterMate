// Primo avvio (guida in 3 passi), «Novità» della versione e link per le segnalazioni.
import { $ } from './shared.js';
import { supportUrl } from '../config.js';

const VER = chrome.runtime.getManifest().version;
$('ver').textContent = 'ChessKing ' + VER;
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

const { onboarded, seenVersion } = await chrome.storage.local.get(['onboarded', 'seenVersion']);
if (!onboarded) openTour();
else if (seenVersion !== VER) $('whatsnew').hidden = false;
