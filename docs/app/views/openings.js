// Scheda «Aperture»: elenco delle famiglie, ricerca, varianti con anteprima della posizione e «Impara questa linea».
// L'anteprima (details.lineprev) e il pulsante [data-learn] sono gestiti da scout.js, che li ascolta su tutto il documento.
import { $, me, saveItems } from './shared.js';
import { esc, icon } from '../ui.js';
import { loadBook, groupRows, norm } from '../openings.js';
import { noteText } from '../movenote.js';
import { safeSet } from '../store.js';
import { needsContent, pick, puzzleText } from '../studytext.js';
import { t, getLang } from '../i18n.js';
import { addLine, byColor, clean, hasLine, removeLine } from '../repertoire.js';
import { findItems, lineItems, puzzleItems, trapItems } from '../training.js';

let famous = [], deep = {}, whys = {}, ltr = {}, gtr = {}, guides = {}, lessons = {}, puzzles = {}, finds = {}, traps = {}, book = null, cur = null, focus = null, rep = [], fq = '';      // famiglia aperta e variante da evidenziare
const MAX_ROWS = 60;

const loadRep = async () => { rep = clean((await chrome.storage.local.get('rep:lines'))['rep:lines']); };
const saveRep = () => safeSet({ 'rep:lines': rep });
const moves = (sans) => sans.map((s, i) => (i % 2 ? s : `${i / 2 + 1}.${s}`)).join(' ');

function rowView(r, open, label = r.short || r.name) {
  const line = r.sans.join(' ');
  const save = (white) => `<button type="button" class="link repsave" data-rep-save data-white="${white ? 1 : 0}" data-rl="${esc(line)}" data-name="${esc(r.name)}" data-eco="${esc(r.eco || '')}" aria-pressed="${hasLine(rep, white, line)}"><span>${t(white ? 'rep.w' : 'rep.b')}</span></button>`;
  const btn = (white) => `<button type="button" class="link learn" data-learn="${esc(line)}" data-white="${white ? 1 : 0}" data-opp="${esc(r.name)}" data-book="1">${icon('target', 14)}<span>${t(white ? 'op.learnW' : 'op.learnB')}</span></button>`;
  return `<details class="lineprev"${open ? ' open' : ''} data-line="${esc(line)}" data-flip="0" data-row="${esc(r.name)}"><summary><span class="opn">${esc(label)}</span><span class="ev">${esc(r.eco)}</span></summary>
    <div class="ministage"><div class="mini"></div></div><code class="opmoves">${esc(moves(r.sans))}</code><div class="learnrow">${btn(true)}${btn(false)}</div>
    <div class="learnrow reprow"><span class="ev">${t('rep.save')}</span>${save(true)}${save(false)}</div></details>`;
}

// Un gruppo = una variante con le sue sottovarianti (ognuna aggiunge mosse alla linea base). Con una sola riga si mostra la riga e basta.
// Ultime due semi-mosse di una linea («6.Bg5», «5...a6 6.Be3»): distinguono righe base con lo stesso nome e codici ECO diversi.
const tail = (sans) => { const out = []; for (let i = Math.max(0, sans.length - 2); i < sans.length; i++) out.push(i % 2 === 0 ? `${i / 2 + 1}.${sans[i]}` : (out.length ? sans[i] : `${(i + 1) / 2}...${sans[i]}`)); return out.join(' '); };
function groupView(g, q) {
  const open = !!q || g.rows.some((x) => x.row.name === focus);
  if (g.rows.length === 1) { const r = g.rows[0].row; return rowView(r, r.name === focus, r.short || t('op.base')); }
  const eco = [...new Set(g.rows.map((x) => x.row.eco))].sort(), inner = g.rows.map((x, i) => rowView(x.row, x.row.name === focus, x.sub || (i === 0 ? t('op.base') : `${t('op.base')} · ${tail(x.row.sans)}`))).join('');
  return `<details class="opgrp"${open ? ' open' : ''}><summary><b>${esc(g.title || t('op.base'))}</b><span class="ev">${esc(eco[0])}${eco.length > 1 ? '–' + esc(eco[eco.length - 1]) : ''} · ${t('op.n', { n: g.rows.length })}</span></summary>
    ${inner}</details>`;
}

// Repertorio personale: le linee salvate (per colore) con anteprima, rimozione e «Allena tutto».
function repRow(x) {
  return `<details class="lineprev" data-line="${esc(x.line)}" data-flip="${x.white ? 0 : 1}"><summary><span class="opn">${esc(x.name)}</span><span class="ev">${esc(x.eco)}</span></summary>
    <div class="ministage"><div class="mini"></div></div><code class="opmoves">${esc(moves(x.line.split(/\s+/)))}</code><div class="learnrow"><button type="button" class="link" data-rep-del="${esc(x.id)}">${t('rep.del')}</button></div></details>`;
}
function repCard() {
  if (!rep.length) return `<p class="ev small">${t('rep.hint')}</p>`;
  const g = byColor(rep), part = (list, k) => (list.length ? `<div class="opgroup">${t(k)}</div>${list.map(repRow).join('')}` : '');
  return `<div class="card"><h4>${icon('book', 14)}${t('rep.title')} <span class="ev">${rep.length}</span></h4>${part(g.white, 'rep.wh')}${part(g.black, 'rep.bl')}
    <button type="button" class="btn block" id="rep-train"><span>${t('rep.trainAll')}</span></button><p class="ev small" id="rep-msg" role="status"></p></div>`;
}

function famList(list) {
  const mark = (f) => (guideFor(f.name) ? icon('bulb', 13) : '');
  return list.map((f) => `<button type="button" class="opfam" data-fam="${esc(f.name)}"><b>${esc(f.name)} ${mark(f)}</b><span class="ev">${esc(f.eco)} · ${t(f.count === 1 ? 'op.n1' : 'op.n', { n: f.count })}</span></button>`).join('');
}

// Guida scritta (idea, piano, cosa evitare): italiano e inglese; le altre lingue mostrano l'inglese.
// La guida di una famiglia vale anche per le sue «sorelle» (es. «Queen's Gambit Declined» usa quella di «Queen's Gambit»).
function guideFor(name) {
  if (guides[name]) return guides[name];
  const k = Object.keys(guides).filter((x) => name.startsWith(x + ' ')).sort((a, b) => b.length - a.length)[0];
  return k ? guides[k] : null;
}
const LEVEL = ['op.lv1', 'op.lv2', 'op.lv3'];
const STYLE = { classic: 'op.stClassic', open: 'op.stOpen', solid: 'op.stSolid', positional: 'op.stPositional', dynamic: 'op.stDynamic', tactical: 'op.stTactical' };
// Lezione: mosse chiave commentate (ognuna con la sua scacchiera), trappole verificate e cosa fare se l'avversario devia.
function lessonFor(name) {
  if (lessons[name]) return lessons[name];
  const k = Object.keys(lessons).filter((x) => name.startsWith(x + ' ')).sort((a, b) => b.length - a.length)[0];
  return k ? lessons[k] : null;
}
// Puzzle della lezione (data/puzzles.js): si trasformano in esercizi di Allenati con il pulsante della guida.
function puzzlesFor(name) {
  const k = lessons[name] ? name : Object.keys(lessons).filter((x) => name.startsWith(x + ' ')).sort((a, b) => b.length - a.length)[0];
  return k && puzzles[k] ? { key: k, list: puzzles[k] } : null;
}
function puzzleBtn(name) {
  const p = puzzlesFor(name); if (!p) return '';
  return `<button type="button" class="btn block" data-puz="${esc(p.key)}"><span>${t('op.puzBtn', { n: p.list.length })}</span></button>`;
}
function lessonHtml(name, g) {
  const l = lessonFor(name); if (!l) return '';
  const lg = getLang(), std = lg === 'it' || lg === 'en', T = ltr[name] || {}, flip = g.side === 'b', sans = l.line.split(' ');
  // it/en dal dato; es/de/fr dalla traduzione (stesso ordine), con ripiego sull'inglese
  const tx = (x, i, kind, field) => (std ? (field === 'n' ? x.name[lg] : x[lg]) : pick(field === 'n' ? x.name : x, T[kind]?.[i]?.[field], lg));
  const stx = (s, i) => (std ? s[lg] : pick(s, T.s?.[i], lg));
  const item = (line, fl, title, chip, body) => `<details class="lineprev lesson" data-line="${esc(line)}" data-flip="${fl ? 1 : 0}"><summary><span class="opn">${esc(title)}</span>${chip ? `<span class="ev">${esc(chip)}</span>` : ''}</summary><div class="ministage"><div class="mini"></div></div><p class="lsnote">${esc(body)}</p></details>`;
  const label = (ply) => `${Math.ceil(ply / 2)}${ply % 2 ? '.' : '...'}${sans[ply - 1]}`;
  const sec = (k, list) => (list.length ? `<h5 class="lsh">${t(k)}</h5>${list.join('')}` : '');
  return sec('op.lsMoves', l.steps.map((s, i) => item(sans.slice(0, s.ply).join(' '), flip, label(s.ply), '', stx(s, i))))
    + sec('op.lsTraps', (l.traps || []).map((x, i) => item(x.line, x.side === 'b', tx(x, i, 't', 'n'), t(x.side === 'w' ? 'op.winW' : 'op.winB'), tx(x, i, 't', 'x'))))
    + sec('op.lsDev', (l.dev || []).map((x, i) => item(x.line, flip, tx(x, i, 'd', 'n'), '', tx(x, i, 'd', 'x'))));
}
// Approfondimento (data/deepdives.js): sezioni di linee commentate, ognuna con la sua scacchiera.
function deepHtml(name) {
  const d = deep[name]; if (!d) return '';
  const lg = getLang() === 'it' ? 'it' : 'en';
  const plans = (x) => [['h', 'op.history'], ['w', 'op.planW'], ['b', 'op.planB'], ['x', 'op.gWatch']].map(([k, label]) => (x[k] ? `<p class="lsnote"><b>${t(label)}.</b> ${esc(x[k][lg])}</p>` : '')).join('');
  // Il perché di ogni mossa (data/deepnotes.js), richiudibile.
  const why = (x) => { const m = x.line.split(' '); return `<details class="whys"><summary>${t('op.whys')}</summary><ul>${m.map((san, i) => { const n = whys[name]?.[m.slice(0, i + 1).join(' ')]; return n ? `<li><b>${Math.floor(i / 2) + 1}${i % 2 ? '...' : '.'}${esc(san)}</b> ${esc(n[lg === 'it' ? 0 : 1])}</li>` : ''; }).join('')}</ul></details>`; };
  const item = (x) => `<details class="lineprev lesson" data-line="${esc(x.line)}" data-flip="${x.side === 'b' ? 1 : 0}"><summary><span class="opn">${esc(x.name[lg])}</span></summary><div class="ministage"><div class="mini"></div></div><p class="lsnote">${esc(x[lg])}</p>${plans(x)}${why(x)}</details>`;
  // Partite modello: stessa anteprima delle varianti, con commenti solo nei momenti chiave.
  const model = (g) => { const m = g.line.split(' '); return `<details class="lineprev lesson model" data-line="${esc(g.line)}" data-flip="${g.side === 'b' ? 1 : 0}"><summary><span class="opn">${esc(g.name[lg])}</span></summary><div class="ministage"><div class="mini"></div></div><p class="lsnote">${esc(g[lg])}</p><ul class="moments">${Object.entries(g.notes).map(([p, n]) => `<li><button type="button" class="link" data-ply="${p}" aria-pressed="false">${Math.ceil(p / 2)}${p % 2 ? '.' : '...'}${esc(m[p - 1])}</button> ${esc(noteText(n[lg === 'it' ? 0 : 1], +p))}</li>`).join('')}</ul><p class="ev small">${t('gm.src')} <a href="${esc(g.source)}" target="_blank" rel="noopener noreferrer">Wikipedia</a> (CC BY-SA 4.0).</p></details>`; };
  return `<div class="card"><h4>${icon('book', 14)}${t('op.deepTitle')}</h4>
    <details class="whys story"><summary>${t('op.story')}</summary>${d.history.map((h) => `<p class="lsnote">${esc(h[lg])}</p>`).join('')}<p class="ev small">${t('op.storySrc')} ${d.sources.map((u) => `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">Wikipedia</a>`).join(', ')} (CC BY-SA 4.0).</p></details>
    ${d.sections.map((s) => `<h5 class="lsh">${esc(s.name[lg])}</h5>${s.items.map(item).join('')}`).join('')}
    ${d.models.length ? `<h5 class="lsh">${t('op.models')}</h5>${d.models.map(model).join('')}` : ''}
    <button type="button" class="btn block" data-deep="${esc(name)}"><span>${t('op.deepTrain')}</span></button>
    ${finds[name] ? `<button type="button" class="btn block" data-find="${esc(name)}"><span>${t('op.findBtn', { n: finds[name].length })}</span></button>` : ''}${traps[name] ? `<button type="button" class="btn block" data-trap="${esc(name)}"><span>${t('op.trapBtn', { n: traps[name].length })}</span></button>` : ''}</div>`;
}
function guideCard(name) {
  const g = guideFor(name); if (!g) return '';
  const lg = getLang(), [idea, plan, watch] = lg === 'it' || lg === 'en' ? g[lg] : g.en.map((en, k) => pick({ en }, gtr[name]?.map((v) => v[k]), lg));
  const item = (ic, k, txt) => `<li>${icon(ic, 16)}<div><b>${t(k)}</b><br>${esc(txt)}</div></li>`;
  const chips = [t(g.side === 'w' ? 'op.sideW' : 'op.sideB'), t(LEVEL[g.level - 1]), t(STYLE[g.style])].map((x) => `<span class="gchip">${esc(x)}</span>`).join('');
  const lesson = lessonHtml(name, g) + puzzleBtn(name);
  const key = rowView({ sans: g.key.split(' '), name: name, eco: '', short: t('op.gKey') }, false);
  return `<div class="card"><h4>${icon('bulb', 14)}${t('op.gTitle')}</h4><div class="gchips">${chips}</div><ul class="tips">${item('target', 'op.gIdea', idea)}${item('crown', 'op.gPlan', plan)}${item('alert', 'op.gWatch', watch)}</ul>${key}${lesson}</div>`;
}

function render() {
  const out = $('op-out'), q = $('op-q').value.trim();
  if (!book) { out.innerHTML = `<span class="ev">${t('op.loading')}</span>`; return; }
  if (q) {
    const { families, rows } = book.search(q, { maxRows: MAX_ROWS });
    out.innerHTML = !families.length && !rows.length ? `<span class="ev">${t('op.none')}</span>`
      : (families.length ? `<div class="sec2">${t('op.families')}</div><div class="opfams">${famList(families.slice(0, 30))}</div>` : '')
      + (rows.length ? `<div class="sec2">${t('op.variants')}</div>${rows.map((r) => rowView(r, false)).join('')}` : '');
    return;
  }
  if (cur) {
    const f = book.family(cur);
    if (f) {
      const q = norm(fq), groups = groupRows(f.rows).filter((g) => !q || norm(g.title).includes(q) || g.rows.some((x) => norm(x.row.name).includes(q)));
      out.innerHTML = `<button type="button" class="link" id="op-back">${icon('prev', 14)}<span>${t('op.back')}</span></button>
        <h3 class="oph">${esc(f.name)} <span class="ev">${esc(f.eco)}</span></h3>
        ${guideCard(f.name)}
        ${deepHtml(f.name)}
        <p class="ev">${t('op.howto')}</p>
        ${f.rows.length > 12 ? `<input id="op-fq" type="search" autocomplete="off" spellcheck="false" placeholder="${esc(t('op.filter'))}" aria-label="${esc(t('op.filter'))}" value="${esc(fq)}">` : ''}
        ${groups.map((g) => groupView(g, q)).join('') || `<p class="ev">${t('op.noVar')}</p>`}`;
      const hit = out.querySelector('details.lineprev[open]'); if (hit) hit.scrollIntoView({ block: 'center' });
      const fi = $('op-fq'); if (fi && fq) { fi.focus(); fi.setSelectionRange(fq.length, fq.length); }
      return;
    }
  }
  const main = book.families.filter((f) => guideFor(f.name));
  const grp = (c) => book.families.filter((f) => f.eco[0] === c && !guideFor(f.name));
  out.innerHTML = `<p class="ev">${t('op.intro', { n: book.size })}</p>${repCard()}`
    + [['op.famous', main.filter((f) => famous.includes(f.name))], ...[1, 2, 3].map((n) => [LEVEL[n - 1], main.filter((f) => !famous.includes(f.name) && guideFor(f.name).level === n)])]
      .map(([k, list]) => (list.length ? `<div class="opgroup">${t(k)}</div><div class="opfams">${famList(list)}</div>` : '')).join('')
    + [['A', 'op.grpA'], ['B', 'op.grpB'], ['C', 'op.grpC'], ['D', 'op.grpD'], ['E', 'op.grpE']].map(([c, k]) => `<div class="opgroup">${t(k)}</div><div class="opfams">${famList(grp(c))}</div>`).join('')
    + `<p class="ev small">${t('op.src')}</p>`;
}

let loaded = false;
async function loadData() {
  const data = (f) => import(`../data/${f}.js`);
  const [dd, fm, tr, dn, gu, le, pz] = await Promise.all(['deepdives', 'findmove', 'traps', 'deepnotes', 'guides', 'lessons', 'puzzles'].map(data));
  deep = dd.DEEPDIVES; finds = fm.FINDMOVE; traps = tr.TRAPS; whys = dn.DEEPNOTES;
  famous = gu.FAMOUS; guides = gu.GUIDES; lessons = le.LESSONS; puzzles = pz.PUZZLES;
  if (needsContent(getLang())) [gtr, ltr] = await Promise.all([data('guides-i18n').then((m) => m.GUIDES_TR), data('lessons-i18n').then((m) => m.LESSONS_TR)]);
  loaded = true;
}

export async function showOpenings() {
  await loadRep(); render();
  if (!loaded) { try { book = book || await loadBook(); await loadData(); } catch { $('op-out').innerHTML = `<span class="ev err">${t('op.err')}</span>`; return; } render(); }
}

/** Apre la scheda Aperture sulla variante che corrisponde al nome (come lo scrive chess.com). */
export async function openOpening(name) {
  try { book = book || await loadBook(); await loadData(); } catch { return; }
  await loadRep();
  const row = book.lookup(name), fam = row && book.familyOf(row);
  $('op-q').value = '';
  cur = fam ? fam.name : null; focus = row ? row.name : null;
  document.querySelector('#study-sw [data-study="openings"]').click();   // anche se era aperta un'altra sezione di studio
  document.querySelector('.tab[data-tab="openings"]').click();
}

$('op-q').addEventListener('input', () => { cur = null; focus = null; fq = ''; render(); });
$('op-out').addEventListener('input', (e) => { if (e.target.id === 'op-fq') { fq = e.target.value; render(); } });
$('op-out').addEventListener('click', (e) => {
  const f = e.target.closest('[data-fam]');
  if (f) { cur = f.dataset.fam; focus = null; fq = ''; $('op-q').value = ''; render(); window.scrollTo(0, 0); return; }
  if (e.target.closest('#op-back')) { cur = null; focus = null; fq = ''; render(); return; }
  const sv = e.target.closest('[data-rep-save]');
  if (sv) {   // salva / togli la linea per quel colore (si aggiorna solo il pulsante: l'anteprima aperta resta com'è)
    const white = sv.dataset.white === '1', line = sv.dataset.rl;
    rep = hasLine(rep, white, line) ? removeLine(rep, (white ? 'w:' : 'b:') + line) : addLine(rep, { line, name: sv.dataset.name, eco: sv.dataset.eco, white });
    saveRep(); sv.setAttribute('aria-pressed', String(hasLine(rep, white, line)));
    return;
  }
  const pz = e.target.closest('[data-puz]');
  if (pz) {   // «Allena i puzzle»: ogni puzzle diventa un esercizio in Allenati (servono lo username: gli esercizi sono suoi)
    if (!me()) { pz.querySelector('span').textContent = t('p.needMe'); return; }
    const fam = pz.dataset.puz, lg = getLang();
    const items = puzzleItems(puzzles[fam] || [], me(), fam, lg, Date.now(), (p) => puzzleText(p, lessons[fam], ltr[fam], lg));
    saveItems(items).then((full) => { pz.querySelector('span').textContent = t('op.puzDone', { n: items.length }) + full; pz.disabled = true; });
    return;
  }
  const fm = e.target.closest('[data-find]');
  if (fm) {   // posizioni dalle partite modello: diventano esercizi in Allenati
    if (!me()) { fm.querySelector('span').textContent = t('p.needMe'); return; }
    const name = fm.dataset.find, lg = getLang() === 'it' ? 'it' : 'en';
    const items = findItems(finds[name], deep[name].models, me(), name, lg);
    saveItems(items).then((full) => { fm.querySelector('span').textContent = t('op.puzDone', { n: items.length }) + full; fm.disabled = true; });
    return;
  }
  const tp = e.target.closest('[data-trap]');
  if (tp) {   // le trappole da punire: un esercizio per ogni mossa da trovare
    if (!me()) { tp.querySelector('span').textContent = t('p.needMe'); return; }
    const name = tp.dataset.trap, lg = getLang() === 'it' ? 'it' : 'en';
    const items = trapItems(traps[name], me(), name, lg);
    saveItems(items).then((full) => { tp.querySelector('span').textContent = t('op.puzDone', { n: items.length }) + full; tp.disabled = true; });
    return;
  }
  const dp = e.target.closest('[data-deep]');
  if (dp) {   // le due linee consigliate diventano esercizi in Allenati
    if (!me()) { dp.querySelector('span').textContent = t('p.needMe'); return; }
    const items = deep[dp.dataset.deep].repertoire.flatMap((x) => lineItems(x.line, x.white, me(), dp.dataset.deep, Date.now(), true));
    saveItems(items).then((full) => { dp.querySelector('span').textContent = t('op.puzDone', { n: items.length }) + full; dp.disabled = true; });
    return;
  }
  const del = e.target.closest('[data-rep-del]');
  if (del) { rep = removeLine(rep, del.dataset.repDel); saveRep(); render(); return; }
  if (e.target.closest('#rep-train')) {
    if (!me()) { $('rep-msg').textContent = t('p.needMe'); return; }
    const items = rep.flatMap((x) => lineItems(x.line, x.white, me(), x.name, Date.now(), true));
    saveItems(items).then((full) => { $('rep-msg').textContent = t('rep.trained', { n: items.length }) + full; });
  }
});
document.addEventListener('click', (e) => {
  const b = e.target.closest && e.target.closest('[data-opening]');
  if (b) { e.preventDefault(); openOpening(b.dataset.opening); }
});
