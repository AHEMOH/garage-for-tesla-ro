// Mini-map: a small schematic picture of where the car is, drawn by the card itself.
//
// The data are OpenStreetMap vector tiles (Shortbread schema) from Home Assistant's own map_tiles proxy
// (/api/map_tiles/vector/14/x/y.mvt, Home Assistant 2026.11+), fetched with the session the dashboard already has.
// So the device talks to Home Assistant only, no map service is contacted by the card, no service is called and the
// car is not involved at all: the position is the one Home Assistant already knows.
//
// Drawn once on a 2D canvas and left alone: a new picture only when the car has moved, or the span, theme or size changed.
// The soft edge is part of the picture (no CSS mask, which would cost a pass on every 3D frame).
// Without the proxy (older Home Assistant) or without coordinates there is simply no map.
import { readTile } from './mvt.js';

const Z = 14, WORLD = 2 ** Z, EARTH = 40075016.686;   // the proxy serves vector tiles up to zoom 14
const LAYERS = new Set(['ocean', 'water_polygons', 'water_lines', 'land', 'sites', 'buildings', 'streets', 'street_polygons', 'street_labels', 'addresses']);
const PATHS = /^(footway|path|cycleway|steps|track|bridleway|pedestrian)$/;
const RETRY = 60000, KEEP = 12;

// streets: [tone, width in px at 1.5 m per px]; drawn in this order, so a main road lies over the side street it crosses
const STREET = {
  footway: [0, 1], path: [0, 1], cycleway: [0, 1], steps: [0, 1], bridleway: [0, 1], track: [0, 1.6],
  service: [1, 2.2], pedestrian: [1, 3],
  busway: [2, 3], bus_guideway: [2, 3], unclassified: [2, 4], residential: [2, 4], living_street: [2, 4],
  tertiary: [3, 5], secondary: [4, 5.5], primary: [5, 6], trunk: [6, 6.5], motorway: [6, 7],
};
const RAIL = { rail: [1.4, [7, 5]], narrow_gauge: [1.4, [7, 5]], tram: [1, [4, 4]], light_rail: [1, [4, 4]], funicular: [1, [4, 4]], monorail: [1, [4, 4]] };
const NO_STREET = /^(runway|taxiway|subway)$/;
const GREEN = /^(forest|wood|park|grass|grassland|meadow|garden|village_green|recreation_ground|playground|golf_course|orchard|vineyard|allotments|cemetery|grave_yard|scrub|heath)$/;
// colours: translucent ink on the stage (no ground colour of its own), kept faint: the map is a backdrop for the car
const ink = (c, a) => `rgba(${c},${a})`;
const palette = dark => {
  const c = dark ? '236,238,246' : '26,28,36', k = dark ? 1 : .8;
  return {
    green: dark ? 'rgba(96,190,130,.12)' : 'rgba(52,150,84,.16)', water: dark ? 'rgba(96,150,225,.28)' : 'rgba(64,128,214,.24)',
    area: ink(c, .11 * k), parking: ink(c, .05 * k), building: ink(c, dark ? .085 : .07), rail: ink(c, .34 * k), tram: ink(c, .24 * k),
    street: [.15, .2, .3, .38, .42, .46, .5].map(a => ink(c, a * k)),
  };
};

export class MiniMap {
  constructor(canvas) { this.canvas = canvas; this.tiles = new Map(); this.loading = new Map(); this.key = ''; this.shown = false; this.off = false; this.offUntil = 0; this.draws = 0; this.address = ''; }

  // o: { lat, lon, span (metres across 300 px), dark (light ink on a dark stage), w, h (CSS px),
  //      ax, ay (where the car sits in the picture, 0…1), rx, ry (how far the picture reaches around it, as a share of w and h),
  //      driving (the address is the street only), numberFirst ("12 Main Street" instead of "Hauptstraße 12") }
  // onChange(shown): called when a new picture was drawn or the map went away; this.address then has the address, or ''
  update(hass, o, onChange) {
    const can = !!hass && typeof hass.fetchWithAuth === 'function' && o.w > 20 && o.h > 20 && !this.off && Date.now() >= this.offUntil;
    if (!can) { this._show(false, onChange); this.key = ''; return; }
    // no position (right now): nothing is asked for; a picture that is already there stays as long as it still fits its place
    if (!(isFinite(o.lat) && isFinite(o.lon)) || Math.abs(o.lat) > 85 || (o.lat === 0 && o.lon === 0)) { if (o.w !== this.dw || o.h !== this.dh) { this._show(false, onChange); this.key = ''; } return; }
    const v = this._view(o);
    // the same picture again? A position within 2 px of the one that was drawn is the same place (a parked car's position jitters)
    const key = [o.span, o.dark ? 1 : 0, o.w, o.h, v.dpr, o.ax, o.ay, o.rx, o.ry, o.driving ? 1 : 0, o.numberFirst ? 1 : 0].join('|');
    if (key === this.key && this.at && Math.hypot(v.tx - this.at[0], v.ty - this.at[1]) * v.ppt < 2) return;
    this.key = key; this.at = [v.tx, v.ty];
    const job = this.job = (this.job || 0) + 1, stale = () => job !== this.job || !this.key;   // something newer was asked for meanwhile
    // the tile the car is in first: if Home Assistant has no map tiles, that is the one request that fails
    this._tile(hass, v.need[0][0], v.need[0][1], true)
      .then(c => c && !stale() ? Promise.all(v.need.map(t => this._tile(hass, t[0], t[1]))) : null)
      .then(list => {
        if (stale()) return;
        if (!list) { this._show(false, onChange); this.key = ''; return; }
        this._draw(v, o, list); this.dw = o.w; this.dh = o.h;
        try { this.address = this._address(v, o, list); } catch (e) { this.address = ''; }
        this.shown = true; if (onChange) onChange(true);
      })
      .catch(() => { if (!stale()) { this.key = ''; this.offUntil = Date.now() + RETRY; this._show(false, onChange); } });
  }

  // where the car is in tile coordinates, the scale, and which tiles the picture touches
  _view(o) {
    const lat = o.lat * Math.PI / 180, tx = (o.lon + 180) / 360 * WORLD, ty = (1 - Math.log(Math.tan(lat) + 1 / Math.cos(lat)) / Math.PI) / 2 * WORLD;
    const tileM = EARTH * Math.cos(lat) / WORLD, mpp = o.span / 300, ppt = tileM / mpp;   // metres per tile, metres per pixel, pixels per tile
    const x0 = tx - o.ax * o.w / ppt, x1 = tx + (1 - o.ax) * o.w / ppt, y0 = ty - o.ay * o.h / ppt, y1 = ty + (1 - o.ay) * o.h / ppt, need = [];
    const cx = Math.floor(tx), cy = Math.floor(ty);
    need.push([((cx % WORLD) + WORLD) % WORLD, cy, cx]);   // the car's own tile first
    for (let y = Math.floor(y0); y <= Math.floor(y1); y++) for (let x = Math.floor(x0); x <= Math.floor(x1); x++) if (y >= 0 && y < WORLD && need.length < 9 && !(x === cx && y === cy)) need.push([((x % WORLD) + WORLD) % WORLD, y, x]);
    return { tx, ty, cx, cy, ppt, mpp, tileM, need, dpr: Math.min(2, window.devicePixelRatio || 1) };
  }

  // one tile, decoded; from memory if it was needed before; null if it cannot be had
  _tile(hass, x, y, centre) {
    const id = x + '/' + y, have = this.tiles.get(id);
    if (have) { this.tiles.delete(id); this.tiles.set(id, have); return Promise.resolve(have); }   // keeps the recently used at the end
    if (this.loading.has(id)) return this.loading.get(id);
    const keep = t => { this.tiles.set(id, t); while (this.tiles.size > KEEP) this.tiles.delete(this.tiles.keys().next().value); return t; };
    const job = hass.fetchWithAuth(`/api/map_tiles/vector/${Z}/${x}/${y}.mvt`).then(r => {
      if (r && r.ok) return bytes(r).then(u => keep(readTile(u, LAYERS)));
      const st = r ? r.status : 0;
      if (st === 401 || st === 403 || (st === 404 && centre)) this.off = true;   // no map tiles here (older Home Assistant) or not allowed: do not ask again
      else if (st === 404 || st === 204) return keep({});                        // a neighbour with nothing in it (open sea)
      else if (centre) this.offUntil = Date.now() + RETRY;
      return null;
    }).catch(() => { if (centre) this.offUntil = Date.now() + RETRY; return null; }).finally(() => this.loading.delete(id));
    this.loading.set(id, job); return job;
  }

  _show(on, onChange) { if (!on) this.address = ''; if (on === this.shown) return; this.shown = on; if (onChange) onChange(on); }
  // the card took the map away (switched off, no room): whatever is still on its way is dropped
  clear() { this.key = ''; this.shown = false; this.address = ''; }

  // The address of where the car is, from the same tiles: "Hauptstraße 12". The tiles carry house numbers as points and
  // street names along the streets, but not which street a number belongs to. So: the house number nearest to the car
  // (within 40 m), and the named street nearest to that house; a footpath only counts if no street is near.
  // Without a house nearby, or while driving, it is the street alone. A good guess, not a land register.
  _address(v, o, list) {
    const M = v.tileM;
    const scan = (name, type, fn) => v.need.forEach((t, i) => {
      const L = list[i] && list[i][name]; if (!L) return;
      const k = M / L.extent, ox = (t[2] - v.tx) * M, oy = (t[1] - v.ty) * M;   // tile units → metres from the car
      for (const f of L.features) if (f.type === type) fn(f, k, ox, oy);
    });
    let house = null, street = null;
    if (!o.driving) scan('addresses', 1, (f, k, ox, oy) => {
      const n = f.props.housenumber; if (n == null || n === '') return;
      for (const r of f.geom) { const x = ox + r[0] * k, y = oy + r[1] * k, d = Math.hypot(x, y); if (d < 40 && (!house || d < house.d)) house = { d, x, y, n: String(n) }; }
    });
    const px = house ? house.x : 0, py = house ? house.y : 0;
    scan('street_labels', 2, (f, k, ox, oy) => {
      const name = f.props.name; if (!name) return;
      const kind = String(f.props.kind || ''), extra = PATHS.test(kind) ? 30 : kind === 'service' ? 15 : 0;
      for (const r of f.geom) for (let i = 0; i + 3 < r.length; i += 2) {
        const ax = ox + r[i] * k, ay = oy + r[i + 1] * k, dx = ox + r[i + 2] * k - ax, dy = oy + r[i + 3] * k - ay, l = dx * dx + dy * dy;
        const u = l ? Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / l)) : 0, d = Math.hypot(px - ax - u * dx, py - ay - u * dy);
        if (d < 90 && (!street || d + extra < street.s)) street = { s: d + extra, name: String(name) };
      }
    });
    if (!street) return '';
    return !house ? street.name : o.numberFirst ? house.n + ' ' + street.name : street.name + ' ' + house.n;
  }

  _draw(v, o, list) {
    const cv = this.canvas, dpr = v.dpr, W = Math.round(o.w * dpr), H = Math.round(o.h * dpr);
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    const g = this.g || (this.g = cv.getContext('2d', { willReadFrequently: true }));   // drawn once and then only shown: no need for a GPU surface
    const pal = palette(o.dark), near = v.mpp < 3, wk = Math.pow(1.5 / v.mpp, .8);     // far view: thinner lines, no footpaths, no houses
    const P = Math.max(1, Math.round(v.ppt * dpr));                                    // edge of a tile in whole device pixels: neighbours meet without a seam
    const ox = Math.round(o.ax * W - (v.tx - v.cx) * P), oy = Math.round(o.ay * H - (v.ty - v.cy) * P);
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, W, H); g.lineCap = 'round'; g.lineJoin = 'round';
    // one pass per kind of thing over all tiles; each tile is clipped to its own square, because tiles overlap a little
    // and translucent ink would show the overlap as a darker band
    const each = (name, fn) => v.need.forEach((t, i) => {
      const L = list[i] && list[i][name]; if (!L || !L.features.length) return;
      const k = P / L.extent;   // tile units → canvas pixels
      g.save(); g.setTransform(k, 0, 0, k, ox + (t[2] - v.cx) * P, oy + (t[1] - v.cy) * P);
      g.beginPath(); g.rect(0, 0, L.extent, L.extent); g.clip();
      fn(L.features, k); g.restore();
    });
    const trace = (feats, type, test) => { let n = 0; g.beginPath(); for (const f of feats) if (f.type === type && (!test || test(f.props))) { n++; for (const r of f.geom) { g.moveTo(r[0], r[1]); for (let i = 2; i < r.length; i += 2) g.lineTo(r[i], r[i + 1]); } } return n; };
    const fill = (name, colour, test) => each(name, feats => { if (trace(feats, 3, test)) { g.fillStyle = colour; g.fill(); } });
    // lines replace what lies under them (rub out, then draw): where two streets cross, the ink is not laid on twice
    const lines = (name, colour, px, test, dash) => each(name, (feats, k) => {
      if (!trace(feats, 2, test)) return;
      g.lineWidth = Math.max(.75, px) * dpr / k; g.setLineDash(dash ? dash.map(d => d * dpr / k) : []);
      if (!dash) { g.globalCompositeOperation = 'destination-out'; g.strokeStyle = '#000'; g.stroke(); g.globalCompositeOperation = 'source-over'; }
      g.strokeStyle = colour; g.stroke();
    });
    const tun = p => !!p.tunnel, kindOf = p => String(p.kind || ''), street = p => !p.rail && !RAIL[kindOf(p)] && !NO_STREET.test(kindOf(p));

    fill('land', pal.green, p => GREEN.test(kindOf(p)));
    fill('sites', pal.parking, p => kindOf(p) === 'parking');
    fill('ocean', pal.water); fill('water_polygons', pal.water);
    lines('water_lines', pal.water, 1.2 * wk, p => !tun(p) && !/^(river|canal)$/.test(kindOf(p)));
    lines('water_lines', pal.water, 3 * wk, p => !tun(p) && /^(river|canal)$/.test(kindOf(p)));
    fill('street_polygons', pal.area);
    if (near) fill('buildings', pal.building);
    // tunnels first and fainter (a tunnel is also a passage through a building), then the open streets, side streets before main roads
    for (const under of [true, false]) {
      for (const [kind, s] of Object.entries(STREET)) {
        if (!near && s[0] === 0) continue;
        const w = s[1] * wk, col = pal.street[under ? Math.max(0, s[0] - 2) : s[0]];
        lines('streets', col, w * .7, p => street(p) && tun(p) === under && kindOf(p) === kind && !!p.link);
        lines('streets', col, w, p => street(p) && tun(p) === under && kindOf(p) === kind && !p.link);
      }
      lines('streets', pal.street[under ? 0 : 1], 2.2 * wk, p => street(p) && tun(p) === under && !STREET[kindOf(p)]);   // a kind this list does not know: a plain lane
    }
    for (const [kind, s] of Object.entries(RAIL)) lines('streets', kind === 'rail' || kind === 'narrow_gauge' ? pal.rail : pal.tram, s[0] * Math.max(.8, wk), p => kindOf(p) === kind && !tun(p), s[1]);
    lines('streets', pal.rail, 1.4 * Math.max(.8, wk), p => !!p.rail && !RAIL[kindOf(p)] && !NO_STREET.test(kindOf(p)) && !tun(p), [7, 5]);

    // the soft edge: full strength around the car, running out to nothing before the borders of the picture
    const rx = (o.rx || .7) * W, ry = (o.ry || .7) * H, gr = g.createRadialGradient(0, 0, 0, 0, 0, 1);
    gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(.3, 'rgba(0,0,0,1)'); gr.addColorStop(.55, 'rgba(0,0,0,.6)'); gr.addColorStop(.8, 'rgba(0,0,0,.2)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.setTransform(rx, 0, 0, ry, o.ax * W, o.ay * H); g.globalCompositeOperation = 'destination-in'; g.fillStyle = gr; g.fillRect(-20, -20, 40, 40);
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over';
    this.draws++;
  }
}

// the body of a tile; if it arrives still gzip-packed (starts 1f 8b), it is unpacked here
function bytes(r) {
  return r.arrayBuffer().then(buf => {
    const u = new Uint8Array(buf);
    if (u.length > 2 && u[0] === 0x1f && u[1] === 0x8b && typeof DecompressionStream === 'function')
      return new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer().then(b => new Uint8Array(b));
    return u;
  });
}
