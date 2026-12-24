// Rapporto diagnostico copiabile: aiuta a capire cosa non funziona senza accesso al browser dell'utente.
import { Engine } from './engine.js';
import { ApiError, getArchives } from './chesscom.js';
import { errLog } from './errlog.js';

const t = async (name, fn, out) => {
  const t0 = performance.now();
  try { const r = await fn(); out.push(`✔ ${name} (${Math.round(performance.now() - t0)} ms)${r ? ' – ' + r : ''}`); }
  catch (e) { out.push(`✘ ${name}: ${e.status ? 'HTTP ' + e.status : ''} ${e.message || e}`); }
};

export async function runDiagnostics({ pageInfo, me }) {
  const out = [`AfterMate ${chrome.runtime.getManifest().version} · Chrome ${(navigator.userAgent.match(/Chrome\/([\d.]+)/) || [])[1] || '?'}`];
  const user = me || 'hikaru';

  await t('Active page / content script', async () => {
    const i = await pageInfo();
    if (!i) throw new Error('no active chess.com tab');
    return `url=${i.url ? new URL(i.url).pathname : '?'} gameId=${i.gameId || '–'} type=${i.gameType || '–'} players=[${(i.players || []).join(', ')}] profile=${i.profileUser || '–'}`;
  }, out);

  await t(`Profile API (${user})`, async () => {
    const r = await fetch(`https://api.chess.com/pub/player/${user.toLowerCase()}`);
    if (!r.ok) throw new ApiError(r.status, 'profile');
    return 'ok';
  }, out);

  await t(`Archives API (${user})`, async () => {
    const a = await getArchives(user);
    return `${a.length} months, latest ${a[a.length - 1] ? a[a.length - 1].split('/').slice(-2).join('/') : '–'}`;
  }, out);

  await t('Automatic analysis', async () => {
    const s = await chrome.storage.local.get(['auto']);
    return s.auto === false ? 'off' : 'on';
  }, out);

  await t('Stockfish engine', async () => {
    const e = new Engine();
    try {
      const r = await e.analyze('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', 300);
      return `depth ${r[0] ? r[0].depth : '?'}, ${r.length} lines, move ${r[0] ? r[0].pv[0] : '?'}`;
    } finally { e.destroy(); }
  }, out);

  await t('Local storage', async () => {
    const all = await chrome.storage.local.get(null);
    const keys = Object.keys(all);
    return `${keys.filter((k) => k.startsWith('an:') && k !== 'an:index').length} cached analyses, ${keys.filter((k) => k.startsWith('cc:') && k !== 'cc:index').length} cached months, username ${all.me ? 'set' : 'not set'}`;
  }, out);

  const errs = errLog();
  out.push(errs.length ? `Ignored errors (${errs.length}):\n  ` + errs.join('\n  ') : 'Ignored errors: none');
  return out.join('\n');
}
