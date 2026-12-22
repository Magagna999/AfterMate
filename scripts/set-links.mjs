// Imposta in un colpo solo i recapiti pubblici del progetto: link per le donazioni (Buy Me a Coffee) e email di contatto.
//   node scripts/set-links.mjs --coffee https://buymeacoffee.com/nome      → attiva il link «Offrimi un caffè»
//   node scripts/set-links.mjs --coffee ''                                 → lo toglie
//   node scripts/set-links.mjs --contact nome@dominio.it                   → aggiunge l'email all'informativa privacy
//   node scripts/set-links.mjs --contact ''                                → la toglie
// Aggiorna codice, informativa privacy (italiano e inglese), README e sito, e rigenera le pagine HTML della privacy.
import { readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { validUrl } from '../extension/config.js';

const arg = (name) => { const i = process.argv.indexOf(name); return i < 0 ? null : (process.argv[i + 1] ?? ''); };
const coffee = arg('--coffee'), contact = arg('--contact');
if (coffee === null && contact === null) { console.error('Uso: node scripts/set-links.mjs [--coffee <https://…>] [--contact <email>]'); process.exit(1); }
if (coffee && !validUrl(coffee)) { console.error('Indirizzo non valido (serve https://sito.tld/percorso, senza spazi):', coffee); process.exit(1); }
if (contact && !/^[^\s@<>"']+@[^\s@<>"']+\.[a-z]{2,}$/i.test(contact)) { console.error('Email non valida:', contact); process.exit(1); }
const rd = (f) => readFileSync(new URL('../' + f, import.meta.url), 'utf8'), wr = (f, s) => writeFileSync(new URL('../' + f, import.meta.url), s);
const strip = (s, re) => s.replace(re, '');

if (coffee !== null) {
  wr('extension/config.js', rd('extension/config.js').replace(/export const SUPPORT_URL = '.*';/, `export const SUPPORT_URL = '${coffee}';`));
  const T = {
    'PRIVACY.md': ['Sostegno volontario', `Nelle Impostazioni c’è un link «Offrimi un caffè» (${coffee}) che apre in una nuova scheda la pagina di donazione su Buy Me a Coffee. È facoltativo, nessuna funzione dipende da esso e l’estensione non invia nulla da sola: eventuali dati di pagamento li gestisce solo Buy Me a Coffee, secondo la sua informativa.`, '\n## Contatti'],
    'PRIVACY.en.md': ['Voluntary support', `The Settings contain a “Buy me a coffee” link (${coffee}) that opens the Buy Me a Coffee donation page in a new tab. It is optional, no feature depends on it and the extension sends nothing by itself: any payment data is handled only by Buy Me a Coffee, under its own policy.`, '\n## Contact'],
  };
  for (const [f, [title, text, before]] of Object.entries(T)) {
    let s = strip(rd(f), new RegExp(`\\n## ${title}\\n[\\s\\S]*?(?=\\n## )`));
    if (coffee) s = s.replace(before, `\n## ${title}\n${text}\n${before}`);
    wr(f, s);
  }
  let readme = strip(rd('README.md'), /\n?<!--coffee-->[\s\S]*?<!--\/coffee-->\n?/);
  if (coffee) readme = readme.replace(/\n## Licenza/, `\n<!--coffee-->\n## Sostegno\nChessKing è gratuito. Se ti è utile puoi [offrirmi un caffè](${coffee}): è facoltativo e non sblocca nulla.\n<!--/coffee-->\n\n## Licenza`);
  wr('README.md', readme);
  for (const [f, label] of [['docs/index.html', 'Offrimi un caffè'], ['docs/en.html', 'Buy me a coffee']]) {
    let h = strip(rd(f), /<a class="coffee"[^>]*>.*?<\/a> · /);
    if (coffee) h = h.replace('<footer>', `<footer><a class="coffee" href="${coffee}">☕ ${label}</a> · `);
    // il riquadro «Ti è utile?» segue lo stesso indirizzo; senza link resta nascosto
    h = h.replace(/<section class="support"(?: hidden)?>([\s\S]*?)<\/section>/, (_, inner) => `<section class="support"${coffee ? '' : ' hidden'}>${coffee ? inner.replace(/href="[^"]*"/, `href="${coffee}"`) : inner}</section>`);
    wr(f, h);
  }
}
if (contact !== null) {
  const words = { 'PRIVACY.md': 'Email', 'PRIVACY.en.md': 'Email' };
  for (const f of Object.keys(words)) wr(f, rd(f).replace(/\{\{contact\}\}[\s\S]*?\{\{\/contact\}\}/g, `{{contact}}${contact ? ` ${words[f]}: ${contact}.` : ''}{{/contact}}`));
}
execFileSync('node', ['scripts/build-privacy.mjs'], { cwd: new URL('..', import.meta.url).pathname, stdio: 'inherit' });
if (coffee !== null) console.log(coffee ? 'Link di sostegno attivato: ' + coffee : 'Link di sostegno disattivato.');
if (contact !== null) console.log(contact ? 'Email di contatto aggiunta all’informativa: ' + contact : 'Email di contatto tolta.');
