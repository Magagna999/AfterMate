// Difesa in profondità per i dati scaricati (chess.com, Lichess): i campi che devono essere numeri lo diventano davvero e la
// cadenza resta una parola semplice, così non possono portare marcature nel pannello anche se un punto di visualizzazione
// dimenticasse l'escape. I testi (nomi, titoli) restano come sono: li protegge l'escape al momento di mostrarli.
const NUMBERS = new Set(['rating', 'win', 'loss', 'draw', 'followers', 'joined', 'last_online', 'end_time']);

export function cleanRemote(v, key = '') {
  if (NUMBERS.has(key) && v !== null && typeof v !== 'object') return Number(v) || 0;
  if (key === 'time_class') return String(v).replace(/[^a-z0-9]/gi, '');
  if (Array.isArray(v)) return v.map((x) => cleanRemote(x));
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, cleanRemote(x, k)]));
  return v;
}
