// «Tu e la tua fascia» in Progressi: le tue medie accanto a quelle dei giocatori di Lichess con un punteggio simile.
import { $, TC_LABEL, localeTag } from './shared.js';
import { BAND_MAX, MIN_MINE, compare, defaults } from '../bands.js';
import { esc, icon } from '../ui.js';
import { t } from '../i18n.js';

let data = null, pick = null, records = [];   // pick: scelta fatta a mano (ritmo e fascia)

export async function renderCompare(recs) {
  const box = $('cmp-box');
  records = recs;
  box.hidden = !recs.length;
  if (!recs.length) return;
  try { data = data || await import('../data/bands.js'); } catch { box.hidden = true; return; }
  draw();
}

const label = (key) => (key === 'acc' ? t('cmp.acc') : key === 'err' ? t('cmp.err') : t('cmp.loss', { phase: t('pr.phase.' + key).replace(/ \(.*\)$/, '') }));
const bandText = (b) => (b >= BAND_MAX ? `${b}+` : `${b}–${b + 199}`);

function draw() {
  const { BANDS, SOURCE } = data, auto = defaults(records, BANDS);
  const speeds = Object.keys(BANDS);
  const speed = pick?.speed || auto?.speed || speeds[0];
  const bands = Object.keys(BANDS[speed]).map(Number).sort((a, b) => a - b);
  const want = pick?.band ?? (auto?.speed === speed ? auto.band : defaults(records.filter((r) => r.tc === speed), BANDS)?.band ?? 1200);
  const band = bands.reduce((best, b) => (Math.abs(b - want) < Math.abs(best - want) ? b : best), bands[0]);
  const c = compare(records, BANDS, speed, band);
  const opt = (v, text, on) => `<option value="${esc(v)}"${on ? ' selected' : ''}>${esc(text)}</option>`;
  const rows = c.rows.map((r) => `<tr class="${r.worse ? 'worse' : ''}"><th scope="row">${esc(label(r.key))}</th><td>${r.you}</td><td>${r.them}</td></tr>`).join('');
  const ops = c.openings.map((o) => `<tr class="${o.worse ? 'worse' : ''}"><th scope="row">${esc(o.name)} <span class="ev">${esc(t(o.white ? 'p.white' : 'p.black'))} · ${o.n}</span></th><td>${o.you}%</td><td>${o.them}%</td></tr>`).join('');
  const head = `<tr><td></td><th scope="col">${esc(t('cmp.you'))}</th><th scope="col">${esc(t('cmp.them'))}</th></tr>`;
  const month = new Date(SOURCE.month + '-15').toLocaleDateString(localeTag(), { month: 'long', year: 'numeric' });
  $('cmp-box').innerHTML = `<div class="card cmp"><h4>${icon('swords', 14)}${esc(t('cmp.title'))}</h4>
    <div class="cmpsel"><select id="cmp-speed" aria-label="${esc(t('cmp.speed'))}">${speeds.map((s) => opt(s, TC_LABEL[s] || s, s === speed)).join('')}</select>
    <select id="cmp-band" aria-label="${esc(t('cmp.band'))}">${bands.map((b) => opt(b, bandText(b), b === band)).join('')}</select></div>
    ${rows ? `<table>${head}${rows}</table>` : `<p class="ev">${esc(t('cmp.need', { n: MIN_MINE, have: c.games }))}${ops ? ` ${esc(t('cmp.meanwhile'))}` : ''}</p>`}
    ${ops ? `<h5>${esc(t('cmp.openings'))}</h5><table>${head}${ops}</table>` : ''}
    <p class="ev small">${esc(t('cmp.note', { month, n: c.ref.n.toLocaleString(localeTag()), ev: c.ref.ev.toLocaleString(localeTag()) }))}</p></div>`;
}

$('cmp-box').addEventListener('change', (e) => {
  if (e.target.id === 'cmp-speed') pick = { speed: e.target.value };
  else if (e.target.id === 'cmp-band') pick = { speed: $('cmp-speed').value, band: +e.target.value };
  else return;
  const id = e.target.id;
  draw(); $(id).focus();
});
