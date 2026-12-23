// Impostazioni di progetto modificabili in un solo punto. Si cambiano con `node scripts/set-links.mjs --coffee <indirizzo>`.
/** Pagina per le donazioni volontarie (Buy Me a Coffee). Vuota = nessun pulsante nell'interfaccia. */
export const SUPPORT_URL = 'https://buymeacoffee.com/chessking';

/** Sito pubblico (GitHub Pages, cartella docs): lì vive l'informativa privacy come pagina web. */
export const SITE = 'https://magagna999.github.io/AfterMate';
export const privacyUrl = (lang) => `${SITE}/${lang === 'it' ? 'privacy.html' : 'privacy-en.html'}`;

/** Accetta solo indirizzi https semplici (niente spazi, niente caratteri che rompono l'HTML). */
export const validUrl = (u) => (/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}(\/[A-Za-z0-9._~\-/%?=&#+]*)?$/i.test(String(u || '')) ? String(u) : '');
export const supportUrl = () => validUrl(SUPPORT_URL);
