// Info of the read-only mode, for a dashboard that is only looked at: no tables, everything as pictures over the stage.
// A shield top right (all shut and locked, or what is open), the climate as tiles as on the car's screen, a card for
// charging and one for driving, and the car's state as lines under the header (vehicle).
// It reads the car through the card's own helpers (_ok, _num, _fmt …) and never talks to Home Assistant itself.
// What is unknown or unavailable is simply left out (no "—").

export const INFO_SECTIONS = ['security', 'climate', 'charging', 'drive', 'vehicle'];
export const INFO_TITLES = { security: 'sec_security', charging: 'sec_charging', climate: 'sec_climate', drive: 'sec_drive', vehicle: 'sec_vehicle' };
export const INFO_HEADER = ['vehicle'];   // drawn as lines under the header, not over the stage

const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const LEVEL = { off: 'off', low: 's_low', medium: 's_med', med: 's_med', high: 's_high', '0': 'off', '1': 's_low', '2': 's_med', '3': 's_high' };
const DOORS = [['door_df', 'i_pos_df'], ['door_pf', 'i_pos_pf'], ['door_dr', 'i_pos_dr'], ['door_pr', 'i_pos_pr']];
const WINDOWS = [['win_fd', 'i_pos_df'], ['win_fp', 'i_pos_pf'], ['win_rd', 'i_pos_dr'], ['win_rp', 'i_pos_pr']];
const lower = s => String(s).toLowerCase();
const icon = i => `<ha-icon icon="${i}"></ha-icon>`;
// a figure: the number big, its unit small, a word under it; k names it for the tests
const kpi = (k, n, unit, label, cls) => `<div class="kpi${cls ? ' ' + cls : ''}" data-k="${k}"><span class="n">${esc(n)}${unit ? `<u>${esc(unit)}</u>` : ''}</span><small>${esc(label)}</small></div>`;
const foot = items => items.length ? `<div class="ft">${items.map(x => `<span class="${x.tone || ''}" data-k="${x.k}">${x.icon ? icon(x.icon) : ''}<span>${esc(x.text)}</span></span>`).join('')}</div>` : '';

// ---------- security: the shield ----------
function security(c) {
  const t = k => c._t(k), bad = [], known = [];
  // no data from the car and nothing known from before: say so rather than "all closed" from values that are missing
  if (c._noData() && !c._lk()) return `<div class="isum hero none" title="${esc(t('i_gap_tip'))}">${icon('mdi:shield-off-outline')}<span>${esc(t('i_nodata_sum'))}</span></div>`;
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
  // sentry mode is not repeated here: the 3D picture shows it (a red light sweeping under the front)
  const up = c._ok('user_present'), person = up && up.state === 'on';
  if (!known.length && !person) return '';
  const sum = !known.length ? null : bad.length ? { tone: 'warn', icon: 'mdi:shield-alert', text: bad.join(' · ') } : { tone: 'ok', icon: 'mdi:shield-check', text: t(known.includes('lock') ? 'i_all_ok' : 'i_all_closed') };
  return (sum ? `<div class="isum hero ${sum.tone}">${icon(sum.icon)}<span>${esc(sum.text)}</span></div>` : '')
    + (person ? `<div class="pills"><span class="pl hl" data-k="person">${icon('mdi:account')}<span>${esc(t('i_person'))}</span></span></div>` : '');
}

// ---------- climate: one wide tile (temperatures, seats, wheel, defrost); beside it overheat protection and sentry mode ----------
// Seats, wheel and defrost belong to the climate and are small symbols in its tile (grey off, red heating, blue ventilating);
// overheat protection and sentry mode run on their own while the car is parked and draw power, so each has a tile of its own.
function climate(c) {
  const t = k => c._t(k);
  let big = '';
  const cl = c._ent('climate') ? c._ok('climate') : null, rc = !c._ent('climate') && c._ok('ro_climate');
  const ti = c._num('inside_temp'), to = c._num('outside_temp'), tt = c._targetTemp();
  // seats and wheel: the symbol alone; its colour says off, heating or ventilating; "A" when it runs automatically
  const chips = [];
  const AUTO = { seat_fl: 'auto_seat_l', seat_fr: 'auto_seat_r', steering_level: 'auto_wheel', steering_heat: 'auto_wheel' };
  const seat = (k, label, ic, onlyOn) => {
    const x = c._ok(k); if (!x) return;
    const raw = lower(x.state), cool = /^cool/.test(raw), lv = raw.replace(/^(heat|cool) /, '');
    const opts = ((x.attributes || {}).options || []).map(o => lower(o).replace(/^(heat|cool) /, '')).filter((o, i, a) => a.indexOf(o) === i);
    const lvl = opts.length > 1 ? Math.max(0, opts.indexOf(lv)) : ({ off: 0, low: 1, medium: 2, med: 2, high: 3 }[lv] || 0);
    if (onlyOn && !lvl) return;
    const au = AUTO[k] && c._ok(AUTO[k]);
    chips.push({ k, icon: ic, label: label + ': ' + (lvl ? t(LEVEL[lv] || 'on') : t('off')), auto: !!au && au.state === 'on', tone: !lvl ? 'off' : cool ? 'cool' : 'heat' });
  };
  seat('seat_fl', t('i_pos_df'), 'mdi:car-seat-heater'); seat('seat_fr', t('i_pos_pf'), 'mdi:car-seat-heater');
  seat('seat_rl', t('i_pos_dr'), 'mdi:car-seat-heater', true); seat('seat_rr', t('i_pos_pr'), 'mdi:car-seat-heater', true);   // rear seats only while they are on
  if (c._ok('steering_level')) seat('steering_level', t('i_wheel'), 'mdi:steering');
  else { const w = c._ok('steering_heat'); if (w) { const au = c._ok('auto_wheel'), on = w.state === 'on'; chips.push({ k: 'steering_heat', icon: 'mdi:steering', label: t('i_wheel') + ': ' + t(on ? 'on' : 'off'), auto: !!au && au.state === 'on', tone: on ? 'heat' : 'off' }); } }
  const df = c._ok('defrost'); if (df) { const on = df.state === 'on'; chips.push({ k: 'defrost', icon: 'mdi:car-defrost-front', label: t('i_defrost') + ': ' + t(on ? 'on' : 'off'), tone: on ? 'heat' : 'off' }); }
  const ch = chips.length ? `<div class="chs" style="--cc:${chips.length > 4 ? 3 : 2}">${chips.map(x => `<span class="ch ${x.tone}" data-k="${x.k}" title="${esc(x.label)}" aria-label="${esc(x.label)}">${icon(x.icon)}${x.auto ? '<em>A</em>' : ''}</span>`).join('')}</div>` : '';
  if (cl || rc || ti != null || to != null || ch) {
    const on = cl ? cl.state !== 'off' : rc ? rc.state === 'on' : false;
    const mode = cl ? String(cl.state) : '', tone = !on ? 'off' : /cool/.test(mode) ? 'cool' : /heat/.test(mode) ? 'heat' : 'on';
    const temps = (ti != null ? `<div class="ti" data-k="inside"><span class="big">${esc(c._fmt(ti, 0))}°</span><small>${esc(t('i_inside_s'))}</small></div>` : '')
      + (to != null ? `<div class="to" data-k="outside"><span>${esc(c._fmt(to, 0))}°</span><small>${esc(t('i_outside_s'))}</small></div>` : '');
    const pc = c._ok('precond'), xs = pc && pc.state === 'on' ? `<div class="cx hl" data-k="precond">${icon('mdi:thermometer-auto')}<span>${esc(t('i_precond'))}</span></div>` : '';
    big = `<div class="cl ${tone}" data-k="climate"><div class="th">${icon(on ? 'mdi:fan' : 'mdi:fan-off')}<b>${esc(t('i_climate'))}</b></div>`
      + `<div class="tt">${temps}${ch}</div>`
      + (cl || rc ? `<div class="cs">${esc(t(on ? 'on' : 'off') + (tt != null ? ' · ' + t('i_target') + ' ' + c._fmt(tt, 1) + '°' : ''))}</div>` : '')
      + xs + '</div>';
  }
  // overheat protection (off, fan only, with air conditioning; "cooling" while it runs) and sentry mode
  const gs = [];
  const cop = c._ok('cop'), act = c._ok('cop_active');
  if (cop) {
    const cooling = act && act.state === 'on', off = cop.state === 'off';
    gs.push({ k: 'cop', icon: 'mdi:sun-thermometer', label: t('i_cop'), sub: off ? t('off') : (cop.state === 'fan_only' ? t('i_cop_fan') : cop.state === 'cool' ? t('i_cop_ac') : t('on')) + (cooling ? ' · ' + lower(t('i_cop_cooling')) : ''), tone: off ? 'off' : cooling ? 'cool' : 'warn' });
  }
  const se = c._ent('sentry') ? c._ok('sentry') : c._ok('ro_sentry');
  if (se) { const on = se.state === 'on'; gs.push({ k: 'sentry', icon: on ? 'mdi:shield-car' : 'mdi:shield-off-outline', label: t('i_sentry'), sub: t(on ? 'on' : 'off'), tone: on ? 'alarm' : 'off' }); }
  const guards = gs.length ? `<div class="gds">${gs.map(x => `<div class="tile gd ${x.tone}" data-k="${x.k}"><div class="th">${icon(x.icon)}<b>${esc(x.label)}</b></div><small>${esc(x.sub)}</small></div>`).join('')}</div>` : '';
  return big + guards;
}

// ---------- charging: today's energy big; while charging the power ----------
function charging(c) {
  const t = k => c._t(k), ci = c._chargeInfo(), st = c._chargeStats(), kp = [], ft = [];
  const kwh = n => c._fmt(n, n > 0 && n < 100 ? 1 : 0);
  const lim = c._num('charge_limit') ?? c._num('ro_limit'), b = c._num('battery');
  if (ci.charging) {
    kp.push(kpi('power', ci.power != null ? c._fmt(ci.power, ci.power < 10 ? 1 : 0) : '…', ci.power != null ? ci.powerU : '', chargePlace(c, ci), 'big'));
    const ad = c._num('energy_added'); if (ad != null) kp.push(kpi('added', '+' + kwh(ad), 'kWh', t('i_added')));
    if (ci.mins != null) kp.push(kpi('full', c._time(new Date(Date.now() + ci.mins * 60000)), '', t('i_full_at')));
    const a = c._num('charger_current'), v = c._num('charger_voltage');
    const av = [a != null ? c._fmt(a) + ' A' : '', v != null && v > 5 ? c._fmt(v) + ' V' : ''].filter(Boolean).join(' · ');
    if (av) ft.push({ k: 'amps', icon: 'mdi:ev-station', text: av });
  } else {
    // the last session: Tesla keeps its energy until the next charge starts; the day comes from the statistics
    const last = c._num('energy_added');
    if (st) kp.push(kpi('today', kwh(st.today), 'kWh', t('i_charged_today'), 'big' + (st.today > 0 ? '' : ' dim')));
    if (last != null && last > 0) kp.push(kpi('last', kwh(last), 'kWh', t('i_last_s') + (st && st.lastDay != null && !c._narrow ? ' · ' + day(c, st.lastDay) : ''), st ? '' : 'big'));
    if (st) kp.push(kpi('month', kwh(st.month), 'kWh', monthName(c)));
    const cb = c._ok('cable');
    if (cb) ft.push({ k: 'cable', icon: ci.plugged ? 'mdi:power-plug' : 'mdi:power-plug-off', text: t(ci.plugged ? 'plugged' : 'i_unplugged'), tone: ci.plugged ? 'hl' : '' });
    const sc = c._ok('sched_charge'); if (sc && sc.state === 'on') ft.push({ k: 'sched', icon: 'mdi:clock-outline', text: t('i_sched'), tone: 'hl' });
  }
  const bh = c._ok('batt_heater');
  if (bh) { const on = bh.state === 'on'; ft.push({ k: 'heater', icon: 'mdi:battery-heart-variant', text: t('i_batt_heater') + ' ' + lower(t(on ? 'on' : 'off')), tone: on ? 'warn' : 'dim' }); }
  if (lim != null) ft.push({ k: 'limit', text: t('i_limit') + ' ' + c._fmt(lim, 0) + ' %' });
  if (!kp.length && !ft.length && b == null) return '';
  const bar = b != null ? `<div class="bar${ci.charging ? ' chg' : ''}"><i style="width:${Math.max(2, Math.min(100, b))}%"></i>${lim != null ? `<b style="left:${Math.max(0, Math.min(100, lim))}%"></b>` : ''}</div>` : '';
  return `<div class="card${ci.charging ? ' chg' : ''}"><div class="hd">${icon(ci.charging ? 'mdi:ev-station' : 'mdi:lightning-bolt')}<span>${esc(t(ci.charging ? 'charging_s' : 'sec_charging'))}</span></div>`
    + `<div class="kps">${kp.join('')}</div>${bar}${foot(ft)}</div>`;
}

// ---------- driving: today, its consumption on a scale good / normal / high, the last trip, the loss while parked ----------
// how good: up to 17.5 kWh/100 km good (Model Y Standard: 13.1 by the norm, 14 to 18 on the road), up to 22 normal (winter), above high
const SCALE = [10, 30], GOOD = 17.5, NORMAL = 22;
const grade = v => v <= GOOD ? ['ok', 'c_good'] : v <= NORMAL ? ['', 'c_normal'] : ['warn', 'c_high'];
function drive(c) {
  const t = k => c._t(k), tr = c._tripData(), du = c._unit('odometer') || 'km', kp = [];
  const kmn = n => c._fmt(n, n < 10 ? 1 : 0);
  let v = null, right = '';
  if (tr) {
    kp.push(kpi('today', kmn(tr.todayKm), du, t('i_driven_today'), 'big' + (tr.todayKm > 0 ? '' : ' dim')));
    // from 5 km on: on the first kilometres the warm-up (cabin and battery heating) would give a number far off
    const per = (kwh, d) => (kwh != null && d >= 5 ? kwh / d * 100 : null);
    let label = t('i_cons');
    v = per(tr.todayKwh, tr.consKm ?? tr.todayKm);
    if (v == null && tr.trip) { v = per(tr.trip.kwh, tr.trip.consKm ?? tr.trip.km); label = t('i_cons_trip'); }
    if (v != null) { const g = grade(v); kp.push(kpi('cons', c._fmt(v, 1), c._narrow ? 'kWh' : 'kWh/100 ' + du, (c._narrow ? '/100 ' + du : label) + ' · ' + t(g[1]), g[0])); }
    // parked: the energy lost since the last drive or charge (kWh from the range; without it whole percent)
    if (tr.idle) {
      const k = tr.idle.kwh, p = tr.idle.pct, lab = t('i_parked') + (c._narrow ? '' : tr.idle.clip ? ' · ' + t('i_week') : ' ' + t('i_since') + ' ' + when(c, tr.idle.since));
      if (k != null) kp.push(kpi('idle', (k >= .05 ? '−' : '') + c._fmt(k, 1), 'kWh', lab, k >= 2 ? 'warn' : k >= .05 ? '' : 'dim'));
      else kp.push(kpi('idle', (p > 0 ? '−' : '') + c._fmt(p, 0), '%', lab, p >= 3 ? 'warn' : p > 0 ? '' : 'dim'));
    }
  }
  // the last trip: from an integration that keeps one (distance and duration), else from the odometer
  const td = c._num('trip_dist'), tm = c._num('trip_min');
  if (td != null && td > 0) right = kmn(td) + ' ' + du + (tm != null && tm > 0 ? ' · ' + c._dur(tm) : '');
  else if (tr && tr.trip) right = kmn(tr.trip.km) + ' ' + du + (tr.trip.min > 0 ? ' · ' + c._dur(tr.trip.min) : '');
  if (!kp.length && !right) return '';
  const pos = x => Math.round(Math.max(0, Math.min(100, (x - SCALE[0]) / (SCALE[1] - SCALE[0]) * 100)) * 10) / 10;
  // the average of the last days (as far back as the history goes, at most 30) as a line on the scale, with its value above
  const a = tr && tr.avg && tr.avg.km >= 20 ? tr.avg.kwh / tr.avg.km * 100 : null;
  const avg = a != null ? `<b class="avg${pos(a) < 18 ? ' l' : pos(a) > 82 ? ' r' : ''}" data-k="avg" style="left:${pos(a)}%"><span>${esc(t('i_avg_days').replace('{n}', tr.avg.days) + ' ' + c._fmt(a, 1))}</span></b>` : '';
  const scale = v != null || a != null ? `<div class="scale" style="--g:${pos(GOOD)}%;--n:${pos(NORMAL)}%">${avg}${v != null ? `<i style="left:${pos(v)}%"></i>` : ''}</div>`
    + `<div class="scl"><span style="width:${pos(GOOD)}%">${esc(t('c_good'))}</span><span style="width:${pos(NORMAL) - pos(GOOD)}%">${esc(t('c_normal'))}</span><span>${esc(t('c_high'))}</span></div>` : '';
  return `<div class="card"><div class="hd">${icon('mdi:road-variant')}<span>${esc(t('sec_drive'))}</span>${right ? `<em data-k="trip">${esc((c._narrow ? t('i_last_s') : t('i_last_trip')) + ' ' + right)}</em>` : ''}</div>`
    + `<div class="kps">${kp.join('')}</div>${scale}</div>`;
}

// ---------- vehicle: lines under the header ----------
function vehicle(c) {
  const t = k => c._t(k), lines = [];
  const line = (k, ic, html, cls, after) => lines.push(`<div class="line vl${cls ? ' ' + cls : ''}" data-k="${k}">${icon(ic)}<span>${html}</span>${after || ''}</div>`);
  const dot = ' <span class="dotsep">·</span> ';
  // how old the values are: the car sleeps most of the time and the card never wakes it
  const age = c._dataAge(), on = c._ok('online'), rs = c._ok('ro_state');
  // no data from the car (after a restart of Home Assistant, until it wakes up): the last known state, or nothing
  const gap = c._noData(), lk = gap && c._lk();
  const st = gap ? t(lk ? 'i_nolive' : 'i_nodata') : on ? t(on.state === 'on' ? 'i_online' : 'asleep') : rs ? c._fs(rs) : '';
  // the refresh button: Home Assistant asks the car again without waking it (only where that is sure, see the card)
  const rf = c._refreshTarget() ? `<button class="rf${c._refreshing ? ' spin' : ''}" data-k="refresh" title="${esc(t('i_refresh'))}" aria-label="${esc(t('i_refresh'))}">${icon('mdi:refresh')}</button>` : '';
  const ic = gap ? 'mdi:cloud-off-outline' : on && on.state !== 'on' ? 'mdi:sleep' : 'mdi:cloud-check-outline';
  if (st || age || rf) line('status', ic, [st ? `<b${gap ? ` title="${esc(t('i_gap_tip'))}"` : ''}>${esc(st)}</b>` : '', age ? esc(t('i_asof') + ' ' + c._time(age)) : ''].filter(Boolean).join(dot), gap ? 'gap' : '', rf);
  const od = c._num('odometer'); if (od != null) line('odo', 'mdi:counter', esc(c._fmt(od, 0) + ' ' + (c._unit('odometer') || 'km')));
  const up = c._ok('update');
  if (up) {
    const a = up.attributes || {}, newer = a.latest_version && a.latest_version !== a.installed_version;
    const link = c._config.release_notes !== false;   // release_notes: false = the version is plain text, not a link
    const ver = (v, own) => { const h = link ? notesUrl(v, own) : ''; return h ? `<a class="vlink" href="${esc(h)}" target="_blank" rel="noopener noreferrer" title="${esc(t('i_notes'))}">${esc(v)}</a>` : esc(v); };
    const parts = [];
    if (a.installed_version) parts.push(esc(t('i_software')) + ' ' + ver(a.installed_version, newer ? '' : a.release_url));
    if (up.state === 'on') parts.push(`<b class="up">${esc(t('i_update'))} ${newer ? ver(a.latest_version, a.release_url) : esc(t('i_available'))}</b>`);
    else if (a.installed_version) parts.push(`<span class="cur">${esc(t('i_up_to_date'))}</span>`);
    if (parts.length) line('software', 'mdi:update', parts.join(dot));
  }
  // while the car is being navigated somewhere: the destination and what the car says about the way there
  const nav = c._nav();
  if (nav) {
    const bits = [];
    if (nav.name) bits.push(`<b>${esc(nav.name)}</b>`);
    if (nav.at) bits.push(esc(c._time(nav.at) + (nav.mins != null && nav.mins >= 0 ? ' (' + c._dur(nav.mins) + ')' : '')));
    if (nav.dist != null) bits.push(esc(c._fmt(nav.dist, nav.dist < 10 ? 1 : 0) + ' ' + nav.distU));
    if (nav.batt != null) bits.push(esc(c._fmt(nav.batt, 0) + ' %'));
    if (nav.delay != null && nav.delay >= 1) bits.push(`<span class="warn">+${esc(c._fmt(nav.delay, 0))} min</span>`);
    if (bits.length) line('nav', 'mdi:navigation-variant', bits.join(dot), 'nav');
  }
  return lines.join('');
}

// where the car is charging right now: fast charger (Tesla's own or another network), at home, or somewhere else on AC
function chargePlace(c, ci) {
  const ty = c._ok('charger_type'), type = ty ? String(ty.state) : '';
  if (c._fastCharge(ci.charging)) return /tesla|supercharger/i.test(type) ? 'Supercharger' : c._t('i_dc');
  const loc = c._ok('location');
  return loc && loc.state === 'home' ? c._t('home') : c._t('i_ac_other');
}

// What is new in a software version: Home Assistant has the version number only (the Tesla integrations deliver no
// release notes), so the version links to its page on Not a Tesla App. If the integration does name a page of its own
// (release_url of the update entity), that one is used. A plain link: nothing is loaded until it is tapped.
const NOTES = 'https://www.notateslaapp.com/software-updates/version/{v}/release-notes';
export function notesUrl(version, own) {
  if (typeof own === 'string' && /^https:\/\/\S+$/.test(own)) return own;
  const v = String(version == null ? '' : version).trim().split(/\s+/)[0];   // "2026.38.200 0a1b2c3d" → the number without the build
  return /^20\d\d\.\d{1,3}(\.\d{1,4}){0,3}$/.test(v) ? NOTES.replace('{v}', v) : '';
}

// a day: "today" or "Fr 05.12."; a moment: "20:14" today, else "Fr 20:14"; the month: "December"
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
function monthName(c) {
  try { return new Intl.DateTimeFormat(c._locale(), { month: 'long' }).format(new Date()); } catch (e) { return c._t('i_month'); }
}

const RENDER = { security, climate, charging, drive, vehicle };
export function infoHtml(c, sec) { return RENDER[sec] ? RENDER[sec](c) : ''; }
