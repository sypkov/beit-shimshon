/* Optional first-party page statistics. No IP, location, user agent or personal data in event payloads. */
(() => {
  'use strict';
  const select = document.getElementById('citySelect');
  const api = window.BeitAnalytics;
  if (!select || !api || !window.crypto?.randomUUID) return;
  const consentKey = 'beit-shimshon-analytics-consent-v1';
  const visitorKey = 'beit-shimshon-analytics-browser-v1';
  const visitKey = 'beit-shimshon-analytics-visit-v1';
  const cityKey = 'beit-shimshon-divine-city';
  const HALF_HOUR = 30 * 60 * 1000;
  const SIX_MONTHS = 180 * 24 * 60 * 60 * 1000;
  const get = k => { try { return localStorage.getItem(k); } catch { return null; } };
  const set = (k,v) => { try { localStorage.setItem(k,v); return true; } catch { return false; } };
  const remove = k => { try { localStorage.removeItem(k); } catch {} };
  const parse = k => { try { return JSON.parse(get(k)); } catch { return null; } };
  const validId = x => typeof x === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(x);
  let pageSent = false;
  let previous = select.value;
  let chosenBeforeConsent = false;
  let consent = get(consentKey);
  function ids() {
    const now = Date.now();
    let visitor = parse(visitorKey);
    if (!validId(visitor?.id) || !(visitor.expires > now)) {
      visitor = {id: crypto.randomUUID(), expires: now + SIX_MONTHS};
      if (!set(visitorKey, JSON.stringify(visitor))) return null;
      remove(visitKey);
    }
    let visit = parse(visitKey);
    if (!validId(visit?.id) || visit.visitor !== visitor.id || !(visit.touched <= now && now - visit.touched < HALF_HOUR)) {
      visit = {id: crypto.randomUUID(), visitor: visitor.id};
    }
    visit.touched = now;
    if (!set(visitKey, JSON.stringify(visit))) return null;
    return {visitor: visitor.id, visit: visit.id};
  }
  function record(type, city, source) {
    if (consent !== 'yes' || get(consentKey) !== 'yes' || !city) return;
    const identity = ids();
    if (!identity) return;
    api.rpc('record', {
      p_event_id: crypto.randomUUID(),
      p_visitor_id: identity.visitor,
      p_visit_id: identity.visit,
      p_event_type: type,
      p_city: city,
      p_city_source: source
    }, null, true).catch(() => {});
  }
  function pageView() {
    if (pageSent || consent !== 'yes') return;
    pageSent = true;
    const source = chosenBeforeConsent ? 'chosen' : get(cityKey) === select.value ? 'saved' : 'default';
    record('page_view', select.value, source);
  }
  select.addEventListener('change', event => {
    const next = select.value;
    if (!event.isTrusted || !next || next === previous) return;
    previous = next;
    if (consent === 'yes' && get(consentKey) === 'yes') {
      pageView();
      record('city_change', next, 'chosen');
    } else {
      chosenBeforeConsent = true;
    }
  });
  const box = document.createElement('aside');
  box.setAttribute('aria-label', 'Настройки статистики');
  box.style.cssText = 'max-width:100%;margin:16px 0 0;padding:12px 14px;border:1px solid rgba(189,161,103,.28);border-radius:12px;font:inherit;font-size:13px;line-height:1.55;color:inherit';
  const explanation = document.createElement('p');
  explanation.style.cssText = 'margin:0 0 10px';
  explanation.textContent = 'Разрешить обезличенную статистику посещений и выбранных городов? Учитываются выбранный город, время события и случайный идентификатор браузера (до 180 дней), без геолокации, имени и IP-адреса в журнале. Выбор можно изменить в любой момент.';
  const actions = document.createElement('div');
  actions.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;align-items:center';
  const button = (label) => {
    const el = document.createElement('button');
    el.type = 'button';
    el.textContent = label;
    el.style.cssText = 'padding:7px 12px;border:1px solid rgba(189,161,103,.55);border-radius:8px;background:transparent;color:inherit;cursor:pointer;font:inherit';
    return el;
  };
  const allow = button('Разрешить');
  const deny = button('Не разрешать');
  const settings = button('Настройки статистики');
  const feedback = document.createElement('span');
  feedback.style.cssText = 'opacity:.8';
  feedback.setAttribute('role','status');
  actions.append(allow, deny, settings, feedback);
  box.append(explanation, actions);
  (document.querySelector('main') || document.body).append(box);
  function show(open) {
    explanation.hidden = !open;
    allow.hidden = !open;
    deny.hidden = !open;
    settings.hidden = open;
    // Explicit display also works with a site-wide button rule.
    for (const el of [explanation,allow,deny,settings]) el.style.display = el.hidden ? 'none' : '';
    feedback.textContent = open ? '' : consent === 'yes' ? 'Статистика разрешена' : 'Статистика отключена';
  }
  allow.addEventListener('click', () => {
    if (!set(consentKey,'yes')) { feedback.textContent = 'Сохранить выбор не удалось; статистика отключена.'; return; }
    consent = 'yes'; show(false); pageView();
  });
  deny.addEventListener('click', () => {
    consent = 'no'; set(consentKey,'no'); remove(visitorKey); remove(visitKey);
    pageSent = false; show(false);
  });
  settings.addEventListener('click', () => show(true));
  window.addEventListener('storage', e => {
    if (e.key !== consentKey) return;
    consent = get(consentKey);
    if (consent !== 'yes') pageSent = false;
    show(consent !== 'yes' && consent !== 'no');
  });
  show(consent !== 'yes' && consent !== 'no');
  pageView();
})();
