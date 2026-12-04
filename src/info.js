// Info panel of the read-only mode: sections of "label  value" rows for a dashboard that is only looked at.
// It reads the car through the card's own helpers (_ok, _num, _fmt …) and never talks to Home Assistant itself.
// A row whose value is unknown or unavailable is simply not shown (no "—").

export const INFO_SECTIONS = ['security', 'charging', 'climate', 'vehicle'];
export const INFO_TITLES = { security: 'sec_security', charging: 'sec_charging', climate: 'sec_climate', vehicle: 'sec_vehicle' };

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
    let open = 0, unlocked = false, lockKnown = false;
    const lk = c._ent('lock') ? c._ok('lock') : null, rl = !c._ent('lock') && c._ok('ro_locked');   // TeslaMate: on = unlocked
    if (lk || rl) { lockKnown = true; unlocked = lk ? lk.state !== 'locked' : rl.state === 'on'; add(t('i_lock'), t(unlocked ? 'unlocked' : 'locked'), unlocked ? 'warn' : ''); }
    // doors / windows: one row for the four of them; says which one is open
    const group = (label, items, fallback) => {
      const known = items.filter(([k]) => c._ok(k));
      if (known.length) {
        const op = known.filter(([k]) => c._ok(k).state === 'on'); open += op.length;
        add(label, !op.length ? t('closed') : op.length === 1 ? t(op[0][1]) + ' ' + lower(t('open')) : op.length + ' ' + lower(t('open')), op.length ? 'warn' : '');
      } else if (fallback) {
        const s = c._ok(fallback); if (!s) return;
        const o = s.state === 'open'; if (o) open++;
        add(label, t(o ? 'open' : 'closed'), o ? 'warn' : '');
      }
    };
    group(t('i_doors'), DOORS);
    group(t('i_windows'), WINDOWS, 'windows');
    const cover = (label, k, rok, expected) => {
      const s = c._ent(k) ? c._ok(k) : c._ok(rok); if (!s) return;
      const o = s.state === 'open' || s.state === 'on'; if (o && !expected) open++;
      add(label, t(o ? 'open' : 'closed'), o ? (expected ? 'hl' : 'warn') : '');
    };
    cover(t('frunk'), 'frunk', 'ro_frunk');
    cover(t('trunk'), 'trunk', 'ro_trunk');
    cover(t('i_port'), 'charge_port', 'ro_port', c._chargeInfo().plugged);   // an open charge port with the cable in is normal
    const se = c._ent('sentry') ? c._ok('sentry') : c._ok('ro_sentry');
    if (se) add(t('i_sentry'), t(se.state === 'on' ? 'on' : 'off'), se.state === 'on' ? 'hl' : 'dim');
    const up = c._ok('user_present'); if (up && up.state === 'on') add(t('i_person'), t('i_yes'), 'hl');
    if (rows.length) {
      const bits = []; if (unlocked) bits.push(t('unlocked')); if (open) bits.push(open + ' ' + lower(t('open')));
      sum = bits.length ? { tone: 'warn', icon: 'mdi:shield-alert', text: bits.join(' · ') } : { tone: 'ok', icon: 'mdi:shield-check', text: t(lockKnown ? 'i_all_ok' : 'i_all_closed') };
    }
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
    if (st) {
      const kwh = n => c._fmt(n, n > 0 && n < 100 ? 1 : 0) + ' kWh';
      add(t('i_today'), kwh(st.today), st.today > 0 ? '' : 'dim');
      add(t('i_month'), kwh(st.month), st.month > 0 ? '' : 'dim');
      // rough figure: energy charged over distance driven, last 30 days; only once there is enough distance to mean something
      // (on a phone the two columns are narrow: "Per 100 km  ≈ 34.9 kWh" instead of "Consumption  ≈ 34.9 kWh/100 km")
      if (st.dist30 >= 150 && st.kwh30 > 0) { const v = '≈ ' + c._fmt(st.kwh30 / st.dist30 * 100, 1) + ' kWh'; if (c._narrow) add(t('i_per') + ' 100 ' + st.distUnit, v); else add(t('i_cons'), v + '/100 ' + st.distUnit); }
    }
  }

  if (sec === 'climate') {
    const cl = c._ent('climate') ? c._ok('climate') : null, rc = !c._ent('climate') && c._ok('ro_climate');
    if (cl || rc) {
      const on = cl ? cl.state !== 'off' : rc.state === 'on', tt = c._targetTemp();
      add(t('i_climate'), t(on ? 'on' : 'off') + (tt != null ? ' · ' + c._fmt(tt, 1) + '°' : ''), on ? 'hl' : 'dim');
    }
    const level = (label, k, onlyOn) => {
      const s = c._ok(k); if (!s) return;
      const raw = lower(s.state).replace(/^(heat|cool) /, ''), key = LEVEL[raw], off = key === 'off';
      if (off && onlyOn) return;
      add(label, key ? t(key) : s.state, off ? 'dim' : 'hl');
    };
    level(t('i_seat_fl'), 'seat_fl'); level(t('i_seat_fr'), 'seat_fr');
    level(t('seat_rl'), 'seat_rl', true); level(t('seat_rr'), 'seat_rr', true);   // rear seats only while they are on
    if (c._ok('steering_level')) level(t('i_wheel'), 'steering_level'); else bin(t('i_wheel'), 'steering_heat');
    bin(t('i_defrost'), 'defrost');
    const cop = c._ok('cop'), act = c._ok('cop_active');
    if (cop) {
      const cooling = act && act.state === 'on', off = cop.state === 'off';
      add(t('i_cop'), cooling ? t('i_cop_cooling') : off ? t('off') : cop.state === 'fan_only' ? t('i_cop_fan') : t('on'), cooling ? 'hl' : off ? 'dim' : '');
    }
    bin(t('i_precond'), 'precond');
    bin(t('i_batt_heater'), 'batt_heater');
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

export function infoHtml(c, sec) {
  const { sum, rows } = rowsFor(c, sec);
  if (!rows.length) return '';
  const row = r => r.href
    ? `<a class="ir lnk ${r.tone}" href="${esc(r.href)}" target="_blank" rel="noopener noreferrer" title="${esc(c._t('i_notes'))}"><span class="k">${esc(r.k)}</span><span class="v">${esc(r.v)}</span></a>`
    : `<div class="ir ${r.tone}"><span class="k">${esc(r.k)}</span><span class="v">${esc(r.v)}</span></div>`;
  return (sum ? `<div class="isum ${sum.tone}"><ha-icon icon="${sum.icon}"></ha-icon><span>${esc(sum.text)}</span></div>` : '') + rows.map(row).join('');
}
