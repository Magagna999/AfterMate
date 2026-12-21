// Impostazioni di progetto modificabili in un solo punto. Si cambiano con `node scripts/set-links.mjs --coffee <indirizzo>`.
/** Pagina per le donazioni volontarie (Buy Me a Coffee). Vuota = nessun pulsante nell'interfaccia. */
export const SUPPORT_URL = '';

/** Informativa sulla privacy: finché il sito (GitHub Pages) non è attivo punta al file nel repository. */
const REPO = 'https://github.com/Magagna999/ChessKing';
export const privacyUrl = (lang) => `${REPO}/blob/main/${lang === 'it' ? 'PRIVACY.md' : 'PRIVACY.en.md'}`;

/** Accetta solo indirizzi https semplici (niente spazi, niente caratteri che rompono l'HTML). */
export const validUrl = (u) => (/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}(\/[A-Za-z0-9._~\-/%?=&#+]*)?$/i.test(String(u || '')) ? String(u) : '');
export const supportUrl = () => validUrl(SUPPORT_URL);
