import { CSS } from './styles.js';
import { SLOTS, SECTIONS, DEFAULT_SHORTCUTS, HIDDEN_BY_DEFAULT, TAG_KEYS, COLORS, MODELS, DEFAULT_MODEL, detectEntities, findTeslaVehicle, integrationName } from './slots.js';
import { t, lang } from './i18n.js';
import './editor.js';
import { CarScene } from './scene.js';
import { REPO, client, feedbackUrl } from './feedback.js';
import { INFO_SECTIONS, INFO_TITLES, INFO_HEADER, infoHtml } from './info.js';
import { ChargeStats } from './stats.js';
import { TripStats } from './trips.js';
import { LastKnown } from './lastknown.js';
import { MiniMap } from './minimap.js';

export const VERSION = '1.6.0-ro.10';
const REFRESH_PLATFORMS = ['tesla_fleet', 'tessie'];   // their poll cannot wake the car (see _refreshTarget)
const REFRESH_PAUSE = 60000;   // one refresh a minute at most
// Fork of Garage for Tesla (Diogo Pires, MIT): its own element name, so both cards can be installed side by side
const TAG = 'garage-for-tesla-ro-card';
const modelInfo = key => MODELS[key] || MODELS[DEFAULT_MODEL];
const modelUrl = m => new URL('./' + m.file, import.meta.url).href;
const BAD = new Set(['unavailable', 'unknown', '', null, undefined]);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// mistura de cores (#rrggbb)
function mix(a, b, k) {
  const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const A = p(a), B = p(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join('');
}
// fundo do palco a condizer com a pintura
function hsl(hex) {
  const r = parseInt(hex.slice(1, 3), 16) / 255, g = parseInt(hex.slice(3, 5), 16) / 255, b = parseInt(hex.slice(5, 7), 16) / 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2; let h = 0, s = 0;
  if (mx !== mn) { const d = mx - mn; s = l > .5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; }
  return [h, s];
}
function bgFor(paint, dark) {
  if (dark) {
    if (!paint.vivid) return { center: '#2e2f33', mid: '#1c1d20', edge: '#0e0e10' };
    return { center: mix(paint.hex, '#1a1a1c', .38), mid: mix(paint.hex, '#0e0e10', .72), edge: '#09090a' };
  }
  if (!paint.vivid) return { center: '#f7f8fa', mid: '#e8eaed', edge: '#d3d6db' };
  // cores fortes no tema claro: a própria cor, viva (nada de rosa/azul-bebé)
  // saturação contida e luz baixa: lê-se vermelho (ou azul) sem gritar e sem ir para o rosa
  const [h, s] = hsl(paint.hex), S = Math.min(54, Math.round(s * 100));
  return { center: `hsl(${h} ${S}% 42%)`, mid: `hsl(${h} ${S - 4}% 33%)`, edge: `hsl(${h} ${S - 8}% 22%)`, vivid: true };
}

const TYRE_SVG = `<svg viewBox="0 0 34 70" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="5" y="3" width="24" height="64" rx="11"/><path d="M8 22h18M8 50h18" opacity=".6"/><rect x="1" y="12" width="4" height="10" rx="2" fill="currentColor"/><rect x="29" y="12" width="4" height="10" rx="2" fill="currentColor"/><rect x="1" y="48" width="4" height="10" rx="2" fill="currentColor"/><rect x="29" y="48" width="4" height="10" rx="2" fill="currentColor"/></svg>`;

class GarageForTeslaCard extends HTMLElement {
  static getConfigElement() { return document.createElement(TAG + '-editor'); }
  static getStubConfig(hass) { const id = findTeslaVehicle(hass); return id ? { device_id: id, color: 'pearl_white' } : { color: 'pearl_white' }; }

  constructor() { super(); this.attachShadow({ mode: 'open' }); this._rows = []; this._busy = new Set(); this._optim = {}; this._seatMode = {}; this._infoEls = []; this._stats = new ChargeStats(); this._tripStats = new TripStats(); this._last = new LastKnown(); }   // _seatMode: bancos com ventilação, 'heat' ou 'cool' (o que acontece ao escolher um nível)

  setConfig(config) {
    if (!config) throw new Error('Invalid configuration');
    const mkey = c => c ? [c.car_model, c.model_url, c.model_buffer && c.model_buffer.byteLength].join('|') : '';
    const reload = this._built && mkey(this._config) !== mkey(config);
    this._config = Object.assign({ color: 'pearl_white', theme: 'auto' }, config);
    this._structKey = null;
    // read-only: drop anything still waiting to be sent (temperature debounce, open confirmation, optimistic states)
    if (this._readonly()) { clearTimeout(this._tempT); this._pendTemp = null; this._pending = null; this._optim = {}; this._busy.clear(); if (this.$) this.$.scrim.classList.remove('show'); }
    if (reload) this._reloadModel();
    if (this._hass) this._render();
  }
  getCardSize() { return 12; }
  getGridOptions() { return { columns: 'full', rows: 'auto', min_rows: 8 }; }

  set hass(h) {
    this._hass = h;
    if (!this._config) return;
    if (!this._built) this._build();
    this._render();
  }
  get hass() { return this._hass; }

  connectedCallback() { clearInterval(this._tick); this._tick = setInterval(() => { if (this._built && this._hass && this._config) this._render(); }, 60000); if (this._scene) this._scene.start(); if (this._onWin) { addEventListener('resize', this._onWin); if (window.visualViewport) visualViewport.addEventListener('resize', this._onWin); this._layout(); } }
  disconnectedCallback() { clearInterval(this._tick); if (this._scene) this._scene.stop(); if (this._onWin) { removeEventListener('resize', this._onWin); if (window.visualViewport) visualViewport.removeEventListener('resize', this._onWin); } }

  // ---------- estrutura ----------
  _build() {
    this._built = true;
    const sr = this.shadowRoot;
    sr.innerHTML = `<style>${CSS}</style>
      <ha-card><div class="root dark">
        <section class="stage">
          <div class="mmap"><canvas aria-hidden="true"></canvas><span class="mosm">© OpenStreetMap</span></div>
          <canvas aria-label="3D"></canvas>
          <span class="mdest"></span><span class="mdot"></span><span class="maddr"></span>
          <div class="loading">…</div>
          <header class="hdr">
            <div class="name"></div>
            <div class="batt"><span class="cell"><span class="fill"></span></span><ha-icon class="bolt" icon="mdi:lightning-bolt"></ha-icon><span class="pct"></span><span class="rng"></span></div>
            <div class="line status"></div>
            <div class="line temps"></div>
            <div class="vls"></div>
            <div class="alerts"></div>
          </header>
          <div class="tags"></div>
          <footer class="foot">
            <div class="odo"></div>
            <div class="shortcuts"></div>
            <div class="tyres"></div>
          </footer>
          <div class="toast"></div>
          <div class="credit scredit"></div>
          <button class="menubtn"><ha-icon icon="mdi:tune-variant"></ha-icon><span></span></button>
        </section>
        <div class="mscrim"></div><aside class="menu" aria-label="Controlos"></aside>
        <aside class="info" aria-label="Info"></aside>
        <div class="scrim"><div class="sheet" role="alertdialog" aria-modal="true"><div class="hd"><span class="sic"><ha-icon></ha-icon></span><div class="m"><b></b><p></p></div></div><div class="bt"><button class="no"></button><button class="yes"></button></div></div></div>
      </div></ha-card>`;
    const $ = s => sr.querySelector(s);
    // the mini-map lies in front of the stage's background and behind the 3D canvas (which is transparent): the car stands on top of it
    this._mini = new MiniMap($('.mmap canvas'));
    this.$ = { root: $('.root'), stage: $('.stage'), canvas: $('.stage > canvas'), mmap: $('.mmap'), mdot: $('.mdot'), mdest: $('.mdest'), maddr: $('.maddr'), loading: $('.loading'), name: $('.name'), batt: $('.batt'), fill: $('.fill'), pct: $('.pct'), rng: $('.rng'),
      status: $('.status'), temps: $('.temps'), vls: $('.vls'), alerts: $('.alerts'), tags: $('.tags'), odo: $('.odo'), shortcuts: $('.shortcuts'), tyres: $('.tyres'), menu: $('.menu'),
      scrim: $('.scrim'), toast: $('.toast'), foot: $('.foot'), scredit: $('.scredit'), info: $('.info'), hdr: $('.hdr') };
    this.$.scrim.querySelector('.no').onclick = () => this._closeConfirm(false);
    this.$.vls.addEventListener('click', e => { if (e.target.closest && e.target.closest('.rf')) { e.preventDefault(); this._refresh(); } });   // the refresh button in the status line
    this.$.scrim.querySelector('.yes').onclick = () => this._closeConfirm(true);
    this.$.scrim.onclick = e => { if (e.target === this.$.scrim) this._closeConfirm(false); };
    this.$.scrim.addEventListener('keydown', e => { if (e.key === 'Escape') this._closeConfirm(false); });
    sr.querySelector('.menubtn').onclick = () => this._menu(true);
    sr.querySelector('.mscrim').onclick = () => this._menu(false);
    this._initScene();
    this._ro = new ResizeObserver(() => this._layout());
    this._ro.observe(this.$.root);
    this._ro.observe(this.$.info);   // the info panel grows and shrinks with its rows (e.g. while charging)
    this._onWin = () => this._layout();
  }

  // outro modelo escolhido no editor: nova cena num canvas novo (o contexto WebGL antigo fica livre)
  _reloadModel() {
    if (this._scene) { this._scene.dispose(); this._scene = null; }
    const c = document.createElement('canvas'); c.setAttribute('aria-label', '3D');
    this.$.canvas.replaceWith(c); this.$.canvas = c;
    this.$.loading.classList.remove('done'); this.$.tags.classList.remove('show');
    this._initScene();
  }

  _initScene() {
    try {
      const mi = modelInfo(this._config.car_model);
      this._scene = new CarScene(this.$.canvas, this._config.model_url || modelUrl(mi), { ...(mi.scene || {}), paintName: mi.paint, length: mi.length, buffer: this._config.model_buffer,
        wcUrl: modelUrl({ file: 'garage-for-tesla-wallconnector.glb' }), scUrl: modelUrl({ file: 'garage-for-tesla-supercharger.glb' }),
        onReady: () => { this.$.loading.classList.add('done'); this.$.tags.classList.add('show'); this._syncScene(); },
        onError: () => { this.$.loading.textContent = 'Model failed to load'; },
        onFrame: () => this._placeTags(),
      });
      if (this._scene.failed) { this.$.loading.textContent = 'WebGL not available'; return; }
      this._layout(); this._syncScene();
      if (this.isConnected) this._scene.start();
    } catch (e) { console.error('Garage for Tesla', e); this.$.loading.textContent = String(e.message || e); }
  }

  _layout() {
    const r = this.$.root, w = r.clientWidth, c = this._config || {};
    // Info (read-only): on a wide card ("dash", a tablet) everything lies over the stage and nothing scrolls: the shield top
    // right, the map on the right, the tiles along the bottom. On a narrow card ("stack", a phone) the stage stays on top and
    // the tiles come under it; there the page scrolls.
    const info = !!this._infoOn;
    const narrow = w > 0 && w < (info ? 640 : 860);
    const dash = info && w >= 900, stack = info && !dash;
    r.classList.toggle('narrow', narrow); if (!narrow) r.classList.remove('menu-open');
    if (narrow !== this._narrow) { this._narrow = narrow; if (this._infoOn && this._hass) this._renderInfo(); }   // a few figures are worded shorter on a phone
    r.classList.toggle('has-info', info); r.classList.toggle('dash', dash); r.classList.toggle('stack', stack);
    this.style.height = stack ? 'auto' : '';   // phone: the card is as tall as stage and tiles together (the page scrolls)
    if (c.height) r.style.setProperty('--gft-h', c.height);
    else if (narrow && !stack) r.style.setProperty('--gft-fit', this._fitHeight() || '');
    // Big screens (a Full HD tablet showing the card on all of its 1920 px): the header, the labels on the car and the tiles
    // grow with the card; a smaller tablet gets them a little smaller. scale: a number sets the factor by hand.
    const ro = this._readonly(), auto = dash ? Math.max(.75, Math.min(w / 1280, r.clientHeight / 720, 1.6)) : 1;
    const ui = this._ui = +c.scale > 0 ? Math.max(.7, Math.min(2, +c.scale)) : Math.round(auto * 100) / 100;
    r.style.setProperty('--ui', ui);
    // tags: always | alerts (only what is open, unlocked, plugged in) | none. Read-only on a phone: alerts, the tiles below have the rest.
    const tg = ro ? c.tags : null;
    this._quietTags = tg === 'alerts' || (ro && narrow && tg !== 'always');
    this.$.tags.style.display = tg === 'none' ? 'none' : '';
    for (const x of this._tagEls || []) x.hb = x.h;
    const st = this.$.stage, sw = st.clientWidth, sh = st.clientHeight, hd = this.$.hdr;
    // dash: where the shield ends and the row of tiles begins; between them, on the right, the map
    this._dash = dash ? this._dashBox(sh) : null;
    let right = narrow || info || this._noMenu ? 0 : this.$.menu.offsetWidth + 16;   // what the menu covers on the right
    if (this._scene) {
      let top = narrow ? hd.offsetHeight + (this._quietTags || tg === 'none' ? 14 : 40) : 0, bottom = this.$.foot.offsetHeight + 8, fit = null;
      if (dash) { top = Math.round(hd.offsetHeight * ui * .55); bottom = sh - this._dash.bottom + 4; right = this._mapOn() ? Math.round(sw * .34) : 0; fit = { w: .8, h: .66 }; }
      else if (stack) top = Math.round(hd.offsetHeight * ui) + (this._quietTags || tg === 'none' ? 14 : 40);
      this._scene.setInsets(bottom, top, narrow || stack, right, fit);
      // phone: a finger moving up or down scrolls the page, sideways it turns the car
      this.$.canvas.style.touchAction = stack ? 'pan-y' : 'none';
    }
    this._placeMap(dash, stack, right);
    this._placeTags();
  }
  // dash: top = under the shield, bottom = over the row of tiles (px in the stage)
  _dashBox(sh) {
    let top = 16, bottom = sh, left = 1e9;   // left: where the shield begins (the labels on the car keep out from under it)
    for (const x of this._infoEls) {
      if (!x.html || x.el.hidden || x.s === 'vehicle') continue;
      if (x.s === 'security') { top = Math.max(top, x.el.offsetTop + x.el.offsetHeight + 10); left = x.el.offsetLeft; }
      else bottom = Math.min(bottom, x.el.offsetTop - 10);
    }
    return { top, bottom, left };
  }

  // ---------- mini-map ----------
  // map: true (default: off, because it shows where the car is, usually the home address). A schematic picture of the
  // surroundings of the car: on the right of a tablet, in a card under the tiles of a phone, else in a corner of the stage
  // (map_position bottom-right (default), bottom-left, top-right, top-left).
  _mapOn() { return this._config.map === true; }
  // the picture, its markers and its address live in the stage, or in the map card of the phone
  _mapHost(host) {
    const m = this.$, cv = m.canvas;
    if (m.mmap.parentNode === host) return;
    if (host === m.stage) { m.stage.insertBefore(m.mmap, cv); cv.after(m.mdest, m.mdot, m.maddr); }
    else host.append(m.mmap, m.mdest, m.mdot, m.maddr);
  }
  _placeMap(dash, stack, covered) {
    const st = this.$.stage, el = this.$.mmap, mc = this._mapCard, on = this._mapOn();
    if (mc) mc.hidden = !(stack && on);
    const host = stack && mc ? mc : st; this._mapHost(host);
    const sw = host.clientWidth, sh = host.clientHeight, pos = String(this._config.map_position || 'bottom-right');
    const clear = () => { this._mapBox = null; this._mini.clear(); el.classList.remove('on'); this.$.mdot.classList.remove('on'); this.$.mdest.classList.remove('on'); this.$.maddr.classList.remove('on'); };
    if (!on || sw < 200 || sh < 120) { clear(); return; }
    const right = dash || stack || pos.includes('right'), bottom = dash || stack || pos.includes('bottom');
    const ui = this._ui || 1, fh = !dash && !stack && bottom && !this.$.foot.classList.contains('empty') ? this.$.foot.offsetHeight : 0;   // shortcuts and tyre pressures stay clear
    let b;
    if (stack) b = { x: 0, y: 0, w: sw, h: sh, ax: .5, ay: .5, rx: 9, ry: 9, ext: 0, keep: 0, mp: '' };   // a card of its own: the whole picture, no soft edge
    else if (dash) {
      // on the right, between the shield and the tiles; it runs out softly towards the car
      const d = this._dash || this._dashBox(sh), w = Math.round(sw * .42), y = d.top, h = d.bottom - y;
      if (h < 140) { clear(); return; }
      b = { x: sw - w, y, w, h, ax: .56, ay: .5, rx: .6, ry: .62, ext: 0, mp: '', dash: true };
    } else {
      // in the corner of the free stage: strongest near the corner, fading towards the car
      const free = sw - (right ? covered || 0 : 0), s = Math.round(Math.min(300, Math.max(150, free * .44), (sh - fh) * .7));
      b = { x: right ? sw - (covered || 0) - s : 0, y: bottom ? sh - fh - s : 0, w: s, h: s, ax: right ? .68 : .32, ay: bottom ? .72 : .3, rx: .72, ry: .72, ext: 0 };
    }
    this._mapBox = b;
    el.style.left = b.x + 'px'; el.style.top = b.y + 'px'; el.style.width = b.w + 'px'; el.style.height = b.h + 'px';
    // in the corner of what one sees of the picture: the address, and under it (over it at the top) "© OpenStreetMap"
    const osm = el.querySelector('.mosm'), ad = this.$.maddr, edge = (b.ext || 0) + 6;
    osm.style.left = right ? '' : '10px'; osm.style.right = right ? '10px' : ''; osm.style.top = bottom ? '' : '6px'; osm.style.bottom = bottom ? edge + 'px' : '';
    ad.style.left = right ? '' : (b.x + 10) + 'px'; ad.style.right = right ? (sw - b.x - b.w + 10) + 'px' : ''; ad.style.textAlign = right ? 'right' : 'left';
    ad.style.top = bottom ? '' : (b.y + 6 + Math.round(14 * ui)) + 'px'; ad.style.bottom = bottom ? (sh - b.y - b.h + edge + Math.round(14 * ui)) + 'px' : ''; ad.style.maxWidth = Math.max(120, b.w - 20) + 'px';
    this._mapMarks();
    this._renderMap();
  }
  // New picture only if something changed (MiniMap decides); the position is the one Home Assistant already has.
  _renderMap() {
    const b = this._mapBox, h = this._hass; if (!b || !h || !this._map) return;
    // The panel's first reads of the recorder are still on their way: the panel is about to grow and the picture would be
    // drawn twice. Wait for them (at most 3 s); when they arrive the card is drawn again and the picture with it.
    const first = (this._stats._busy && !this._stats.data) || (this._tripStats._busy && !this._tripStats.data);
    if (first) { const t0 = this._mapT0 || (this._mapT0 = Date.now()), left = 3000 - (Date.now() - t0); if (left > 0) { clearTimeout(this._mapWait); this._mapWait = setTimeout(() => this._renderMap(), left + 10); return; } }
    const loc = this._ok('location'), a = (loc && loc.attributes) || {}, lat = parseFloat(a.latitude), lon = parseFloat(a.longitude);
    const sh = this._ok('shift'), driving = !!sh && /^[drn]$/i.test(sh.state);
    const span = +this._config.map_span > 0 ? +this._config.map_span : driving ? 1500 : 400;   // parked: the street; driving: the neighbourhood
    const dark = this._dark() || this.$.stage.classList.contains('vivid');   // a strong paint colours the stage even in the light theme: light ink there too
    // map_destination: false = the destination is not shown on the map (the picture then stays around the car)
    const nav = this._config.map_destination === false ? null : this._nav(), dest = nav && nav.lat != null ? { lat: nav.lat, lon: nav.lon } : null;
    // With a destination the picture is used whole: its middle is the middle of what one sees of it (not behind the panel
    // or the strip), and car and destination have to fit into that, clear of the edges and of the lines of text in the corner.
    // The side of the picture towards the 3D car is left out too: a marker belongs on the map, not on the car's door.
    const ui = this._ui || 1, mp = b.mp != null ? b.mp : String(this._config.map_position || ''), onRight = !/left/.test(mp), txt = 22 * ui;   // txt: room for the lines of text in the corner
    const y0 = (b.top || 0) + (/top/.test(mp) ? txt : 0), y1 = b.h - (b.ext || 0) - (/top/.test(mp) ? 0 : txt);
    const keep = b.keep != null ? b.keep : .36, x0 = onRight ? keep * b.w : 0, x1 = onRight ? b.w : (1 - keep) * b.w;
    const frame = dest ? { ax: (x0 + x1) / 2 / b.w, ay: (y0 + y1) / 2 / b.h, rx: .66 * (x1 - x0) / b.w, ry: .62 * (y1 - y0) / b.h, fit: [Math.max(30, (x1 - x0) / 2 - (b.dash ? 50 : 22) * ui), Math.max(24, (y1 - y0) / 2 - 34 * ui)] } : { ax: b.ax, ay: b.ay, rx: b.rx, ry: b.ry };
    this._mini.update(h, { lat, lon, span, dark, w: b.w, h: b.h, ...frame, driving, dest, numberFirst: lang(h, this._config.language) === 'en' }, on => { this.$.mmap.classList.toggle('on', on); this._mapMarks(); this._mapAddr(); });
    this._mapAddr();
  }
  // The two markers on the map: the car (a blue dot) and, while it is being navigated somewhere, the destination (a ring).
  // Where they are in the picture is the MiniMap's business; without a destination the car is in the middle of it.
  _mapMarks() {
    const b = this._mapBox, mk = this._mini.shown ? this._mini.marks : null, dot = this.$.mdot, dst = this.$.mdest; if (!b) return;
    const car = mk ? mk.car : [b.ax * b.w, b.ay * b.h];
    dot.style.left = (b.x + car[0]) + 'px'; dot.style.top = (b.y + car[1]) + 'px'; dot.classList.toggle('on', !!mk);
    if (mk && mk.dest) { dst.style.left = (b.x + mk.dest[0]) + 'px'; dst.style.top = (b.y + mk.dest[1]) + 'px'; }
    dst.classList.toggle('on', !!(mk && mk.dest));
  }
  // Where the car is being navigated to, if anywhere, and what it says about the way there:
  // { lat, lon (of the destination, or null), name, at (time of arrival), mins (until then), dist, distU, batt (% at arrival), delay (minutes of traffic) }
  _nav() {
    const d = this._ok('dest'), a = (d && d.attributes) || {}, lat = parseFloat(a.latitude), lon = parseFloat(a.longitude), has = isFinite(lat) && isFinite(lon) && !(lat === 0 && lon === 0);
    const eta = this._ok('eta'), dist = this._num('dist_left'), nm = this._ok('dest_name');
    let at = null, mins = null;
    if (eta) {   // a time of arrival (Tesla Fleet), or minutes or hours until then
      const n = parseFloat(eta.state);
      if ((eta.attributes && eta.attributes.device_class === 'timestamp') || /^\d{4}-\d\d-\d\dT/.test(eta.state)) { const t = new Date(eta.state); if (!isNaN(t)) { at = t; mins = Math.round((t - Date.now()) / 60000); } }
      else if (!isNaN(n)) { mins = Math.round(/^h/i.test(this._unit('eta')) ? n * 60 : n); at = new Date(Date.now() + mins * 60000); }
      if (mins != null && mins < -10) { at = null; mins = null; }   // an arrival long past: left over from the last trip
    }
    if (!has && !at && dist == null) return null;
    return { lat: has ? lat : null, lon: has ? lon : null, name: nm ? String(nm.state) : '', at, mins, dist, distU: this._unit('dist_left') || 'km', batt: this._num('arrival_batt'), delay: this._num('traffic') };
  }
  // The texts in the corner of the map: the address (map_address: false = none), worked out from the map tiles (MiniMap)
  // or, with entities: { address: sensor.… }, the state of that entity; and, while the car is being navigated somewhere,
  // a line with the destination, the time of arrival and the distance left.
  _mapAddr() {
    const el = this.$.maddr, own = this._ok('address'), shown = !!this._mapBox && this._mini.shown;
    const text = this._config.map_address === false || !shown ? '' : own ? String(own.state) : this._mini.address;
    const nav = shown && this._config.map_destination !== false ? this._nav() : null;
    const way = nav ? ['➜ ' + (nav.name || this._mini.place || this._t('i_dest')), nav.at ? this._time(nav.at) : '', nav.dist != null ? this._fmt(nav.dist, nav.dist < 10 ? 1 : 0) + ' ' + nav.distU : ''].filter(Boolean).join(' · ') : '';
    const html = (way ? `<span class="mnav">${esc(way)}</span>` : '') + (text ? `<span class="mad">${esc(text)}</span>` : '');
    if (el.innerHTML !== html) el.innerHTML = html;
    el.classList.toggle('on', !!html);
  }
  // nothing to control (no menu entries): the menu and its button go away and the car is centred in the whole card
  _setNoMenu(none) {
    this._noMenu = !!none;
    const r = this.$.root; r.classList.toggle('no-menu', this._noMenu); if (this._noMenu) r.classList.remove('menu-open');
    this.$.scredit.innerHTML = this._noMenu ? this._creditHtml(' · ') : '';   // the model credit normally sits at the end of the menu
  }

  // telemóvel: altura = espaço que se vê mesmo (no iPhone a barra de estado e a barra do gesto de baixo ficam por cima da página)
  _fitHeight() {
    const vh = (window.visualViewport && visualViewport.height) || innerHeight, top = this.$.root.getBoundingClientRect().top + (scrollY || 0);
    if (!(top >= 0 && top < vh * .5)) return null;
    if (!this._safe) { this._safe = document.createElement('div'); this._safe.style.cssText = 'position:fixed;left:0;bottom:0;width:0;height:env(safe-area-inset-bottom,0px);visibility:hidden;pointer-events:none'; document.body.appendChild(this._safe); }
    const h = Math.floor(vh - top - this._safe.offsetHeight - 8);
    return h >= 480 ? h + 'px' : null;
  }

  // readonly: true → the card only shows the car. No menu, no shortcuts, no dialogs, and no service call can leave the card (see _call).
  _readonly() { return !!(this._config && this._config.readonly); }

  // ---------- dados ----------
  _ent(key) { const o = this._config.entities && this._config.entities[key]; return o || this._map[key]; }
  _st(key) {
    const id = this._ent(key), o = this._optim[key], lk = this._lk();
    // while the car's data are missing: the last known state from the recorder (see _lk)
    const s = id ? (lk && lk.states[id]) || this._hass.states[id] : undefined;
    // Tesla Fleet after a restart of Home Assistant, car asleep: no vehicle data until the car wakes up, yet some entities
    // say something: frunk and trunk "open", the charge port "closed" (a missing value counts as "not closed" or "closed").
    // Without data every value of the car is unknown, unless the recorder knows it from before.
    if (s && !s.lastKnown && !BAD.has(s.state) && this._noData() && this._carEnt(id)) return { ...s, state: 'unknown' };
    if (!o || !s) return s;
    // estado pedido pelo utilizador enquanto o HA não confirma (a Tesla Custom só lê o carro de 11 em 11 min, issue #1)
    const confirmed = o.on ? s.state !== 'off' && !BAD.has(s.state) : s.state === 'off';
    if (confirmed || Date.now() > o.until) { delete this._optim[key]; return s; }
    return { ...s, state: o.state };
  }
  _ok(key) { const s = this._st(key); return s && !BAD.has(s.state) ? s : null; }
  // the car's data are missing: its lock has no state (Tesla Fleet right after a restart of HA while the car sleeps)
  _noData() { const id = this._ent('lock'), l = id && this._hass.states[id]; return !!l && BAD.has(l.state); }
  // The car's data are missing (Tesla Fleet after a restart of Home Assistant, until the car wakes up by itself): the
  // card shows what the car last reported, from Home Assistant's recorder, and says so. last_known: false turns it off.
  // Returns { states, gap, asof } or null; it ends as soon as the lock has a state again.
  // one of the car's own entities: of the lock's integration, on the lock's device (not a wallbox, not TeslaMate)
  _carEnt(id) { const E = this._hass.entities || {}, l = E[this._ent('lock')], e = E[id]; return !!(l && e && e.device_id === l.device_id && e.platform === l.platform); }
  _lk() { return this._config.last_known !== false && this._noData() && this._last.data ? this._last.data : null; }
  _pollLast() {
    if (this._config.last_known === false || !this._noData()) { this._last.data = null; return; }
    const h = this._hass, lock = this._ent('lock'), e = h.entities && h.entities[lock];
    // the car's own entities: those of the lock's integration on the lock's device
    const ids = e ? Object.keys(h.entities).filter(id => this._carEnt(id) && h.states[id]) : [];
    this._last.poll(h, lock, ids, [this._ent('range'), this._ent('battery')], () => { if (this._built && this._hass) this._render(); });
  }
  _num(key) { const s = this._ok(key); const n = s ? parseFloat(s.state) : NaN; return isNaN(n) ? null : n; }
  _unit(key) { const s = this._st(key); return (s && s.attributes.unit_of_measurement) || ''; }
  // language option (en, de, pt): texts and number format; without it the card follows Home Assistant
  _locale() { const l = this._config.language; return l && l !== 'auto' ? l : (this._hass.locale && this._hass.locale.language) || 'en'; }
  _fmt(n, d = 0) { try { return new Intl.NumberFormat(this._locale(), { minimumFractionDigits: d, maximumFractionDigits: d }).format(n); } catch (e) { return n.toFixed(d); } }
  _fs(stateObj) { try { return this._hass.formatEntityState ? this._hass.formatEntityState(stateObj) : stateObj.state; } catch (e) { return stateObj.state; } }
  _t(k) { return t(this._hass, k, this._config.language); }
  // time of day in the card's language; with the date when it is not today
  _time(d) {
    try {
      const same = d.toDateString() === new Date().toDateString();
      return new Intl.DateTimeFormat(this._locale(), same ? { hour: '2-digit', minute: '2-digit' } : { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }).format(d);
    } catch (e) { return d.toLocaleString(); }
  }
  // target temperature: the climate entity's attribute, or the separate sensor (Tesla Fleet without vehicle commands has no attribute)
  _targetTemp() { const s = this._ok('climate'), a = s && s.attributes.temperature; return a != null && !isNaN(+a) ? +a : this._num('temp_set'); }
  // newest update among the car's own readings: the "as of" time of the info panel (the card never wakes the car to refresh)
  _dataAge() {
    if (this._noData()) { const lk = this._lk(); return lk ? lk.asof || lk.gap : null; }   // what is there now came with the gap
    let max = 0;
    for (const [k, id] of Object.entries(this._map || {})) {
      if (k === 'online' || !/^(sensor|binary_sensor)\./.test(id)) continue;
      const s = this._hass.states[id]; if (!s || BAD.has(s.state)) continue;
      const ms = Date.parse(s.last_updated || s.last_changed || ''); if (ms > max) max = ms;
    }
    return max ? new Date(max) : null;
  }
  _dark() {
    const th = this._config.theme;
    if (th === 'dark') return true; if (th === 'light') return false;
    return !!(this._hass.themes && this._hass.themes.darkMode);
  }
  _paint() {   // só cores que existiram para o modelo escolhido; senão a primeira da lista dele
    const list = modelInfo(this._config.car_model).colors || Object.keys(COLORS);
    return COLORS[list.includes(this._config.color) ? this._config.color : list[0]] || COLORS.pearl_white;
  }

  _render() {
    const h = this._hass, c = this._config;
    this._device = c.device_id || findTeslaVehicle(h);
    this._map = detectEntities(h, this._device);
    // TeslaMate como fonte da informação (atualiza mais vezes); os comandos continuam a vir do carro escolhido
    const tm = c.teslamate_device_id;
    if (tm && tm !== this._device && integrationName(h, tm) === 'TeslaMate') {
      const m = detectEntities(h, tm);
      for (const k of Object.keys(m)) if (SLOTS[k].kind === 'info') this._map[k] = m[k];
    }
    this._pollLast();
    const dark = this._dark(), paint = this._paint(), bg = bgFor(paint, dark), r = this.$.root;
    r.classList.toggle('dark', dark); r.classList.toggle('light', !dark); r.classList.toggle('ro', this._readonly());
    r.classList.toggle('lk', !!this._lk());   // the values shown are the last known ones (see _lk)
    r.style.setProperty('--center', bg.center); r.style.setProperty('--mid', bg.mid); r.style.setProperty('--edge', bg.edge);
    this.$.stage.classList.toggle('vivid', !!bg.vivid);
    if (this._scene && !this._scene.failed) { this._scene.setTheme(dark); this._scene.setPaint(paint); this._scene.setInterior(c.interior === 'black' ? 'black' : 'white'); this._scene.setFloorVivid && this._scene.setFloorVivid(!dark && !!bg.vivid); }

    if (!this._device || !Object.keys(this._map).length) {
      if (this._structKey !== 'empty') { this._structKey = 'empty'; this._setNoMenu(false); this._infoOn = false; this._infoEls = []; this.$.info.innerHTML = ''; this._layout(); this.$.menu.innerHTML = `<div class="empty">${esc(this._t('no_car'))}</div>`; this._feedback(this.$.menu); }
      this.$.name.textContent = c.name || 'Tesla';
      return;
    }
    // reconstrói menu/atalhos só quando muda a estrutura
    const sk = JSON.stringify([this._device, this._map, c.menu, c.shortcuts, c.entities, lang(h, c.language), !!c.readonly, c.info, c.map, c.map_position]);
    const rebuilt = sk !== this._structKey;
    if (rebuilt) { this._structKey = sk; this._buildMenu(); this._buildShortcuts(); this._buildTags(); this._buildInfo(); }
    this._renderHeader();
    const footChanged = this._renderFoot();
    this._rows.forEach(r => r.update()); this._scs.forEach(s => s.update());
    this._tagEls.forEach(x => { x.update(); const p = x.el.querySelector('.pill'); x.pw = p ? p.offsetWidth * (this._ui || 1) : 0; x.ph = p ? p.offsetHeight * (this._ui || 1) : 0; });   // pw, ph: how big the label is on screen
    const infoChanged = this._renderInfo();
    if (rebuilt || footChanged || infoChanged) this._layout(); else this._renderMap();
    this._syncScene();
  }

  _syncScene() {
    if (!this._scene || this._scene.failed || !this._map) return;
    this._scene.maxFps = +this._config.fps > 0 ? Math.max(5, +this._config.fps) : 0;   // fps: optional frame limit (unlimited by default)
    this._scene.setPlate(this._config.plate, this._config.plate_country);            // plate: text of the licence plate; plate_country: letter in the EU band
    const { charging, plugged } = this._chargeInfo();
    const ro = (k, r) => this._ent(k) ? this._ok(k) : this._ok(r);   // TeslaMate: sem o comando, o sensor só de leitura
    const cl = ro('climate', 'ro_climate');
    const w = k => { const s = this._ok('tpms_warn_' + k); return !!(s && s.state === 'on'); };
    const RO = { frunk: 'ro_frunk', trunk: 'ro_trunk', charge_port: 'ro_port' };
    const op = k => { const x = RO[k] ? ro(k, RO[k]) : this._ok(k); return !!(x && (x.state === 'open' || x.state === 'on')); };
    const se = ro('sentry', 'ro_sentry');
    const LV = { off: 0, low: 1, medium: 2, med: 2, high: 3, '0': 0, '1': 1, '2': 2, '3': 3, 'heat low': 1, 'heat medium': 2, 'heat high': 3 }; // Heat …: Tesla Custom com bancos ventilados
    const lvl = k => { const x = this._ok(k); return x ? LV[String(x.state).toLowerCase()] || 0 : 0; };
    // ventilação: "Cool …" na mesma entidade (Tesla Custom) ou a entidade à parte ligada (Tessie/Teslemetry)
    const cool = k => { const x = this._ok(k), y = this._ok(k + '_cool'); return !!((x && /^cool /i.test(x.state)) || (y && String(y.state).toLowerCase() !== 'off')); };
    const sh = this._ok('steering_heat'), sl = this._ok('steering_level');
    const steerHeat = !!((sh && sh.state === 'on') || (sl && lvl('steering_level') > 0));
    this._scene.setCarState({ sentry: !!(se && se.state === 'on'), charging, plugged: !!plugged, climate: !!(cl && cl.state !== 'off'), tpmsWarn: { fl: w('fl'), fr: w('fr'), rl: w('rl'), rr: w('rr') },
      seatHeat: { fl: lvl('seat_fl'), fr: lvl('seat_fr'), rl: lvl('seat_rl'), rr: lvl('seat_rr') }, seatCool: { fl: cool('seat_fl'), fr: cool('seat_fr') }, steerHeat,
      open: { port: op('charge_port'), frunk: op('frunk'), trunk: op('trunk'), df: op('door_df'), dr: op('door_dr'), pf: op('door_pf'), pr: op('door_pr') } });
    // energia adicionada, escrita no chão: a carregar e enquanto o cabo estiver ligado (pedido do Diogo, 24/11/2026)
    const ea = this._num('energy_added');
    this._scene.setFloorText && this._scene.setFloorText(plugged && ea != null ? '+' + this._fmt(ea, 1) + ' ' + (this._unit('energy_added') || 'kWh') : '');
    // Carregador ao lado do carro (Diogo, 27/11/2026): Wall Connector nas cargas normais, Supercharger V4 nas rápidas.
    // charger: plugged (por omissão, só com o cabo ligado) · always (também o Wall Connector com o cabo enrolado, sem cabo) · off.
    // Luz vermelha do Wall Connector só com o sensor do próprio Wall Connector (entities: wall_connector).
    const cm = this._config.charger || 'plugged', fast = plugged && this._fastCharge(charging);
    const ws = this._ok('wall_connector'), err = !!(ws && /error|fault|falha/i.test(ws.state));
    this._scene.setWallConnector && this._scene.setWallConnector({
      show: cm === 'always' ? !fast : cm === 'off' ? false : !!plugged && !fast,
      connected: !!plugged && !fast,
      led: err ? 'error' : !plugged || fast ? 'standby' : charging ? 'charge' : 'blue',
    });
    this._scene.setSupercharger && this._scene.setSupercharger({ show: cm !== 'off' && fast });
  }

  // Carga rápida (corrente contínua, Supercharger)? 1) a integração diz (Teslemetry, Tesla Custom); 2) o tipo de carregador
  // ("Supercharger"/CCS → rápida; "ACSingleWireCAN" = Wall Connector → normal); 3) a carregar com o carregador do próprio
  // carro a 0 A (na carga rápida a energia não passa por ele); 4) potência acima de 22 kW.
  _fastCharge(charging) {
    const fp = this._ok('fast_charger'); if (fp) return fp.state === 'on';
    const cab = this._ok('cable'), a = (cab && cab.attributes) || {};
    if (a.fast_charger_present === true) return true;
    const ty = this._ok('charger_type'), type = String(ty ? ty.state : a.fast_charger_type || '');
    if (/supercharger|ccs|chademo|combo/i.test(type)) return true;
    if (/singlewirecan/i.test(type)) return false;
    if (!charging) return false;
    const pw = this._ok('charge_power'), u = this._unit('charge_power');
    let p = this._num('charge_power'); if (p != null && /^w$/i.test(u)) p /= 1000;
    const cur = this._num('charger_current') ?? (pw && pw.attributes.charger_amps_actual != null ? parseFloat(pw.attributes.charger_amps_actual) : null);
    if (cur != null && !isNaN(cur) && p != null && cur <= 1 && p > 3) return true;
    return p != null && p > 22;
  }

  _chargeInfo() {
    const cs = this._ok('charging'), cable = this._ok('cable');
    // Tesla Custom: não há sensor do estado da carga; vem no atributo charging_state do sensor do cabo
    const raw = cs ? cs.state : cable && cable.attributes.charging_state, st = raw ? String(raw).toLowerCase() : '';
    const charging = st === 'charging' || st === 'starting';
    const plugged = charging || (cable ? cable.state === 'on' : !!(st && st !== 'disconnected'));
    const mins = this._minsToFull();
    return { st, charging, plugged, complete: st === 'complete', mins, power: this._num('charge_power'), powerU: this._unit('charge_power') || 'kW' };
  }
  // Tessie/Teslemetry/Tesla Fleet dão a HORA de fim (data); outras integrações dão minutos ou horas.
  _minsToFull() {
    const s = this._ok('time_to_full'); if (!s) return null;
    const v = String(s.state).trim();
    if (s.attributes.device_class === 'timestamp' || /^\d{4}-\d{2}-\d{2}[T ]/.test(v)) {
      const t = Date.parse(v); return isNaN(t) ? null : Math.max(0, (t - Date.now()) / 60000);
    }
    let m = parseFloat(v); if (isNaN(m)) return null;
    if (/^h/.test(this._unit('time_to_full'))) m *= 60;
    return m;
  }
  _dur(m) { if (m == null) return ''; m = Math.round(m); const hh = Math.floor(m / 60), mm = m % 60; return hh ? `${hh} h ${String(mm).padStart(2, '0')} min` : `${mm} min`; }

  _renderHeader() {
    const $ = this.$, c = this._config;
    const dev = this._hass.devices && this._hass.devices[this._device];
    $.name.textContent = c.name || (dev && (dev.name_by_user || dev.name)) || 'Tesla';
    const b = this._num('battery'), rng = this._num('range'), ci = this._chargeInfo();
    $.fill.style.width = (b == null ? 0 : Math.max(4, Math.min(100, b))) + '%';
    $.pct.textContent = b == null ? '—' : this._fmt(b) + ' %';
    $.rng.textContent = rng == null ? '' : '· ' + this._fmt(rng) + ' ' + this._unit('range');
    $.batt.classList.toggle('charging', ci.charging); $.batt.classList.toggle('low', b != null && b <= 15 && !ci.charging);

    const bits = [];
    const sh = this._ok('shift'), shift = sh ? sh.state.toLowerCase() : '';
    const on = this._ok('online'), rs = this._ok('ro_state');   // ro_state: estado do TeslaMate (Asleep, Online, Driving…)
    if (/^[drn]$/.test(shift)) { const sp = this._num('speed'); bits.push(this._t('driving') + (sp != null ? ' · ' + this._fmt(sp) + ' ' + this._unit('speed') : '')); }
    else if (ci.charging) bits.push(this._t('charging_s') + (ci.mins != null ? ' · ' + this._dur(ci.mins) + ' ' + this._t('until') + ' ' + ((this._num('charge_limit') ?? this._num('ro_limit')) != null ? this._fmt(this._num('charge_limit') ?? this._num('ro_limit')) + ' %' : '100 %') : ''));
    else if (ci.complete && ci.plugged) bits.push(this._t('complete'));
    else if (ci.plugged) bits.push(this._t('plugged'));
    else if ((on && on.state === 'off') || (rs && /^asleep$/i.test(rs.state))) bits.push(this._t('asleep'));
    else if (rs && /^offline$/i.test(rs.state)) bits.push(this._t('offline'));
    else bits.push(this._t('parked'));
    // TeslaMate (só leitura, sem o cadeado no tejadilho): trancado no estado; destrancado vai para os avisos, a laranja
    const rl = !this._ent('lock') && this._ok('ro_locked');
    if (rl && rl.state === 'off') bits.push(this._t('locked'));
    const loc = this._ok('location');
    if (loc) bits.push(loc.state === 'home' ? this._t('home') : loc.state === 'not_home' ? this._t('away') : this._fs(loc));
    $.status.innerHTML = `<ha-icon icon="${ci.charging ? 'mdi:ev-station' : loc ? 'mdi:map-marker-outline' : 'mdi:car-outline'}"></ha-icon><span>${bits.map(esc).join(' <span class="dotsep">·</span> ')}</span>`;

    const ti = this._num('inside_temp'), to = this._num('outside_temp'), inTile = this._infoOn && this._infoSecs().includes('climate');   // the climate tile has both
    $.temps.innerHTML = inTile || (ti == null && to == null) ? '' : `<ha-icon icon="mdi:thermometer"></ha-icon><span>${[ti != null ? this._t('inside') + ' ' + this._fmt(ti) + '°' : '', to != null ? this._t('outside') + ' ' + this._fmt(to) + '°' : ''].filter(Boolean).join(' <span class="dotsep">·</span> ')}</span>`;

    const al = [];
    if (rl && rl.state === 'on') al.push(`<span class="alert"><ha-icon icon="mdi:lock-open-variant"></ha-icon>${esc(this._t('unlocked'))}</span>`);
    const doors = { df: 'seat_fl', pf: 'seat_fr', dr: 'seat_rl', pr: 'seat_rr' };
    let openDoors = 0; for (const k of Object.keys(doors)) { const s = this._ok('door_' + k); if (s && s.state === 'on') openDoors++; }
    const secs = this._infoOn ? this._infoSecs() : [];   // what the info panel already says is not repeated as a pill
    if (openDoors && !secs.includes('security')) al.push(`<span class="alert"><ha-icon icon="mdi:car-door"></ha-icon>${openDoors} ${esc(this._t(openDoors > 1 ? 'doors_open' : 'door_open'))}</span>`);
    for (const k of ['fl', 'fr', 'rl', 'rr']) { const s = this._ok('tpms_warn_' + k); if (s && s.state === 'on') { al.push(`<span class="alert"><ha-icon icon="mdi:car-tire-alert"></ha-icon>${esc(this._t('tyres'))}</span>`); break; } }
    const up = this._ok('update'); if (up && up.state === 'on' && !secs.includes('vehicle')) al.push(`<span class="alert info"><ha-icon icon="mdi:update"></ha-icon>${esc(this._t('update'))}</span>`);
    $.alerts.innerHTML = al.join('');
  }

  _renderFoot() {
    const $ = this.$;
    const od = this._num('odometer'), inPanel = this._infoOn && this._infoSecs().includes('vehicle');   // the info panel has its own odometer row
    $.odo.innerHTML = od == null || inPanel ? '' : `<span class="cap">${esc(this._t('odometer'))}</span><span class="v">${this._fmt(od)} ${esc(this._unit('odometer'))}</span>`;
    const tp = k => this._num('tpms_' + k);
    if (['fl', 'fr', 'rl', 'rr'].every(k => tp(k) == null)) $.tyres.innerHTML = '';   // no tyre sensors (or no values yet): no tyre diagram
    else {
      const u = this._unit('tpms_fl'), d = /psi/i.test(u) ? 0 : 1;
      const v = k => { const n = tp(k); const w = this._ok('tpms_warn_' + k); return `<span class="${w && w.state === 'on' ? 'w' : ''}">${n == null ? '—' : this._fmt(n, d)}</span>`; };
      $.tyres.innerHTML = `<span class="cap">${esc(this._t('tyres'))} · ${esc(u)}</span><div class="tv">${v('fl')}${TYRE_SVG}${v('fr')}${v('rl')}${v('rr')}</div>`;
    }
    // read-only with nothing left in the footer: it gives its height back to the car (true = the layout has to be redone)
    const empty = !$.odo.innerHTML && !$.tyres.innerHTML && !(this._scs && this._scs.length), was = $.foot.classList.contains('empty');
    $.foot.classList.toggle('empty', empty);
    return empty !== was;
  }

  // ---------- info panel (read-only) ----------
  // info: [security, charging, climate, vehicle] in any order; false or [] = no panel. Only in read-only mode.
  _infoSecs() {
    if (!this._readonly()) return [];
    const i = this._config.info;
    if (i === false) return [];
    return (Array.isArray(i) ? i : INFO_SECTIONS).filter((s, n, a) => INFO_SECTIONS.includes(s) && a.indexOf(s) === n);
  }
  _buildInfo() {
    const el = this.$.info, secs = this._infoSecs(); el.innerHTML = ''; this._infoEls = []; this.$.vls.innerHTML = '';
    for (const s of secs) {
      // vehicle: lines under the header; the others: sections over the stage (tablet) or under it (phone)
      if (INFO_HEADER.includes(s)) { this._infoEls.push({ s, el: this.$.vls, body: this.$.vls, html: null }); continue; }
      const d = document.createElement('section'); d.className = 'isec isec-' + s; d.setAttribute('aria-label', this._t(INFO_TITLES[s]));
      el.appendChild(d); this._infoEls.push({ s, el: d, body: d, html: null });
    }
    this._infoOn = secs.length > 0;
    this._mapCard = null;
    if (this._infoOn) {
      const mc = this._mapCard = document.createElement('div'); mc.className = 'mapcard'; mc.hidden = true; el.appendChild(mc);   // the phone's map
      const cr = document.createElement('div'); cr.className = 'credit'; cr.innerHTML = this._creditHtml(' · '); el.appendChild(cr);
    }
  }
  // true = something appeared, went away or changed its size (the layout has to be redone: the car, the labels and the map move)
  _renderInfo() {
    if (!this._infoOn) return false;
    if (this._infoEls.some(x => x.s === 'drive')) this._tripStats.poll(this._hass, { odo: this._ent('odometer'), range: this._ent('range'), battery: this._ent('battery'), charging: this._ent('charging') }, this._cap(), () => { if (this._built && this._hass) this._render(); });
    if (this._infoEls.some(x => x.s === 'charging')) this._stats.poll(this._hass, this._ent('energy_added'), () => { if (this._built && this._hass) this._render(); });
    const size = () => this._infoEls.map(x => x.el.offsetWidth + 'x' + x.el.offsetHeight).join() + '|' + this.$.hdr.offsetHeight;
    let changed = false, touched = false;
    const s0 = size();
    for (const x of this._infoEls) {
      const html = infoHtml(this, x.s);
      if (html === x.html) continue;
      if (!html !== !x.html) changed = true;
      touched = true; x.html = html; x.body.innerHTML = html; x.el.hidden = !html;
    }
    return changed || (touched && size() !== s0);
  }
  _chargeStats() { return this._stats.data; }
  _tripData() { return this._tripStats.data; }
  // usable battery in kWh, for the consumption estimate: battery_kwh, else a typical figure (Model Y Standard about 60)
  _cap() { const c = this._config, n = +c.battery_kwh; return n > 10 && n < 250 ? n : /standard/.test(c.car_model || '') ? 60 : 75; }

  // ---------- etiquetas 3D ----------
  _buildTags() {
    const box = this.$.tags; box.innerHTML = ''; this._tagEls = [];
    const ro = this._readonly();
    const add = (anchor, key, opts) => {
      if (!this._ent(key)) return;
      const el = document.createElement('div'); el.className = 'tag' + (opts.round ? ' round' : ''); el.style.setProperty('--h', (opts.h || 34) + 'px');
      // read-only: a plain label, not a button (nothing to press, nothing to focus)
      const pill = ro ? 'div' : 'button';
      el.innerHTML = `<span class="stem"></span><span class="dot"></span><${pill} class="pill"><ha-icon></ha-icon>${opts.round ? '' : '<span class="t"><b></b><small></small></span>'}</${pill}>`;
      if (!ro) el.querySelector('.pill').onclick = () => this._act(key);
      box.appendChild(el);
      // h: height of the stem; hc: the shorter one used when the info strip leaves less room above the car
      const x = { el, anchor, h: opts.h || 34, hc: opts.hc || Math.round((opts.h || 34) * .65), update: () => opts.update(el, this._st(key)) };
      this._tagEls.push(x); return x;
    };
    // read-only: the lock says "Locked"/"Unlocked" in words (as a button it is just the padlock)
    add('lock', 'lock', { round: !ro, h: 30, hc: 22, update: (el, s) => {
      const known = !!s && !BAD.has(s.state), locked = known && s.state === 'locked';
      el.querySelector('ha-icon').setAttribute('icon', locked || !known ? 'mdi:lock' : 'mdi:lock-open-variant');
      el.classList.toggle('warn', known && !locked);
      const txt = known ? this._t(locked ? 'locked' : 'unlocked') : '';
      el.querySelector('.pill').setAttribute('aria-label', this._t('lock') + (txt ? ': ' + txt : ''));
      const b = el.querySelector('b'); if (b) { b.textContent = this._t('i_lock'); el.querySelector('small').textContent = txt; }
    } });
    const cover = (k, label, icon) => (el, s) => {
      const open = s && s.state === 'open', known = !!s && !BAD.has(s.state);
      el.querySelector('ha-icon').setAttribute('icon', icon);
      el.querySelector('b').textContent = this._t(label);
      el.querySelector('small').textContent = known ? this._t(open ? 'open' : 'closed') : '';   // the state, not the action ("Open" read as "is open"); nothing when unknown
      el.classList.toggle('warn', open);
    };
    add('frunk', 'frunk', { h: 46, hc: 30, update: cover('frunk', 'frunk', 'mdi:car-select') });
    add('trunk', 'trunk', { h: 112, hc: 48, update: cover('trunk', 'trunk', 'mdi:car-back') });
    const portKey = this._ent('charge_port') ? 'charge_port' : (this._ent('charging') ? 'charging' : null);
    if (portKey) add('port', portKey, { h: 40, hc: 28, update: (el) => {
      const ci = this._chargeInfo();
      el.querySelector('ha-icon').setAttribute('icon', ci.charging ? 'mdi:lightning-bolt' : ci.plugged ? 'mdi:ev-plug-type2' : 'mdi:ev-plug-type2');
      el.classList.toggle('charging', ci.charging); el.classList.toggle('plugged', ci.plugged && !ci.charging);
      const pp = this._ok('charge_port'), rp = !this._ent('charge_port') && this._ok('ro_port');
      el.classList.toggle('warn', !ci.charging && !ci.plugged && ((!!pp && pp.state === 'open') || (!!rp && rp.state === 'on')));
      const b = el.querySelector('b'), sm = el.querySelector('small');
      if (ci.charging) {
        b.textContent = (ci.power != null ? this._fmt(ci.power, ci.power < 10 ? 1 : 0) + ' ' + ci.powerU : this._t('charging_s'));
        sm.textContent = '';   // só a potência: o tempo que falta já está no cabeçalho
      } else if (ci.plugged) { b.textContent = this._t(ci.complete ? 'complete' : 'plugged'); sm.textContent = this._t('charge_port'); }
      else if (this._ent('charge_port')) { const p = this._ok('charge_port'); b.textContent = this._t('charge_port'); sm.textContent = p ? this._t(p.state === 'open' ? 'open' : 'closed') : ''; }   // unknown: no state rather than "closed"
      else { const p = this._ok('ro_port'); b.textContent = this._t('charge_port'); sm.textContent = p ? this._t(p.state === 'on' ? 'open' : 'closed') : ''; }   // só leitura (TeslaMate): diz como está, não oferece abrir
    } });
  }
  _placeTags() {
    if (!this._tagEls || !this._scene) return;
    const quiet = this._quietTags, W = this.$.stage.clientWidth;
    for (const x of this._tagEls) {
      const p = this._scene.project(x.anchor);
      if (!p) { x.el.classList.add('hide'); continue; }
      // quiet: only what needs a look (open, unlocked, plugged in, charging); the rest is in the info panel anyway
      x.el.classList.toggle('hide', !p.visible || (quiet && !/(^| )(warn|charging|plugged)( |$)/.test(x.el.className)));
      x.el.style.transform = `translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px)`;
      // a label never leaves the card: near an edge it slides sideways over its stem
      const half = (x.pw || 0) / 2, dx = half ? Math.round(Math.max(8 + half - p.x, Math.min(0, W - 8 - half - p.x))) : 0;
      if (dx !== x.dx) { x.dx = dx; x.el.style.setProperty('--dx', dx + 'px'); }
      // nor at the top: with a tall panel under the car the stem gets shorter instead; the same under the shield
      // (a long warning wraps to two lines and would hide the label of the trunk)
      const d = this._dash, under = d && d.left < 1e9 && p.x + dx + half > d.left - 8, lim = under ? d.top - 4 : 6;
      const hb = x.hb || x.h, top = p.y - hb - (x.ph || 0), hs = top < lim ? Math.max(8, Math.round(hb + top - lim)) : hb;
      if (hs !== x.hs) { x.hs = hs; x.el.style.setProperty('--h', hs + 'px'); }
    }
  }

  // ---------- atalhos ----------
  _shortcutKeys() {
    if (this._readonly()) return [];
    return (this._config.shortcuts || DEFAULT_SHORTCUTS).filter(k => this._ent(k) && SLOTS[k] && SLOTS[k].kind === 'action' && !TAG_KEYS.includes(k)).slice(0, 6);
  }
  _buildShortcuts() {
    const box = this.$.shortcuts; box.innerHTML = ''; this._scs = [];
    const list = this._shortcutKeys();
    for (const k of list) {
      const el = document.createElement('button'); el.className = 'sc';
      el.innerHTML = `<span class="c"><ha-icon icon="${SLOTS[k].icon}"></ha-icon></span><span class="l"></span>`;
      el.onclick = () => this._act(k);
      box.appendChild(el);
      this._scs.push({ update: () => {
        const s = this._st(k);
        el.classList.toggle('on', this._isOn(k, s));
        el.classList.toggle('busy', this._busy.has(k));
        let label = ['climate', 'windows'].includes(k) ? this._t('sc_' + k) : this._t(k);
        if (k === 'climate' && s && s.state !== 'off' && s.attributes.temperature != null) label = this._fmt(s.attributes.temperature, 1) + '°';
        if (k === 'lock') { label = this._t(s && s.state === 'locked' ? 'locked' : 'unlocked'); el.querySelector('ha-icon').setAttribute('icon', s && s.state === 'locked' ? 'mdi:lock' : 'mdi:lock-open-variant'); }
        el.querySelector('.l').textContent = label; el.setAttribute('aria-label', this._t(k));
      } });
    }
  }
  _isOn(k, s) {
    if (!s) return false; const d = SLOTS[k].d;
    if (d === 'switch') return s.state === 'on';
    if (d === 'climate') return s.state !== 'off' && !BAD.has(s.state);
    if (d === 'cover') return s.state === 'open';
    if (d === 'lock') return s.state === 'unlocked';
    return false;
  }

  // ---------- menu ----------
  // cada comando aparece num só sítio: carro 3D > atalhos > menu
  // (a climatização nos atalhos deixa no menu só a temperatura)
  _menuKeys() {
    if (this._readonly()) return [];
    const c = this._config, sc = this._shortcutKeys();
    const base = Array.isArray(c.menu) ? c.menu.filter(k => SLOTS[k] && this._ent(k)) : Object.keys(SLOTS).filter(k => SLOTS[k].kind === 'action' && this._ent(k) && !this._hiddenByDefault(k));
    return base.filter(k => !TAG_KEYS.includes(k) && (k === 'climate' || !sc.includes(k)));
  }
  _buildMenu() {
    const menu = this.$.menu; this._rows = [];
    const keys = this._menuKeys();
    this._setNoMenu(!keys.length);
    const title = this._t('menu_title');
    menu.innerHTML = `<span class="grab"></span><div class="mh"><h2>${esc(title)}</h2><button class="x" aria-label="${esc(this._t('close'))}"><ha-icon icon="mdi:close"></ha-icon></button></div>`;
    menu.querySelector('.x').onclick = () => this._menu(false);
    this.shadowRoot.querySelector('.menubtn span').textContent = title;
    for (const sec of SECTIONS) {
      const ks = keys.filter(k => SLOTS[k].sec === sec);
      if (!ks.length) continue;
      const wrap = document.createElement('div'); wrap.className = 'sec sec-' + sec;
      wrap.innerHTML = `<div class="st">${esc(this._t('sec_' + sec))}</div><div class="grp"></div>`;
      const grp = wrap.querySelector('.grp');
      ks.forEach(k => this._rows.push(this._row(grp, k)));
      menu.appendChild(wrap);
    }
    this._feedback(menu);
    const cr = document.createElement('div'); cr.className = 'credit';
    cr.innerHTML = this._creditHtml('<br>');
    menu.appendChild(cr);
  }
  _creditHtml(sep) {
    const mc = modelInfo(this._config.car_model).credit;
    return `Garage for Tesla ${VERSION} · ${esc(this._t('not_affiliated'))}${sep}${esc(this._t('model_credit'))}: <a href="${esc(mc.url)}" target="_blank" rel="noopener">“${esc(mc.title)}”</a> · ${esc(mc.author)} · <a href="${esc(mc.licenseUrl)}" target="_blank" rel="noopener">${esc(mc.license)}</a>${mc.changed ? ' · ' + esc(this._t('model_changed')) : ''}${this._mapOn() ? ` · ${esc(this._t('map_credit'))}: <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap</a>` : ''}`;
  }

  // sugestões e problemas: duas ligações no fim do menu, que abrem um formulário no GitHub
  _feedback(menu) {
    if (this._config.feedback === false) return;
    const h = this._hass, el = document.createElement('div'); el.className = 'fb';
    const plats = [...new Set(Object.keys(SLOTS).map(k => this._ent(k)).map(id => id && h.entities && h.entities[id] && h.entities[id].platform).filter(Boolean))];
    const d = { version: VERSION, model: modelInfo(this._config.car_model).name, integration: plats.join(', '), ha: h.config && h.config.version, client: client() };
    el.innerHTML = [['idea', 'mdi:lightbulb-outline'], ['bug', 'mdi:bug-outline']].map(([k, i]) => `<a data-fb="${k}" href="${esc(feedbackUrl(k, d))}" target="_blank" rel="noopener"><ha-icon icon="${i}"></ha-icon>${esc(this._t('fb_' + k))}</a>`).join('');
    menu.appendChild(el);
  }

  _row(grp, k) {
    const S = SLOTS[k], row = document.createElement('div'); row.className = 'row';
    const tempOnly = k === 'climate' && this._shortcutKeys().includes('climate');
    row.innerHTML = `<span class="ic"><ha-icon icon="${tempOnly ? 'mdi:thermometer' : (S.icon || 'mdi:car')}"></ha-icon></span><div class="top"><div class="tt"><b>${esc(this._t(tempOnly ? 'temp' : k))}</b><small></small></div></div>`;
    grp.appendChild(row);
    const top = row.querySelector('.top'), small = row.querySelector('small');
    const id = () => this._ent(k);
    let update = () => { };
    if (['switch', 'lock'].includes(S.d) || S.d === 'climate') {
      const sw = document.createElement('button'); sw.className = 'sw'; sw.setAttribute('role', 'switch'); if (!tempOnly) top.appendChild(sw);
      sw.onclick = () => this._act(k);
      let stp;
      if (S.d === 'climate') {
        stp = document.createElement('div'); stp.className = 'stp';
        stp.innerHTML = `<button class="m" aria-label="−">−</button><span class="v"></span><button class="p" aria-label="+">+</button>`;
        top.appendChild(stp);   // −/+ na mesma linha do título, à direita (como os interruptores)
        const step = d => { const s = this._st(k); if (!s) return; const a = s.attributes, cur = parseFloat(this._pendTemp != null ? this._pendTemp : a.temperature) || 21;
          const st = a.target_temp_step || .5, v = Math.min(a.max_temp || 28, Math.max(a.min_temp || 15, Math.round((cur + d * st) / st) * st));
          this._pendTemp = v; stp.querySelector('.v').textContent = this._fmt(v, 1) + '°';
          clearTimeout(this._tempT); this._tempT = setTimeout(() => { this._call('climate', 'set_temperature', { entity_id: id(), temperature: v }, k); this._pendTemp = null; }, 700); };
        stp.querySelector('.m').onclick = () => step(-1); stp.querySelector('.p').onclick = () => step(1);
      }
      update = () => {
        const s = this._st(k), on = S.d === 'lock' ? s && s.state === 'locked' : this._isOn(k, s);
        sw.classList.toggle('on', !!on); row.classList.toggle('on', !!on && !tempOnly); sw.classList.toggle('busy', this._busy.has(k)); sw.setAttribute('aria-checked', on ? 'true' : 'false');
        row.classList.toggle('off-line', !s || BAD.has(s.state));
        if (S.d === 'lock') small.textContent = this._t(on ? 'locked' : 'unlocked');
        else if (S.d === 'climate') { small.style.display = 'none'; /* a temperatura de dentro já está no cabeçalho */ if (stp && this._pendTemp == null && s) stp.querySelector('.v').textContent = s.attributes.temperature != null ? this._fmt(s.attributes.temperature, 1) + '°' : '—'; }
        else small.style.display = 'none';   // o interruptor já mostra se está ligado
      };
    } else if (S.d === 'cover' || S.d === 'button') {
      const b = document.createElement('button'); b.className = 'cta'; top.appendChild(b);
      b.onclick = () => this._act(k);
      update = () => {
        const s = this._st(k); b.classList.toggle('busy', this._busy.has(k));
        row.classList.toggle('off-line', !s || BAD.has(s.state) && S.d !== 'button');
        if (S.d === 'button') { b.textContent = this._t('press'); small.textContent = ''; small.style.display = 'none'; return; }
        const open = s && s.state === 'open';
        small.textContent = k === 'windows' ? (open ? this._t('vented') : this._t('closed')) : (open ? this._t('open') : this._t('closed'));
        b.textContent = open ? this._t('s_close') : (k === 'windows' ? this._t('s_vent') : this._t('s_open'));
      };
    } else if (S.d === 'select') {
      const seg = document.createElement('div'); seg.className = 'seg'; row.appendChild(seg); small.style.display = 'none';
      let opts = null, last = null, picking = false;
      // ventilação: ou vem na mesma entidade (Tesla Custom: "Heat Low"/"Cool Low"…) ou numa entidade à parte (Tessie/Teslemetry: seat_fl_cool)
      const ic = row.querySelector('.ic'), isCool = v => /^cool /i.test(v), isHeat = v => /^heat /i.test(v);
      const coolKey = { seat_fl: 'seat_fl_cool', seat_fr: 'seat_fr_cool' }[k], cool = () => coolKey ? this._ok(coolKey) : null;
      const isOn = x => !!x && !BAD.has(x.state) && String(x.state).toLowerCase() !== 'off';
      const mode = () => this._seatMode[k] || 'heat';
      const draw = s => {
        const all = s.attributes.options || [], joint = all.some(isCool), c = cool(), vent = joint || !!c;
        ic.classList.toggle('pick', vent); ic.setAttribute('role', vent ? 'button' : ''); ic.setAttribute('aria-label', vent ? this._t('seat_mode') : '');
        if (vent) ic.querySelector('ha-icon').setAttribute('icon', mode() === 'cool' ? 'mdi:car-seat-cooler' : 'mdi:car-seat-heater');
        seg.innerHTML = '';
        if (vent && picking) {   // escolha do modo: o banco fica com o ícone escolhido
          for (const [m, icn] of [['heat', 'mdi:car-seat-heater'], ['cool', 'mdi:car-seat-cooler']]) {
            const b = document.createElement('button'); b.className = 'mode' + (mode() === m ? ' on' : '');
            b.innerHTML = `<ha-icon icon="${icn}"></ha-icon>${esc(this._t('seat_' + m))}`;
            b.onclick = () => { this._seatMode[k] = m; picking = false; opts = null; update(); };
            seg.appendChild(b);
          }
          return;
        }
        const ek = !joint && c && mode() === 'cool' ? coolKey : k;   // entidade a que os botões falam
        const src = ek === k ? all : c.attributes.options || [];
        const o = joint ? src.filter(v => mode() === 'cool' ? !isHeat(v) : !isCool(v)) : src.slice();
        o.sort((a, b) => (/^auto$/i.test(a) ? 1 : 0) - (/^auto$/i.test(b) ? 1 : 0));   // "Auto" sempre no fim
        o.forEach((op, i) => {
          const b = document.createElement('button'); b.dataset.v = op; b.dataset.k = ek; b.textContent = this._segLabel(op, i, o);
          b.onclick = () => {
            this._call('select', 'select_option', { entity_id: this._ent(ek), option: op }, k);
            // entidades à parte: ligar uma desliga a outra (o banco não aquece e ventila ao mesmo tempo)
            const other = c && !joint ? (ek === k ? coolKey : k) : null, os = other && this._ok(other);
            if (String(op).toLowerCase() !== 'off' && isOn(os)) this._call('select', 'select_option', { entity_id: this._ent(other), option: (os.attributes.options || []).find(v => /^off$/i.test(v)) || 'off' }, k);
          };
          seg.appendChild(b);
        });
      };
      ic.onclick = () => { if (!ic.classList.contains('pick')) return; picking = !picking; opts = null; update(); };
      update = () => {
        const s = this._st(k); if (!s) return;
        const c = cool(), now = JSON.stringify([s.state, c && c.state]);
        if (now !== last) {   // segue o que o carro está a fazer
          last = now;
          if (isCool(s.state) || isOn(c)) this._seatMode[k] = 'cool'; else if (isHeat(s.state) || (c && isOn(s))) this._seatMode[k] = 'heat';
          opts = null;
        }
        const key = JSON.stringify([s.attributes.options, c && c.attributes.options, mode(), picking]);
        if (key !== opts) { opts = key; draw(s); }
        seg.querySelectorAll('button[data-v]').forEach(b => { const x = this._ok(b.dataset.k); b.classList.toggle('on', !!x && b.dataset.v === x.state); });
      };
    } else if (S.d === 'number') {
      const val = document.createElement('span'); val.className = 'val'; top.appendChild(val); small.style.display = 'none';
      const sl = document.createElement('div'); sl.className = 'sl'; sl.innerHTML = '<input type="range">'; row.appendChild(sl);
      const inp = sl.querySelector('input'); let drag = false;
      const paint = () => { const p = (inp.value - inp.min) / ((inp.max - inp.min) || 1) * 100; inp.style.setProperty('--p', p + '%'); val.textContent = this._fmt(+inp.value) + ' ' + this._unit(k); };
      inp.oninput = () => { drag = true; paint(); };
      inp.onchange = () => { drag = false; this._call('number', 'set_value', { entity_id: id(), value: +inp.value }, k); };
      update = () => {
        const s = this._st(k); if (!s || drag) return; const a = s.attributes;
        inp.min = a.min != null ? a.min : 0; inp.max = a.max != null ? a.max : 100; inp.step = a.step || 1;
        if (!BAD.has(s.state)) inp.value = s.state; paint();
      };
    }
    return { update };
  }
  // o nível do volante só fica escondido quando há o interruptor (na Tesla Custom os carros mais novos só têm o nível)
  _hiddenByDefault(k) { return HIDDEN_BY_DEFAULT.includes(k) && !(k === 'steering_level' && !this._ent('steering_heat')); }
  _segLabel(op, i, all) {
    const o = String(op).toLowerCase().replace(/^(heat|cool) /, '');   // Tesla Custom: "Heat Low", "Cool High"…
    if (o === 'off') return this._t('off_short');
    // só dois níveis (volante: Low/High) → 1 e 2
    const two = all && !all.some(v => /medium$/i.test(String(v)));
    const m = { low: '1', medium: '2', high: two ? '2' : '3', '1': '1', '2': '2', '3': '3', auto: 'Auto' };
    return m[o] || String(op);
  }

  // ---------- comandos ----------
  _act(k) {
    if (this._readonly()) return;
    const S = SLOTS[k], s = this._st(k), id = this._ent(k); if (!S || !id) return;
    const run = () => {
      switch (S.d) {
        case 'lock': { const locked = s && s.state === 'locked'; this._call('lock', locked ? 'unlock' : 'lock', { entity_id: id }, k); this._scene && this._scene.fx('lock'); break; }
        case 'switch': this._call('switch', s && s.state === 'on' ? 'turn_off' : 'turn_on', { entity_id: id }, k); break;
        case 'climate': this._climate(s, id, k); break;
        case 'cover': {
          const open = s && s.state === 'open', f = s && s.attributes.supported_features;
          // frunk (todas as integrações) e bagageira sem porta elétrica (Tesla Custom) só abrem: fecham-se à mão
          if (open && f != null && !(+f & 2)) { this._toast(this._t(k === 'frunk' ? 'm_frunk' : k === 'trunk' ? 'hand_trunk' : 'failed')); break; } // 2 = CLOSE
          this._call('cover', open ? 'close_cover' : 'open_cover', { entity_id: id }, k); break;
        }
        case 'button': this._call('button', 'press', { entity_id: id }, k);
          if (k === 'flash') this._scene && this._scene.fx('flash'); if (k === 'honk') this._scene && this._scene.fx('honk'); break;
        default: break;
      }
    };
    // pede confirmação para o que abre/destranca o carro
    let ask = null;
    if (k === 'lock' && s && s.state === 'locked') ask = { t: 'c_lock', m: 'm_lock', v: 'v_unlock', i: 'mdi:lock-open-variant' };
    else if ((k === 'frunk' || k === 'trunk') && !(s && s.state === 'open')) ask = { t: 'c_' + k, m: 'm_' + k, v: 'v_open', i: S.icon };
    else if (k === 'valet') ask = { t: 'c_valet', m: '', v: 'v_ok', i: S.icon };
    else if (k === 'keyless') ask = { t: 'c_keyless', m: '', v: 'v_enable', i: S.icon };
    if (ask && this._config.confirm !== false) this._confirm(ask, run); else run();
  }
  // liga/desliga o AC: turn_on/turn_off quando a entidade os aceita (Tessie, Teslemetry, Tesla Fleet);
  // senão set_hvac_mode, o único que a Tesla Custom Integration aceita (issue #1)
  async _climate(s, id, k) {
    if (this._readonly()) return;
    const on = !!s && s.state !== 'off', a = (s && s.attributes) || {}, f = +a.supported_features || 0;
    const modes = a.hvac_modes || [];
    const mode = ['heat_cool', 'auto', 'cool', 'heat'].find(m => modes.includes(m)) || modes.find(m => m !== 'off') || 'heat_cool';
    // o botão muda logo e mantém o pedido até 12 min (pouco mais que um ciclo de leitura da Tesla Custom) ou até o HA confirmar
    this._optim[k] = { on: !on, state: on ? 'off' : mode, until: Date.now() + 12 * 60000 };
    const ok = f & (on ? 256 : 128) // 128 = TURN_ON, 256 = TURN_OFF
      ? await this._call('climate', on ? 'turn_off' : 'turn_on', { entity_id: id }, k)
      : await this._call('climate', 'set_hvac_mode', { entity_id: id, hvac_mode: on ? 'off' : mode }, k);
    if (!ok) { delete this._optim[k]; this._render(); } // o comando falhou: volta ao estado anterior
  }
  // The only place where the card calls a Home Assistant service. Read-only stops here, whatever the caller was,
  // with one exception: the refresh button may ask Home Assistant to poll the car (see _refreshTarget).
  async _call(domain, service, data, key) {
    const refresh = domain === 'homeassistant' && service === 'update_entity' && !!data && !!data.entity_id && data.entity_id === this._refreshTarget();
    if (this._readonly() && !refresh) return false;
    if (key) { this._busy.add(key); this._render(); }
    try { await this._hass.callService(domain, service, data); return true; }
    catch (e) { this._toast(this._t('failed') + (e && e.message ? ': ' + e.message : '')); return false; }
    finally { if (key) { this._busy.delete(key); this._render(); } }
  }
  // Refresh: Home Assistant polls the car once more, as it does by itself every 10 minutes, and the card reads the
  // history again. Only for integrations whose poll cannot wake the car (Home Assistant's own code, checked for 2026.12):
  //   tesla_fleet: a free call asks whether the car is online; vehicle data are fetched only then (asleep stays asleep)
  //   tessie:      Tessie's cached state (use_cache=True), Tessie itself never wakes the car for it
  // Other integrations get no button. The target is one entity of the car's vehicle-data coordinator.
  _refreshTarget() {
    if (this._config.refresh === false || !this._hass) return null;
    for (const k of ['battery', 'online', 'odometer']) {
      const id = this._ent(k), e = id && this._hass.entities && this._hass.entities[id];
      if (e && REFRESH_PLATFORMS.includes(e.platform)) return id;
    }
    return null;
  }
  async _refresh() {
    const id = this._refreshTarget(); if (!id || this._refreshing) return;
    if (Date.now() - (this._refreshAt || 0) < REFRESH_PAUSE) { this._toast(this._t('i_refresh_wait')); return; }
    this._refreshAt = Date.now(); this._refreshing = true; this._render();
    const ok = await this._call('homeassistant', 'update_entity', { entity_id: id });
    this._stats._at = 0; this._tripStats._at = 0;   // charged today and the drives: read again with what just came in
    this._refreshing = false; this._render();
    if (ok) { const on = this._ok('online'); this._toast(this._t(this._noData() ? 'i_refresh_nodata' : on && on.state !== 'on' ? 'i_refresh_asleep' : 'i_refreshed')); }
  }
  _confirm(a, fn) {
    if (this._readonly()) return;
    const sc = this.$.scrim, msg = a.m ? this._t(a.m) : '';
    sc.querySelector('b').textContent = this._t(a.t); sc.querySelector('p').textContent = msg; sc.querySelector('p').style.display = msg ? '' : 'none';
    sc.querySelector('.sic ha-icon').setAttribute('icon', a.i || 'mdi:help');
    sc.querySelector('.no').textContent = this._t('cancel'); sc.querySelector('.yes').textContent = this._t(a.v);
    this._pending = fn; sc.classList.add('show');
  }
  _closeConfirm(ok) { const fn = this._pending; this._pending = null; this.$.scrim.classList.remove('show'); if (ok && fn) fn(); }
  _menu(open) { this.$.root.classList.toggle('menu-open', !!open); }
  _toast(msg) { const el = this.$.toast; el.textContent = msg; el.classList.add('show'); clearTimeout(this._toastT); this._toastT = setTimeout(() => el.classList.remove('show'), 2800); }
}

if (!customElements.get(TAG)) customElements.define(TAG, GarageForTeslaCard);
window.customCards = window.customCards || [];
if (!window.customCards.some(c => c.type === TAG)) {
  window.customCards.push({ type: TAG, name: 'Garage for Tesla RO', description: '3D dashboard for your Tesla with a read-only mode and an info panel (fork of Garage for Tesla).', preview: false, documentationURL: REPO });
}
console.info(`%c GARAGE FOR TESLA RO %c ${VERSION} `, 'background:#111;color:#fff;border-radius:4px 0 0 4px;padding:2px 6px', 'background:#e31937;color:#fff;border-radius:0 4px 4px 0;padding:2px 6px');
