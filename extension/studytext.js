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

/**
 * La spiegazione di un puzzle è la stessa frase di un passo o di una trappola della lezione: si ritrova lì per averne la traduzione.
 * `lesson` e `tr` sono le voci di data/lessons.js e data/lessons-i18n.js della stessa apertura.
 */
export function puzzleText(p, lesson, tr, lang) {
  if (lang === 'it' || lang === 'en') return p[lang];
  const step = (lesson?.steps || []).findIndex((s) => s.en === p.en);
  if (step >= 0) return pick(p, tr?.s?.[step], lang);
  const trap = (lesson?.traps || []).findIndex((s) => s.en === p.en);
  return pick(p, tr?.t?.[trap]?.x, lang);
}
