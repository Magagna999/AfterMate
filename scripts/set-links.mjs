// Imposta il link per le donazioni (Buy Me a Coffee) in un colpo solo: codice, informativa privacy, README e sito.
//   node scripts/set-links.mjs --coffee https://buymeacoffee.com/nome        → attiva
//   node scripts/set-links.mjs --coffee ''                                   → disattiva (toglie il pulsante)
// Dopo: npm test, node scripts/build-privacy.mjs è già eseguito da questo script, e rigenerare i PDF se serve.
import { readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { validUrl } from '../extension/config.js';

const i = process.argv.indexOf('--coffee');
if (i < 0) { console.error('Uso: node scripts/set-links.mjs --coffee <https://…>'); process.exit(1); }
const url = process.argv[i + 1] ?? '';
if (url && !validUrl(url)) { console.error('Indirizzo non valido (serve https://sito.tld/percorso, senza spazi):', url); process.exit(1); }
const rd = (f) => readFileSync(new URL('../' + f, import.meta.url), 'utf8'), wr = (f, s) => writeFileSync(new URL('../' + f, import.meta.url), s);
const strip = (s, re) => s.replace(re, '');

// 1. codice
wr('extension/config.js', rd('extension/config.js').replace(/export const SUPPORT_URL = '.*';/, `export const SUPPORT_URL = '${url}';`));

// 2. informativa privacy
const SEC = /\n## Sostegno volontario\n[\s\S]*?(?=\n## |\s*$)/;
let priv = strip(rd('PRIVACY.md'), SEC);
if (url) priv = priv.replace('\n## Contatti', `\n## Sostegno volontario\nNelle Impostazioni c’è un link «Offrimi un caffè» (${url}) che apre in una nuova scheda la pagina di donazione su Buy Me a Coffee. È facoltativo, nessuna funzione dipende da esso e l’estensione non invia nulla da sola: eventuali dati di pagamento li gestisce solo Buy Me a Coffee, secondo la sua informativa.\n\n## Contatti`);
wr('PRIVACY.md', priv);

// 3. README e sito
const MARK = /\n?<!--coffee-->[\s\S]*?<!--\/coffee-->\n?/;
let readme = strip(rd('README.md'), MARK);
if (url) readme = readme.replace(/\n## Licenza/, `\n<!--coffee-->\n## Sostegno\nChessKing è gratuito. Se ti è utile puoi [offrirmi un caffè](${url}): è facoltativo e non sblocca nulla.\n<!--/coffee-->\n\n## Licenza`);
wr('README.md', readme);
for (const [f, label] of [['docs/index.html', 'Offrimi un caffè'], ['docs/en.html', 'Buy me a coffee']]) {
  let h = strip(rd(f), /<a class="coffee"[^>]*>.*?<\/a> · /);
  if (url) h = h.replace('<footer>', `<footer><a class="coffee" href="${url}">☕ ${label}</a> · `);
  wr(f, h);
}
execFileSync('node', ['scripts/build-privacy.mjs'], { cwd: new URL('..', import.meta.url).pathname, stdio: 'inherit' });
console.log(url ? 'Link di sostegno attivato: ' + url : 'Link di sostegno disattivato.');
