// Genera docs/privacy.html (pubblicabile con GitHub Pages) da PRIVACY.md: un'unica fonte, nessuna divergenza.
import { readFileSync, writeFileSync } from 'node:fs';

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// [testo](https://…) diventa un link; solo indirizzi https.
// Segnaposto {{contact}}…{{/contact}} (compilati da set-links.mjs): i simboli si tolgono, il testo in mezzo resta.
const unmark = (s) => s.replaceAll('{{contact}}', '').replaceAll('{{/contact}}', '');
const inline = (s) => esc(unmark(s))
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

const TITLES = { it: 'AfterMate – Informativa sulla privacy', en: 'AfterMate – Privacy policy' };
export const page = (md, lang = 'it') => `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${TITLES[lang]}</title>
<link rel="icon" href="img/logo.png"><link rel="stylesheet" href="site.css">
</head><body>
<div class="wrap">
<header class="top"><a class="brand" href="${lang === 'en' ? 'en.html' : './'}"><img class="wm" src="img/wordmark.png" alt="AfterMate" width="180" height="52"></a><nav><a href="${lang === 'en' ? 'en.html' : './'}">Home</a><a href="${lang === 'en' ? 'privacy.html' : 'privacy-en.html'}">${lang === 'en' ? 'Italiano' : 'English'}</a></nav></header>
<main class="doc">
${mdToHtml(md)}
</main>
</div>
</body></html>
`;

if (import.meta.url === `file://${process.argv[1]}`) {
  writeFileSync('docs/privacy.html', page(readFileSync('PRIVACY.md', 'utf8'), 'it'));
  writeFileSync('docs/privacy-en.html', page(readFileSync('PRIVACY.en.md', 'utf8'), 'en'));
}
