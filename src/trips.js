// Driving figures from Home Assistant's history (the recorder): distance and consumption today, the last trip, and how much
// battery the car lost while parked. One read-only WebSocket query (history/history_during_period) against Home Assistant's
// own database: it calls no service and never reaches the car, so it cannot wake it. Cached, refreshed at most every
// 10 minutes or when the odometer moves.
//
// Consumption is an estimate: the drop of the rated range while the odometer moved, turned into kWh with the size of the
// battery (option battery_kwh). Rated range and kWh are proportional, so this needs no consumption figure from the car.
const EVERY = 10 * 60000;
const HOURS = 48;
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
  if (O.length < 1) return null;
  const d = new Date(now), day0 = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  // kWh per km of rated range, from the latest pair of range and battery level (e.g. 219 km at 49 % → 447 km full)
  const rNow = R.length ? R[R.length - 1].v : null, bNow = B.length ? B[B.length - 1].v : null;
  const perKm = rNow > 0 && bNow >= 5 ? cap / (rNow / (bNow / 100)) : null;
  const used = (t0, t1) => {   // kWh between two times, from the range (or, without it, from the battery level)
    if (perKm != null) { const a = at(R, t0), b = at(R, t1); return a != null && b != null ? Math.max(0, a - b) * perKm : null; }
    const a = at(B, t0), b = at(B, t1); return a != null && b != null ? Math.max(0, a - b) * cap / 100 : null;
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
  const out = { todayKm: 0, todayKwh: null, trip: null, idle: null };
  let kwh = 0, known = true;
  for (const tr of trips) for (const iv of tr.parts) {
    if (iv.t1 < day0) continue;
    out.todayKm += iv.km;
    const e = used(iv.t0, iv.t1); if (e == null) known = false; else kwh += e;
  }
  if (out.todayKm > 0 && known) out.todayKwh = kwh;
  const last = trips[trips.length - 1];
  if (last) out.trip = { km: last.km, min: Math.round((last.t1 - last.t0) / 60000), kwh: last.parts.reduce((a, iv) => { const e = used(iv.t0, iv.t1); return a == null || e == null ? null : a + e; }, 0), end: last.t1 };
  // parked since: the end of the last trip, or of the last charge after it
  let since = last ? last.t1 : O[0].t;
  for (let i = 0; i < C.length; i++) if (C[i].t > since && CHARGING.test(C[i].v)) { const nx = C.slice(i + 1).find(x => !CHARGING.test(x.v)); since = nx ? nx.t : now; }
  const b0 = at(B, since), b1 = bNow;
  if (b0 != null && b1 != null && now - since >= 3600000 && since < now) out.idle = { pct: Math.max(0, b0 - b1), since };
  return out;
}

export class TripStats {
  constructor() { this.data = null; this._at = 0; this._key = ''; this._busy = false; this._odo = null; }

  // ids: { odo, range, battery, charging }; cap: usable kWh; done: called when new figures arrived
  poll(hass, ids, cap, done) {
    if (!hass || typeof hass.callWS !== 'function' || !ids.odo) return;
    const key = [ids.odo, ids.range, ids.battery, ids.charging, cap].join('|');
    if (key !== this._key) { this._key = key; this.data = null; this._at = 0; }
    const o = hass.states[ids.odo], odo = o ? o.state : null, now = Date.now();
    if (this._busy || (now - this._at < EVERY && odo === this._odo)) return;
    this._busy = true; this._at = now; this._odo = odo;
    const list = [ids.odo, ids.range, ids.battery, ids.charging].filter(Boolean);
    hass.callWS({
      type: 'history/history_during_period', start_time: new Date(now - HOURS * 3600000).toISOString(), end_time: new Date(now).toISOString(),
      entity_ids: list, minimal_response: true, no_attributes: true, significant_changes_only: false,
    }).then(r => {
      if (key !== this._key || !r) return;
      this.data = computeTrips({ odo: r[ids.odo], range: r[ids.range], battery: r[ids.battery], charging: r[ids.charging] }, Date.now(), cap);
      if (done) done();
    }).catch(() => { /* no recorder: the rows simply stay hidden */ })
      .finally(() => { this._busy = false; });
  }
}
