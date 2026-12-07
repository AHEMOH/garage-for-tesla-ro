// Charging totals from Home Assistant's long-term statistics (the recorder): charged today, this month, and the day of the
// last charge (looked for over the last 30 days).
// This is one read-only WebSocket query against Home Assistant's own database. It calls no service
// and never reaches the car (so it cannot wake it). The result is cached and refreshed at most every 10 minutes.
const EVERY = 10 * 60000;
const DAY = 864e5;

export class ChargeStats {
  constructor() { this.data = null; this._at = 0; this._key = ''; this._busy = false; }

  // energyId: "energy added" sensor; done: called when new data arrived
  poll(hass, energyId, done) {
    if (!hass || typeof hass.callWS !== 'function' || !energyId) return;
    const key = energyId;
    if (key !== this._key) { this._key = key; this.data = null; this._at = 0; }
    const now = Date.now();
    if (this._busy || now - this._at < EVERY) return;
    this._busy = true; this._at = now;
    const d = new Date();
    const day0 = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime(), month0 = new Date(d.getFullYear(), d.getMonth(), 1).getTime(), d30 = day0 - 29 * DAY;
    const slack = 2 * 3600000;   // the day buckets start at midnight in Home Assistant's time zone
    hass.callWS({
      type: 'recorder/statistics_during_period', start_time: new Date(Math.min(month0, d30)).toISOString(),
      statistic_ids: [energyId], period: 'day', types: ['change'], units: { energy: 'kWh' },
    }).then(r => {
      if (key !== this._key) return;
      const rows = id => (r && id && Array.isArray(r[id]) ? r[id] : []);
      const ms = x => (typeof x.start === 'number' ? x.start : Date.parse(x.start));
      const sum = (id, since) => rows(id).reduce((a, x) => a + (ms(x) >= since - slack && x.change > 0 ? x.change : 0), 0);
      if (!rows(energyId).length) { this.data = null; return; }   // no statistics for this sensor: show nothing rather than "0"
      const lastDay = rows(energyId).filter(x => x.change > .05).map(ms).pop();   // the day of the last charge (shown with the last session's energy)
      this.data = { today: sum(energyId, day0), month: sum(energyId, month0), lastDay: lastDay != null ? lastDay : null };
      if (done) done();
    }).catch(() => { /* recorder not available: the rows simply stay hidden */ })
      .finally(() => { this._busy = false; });
  }
}
