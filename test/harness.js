// Banco de ensaio: simula o Home Assistant (ha-card, ha-icon, hass) para ver o cartão fora do HA
import mdi from './icons.js';
import { MODELS, COLORS } from '../src/slots.js';
import { t } from '../src/i18n.js';

const camel = n => 'mdi' + n.replace(/^mdi:/, '').split('-').filter(Boolean).map(w => w[0].toUpperCase() + w.slice(1)).join('');
class HaIcon extends HTMLElement {
  static get observedAttributes() { return ['icon']; }
  constructor() { super(); this.attachShadow({ mode: 'open' }); }
  connectedCallback() { this._r(); }
  attributeChangedCallback() { this._r(); }
  _r() { const d = mdi[camel(this.getAttribute('icon') || '')] || ''; this.shadowRoot.innerHTML = `<style>:host{display:inline-flex;width:var(--mdc-icon-size,24px);height:var(--mdc-icon-size,24px)}svg{width:100%;height:100%;fill:currentColor}</style><svg viewBox="0 0 24 24"><path d="${d}"/></svg>`; }
}
customElements.define('ha-icon', HaIcon);
customElements.define('ha-card', class extends HTMLElement { connectedCallback() { this.style.display = 'block'; } });
// imitação simples do ha-form do HA: só para ver o editor do cartão no simulador
class HaForm extends HTMLElement {
  set hass(h) { this._h = h; } set data(d) { this._d = d; this._r(); } set schema(s) { this._s = s; this._r(); }
  _r() {
    if (!this._s || !this._d || !this._h) return;
    const flat = []; for (const f of this._s) f.type === 'grid' ? flat.push(...f.schema) : flat.push(f);
    this.innerHTML = '';
    for (const f of flat) {
      const w = document.createElement('label'); w.className = 'hf';
      const lab = document.createElement('span'); lab.className = 'hl'; lab.textContent = this.computeLabel ? this.computeLabel(f) : f.name; w.appendChild(lab);
      const sel = f.selector || {}, v = this._d[f.name];
      const set = val => { const d = { ...this._d }; if (val === '' || val == null) delete d[f.name]; else d[f.name] = val; this._d = d; this.dispatchEvent(new CustomEvent('value-changed', { detail: { value: d } })); };
      let el;
      if (sel.device) {
        el = document.createElement('select'); const flt = sel.device.filter || {};
        const ok = id => { const d = this._h.devices[id]; if (flt.manufacturer && d.manufacturer !== flt.manufacturer) return false; if (flt.integration) return Object.values(this._h.entities).some(e => e.device_id === id && e.platform === flt.integration); return true; };
        el.innerHTML = '<option value="">—</option>' + Object.keys(this._h.devices).filter(ok).map(id => `<option value="${id}"${id === v ? ' selected' : ''}>${this._h.devices[id].name_by_user || this._h.devices[id].name}</option>`).join('');
        el.onchange = () => set(el.value);
      } else if (sel.select && sel.select.multiple) {
        el = document.createElement('div'); el.className = 'hm';
        el.innerHTML = sel.select.options.map(o => `<span>${(v || []).includes(o.value) ? '☑' : '☐'} ${o.label}</span>`).join('');
      } else if (sel.select) {
        el = document.createElement('select');
        el.innerHTML = sel.select.options.map(o => `<option value="${o.value}"${o.value === v ? ' selected' : ''}>${o.label}</option>`).join('');
        el.onchange = () => set(el.value);
      } else if (sel.boolean) {
        el = document.createElement('input'); el.type = 'checkbox'; el.checked = !!v; el.onchange = () => set(el.checked);
      } else { el = document.createElement('input'); el.value = v || ''; el.onchange = () => set(el.value); }
      w.appendChild(el);
      const hp = this.computeHelper ? this.computeHelper(f) : '';
      if (hp) { const h = document.createElement('small'); h.className = 'hh'; h.textContent = hp; w.appendChild(h); }
      this.appendChild(w);
    }
  }
}
customElements.define('ha-form', HaForm);

const q = new URLSearchParams(location.search);
// Where the car of the test page stands: an invented spot, given as a place inside one map tile (zoom 14; 808 / 1340 of 4096
// units in), because the invented map further down is drawn in tile units. Latitude and longitude follow from it.
const CAR_TILE = [8647, 5556], CAR_UV = [808, 1340];
const tileLL = (tx, ty) => ({ latitude: Math.atan(Math.sinh(Math.PI * (1 - 2 * ty / 16384))) * 180 / Math.PI, longitude: tx / 16384 * 360 - 180 });
const LON0 = tileLL(CAR_TILE[0] + CAR_UV[0] / 4096, 0).longitude, LAT0 = tileLL(0, CAR_TILE[1] + CAR_UV[1] / 4096).latitude;
// the destination of the invented trip: "near" = the crossing of the 6th street down the map with the 4th across it (in the
// car's own tile, 2816 / 1792 units in); otherwise a place three and a half tiles to the west and two to the north
const NAV_UV = [2816, 1792];
const NAV_TO = how => how === 'near' ? tileLL(CAR_TILE[0] + NAV_UV[0] / 4096, CAR_TILE[1] + NAV_UV[1] / 4096) : tileLL(CAR_TILE[0] - 3.5, CAR_TILE[1] - 2.2);
const demo = document.getElementById('demo');
// no mockup publicado o .glb vai embutido (o alojamento não serve .glb)
// cada modelo num ficheiro à parte (car-model-<chave>.js), carregado só quando é escolhido
const GLB = window.CAR_GLB_B64S || (window.CAR_GLB_B64S = {});
if (window.CAR_GLB_B64) GLB.model3_highland = window.CAR_GLB_B64;
const MOCK = !!window.CAR_GLB_B64;
const bufs = {};
const glbFor = key => new Promise(res => {
  if (!MOCK) return res({});
  const done = () => res({ model_buffer: bufs[key] ||= Uint8Array.from(atob(GLB[key]), c => c.charCodeAt(0)).buffer });
  if (GLB[key]) return done();
  const sc = document.createElement('script'); sc.src = './car-model-' + key + '.js'; sc.onload = done; document.head.appendChild(sc);
});
let extra = {};
const MODEL = q.get('model') || 'model3_highland';
const DEV = 'dev_kitt';
const P = 'k_i_t_t_';
// [domínio.object_id, translation_key, estado, atributos]
// integ: tessie (por omissão) | custom (Tesla Custom) | teslamate (só TeslaMate) | fleet_tm (Tesla Fleet + TeslaMate)
let INTEG = q.get('integ') || 'tessie', CUSTOM = INTEG === 'custom';   // no mockup muda com a opção "Integração"
const TC_STATE = { charging: 'Charging', complete: 'Complete', stopped: 'Stopped', disconnected: 'Disconnected' };
// ?fast=1: carga rápida (Supercharger): o carregador do carro fica a 0 A e a potência é alta
let FAST = q.get('fast') === '1';
// Tesla Custom: o tipo de carregador vem nos atributos do sensor do cabo (como no HA do Diogo)
const tcFast = on => ({ fast_charger_present: !!(on && FAST), fast_charger_brand: on ? 'Tesla' : '<invalid>', fast_charger_type: !on ? '<invalid>' : FAST ? 'Supercharger' : 'ACSingleWireCAN' });
const FRONT_COOL_HEAT =['Off', 'Heat Low', 'Heat Medium', 'Heat High', 'Auto', 'Cool Low', 'Cool Medium', 'Cool High'];
const mkE = () => [
  ['sensor.' + P + 'nivel_da_bateria', 'charge_state_usable_battery_level', q.get('bat') || '78', { unit_of_measurement: '%' }],
  ['sensor.' + P + 'autonomia_da_bateria', 'charge_state_battery_range', q.get('rng') || '412', { unit_of_measurement: 'km' }],
  ...(CUSTOM ? [] : [['sensor.' + P + 'a_carregar', 'charge_state_charging_state', q.get('chg') || 'disconnected', {}]]),
  ['sensor.' + P + 'potencia_do_carregador', 'charge_state_charger_power', FAST ? '148' : '10.8', { unit_of_measurement: 'kW' }],
  ['sensor.' + P + 'corrente_do_carregador', 'charge_state_charger_actual_current', FAST ? '0' : '16', { unit_of_measurement: 'A' }],
  ['sensor.' + P + 'taxa_de_carregamento', 'charge_state_charge_rate', '62', { unit_of_measurement: 'km/h' }],
  CUSTOM ? ['sensor.' + P + 'energy_added', null, q.get('kwh') || '22.4', { unit_of_measurement: 'kWh' }] : ['sensor.' + P + 'energia_de_carga_adicionada', 'charge_state_charge_energy_added', q.get('kwh') || '22.4', { unit_of_measurement: 'kWh' }],
  // como o Tessie/Teslemetry/Tesla Fleet: hora de fim (timestamp); ?ttf=min → formato antigo em minutos
  CUSTOM
    ? ['sensor.' + P + 'time_charge_complete', null, new Date(Date.now() + 59 * 60000 + 30000).toISOString().replace(/\.\d+Z$/, '+00:00'), { device_class: 'timestamp' }]
    : q.get('ttf') === 'min'
    ? ['sensor.' + P + 'tempo_ate_a_carga_completa', 'charge_state_minutes_to_full_charge', '85', { unit_of_measurement: 'min' }]
    : ['sensor.' + P + 'tempo_ate_a_carga_completa', 'charge_state_minutes_to_full_charge', new Date(Date.now() + 59 * 60000 + 30000).toISOString().replace(/\.\d+Z$/, '+00:00'), { device_class: 'timestamp' }],
  CUSTOM
    ? ['binary_sensor.' + P + 'charger', null, q.get('chg') && q.get('chg') !== 'disconnected' ? 'on' : 'off', { device_class: 'plug', charging_state: TC_STATE[q.get('chg') || 'disconnected'] || 'Disconnected', ...tcFast(q.get('chg') && q.get('chg') !== 'disconnected') }]
    : ['binary_sensor.' + P + 'cabo_de_carregamento', 'charge_state_conn_charge_cable', q.get('chg') && q.get('chg') !== 'disconnected' ? 'on' : 'off', {}],
  ['sensor.' + P + 'odometro', 'vehicle_state_odometer', '23418', { unit_of_measurement: 'km' }],
  ['sensor.' + P + 'temperatura_interior', 'climate_state_inside_temp', '19.5', { unit_of_measurement: '°C' }],
  ['sensor.' + P + 'temperatura_exterior', 'climate_state_outside_temp', '14', { unit_of_measurement: '°C' }],
  ['sensor.' + P + 'pressao_do_pneu_dianteiro_esquerdo', 'vehicle_state_tpms_pressure_fl', '2.9', { unit_of_measurement: 'bar' }],
  ['sensor.' + P + 'pressao_do_pneu_dianteiro_direito', 'vehicle_state_tpms_pressure_fr', '2.9', { unit_of_measurement: 'bar' }],
  ['sensor.' + P + 'pressao_do_pneu_traseiro_esquerdo', 'vehicle_state_tpms_pressure_rl', q.get('tw') ? '2.4' : '2.9', { unit_of_measurement: 'bar' }],
  ['sensor.' + P + 'pressao_do_pneu_traseiro_direito', 'vehicle_state_tpms_pressure_rr', '3.0', { unit_of_measurement: 'bar' }],
  ['binary_sensor.' + P + 'aviso_de_pressao_do_pneu_traseiro_esquerdo', 'vehicle_state_tpms_soft_warning_rl', q.get('tw') ? 'on' : 'off', {}],
  ['sensor.' + P + 'estado_da_caixa', 'drive_state_shift_state', 'p', {}],
  ['sensor.' + P + 'velocidade', 'drive_state_speed', '0', { unit_of_measurement: 'km/h' }],
  ['device_tracker.' + P + 'localizacao', 'location', 'home', {}],
  ['binary_sensor.' + P + 'estado', 'state', 'on', {}],
  ['update.' + P + 'atualizacao', 'update', 'off', {}],
  ['binary_sensor.' + P + 'porta_da_frente_do_condutor', 'vehicle_state_df', q.get('door') ? 'on' : 'off', {}],
  ['binary_sensor.' + P + 'porta_traseira_do_condutor', 'vehicle_state_dr', q.get('doors') ? 'on' : 'off', {}],
  ['binary_sensor.' + P + 'porta_da_frente_do_passageiro', 'vehicle_state_pf', q.get('doors') ? 'on' : 'off', {}],
  ['binary_sensor.' + P + 'porta_traseira_do_passageiro', 'vehicle_state_pr', q.get('doors') ? 'on' : 'off', {}],
  ['lock.' + P + 'fechadura', 'vehicle_state_locked', q.get('lock') || 'locked', {}],
  ['switch.' + P + 'modo_sentinela', 'vehicle_state_sentry_mode', q.get('sentry') === 'on' ? 'on' : 'off', {}],   // tudo desligado por omissão (pedido do Diogo, 27/11/2026); ?sentry=on liga
  ['switch.' + P + 'modo_valet', 'vehicle_state_valet_mode', 'off', {}],
  // ?integ=custom imita a Tesla Custom Integration: sem TURN_ON/TURN_OFF, só set_hvac_mode (issue #1); por omissão imita o Tessie
  q.get('integ') === 'custom'
    ? ['climate.' + P + 'hvac_climate_system', 'primary', q.get('clim') || 'off', { hvac_modes: ['heat_cool', 'off'], supported_features: 25, temperature: 21, min_temp: 15, max_temp: 28, target_temp_step: .5, current_temperature: 19.5 }]
    : ['climate.' + P + 'climatizacao', 'primary', q.get('clim') || 'off', { hvac_modes: ['heat_cool', 'off'], supported_features: 401, temperature: 21, min_temp: 15, max_temp: 28, target_temp_step: .5, current_temperature: 19.5 }],
  ['switch.' + P + 'modo_de_descongelacao', 'climate_state_defrost_mode', 'off', {}],
  // Tesla Custom (carros mais novos): sem interruptor do volante, só o nível (select), e bancos da frente com ventilação (opções Heat/Cool, com maiúsculas); sem translation_key
  ...(CUSTOM ? [
    ['select.' + P + 'heated_steering_wheel', null, q.get('wheel') ? 'High' : 'Off', { options: ['Off', 'Low', 'High', 'Auto'] }],
    ['select.' + P + 'heated_seat_left', null, q.get('sfl') || 'Off', { options: FRONT_COOL_HEAT }],
    ['select.' + P + 'heated_seat_right', null, q.get('sfr') || 'Off', { options: FRONT_COOL_HEAT }],
  ] : [
    ['switch.' + P + 'aquecedor_do_volante', 'climate_state_steering_wheel_heater', q.get('wheel') ? 'on' : 'off', {}],
    ['select.' + P + 'aquecedor_do_assento_esquerdo', 'climate_state_seat_heater_left', q.get('sfl') || 'off', { options: ['off', 'low', 'medium', 'high'] }],
    ['select.' + P + 'aquecedor_do_assento_direito', 'climate_state_seat_heater_right', q.get('sfr') || 'off', { options: ['off', 'low', 'medium', 'high'] }],
    // Tessie/Teslemetry: ventilação dos bancos da frente numa entidade à parte
    ['select.' + P + 'ventilacao_do_assento_esquerdo', 'climate_state_seat_fan_front_left', q.get('cfl') || 'off', { options: ['off', 'low', 'medium', 'high'] }],
    ['select.' + P + 'ventilacao_do_assento_direito', 'climate_state_seat_fan_front_right', q.get('cfr') || 'off', { options: ['off', 'low', 'medium', 'high'] }],
  ]),
  ['select.' + P + 'aquecedor_do_assento_traseiro_da_esquerda', 'climate_state_seat_heater_rear_left', q.get('srl') || 'off', { options: ['off', 'low', 'medium', 'high'] }],
  ['select.' + P + 'aquecedor_do_assento_traseiro_da_direita', 'climate_state_seat_heater_rear_right', q.get('srr') || 'off', { options: ['off', 'low', 'medium', 'high'] }],
  CUSTOM ? ['switch.' + P + 'charger', null, q.get('chg') === 'charging' ? 'on' : 'off', {}] : ['switch.' + P + 'carregar', 'charge_state_charging_state', q.get('chg') === 'charging' ? 'on' : 'off', {}],
  ['cover.' + P + 'porta_da_porta_de_carregamento', 'charge_state_charge_port_door_open', q.get('port') ? 'open' : 'closed', {}],
  ['number.' + P + 'limite_de_carga', 'charge_state_charge_limit_soc', '80', { min: 50, max: 100, step: 1, unit_of_measurement: '%' }],
  ['number.' + P + 'corrente_de_carga', 'charge_state_charge_current_request', '16', { min: 5, max: 32, step: 1, unit_of_measurement: 'A' }],
  // frunk: em todas as integrações só abre (supported_features 1 = OPEN); bagageira: Tessie abre e fecha (3), Tesla Custom sem porta elétrica só abre (1)
  ['cover.' + P + 'bagageira_dianteira', 'vehicle_state_ft', q.get('frunk') ? 'open' : 'closed', { supported_features: 1 }],
  ['cover.' + P + 'bagageira', 'vehicle_state_rt', q.get('trunk') ? 'open' : 'closed', { supported_features: CUSTOM ? 1 : 3 }],
  ['cover.' + P + 'janelas_de_ventilacao', 'windows', 'closed', {}],
  ['button.' + P + 'piscar_as_luzes', 'flash_lights', 'unknown', {}],
  ['button.' + P + 'buzina', 'honk', 'unknown', {}],
  ['button.' + P + 'acordar', 'wake', 'unknown', {}],
  ['button.' + P + 'homelink', 'trigger_homelink', 'unknown', {}],
  ['button.' + P + 'reproduzir_peido', 'boombox', 'unknown', {}],
];

// TeslaMate (descoberta automática por MQTT): sensor.tesla_<nome>, sem translation_key, só leitura
const TM = 'dev_tm', TP = 'tesla_';
const mkTM = () => {
  const chg = q.get('chg') || 'disconnected', on = chg !== 'disconnected';
  return [
    ['sensor.' + TP + 'battery_level', '79', { unit_of_measurement: '%', device_class: 'battery' }],
    ['sensor.' + TP + 'usable_battery_level', q.get('bat') || '78', { unit_of_measurement: '%', device_class: 'battery' }],
    ['sensor.' + TP + 'rated_battery_range', q.get('rng') || '409', { unit_of_measurement: 'km' }],
    ['sensor.' + TP + 'est_battery_range', '371', { unit_of_measurement: 'km' }],
    ['sensor.' + TP + 'state', chg === 'charging' ? 'Charging' : 'Online', {}],
    ['sensor.' + TP + 'charging_state', { charging: 'Charging', complete: 'Complete', stopped: 'Stopped' }[chg] || 'Disconnected', {}],
    ['binary_sensor.' + TP + 'charging_state', chg === 'charging' ? 'on' : 'off', { device_class: 'battery_charging' }],
    ['sensor.' + TP + 'charger_power', chg === 'charging' ? (FAST ? '148' : '11') : '0', { unit_of_measurement: 'kW' }],
    ['sensor.' + TP + 'charger_actual_current', chg === 'charging' && !FAST ? '16' : '0', { unit_of_measurement: 'A' }],
    ['sensor.' + TP + 'charge_energy_added', q.get('kwh') || '22.4', { unit_of_measurement: 'kWh' }],
    ['sensor.' + TP + 'charge_limit_soc', '80', { unit_of_measurement: '%' }],
    ['sensor.' + TP + 'time_to_full_charge', '1.25', { unit_of_measurement: 'h', device_class: 'duration' }],
    ['binary_sensor.' + TP + 'plugged_in', on ? 'on' : 'off', { device_class: 'plug' }],
    ['binary_sensor.' + TP + 'charge_port_door_open', q.get('port') || on ? 'on' : 'off', { device_class: 'opening' }],
    ['sensor.' + TP + 'odometer', '23421', { unit_of_measurement: 'km' }],
    ['sensor.' + TP + 'inside_temp', '19.5', { unit_of_measurement: '°C' }],
    ['sensor.' + TP + 'outside_temp', '14', { unit_of_measurement: '°C' }],
    ['sensor.' + TP + 'tpms_pressure_fl', '2.9', { unit_of_measurement: 'bar' }],
    ['sensor.' + TP + 'tpms_pressure_fr', '2.9', { unit_of_measurement: 'bar' }],
    ['sensor.' + TP + 'tpms_pressure_rl', q.get('tw') ? '2.4' : '2.9', { unit_of_measurement: 'bar' }],
    ['sensor.' + TP + 'tpms_pressure_rr', '3.0', { unit_of_measurement: 'bar' }],
    ['binary_sensor.' + TP + 'tpms_soft_warning_fl', 'off', {}],
    ['binary_sensor.' + TP + 'tpms_soft_warning_fr', 'off', {}],
    ['binary_sensor.' + TP + 'tpms_soft_warning_rl', q.get('tw') ? 'on' : 'off', {}],
    ['binary_sensor.' + TP + 'tpms_soft_warning_rr', 'off', {}],
    ['sensor.' + TP + 'shift_state', 'P', {}],
    ['sensor.' + TP + 'speed', 'unknown', { unit_of_measurement: 'km/h' }],
    ['device_tracker.' + TP + 'location', 'home', { latitude: 38.7, longitude: -9.1 }],
    ['device_tracker.' + TP + 'active_route_location', 'unknown', {}],
    ['sensor.' + TP + 'location', '38.7,-9.1', {}],
    ['sensor.' + TP + 'since', '2026-11-27T08:00:00+00:00', { device_class: 'timestamp' }],
    ['sensor.' + TP + 'display_name', 'K.I.T.T.', {}],
    ['binary_sensor.' + TP + 'healthy', 'off', { device_class: 'problem' }],
    ['update.' + TP + 'update', 'off', {}],
    ['binary_sensor.' + TP + 'locked', q.get('lock') === 'unlocked' ? 'on' : 'off', { device_class: 'lock' }],
    ['binary_sensor.' + TP + 'sentry_mode', q.get('sentry') === 'on' ? 'on' : 'off', {}],
    ['binary_sensor.' + TP + 'is_climate_on', q.get('clim') && q.get('clim') !== 'off' ? 'on' : 'off', {}],
    ['binary_sensor.' + TP + 'frunk_open', q.get('frunk') ? 'on' : 'off', { device_class: 'door' }],
    ['binary_sensor.' + TP + 'trunk_open', q.get('trunk') ? 'on' : 'off', { device_class: 'door' }],
    ['binary_sensor.' + TP + 'doors_open', q.get('door') || q.get('doors') ? 'on' : 'off', { device_class: 'door' }],
    ['binary_sensor.' + TP + 'driver_front_door_open', q.get('door') ? 'on' : 'off', { device_class: 'door' }],
    ['binary_sensor.' + TP + 'driver_rear_door_open', q.get('doors') ? 'on' : 'off', { device_class: 'door' }],
    ['binary_sensor.' + TP + 'passenger_front_door_open', q.get('doors') ? 'on' : 'off', { device_class: 'door' }],
    ['binary_sensor.' + TP + 'passenger_rear_door_open', q.get('doors') ? 'on' : 'off', { device_class: 'door' }],
    ['binary_sensor.' + TP + 'windows_open', 'off', { device_class: 'window' }],
  ];
};

// ?integ=fleet_de: official Tesla Fleet integration on a German Home Assistant, as on a real Model Y (2026).
// Entity ids are German (some without the car prefix), so only the translation_key can match them.
// Vehicle commands are disabled for the API key: covers, locks and climate report supported_features 0 and the
// climate entity has no target temperature attribute. No tyre sensors (tpms unknown/unavailable), no rear seat heaters.
// Extra switches: ?win=1 ?user=1 ?upd=1 ?sched=1 ?asleep=1 ?loc=not_home ?precond=1 ?bheat=1 ?defrost=1 ?drive=1
const mkFleetDE = () => {
  const Y = 'car_model_y_', chg = q.get('chg') || 'disconnected', charging = chg === 'charging', plugged = chg !== 'disconnected';
  const on = k => (q.get(k) ? 'on' : 'off'), seat = { options: ['off', 'low', 'medium', 'high'] };
  return [
    ['sensor.' + Y + 'batteriestand', 'charge_state_battery_level', q.get('bat') || '64', { unit_of_measurement: '%' }],
    ['sensor.nutzbarer_batteriestand', 'charge_state_usable_battery_level', q.get('bat') || '64', { unit_of_measurement: '%' }],
    ['sensor.schatzung_der_batteriereichweite', 'charge_state_est_battery_range', 'unknown', { unit_of_measurement: 'km' }],
    ['sensor.' + Y + 'batteriereichweite', 'charge_state_battery_range', q.get('rng') || '284.42618624', { unit_of_measurement: 'km' }],
    ['sensor.' + Y + 'ladestatus', 'charge_state_charging_state', chg, { device_class: 'enum' }],
    ['switch.' + Y + 'aufladung', 'charge_state_charging_state', charging ? 'on' : 'off', {}],   // same translation_key as the sensor
    ['sensor.' + Y + 'ladegerat_leistung', 'charge_state_charger_power', charging ? (FAST ? '148' : '11') : '0', { unit_of_measurement: 'kW' }],
    ['sensor.' + Y + 'ladegerat_spannung', 'charge_state_charger_voltage', charging ? (FAST ? '402' : '229') : '1', { unit_of_measurement: 'V' }],
    ['sensor.' + Y + 'ladegerat_stromstarke', 'charge_state_charger_actual_current', charging && !FAST ? '16' : '0', { unit_of_measurement: 'A' }],
    ['sensor.' + Y + 'ladegeschwindigkeit', 'charge_state_charge_rate', charging ? (FAST ? '640' : '62') : '0.0', { unit_of_measurement: 'km/h' }],
    ['sensor.' + Y + 'ladeenergie_hinzugefugt', 'charge_state_charge_energy_added', q.get('kwh') || '34.04', { unit_of_measurement: 'kWh' }],
    ['sensor.' + Y + 'zeit_zum_vollstandigen_aufladen', 'charge_state_minutes_to_full_charge', charging ? new Date(Date.now() + 95 * 60000).toISOString().replace(/\.\d+Z$/, '+00:00') : 'unavailable', { device_class: 'timestamp' }],
    ['sensor.ladekabel', 'charge_state_conn_charge_cable', plugged ? 'IEC' : '<invalid>', {}],   // same translation_key as the binary sensor
    ['binary_sensor.' + Y + 'ladekabel', 'charge_state_conn_charge_cable', plugged ? 'on' : 'off', {}],
    ['sensor.schnelllader_typ', 'charge_state_fast_charger_type', charging ? (FAST ? 'Tesla' : 'ACSingleWireCAN') : '<invalid>', {}],
    ['binary_sensor.geplanter_ladevorgang_anstehend', 'charge_state_scheduled_charging_pending', on('sched'), {}],
    ['lock.' + Y + 'verriegelung_des_ladekabels', 'charge_state_charge_port_latch', 'locked', { supported_features: 0 }],
    ['number.' + Y + 'ladelimit', 'charge_state_charge_limit_soc', '100', { min: 50, max: 100, step: 1, unit_of_measurement: '%' }],
    ['number.' + Y + 'ladestromstarke', 'charge_state_charge_current_request', '16', { min: 0, max: 16, step: 1, unit_of_measurement: 'A' }],
    ['cover.' + Y + 'ladeanschluss_klappe', 'charge_state_charge_port_door_open', q.get('port') || plugged ? 'open' : 'closed', { supported_features: 3 }],
    ['sensor.kilometerzahler', 'vehicle_state_odometer', '1269.006004036992', { unit_of_measurement: 'km' }],
    ['sensor.' + Y + 'innentemperatur', 'climate_state_inside_temp', '6.1', { unit_of_measurement: '°C' }],
    ['sensor.' + Y + 'aussentemperatur', 'climate_state_outside_temp', '0.5', { unit_of_measurement: '°C' }],
    ['sensor.einstellung_der_fahrertemperatur', 'climate_state_driver_temp_setting', '20.5', { unit_of_measurement: '°C' }],
    ...['vorne_links:fl', 'vorne_rechts:fr', 'hinten_links:rl', 'hinten_rechts:rr'].flatMap(x => { const [n, k] = x.split(':'); return [
      ['sensor.reifendruck_' + n, 'vehicle_state_tpms_pressure_' + k, 'unknown', { unit_of_measurement: 'psi' }],
      ['binary_sensor.reifendruckwarnung_' + n, 'vehicle_state_tpms_soft_warning_' + k, 'unavailable', {}]]; }),
    ['sensor.fahrmodus_zustand', 'drive_state_shift_state', q.get('drive') ? 'd' : 'p', {}],
    ['sensor.geschwindigkeit', 'drive_state_speed', q.get('drive') ? '52' : '0.0', { unit_of_measurement: 'km/h' }],
    // ?nav=1: the car is being navigated to a place far to the north-west (off the map); ?nav=near: to a crossing on the map
    ['device_tracker.' + Y + 'route', 'route', q.get('nav') ? 'not_home' : 'unknown', q.get('nav') ? NAV_TO(q.get('nav')) : {}],
    ['sensor.' + Y + 'entfernung_bis_zur_ankunft', 'drive_state_active_route_miles_to_arrival', q.get('nav') ? (q.get('nav') === 'near' ? '1.1' : '12.4') : 'unknown', { unit_of_measurement: 'km', device_class: 'distance' }],
    ['sensor.' + Y + 'zeit_bis_zur_ankunft', 'drive_state_active_route_minutes_to_arrival', q.get('nav') ? new Date(Date.now() + 18 * 60000).toISOString().replace(/\.\d+Z$/, '+00:00') : 'unavailable', { device_class: 'timestamp' }],
    // an invented position (a field in the middle of nowhere), never a real one; ?nogps=1: a tracker without coordinates
    ['device_tracker.' + Y + 'standort', 'location', q.get('loc') || 'home', q.get('nogps') ? {} : { latitude: +q.get('lat') || LAT0, longitude: +q.get('lon') || LON0, gps_accuracy: 8 }],
    ['binary_sensor.' + Y + 'status', 'state', q.get('asleep') ? 'off' : 'on', {}],
    ['update.' + Y + 'update', 'vehicle_state_software_update_status', on('upd'), { installed_version: '2026.38.200', latest_version: q.get('upd') ? '2026.44.1' : '2026.38.200', release_summary: null, release_url: q.get('relurl') || null }],
    ['binary_sensor.' + Y + 'fahrertur_vorne', 'vehicle_state_df', on('door'), {}],
    ['binary_sensor.' + Y + 'fahrertur_hinten', 'vehicle_state_dr', on('doors'), {}],
    ['binary_sensor.' + Y + 'beifahrertur_vorne', 'vehicle_state_pf', on('doors'), {}],
    ['binary_sensor.' + Y + 'beifahrertur_hinten', 'vehicle_state_pr', on('doors'), {}],
    ['binary_sensor.' + Y + 'fahrerfenster_vorne', 'vehicle_state_fd_window', 'off', {}],
    ['binary_sensor.' + Y + 'beifahrerfenster_vorne', 'vehicle_state_fp_window', 'off', {}],
    ['binary_sensor.' + Y + 'fahrerfenster_hinten', 'vehicle_state_rd_window', 'off', {}],
    ['binary_sensor.' + Y + 'beifahrerfenster_hinten', 'vehicle_state_rp_window', on('win'), {}],
    ['cover.' + Y + 'fenster', 'windows', q.get('win') ? 'open' : 'closed', { supported_features: 0 }],
    ['binary_sensor.' + Y + 'benutzer_anwesend', 'vehicle_state_is_user_present', on('user'), {}],
    ['lock.' + Y + 'schloss', 'vehicle_state_locked', q.get('lock') || 'locked', { supported_features: 0 }],
    ['switch.' + Y + 'wachter_modus', 'vehicle_state_sentry_mode', q.get('sentry') === 'on' ? 'on' : 'off', {}],
    ['climate.uberhitzungsschutz_der_kabine', 'climate_state_cabin_overheat_protection', 'cool', { hvac_modes: ['cool'], min_temp: 30, max_temp: 40, current_temperature: 6, supported_features: 0 }],
    ['climate.' + Y + 'klima', 'driver_temp', q.get('clim') || 'off', { hvac_modes: ['off'], min_temp: 15, max_temp: 28, current_temperature: 6.1, supported_features: 0 }],
    ['binary_sensor.uberhitzungsschutz_in_der_kabine_kuhlt_aktiv', 'climate_state_cabin_overheat_protection_actively_cooling', 'off', {}],
    ['binary_sensor.vorkonditionierung', 'climate_state_is_preconditioning', on('precond'), {}],
    ['binary_sensor.batterieheizung', 'charge_state_battery_heater_on', on('bheat'), {}],
    ['switch.' + Y + 'entfrosten', 'climate_state_defrost_mode', on('defrost'), {}],
    ['select.' + Y + 'lenkradheizung', 'climate_state_steering_wheel_heat_level', q.get('wheel') ? 'high' : 'off', { options: ['off', 'low', 'high'] }],
    ['select.' + Y + 'sitzheizung_vorne_links', 'climate_state_seat_heater_left', q.get('sfl') || 'off', seat],
    ['switch.' + Y + 'automatische_sitzklimatisierung_links', 'climate_state_auto_seat_climate_left', 'on', {}],
    ['switch.' + Y + 'automatische_sitzklimatisierung_rechts', 'climate_state_auto_seat_climate_right', 'off', {}],
    ['switch.' + Y + 'automatische_lenkradheizung', 'climate_state_auto_steering_wheel_heat', 'off', {}],
    // the last trip as Tesla Drive Tracker keeps it (on the car's device); ?notrip=1: no such integration
    ...(q.get('notrip') ? [] : [['sensor.' + Y + 'trip_distance', 'trip_distance', '51.0', { unit_of_measurement: 'km' }], ['sensor.' + Y + 'trip_duration', 'trip_duration', '50', { unit_of_measurement: 'min' }]]),
    ['select.' + Y + 'sitzheizung_vorne_rechts', 'climate_state_seat_heater_right', q.get('sfr') || 'off', seat],
    ['select.sitzheizung_hinten_links', 'climate_state_seat_heater_rear_left', 'unavailable', seat],
    ['select.sitzheizung_hinten_rechts', 'climate_state_seat_heater_rear_right', 'unavailable', seat],
    ['cover.' + Y + 'front_kofferraum', 'vehicle_state_ft', q.get('frunk') ? 'open' : 'closed', { supported_features: 0 }],
    ['cover.' + Y + 'kofferraum', 'vehicle_state_rt', q.get('trunk') ? 'open' : 'closed', { supported_features: 0 }],
    ['cover.schiebedach', 'vehicle_state_sun_roof_state', 'unknown', { supported_features: 0 }],
  ];
};
const FLEET_DE = () => INTEG === 'fleet_de';

const states = {}, entities = {}, BEFORE = {}, GAP_AT = Date.now() - 5 * 60000;
// ?age=minutes: how long ago the car last reported (default 4 min, asleep 133 min)
const stamp = () => new Date(Date.now() - (+q.get('age') || (q.get('asleep') ? 133 : 4)) * 60000).toISOString();
function setup() {   // (re)cria as entidades da integração escolhida
  for (const k in states) delete states[k]; for (const k in entities) delete entities[k];
  const at = stamp();
  if (INTEG !== 'teslamate') for (const [id, tk, st, attrs] of (FLEET_DE() ? mkFleetDE() : mkE())) {
    states[id] = { entity_id: id, state: st, attributes: attrs, last_changed: at, last_updated: at };
    entities[id] = { entity_id: id, device_id: DEV, translation_key: tk, platform: CUSTOM ? 'tesla_custom' : INTEG === 'fleet_tm' || FLEET_DE() ? 'tesla_fleet' : 'tessie' };
  }
  // ?lk=1: Tesla Fleet five minutes after a restart of Home Assistant, car asleep. Every value of the car is "unknown",
  // except frunk and trunk ("open": a missing value counts as not closed) and the charge port ("closed"); the recorder
  // still has the states from before (see history)
  for (const k in BEFORE) delete BEFORE[k];
  if (q.get('lk')) for (const id of Object.keys(states)) {
    if (entities[id].device_id !== DEV) continue;
    BEFORE[id] = states[id];
    const tk = entities[id].translation_key, st = tk === 'vehicle_state_ft' || tk === 'vehicle_state_rt' ? 'open' : tk === 'charge_state_charge_port_door_open' ? 'closed' : 'unknown';
    const t = new Date(GAP_AT).toISOString(), a = { ...states[id].attributes }; delete a.latitude; delete a.longitude; delete a.installed_version; delete a.latest_version;
    states[id] = { ...states[id], state: st, attributes: a, last_changed: t, last_updated: t };
  }
  if (INTEG === 'teslamate' || INTEG === 'fleet_tm') for (const [id, st, attrs] of mkTM()) {
    states[id] = { entity_id: id, state: st, attributes: attrs, last_changed: '', last_updated: '' };
    entities[id] = { entity_id: id, device_id: TM, platform: 'mqtt' };
  }
}
setup();
const log = [];
// every WebSocket command the card sends (it may only ever read statistics); ?stats=0 no statistics, ?statsfail=1 the recorder refuses
const wsLog = []; window.__ws = wsLog;
async function callWS(msg) {
  wsLog.push(msg);
  if (q.get('statsfail')) throw new Error('recorder not loaded');
  if (msg.type === 'history/history_during_period') return q.get('lk') ? gapHistory(msg) : history(msg);
  if (msg.type !== 'recorder/statistics_during_period') throw new Error('Unknown command: ' + msg.type);
  if (q.get('stats') === '0') return {};
  const d = new Date(), day0 = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime(), out = {};
  for (const id of msg.statistic_ids) {
    const energy = /energ/i.test(id);
    out[id] = [...Array(30)].map((_, i) => { const start = day0 - (29 - i) * 864e5, last = i === 29; return { start, end: start + 864e5, change: energy ? (last ? 12.4 : i % 3 ? 0 : 31.5) : (last ? 23 : i % 2 ? 46 : 18) }; });
  }
  return out;
}
// The recorder's history of the last 48 h, in the compressed form of the WebSocket ({ s, lu }), invented:
// yesterday a 28 km trip, then a charge to 80 %; today, two hours ago, 51 km (rated range 4.47 km per %, so with 60 kWh
// that is about 17.8 kWh/100 km), and since then 1 % lost while parked. ?hist=0: nothing recorded.
const TODAY_KM = 51;
// ?lk=1: the history as the recorder has it after the restart: each value until GAP_AT, then "unknown"; the lock was
// locked before. A query for one moment (the last known state) gets every entity's state from before the restart.
function gapHistory(msg) {
  if (q.get('hist') === '0') return {};
  const s = Date.parse(msg.start_time), e = msg.end_time ? Date.parse(msg.end_time) : Date.now();
  if (e - s < 5000) return Object.fromEntries(msg.entity_ids.filter(id => BEFORE[id]).map(id => [id, [{ s: BEFORE[id].state, a: BEFORE[id].attributes, lu: s / 1000 }]]));
  const out = history(msg), gap = GAP_AT / 1000;
  for (const id of Object.keys(out)) out[id] = [...out[id].filter(x => x.lu < gap), { s: 'unknown', lu: gap }];
  const lock = msg.entity_ids.find(id => entities[id] && entities[id].translation_key === 'vehicle_state_locked');
  if (lock) out[lock] = [{ s: 'locked', lu: (Date.now() - 40 * 3600000) / 1000 }, { s: 'unknown', lu: gap }];
  return out;
}
function history(msg) {
  if (q.get('hist') === '0') return {};
  const now = Date.now(), H = 3600000, ev = [];   // [time, odometer, battery %, charging]
  let odo = 1190, bat = 72, chg = 'disconnected';
  const put = t => ev.push([t, odo, bat, chg]);
  put(now - 40 * H);
  for (let i = 1; i <= 4; i++) { odo += 7; bat -= 2; put(now - 30 * H + i * 600000); }   // yesterday: 28 km
  chg = 'charging'; put(now - 26 * H); bat = 80; put(now - 24.2 * H); chg = 'complete'; put(now - 24 * H);
  bat = 79.4; put(now - 20 * H);
  const t0 = now - 2 * H; put(t0);
  for (let i = 1; i <= 5; i++) { odo += TODAY_KM / 5; bat -= 15.1 / 5; put(t0 + i * 600000); }   // today: 51 km, 15.1 % of 60 kWh
  bat -= 1; put(now - 10 * 60000);
  const id = tk => Object.keys(entities).find(e => entities[e].translation_key === tk && msg.entity_ids.includes(e));
  const out = {}, mk = (e, f) => { if (e) out[e] = ev.map(([t, o, b, c]) => ({ s: String(f(o, b, c)), lu: t / 1000 })); };
  mk(id('vehicle_state_odometer'), o => o.toFixed(3));
  mk(id('charge_state_battery_range'), (o, b) => (b * 4.47).toFixed(5));
  mk(id('charge_state_battery_level'), (o, b) => Math.round(b));
  mk(id('charge_state_usable_battery_level'), (o, b) => Math.round(b));
  mk(Object.keys(entities).find(e => e.startsWith('sensor.') && entities[e].translation_key === 'charge_state_charging_state' && msg.entity_ids.includes(e)), (o, b, c) => c);
  return out;
}
window.__todayKm = (() => { const d = new Date(); return Date.now() - 2 * 3600000 > new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime() ? TODAY_KM : null; })();

// Map tiles for the mini-map, as Home Assistant's map_tiles proxy would serve them: every request gets the same invented
// vector tile (a street grid, a main road, a railway, a river, a park, houses), written here with a tiny protobuf writer.
// No network and no real place. ?mapfail=1: the proxy does not exist (older Home Assistant). window.__fetch lists the requests.
const pb = () => { const a = [], v = n => { n = Math.floor(n); while (n > 127) { a.push((n % 128) | 128); n = Math.floor(n / 128); } a.push(n); };
  const msg = (f, bytes) => { v(f * 8 + 2); v(bytes.length); for (const x of bytes) a.push(x); };
  return { a, v, msg, tag: (f, wt) => v(f * 8 + wt), str: (f, s) => msg(f, new TextEncoder().encode(s)) }; };
const zz = n => (n < 0 ? -2 * n - 1 : 2 * n);
function mvtLayer(name, feats) {   // feats: [{ type: 2 line | 3 polygon, props, paths: [[x, y, x, y, …]] }] in tile units (0…4096)
  const L = pb(), keys = [], vals = [], ki = new Map(), vi = new Map(); L.str(1, name);
  for (const f of feats) {
    const F = pb(), tags = pb(), G = pb(); let cx = 0, cy = 0;
    for (const [k, val] of Object.entries(f.props || {})) {
      if (!ki.has(k)) { ki.set(k, keys.length); keys.push(k); }
      const id = typeof val + ':' + val; if (!vi.has(id)) { vi.set(id, vals.length); vals.push(val); }
      tags.v(ki.get(k)); tags.v(vi.get(id));
    }
    for (const p of f.paths) {
      G.v(9); G.v(zz(p[0] - cx)); G.v(zz(p[1] - cy)); cx = p[0]; cy = p[1];
      if (p.length > 2) G.v((p.length / 2 - 1) * 8 + 2);
      for (let i = 2; i < p.length; i += 2) { G.v(zz(p[i] - cx)); G.v(zz(p[i + 1] - cy)); cx = p[i]; cy = p[i + 1]; }
      if (f.type === 3) G.v(15);
    }
    F.msg(2, tags.a); F.tag(3, 0); F.v(f.type); F.msg(4, G.a); L.msg(2, F.a);
  }
  keys.forEach(k => L.str(3, k));
  vals.forEach(val => { const V = pb(); if (typeof val === 'string') V.str(1, val); else { V.tag(7, 0); V.v(val ? 1 : 0); } L.msg(4, V.a); });
  L.tag(5, 0); L.v(4096);
  return L.a;
}
// Invented street names (down the map, across the map) and house numbers. The tile has them the way the real ones do:
// names along the streets (street_labels), house numbers as points (addresses), and nothing that ties a number to a street.
const V_NAMES = ['Lindenallee', 'Gartenweg', 'Bahnhofstraße', 'Am Markt', 'Hauptstraße', 'Schillerstraße', 'Mühlenweg', 'Kirchgasse'];
const H_NAMES = ['Rosenweg', 'Uferstraße', 'Parkstraße', 'Ringstraße', 'Feldweg', 'Bergstraße', 'Seeblick', 'Wiesengrund'];
const DOOR = [CAR_UV[0] + 15, CAR_UV[1] - 12];   // the house the car stands at: "7a", about 7 m away
// what the card should make of it, worked out here in the plainest way: the grid street nearest to a point
const gridStreet = p => { const i = Math.round((p[0] - 256) / 512), j = Math.round((p[1] - 256) / 512); return Math.abs(p[0] - (i * 512 + 256)) <= Math.abs(p[1] - (j * 512 + 256)) ? V_NAMES[i] : H_NAMES[j]; };
window.__addr = { parked: gridStreet(DOOR) + ' 7a', parkedEn: '7a ' + gridStreet(DOOR), driving: gridStreet(CAR_UV) };
function fakeTile() {
  const E = 4096, B = 512, rect = (x, y, w, h) => [x, y, x + w, y, x + w, y + h, x, y + h], streets = [], houses = [], labels = [], doors = [];
  const river = y => y > 2650 && y < 3500, park = (x, y) => x >= B && x < 3 * B && y >= B && y < 2 * B;
  for (let i = 0; i < E / B; i++) {
    const c = i * B + B / 2, kv = i === 4 ? 'primary' : i === 2 ? 'tertiary' : 'residential', kh = i === 3 ? 'secondary' : 'residential';
    // a street has a point at every crossing, as in real map data (that is how streets are known to meet)
    const stops = [0, ...Array.from({ length: E / B }, (_, k) => k * B + B / 2), E];
    streets.push({ type: 2, props: { kind: kv }, paths: [stops.flatMap(s => [c, s])] }); labels.push({ type: 2, props: { kind: kv, name: V_NAMES[i] }, paths: [[c, 0, c, E]] });
    streets.push({ type: 2, props: { kind: kh }, paths: [stops.flatMap(s => [s, c])] }); labels.push({ type: 2, props: { kind: kh, name: H_NAMES[i] }, paths: [[0, c, E, c]] });
    for (let j = 0; j < E / B; j++) for (const [dx, dy] of [[70, 70], [300, 80], [80, 300], [290, 290]]) {
      const x = i * B + B / 2 + dx, y = j * B + B / 2 + dy; if (x + 150 < E && y + 120 < E && !river(y) && !river(y + 120) && !park(x, y)) { houses.push({ type: 3, paths: [rect(x, y, 140, 110)] }); doors.push({ type: 1, props: { housenumber: String(doors.length + 20) }, paths: [[x + 70, y + 55]] }); }
    }
  }
  doors.push({ type: 1, props: { housenumber: '7a' }, paths: [DOOR] });
  // a named footpath right under the car: nearer than any street, and still not the address
  labels.push({ type: 2, props: { kind: 'footway', name: 'Trampelpfad' }, paths: [[CAR_UV[0] - 300, CAR_UV[1], CAR_UV[0] + 300, CAR_UV[1]]] });
  streets.push({ type: 2, props: { kind: 'rail', rail: true }, paths: [[0, 2440, 1365, 2500, 2730, 2380, E, 2440]] });
  streets.push({ type: 2, props: { kind: 'footway' }, paths: [[600, 620, 900, 900, 1400, 760]] });
  const T = pb();
  T.msg(3, mvtLayer('land', [{ type: 3, props: { kind: 'park' }, paths: [rect(B + 60, B + 60, 2 * B - 120, B - 120)] }]));
  T.msg(3, mvtLayer('water_polygons', [{ type: 3, props: { kind: 'river' }, paths: [[0, 3000, 1365, 3150, 2730, 2850, E, 3000, E, 3260, 2730, 3110, 1365, 3410, 0, 3260]] }]));
  T.msg(3, mvtLayer('street_polygons', [{ type: 3, props: { kind: 'pedestrian' }, paths: [rect(2100, 1860, 180, 150)] }]));
  T.msg(3, mvtLayer('buildings', houses));
  T.msg(3, mvtLayer('streets', streets));
  T.msg(3, mvtLayer('street_labels', labels));
  T.msg(3, mvtLayer('addresses', doors));
  T.msg(3, mvtLayer('place_labels', [{ type: 2, props: { kind: 'village' }, paths: [[10, 10, 20, 20]] }]));   // a layer the card does not read
  return new Uint8Array(T.a);
}
const TILE = fakeTile(), fetchLog = []; window.__fetch = fetchLog;
async function fetchWithAuth(path) {
  fetchLog.push(path);
  if (typeof window.__tiles === 'function') return window.__tiles(path);   // a page script may serve the tiles itself (to try real ones locally)
  if (q.get('mapfail') || !/^\/api\/map_tiles\/vector\/\d+\/\d+\/\d+\.mvt$/.test(path)) return { ok: false, status: 404 };
  return { ok: true, status: 200, arrayBuffer: async () => TILE.buffer.slice(0) };
}
// ?lag=segundos: atraso da Tesla Custom a mostrar o novo estado do clima (no mockup, 30 s com a opção Tesla Custom)
let LAG = (+q.get('lag') || 0) * 1000, lagT;
window.__calls = log;
const card = document.createElement('garage-for-tesla-ro-card');
let hass;
// idioma do HA: ?lang=en (no mockup muda com a opção "Idioma"); 'en' é o que o HA usa com o perfil em English
let LANG = q.get('lang') || 'pt-PT';
const isPT = () => LANG.toLowerCase().startsWith('pt');
const isDE = () => LANG.toLowerCase().startsWith('de');
// sistema de unidades do HA: ?units=imperial (no mockup muda com a opção "Unidades")
// os estados guardam-se sempre em métrico; com imperial o HA entrega-os já convertidos (milhas, mph, °F, psi), como faz quando o sistema é "US customary"
let IMP = q.get('units') === 'imperial';
const r1 = x => Math.round(x * 10) / 10, cToF = c => c * 9 / 5 + 32, fToC = f => (f - 32) * 5 / 9;
const CONV = { km: ['mi', v => v * 0.621371], 'km/h': ['mph', v => v * 0.621371], '°C': ['°F', cToF], bar: ['psi', v => v * 14.5038] };
function view(s) {
  if (!IMP) return s;
  const a = s.attributes, c = CONV[a.unit_of_measurement];
  if (c) { const n = parseFloat(s.state); return { ...s, state: isNaN(n) ? s.state : String(r1(c[1](n))), attributes: { ...a, unit_of_measurement: c[0] } }; }
  if (s.entity_id.startsWith('climate.')) {   // clima em °F: graus inteiros, de 1 em 1
    const F = v => v == null ? v : Math.round(cToF(v));
    return { ...s, attributes: { ...a, temperature: F(a.temperature), min_temp: F(a.min_temp), max_temp: F(a.max_temp), current_temperature: a.current_temperature == null ? a.current_temperature : r1(cToF(a.current_temperature)), target_temp_step: 1 } };
  }
  return s;
}
const UNITS = () => IMP
  ? { length: 'mi', temperature: '°F', pressure: 'psi', mass: 'lb', volume: 'gal', wind_speed: 'mph', accumulated_precipitation: 'in' }
  : { length: 'km', temperature: '°C', pressure: 'Pa', mass: 'g', volume: 'L', wind_speed: 'm/s', accumulated_precipitation: 'mm' };
function push() {
  hass = { states: Object.fromEntries(Object.entries(states).map(([k, s]) => [k, view(s)])), entities, config: { version: '2026.11.2', unit_system: UNITS() }, devices: {
      ...(INTEG !== 'teslamate' ? { [DEV]: FLEET_DE() ? { id: DEV, name: null, name_by_user: q.get('name') || 'Model Y', manufacturer: 'Tesla', model: 'Model Y' } : { id: DEV, name: 'K.I.T.T.', name_by_user: q.get('name') || 'K.I.T.T.', manufacturer: 'Tesla', model: 'Model 3' } } : {}),
      ...(INTEG === 'teslamate' || INTEG === 'fleet_tm' ? { [TM]: { id: TM, name: 'K.I.T.T.', name_by_user: null, manufacturer: 'Tesla', model: 'Model 3 LR' } } : {}) },
    locale: { language: LANG }, language: LANG, themes: { darkMode: q.get('theme') !== 'light' },
    formatEntityState: s => s.state === 'home' ? (isPT() ? 'Casa' : isDE() ? 'Zuhause' : 'Home') : s.state,
    callWS, fetchWithAuth,
    callService: async (d, s, data) => {
      log.push([d, s, data]); await new Promise(r => setTimeout(r, 500));
      const id = data.entity_id, cur = states[id]; if (!cur) return;
      // homeassistant.update_entity (the refresh button): an awake car gives a new reading, a sleeping one is only asked whether it is online
      if (d === 'homeassistant' && s === 'update_entity') { if (!q.get('asleep')) { const t = new Date().toISOString(); states[id] = { ...cur, last_changed: t, last_updated: t }; } push(); return; }
      const set = v => { states[id] = { ...cur, state: v }; };
      if (d === 'lock') set(s === 'lock' ? 'locked' : 'unlocked');
      if (d === 'switch') set(s === 'turn_on' ? 'on' : 'off');
      if (d === 'cover') {
        const f = cur.attributes.supported_features; // recusa como o HA quando a entidade não aceita o comando
        if (f != null && ((s === 'open_cover' && !(f & 1)) || (s === 'close_cover' && !(f & 2)))) throw new Error(`Entity ${id} does not support action cover.${s}`);
        set(s === 'open_cover' ? 'open' : 'closed');
      }
      if (d === 'climate') {
        const f = cur.attributes.supported_features || 0; // recusa como o HA quando a entidade não aceita o comando
        if ((s === 'turn_on' && !(f & 128)) || (s === 'turn_off' && !(f & 256))) throw new Error(`Entity ${id} does not support action climate.${s}`);
        if (s === 'set_temperature') states[id] = { ...cur, attributes: { ...cur.attributes, temperature: IMP ? fToC(data.temperature) : data.temperature } };   // com imperial o cartão envia °F
        else if (s === 'set_hvac_mode' && LAG) { clearTimeout(lagT); lagT = setTimeout(() => { states[id] = { ...states[id], state: data.hvac_mode }; push(); }, LAG); } // Tesla Custom: o HA só sabe na leitura seguinte (fica o último pedido)
        else if (s === 'set_hvac_mode') set(data.hvac_mode); else set(s === 'turn_on' ? 'heat_cool' : 'off');
      }
      if (d === 'select') set(data.option);
      if (d === 'number') set(String(data.value));
      push();
    } };
  card.hass = hass;
}
extra = await glbFor(MODEL);
const tmCfg = () => INTEG === 'fleet_tm' ? { teslamate_device_id: TM } : {};
card.setConfig({ car_model: MODEL, color: q.get('color') || 'pearl_white', interior: q.get('int') || 'white', theme: q.get('theme') || 'auto', ...extra, ...(q.get('wc') ? { charger: q.get('wc') } : {}), ...tmCfg(), ...(q.get('fb') === '0' ? { feedback: false } : {}), ...(q.get('nocar') ? { device_id: 'none' } : {}), ...(q.get('h') ? { height: q.get('h') } : {}),
  // ?ro=1 read-only · ?info=security,charging (or none) · ?ip=side|bottom · ?cfglang=de (the card's own language option) · ?nomenu=1 no controls at all
  ...(q.get('ro') ? { readonly: true } : {}), ...(q.get('info') ? { info: q.get('info') === 'none' ? false : q.get('info').split(',') } : {}),
  ...(q.get('cfglang') ? { language: q.get('cfglang') } : {}), ...(q.get('nomenu') ? { menu: [], shortcuts: [] } : {}), ...(q.get('fps') ? { fps: +q.get('fps') } : {}), ...(q.get('refresh') === '0' ? { refresh: false } : {}), ...(q.get('lastknown') === '0' ? { last_known: false } : {}),
  ...(q.get('plate') ? { plate: q.get('plate'), plate_country: q.get('platec') || '' } : {}),   // ?plate=GF%20T%202026E&platec=D
  // mini-map: ?map=0|1 (default: on in read-only mode) · ?mappos=bottom-left · ?mapspan=800 (metres)
  ...(q.get('tags') ? { tags: q.get('tags') } : {}), ...(q.get('scale') ? { scale: +q.get('scale') } : {}),   // ?tags=alerts|always|none, ?scale=1.3
  ...(q.get('notes') ? { release_notes: q.get('notes') === '1' } : {}),   // ?notes=0: the software version is not a link
  ...(q.get('mapdest') ? { map_destination: q.get('mapdest') === '1' } : {}),   // ?mapdest=0: the destination is not shown on the map
  ...(q.get('addr') ? { map_address: q.get('addr') === '1' } : {}), ...(q.get('addrent') ? { entities: { address: q.get('addrent') } } : {}),   // ?addr=0: no address; ?addrent=sensor.x: the address is that entity's state
  ...(q.get('map') ? { map: q.get('map') === '1' } : {}), ...(q.get('mappos') ? { map_position: q.get('mappos') } : {}), ...(q.get('mapspan') ? { map_span: +q.get('mapspan') } : {}) });
// for tests: change a state (and its attributes) as Home Assistant would, e.g. __set('device_tracker.car_model_y_standort', null, { latitude: 50.001 })
window.__set = (id, state, attrs) => { const cur = states[id]; if (!cur) return false; states[id] = { ...cur, state: state == null ? cur.state : state, attributes: { ...cur.attributes, ...(attrs || {}) } }; push(); return true; };
push();
document.getElementById('app').appendChild(card);
window.__card = card;

// editor do cartão num painel por cima (mockup: opção "Editor"; teste: ?ed=1)
const edPanel = document.createElement('div'); edPanel.id = 'edpanel'; edPanel.style.display = 'none';
const edCss = document.createElement('style');
edCss.textContent = `#edpanel{position:fixed;z-index:50;right:16px;top:64px;width:380px;max-width:calc(100vw - 32px);max-height:calc(100vh - 80px);overflow:auto;box-sizing:border-box;padding:16px 18px;border-radius:14px;background:#1c1c1e;color:#e6e6e6;font:14px/1.4 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;box-shadow:0 10px 40px rgba(0,0,0,.5)}
#edpanel h3{margin:0 0 12px;font-size:16px}#edpanel .hf{display:block;margin-bottom:14px}#edpanel .hl{display:block;font-size:12px;color:#9aa0a8;margin-bottom:4px}
#edpanel select,#edpanel input:not([type=checkbox]){width:100%;box-sizing:border-box;padding:8px 10px;border-radius:8px;border:1px solid #3a3a3c;background:#2c2c2e;color:#fff;font:inherit}
#edpanel .hh{display:block;margin-top:5px;font-size:12px;color:#9aa0a8}#edpanel .hm{display:flex;flex-wrap:wrap;gap:4px 12px;font-size:13px}
body.light #edpanel{background:#fff;color:#1b1d20}body.light #edpanel select,body.light #edpanel input:not([type=checkbox]){background:#fff;color:#111;border-color:#ccc}`;
document.head.appendChild(edCss); document.body.appendChild(edPanel);
let edCfg = null, edEl = null;
function showEditor() {
  if (!edEl) {
    edEl = document.createElement('garage-for-tesla-ro-card-editor');
    edEl.addEventListener('config-changed', e => { edCfg = e.detail.config; card.setConfig({ ...edCfg, ...extra }); edEl.setConfig(edCfg); });
    edPanel.innerHTML = '<h3></h3>'; edPanel.appendChild(edEl);
  }
  edPanel.querySelector('h3').textContent = isPT() ? 'Editor do cartão' : isDE() ? 'Karten-Editor' : 'Card editor';
  const base = { car_model: card._config.car_model, color: card._config.color, interior: card._config.interior || 'white', theme: card._config.theme, ...(card._config.charger ? { charger: card._config.charger } : {}), ...tmCfg() };
  edEl.hass = hass; edEl.setConfig(base);
}
if (q.get('ed')) { edPanel.style.display = ''; showEditor(); }

// barra de demonstração (só no mockup publicado)
if (demo) {
  // imitação dos formulários de .github/ISSUE_TEMPLATE (os verdadeiros só existem depois de publicados)
  const FORMS = {
    'problem.yml': { name: 'Report a problem', intro: 'Thanks for helping!', f: [['What happened? *', 'What did you do, and what did the card show?', 4], ['What did you expect?', '', 2], ['Screenshot (optional)', 'Drag or paste an image here.', 2]] },
    'suggestion.yml': { name: 'Suggest an idea', intro: 'Thanks for the idea!', f: [['What would you like to see? *', '', 5]] },
  };
  card.shadowRoot.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('.fb a'); if (!a) return;
    e.preventDefault();
    const u = new URL(a.href), f = FORMS[u.searchParams.get('template')], dk = !document.body.classList.contains('light');
    const C = dk ? { bg: '#16181d', fg: '#e6e6e6', s: '#9aa0a8', l: '#343a43', i: '#0e1014' } : { bg: '#fff', fg: '#1b1d20', s: '#5b626b', l: '#cfd4da', i: '#fff' };
    const ta = (rows, v) => { const t = document.createElement('textarea'); t.rows = rows; t.value = v || ''; t.style.cssText = `width:100%;box-sizing:border-box;margin-top:6px;padding:8px 10px;border-radius:8px;border:1px solid ${C.l};background:${C.i};color:${C.fg};font:14px/1.45 inherit;font-family:inherit;resize:vertical`; return t; };
    const o = document.createElement('div'); o.id = 'fbmock'; o.style.cssText = 'position:fixed;inset:0;z-index:99;background:rgba(0,0,0,.55);overflow:auto;padding:24px 16px;box-sizing:border-box';
    const p = document.createElement('div'); p.style.cssText = `max-width:640px;margin:0 auto;padding:20px;box-sizing:border-box;border-radius:14px;background:${C.bg};color:${C.fg};font-size:14px;line-height:1.45`;
    p.innerHTML = `<div style="padding:8px 12px;border-radius:8px;margin-bottom:16px;background:rgba(255,159,10,.18);font-size:13px">${isPT() ? 'Imitação só para o protótipo: no cartão a sério abre o formulário no GitHub. Nada é enviado daqui.' : 'Prototype only: the real card opens this form on GitHub. Nothing is sent from here.'}</div><h2 style="margin:0 0 4px;font-size:20px">${f.name}</h2><p style="margin:0 0 16px;color:${C.s}">${f.intro} English or Portuguese, as you prefer. <i>(Podes escrever em português.)</i><br>This page is public: please leave out your licence plate, VIN and location.</p>`;
    const add = (l, d, t) => { const w = document.createElement('label'); w.style.cssText = 'display:block;margin-bottom:16px'; w.innerHTML = `<b>${l}</b>${d ? `<div style="color:${C.s};font-size:13px">${d}</div>` : ''}`; w.appendChild(t); p.appendChild(w); };
    add('Title *', '', ta(1)); f.f.forEach(([l, d, r]) => add(l, d, ta(r)));
    const info = u.searchParams.get('info') || ''; add('Card details', 'Filled in by the card. You can change or delete anything here.', ta(info.split('\n').length, info));
    const b = document.createElement('button'); b.textContent = isPT() ? 'Fechar' : 'Close'; b.style.cssText = `width:100%;height:44px;border:0;border-radius:10px;font:600 15px inherit;font-family:inherit;background:${C.fg};color:${C.bg};cursor:pointer`; b.onclick = () => o.remove(); p.appendChild(b);
    o.appendChild(p); document.body.appendChild(o);
  });
  const C = { model: MODEL, theme: 'dark', color: 'pearl_white', interior: 'white', chg: 'off', wc: 'plugged', mobile: false };
  // textos da barra nos dois idiomas (em inglês, as mesmas palavras do cartão: colour, tyre)
  const BAR = {
    pt: { lang: 'Idioma', units: 'Unidades', metric: 'Métricas (km)', imperial: 'Imperiais (milhas)', model: 'Modelo', theme: 'Tema', dark: 'Escuro', light: 'Claro', color: 'Cor', int: 'Interior', white: 'Branco', black: 'Preto',
      chg: 'Carga', off: 'Cabo desligado', wc: 'A carregar (normal)', stopped: 'Cabo ligado, sem carregar', sc: 'A carregar (Supercharger)',
      wcl: 'Carregador', plugged: 'Só com o cabo ligado', always: 'Sempre', never: 'Nunca',
      tw: 'Aviso de pneu', door: 'Porta aberta', unl: 'Destrancado', mob: 'Telemóvel', intg: 'Integração', tmOnly: 'Só TeslaMate', ed: 'Editor' },
    en: { lang: 'Language', units: 'Units', metric: 'Metric (km)', imperial: 'Imperial (miles)', model: 'Model', theme: 'Theme', dark: 'Dark', light: 'Light', color: 'Colour', int: 'Interior', white: 'White', black: 'Black',
      chg: 'Charging', off: 'Cable unplugged', wc: 'Charging (normal)', stopped: 'Plugged in, not charging', sc: 'Charging (Supercharger)',
      wcl: 'Charger', plugged: 'Only when plugged in', always: 'Always', never: 'Never',
      tw: 'Tyre warning', door: 'Door open', unl: 'Unlocked', mob: 'Phone', intg: 'Integration', tmOnly: 'TeslaMate only', ed: 'Editor' },
    de: { lang: 'Sprache', units: 'Einheiten', metric: 'Metrisch (km)', imperial: 'Imperial (Meilen)', model: 'Modell', theme: 'Design', dark: 'Dunkel', light: 'Hell', color: 'Lackfarbe', int: 'Innenraum', white: 'Weiß', black: 'Schwarz',
      chg: 'Laden', off: 'Kabel nicht eingesteckt', wc: 'Lädt (normal)', stopped: 'Eingesteckt, lädt nicht', sc: 'Lädt (Supercharger)',
      wcl: 'Ladestation', plugged: 'Nur wenn eingesteckt', always: 'Immer', never: 'Nie',
      tw: 'Reifenwarnung', door: 'Tür offen', unl: 'Entriegelt', mob: 'Handy', intg: 'Integration', tmOnly: 'Nur TeslaMate', ed: 'Editor' },
  };
  const colOpts = () => MODELS[C.model].colors.map(k => `<option value="${k}"${k === C.color ? ' selected' : ''}>${t(hass, k)}</option>`).join('');
  const bar = () => {
    const L = BAR[isPT() ? 'pt' : isDE() ? 'de' : 'en'];
    document.documentElement.lang = LANG;
    demo.innerHTML = `<b>Mockup · Garage for Tesla</b><span class="sp"></span>
    <label>${L.lang} <select id="dLang"><option value="pt-PT">Português</option><option value="en">English</option><option value="de">Deutsch</option></select></label>
    <label>${L.units} <select id="dUnits"><option value="metric">${L.metric}</option><option value="imperial">${L.imperial}</option></select></label>
    <label>${L.model} <select id="dModel">${Object.entries(MODELS).map(([k, m]) => `<option value="${k}">${m.name}</option>`).join('')}</select></label>
    <label>${L.theme} <select id="dTheme"><option value="dark">${L.dark}</option><option value="light">${L.light}</option></select></label>
    <label>${L.color} <select id="dColor">${colOpts()}</select></label>
    <label>${L.int} <select id="dInt"><option value="white">${L.white}</option><option value="black">${L.black}</option></select></label>
    <label>${L.chg} <select id="dChg"><option value="off">${L.off}</option><option value="wc">${L.wc}</option><option value="stopped">${L.stopped}</option><option value="sc">${L.sc}</option></select></label>
    <label>${L.wcl} <select id="dWc"><option value="plugged">${L.plugged}</option><option value="always">${L.always}</option><option value="off">${L.never}</option></select></label>
    <label><input type="checkbox" id="dTw"> ${L.tw}</label>
    <label><input type="checkbox" id="dDoor"> ${L.door}</label>
    <label><input type="checkbox" id="dUnl"> ${L.unl}</label>
    <label><input type="checkbox" id="dMob"> ${L.mob}</label>
    <label>${L.intg} <select id="dIntg"><option value="tessie">Tessie / Teslemetry / Fleet</option><option value="custom">Tesla Custom</option><option value="teslamate">${L.tmOnly}</option><option value="fleet_tm">Tesla Fleet + TeslaMate</option></select></label>
    <label><input type="checkbox" id="dEd"> ${L.ed}</label>`;
    // repõe o que estava escolhido
    const $ = id => demo.querySelector('#' + id);
    $('dLang').value = isPT() ? 'pt-PT' : isDE() ? 'de' : 'en'; $('dUnits').value = IMP ? 'imperial' : 'metric';$('dModel').value = C.model; $('dTheme').value = C.theme; $('dInt').value = C.interior;
    $('dChg').value = C.chg; $('dWc').value = C.wc; $('dIntg').value = INTEG;
    $('dTw').checked = !!C.tw; $('dDoor').checked = !!C.door; $('dUnl').checked = !!C.unl; $('dMob').checked = !!C.mobile; $('dEd').checked = !!C.ed;
  };
  bar();
  const app = document.getElementById('app');
  const apply = () => {
    card.setConfig({ car_model: C.model, color: C.color, interior: C.interior, theme: C.theme, charger: C.wc, ...extra, ...tmCfg() });
    const plugged = C.chg !== 'off', charging = C.chg === 'wc' || C.chg === 'sc'; FAST = C.chg === 'sc';
    const chg = charging ? 'charging' : plugged ? 'stopped' : 'disconnected';
    const put = (id, st) => { if (states[id]) states[id] = { ...states[id], state: st }; };
    put('sensor.' + P + 'potencia_do_carregador', charging ? (FAST ? '148' : '10.8') : '0'); put('sensor.' + P + 'corrente_do_carregador', charging && !FAST ? '16' : '0');
    put('sensor.' + TP + 'charger_actual_current', charging && !FAST ? '16' : '0');
    if (INTEG !== 'teslamate') {
      const cab = 'binary_sensor.' + P + (CUSTOM ? 'charger' : 'cabo_de_carregamento'), sw = 'switch.' + P + (CUSTOM ? 'charger' : 'carregar');
      if (!CUSTOM) states['sensor.' + P + 'a_carregar'] = { ...states['sensor.' + P + 'a_carregar'], state: chg };
      states[cab] = { ...states[cab], state: plugged ? 'on' : 'off', attributes: CUSTOM ? { ...states[cab].attributes, charging_state: TC_STATE[chg], ...tcFast(plugged) } : states[cab].attributes };
      states[sw] = { ...states[sw], state: charging ? 'on' : 'off' };
      states['binary_sensor.' + P + 'aviso_de_pressao_do_pneu_traseiro_esquerdo'] = { ...states['binary_sensor.' + P + 'aviso_de_pressao_do_pneu_traseiro_esquerdo'], state: C.tw ? 'on' : 'off' };
      states['sensor.' + P + 'pressao_do_pneu_traseiro_esquerdo'] = { ...states['sensor.' + P + 'pressao_do_pneu_traseiro_esquerdo'], state: C.tw ? '2.4' : '2.9' };
      states['binary_sensor.' + P + 'porta_da_frente_do_condutor'] = { ...states['binary_sensor.' + P + 'porta_da_frente_do_condutor'], state: C.door ? 'on' : 'off' };
    }
    // TeslaMate: os mesmos interruptores do mockup
    put('sensor.' + TP + 'charging_state', charging ? 'Charging' : plugged ? 'Stopped' : 'Disconnected'); put('binary_sensor.' + TP + 'charging_state', charging ? 'on' : 'off');
    put('sensor.' + TP + 'state', charging ? 'Charging' : 'Online'); put('sensor.' + TP + 'charger_power', charging ? (FAST ? '148' : '11') : '0');
    put('binary_sensor.' + TP + 'plugged_in', plugged ? 'on' : 'off'); put('binary_sensor.' + TP + 'charge_port_door_open', plugged ? 'on' : 'off');
    put('binary_sensor.' + TP + 'tpms_soft_warning_rl', C.tw ? 'on' : 'off'); put('sensor.' + TP + 'tpms_pressure_rl', C.tw ? '2.4' : '2.9');
    put('binary_sensor.' + TP + 'driver_front_door_open', C.door ? 'on' : 'off'); put('binary_sensor.' + TP + 'doors_open', C.door ? 'on' : 'off');
    put('lock.' + P + 'fechadura', C.unl ? 'unlocked' : 'locked'); put('binary_sensor.' + TP + 'locked', C.unl ? 'on' : 'off');
    LAG = CUSTOM ? 30000 : 0;   // Tesla Custom: o HA só sabe do clima na leitura seguinte
    app.classList.toggle('mobile', C.mobile);
    document.body.classList.toggle('light', C.theme === 'light');
    push();
    edPanel.style.display = C.ed ? '' : 'none'; if (C.ed) showEditor();   // depois do push: o editor recebe o hass com o idioma certo
  };
  // um só ouvinte para a barra toda (a barra é refeita quando se muda o idioma)
  demo.addEventListener('change', async e => {
    const el = e.target, v = el.type === 'checkbox' ? el.checked : el.value;
    switch (el.id) {
      case 'dLang': LANG = v; push(); bar(); apply(); return;
      case 'dModel':
        el.disabled = true; C.model = v;
        if (!MODELS[C.model].colors.includes(C.color)) C.color = MODELS[C.model].colors[0];
        demo.querySelector('#dColor').innerHTML = colOpts();
        extra = await glbFor(C.model); el.disabled = false; break;
      case 'dUnits': IMP = v === 'imperial'; break;
      case 'dTheme': C.theme = v; break;
      case 'dColor': C.color = v; break;
      case 'dInt': C.interior = v; break;
      case 'dChg': C.chg = v; break;
      case 'dWc': C.wc = v; break;
      case 'dTw': C.tw = v; break;
      case 'dDoor': C.door = v; break;
      case 'dUnl': C.unl = v; break;
      case 'dMob': C.mobile = v; break;
      case 'dIntg': INTEG = v; CUSTOM = INTEG === 'custom'; setup(); break;
      case 'dEd': C.ed = v; break;
      default: return;
    }
    apply();
  });
  apply();
}
