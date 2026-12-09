// Driving figures from Home Assistant's history (the recorder): distance and consumption today, the last trip, and how much
// battery the car lost while parked. One read-only WebSocket query (history/history_during_period) against Home Assistant's
// own database: it calls no service and never reaches the car, so it cannot wake it. Cached, refreshed at most every
// 10 minutes or when the odometer moves.
//
// Consumption is an estimate: the drop of the rated range while the odometer moved, turned into kWh with the size of the
// battery (option battery_kwh). Rated range and kWh are proportional, so this needs no consumption figure from the car.
const EVERY = 10 * 60000;
const HOURS = 7 * 24;   // a week: enough for the drives of today and for a car that stood for days
const EPS = 2000;   // values written by the same poll of the integration carry (almost) the same time

const num = v => { const n = parseFloat(v); return isFinite(n) ? n : null; };
// [{ t, v }] sorted by time; the compressed form of the WebSocket (s, lu in seconds) and the long form both work
function series(list, numeric = true) {
  const out = [];
  for (const x of Array.isArray(list) ? list : []) {
    const t = x.lu != null ? x.lu * 1000 : Date.parse(x.last_updated || x.last_changed || '');
    const raw = x.s != null ? x.s : x.state, v = numeric ? num(raw) : raw;
    if (isFinite(t) && v != null && !(numeric === false && /^(unknown|unavailable)$/.test(v))) out.push({ t, v });
  }
  return out.sort((a, b) => a.t - b.t);
}
const at = (ser, t) => { let v = null; for (const x of ser) { if (x.t > t + EPS) break; v = x.v; } return v; };
const CHARGING = /^(charging|starting|on)$/i;

// The figures, from the series of one window. cap: usable battery in kWh. Exported for the tests.
export function computeTrips(h, now, cap) {
  const O = series(h.odo), R = series(h.range), B = series(h.battery), C = series(h.charging, false);
  const ON = { sentry: series(h.sentry, false), climate: series(h.climate, false), cop: series(h.cop, false) };   // what draws power while parked
  if (O.length < 1) return null;
  const d = new Date(now), day0 = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const bNow = B.length ? B[B.length - 1].v : null;
  // kWh per km of rated range: the battery holds cap kWh over the range a full battery would have (e.g. 219 km at 49 % →
  // 447 km full). One poll gives that only roughly, because the battery level comes in whole percent (±1 % at 50 %). So it
  // is the median over the polls of the 12 hours up to the end of each stretch (at 20 % or more), fixed once the stretch
  // is over: not from the latest values, which keep changing while the car stands, so a past drive is not counted anew.
  const fullAt = t1 => {
    const f = [];
    for (const x of R) { if (x.t < t1 - 12 * 3600000) continue; if (x.t > t1 + EPS) break; const b = at(B, x.t); if (x.v > 0 && b >= 20) f.push(x.v / (b / 100)); }
    if (!f.length) { const r = at(R, t1), b = at(B, t1); return r > 0 && b >= 5 ? r / (b / 100) : null; }
    f.sort((a, b) => a - b); return f.length % 2 ? f[f.length >> 1] : (f[f.length / 2 - 1] + f[f.length / 2]) / 2;
  };
  // charging in a stretch (a short stop at a charger between two polls): the range grew, its energy is unknown
  const charged = (t0, t1) => CHARGING.test(at(C, t0) || '') || C.some(x => x.t > t0 + EPS && x.t <= t1 + EPS && CHARGING.test(x.v));
  const used = (t0, t1) => {   // kWh between two times, from the range (or, without it, from the battery level); null = unknown
    if (charged(t0, t1)) return null;
    const full = R.length ? fullAt(t1) : null;
    if (full != null) { const a = at(R, t0), b = at(R, t1); return a != null && b != null && b <= a + 1 ? Math.max(0, a - b) * cap / full : null; }
    const a = at(B, t0), b = at(B, t1); return a != null && b != null && b <= a ? (a - b) * cap / 100 : null;
  };
  // The odometer is recorded only when it changes, so its record before can be hours old (the car stood or slept over
  // night). The car moved after the integration's last poll before the new reading: the latest record of the range or the
  // battery level before it, which change at nearly every poll. Without this a night's standby loss counted as driving.
  const RB = [...R, ...B].map(x => x.t).sort((a, b) => a - b);
  const polled = (from, t) => { let p = from; for (const x of RB) { if (x >= t - EPS) break; if (x > p) p = x; } return p; };
  // intervals in which the car moved, joined into trips when they follow each other
  const trips = [];
  for (let i = 1; i < O.length; i++) {
    if (O[i].v <= O[i - 1].v + .05) continue;
    const last = trips[trips.length - 1], iv = { t0: polled(O[i - 1].t, O[i].t), t1: O[i].t, km: O[i].v - O[i - 1].v };
    if (last && iv.t0 <= last.t1 + EPS) { last.t1 = iv.t1; last.km += iv.km; last.parts.push(iv); } else trips.push({ t0: iv.t0, t1: iv.t1, km: iv.km, parts: [iv] });
  }
  // consumption only over the stretches whose energy is known (consKm); the distance counts all of them
  const sum = parts => parts.reduce((a, iv) => { const e = used(iv.t0, iv.t1); if (e != null) { a.kwh += e; a.km += iv.km; } return a; }, { kwh: 0, km: 0 });
  const today = trips.flatMap(tr => tr.parts).filter(iv => iv.t1 >= day0), ct = sum(today);
  const out = { todayKm: today.reduce((a, iv) => a + iv.km, 0), todayKwh: ct.km > 0 ? ct.kwh : null, consKm: ct.km, trip: null, idle: null };
  const last = trips[trips.length - 1];
  if (last) { const cl = sum(last.parts); out.trip = { km: last.km, min: Math.round((last.t1 - last.t0) / 60000), kwh: cl.km > 0 ? cl.kwh : null, consKm: cl.km, end: last.t1 }; }
  // parked since: the end of the last trip, or of the last charge after it
  let since = last ? last.t1 : O[0].t;
  const clip = !last && O[0].t <= now - (HOURS - 1) * 3600000;   // no drive in the whole window: parked longer than it reaches
  for (let i = 0; i < C.length; i++) if (C[i].t > since && CHARGING.test(C[i].v)) { const nx = C.slice(i + 1).find(x => !CHARGING.test(x.v)); since = nx ? nx.t : now; }
  const b0 = at(B, since), b1 = bNow;
  if (b0 != null && b1 != null && now - since >= 3600000 && since < now) out.idle = { pct: Math.max(0, b0 - b1), since, clip, ...parked(since, now) };
  return out;

  // Parked since then: the energy the car lost (from the range, so finer than whole percent), and how much of it went while
  // Sentry Mode, the climate or the overheat protection (cooling) was on. Each piece between two polls counts for what
  // was on at its start; a car that sleeps sends nothing in between and has nothing on. "While on" includes what the
  // awake car itself needs: without Sentry Mode it would have gone to sleep.
  function parked(t0, t1) {
    const full = R.length ? fullAt(t0) : null; if (full == null) return { kwh: null, on: {} };
    const pts = [{ t: t0, v: at(R, t0) }, ...R.filter(x => x.t > t0 + EPS && x.t <= t1)];
    if (pts[0].v == null) return { kwh: null, on: {} };
    const isOn = { sentry: v => v === 'on', climate: v => !/^(off|unknown|unavailable)$/.test(v), cop: v => v === 'on' };
    const on = {}; let kwh = 0;
    for (let i = 1; i < pts.length; i++) {
      const e = Math.max(0, pts[i - 1].v - pts[i].v) * cap / full, dt = pts[i].t - pts[i - 1].t; kwh += e;
      for (const k of Object.keys(ON)) { const v = at(ON[k], pts[i - 1].t); if (v != null && isOn[k](v)) { const o = on[k] || (on[k] = { kwh: 0, ms: 0 }); o.kwh += e; o.ms += dt; } }
    }
    // the stretch since the last poll, while something is still on: it counts its time (its energy shows at the next poll)
    const tl = pts[pts.length - 1].t;
    for (const k of Object.keys(ON)) { const v = at(ON[k], t1); if (v != null && isOn[k](v) && on[k]) on[k].ms += t1 - tl; }
    return { kwh, on };
  }
}

export class TripStats {
  constructor() { this.data = null; this._at = 0; this._key = ''; this._busy = false; this._odo = null; }

  // ids: { odo, range, battery, charging, sentry, climate, cop }; cap: usable kWh; done: called when new figures arrived
  poll(hass, ids, cap, done) {
    if (!hass || typeof hass.callWS !== 'function' || !ids.odo) return;
    const key = [ids.odo, ids.range, ids.battery, ids.charging, ids.sentry, ids.climate, ids.cop, cap].join('|');
    if (key !== this._key) { this._key = key; this.data = null; this._at = 0; }
    const o = hass.states[ids.odo], odo = o ? o.state : null, now = Date.now();
    if (this._busy || (now - this._at < EVERY && odo === this._odo)) return;
    this._busy = true; this._at = now; this._odo = odo;
    const list = [ids.odo, ids.range, ids.battery, ids.charging, ids.sentry, ids.climate, ids.cop].filter(Boolean);
    hass.callWS({
      type: 'history/history_during_period', start_time: new Date(now - HOURS * 3600000).toISOString(), end_time: new Date(now).toISOString(),
      entity_ids: list, minimal_response: true, no_attributes: true, significant_changes_only: false,
    }).then(r => {
      if (key !== this._key || !r) return;
      const g = k => ids[k] ? r[ids[k]] : null;
      this.data = computeTrips({ odo: g('odo'), range: g('range'), battery: g('battery'), charging: g('charging'), sentry: g('sentry'), climate: g('climate'), cop: g('cop') }, Date.now(), cap);
      if (done) done();
    }).catch(() => { /* no recorder: the rows simply stay hidden */ })
      .finally(() => { this._busy = false; });
  }
}
