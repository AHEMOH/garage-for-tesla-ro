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

const EARTH = 40075016.686, ZMAX = 14;   // metres round the equator; the proxy serves vector tiles up to zoom 14
const LAYERS = new Set(['ocean', 'water_polygons', 'water_lines', 'land', 'sites', 'buildings', 'streets', 'street_polygons', 'street_labels', 'addresses', 'place_labels']);
const PATHS = /^(footway|path|cycleway|steps|track|bridleway|pedestrian)$/;
const RETRY = 60000, KEEP = 16;

// streets: [tone, width in px at 1.5 m per px]; drawn in this order, so a main road lies over the side street it crosses
const STREET = {
  footway: [0, 1], path: [0, 1], cycleway: [0, 1], steps: [0, 1], bridleway: [0, 1], track: [0, 1.6],
  service: [1, 2.2], pedestrian: [1, 3],
  busway: [2, 3], bus_guideway: [2, 3], unclassified: [2, 4], residential: [2, 4], living_street: [2, 4],
  tertiary: [3, 5], secondary: [4, 5.5], primary: [5, 6], trunk: [6, 6.5], motorway: [6, 7],
};
const THIN = [.6, .7, .8, 1, 1.25, 1.6, 2.1];   // how thin a street of each tone may get when the map is zoomed far out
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
    street: [.15, .2, .3, .38, .42, .46, .5].map(a => ink(c, a * k)), line: dark ? 'rgba(64,156,255,.6)' : 'rgba(0,112,240,.55)',
  };
};
// a place on the globe as a share of the world map (0…1 across and down)
const merc = (lat, lon) => { const r = lat * Math.PI / 180; return [(lon + 180) / 360, (1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2]; };

export class MiniMap {
  constructor(canvas) { this.canvas = canvas; this.tiles = new Map(); this.loading = new Map(); this.key = ''; this.shown = false; this.off = false; this.offUntil = 0; this.draws = 0; this.address = ''; this.place = ''; this.marks = null; }

  // o: { lat, lon, span (metres across 300 px), dark (light ink on a dark stage), w, h (CSS px),
  //      ax, ay (the middle of what the picture shows, 0…1: there the car sits), rx, ry (how far the picture reaches around it, as a share of w and h),
  //      driving (the address is the street only), numberFirst ("12 Main Street" instead of "Hauptstraße 12"),
  //      dest: { lat, lon } (optional: where the car is being navigated to) }
  // With a destination the picture shows both: its middle lies between the car and the destination, and it is zoomed out
  // as far as that needs (with coarser tiles for a destination far away).
  // onChange(shown): called when a new picture was drawn or the map went away. Then this.marks = { car: [x, y], dest: [x, y] | null }
  // (CSS px in the picture), this.address = the address ('' when zoomed out), this.place = a place name near the destination.
  update(hass, o, onChange) {
    const can = !!hass && typeof hass.fetchWithAuth === 'function' && o.w > 20 && o.h > 20 && !this.off && Date.now() >= this.offUntil;
    if (!can) { this._show(false, onChange); this.key = ''; return; }
    // no position (right now): nothing is asked for; a picture that is already there stays as long as it still fits its place
    if (!(isFinite(o.lat) && isFinite(o.lon)) || Math.abs(o.lat) > 85 || (o.lat === 0 && o.lon === 0)) { if (o.w !== this.dw || o.h !== this.dh) { this._show(false, onChange); this.key = ''; } return; }
    const dest = o.dest && isFinite(o.dest.lat) && isFinite(o.dest.lon) && Math.abs(o.dest.lat) < 85 ? o.dest : null;
    const v = this._view(o, dest);
    // the same picture again? A position within 2 px of the one that was drawn is the same place (a parked car's position jitters)
    const key = [v.z, o.span, o.dark ? 1 : 0, o.w, o.h, v.dpr, o.ax, o.ay, o.rx, o.ry, o.driving ? 1 : 0, o.numberFirst ? 1 : 0, dest ? dest.lat.toFixed(4) + ',' + dest.lon.toFixed(4) : ''].join('|');
    if (key === this.key && this.at && Math.hypot(v.carT[0] - this.at[0], v.carT[1] - this.at[1]) * v.ppt < 2) return;
    this.key = key; this.at = v.carT;
    const job = this.job = (this.job || 0) + 1, stale = () => job !== this.job || !this.key;   // something newer was asked for meanwhile
    // the tile in the middle first: if Home Assistant has no map tiles, that is the one request that fails
    this._tile(hass, v.z, v.need[0][0], v.need[0][1], true)
      .then(c => c && !stale() ? Promise.all(v.need.map(t => this._tile(hass, v.z, t[0], t[1]))) : null)
      .then(list => {
        if (stale()) return;
        if (!list) { this._show(false, onChange); this.key = ''; return; }
        this._draw(v, o, list); this.dw = o.w; this.dh = o.h; this.marks = { car: v.car, dest: v.dest };
        try { this.address = v.z === ZMAX ? this._address(v, o, list) : ''; } catch (e) { this.address = ''; }   // house numbers and street names are in the finest tiles only
        try { this.place = v.dest ? this._place(v, list) : ''; } catch (e) { this.place = ''; }
        this.shown = true; if (onChange) onChange(true);
      })
      .catch(() => { if (!stale()) { this.key = ''; this.offUntil = Date.now() + RETRY; this._show(false, onChange); } });
  }

  // what the picture shows: its middle in tile coordinates, the scale, the zoom level of the tiles, the tiles it touches,
  // and where the car and the destination are in it
  _view(o, dest) {
    const car = merc(o.lat, o.lon), metres = EARTH * Math.cos(o.lat * Math.PI / 180);   // metres across the world map at this latitude
    let mpp = o.span / 300, mx = car[0], my = car[1], to = null;
    if (dest) {
      to = merc(dest.lat, dest.lon);
      let dx = to[0] - car[0]; if (dx > .5) dx -= 1; else if (dx < -.5) dx += 1; to = [car[0] + dx, to[1]];   // the short way round
      const dy = to[1] - car[1];
      // metres per pixel at which both lie inside the part of the picture that is free for them (o.fit: half its width and height in px)
      const fit = o.fit || [o.rx * o.w * .46, o.ry * o.h * .46];
      mpp = Math.max(mpp, Math.abs(dx) / 2 * metres / fit[0], Math.abs(dy) / 2 * metres / fit[1]);
      mx = car[0] + dx / 2; my = car[1] + dy / 2;
    }
    // tiles of the zoom level at which one of them is at least 256 px wide in the picture (never finer than the proxy has them)
    const z = Math.max(1, Math.min(ZMAX, Math.floor(Math.log2(metres / (mpp * 256))))), n = 2 ** z;
    const tx = mx * n, ty = my * n, tileM = metres / n, ppt = tileM / mpp;   // metres per tile, pixels per tile
    const x0 = tx - o.ax * o.w / ppt, x1 = tx + (1 - o.ax) * o.w / ppt, y0 = ty - o.ay * o.h / ppt, y1 = ty + (1 - o.ay) * o.h / ppt, need = [];
    const cx = Math.floor(tx), cy = Math.floor(ty), wrap = x => ((x % n) + n) % n;
    need.push([wrap(cx), cy, cx]);   // the tile in the middle first
    for (let y = Math.floor(y0); y <= Math.floor(y1); y++) for (let x = Math.floor(x0); x <= Math.floor(x1); x++) if (y >= 0 && y < n && need.length < 9 && !(x === cx && y === cy)) need.push([wrap(x), y, x]);
    const px = p => [o.ax * o.w + (p[0] * n - tx) * ppt, o.ay * o.h + (p[1] * n - ty) * ppt];
    return { z, n, tx, ty, cx, cy, ppt, mpp, tileM, need, carT: [car[0] * n, car[1] * n], destT: to && [to[0] * n, to[1] * n], car: px(car), dest: to && px(to), dpr: Math.min(2, window.devicePixelRatio || 1) };
  }

  // one tile, decoded; from memory if it was needed before; null if it cannot be had
  _tile(hass, z, x, y, centre) {
    const id = z + '/' + x + '/' + y, have = this.tiles.get(id);
    if (have) { this.tiles.delete(id); this.tiles.set(id, have); return Promise.resolve(have); }   // keeps the recently used at the end
    if (this.loading.has(id)) return this.loading.get(id);
    const keep = t => { this.tiles.set(id, t); while (this.tiles.size > KEEP) this.tiles.delete(this.tiles.keys().next().value); return t; };
    const job = hass.fetchWithAuth(`/api/map_tiles/vector/${id}.mvt`).then(r => {
      if (r && r.ok) return bytes(r).then(u => keep(readTile(u, LAYERS)));
      const st = r ? r.status : 0;
      if (st === 401 || st === 403 || (st === 404 && centre)) this.off = true;   // no map tiles here (older Home Assistant) or not allowed: do not ask again
      else if (st === 404 || st === 204) return keep({});                        // a neighbour with nothing in it (open sea)
      else if (centre) this.offUntil = Date.now() + RETRY;
      return null;
    }).catch(() => { if (centre) this.offUntil = Date.now() + RETRY; return null; }).finally(() => this.loading.delete(id));
    this.loading.set(id, job); return job;
  }

  _show(on, onChange) { if (!on) { this.address = ''; this.place = ''; this.marks = null; } if (on === this.shown) return; this.shown = on; if (onChange) onChange(on); }
  // the card took the map away (switched off, no room): whatever is still on its way is dropped
  clear() { this.key = ''; this.shown = false; this.address = ''; this.place = ''; this.marks = null; }

  // A name for the destination, if the car gives none: the place (town, village, part of a town) whose label on the map is
  // nearest to it, as long as that is not further away than a quarter of the trip (or 3 km).
  _place(v, list) {
    const M = v.tileM, trip = Math.hypot(v.destT[0] - v.carT[0], v.destT[1] - v.carT[1]) * M; let best = null;
    v.need.forEach((t, i) => {
      const L = list[i] && list[i].place_labels; if (!L) return;
      for (const f of L.features) { const name = f.props.name; if (f.type !== 1 || !name) continue;
        for (const r of f.geom) { const d = Math.hypot(t[2] + r[0] / L.extent - v.destT[0], t[1] + r[1] / L.extent - v.destT[1]) * M; if (d < Math.max(3000, trip / 4) && (!best || d < best.d)) best = { d, name: String(name) }; } }
    });
    return best ? best.name : '';
  }

  // The address of where the car is, from the same tiles: "Hauptstraße 12". The tiles carry house numbers as points and
  // street names along the streets, but not which street a number belongs to. So: the house number nearest to the car
  // (within 40 m), and the named street nearest to that house; a footpath only counts if no street is near.
  // Without a house nearby, or while driving, it is the street alone. A good guess, not a land register.
  _address(v, o, list) {
    const M = v.tileM;
    const scan = (name, type, fn) => v.need.forEach((t, i) => {
      const L = list[i] && list[i][name]; if (!L) return;
      const k = M / L.extent, ox = (t[2] - v.carT[0]) * M, oy = (t[1] - v.carT[1]) * M;   // tile units → metres from the car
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
      g.lineWidth = Math.max(.6, px) * dpr / k; g.setLineDash(dash ? dash.map(d => d * dpr / k) : []);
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
        const w = Math.max(THIN[s[0]], s[1] * wk), col = pal.street[under ? Math.max(0, s[0] - 2) : s[0]];
        lines('streets', col, w * .7, p => street(p) && tun(p) === under && kindOf(p) === kind && !!p.link);
        lines('streets', col, w, p => street(p) && tun(p) === under && kindOf(p) === kind && !p.link);
      }
      lines('streets', pal.street[under ? 0 : 1], 2.2 * wk, p => street(p) && tun(p) === under && !STREET[kindOf(p)]);   // a kind this list does not know: a plain lane
    }
    for (const [kind, s] of Object.entries(RAIL)) lines('streets', kind === 'rail' || kind === 'narrow_gauge' ? pal.rail : pal.tram, s[0] * Math.max(.8, wk), p => kindOf(p) === kind && !tun(p), s[1]);
    lines('streets', pal.rail, 1.4 * Math.max(.8, wk), p => !!p.rail && !RAIL[kindOf(p)] && !NO_STREET.test(kindOf(p)) && !tun(p), [7, 5]);

    // car and destination: a dotted straight line between the two (as the crow flies: which way the car takes is not known)
    if (v.dest) {
      g.setTransform(1, 0, 0, 1, 0, 0); g.beginPath(); g.moveTo(v.car[0] * dpr, v.car[1] * dpr); g.lineTo(v.dest[0] * dpr, v.dest[1] * dpr);
      g.setLineDash([.1, 7 * dpr]); g.lineCap = 'round'; g.lineWidth = 2.6 * dpr; g.strokeStyle = pal.line; g.stroke(); g.setLineDash([]);
    }

    // the soft edge: full strength around the middle, running out to nothing before the borders of the picture
    // (a picture in a card of its own, rx ≥ 3, keeps its hard edge)
    if ((o.rx || .7) < 3) {
      const rx = (o.rx || .7) * W, ry = (o.ry || .7) * H, gr = g.createRadialGradient(0, 0, 0, 0, 0, 1);
      gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(.3, 'rgba(0,0,0,1)'); gr.addColorStop(.55, 'rgba(0,0,0,.6)'); gr.addColorStop(.8, 'rgba(0,0,0,.2)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
      g.setTransform(rx, 0, 0, ry, o.ax * W, o.ay * H); g.globalCompositeOperation = 'destination-in'; g.fillStyle = gr; g.fillRect(-20, -20, 40, 40);
      g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over';
    }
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
