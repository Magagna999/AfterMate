// Genera docs/privacy.html (pubblicabile con GitHub Pages) da PRIVACY.md: un'unica fonte, nessuna divergenza.
import { readFileSync, writeFileSync } from 'node:fs';

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// Commenti HTML (segnaposto degli script) tolti; [testo](https://…) diventa un link; solo indirizzi https.
const noComments = (s) => { let prev; do { prev = s; s = s.replace(/<!--[\s\S]*?-->/g, ''); } while (s !== prev); return s.replace(/<!--|-->/g, ''); };   // anche commenti annidati o rimasti a metà
const inline = (s) => esc(noComments(s))
  .replace(/\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g, '<a href="$2">$1</a>')
  .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/`(.+?)`/g, '<code>$1</code>');

export function mdToHtml(md) {
  const out = []; let list = false, para = [];
  const flush = () => { if (para.length) { out.push(`<p>${inline(para.join(' '))}</p>`); para = []; } };
  const closeList = () => { if (list) { out.push('</ul>'); list = false; } };
  for (const line of md.split('\n')) {
    let m;
    if ((m = line.match(/^(#{1,2}) (.+)/))) { flush(); closeList(); out.push(`<h${m[1].length}>${inline(m[2])}</h${m[1].length}>`); }
    else if ((m = line.match(/^- (.+)/))) { flush(); if (!list) { out.push('<ul>'); list = true; } out.push(`<li>${inline(m[1])}</li>`); }
    else if (/^\s+\S/.test(line) && list) { out[out.length - 1] = out[out.length - 1].replace(/<\/li>$/, ' ' + inline(line.trim()) + '</li>'); }
    else if (!line.trim()) { flush(); closeList(); }
    else { closeList(); para.push(line.trim()); }
  }
  flush(); closeList();
  return out.join('\n');
}

const TITLES = { it: 'ChessKing – Informativa sulla privacy', en: 'ChessKing – Privacy policy' };
export const page = (md, lang = 'it') => `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${TITLES[lang]}</title>
<style>body{font:16px/1.6 system-ui,sans-serif;max-width:720px;margin:40px auto;padding:0 16px;color:#1a1740}code{background:#eee;padding:1px 4px;border-radius:4px}h1{font-size:28px}h2{margin-top:28px}</style>
</head><body>
${mdToHtml(md)}
</body></html>
`;

if (import.meta.url === `file://${process.argv[1]}`) {
  writeFileSync('docs/privacy.html', page(readFileSync('PRIVACY.md', 'utf8'), 'it'));
  writeFileSync('docs/privacy-en.html', page(readFileSync('PRIVACY.en.md', 'utf8'), 'en'));
}
