// Profili: si aggiorna quello in uso a ogni apertura e cambio di username; nelle impostazioni si scelgono e si tolgono.
import { $, me } from './shared.js';
import { activate, keyOf, removeProfile } from '../profiles.js';
import { cleanDays, cleanItems, cleanProfiles, cleanRecords } from '../sanitize.js';
import { safeSet } from '../store.js';
import { esc, icon } from '../ui.js';
import { t } from '../i18n.js';

const read = async () => {
  const s = await chrome.storage.local.get(['profiles', 'tr:items', 'st:records', 'tr:days']);
  return { profiles: cleanProfiles(s.profiles), items: cleanItems(s['tr:items']), records: cleanRecords(s['st:records']), days: cleanDays(s['tr:days']) };
};

export async function touchProfile() {
  const d = await read(), next = activate(d.profiles, me(), d);
  await safeSet({ profiles: next });
  paint(next);
}

function paint(profiles) {
  const keys = Object.keys(profiles).sort();
  $('profiles').hidden = !keys.length;
  const cur = keyOf(me());
  $('prof-list').innerHTML = keys.map((k) => `<li><button type="button" class="gchip gf${k === cur ? ' on' : ''}" data-use="${esc(k)}" aria-pressed="${k === cur}">${esc(profiles[k].name)}</button><button type="button" class="icon-btn" data-drop="${esc(k)}" aria-label="${esc(`${t('pf.remove')}: ${profiles[k].name}`)}">${icon('x', 14)}</button></li>`).join('');
}

$('prof-list').addEventListener('click', async (e) => {
  const use = e.target.closest('[data-use]'), drop = e.target.closest('[data-drop]');
  if (!use && !drop) return;
  const d = await read(), key = (use || drop).dataset[use ? 'use' : 'drop'];
  if (use) {
    if (key === keyOf(me()) || !d.profiles[key]) return;
    await chrome.storage.local.set({ me: d.profiles[key].name });
  } else {
    if (!confirm(t('pf.removeAsk', { name: d.profiles[key]?.name || key }))) return;
    const r = removeProfile(d, key);
    await safeSet({ profiles: r.profiles, 'tr:items': r.items, 'st:records': r.records, 'tr:days': r.days });
    if (key === keyOf(me())) await chrome.storage.local.set({ me: Object.values(r.profiles)[0]?.name || '' });
    else { paint(r.profiles); return; }
  }
  await chrome.storage.local.remove('ui:last');
  location.reload();   // tutte le schede ripartono con i dati del profilo scelto
});
