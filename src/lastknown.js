// The car's last known state, for the time its integration has no data.
// Tesla Fleet after a restart of Home Assistant: until the car wakes up by itself, every value is "unknown" (the
// integration does not wake the car for it, and neither does this card); frunk and trunk even say "open" then. The
// recorder still has what the car last reported. Two read-only queries against Home Assistant's own database:
//   1. the lock's history (and the range's and the battery's): when the data went missing, and when the car last reported
//   2. the states of all of the car's entities one second before the data went missing
// Nothing reaches the car. Asked once per gap; again only after a failure, at most every 10 minutes.
const BAD = new Set(['unavailable', 'unknown', '', null, undefined]);
const BACK = 10 * 864e5;   // as far back as Home Assistant keeps its history by default
const RETRY = 10 * 60000;

export class LastKnown {
  constructor() { this.data = null; this._key = ''; this._busy = false; this._at = 0; }

  // lockId: the entity whose missing state tells that the car's data are missing; ids: the car's entities (those of the
  // lock's integration on the car's device); seen: [range, battery] for the time the car last reported; done: new data
  poll(hass, lockId, ids, seen, done) {
    const l = lockId && hass && hass.states[lockId];
    if (!l || !BAD.has(l.state)) { this.data = null; this._key = ''; return; }   // live data: nothing to remember
    if (typeof hass.callWS !== 'function' || !ids.length) return;
    const key = [lockId, l.last_changed, ids.length].join('|');
    if (key !== this._key) { this._key = key; this.data = null; this._at = 0; }
    if (this.data || this._busy || Date.now() - this._at < RETRY) return;
    this._busy = true; this._at = Date.now();
    const now = Date.now(), iso = ms => new Date(ms).toISOString(), lu = x => (typeof x.lu === 'number' ? x.lu * 1000 : Date.parse(x.lu));
    const watch = [lockId, ...seen.filter(Boolean)];
    hass.callWS({
      type: 'history/history_during_period', start_time: iso(now - BACK), end_time: iso(now), entity_ids: watch,
      minimal_response: true, no_attributes: true, significant_changes_only: false, include_start_time_state: true,
    }).then(r => {
      // the gap starts where the lock last went from a state to none; without such a change there is nothing to go back to
      const rows = (r && r[lockId]) || [];
      let gap = null;
      for (let i = rows.length - 1; i > 0; i--) if (BAD.has(rows[i].s) && !BAD.has(rows[i - 1].s)) { gap = lu(rows[i]); break; }
      if (gap == null || key !== this._key) return null;
      // when the car last reported: the newest real reading before the gap (range and battery change with every poll)
      let asof = 0;
      for (const id of watch) for (const x of (r[id] || [])) { const t = lu(x); if (!BAD.has(x.s) && t < gap && t > asof) asof = t; }
      return hass.callWS({
        type: 'history/history_during_period', start_time: iso(gap - 1000), end_time: iso(gap - 999), entity_ids: ids,
        minimal_response: false, no_attributes: false, significant_changes_only: false, include_start_time_state: true,
      }).then(r2 => {
        if (key !== this._key) return;
        const states = {}, at = iso(asof || gap);
        for (const id of ids) {
          const x = r2 && r2[id] && r2[id][0]; if (!x) continue;
          const cur = hass.states[id];
          // attributes the recorder does not keep (hvac modes, limits) come from the entity as it is now
          states[id] = { entity_id: id, state: String(x.s), attributes: { ...((cur && cur.attributes) || {}), ...(x.a || {}) }, last_changed: at, last_updated: at, lastKnown: true };
        }
        this.data = { states, gap: new Date(gap), asof: asof ? new Date(asof) : null };
        if (done) done();
      });
    }).catch(() => { /* no recorder or no history: the card shows that the car has no data */ })
      .finally(() => { this._busy = false; });
  }
}
