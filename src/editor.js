import { SLOTS, COLORS, MODELS, DEFAULT_SHORTCUTS, HIDDEN_BY_DEFAULT, TAG_KEYS, detectEntities, findTeslaVehicle, integrationName, isTeslaMate } from './slots.js';
import { t } from './i18n.js';
import { INFO_SECTIONS, INFO_TITLES } from './info.js';

class GarageForTeslaCardEditor extends HTMLElement {
  setConfig(config) { this._config = Object.assign({}, config); this._render(); }
  set hass(h) { this._hass = h; this._render(); }

  // texts follow the card's own "language" option, like the card
  _tr(k) { return t(this._hass, k, this._config.language); }

  _schema() {
    const h = this._hass, dev = this._config.device_id || findTeslaVehicle(h);
    const found = detectEntities(h, dev);
    const actions = Object.keys(SLOTS).filter(k => SLOTS[k].kind === 'action' && found[k] && !TAG_KEYS.includes(k));
    const sc = this._config.shortcuts || DEFAULT_SHORTCUTS;
    const opt = k => ({ value: k, label: this._tr(k) });
    const ro = !!this._config.readonly, info = this._config.info;
    const infoOn = ro && info !== false && !(Array.isArray(info) && !info.length);   // with the info panel the map has its fixed place (map_position applies only without it)
    return [
      { name: 'device_id', selector: { device: { filter: { manufacturer: 'Tesla' } } } },
      // só aparece quando há um carro do TeslaMate no HA e o carro escolhido não é ele
      ...(this._tmDevices(h).length && !isTeslaMate(h, dev) ? [{ name: 'teslamate_device_id', selector: { device: { filter: { integration: 'mqtt', manufacturer: 'Tesla' } } } }] : []),
      { name: 'name', selector: { text: {} } },
      { name: 'car_model', selector: { select: { mode: 'dropdown', options: Object.entries(MODELS).map(([k, m]) => ({ value: k, label: m.name })) } } },
      { type: 'grid', name: '', schema: [
        { name: 'color', selector: { select: { mode: 'dropdown', options: ((MODELS[this._config.car_model] || MODELS.model3_highland).colors || Object.keys(COLORS)).map(k => ({ value: k, label: this._tr(k) })) } } },
        { name: 'interior', selector: { select: { mode: 'dropdown', options: [{ value: 'white', label: this._tr('int_white') }, { value: 'black', label: this._tr('int_black') }] } } },
        { name: 'theme', selector: { select: { mode: 'dropdown', options: [{ value: 'auto', label: this._tr('ed_auto') }, { value: 'light', label: this._tr('ed_light') }, { value: 'dark', label: this._tr('ed_dark') }] } } },
      ] },
      { type: 'grid', name: '', schema: [{ name: 'plate', selector: { text: {} } }, { name: 'plate_country', selector: { text: {} } }] },
      { name: 'charger', selector: { select: { mode: 'dropdown', options: ['plugged', 'always', 'off'].map(k => ({ value: k, label: this._tr('wc_' + k) })) } } },
      { name: 'readonly', selector: { boolean: {} } },
      // read-only: no shortcuts and no menu to choose; instead, which sections the info panel shows (where it goes follows from the width)
      ...(ro ? [
        { name: 'info', selector: { select: { multiple: true, mode: 'list', options: INFO_SECTIONS.map(s => ({ value: s, label: this._tr(INFO_TITLES[s]) })) } } },
        { name: 'release_notes', selector: { boolean: {} } },
        { name: 'refresh', selector: { boolean: {} } },
        { name: 'last_known', selector: { boolean: {} } },
        { name: 'tags', selector: { select: { mode: 'dropdown', options: ['auto', 'always', 'alerts', 'none'].map(k => ({ value: k, label: this._tr('tg_' + k) })) } } },
        { name: 'scale', selector: { number: { min: 0.7, max: 2, step: 0.05, mode: 'box' } } },
        { name: 'battery_kwh', selector: { number: { min: 20, max: 200, step: 0.5, mode: 'box', unit_of_measurement: 'kWh' } } },
      ] : [
        { name: 'shortcuts', selector: { select: { multiple: true, mode: 'list', options: actions.map(opt) } } },
        { name: 'menu', selector: { select: { multiple: true, mode: 'list', options: actions.filter(k => k === 'climate' || !sc.includes(k)).map(opt) } } },
      ]),
      { name: 'map', selector: { boolean: {} } },
      ...(this._config.map === true ? [{ name: 'map_address', selector: { boolean: {} } }, { name: 'map_destination', selector: { boolean: {} } }, ...(infoOn ? [] : [{ name: 'map_position', selector: { select: { mode: 'dropdown', options: [['bottom-right', 'br'], ['bottom-left', 'bl'], ['top-right', 'tr'], ['top-left', 'tl']].map(([value, k]) => ({ value, label: this._tr('mp_' + k) })) } } }])] : []),
      { name: 'language', selector: { select: { mode: 'dropdown', options: [{ value: 'auto', label: this._tr('ed_auto') }, { value: 'en', label: 'English' }, { value: 'de', label: 'Deutsch' }, { value: 'pt', label: 'Português' }] } } },
      { name: 'height', selector: { text: {} } },
      { name: 'feedback', selector: { boolean: {} } },
    ];
  }

  _tmDevices(h) { return Object.keys((h && h.devices) || {}).filter(id => /tesla/i.test(h.devices[id].manufacturer || '') && isTeslaMate(h, id)); }
  // por baixo do campo "Carro": nome e integração do carro que o cartão está a usar (ex.: "K.I.T.T. · Tessie")
  _helper(s) {
    const h = this._hass, c = this._config;
    if (s.name === 'device_id') {
      const id = c.device_id || findTeslaVehicle(h), d = id && h.devices && h.devices[id]; if (!d) return '';
      const txt = [d.name_by_user || d.name, integrationName(h, id)].filter(Boolean).join(' · ');
      return (c.device_id ? '' : this._tr('ed_auto_car') + ': ') + txt + (isTeslaMate(h, id) ? ' · ' + this._tr('ed_readonly') : '');
    }
    if (s.name === 'teslamate_device_id') return this._tr('ed_teslamate_help');
    if (s.name === 'charger') return this._tr('ed_charger_help');
    if (s.name === 'readonly') return this._tr('ed_ro_help');
    if (s.name === 'map') return this._tr('ed_map_help');
    if (s.name === 'release_notes') return this._tr('ed_release_notes_help');
    if (s.name === 'map_address') return this._tr('ed_map_address_help');
    if (s.name === 'map_destination') return this._tr('ed_map_destination_help');
    return '';
  }

  _render() {
    if (!this._hass || !this._config) return;
    if (!this._form) {
      this._form = document.createElement('ha-form');
      // "ed_readonly" is already the TeslaMate hint ("read only, no buttons"), so the switch uses "ed_ro"
      this._form.computeLabel = s => this._tr('ed_' + ({ device_id: 'device', teslamate_device_id: 'teslamate', readonly: 'ro' }[s.name] || s.name));
      this._form.computeHelper = s => this._helper(s);
      this._form.addEventListener('value-changed', e => {
        const cfg = Object.assign({}, e.detail.value);
        for (const k of Object.keys(cfg)) if (cfg[k] === '' || cfg[k] == null) delete cfg[k];
        if (cfg.language === 'auto') delete cfg.language;
        if (cfg.readonly === false) delete cfg.readonly;
        if (cfg.map !== true) { delete cfg.map; delete cfg.map_position; delete cfg.map_address; delete cfg.map_destination; }   // off is the default and needs no entry
        if (cfg.map_address !== false) delete cfg.map_address;                // shown is the default
        if (cfg.map_destination !== false) delete cfg.map_destination;
        if (cfg.map_position === 'bottom-right') delete cfg.map_position;
        if (cfg.release_notes !== false || !cfg.readonly) delete cfg.release_notes;   // on is the default
        if (cfg.refresh !== false || !cfg.readonly) delete cfg.refresh;
        if (cfg.last_known !== false || !cfg.readonly) delete cfg.last_known;
        if (cfg.tags === 'auto' || !cfg.readonly) delete cfg.tags;
        if (!cfg.readonly || !(+cfg.scale > 0)) delete cfg.scale;
        delete cfg.info_position;   // gone in 1.6.0-ro.7: the layout follows from the width of the card
        if (!cfg.readonly || (Array.isArray(cfg.info) && cfg.info.length === INFO_SECTIONS.length && cfg.info.every((s, i) => s === INFO_SECTIONS[i]))) delete cfg.info;   // the default needs no entry
        this._config = cfg;
        this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: cfg }, bubbles: true, composed: true }));
      });
      this.appendChild(this._form);
    }
    const h = this._hass, dev = this._config.device_id || findTeslaVehicle(h), found = detectEntities(h, dev);
    const data = Object.assign({ car_model: 'model3_highland', color: 'pearl_white', interior: 'white', theme: 'auto', charger: 'plugged', feedback: true, readonly: false, language: 'auto' }, this._config);
    if (data.readonly && data.info == null) data.info = INFO_SECTIONS.slice();
    data.map = data.map === true; data.release_notes = data.release_notes !== false; data.refresh = data.refresh !== false; data.last_known = data.last_known !== false; data.map_address = data.map_address !== false; data.map_destination = data.map_destination !== false; if (!data.tags) data.tags = 'auto';
    if (!data.map_position) data.map_position = 'bottom-right';
    if (!data.shortcuts) data.shortcuts = DEFAULT_SHORTCUTS.filter(k => found[k]);
    if (data.menu) data.menu = data.menu.filter(k => !TAG_KEYS.includes(k) && (k === 'climate' || !data.shortcuts.includes(k)));
    if (!data.menu) data.menu = Object.keys(SLOTS).filter(k => SLOTS[k].kind === 'action' && found[k] && !(HIDDEN_BY_DEFAULT.includes(k) && !(k === 'steering_level' && !found.steering_heat)) && !TAG_KEYS.includes(k) && (k === 'climate' || !data.shortcuts.includes(k)));
    this._form.hass = h; this._form.data = data; this._form.schema = this._schema();
  }
}
if (!customElements.get('garage-for-tesla-ro-card-editor')) customElements.define('garage-for-tesla-ro-card-editor', GarageForTeslaCardEditor);
