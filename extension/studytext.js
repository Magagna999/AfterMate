// Testi dei contenuti di studio (partite, matti, finali, tattica): italiano e inglese stanno nei dati generati, spagnolo/tedesco/francese in data/content-i18n.js.
// Se manca la traduzione si ripiega sull'inglese. Logica pura (niente DOM).
const IDX = { es: 0, de: 1, fr: 2 };
/** @param {{it:string,en:string}} base  @param {string[]|undefined} tr [es,de,fr]  @param {string} lang */
export function pick(base, tr, lang) {
  if (lang === 'it' || lang === 'en') return base[lang];
  const i = IDX[lang];
  return (i !== undefined && tr && tr[i]) || base.en;
}
export const needsContent = (lang) => lang in IDX;
