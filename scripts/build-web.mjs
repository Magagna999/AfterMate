// Genera la web app (docs/app, pubblicata con GitHub Pages) dai file dell'estensione più web/.
//   node scripts/build-web.mjs
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
export const OUT = path.join(ROOT, 'docs/app');
// non servono fuori da Chrome
const SKIP = /^(_locales\/|manifest\.json$|background\.js$|content\.js$|lib\/chess\.d\.ts$|icons\/icon\.svg$|engine\/stockfish-19-single\.)/;

const walk = (dir, base = '') => readdirSync(dir).sort().flatMap((n) => {
  const p = path.join(dir, n), rel = base + n;
  return statSync(p).isDirectory() ? walk(p, rel + '/') : [rel];
});

/** `Map` percorso → contenuto (Buffer) di tutta la web app. */
export function buildWeb() {
  const read = (...p) => readFileSync(path.join(ROOT, ...p));
  const out = new Map();
  for (const f of walk(path.join(ROOT, 'extension'))) if (!SKIP.test(f) && f !== 'sidepanel.html') out.set(f, read('extension', f));
  // la web app usa solo il motore incluso
  out.set('build.js', Buffer.from(String(out.get('build.js')).replace('HAS_FULL = true', 'HAS_FULL = false')));
  const version = JSON.parse(read('extension/manifest.json')).version;
  const head = [
    `<meta http-equiv="Content-Security-Policy" content="script-src 'self' 'wasm-unsafe-eval'; object-src 'none'; connect-src 'self' https://api.chess.com https://lichess.org">`,
    `<meta name="aftermate-version" content="${version}">`,
    '<meta name="theme-color" content="#0d0d2e">',
    '<link rel="manifest" href="manifest.webmanifest">',
    '<link rel="apple-touch-icon" href="web-icons/192.png">',
    '<script src="shim.js"></script>',
  ].join('\n');
  let html = String(read('extension/sidepanel.html'));
  const css = '<link rel="stylesheet" href="sidepanel.css">';
  if (!html.includes(css)) throw new Error('sidepanel.html: foglio di stile non trovato');
  html = html.replace(css, `${head}\n${css}\n<link rel="stylesheet" href="web.css">`);
  out.set('index.html', Buffer.from(html));
  for (const f of ['shim.js', 'web.css', 'manifest.webmanifest']) out.set(f, read('web', f));
  for (const f of walk(path.join(ROOT, 'web/icons'))) out.set('web-icons/' + f, read('web/icons', f));

  const files = [...out.keys()].sort();
  const hash = createHash('sha256');
  for (const f of files) hash.update(f).update(out.get(f));
  hash.update(read('web/sw.js'));
  const sw = String(read('web/sw.js')).replace('__HASH__', hash.digest('hex').slice(0, 12)).replace('__FILES__', JSON.stringify(['./', ...files].map((f) => `${f}?v=${createHash('sha256').update(out.get(f === './' ? 'index.html' : f)).digest('hex').slice(0, 10)}`)));
  out.set('sw.js', Buffer.from(sw));
  return out;
}

if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  const out = buildWeb();
  rmSync(OUT, { recursive: true, force: true });
  for (const [f, data] of out) { mkdirSync(path.dirname(path.join(OUT, f)), { recursive: true }); writeFileSync(path.join(OUT, f), data); }
  console.log(`Web app generata in docs/app: ${out.size} file, ${Math.round([...out.values()].reduce((a, b) => a + b.length, 0) / 1024)} KB`);
}
