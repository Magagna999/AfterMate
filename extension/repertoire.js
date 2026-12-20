// Repertorio personale: linee salvate dalla scheda Aperture, per colore. Funzioni pure sull'elenco (nessun accesso al browser).
export const MAX_LINES = 100;
export const repId = (white, line) => (white ? 'w:' : 'b:') + String(line).trim();
export const hasLine = (list, white, line) => list.some((x) => x.id === repId(white, line));
/** Aggiunge una linea (se non c'è già e se c'è posto). Restituisce un nuovo elenco. */
export function addLine(list, { line, name, eco, white }) {
  const id = repId(white, line);
  if (!String(line || '').trim() || list.some((x) => x.id === id) || list.length >= MAX_LINES) return list;
  return [...list, { id, line: String(line).trim(), name: String(name || '').slice(0, 120), eco: String(eco || '').slice(0, 4), white: !!white }];
}
export const removeLine = (list, id) => list.filter((x) => x.id !== id);
export const byColor = (list) => ({ white: list.filter((x) => x.white), black: list.filter((x) => !x.white) });
/** Scarta voci malformate (per esempio da un file importato). */
export const clean = (list) => (Array.isArray(list) ? list : []).filter((x) => x && typeof x.line === 'string' && typeof x.id === 'string' && x.line.trim()).slice(0, MAX_LINES);
