// Info panel of the read-only mode: sections of "label  value" rows for a dashboard that is only looked at.
// It reads the car through the card's own helpers (_ok, _num, _fmt …) and never talks to Home Assistant itself.
// A row whose value is unknown or unavailable is simply not shown (no "—").

// security and climate are not tables: a big shield with the sentry / overheat protection pills, and tiles as in the car
export const INFO_SECTIONS = ['security', 'climate', 'charging', 'drive', 'vehicle'];
export const INFO_TITLES = { security: 'sec_security', charging: 'sec_charging', climate: 'sec_climate', drive: 'sec_drive', vehicle: 'sec_vehicle' };
export const INFO_WIDE = ['security', 'climate'];   // over the whole width of the panel

const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const LEVEL = { off: 'off', low: 's_low', medium: 's_med', med: 's_med', high: 's_high', '0': 'off', '1': 's_low', '2': 's_med', '3': 's_high' };
const DOORS = [['door_df', 'i_pos_df'], ['door_pf', 'i_pos_pf'], ['door_dr', 'i_pos_dr'], ['door_pr', 'i_pos_pr']];
const WINDOWS = [['win_fd', 'i_pos_df'], ['win_fp', 'i_pos_pf'], ['win_rd', 'i_pos_dr'], ['win_rp', 'i_pos_pr']];

// tones: '' normal · 'dim' off/nothing · 'warn' needs attention (orange) · 'ok' (green) · 'hl' active (blue)
function rowsFor(c, sec) {
  const t = k => c._t(k), rows = [];
  let sum = null;
  const add = (k, v, tone) => { if (v != null && v !== '') rows.push({ k, v, tone: tone || '' }); };
  const val = (k, d, unit) => { const n = c._num(k); if (n == null) return null; const u = c._unit(k) || unit || ''; return c._fmt(n, d) + (u ? ' ' + u : ''); };
  const bin = (label, k) => { const s = c._ok(k); if (s) add(label, t(s.state === 'on' ? 'on' : 'off'), s.state === 'on' ? 'hl' : 'dim'); };
  const lower = s => String(s).toLowerCase();

  if (sec === 'security') {
    // what is open or unlocked, by name ("Entriegelt · Kofferraum offen"); the labels on the car say which door it is
    const bad = [], known = [];
    const lk = c._ent('lock') ? c._ok('lock') : null, rl = !c._ent('lock') && c._ok('ro_locked');   // TeslaMate: on = unlocked
    if (lk || rl) { known.push('lock'); if (lk ? lk.state !== 'locked' : rl.state === 'on') bad.push(t('unlocked')); }
    const group = (label, items, fallback) => {
      const ks = items.filter(([k]) => c._ok(k));
      if (ks.length) { known.push(label); if (ks.some(([k]) => c._ok(k).state === 'on')) bad.push(label + ' ' + lower(t('open'))); return; }
      const f = fallback && c._ok(fallback); if (f) { known.push(label); if (f.state === 'open') bad.push(label + ' ' + lower(t('open'))); }
    };
    group(t('i_doors'), DOORS);
    group(t('i_windows'), WINDOWS, 'windows');
    const cover = (label, k, rok, expected) => {
      const x = c._ent(k) ? c._ok(k) : c._ok(rok); if (!x) return;
      known.push(label); if ((x.state === 'open' || x.state === 'on') && !expected) bad.push(label + ' ' + lower(t('open')));
    };
    cover(t('frunk'), 'frunk', 'ro_frunk');
    cover(t('trunk'), 'trunk', 'ro_trunk');
    cover(t('i_port'), 'charge_port', 'ro_port', c._chargeInfo().plugged);   // an open charge port with the cable in is normal
    if (known.length) sum = bad.length ? { tone: 'warn', icon: 'mdi:shield-alert', text: bad.join(' · ') } : { tone: 'ok', icon: 'mdi:shield-check', text: t(known.includes('lock') ? 'i_all_ok' : 'i_all_closed') };
    // pills: sentry mode, cabin overheat protection, somebody in the car
    const pills = [];
    const se = c._ent('sentry') ? c._ok('sentry') : c._ok('ro_sentry');
    if (se) pills.push({ k: 'sentry', icon: 'mdi:cctv', text: t('i_sentry') + ': ' + t(se.state === 'on' ? 'on' : 'off'), tone: se.state === 'on' ? 'hl' : 'dim' });
    const cop = c._ok('cop'), act = c._ok('cop_active');
    if (cop) {
      const cooling = act && act.state === 'on', off = cop.state === 'off';
      pills.push({ k: 'cop', icon: 'mdi:sun-thermometer', text: t('i_cop') + ': ' + (cooling ? t('i_cop_cooling') : off ? t('off') : cop.state === 'fan_only' ? t('i_cop_fan') : t('on')), tone: cooling ? 'hl' : off ? 'dim' : '' });
    }
    const up = c._ok('user_present'); if (up && up.state === 'on') pills.push({ k: 'person', icon: 'mdi:account', text: t('i_person'), tone: 'hl' });
    return { sum, rows, pills };
  }

  if (sec === 'charging') {
    const ci = c._chargeInfo();
    if (ci.charging) {
      add(t('i_where'), chargePlace(c, ci), 'hl');
      if (ci.power != null) add(t('i_power'), c._fmt(ci.power, ci.power < 10 ? 1 : 0) + ' ' + ci.powerU, 'ok');
      const a = c._num('charger_current'), v = c._num('charger_voltage');
      add(t('i_current'), [a != null ? c._fmt(a) + ' A' : '', v != null && v > 5 ? c._fmt(v) + ' V' : ''].filter(Boolean).join(' · '));
      add(t('i_rate'), val('charge_rate', 0));
      add(t('i_added'), val('energy_added', 1, 'kWh'));
      if (ci.mins != null) add(t('i_full_at'), c._time(new Date(Date.now() + ci.mins * 60000)));
    }
    add(t('charge_limit'), val('charge_limit', 0, '%') || val('ro_limit', 0, '%'));
    if (!ci.charging) {
      add(t('charge_amps'), val('charge_amps', 0, 'A'));
      if (c._ok('cable')) add(t('i_cable'), t(ci.plugged ? 'plugged' : 'i_unplugged'), ci.plugged ? 'hl' : 'dim');
      const cl = c._ok('cable_lock'); if (cl) add(t('i_cable_lock'), t(cl.state === 'locked' ? 'locked' : 'i_free'), cl.state === 'locked' ? '' : 'dim');
      const sc = c._ok('sched_charge'); if (sc) add(t('i_sched'), t(sc.state === 'on' ? 'i_yes' : 'i_no'), sc.state === 'on' ? 'hl' : 'dim');
    }
    const st = c._chargeStats();
    // the last session: Tesla keeps its energy until the next charge starts; the day comes from the statistics
    const last = !ci.charging ? c._num('energy_added') : null;
    if (last != null && last > 0) add(t('i_last_charge'), c._fmt(last, last < 100 ? 1 : 0) + ' kWh' + (st && st.lastDay != null && !c._narrow ? ' · ' + day(c, st.lastDay) : ''));
    if (st) {
      const kwh = n => c._fmt(n, n > 0 && n < 100 ? 1 : 0) + ' kWh';
      add(t('i_today'), kwh(st.today), st.today > 0 ? '' : 'dim');
      add(t('i_month'), kwh(st.month), st.month > 0 ? '' : 'dim');
    }
  }

  if (sec === 'climate') {
    // tiles as on the car's screen: always there, grey while off, red while heating, blue while cooling
    const tiles = [];
    const cl = c._ent('climate') ? c._ok('climate') : null, rc = !c._ent('climate') && c._ok('ro_climate');
    const ti = c._num('inside_temp'), tt = c._targetTemp();
    if (cl || rc || ti != null) {
      const on = cl ? cl.state !== 'off' : rc ? rc.state === 'on' : false;
      const mode = cl ? String(cl.state) : '', tone = !on ? 'off' : /cool/.test(mode) ? 'cool' : /heat/.test(mode) ? 'heat' : 'on';
      tiles.push({ k: 'climate', icon: on ? 'mdi:fan' : 'mdi:fan-off', label: t('i_climate'), big: ti != null ? c._fmt(ti, 0) + '°' : '',
        sub: t(on ? 'on' : 'off') + (tt != null ? ' · ' + c._fmt(tt, 1) + '°' : ''), tone });
    }
    const AUTO = { seat_fl: 'auto_seat_l', seat_fr: 'auto_seat_r', steering_level: 'auto_wheel', steering_heat: 'auto_wheel' };
    const seat = (k, label, icon, onlyOn) => {
      const x = c._ok(k); if (!x) return;
      const raw = lower(x.state), cool = /^cool/.test(raw), lv = raw.replace(/^(heat|cool) /, '');
      const opts = ((x.attributes || {}).options || []).map(o => lower(o).replace(/^(heat|cool) /, '')).filter((o, i, a) => a.indexOf(o) === i);
      const steps = opts.length > 1 ? opts.length - 1 : 3, lvl = opts.length > 1 ? Math.max(0, opts.indexOf(lv)) : ({ off: 0, low: 1, medium: 2, med: 2, high: 3 }[lv] || 0);
      if (onlyOn && !lvl) return;
      const au = AUTO[k] && c._ok(AUTO[k]), auto = !!au && au.state === 'on';
      tiles.push({ k, icon, label, bars: [steps, lvl], sub: lvl ? t(LEVEL[lv] || 'on') : t('off'), auto, tone: !lvl ? 'off' : cool ? 'cool' : 'heat' });
    };
    seat('seat_fl', t('i_pos_df'), 'mdi:car-seat-heater'); seat('seat_fr', t('i_pos_pf'), 'mdi:car-seat-heater');
    seat('seat_rl', t('i_pos_dr'), 'mdi:car-seat-heater', true); seat('seat_rr', t('i_pos_pr'), 'mdi:car-seat-heater', true);   // rear seats only while they are on
    if (c._ok('steering_level')) seat('steering_level', t('i_wheel'), 'mdi:steering');
    else { const w = c._ok('steering_heat'); if (w) { const au = c._ok('auto_wheel'), on = w.state === 'on'; tiles.push({ k: 'steering_heat', icon: 'mdi:steering', label: t('i_wheel'), sub: t(on ? 'on' : 'off'), auto: !!au && au.state === 'on', tone: on ? 'heat' : 'off' }); } }
    const flag = (k, label, icon, tone, onlyOn) => { const x = c._ok(k); if (!x) return; const on = x.state === 'on'; if (onlyOn && !on) return; tiles.push({ k, icon, label, sub: t(on ? 'on' : 'off'), tone: on ? tone : 'off' }); };
    flag('defrost', t('i_defrost'), 'mdi:car-defrost-front', 'heat');
    flag('precond', t('i_precond'), 'mdi:thermometer-auto', 'on', true);
    flag('batt_heater', t('i_batt_heater'), 'mdi:battery-heart-variant', 'heat', true);
    return { sum, rows, tiles };
  }

  if (sec === 'drive') {
    // driving today, its consumption and how good it is, the last trip, and what the car lost while parked
    const tr = c._tripData(), du = c._unit('odometer') || 'km', km = n => c._fmt(n, n < 10 ? 1 : 0) + ' ' + du;
    if (tr) {
      add(t('i_drove_today'), km(tr.todayKm), tr.todayKm > 0 ? '' : 'dim');
      const per = (kwh, d) => (kwh != null && d >= 3 ? kwh / d * 100 : null);
      let v = per(tr.todayKwh, tr.todayKm), label = t('i_cons');
      if (v == null && tr.trip) { v = per(tr.trip.kwh, tr.trip.km); label = t('i_cons_trip'); }
      // how good: up to 17.5 kWh/100 km good (Model Y Standard: 13.1 by the norm, 14 to 18 on the road), up to 22 normal (winter), above high
      if (v != null) { const g = v <= 17.5 ? ['ok', 'c_good'] : v <= 22 ? ['', 'c_normal'] : ['warn', 'c_high']; add(label, c._fmt(v, 1) + (c._narrow ? ' kWh' : ' kWh/100 ' + du), g[0]); add(t('i_grade'), t(g[1]), g[0]); }
    }
    // the last trip: from an integration that keeps one (distance and duration), else from the odometer
    const td = c._num('trip_dist'), tm = c._num('trip_min');
    if (td != null && td > 0) add(t('i_last_trip'), km(td) + (tm != null && tm > 0 ? ' · ' + c._dur(tm) : ''));
    else if (tr && tr.trip) add(t('i_last_trip'), km(tr.trip.km) + (tr.trip.min > 0 ? ' · ' + c._dur(tr.trip.min) : ''));
    if (tr && tr.idle) { const p = tr.idle.pct; add(t('i_idle'), (p > 0 ? '−' : '') + c._fmt(p, 0) + ' %' + (c._narrow ? '' : ' ' + t('i_since') + ' ' + when(c, tr.idle.since)), p >= 3 ? 'warn' : p > 0 ? '' : 'dim'); }
  }

  if (sec === 'vehicle') {
    const loc = c._ok('location');
    if (loc) add(t('i_location'), loc.state === 'home' ? t('home') : loc.state === 'not_home' ? t('away') : c._fs(loc));
    // while the car is being navigated somewhere: the destination and what the car says about the way there
    const nav = c._nav();
    if (nav) {
      if (nav.name) add(t('i_dest'), nav.name, 'hl');
      if (nav.at) add(t('i_arrival'), c._time(nav.at) + (nav.mins != null && nav.mins >= 0 ? ' · ' + c._dur(nav.mins) : ''), 'hl');
      if (nav.dist != null) add(t('i_dist_left'), c._fmt(nav.dist, nav.dist < 10 ? 1 : 0) + ' ' + nav.distU);
      if (nav.batt != null) add(t('i_arrival_batt'), c._fmt(nav.batt, 0) + ' %');
      if (nav.delay != null && nav.delay >= 1) add(t('i_traffic'), '+' + c._fmt(nav.delay, 0) + ' min', 'warn');
    }
    // how old the values are: the car sleeps most of the time and the card never wakes it
    const age = c._dataAge(), on = c._ok('online'), rs = c._ok('ro_state');
    if (on) add(t('i_status'), t(on.state === 'on' ? 'i_online' : 'asleep'), on.state === 'on' ? '' : 'dim'); else if (rs) add(t('i_status'), c._fs(rs));
    if (age) add(t('i_asof'), c._time(age));
    add(t('i_odo'), val('odometer', 0));
    const up = c._ok('update');
    if (up) {
      const a = up.attributes || {}, newer = a.latest_version && a.latest_version !== a.installed_version;
      const link = c._config.release_notes !== false;   // release_notes: false = the version is plain text, not a link
      if (a.installed_version) { add(t('i_software'), a.installed_version); if (link) rows[rows.length - 1].href = notesUrl(a.installed_version, newer ? '' : a.release_url); }
      if (up.state === 'on') { add(t('i_update'), newer ? a.latest_version : t('i_available'), 'hl'); if (link && newer) rows[rows.length - 1].href = notesUrl(a.latest_version, a.release_url); }
    }
  }
  return { sum, rows };
}

// where the car is charging right now: fast charger (Tesla's own or another network), at home, or somewhere else on AC
function chargePlace(c, ci) {
  const ty = c._ok('charger_type'), type = ty ? String(ty.state) : '';
  if (c._fastCharge(ci.charging)) return /tesla|supercharger/i.test(type) ? 'Supercharger' : c._t('i_dc');
  const loc = c._ok('location');
  return loc && loc.state === 'home' ? c._t('home') : c._t('i_ac_other');
}

// What is new in a software version: Home Assistant has the version number only (the Tesla integrations deliver no
// release notes), so the row links to the page of that version on Not a Tesla App. If the integration does name a page
// of its own (release_url of the update entity), that one is used. A plain link: nothing is loaded until it is tapped.
const NOTES = 'https://www.notateslaapp.com/software-updates/version/{v}/release-notes';
export function notesUrl(version, own) {
  if (typeof own === 'string' && /^https:\/\/\S+$/.test(own)) return own;
  const v = String(version == null ? '' : version).trim().split(/\s+/)[0];   // "2026.38.200 0a1b2c3d" → the number without the build
  return /^20\d\d\.\d{1,3}(\.\d{1,4}){0,3}$/.test(v) ? NOTES.replace('{v}', v) : '';
}

// a day: "today" or "Fr 05.12."; a moment: "20:14" today, else "Fr 20:14"
function day(c, ms) {
  const d = new Date(ms), now = new Date();
  if (d.toDateString() === now.toDateString()) return c._t('i_today_s');
  try { return new Intl.DateTimeFormat(c._locale(), { weekday: 'short', day: '2-digit', month: '2-digit' }).format(d); } catch (e) { return d.toLocaleDateString(); }
}
function when(c, ms) {
  const d = new Date(ms);
  if (d.toDateString() === new Date().toDateString()) return c._time(d);
  try { return new Intl.DateTimeFormat(c._locale(), { weekday: 'short', hour: '2-digit', minute: '2-digit' }).format(d); } catch (e) { return c._time(d); }
}

export function infoHtml(c, sec) {
  const { sum, rows, pills, tiles } = rowsFor(c, sec);
  if (sec === 'security') {
    if (!sum && !(pills && pills.length)) return '';
    return (sum ? `<div class="isum hero ${sum.tone}"><ha-icon icon="${sum.icon}"></ha-icon><span>${esc(sum.text)}</span></div>` : '')
      + (pills && pills.length ? `<div class="pills">${pills.map(p => `<span class="pl ${p.tone}" data-k="${p.k}"><ha-icon icon="${p.icon}"></ha-icon><span>${esc(p.text)}</span></span>`).join('')}</div>` : '');
  }
  if (sec === 'climate') {
    if (!tiles || !tiles.length) return '';
    const bars = b => b ? `<span class="lv">${[...Array(b[0])].map((_, i) => `<i${i < b[1] ? ' class="on"' : ''}></i>`).join('')}</span>` : '';
    return `<div class="tiles">${tiles.map(x => `<div class="tile ${x.tone}" data-k="${x.k}">${x.auto ? '<em class="au">Auto</em>' : ''}<ha-icon icon="${x.icon}"></ha-icon><b>${esc(x.label)}</b>`
      + (x.big ? `<span class="big">${esc(x.big)}</span>` : bars(x.bars)) + `<small>${esc(x.sub)}</small></div>`).join('')}</div>`;
  }
  if (!rows.length) return '';
  const row = r => r.href
    ? `<a class="ir lnk ${r.tone}" href="${esc(r.href)}" target="_blank" rel="noopener noreferrer" title="${esc(c._t('i_notes'))}"><span class="k">${esc(r.k)}</span><span class="v">${esc(r.v)}</span></a>`
    : `<div class="ir ${r.tone}"><span class="k">${esc(r.k)}</span><span class="v">${esc(r.v)}</span></div>`;
  return (sum ? `<div class="isum ${sum.tone}"><ha-icon icon="${sum.icon}"></ha-icon><span>${esc(sum.text)}</span></div>` : '') + rows.map(row).join('');
}
