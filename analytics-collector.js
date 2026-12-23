/* Page statistics without browser/session identifiers or analytics storage. */
(() => {
  'use strict';
  const select = document.getElementById('citySelect');
  const api = window.BeitAnalytics;
  if (!select || !api || !window.crypto?.randomUUID) return;

  // Remove identifiers from the previous opt-in implementation; respect any past refusal.
  let optedOut = false;
  try {
    optedOut = localStorage.getItem('beit-shimshon-analytics-consent-v1') === 'no';
    localStorage.removeItem('beit-shimshon-analytics-browser-v1');
    localStorage.removeItem('beit-shimshon-analytics-visit-v1');
  } catch {}
  if (optedOut || navigator.globalPrivacyControl === true || navigator.doNotTrack === '1') return;

  function record(type, city, source) {
    if (!city) return;
    api.rpc('record_unlinked', {
      p_event_id: crypto.randomUUID(),
      p_event_type: type,
      p_city: city,
      p_city_source: source
    }, null, true).catch(() => {});
  }

  let previous = select.value;
  let source = 'default';
  // This is the existing functional city preference, not an analytics identifier.
  try {
    if (localStorage.getItem('beit-shimshon-divine-city') === previous) source = 'saved';
  } catch {}
  record('page_view', previous, source);
  select.addEventListener('change', event => {
    const next = select.value;
    if (!event.isTrusted || !next || next === previous) return;
    previous = next;
    record('city_change', next, 'chosen');
  });
})();
