"""Read-only mode: no command can leave the card, the tags show states, the info shows the car as pictures.

Usage:  python test/readonly.py [output_dir]
Needs:  npm run build   and   python -m http.server 8765   (both in the repo root)

Checks (exit code 1 if one fails):
  1. Zero service calls: every element is clicked, the keyboard is used, and the command functions are called directly.
  2. The only WebSocket commands are two recorder reads (statistics_during_period, history_during_period), each at most once.
  3. Tags say Closed / Open / Locked / Unlocked; an open cover is orange. No menu, no menu button, no dialog.
  4. Info without tables: a big shield, a wide climate tile (inside and outside temperature, seats, wheel and defrost as
     coloured symbols), a tile each for overheat protection and sentry mode, a card for charging (today, last, month, battery bar, battery heater) and one for
     driving (today, consumption on a scale, loss while parked, last trip); the car's state as lines under the header.
     Unknown values are left out; no tyre block.
  5. Layout: on a wide card (tablet) everything over the stage, nothing scrolls, the map on the right; on a narrow card
     (phone) the tiles under the stage, the page scrolls (vertical swipes scroll, sideways ones turn the car).
  6. Without readonly the card still has its menu and still sends commands; with an empty menu the panel is gone.
  7. Source: callService exists once (in _call), callWS only in src/stats.js, src/trips.js and src/lastknown.js.
Screenshots of the main states are written to output_dir."""
import sys, os, re, asyncio
from playwright.async_api import async_playwright

URL = 'http://localhost:8765/test/index.html?'
DE = 'integ=fleet_de&model=modely_standard&plate=GF%20T%202026E&platec=D&lang=en&cfglang=de&int=black&theme=dark&h=640px'
RO = DE + '&ro=1'
ARGS = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']
fails = []
WS_OK = ('recorder/statistics_during_period', 'history/history_during_period')   # the only WebSocket commands the card may send: two reads of the recorder

def check(name, ok, detail=''):
    print(('  ok   ' if ok else '  FAIL ') + name + (('  -> ' + str(detail)) if detail != '' and not ok else ''))
    if not ok: fails.append(name)

# everything a finger, a mouse or a keyboard could do, plus the command functions themselves
POKE = """async () => {
  const c = window.__card, sr = c.shadowRoot;
  // every element is clicked except the refresh button and its icon: its one call is checked on its own (6e)
  for (const el of sr.querySelectorAll('*')) { if (el.closest('.rf')) continue; try { el.click(); } catch (e) {} }
  for (const el of sr.querySelectorAll('.pill, .ir, .isum, .alert, .menubtn, .scrim .yes, .sc, .sw, .cta')) {
    for (const ev of ['pointerdown', 'mousedown', 'pointerup', 'mouseup', 'click', 'dblclick']) el.dispatchEvent(new MouseEvent(ev, { bubbles: true, composed: true }));
    for (const key of ['Enter', ' ']) { el.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, composed: true })); el.dispatchEvent(new KeyboardEvent('keyup', { key, bubbles: true, composed: true })); }
  }
  for (const k of ['lock', 'frunk', 'trunk', 'charge_port', 'climate', 'sentry', 'windows', 'charge', 'defrost']) { try { c._act(k); } catch (e) {} }
  try { await c._call('lock', 'unlock', { entity_id: c._ent('lock') }, 'lock'); } catch (e) {}
  try { await c._climate(c._st('climate'), c._ent('climate'), 'climate'); } catch (e) {}
  try { c._confirm({ t: 'c_lock', m: 'm_lock', v: 'v_unlock' }, () => c._call('lock', 'unlock', { entity_id: c._ent('lock') })); c._closeConfirm(true); } catch (e) {}
  await new Promise(r => setTimeout(r, 1500));
  return { calls: window.__calls.length, ws: window.__ws.map(m => m.type) };
}"""

LOOK = """() => {
  const c = window.__card, sr = c.shadowRoot, r = sr.querySelector('.root'), cs = el => el ? getComputedStyle(el) : null;
  const shown = sel => { const el = sr.querySelector(sel); return !!el && cs(el).display !== 'none'; };
  const tag = i => { const t = sr.querySelectorAll('.tags .tag')[i]; return t ? { b: (t.querySelector('b') || {}).textContent || '', small: (t.querySelector('small') || {}).textContent || '', warn: t.classList.contains('warn'), pill: t.querySelector('.pill').tagName } : null; };
  const R = e => { if (!e) return null; const b = e.getBoundingClientRect(); return { x: Math.round(b.x), y: Math.round(b.y), w: Math.round(b.width), h: Math.round(b.height) }; };
  const name = s => s.className.replace(/.*isec-/, '');
  const live = [...sr.querySelectorAll('.info .isec')].filter(s => !s.hidden), vls = sr.querySelector('.vls');
  const secs = live.map(name); if (vls.children.length) secs.push('vehicle');
  // the figures of each card: value|word (+ good, ! warning)
  const kp = {}; for (const s of live) { const o = {}; for (const k of s.querySelectorAll('.kpi')) o[k.dataset.k] = k.querySelector('.n').textContent + '|' + k.querySelector('small').textContent + (k.classList.contains('warn') ? '!' : k.classList.contains('ok') ? '+' : ''); if (Object.keys(o).length) kp[name(s)] = o; }
  const ft = Object.fromEntries([...sr.querySelectorAll('.info .ft [data-k]')].map(x => [x.dataset.k, x.textContent + (x.classList.contains('warn') ? '!' : x.classList.contains('hl') ? '*' : '')]));
  const vl = Object.fromEntries([...vls.querySelectorAll('.vl')].map(x => [x.dataset.k, x.textContent]));
  const ce = sr.querySelector('.info .cl');
  const cl = ce ? { tone: ['off', 'heat', 'cool', 'on'].find(t => ce.classList.contains(t)) || '', big: (ce.querySelector('.ti .big') || {}).textContent || '', out: (ce.querySelector('.to span') || {}).textContent || '',
    cs: ce.querySelector('.cs').textContent, cx: [...ce.querySelectorAll('.cx')].map(x => x.dataset.k + '=' + x.textContent + (x.classList.contains('hl') ? '!' : '')) } : null;
  const tone = x => ['off', 'heat', 'cool', 'on', 'warn', 'alarm'].find(t => x.classList.contains(t)) || '';
  const tiles = [...sr.querySelectorAll('.info .tile')].map(x => ({ k: x.dataset.k, b: x.querySelector('b').textContent, sub: (x.querySelector('small') || {}).textContent || '', tone: tone(x) }));
  const chips = [...sr.querySelectorAll('.info .cl .ch')].map(x => ({ k: x.dataset.k, tone: tone(x), auto: !!x.querySelector('em'), text: x.textContent, title: x.title }));
  const sum = sr.querySelector('.isum');
  return { cls: r.className, menu: shown('.menu'), menubtn: shown('.menubtn'), scrim: sr.querySelector('.scrim').classList.contains('show'), info: shown('.info'), scredit: shown('.scredit'),
    credit: (sr.querySelector('.info .credit') || sr.querySelector('.scredit')).textContent, temps: sr.querySelector('.temps').textContent,
    buttonsInTags: sr.querySelectorAll('.tags button').length, tags: [0, 1, 2, 3].map(tag), tyres: sr.querySelector('.tyres').innerHTML, odo: sr.querySelector('.odo').innerHTML,
    sum: sum ? { text: sum.textContent, tone: sum.classList.contains('warn') ? 'warn' : 'ok', hero: sum.classList.contains('hero') } : null, secs, kp, ft, vl, cl, tiles, chips,
    pills: [...sr.querySelectorAll('.info .pl')].map(p => p.dataset.k + '=' + p.textContent + (p.classList.contains('hl') ? '!' : '')),
    trip: (sr.querySelector('.isec-drive [data-k=trip]') || {}).textContent || '', chg: !!sr.querySelector('.isec-charging .card.chg'),
    text: sr.querySelector('.info').textContent + ' ' + vls.textContent,
    cut: [...sr.querySelectorAll('.isum span, .pl span, .tile b, .kpi .n, .kpi small, .cs, .cx span, .ft span span, .card .hd em, .vl > span')].filter(e => e.scrollWidth > e.clientWidth + 1).map(e => e.textContent),
    pillsOut: [...sr.querySelectorAll('.tag:not(.hide) .pill')].map(e => e.getBoundingClientRect()).filter(b => b.top < 0 || b.left < 0 || b.right > r.clientWidth).length,
    camOff: (S => +S.camera.position.distanceTo(S.HOME.target.clone().addScaledVector(S.HOME.dir, S._homeDist())).toFixed(3))(c._scene),
    ui: +r.style.getPropertyValue('--ui'), tagsShown: getComputedStyle(sr.querySelector('.tags')).display === 'none' ? [] : [...sr.querySelectorAll('.tag:not(.hide) b')].map(b => b.textContent),
    right: c._scene.rightInset, bottom: c._scene.bottomInset, top: c._scene.topInset, status: sr.querySelector('.status').textContent, touch: c.$.canvas.style.touchAction,
    band: ['climate', 'charging', 'drive'].map(s => sr.querySelector('.isec-' + s)).filter(e => e && !e.hidden).map(R), shield: R(sr.querySelector('.isec-security')), hdr: R(sr.querySelector('.hdr')),
    stageH: sr.querySelector('.stage').clientHeight, rootH: r.clientHeight, rootW: r.clientWidth };
}"""

async def main(out):
    os.makedirs(out, exist_ok=True)
    async with async_playwright() as p:
        b = await (p.chromium.launch(channel='chrome', args=['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist']) if sys.platform == 'win32' else p.chromium.launch(executable_path='/usr/bin/google-chrome', args=ARGS))
        errors, outside = [], []

        # nothing may leave the test server: every other address is refused and noted (a tapped link would be one)
        async def guard(route):
            u = route.request.url
            if u.startswith(('http://localhost:8765/', 'data:', 'blob:')): await route.continue_()
            else: outside.append(u); await route.abort()

        async def page(qs, w=800, h=640, wait=6500):
            ctx = await b.new_context(viewport={'width': w, 'height': h}, device_scale_factor=1)
            await ctx.route('**/*', guard)
            pg = await ctx.new_page()
            pg.on('pageerror', lambda e: errors.append(f'{qs}: {e}'))
            await pg.goto(URL + qs)
            await pg.wait_for_function('() => window.__card && window.__card._scene && window.__card._scene.G && window.__card._scene.G.ready', timeout=60000)
            await pg.wait_for_timeout(wait)
            return pg

        async def shot(pg, name):
            await pg.evaluate('() => { const S = window.__card._scene; if (S) S.G.t0 = performance.now() - 200; }')   # the orange pulse of open parts peaks 0.6 s after t0
            # on a phone the card grows with its tiles; the test page has a fixed height, so let it grow here too
            await pg.evaluate("() => { for (const e of [document.documentElement, document.body, document.getElementById('app')]) if (e) e.style.height = 'auto'; }")
            await pg.wait_for_timeout(400)
            await pg.screenshot(path=os.path.join(out, name + '.png'), full_page=True, timeout=180000)

        import datetime
        # charged this month, as the test page invents it: 31.5 kWh every third day of the last 30, today 12.4 (so it depends on the date)
        _td = datetime.date.today(); _m = sum(12.4 if i == 29 else 31.5 if i % 3 == 0 else 0 for i in range(30) if (_td - datetime.timedelta(days=29 - i)).month == _td.month)
        MONTH_KWH = (f'{_m:.1f}'.replace('.', ',') if _m < 100 else str(round(_m))) + 'kWh'
        MONTH = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'][datetime.date.today().month - 1]
        T = r'\d\d:\d\d'
        print('1. Read-only, parked (800 x 640, a narrow card: tiles under the stage): zero service calls')
        pg = await page(RO)
        v = await pg.evaluate(LOOK)
        # the software version is the one thing that can be tapped: a plain link to the release notes of that version
        NOTES = 'https://www.notateslaapp.com/software-updates/version/%s/release-notes'
        LINKS = "() => [...window.__card.shadowRoot.querySelectorAll('.vls a.vlink')].map(e => [e.closest('.vl').dataset.k, e.getAttribute('href'), e.target, e.rel])"
        links = await pg.evaluate(LINKS)
        check('the software line links to the release notes of the installed version, in a new tab', links == [['software', NOTES % '2026.38.200', '_blank', 'noopener noreferrer']], links)
        outside.clear()
        box = await pg.evaluate("() => { const r = window.__card.shadowRoot.querySelector('.vls a.vlink').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }")
        await pg.mouse.click(box[0], box[1]); await pg.wait_for_timeout(800)
        check('a tap opens that page and nothing else; the dashboard stays', outside == [NOTES % '2026.38.200'] and pg.url.startswith(URL), (outside, pg.url))
        check('no map and no map request unless map: true', await pg.evaluate("() => window.__fetch.length === 0 && !window.__card.$.mmap.classList.contains('on') && !window.__card.$.mdot.classList.contains('on')"))
        check('no map credit without the map', 'OpenStreetMap' not in v['credit'], v['credit'])
        # real mouse clicks on every tag and in the middle of every tile and card
        for box in await pg.evaluate("() => [...window.__card.shadowRoot.querySelectorAll('.tag .pill, .info .cl, .info .tile, .info .card, .info .kpi')].map(e => { const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }).filter(p => p[1] < innerHeight)"):
            await pg.mouse.click(box[0], box[1])
        # the keyboard: Tab reaches the refresh button first (it is a real button), Enter presses it
        await pg.keyboard.press('Tab'); await pg.keyboard.press('Enter'); await pg.keyboard.press('Space')
        r = await pg.evaluate(POKE)
        calls = await pg.evaluate("() => window.__calls.map(c => c[0] + '.' + c[1] + ':' + (c[2].entity_id === window.__card._ent('battery')))")
        check('no service call after clicking and calling everything, except the one refresh by keyboard', calls == ['homeassistant.update_entity:true'], calls)
        check('only the two recorder reads on the WebSocket, each once more after the refresh', all(t in WS_OK for t in r['ws']) and all(r['ws'].count(t) <= 2 for t in WS_OK), r['ws'])
        check('no menu, no menu button, no dialog', not v['menu'] and not v['menubtn'] and not v['scrim'], v['cls'])
        check('tags are labels, not buttons', v['buttonsInTags'] == 0 and all(t and t['pill'] == 'DIV' for t in v['tags']), v['tags'])
        check('lock tag says "Verriegelt"', v['tags'][0]['small'] == 'Verriegelt' and not v['tags'][0]['warn'], v['tags'][0])
        check('closed frunk, trunk and charge port say "Geschlossen"', all(v['tags'][i]['small'] == 'Geschlossen' and not v['tags'][i]['warn'] for i in (1, 2, 3)), v['tags'])
        check('the shield: all closed and locked (green, big)', v['sum'] == {'text': 'Alles zu und verriegelt', 'tone': 'ok', 'hero': True}, v['sum'])
        check('five parts: shield, climate, charging, driving, and the car\'s state under the header', v['secs'] == ['security', 'climate', 'charging', 'drive', 'vehicle'], v['secs'])
        check('no pills: overheat protection and sentry mode have tiles of their own', v['pills'] == [], v['pills'])
        check('climate tile: inside big, outside beside it, off with the target from the separate sensor, no extra lines', v['cl'] == {'tone': 'off', 'big': '6°', 'out': '1°', 'cs': 'Aus · Ziel 20,5°', 'cx': []}, v['cl'])
        check('the header has no temperatures any more (both are in the climate tile)', v['temps'] == '', v['temps'])
        check('in the climate tile: driver, passenger, wheel, defrost as symbols, all off (grey), no words', [(x['k'], x['tone'], x['text']) for x in v['chips']] == [('seat_fl', 'off', 'A'), ('seat_fr', 'off', ''), ('steering_level', 'off', ''), ('defrost', 'off', '')], v['chips'])
        check('driver seat on automatic: "A" on its symbol only; each symbol says what it is when pointed at', [x['auto'] for x in v['chips']] == [True, False, False, False] and [x['title'] for x in v['chips']] == ['Fahrer: Aus', 'Beifahrer: Aus', 'Lenkrad: Aus', 'Entfrosten: Aus'], v['chips'])
        check('no rear seats while unavailable', not any(x['k'].startswith('seat_r') for x in v['chips']), v['chips'])
        check('a tile each: overheat protection with air conditioning (orange, it draws power), sentry mode off', [(x['k'], x['b'], x['sub'], x['tone']) for x in v['tiles']] == [('cop', 'Hitzeschutz', 'Mit Klimaanlage', 'warn'), ('sentry', 'Wächter', 'Aus', 'off')], v['tiles'])
        check('charging card: charged today big, the last charge (today), this month', v['kp'].get('charging') == {'today': '12,4kWh|heute geladen', 'last': '34,0kWh|zuletzt · heute', 'month': MONTH_KWH + '|' + MONTH}, v['kp'].get('charging'))
        check('charging card: cable, battery heater (off) and the limit under the battery bar', v['ft'] == {'cable': 'Nicht eingesteckt', 'heater': 'Batterieheizung aus', 'limit': 'Limit 100 %'}, v['ft'])
        dr = v['kp'].get('drive', {})
        check('driving card: today 51 km, 17,7 kWh/100 km (normal), 0,6 kWh used while parked (from the range), the last trip from the integration', dr.get('today') == '51km|heute gefahren' and dr.get('cons') == '17,7kWh/100 km|Verbrauch · normal' and re.fullmatch(r'−0,6kWh\|im Stand seit ' + T, dr.get('idle', '')) is not None and v['trip'] == 'Letzte Fahrt 51 km · 50 min', (dr, v['trip']))
        av = await pg.evaluate("() => { const b = window.__card.shadowRoot.querySelector('.isec-drive .scale b.avg'); return b ? [b.textContent, parseFloat(b.style.left)] : null; }")
        # the test history starts 40 hours ago: yesterday 28 km, today 51 km; the average over both, on the scale
        check('the average of the days the history reaches back (here 2) as a line on the scale, with its value', av is not None and re.fullmatch(r'Ø 2 Tage 1[67],\d', av[0]) is not None and 0 < av[1] < 100, av)
        check('the car\'s state under the header: online and as of when, odometer, software up to date', list(v['vl']) == ['status', 'odo', 'software'] and re.fullmatch(r'Online · Stand ' + T, v['vl']['status']) is not None and v['vl']['odo'] == '1.269 km' and v['vl']['software'] == 'Software 2026.38.200 · aktuell', v['vl'])
        check('nothing cut off', not v['cut'], v['cut'])
        check('every tag inside the card', v['pillsOut'] == 0, v['pillsOut'])
        check('range from the sensor that has a value (key order)', '284 km' in await pg.evaluate("() => window.__card.shadowRoot.querySelector('.rng').textContent"))
        check('no dash, no raw key, no "undefined"', not re.search(r'—|undefined|null|NaN|\bi_[a-z]', v['text']), v['text'])
        check('no tyre block without tyre values', v['tyres'] == '' and 'Reifen' not in v['text'])
        check('odometer only under the header, not in the footer', v['odo'] == '')
        check('3D model credit still visible', 'BloxBloger' in v['credit'] and 'CC BY-NC' in v['credit'], v['credit'])
        check('narrow card: the tiles are under the stage, the card grows with them', 'stack' in v['cls'] and 'dash' not in v['cls'] and min(b['y'] for b in v['band']) >= v['stageH'] and v['rootH'] > v['stageH'] + 300, (v['cls'], v['band'], v['stageH'], v['rootH']))
        check('narrow card: a vertical swipe over the car scrolls the page, a sideways one turns the car', v['touch'] == 'pan-y', v['touch'])
        check('the fly-in ended at the home view', v['camOff'] < .02, v['camOff'])
        await shot(pg, 'ro_800x640_parked'); await pg.close()

        print('2. Something open: driver door, frunk, unlocked')
        pg = await page(RO + '&door=1&frunk=1&lock=unlocked&win=1')
        v = await pg.evaluate(LOOK); r = await pg.evaluate(POKE)
        check('still no service call', r['calls'] == 0, r['calls'])
        check('the shield warns and names what is open', v['sum'] and v['sum']['tone'] == 'warn' and v['sum']['text'] == 'Entriegelt · Türen offen · Fenster offen · Frunk offen', v['sum'])
        check('nothing cut off', not v['cut'], v['cut'])
        check('frunk tag says "Offen" and is orange', v['tags'][1]['small'] == 'Offen' and v['tags'][1]['warn'], v['tags'][1])
        check('lock tag says "Entriegelt" and is orange', v['tags'][0]['small'] == 'Entriegelt' and v['tags'][0]['warn'], v['tags'][0])
        await shot(pg, 'ro_800x640_open'); await pg.close()

        print('3. Charging at home (AC)')
        pg = await page(RO + '&chg=charging')
        v = await pg.evaluate(LOOK); r = await pg.evaluate(POKE)
        ch = v['kp'].get('charging', {})
        check('still no service call', r['calls'] == 0, r['calls'])
        check('the charging card turns green and shows power and place, energy added, full at', v['chg'] and ch.get('power') == '11kW|Zuhause' and ch.get('added') == '+34,0kWh|Geladen' and re.fullmatch(T + r'\|Voll um', ch.get('full', '')) is not None, (v['chg'], ch))
        check('current and voltage under the bar, no cable line while charging', v['ft'].get('amps') == '16 A · 229 V' and 'cable' not in v['ft'], v['ft'])
        check('open charge port with the cable in is not a warning', v['sum']['tone'] == 'ok' and 'Ladeklappe' not in v['sum']['text'], v['sum'])
        check('while charging no "last charge"', 'last' not in ch and 'today' not in ch, ch)
        check('nothing cut off', not v['cut'], v['cut'])
        check('every tag inside the card', v['pillsOut'] == 0, v['pillsOut'])
        await shot(pg, 'ro_800x640_charging'); await pg.close()

        pg = await page(RO + '&chg=charging&fast=1&loc=not_home')
        v = await pg.evaluate(LOOK)
        check('Supercharger recognised', v['kp'].get('charging', {}).get('power', '').endswith('|Supercharger'), v['kp'].get('charging'))
        await pg.close()

        print('4. Asleep, update available, person in the car, sentry on')
        pg = await page(RO + '&asleep=1&upd=1&user=1&sentry=on')
        v = await pg.evaluate(LOOK)
        check('asleep, with the time of the last reading', re.fullmatch(r'Schläft · Stand ' + T, v['vl'].get('status', '')) is not None, v['vl'])
        check('nothing cut off', not v['cut'], v['cut'])
        check('installed version and the update', v['vl'].get('software') == 'Software 2026.38.200 · Update 2026.44.1', v['vl'])
        links = await pg.evaluate(LINKS)
        check('each of the two versions links to its own release notes', [l[1] for l in links] == [NOTES % '2026.38.200', NOTES % '2026.44.1'], links)
        check('person in the car: a pill under the shield', v['pills'] == ['person=Person im Auto!'], v['pills'])
        check('sentry mode on: its tile is red', [(x['sub'], x['tone']) for x in v['tiles'] if x['k'] == 'sentry'] == [('An', 'alarm')], v['tiles'])
        pk = await pg.evaluate("() => window.__card.shadowRoot.querySelectorAll('.info .tile .pk, .info [data-k=parked]').length")
        check('no energy per consumer in the tiles: the car does not report it, only the total in the drive card', pk == 0, pk)
        await shot(pg, 'ro_800x640_asleep'); await pg.close()

        print('5. No statistics / recorder refuses')
        for qs in ('&stats=0', '&statsfail=1'):
            pg = await page(RO + qs, wait=3000)
            v = await pg.evaluate(LOOK)
            check('without statistics with ' + qs + ': the last charge (from the sensor) is the big figure, nothing else', v['kp'].get('charging') == {'last': '34,0kWh|zuletzt'}, v['kp'].get('charging'))
            await pg.close()
        pg = await page(RO + '&hist=0', wait=3000)
        v = await pg.evaluate(LOOK)
        check('no history: the driving card has the last trip from the integration only', 'drive' not in v['kp'] and v['trip'] == 'Letzte Fahrt 51 km · 50 min' and 'drive' in v['secs'], (v['kp'].get('drive'), v['trip']))
        await pg.close()
        pg = await page(RO + '&hist=0&notrip=1', wait=3000)
        v = await pg.evaluate(LOOK)
        check('no history and no trip sensors: no driving card', 'drive' not in v['secs'] and len(v['band']) == 2, (v['secs'], v['band']))
        await pg.close()
        pg = await page(RO + '&notrip=1', wait=3000)
        v = await pg.evaluate(LOOK)
        check('no trip sensors: the last trip from the odometer history', re.fullmatch(r'Letzte Fahrt 51 km · \d+ min', v['trip']) is not None, v['trip'])
        await pg.close()

        print('6. Layouts')
        def dashed(v, label):
            # tablet: everything over the stage, nothing scrolls; the shield top right, the tiles in one row along the bottom
            b = v['band']
            check(label + ': over the stage, nothing scrolls', 'dash' in v['cls'] and 'stack' not in v['cls'] and v['rootH'] == v['stageH'] and v['touch'] == 'none', (v['cls'], v['rootH'], v['stageH'], v['touch']))
            check(label + ': the tiles in one row along the bottom, inside the card', len(b) == 3 and max(x['y'] for x in b) - min(x['y'] for x in b) <= 2 and all(x['y'] + x['h'] <= v['rootH'] for x in b) and b[0]['x'] < b[1]['x'] < b[2]['x'] and b[2]['x'] + b[2]['w'] <= v['rootW'], b)
            check(label + ': the shield top right, above the tiles', v['shield']['x'] > v['rootW'] / 2 and v['shield']['x'] + v['shield']['w'] <= v['rootW'] and v['shield']['y'] + v['shield']['h'] < min(x['y'] for x in b), v['shield'])
            check(label + ': the car keeps clear of the tiles', v['bottom'] >= v['rootH'] - min(x['y'] for x in b), (v['bottom'], b))
            check(label + ': nothing cut off, every tag inside the card', not v['cut'] and v['pillsOut'] == 0, (v['cut'], v['pillsOut']))
        pg = await page(RO, 1280, 800)
        v = await pg.evaluate(LOOK); dashed(v, '1280 x 640')
        await shot(pg, 'ro_1280x800_parked'); await pg.close()
        pg = await page(RO + '&chg=charging', 1280, 800); await shot(pg, 'ro_1280x800_charging'); await pg.close()
        # a long warning wraps to two lines: the labels on the car keep out from under the shield
        pg = await page(RO + '&door=1&frunk=1&lock=unlocked&win=1&sfl=high&wheel=1', 1280, 800)
        v = await pg.evaluate(LOOK)
        check('driver seat and wheel heating: their symbols red, the others grey', [(x['k'], x['tone']) for x in v['chips']] == [('seat_fl', 'heat'), ('seat_fr', 'off'), ('steering_level', 'heat'), ('defrost', 'off')] and v['chips'][0]['title'] == 'Fahrer: Hoch', v['chips'])
        ov = await pg.evaluate("""() => { const c = window.__card, R = e => e.getBoundingClientRect(), sh = R(c.shadowRoot.querySelector('.isec-security'));
          return { two: sh.height > 70, hit: [...c.$.tags.children].filter(t => !t.classList.contains('hide')).map(t => R(t.querySelector('.pill') || t))
            .filter(r => r.width && r.right > sh.left && r.left < sh.right && r.bottom > sh.top && r.top < sh.bottom).length }; }""")
        check('1280 x 800, a warning on two lines: no label on the car under the shield', ov['two'] and ov['hit'] == 0, ov)
        await shot(pg, 'ro_1280x800_open'); await pg.close()
        pg = await page(RO, 800, 1280)
        v = await pg.evaluate(LOOK)
        check('portrait tablet (800 px): tiles under the stage', 'stack' in v['cls'], v['cls'])
        await shot(pg, 'ro_800x1280_portrait'); await pg.close()
        pg = await page(RO.replace('&h=640px', ''), 400, 800)
        v = await pg.evaluate(LOOK)
        check('phone: tiles under the stage', 'narrow' in v['cls'] and 'stack' in v['cls'] and min(b['y'] for b in v['band']) >= v['stageH'], (v['cls'], v['band']))
        check('phone, all shut: no labels on the car (the tiles have it all), nothing cut off', v['tagsShown'] == [] and not v['cut'], (v['tagsShown'], v['cut']))
        dr, ch = v['kp'].get('drive', {}), v['kp'].get('charging', {})
        check('phone: shorter words (no day, no time, kWh without /100 km)', dr.get('cons') == '17,7kWh|/100 km · normal' and dr.get('idle') == '−0,6kWh|im Stand' and ch.get('last') == '34,0kWh|zuletzt' and v['trip'] == 'zuletzt 51 km · 50 min', (dr, ch, v['trip']))
        check('phone: the climate tile with four symbols, two tiles beside each other, the shield', len(v['chips']) == 4 and len(v['tiles']) == 2 and v['cl'] and v['sum']['hero'], (v['chips'], v['tiles'], v['cl']))
        gb = await pg.evaluate("() => [...window.__card.shadowRoot.querySelectorAll('.info .tile')].map(e => Math.round(e.getBoundingClientRect().y))")
        check('phone: overheat protection and sentry mode side by side', len(gb) == 2 and gb[0] == gb[1], gb)
        await shot(pg, 'ro_400_phone'); await pg.close()
        pg = await page(RO.replace('&h=640px', '') + '&frunk=1&lock=unlocked', 390, 760, wait=4500)
        v = await pg.evaluate(LOOK)
        check('phone, something open: just those labels, inside the card', v['tagsShown'] == ['Schloss', 'Frunk'] and v['pillsOut'] == 0, (v['tagsShown'], v['pillsOut']))
        await pg.close()
        pg = await page(RO.replace('&h=640px', '') + '&tags=always', 390, 760, wait=4500)
        v = await pg.evaluate(LOOK)
        check('phone, tags: always: all four labels, and none leaves the card', len(v['tagsShown']) == 4 and v['pillsOut'] == 0, (v['tagsShown'], v['pillsOut']))
        await pg.close()
        pg = await page(RO + '&tags=alerts&door=1', 800, 640, wait=3500)
        v = await pg.evaluate(LOOK)
        check('tags: alerts: nothing while lock, lids and port are as they should be', v['tagsShown'] == [], v['tagsShown'])
        await pg.close()
        pg = await page(RO + '&tags=none&frunk=1', 800, 640, wait=3500)
        check('tags: none: no labels at all', (await pg.evaluate(LOOK))['tagsShown'] == [])
        await pg.close()
        # a Full HD screen at 100 %: texts, labels and tiles grow with the card
        pg = await page(RO.replace('&h=640px', ''), 1920, 1024, wait=4500)
        v = await pg.evaluate(LOOK)
        check('1920 x 1024: header, labels and tiles are scaled up (about 1.4)', 1.35 <= v['ui'] <= 1.5, v['ui'])
        dashed(v, '1920 x 1024')
        await shot(pg, 'ro_1920x1024_parked'); await pg.close()
        pg = await page(RO.replace('&h=640px', ''), 1280, 744, wait=3500)
        check('1280 x 744: no scaling', (await pg.evaluate(LOOK))['ui'] == 1)
        await pg.close()
        pg = await page(RO.replace('&h=640px', ''), 1024, 600, wait=3500)
        v = await pg.evaluate(LOOK)
        check('1024 x 600 (a small tablet): everything a little smaller', .75 <= v['ui'] < 1, v['ui'])
        dashed(v, '1024 x 600')
        await shot(pg, 'ro_1024x600_parked'); await pg.close()
        pg = await page(RO.replace('&h=640px', '') + '&scale=1.3', 1280, 744, wait=3500)
        v = await pg.evaluate(LOOK)
        check('scale: 1.3 sets the factor by hand (the shield 440 px wide, times 1.3)', v['ui'] == 1.3 and abs(v['shield']['w'] - 572) <= 2, (v['ui'], v['shield']))
        await pg.close()
        pg = await page(DE.replace('&h=640px', ''), 1920, 1024, wait=3500)
        check('no scaling outside read-only mode', (await pg.evaluate(LOOK))['ui'] == 1)
        await pg.close()
        pg = await page(RO.replace('theme=dark', 'theme=light') + '&door=1', 1280, 800); await shot(pg, 'ro_1280x800_light_open'); await pg.close()
        pg = await page(RO + '&info=security,charging', 800, 640)
        v = await pg.evaluate(LOOK)
        check('info: [security, charging] shows the shield and the charging card, and reads no history', v['secs'] == ['security', 'charging'] and v['tiles'] == [] and 'history/history_during_period' not in await pg.evaluate('() => window.__ws.map(m => m.type)'), v['secs'])
        check('without the climate tile the temperatures stay in the header', v['temps'] == 'Innen 6° · Außen 1°', v['temps'])
        await pg.close()
        pg = await page(RO + '&info=none', 800, 640)
        v = await pg.evaluate(LOOK)
        check('info: false shows no panel, credit on the stage', not v['info'] and v['scredit'] and 'BloxBloger' in v['credit'], (v['info'], v['scredit']))
        await shot(pg, 'ro_800x640_no_panel'); await pg.close()

        FRAMES = "() => new Promise(res => { const S = window.__card._scene, f = S.opts.onFrame; let n = 0; S.opts.onFrame = () => { n++; f && f(); }; setTimeout(() => { S.opts.onFrame = f; res(n); }, 2000); })"
        pg = await page(RO + '&fps=10', 800, 640, wait=4000)
        n = await pg.evaluate(FRAMES)
        check('fps: 10 draws about 20 frames in 2 s', 10 <= n <= 26, n)
        await pg.close()

        print('6b. 3D pieces: doors and lids that open, licence plate, Standard trim')
        PARTS = """() => { const G = window.__card._scene.G, deg = r => Math.round(r * 180 / Math.PI);
          return { parts: Object.fromEntries((G.parts || []).map(p => [p.key, deg(p.pivot.rotation[p.axis])])), pieces: Object.fromEntries((G.parts || []).map(p => [p.key, p.pivot.children.length])),
            plates: (G.plates || []).map(m => m.visible), covers: (G.covers || []).length, zoom: +(window.__card._scene._openK || 0).toFixed(2),
            // the wheel cover: one shared relief with its normal map, 0.72 of the tyre across; the lettering on the tailgate's strip
            cover: (c => c ? { geo: (G.covers || []).every(x => x.children[0].geometry === c.children[0].geometry), maps: !!(c.children[0].material.normalMap && c.children[0].material.map), share: +(c.userData.gft.cr / c.userData.gft.tyreR).toFixed(2),
              mm: (p => { let top = -9; for (let i = 0; i < p.count; i++) top = Math.max(top, p.getZ(i)); return [p.getZ(0), top, p.getZ(p.count - 1)].map(z => Math.round(z * 264.5)); })(c.children[0].geometry.attributes.position) } : null)((G.covers || [])[0]),
            letters: G.rearText ? { on: G.rearText.visible, parent: G.rearText.parent.name, w: +G.rearText.geometry.parameters.width.toFixed(2) } : null,
            // tail lamps of the Standard: a band of light per side (down the outer edge, along the top), the model's own signature hidden
            bands: (G.tailBands || []).map(m => { m.geometry.computeBoundingBox(); const b = m.geometry.boundingBox; return { quads: m.geometry.index.count / 6, h: +(b.max.y - b.min.y).toFixed(2), w: +(b.max.z - b.min.z).toFixed(2), lit: (G.lightMats.TailLight || []).includes(m.material) }; }),
            ownLights: ['RearLightBar', 'TailLight'].reduce((n, k) => n + (G.mats[k] || []).filter(m => m.visible).length, 0),
            // front of the Standard: the lamp pods in the bumper corners are closed (their lens is painted like the bumper)
            painted: (G.mats.GlassLamp || []).filter(m => m.material === window.__card._scene.paintMat).length,
            light: G.courtesy ? +G.courtesy.intensity.toFixed(1) : -1, tub: !!G.tub,
            // is anything of the interior still standing in the driver's door opening? (the inner door panel used to: "a wall")
            wall: (G.mats.black_base || []).filter(m => m.visible && !/^hinge_/.test(m.parent.name)).reduce((n, m) => { const F = m.userData.gftIsl && m.userData.gftIsl.F, ix = m.geometry.index; if (!F || !ix) return n;
              for (let t = 0; t < ix.count; t += 3) { const i = ix.getX(t), j = ix.getX(t + 1), k = ix.getX(t + 2), x = (F[i * 3] + F[j * 3] + F[k * 3]) / 3, y = (F[i * 3 + 1] + F[j * 3 + 1] + F[k * 3 + 1]) / 3, z = (F[i * 3 + 2] + F[j * 3 + 2] + F[k * 3 + 2]) / 3; if (x > .48 && x < .62 && y > .38 && y < .6 && z > .1 && z < .2) n++; } return n; }, 0),   // the dashboard's end (x > .62) and the seat base (y < .38) belong there
            spokes: (G.mats.black222 || []).some(m => m.visible), bar: (G.mats.HeadLight || []).filter(m => !m.visible).length }; }"""
        pg = await page(RO + '&door=1&frunk=1', wait=4000)
        v = await pg.evaluate(PARTS)
        check('driver door and hood are swung open, everything else is shut', v['parts'] == {'frunk': 40, 'trunk': 0, 'df': -58, 'dr': 0, 'pf': 0, 'pr': 0}, v['parts'])
        check('each door carries its window, handle, mirror and inner panel', v['pieces']['df'] >= 9 and v['pieces']['dr'] >= 8 and v['pieces']['pf'] == v['pieces']['df'], v['pieces'])
        check('nothing of the interior is left standing in the door opening', v['wall'] == 0, v['wall'])
        check('courtesy light is on, front trunk has its tub', v['light'] > 1 and v['tub'], (v['light'], v['tub']))
        check('the camera backs off while something is open', v['zoom'] > .9, v['zoom'])
        check('plate shown at the front and the rear', v['plates'] == [True, True], v['plates'])
        same = await pg.evaluate("""() => { const S = window.__card._scene, pic = (t, c) => { S.setPlate(t, c); return S._plateMat.map.image.toDataURL(); };
          pic('XX 1', 'D');   // something else first, so every picture below is drawn afresh
          const a = pic('GF T 2026E', 'D'), b = pic('gf-t2026e', 'D'), c = pic('GF T 2026E', ''); S.setPlate('GF T 2026E', 'D'); return [a === b, a !== c]; }""")
        check('plate typed as "gf-t2026e" gives the same plate; without a country there is no EU band', same == [True, True], same)
        check('Standard trim: four wheel covers, no spokes, no light bar', v['covers'] == 4 and not v['spokes'] and v['bar'] == 1, v)
        check('the four covers are one relief with its two pictures, 0.72 of the tyre across', v['cover'] and v['cover']['geo'] and v['cover']['maps'] and v['cover']['share'] == .72, v['cover'])
        check('cover: the cap lies 5 mm under the crest of the fields, the edge 13 mm (heights over the edge: 8, 13, 0)', v['cover'] and v['cover']['mm'] == [8, 13, 0], v['cover'])
        check('Standard trim: a band of light on each tail lamp (down the outer edge and along the top), lit with the tail lights; the model\'s own signature is hidden',
              len(v['bands']) == 2 and all(b['quads'] == 24 and .08 <= b['h'] <= .16 and .14 <= b['w'] <= .2 and b['lit'] for b in v['bands']) and v['ownLights'] == 0, (v['bands'], v['ownLights']))
        check('Standard trim: the lamp pods in the front bumper are closed', v['painted'] >= 3, v['painted'])
        check('Standard trim: lettering on the strip of the tailgate, about 0.3 m wide, hung on the tailgate', v['letters'] and v['letters']['on'] and v['letters']['parent'] == 'hinge_trunk' and .25 <= v['letters']['w'] <= .36, v['letters'])
        check('still no service call', await pg.evaluate('() => window.__calls.length') == 0)
        await pg.close()

        print('1b. Tesla Fleet right after a restart of HA, car asleep: no data, frunk and trunk wrongly say "open"')
        pg = await page(RO + '&lock=unknown&frunk=1&trunk=1', wait=4000)
        v = await pg.evaluate(PARTS); w = await pg.evaluate(LOOK)
        check('without data the hood and the tailgate stay shut', v['parts']['frunk'] == 0 and v['parts']['trunk'] == 0, v['parts'])
        check('no "open" for frunk or trunk, no warning', not w['tags'][1]['warn'] and not w['tags'][2]['warn'] and w['tags'][1]['small'] == '' and w['tags'][2]['small'] == '', w['tags'][1:3])
        check('the shield does not name them as open', not any(x in (w['sum'] or {}).get('text', '') for x in ('Frunk', 'Kofferraum', 'offen')), w['sum'])
        await pg.close()
        pg = await page(RO + '&lock=locked&frunk=1', wait=4000)
        v = await pg.evaluate(PARTS)
        check('with data an open frunk is still shown open', v['parts']['frunk'] == 40, v['parts'])
        await pg.close()

        print('1c. The same after a restart, with the recorder: the last known state, and that it is one')
        GAPQ = """() => { const c = window.__card, lock = c._ent('lock');
          return window.__ws.filter(m => m.type === 'history/history_during_period' && m.entity_ids.includes(lock)).map(m => (m.minimal_response ? 'when' : 'states') + ':' + m.entity_ids.length); }"""
        pg = await page(RO + '&lk=1', wait=5000)
        v = await pg.evaluate(PARTS); w = await pg.evaluate(LOOK); g = await pg.evaluate(GAPQ)
        asof = await pg.evaluate("() => { const d = new Date(Date.now() - 10 * 60000); return d.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }); }")
        check('status line: no live data, as of the last reading before the restart, with the refresh button', w['vl'].get('status') == 'Keine Live-Daten · Stand ' + asof and await pg.evaluate("() => !!window.__card.shadowRoot.querySelector('.vl[data-k=status] .rf')"), (w['vl'], asof))
        check('the shield as it was: all closed and locked; the values paler', (w['sum'] or {}).get('text') == 'Alles zu und verriegelt' and ' lk' in ' ' + w['cls'], (w['sum'], w['cls']))
        check('frunk and trunk shut (not the "open" of the missing data), the lock label says locked', v['parts']['frunk'] == 0 and v['parts']['trunk'] == 0 and w['tags'][0]['small'] == 'Verriegelt' and w['tags'][1]['small'] == 'Geschlossen', (v['parts'], w['tags']))
        check('battery, odometer, software and climate from before', w['vl'].get('odo') == '1.269 km' and w['vl'].get('software', '').startswith('Software 2026.38.200') and w['cl'] is not None and w['cl']['big'].startswith('6') and [x['k'] for x in w['tiles']] == ['cop', 'sentry'], (w['vl'], w['cl'], w['tiles']))
        check('two reads of the recorder for it: when the data went missing, then every entity of the car at that moment', len(g) == 2 and g[0] == 'when:3' and g[1].startswith('states:') and int(g[1][7:]) >= 60, g)
        await pg.evaluate("() => window.__set('sensor.kilometerzahler', null)"); await pg.wait_for_timeout(800)
        g2 = await pg.evaluate(GAPQ); c0 = await pg.evaluate('() => window.__calls.length')
        check('asked once per gap, not on every update; no service call', g2 == g and c0 == 0, (g2, c0))
        await pg.evaluate("() => window.__set(window.__card._ent('lock'), 'locked')"); await pg.wait_for_timeout(800)
        w = await pg.evaluate(LOOK)
        check('the lock has a state again: live, the status line as usual, not paler', 'Keine' not in w['vl'].get('status', '') and ' lk' not in ' ' + w['cls'], (w['vl'], w['cls']))
        await pg.close()
        pg = await page(RO + '&lk=1&hist=0', wait=5000)
        v = await pg.evaluate(PARTS); w = await pg.evaluate(LOOK)
        check('no history: "Keine Daten vom Auto" with the refresh button, the shield says the state is unknown', w['vl'].get('status') == 'Keine Daten vom Auto' and (w['sum'] or {}).get('text') == 'Zustand unbekannt, bis sich das Auto meldet', (w['vl'], w['sum']))
        check('no value of the car from the missing data: frunk, trunk and charge port without a state', v['parts']['frunk'] == 0 and v['parts']['trunk'] == 0 and [x['small'] for x in w['tags']] == ['', '', '', ''], w['tags'])
        await pg.evaluate("() => window.__card.shadowRoot.querySelector('.vl[data-k=status] .rf').click()"); await pg.wait_for_timeout(1700)
        r = await pg.evaluate("() => ({ calls: window.__calls.length, toast: window.__card.$.toast.textContent })")
        check('refresh while the car has no data: one call, and it says why nothing changed', r == {'calls': 1, 'toast': 'Noch keine Daten: Das Auto schläft und meldet sich, sobald es aufwacht'}, r)
        await pg.close()
        pg = await page(RO + '&lk=1&lastknown=0', wait=4000)
        w = await pg.evaluate(LOOK); g = await pg.evaluate(GAPQ)
        check('last_known: false: no query for it, "Keine Daten vom Auto"', g == [] and w['vl'].get('status') == 'Keine Daten vom Auto', (g, w['vl']))
        await pg.close()
        pg = await page(RO, wait=4000)
        v = await pg.evaluate(PARTS)
        check('all shut: no courtesy light, no zoom', v['light'] == 0 and v['zoom'] == 0 and set(v['parts'].values()) == {0}, v)
        await pg.close()
        pg = await page(RO.replace('modely_standard', 'modely_juniper').replace('&plate=GF%20T%202026E&platec=D', '') + '&trunk=1&doors=1', wait=4000)
        v = await pg.evaluate(PARTS)
        check('Model Y (2025+): tailgate and three doors open, no plate, own wheels, its own lettering', v['parts'] == {'frunk': 0, 'trunk': -62, 'df': 0, 'dr': -58, 'pf': 58, 'pr': 58} and v['plates'] == [False, False] and v['covers'] == 0 and v['spokes'] and v['letters'] is None and v['bands'] == [] and v['ownLights'] > 0 and v['painted'] == 0, v)
        await pg.close()
        pg = await page('theme=dark&lang=en&door=1&frunk=1&plate=AB%20123', 1280, 800, wait=4000)
        v = await pg.evaluate(PARTS)
        check('models without pieces are untouched (Model 3: orange pulse only)', v['parts'] == {} and v['plates'] == [] and v['covers'] == 0, v)
        await pg.close()

        print('6c. Release notes link: options')
        pg = await page(RO + '&notes=0', wait=2500)
        v = await pg.evaluate(LOOK)
        check('release_notes: false leaves the version as plain text', await pg.evaluate(LINKS) == [] and v['vl'].get('software') == 'Software 2026.38.200 · aktuell', v['vl'])
        await pg.close()
        pg = await page(RO + '&relurl=https://example.org/notes', wait=2500)
        check('a release page named by the integration itself is preferred', [l[1] for l in await pg.evaluate(LINKS)] == ['https://example.org/notes'])
        bad = await pg.evaluate("""() => { const up = window.__card._ent('update'); const out = [];
          for (const v of ['javascript:alert(1)', '2026.38.200"><b>', '../../x', '', 'abc']) { window.__set(up, null, { installed_version: v, latest_version: v, release_url: 'javascript:alert(1)' });
            out.push([...window.__card.shadowRoot.querySelectorAll('.vls a.vlink')].map(e => e.getAttribute('href'))); }
          window.__set(up, null, { installed_version: '2026.38.200 0a1b2c3d', latest_version: '2026.38.200 0a1b2c3d', release_url: null });
          out.push([...window.__card.shadowRoot.querySelectorAll('.vls a.vlink')].map(e => e.getAttribute('href'))); return out; }""")
        check('no link from anything that is not a version number; a build suffix is dropped', bad == [[], [], [], [], [], [NOTES % '2026.38.200']], bad)
        await pg.close()

        print('6d. Mini-map (map: true)')
        MAP = """() => { const c = window.__card, m = c._mini, cv = m.canvas, el = c.$.mmap, g = cv.getContext('2d');
          const d = cv.width ? g.getImageData(0, 0, cv.width, cv.height).data : [], a = (x, y) => d[(Math.round(y) * cv.width + Math.round(x)) * 4 + 3];
          let ink = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 8) ink++;
          const R = e => { const r = e.getBoundingClientRect(); return [r.x, r.y, r.right, r.bottom].map(Math.round); }, dot = R(c.$.mdot), osm = el.querySelector('.mosm');
          const band = ['climate', 'charging', 'drive'].map(s => c.shadowRoot.querySelector('.isec-' + s)).filter(e => e && !e.hidden).map(R), sh = c.shadowRoot.querySelector('.isec-security');
          return { on: el.classList.contains('on'), dotOn: c.$.mdot.classList.contains('on'), opacity: +getComputedStyle(el).opacity, box: c._mapBox, rect: R(el), draws: m.draws, share: d.length ? ink / (d.length / 4) : 0,
            corners: d.length ? [a(0, 0), a(cv.width - 1, 0), a(0, cv.height - 1)] : [], centre: d.length && c._mapBox ? a(c._mapBox.ax * (cv.width - 1), c._mapBox.ay * (cv.height - 1)) : -1,
            dot: [(dot[0] + dot[2]) / 2, (dot[1] + dot[3]) / 2], hdr: R(c.$.hdr), stage: R(c.$.stage), menu: R(c.$.menu), foot: R(c.$.foot), osm: osm.textContent, osmBox: R(osm), fetch: window.__fetch.slice(),
            card: el.parentNode.classList.contains('mapcard'), cardBox: c._mapCard ? R(c._mapCard) : null, bandTop: band.length ? Math.min(...band.map(b => b[1])) : 1e9, shieldBottom: sh && !sh.hidden ? R(sh)[3] : 0, driveBottom: band.length ? Math.max(...band.map(b => b[3])) : 0,
            addr: c.$.maddr.classList.contains('on') ? (c.$.maddr.querySelector('.mad') || {}).textContent || '' : '', addrBox: R(c.$.maddr), want: window.__addr,
            nav: c.$.maddr.classList.contains('on') ? (c.$.maddr.querySelector('.mnav') || {}).textContent || '' : '',
            // the two markers: the car's dot and the destination's ring (centres), and which zoom level the tiles are of
            marks: m.marks, destOn: c.$.mdest.classList.contains('on'), destAt: (r => [(r[0] + r[2]) / 2, (r[1] + r[3]) / 2])(R(c.$.mdest)), zoom: +(m.key.split('|')[0] || 0), place: m.place,
            credit: (c.shadowRoot.querySelector('.info .credit') || c.shadowRoot.querySelector('.scredit')).textContent, behind: !!(el.compareDocumentPosition(c.$.canvas) & Node.DOCUMENT_POSITION_FOLLOWING),
            gl: c._scene && !c._scene.failed && c.$.canvas === c._scene.renderer.domElement }; }"""
        TILE = re.compile(r'^/api/map_tiles/vector/14/\d+/\d+\.mvt$')
        inside = lambda p, r: r[0] <= p[0] <= r[2] and r[1] <= p[1] <= r[3]
        # a narrow card: the map is a card of its own under the tiles, the whole picture with a hard edge
        pg = await page(RO + '&map=1')
        m = await pg.evaluate(MAP)
        check('map and marker are shown', m['on'] and m['dotOn'] and m['opacity'] > .95, m)
        check('one picture, from at most four tiles of the Home Assistant proxy, each asked for once', m['draws'] == 1 and 1 <= len(m['fetch']) <= 4 and all(TILE.match(u) for u in m['fetch']) and len(set(m['fetch'])) == len(m['fetch']), (m['draws'], m['fetch']))
        check('narrow card: the map is a card of its own under the tiles, fills it (inside its border), hard edge', m['card'] and m['cardBox'] and m['cardBox'][1] >= m['driveBottom'] and all(abs(a - b) <= 2 for a, b in zip(m['rect'], m['cardBox'])) and .1 < m['share'] < .95 and m['box']['rx'] >= 3, (m['card'], m['cardBox'], m['driveBottom'], m['rect'], m['box']))
        check('the 3D canvas is still the car\'s', m['gl'], m['gl'])
        check('the marker in the middle of the map card', inside(m['dot'], m['rect']) and abs(m['dot'][0] - (m['rect'][0] + m['rect'][2]) / 2) < 3, (m['dot'], m['rect']))
        check('"© OpenStreetMap" at the map and in the credit line; the model credit is still there', 'OpenStreetMap' in m['osm'] and 'OpenStreetMap' in m['credit'] and 'CC BY-NC' in m['credit'] and inside(m['osmBox'][:2], m['rect']), (m['osm'], m['credit']))
        # the address: the house number nearest to the car and the street nearest to that house, although a named footpath runs right under the car
        check('address in the corner of the map: street and house number', m['addr'] == m['want']['parked'] and m['addr'].endswith(' 7a') and 'Trampelpfad' not in m['addr'], (m['addr'], m['want']))
        check('the address is inside the map, clear of the marker, with "© OpenStreetMap" under it', inside(m['addrBox'][:2], m['rect']) and inside(m['addrBox'][2:], m['rect']) and not inside(m['dot'], m['addrBox']) and m['osmBox'][1] >= m['addrBox'][3] - 2, (m['addrBox'], m['osmBox'], m['rect'], m['dot']))
        r = await pg.evaluate(POKE)
        check('with the map: still no service call, and only the two recorder reads on the WebSocket', r['calls'] == 0 and all(t in WS_OK for t in r['ws']) and all(r['ws'].count(t) <= 1 for t in WS_OK), r)
        await shot(pg, 'ro_800x640_map')
        # what makes a new picture, and what does not
        n = await pg.evaluate("""async () => { const c = window.__card, loc = c._ent('location'), lat = c._st('location').attributes.latitude, out = [], nap = () => new Promise(r => setTimeout(r, 400));
          for (let i = 0; i < 20; i++) window.__set(loc); await nap(); out.push(c._mini.draws);                         // the same state again and again
          window.__set(loc, null, { latitude: lat + 0.000004 }); await nap(); out.push(c._mini.draws);                   // half a metre
          window.__set(loc, null, { latitude: lat + 0.0005 }); await nap(); out.push(c._mini.draws);                     // 55 m
          c.setConfig({ ...c._config, theme: 'light' }); await nap(); out.push(c._mini.draws);                           // other theme
          window.__set(loc, null, { latitude: lat }); await nap();                                                            // back at the house (one more picture)
          window.__set(c._ent('shift'), 'd'); await nap(); out.push(c._mini.draws, c._mini.key.split('|')[1], c.$.maddr.textContent);   // driving: the wider view, the street without a house number
          window.__set(loc, 'unavailable'); await nap(); out.push(c._mini.draws, c.$.mmap.classList.contains('on'));          // tracker gone: the picture stays
          return out; }""")
        check('no new picture for the same state or half a metre; a new one after 55 m, for the other theme and for driving', n[:5] == [1, 1, 2, 3, 5] and n[5] == '1500', n)
        check('driving: the address is the street alone', n[6] == m['want']['driving'], (n[6], m['want']))
        check('a tracker that goes unavailable leaves the last picture', n[7:] == [5, True], n)
        m = await pg.evaluate(MAP)
        check('driving: still at most nine tiles in all, all from the proxy', len(m['fetch']) <= 9 and all(TILE.match(u) for u in m['fetch']), m['fetch'])
        check('no service call from any of it', await pg.evaluate('() => window.__calls.length') == 0)
        await pg.close()
        pg = await page(RO + '&map=1&chg=charging')
        m = await pg.evaluate(MAP)
        check('charging: map still shown (drawn again at most when the tiles grew)', m['on'] and 1 <= m['draws'] <= 3, m['draws'])
        await pg.close()
        # a wide card: the map on the right, between the shield and the tiles, running out softly towards the car
        def right_side(m, label):
            check(label + ': the map on the right, between the shield and the tiles, behind the 3D canvas', m['on'] and not m['card'] and m['behind'] and m['rect'][2] == m['stage'][2] and m['rect'][1] >= m['shieldBottom'] and m['rect'][3] <= m['bandTop'] and m['rect'][0] > m['stage'][2] / 2, (m['rect'], m['shieldBottom'], m['bandTop'], m['stage']))
            check(label + ': the marker on free ground, the picture ends before the car (transparent at its left border)', inside(m['dot'], m['rect']) and not inside(m['dot'], m['hdr']) and m['corners'][0] < 8 and m['corners'][2] < 8, (m['dot'], m['corners']))
            check(label + ': the address inside the map, above the tiles', inside(m['addrBox'][:2], m['rect']) and m['addrBox'][3] <= m['bandTop'] and m['osmBox'][3] <= m['bandTop'], (m['addrBox'], m['osmBox'], m['bandTop']))
        pg = await page(RO + '&map=1', 1280, 640)
        m = await pg.evaluate(MAP); right_side(m, '1280 x 640')
        await shot(pg, 'ro_1280x640_map'); await pg.close()
        pg = await page(RO.replace('&h=640px', '') + '&map=1', 1920, 1080, wait=4500)
        m = await pg.evaluate(MAP); v = await pg.evaluate(LOOK); right_side(m, '1920 x 1080')
        check('1920 x 1080: the car keeps clear of the map', v['right'] > 500, v['right'])
        await shot(pg, 'ro_1920x1080_map'); await pg.close()
        pg = await page(RO.replace('theme=dark', 'theme=light').replace('&h=640px', '') + '&map=1', 1280, 800); await shot(pg, 'ro_1280x800_map_light'); await pg.close()
        pg = await page(RO.replace('&h=640px', '') + '&map=1&chg=charging', 1280, 800); await shot(pg, 'ro_1280x800_map_charging'); await pg.close()
        # without the info the old corners still work (map_position)
        for pos, want in (('bottom-left', lambda m: m['rect'][0] == m['stage'][0] and m['dot'][0] < m['stage'][2] / 3), ('top-right', lambda m: m['rect'][2] == m['stage'][2] and m['rect'][1] == m['stage'][1])):
            pg = await page(RO + '&info=none&map=1&mappos=' + pos, wait=3000)
            m = await pg.evaluate(MAP)
            check('map_position (without the info): ' + pos, m['on'] and want(m), (m['rect'], m['stage']))
            await pg.close()
        pg = await page(RO.replace('&h=640px', '') + '&map=1', 400, 800, wait=4000)
        m = await pg.evaluate(MAP)
        check('phone: the map card under the tiles, the marker in it', m['on'] and m['card'] and inside(m['dot'], m['rect']) and m['rect'][1] >= m['driveBottom'], (m['dot'], m['rect'], m['driveBottom']))
        await shot(pg, 'ro_400_phone_map'); await pg.close()
        # Home Assistant without map tiles (before 2026.11), and a car without coordinates
        pg = await page(RO + '&map=1&mapfail=1', wait=3000)
        n = await pg.evaluate("async () => { for (let i = 0; i < 10; i++) window.__set(window.__card._ent('location')); await new Promise(r => setTimeout(r, 500)); return window.__fetch.length; }")
        m = await pg.evaluate(MAP)
        check('no map tiles in Home Assistant: no map, no marker, no address, one request and never another', not m['on'] and not m['dotOn'] and m['addr'] == '' and n == 1, (m['on'], m['addr'], n))
        await pg.close()
        pg = await page(RO + '&map=1&nogps=1', wait=3000)
        m = await pg.evaluate(MAP)
        check('no coordinates: no map, no address and no request', not m['on'] and not m['dotOn'] and m['addr'] == '' and m['fetch'] == [], (m['on'], m['fetch']))
        await pg.close()
        pg = await page(RO + '&map=1&addr=0', wait=3000)
        m = await pg.evaluate(MAP)
        check('map_address: false: the map without the address', m['on'] and m['addr'] == '', m['addr'])
        await pg.close()
        pg = await page(RO.replace('cfglang=de', 'cfglang=en') + '&map=1', wait=3000)
        m = await pg.evaluate(MAP)
        check('English: the house number comes first', m['addr'] == m['want']['parkedEn'], (m['addr'], m['want']))
        await pg.close()
        pg = await page(RO + '&map=1&addrent=device_tracker.car_model_y_standort', wait=3000)
        m = await pg.evaluate(MAP)
        check('entities.address: the address is the state of that entity', m['addr'] == 'home', m['addr'])
        await pg.close()
        # the car is being navigated somewhere: car and destination both on the map, arrival and distance in words
        pg = await page(RO + '&map=1', wait=3500)
        m = await pg.evaluate(MAP)
        check('no destination: one marker, the car in the middle of the picture, finest tiles', not m['destOn'] and m['nav'] == '' and m['zoom'] == 14 and abs(m['dot'][0] - (m['rect'][0] + m['box']['ax'] * m['box']['w'])) < 2, (m['destOn'], m['nav'], m['zoom']))
        await pg.close()
        pg = await page(RO + '&map=1&nav=near', wait=4000)
        m = await pg.evaluate(MAP); v = await pg.evaluate(LOOK)
        far = ((m['dot'][0] - m['destAt'][0]) ** 2 + (m['dot'][1] - m['destAt'][1]) ** 2) ** .5
        check('destination nearby: both markers on the map, apart, inside the picture', m['on'] and m['dotOn'] and m['destOn'] and far > 60 and all(inside(p, m['rect']) for p in (m['dot'], m['destAt'])), (m['dot'], m['destAt'], m['rect']))
        ZN = re.compile(r'^/api/map_tiles/vector/1[34]/\d+/\d+\.mvt$')
        check('the map is zoomed out just enough for the two (13 or 14, one level, at most nine tiles)', m['zoom'] in (13, 14) and all(ZN.match(u) and ('/%d/' % m['zoom']) in u for u in m['fetch']) and len(m['fetch']) <= 9, (m['zoom'], m['fetch']))
        check('the line at the map names the destination, the time of arrival and the distance; the address stays at the finest zoom', re.fullmatch(r'➜ Ziel · \d\d:\d\d · 1,1 km', m['nav']) is not None and m['addr'] == (m['want']['parked'] if m['zoom'] == 14 else ''), (m['nav'], m['addr'], m['zoom']))
        check('a line under the header says when the car arrives and how far it still is', re.search(r'\d\d:\d\d \(1[78] min\) · 1,1 km', v['vl'].get('nav', '')) is not None and not v['cut'], (v['vl'], v['cut']))
        check('all of it without a service call', await pg.evaluate('() => window.__calls.length') == 0)
        await shot(pg, 'ro_800x640_map_dest'); await pg.close()
        pg = await page(RO.replace('&h=640px', '') + '&map=1&nav=1&drive=1&loc=not_home', 1280, 744, wait=4000)
        m = await pg.evaluate(MAP)
        ZT = re.compile(r'^/api/map_tiles/vector/(\d+)/\d+/\d+\.mvt$')
        check('destination far away: coarser tiles, so that both markers are on the map, clear of its edge', m['destOn'] and m['dotOn'] and 9 <= m['zoom'] <= 12 and all(inside(p, [m['rect'][0] + 20, m['rect'][1] + 10, m['rect'][2] - 20, m['rect'][3] - 10]) for p in (m['dot'], m['destAt'])) and m['destAt'][0] < m['dot'][0] and m['destAt'][1] < m['dot'][1], (m['zoom'], m['dot'], m['destAt'], m['rect']))
        check('only tiles of that one zoom level, at most nine', all(ZT.match(u) and int(ZT.match(u).group(1)) == m['zoom'] for u in m['fetch']) and len(m['fetch']) <= 9, m['fetch'])
        check('zoomed out: the destination line, and no address (house numbers are in the finest tiles only)', re.fullmatch(r'➜ Ziel · \d\d:\d\d · 12 km', m['nav']) is not None and m['addr'] == '', (m['nav'], m['addr']))
        await shot(pg, 'ro_1280x744_map_dest'); await pg.close()
        pg = await page(RO + '&map=1&nav=near&mapdest=0', wait=3500)
        m = await pg.evaluate(MAP); v = await pg.evaluate(LOOK)
        check('map_destination: false: the map stays around the car, no line about the destination; the header still has the arrival', not m['destOn'] and m['nav'] == '' and abs(m['dot'][0] - (m['rect'][0] + m['box']['ax'] * m['box']['w'])) < 2 and 'nav' in v['vl'], (m['destOn'], m['nav'], v['vl']))
        await pg.close()
        pg = await page(DE + '&map=1', 1280, 800, wait=4000)
        m = await pg.evaluate(MAP)
        check('with the menu (not read-only) the map keeps clear of the menu and of the footer', m['on'] and m['rect'][2] <= m['menu'][0] and m['rect'][3] <= m['foot'][1] + 1 and inside(m['dot'], m['stage']), (m['rect'], m['menu'], m['foot']))
        await shot(pg, 'normal_1280x800_map'); await pg.close()

        print('6e. Refresh button: Home Assistant asks the car again, never wakes it')
        RF = """() => { const c = window.__card, b = c.shadowRoot.querySelector('.vl[data-k=status] .rf'), a = c._dataAge();
          return { btn: !!b, spin: !!(b && b.classList.contains('spin')), title: b ? b.title : '', calls: window.__calls.slice(), ws: window.__ws.map(m => m.type),
            toast: c.$.toast.classList.contains('show') ? c.$.toast.textContent : '', age: a ? +a : 0, batt: c._ent('battery') }; }"""
        TAP = "() => window.__card.shadowRoot.querySelector('.vl[data-k=status] .rf').click()"
        n = lambda r, t: r['ws'].count(t)
        pg = await page(RO)
        r0 = await pg.evaluate(RF)
        check('the button is in the status line and says that it does not wake the car; no call before a tap', r0['btn'] and r0['title'] == 'Aktualisieren (weckt das Auto nicht)' and r0['calls'] == [], r0)
        await pg.evaluate(TAP); await pg.wait_for_timeout(150)
        spin = (await pg.evaluate(RF))['spin']
        await pg.wait_for_timeout(1500)
        r1 = await pg.evaluate(RF)
        check('a tap: it turns while it waits, then exactly one call, homeassistant.update_entity on the battery sensor', spin and not r1['spin'] and r1['batt'].startswith('sensor.') and r1['calls'] == [['homeassistant', 'update_entity', {'entity_id': r1['batt']}]], (spin, r1['calls']))
        check('"Daten aktualisiert", the time of the last reading moves on, the charging statistics and the drives are read again', r1['toast'] == 'Daten aktualisiert' and r1['age'] > r0['age'] and all(n(r1, t) == n(r0, t) + 1 for t in WS_OK), (r1['toast'], r0['age'], r1['age'], r0['ws'], r1['ws']))
        await pg.evaluate(TAP); await pg.wait_for_timeout(700)
        r2 = await pg.evaluate(RF)
        check('a second tap within the minute: no call, says so', len(r2['calls']) == 1 and r2['toast'] == 'Gerade erst aktualisiert, in einer Minute wieder', (r2['calls'], r2['toast']))
        g = await pg.evaluate("""async () => { const c = window.__card, lock = c._ent('lock'), n0 = window.__calls.length;
          const a = await c._call('homeassistant', 'update_entity', { entity_id: lock }), b = await c._call('lock', 'unlock', { entity_id: lock }), d = await c._call('homeassistant', 'update_entity', {});
          return [a, b, d, window.__calls.length - n0]; }""")
        check('read-only still refuses everything else, also update_entity on any other entity', g == [False, False, False, 0], g)
        await pg.close()
        pg = await page(RO + '&asleep=1')
        r0 = await pg.evaluate(RF); await pg.evaluate(TAP); await pg.wait_for_timeout(1700)
        r1 = await pg.evaluate(RF)
        check('asleep: the same one call, "Das Auto schläft und wurde nicht geweckt", the time of the last reading stays', r1['calls'] == [['homeassistant', 'update_entity', {'entity_id': r1['batt']}]] and r1['toast'] == 'Das Auto schläft und wurde nicht geweckt' and r1['age'] == r0['age'], (r1['calls'], r1['toast']))
        await pg.close()
        pg = await page(RO + '&refresh=0')
        r = await pg.evaluate(RF)
        check('refresh: false: no button', not r['btn'] and r['calls'] == [], r)
        await pg.close()
        pg = await page('integ=custom&lang=en&cfglang=de&theme=dark&h=640px&ro=1')
        r = await pg.evaluate(RF)
        g = await pg.evaluate("async () => { const c = window.__card; return [await c._call('homeassistant', 'update_entity', { entity_id: c._ent('battery') }), window.__calls.length]; }")
        check('an integration whose poll was not checked (Tesla Custom): no button, and the call is refused', not r['btn'] and g == [False, 0], (r['btn'], g))
        await pg.close()

        print('7. Without readonly')
        pg = await page(DE, 1280, 800)
        v = await pg.evaluate(LOOK)
        check('menu is there, no info panel, tags are buttons', v['menu'] and not v['info'] and v['buttonsInTags'] == 4 and v['right'] > 300, (v['menu'], v['info'], v['buttonsInTags'], v['right']))
        check('closed tags say "Geschlossen" here too', v['tags'][1]['small'] == 'Geschlossen', v['tags'][1])
        await pg.evaluate("() => window.__card._act('sentry')"); await pg.wait_for_timeout(900)
        check('commands still work without readonly', await pg.evaluate('() => window.__calls.length') == 1)
        check('no WebSocket command without the info panel', await pg.evaluate('() => window.__ws.length') == 0)
        await shot(pg, 'normal_1280x800_fleet_de'); await pg.close()
        pg = await page('theme=dark&lang=en&nomenu=1', 1280, 800)
        v = await pg.evaluate(LOOK)
        check('empty menu: panel and button gone, car centred in the whole card, credit on the stage', not v['menu'] and not v['menubtn'] and v['right'] == 0 and v['scredit'] and 'no-menu' in v['cls'], (v['cls'], v['right']))
        await shot(pg, 'normal_1280x800_empty_menu'); await pg.close()
        pg = await page('theme=dark&lang=en&nomenu=1', 400, 800)
        v = await pg.evaluate(LOOK)
        check('empty menu on a phone: no menu button', not v['menubtn'], v['cls'])
        await pg.close()
        await b.close()
        check('no page errors', not errors, errors)
        # the test clicks every element, so every link of the card is "tapped" once: the credits, the feedback forms, the release notes
        LINKS_OK = ('https://www.notateslaapp.com/software-updates/version/', 'https://example.org/notes', 'https://creativecommons.org/licenses/', 'https://sketchfab.com/3d-models/',
                    'https://github.com/AHEMOH/garage-for-tesla-ro/issues/new?', 'https://www.openstreetmap.org/copyright')
        check('nothing was requested outside the test server except the links that were clicked', all(u.startswith(LINKS_OK) for u in outside), sorted(set(u for u in outside if not u.startswith(LINKS_OK))))

    print('8. Source')
    src = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'src')
    text = {f: open(os.path.join(src, f), encoding='utf-8').read() for f in os.listdir(src) if f.endswith('.js')}
    check('callService exists once, in _call', sum(len(re.findall(r'callService', t)) for t in text.values()) == 1 and 'async _call(' in text['card.js'].split('callService')[0][-400:])
    check('callWS only in lastknown.js, stats.js and trips.js', sorted(f for f, t in text.items() if 'callWS' in t) == ['lastknown.js', 'stats.js', 'trips.js'], [f for f, t in text.items() if 'callWS' in t])
    ws = sorted(set(re.findall(r"type: '([a-z_/]+)'", text['stats.js'] + text['trips.js'])))
    check('and they send nothing but the two recorder reads', ws == sorted(WS_OK), ws)
    # the drive figures with a night in between: the odometer is recorded only when it changes, so its last record before
    # the morning drive is from the evening before; the night's standby loss must not count as driving
    JS = r"""
      const { computeTrips } = await import(process.argv[1]);
      // polls every 10 minutes (k = how many polls before now, 10:00); the odometer is recorded only when it changes
      const P = 600e3, d = new Date(); d.setHours(10, 0, 0, 0); const now = +d, at = k => now - k * P, s = (t, v) => ({ s: String(v), lu: t / 1000 });
      // evening drive (k 96 → 94, 6 km), asleep over night, morning drive (k 13 → 9, 34 km in 40 minutes)
      const odo = [[96, 100], [95, 103], [94, 106], [12, 112], [11, 120], [10, 134], [9, 140]].map(([k, v]) => s(at(k), v));
      // rated range: evening 300 → 290, the night 290 → 270 (standby), the morning 270 → 230; 100 % = 450 km
      const r = k => k >= 94 ? 300 - (96 - k) * 5 : k >= 13 ? 290 - (94 - k) / 81 * 20 : k >= 9 ? 270 - (13 - k) * 10 : 230;
      const range = [], batt = [];
      for (let k = 96; k >= 0; k--) { range.push(s(at(k), r(k).toFixed(2))); batt.push(s(at(k), (r(k) / 4.5).toFixed(2))); }
      const o = computeTrips({ odo, range, battery: batt, charging: [s(at(120), 'disconnected')] }, now, 60);
      console.log(JSON.stringify({ km: +o.todayKm.toFixed(1), per100: +(o.todayKwh / o.todayKm * 100).toFixed(1), trip: o.trip.km, min: o.trip.min }));
    """
    import subprocess, json, pathlib
    r = subprocess.run(['node', '--input-type=module', '-e', JS, pathlib.Path(src, 'trips.js').resolve().as_uri()], capture_output=True, text=True)
    got = json.loads(r.stdout or 'null') if r.returncode == 0 else r.stderr[-300:]
    # morning: 34 km on 40 km of rated range (450 km = 60 kWh) = 5.33 kWh = 15.7 kWh/100 km; with the night it was 23.5
    check('consumption: a night of sleep between two odometer records is not counted as driving', isinstance(got, dict) and got['km'] == 34 and 15 <= got['per100'] <= 16.5 and got['trip'] == 34 and got['min'] == 40, got)
    # parked after a drive: the range keeps sinking a little with every poll and the battery level jumps in whole percent;
    # the consumption of the drive must stay as it was, and the energy lost while parked is one total
    JS2 = r"""
      const { computeTrips } = await import(process.argv[1]);
      const P = 600e3, d = new Date(); d.setHours(8, 40, 0, 0); const end = +d, s = (t, v) => ({ s: String(v), lu: t / 1000 });
      const odo = [s(end - 5 * P, 100), s(end - 4 * P, 108), s(end - 3 * P, 115), s(end - 2 * P, 121), s(end - P, 126), s(end, 130)];
      const range = [], batt = [];
      const put = (t, r) => { range.push(s(t, r.toFixed(5))); batt.push(s(t, Math.round(r / 4.5))); };
      for (let k = 6; k >= 0; k--) put(end - k * P, 250 + k * 50 / 6);          // the drive: 300 → 250 km of range
      for (let k = 1; k <= 36; k++) put(end + k * P, 250 - k * 0.3);             // six hours parked, 0.3 km a poll
      const at = now => computeTrips({ odo, range: range.filter(x => x.lu * 1000 <= now), battery: batt.filter(x => x.lu * 1000 <= now), charging: [s(end - 9 * P, 'disconnected')] }, now, 60);
      const a = at(end + 2 * P), b = at(end + 36 * P);
      console.log(JSON.stringify({ a: +(a.todayKwh / a.todayKm * 100).toFixed(2), b: +(b.todayKwh / b.todayKm * 100).toFixed(2), kwh: +b.idle.kwh.toFixed(2) }));
    """
    r = subprocess.run(['node', '--input-type=module', '-e', JS2, pathlib.Path(src, 'trips.js').resolve().as_uri()], capture_output=True, text=True)
    got = json.loads(r.stdout or 'null') if r.returncode == 0 else r.stderr[-300:]
    # 10.8 km of range ≈ 1.4 kWh while parked (450 km = 60 kWh)
    check('consumption of a past drive stays the same while the car stands (it changed with every poll before)', isinstance(got, dict) and got['a'] == got['b'], got)
    check('energy lost while parked from the range (≈ 1.4 kWh)', isinstance(got, dict) and 1.3 <= got['kwh'] <= 1.55, got)
    card = text['card.js']
    check('update_entity only in card.js, in the read-only guard of _call and in _refresh', [f for f, t in text.items() if 'update_entity' in t] == ['card.js'] and card.count("'update_entity'") == 2 and "if (this._readonly() && !refresh) return false;" in card, card.count("'update_entity'"))
    check('the refresh only for integrations whose poll cannot wake the car (Tesla Fleet, Tessie)', "const REFRESH_PLATFORMS = ['tesla_fleet', 'tessie'];" in card)
    check('the only HTTP request is for map tiles (fetchWithAuth only in minimap.js, no fetch or XMLHttpRequest elsewhere)', [f for f, t in text.items() if 'fetchWithAuth' in t] == ['minimap.js'] and not any(re.search(r'\bfetch\(|XMLHttpRequest|sendBeacon|new WebSocket', t) for t in text.values()), [f for f, t in text.items() if re.search(r'fetchWithAuth|\bfetch\(|XMLHttpRequest', t)])

    print('\n' + ('ALL CHECKS PASSED' if not fails else f'{len(fails)} CHECK(S) FAILED: ' + '; '.join(fails)))
    sys.exit(1 if fails else 0)

asyncio.run(main(sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.abspath(__file__)), 'out')))
