"""Read-only mode: no command can leave the card, the tags show states, the info panel shows the car.

Usage:  python test/readonly.py [output_dir]
Needs:  npm run build   and   python -m http.server 8765   (both in the repo root)

Checks (exit code 1 if one fails):
  1. Zero service calls: every element is clicked, the keyboard is used, and the command functions are called directly.
  2. The only WebSocket commands are two recorder reads (statistics_during_period, history_during_period), each at most once.
  3. Tags say Closed / Open / Locked / Unlocked; an open cover is orange. No menu, no menu button, no dialog.
  4. Info panel: a big shield with pills (sentry, overheat protection), climate tiles, tables for charging/drives/vehicle;
     unknown values produce no row; no tyre block. Drives: today's distance, estimated consumption and its grade, last trip, loss while parked.
  5. Layout: strip under the car at 800 px, panel beside the car at 1280 px, two columns on a phone.
  6. Without readonly the card still has its menu and still sends commands; with an empty menu the panel is gone.
  7. Source: callService exists once (in _call), callWS only in src/stats.js and src/trips.js.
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
  for (const el of sr.querySelectorAll('*')) { try { el.click(); } catch (e) {} }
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
  const secs = {}; for (const s of sr.querySelectorAll('.info .isec')) if (!s.hidden) secs[s.className.replace(/.*isec-/, '')] = [...s.querySelectorAll('.ir')].map(x => x.querySelector('.k').textContent + '=' + x.querySelector('.v').textContent + (x.classList.contains('warn') ? '!' : ''));
  const sum = sr.querySelector('.isum');
  const pills = [...sr.querySelectorAll('.info .pl')].map(p => p.dataset.k + '=' + p.textContent + (p.classList.contains('hl') ? '!' : ''));
  const tiles = [...sr.querySelectorAll('.info .tile')].map(x => ({ k: x.dataset.k, b: x.querySelector('b').textContent, big: (x.querySelector('.big') || {}).textContent || '', sub: (x.querySelector('small') || {}).textContent || '',
    tone: ['off', 'heat', 'cool', 'on'].find(t => x.classList.contains(t)) || '', auto: !!x.querySelector('.au') }));
  return { cls: r.className, menu: shown('.menu'), menubtn: shown('.menubtn'), scrim: sr.querySelector('.scrim').classList.contains('show'), info: shown('.info'), scredit: shown('.scredit'),
    credit: (sr.querySelector('.info .credit') || sr.querySelector('.scredit')).textContent,
    buttonsInTags: sr.querySelectorAll('.tags button').length, tags: [0, 1, 2, 3].map(tag), tyres: sr.querySelector('.tyres').innerHTML, odo: sr.querySelector('.odo').innerHTML,
    sum: sum ? { text: sum.textContent, tone: sum.classList.contains('warn') ? 'warn' : 'ok', hero: sum.classList.contains('hero') } : null, secs, pills, tiles, text: sr.querySelector('.info').textContent,
    cut: [...sr.querySelectorAll('.ir .k, .ir .v, .isum span, .pl span, .tile b, .tile small, .tile .big')].filter(e => e.scrollWidth > e.clientWidth + 1).map(e => e.textContent),
    pillsOut: [...sr.querySelectorAll('.tag:not(.hide) .pill')].map(e => e.getBoundingClientRect()).filter(b => b.top < 0 || b.left < 0 || b.right > r.clientWidth).length,
    camOff: (S => +S.camera.position.distanceTo(S.HOME.target.clone().addScaledVector(S.HOME.dir, S._homeDist())).toFixed(3))(c._scene),
    ui: +r.style.getPropertyValue('--ui'), tagsShown: getComputedStyle(sr.querySelector('.tags')).display === 'none' ? [] : [...sr.querySelectorAll('.tag:not(.hide) b')].map(b => b.textContent),
    cols: r.style.getPropertyValue('--info-cols'), right: c._scene.rightInset, bottom: c._scene.bottomInset, status: sr.querySelector('.status').textContent,
    infoBox: (b => ({ x: b.x, y: b.y, w: b.width, h: b.height }))(sr.querySelector('.info').getBoundingClientRect()), rootH: r.clientHeight, rootW: r.clientWidth };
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
            await pg.wait_for_timeout(400)
            await pg.screenshot(path=os.path.join(out, name + '.png'), timeout=180000)

        print('1. Read-only, parked (800 x 640): zero service calls')
        pg = await page(RO)
        v = await pg.evaluate(LOOK)
        # the software version is the one thing that can be tapped: a plain link to the release notes of that version
        NOTES = 'https://www.notateslaapp.com/software-updates/version/%s/release-notes'
        LINKS = "() => [...window.__card.shadowRoot.querySelectorAll('.info .ir')].filter(e => e.tagName === 'A').map(e => [e.querySelector('.k').textContent, e.getAttribute('href'), e.target, e.rel])"
        links = await pg.evaluate(LINKS)
        check('the software row links to the release notes of the installed version, in a new tab', links == [['Software', NOTES % '2026.38.200', '_blank', 'noopener noreferrer']], links)
        outside.clear()
        box = await pg.evaluate("() => { const r = window.__card.shadowRoot.querySelector('.info a.ir').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }")
        await pg.mouse.click(box[0], box[1]); await pg.wait_for_timeout(800)
        check('a tap opens that page and nothing else; the dashboard stays', outside == [NOTES % '2026.38.200'] and pg.url.startswith(URL), (outside, pg.url))
        check('no map and no map request unless map: true', await pg.evaluate("() => window.__fetch.length === 0 && !window.__card.$.mmap.classList.contains('on') && !window.__card.$.mdot.classList.contains('on')"))
        check('no map credit without the map', 'OpenStreetMap' not in v['credit'], v['credit'])
        # real mouse clicks on every tag and in the middle of the panel
        for box in await pg.evaluate("() => [...window.__card.shadowRoot.querySelectorAll('.tag .pill, .info .ir')].map(e => { const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })"):
            await pg.mouse.click(box[0], box[1])
        await pg.keyboard.press('Tab'); await pg.keyboard.press('Enter'); await pg.keyboard.press('Space')
        r = await pg.evaluate(POKE)
        check('no service call after clicking and calling everything', r['calls'] == 0, r['calls'])
        check('only the two recorder reads on the WebSocket, each at most once', all(t in WS_OK for t in r['ws']) and all(r['ws'].count(t) <= 1 for t in WS_OK), r['ws'])
        check('no menu, no menu button, no dialog', not v['menu'] and not v['menubtn'] and not v['scrim'], v['cls'])
        check('tags are labels, not buttons', v['buttonsInTags'] == 0 and all(t and t['pill'] == 'DIV' for t in v['tags']), v['tags'])
        check('lock tag says "Verriegelt"', v['tags'][0]['small'] == 'Verriegelt' and not v['tags'][0]['warn'], v['tags'][0])
        check('closed frunk, trunk and charge port say "Geschlossen"', all(v['tags'][i]['small'] == 'Geschlossen' and not v['tags'][i]['warn'] for i in (1, 2, 3)), v['tags'])
        check('the shield: all closed and locked (green, big)', v['sum'] == {'text': 'Alles zu und verriegelt', 'tone': 'ok', 'hero': True}, v['sum'])
        check('five sections; shield and tiles are not tables', list(v['secs'].keys()) == ['security', 'climate', 'charging', 'drive', 'vehicle'] and v['secs']['security'] == [] and v['secs']['climate'] == [], v['secs'])
        check('pills: sentry off (grey), overheat protection on', v['pills'] == ['sentry=Wächter: Aus', 'cop=Hitzeschutz: An'], v['pills'])
        check('charging rows (not charging): the last charge before the statistics', [x.split('=')[0] for x in v['secs']['charging']] == ['Ladelimit', 'Ladestrom', 'Kabel', 'Kabelsperre', 'Geplantes Laden', 'Zuletzt geladen', 'Heute geladen', 'Diesen Monat'] and 'Zuletzt geladen=34,0 kWh · heute' in v['secs']['charging'], v['secs']['charging'])
        check('climate tiles, all off (grey): cabin with the inside temperature and the target from the separate sensor, seats, wheel, defrost', [(x['k'], x['b'], x['tone']) for x in v['tiles']] == [('climate', 'Klima', 'off'), ('seat_fl', 'Fahrer', 'off'), ('seat_fr', 'Beifahrer', 'off'), ('steering_level', 'Lenkrad', 'off'), ('defrost', 'Entfrosten', 'off')] and v['tiles'][0]['big'] == '6°' and v['tiles'][0]['sub'] == 'Aus · 20,5°', v['tiles'])
        check('driver seat on automatic: "Auto" on its tile only', [x['auto'] for x in v['tiles']] == [False, True, False, False, False], v['tiles'])
        check('no rear seat tiles while unavailable', not any(x['k'].startswith('seat_r') for x in v['tiles']), v['tiles'])
        check('drives: today 51 km, 17,7 kWh/100 km (normal), last trip from the integration, 1 % lost since parking', v['secs']['drive'][:4] == ['Heute gefahren=51 km', 'Verbrauch=17,7 kWh/100 km', 'Bewertung=normal', 'Letzte Fahrt=51 km · 50 min'] and re.fullmatch(r'Standverlust=−1 % seit \d\d:\d\d', v['secs']['drive'][4] if len(v['secs']['drive']) > 4 else '') is not None, v['secs']['drive'])
        check('vehicle rows', [x.split('=')[0] for x in v['secs']['vehicle']] == ['Standort', 'Status', 'Stand', 'Kilometer', 'Software'], v['secs']['vehicle'])
        check('nothing cut off in the panel', not v['cut'], v['cut'])
        check('every tag inside the card', v['pillsOut'] == 0, v['pillsOut'])
        check('range from the sensor that has a value (key order)', '284 km' in await pg.evaluate("() => window.__card.shadowRoot.querySelector('.rng').textContent"))
        check('no dash, no raw key, no "undefined" in the panel', not re.search(r'—|undefined|null|NaN|\bi_[a-z]', v['text']), v['text'])
        check('no tyre block without tyre values', v['tyres'] == '' and 'Reifen' not in v['text'])
        check('odometer only in the panel', v['odo'] == '')
        check('3D model credit still visible', 'BloxBloger' in v['credit'] and 'CC BY-NC' in v['credit'], v['credit'])
        check('strip under the car: shield and tiles over the width, three tables', 'info-strip' in v['cls'] and 'narrow' not in v['cls'] and v['cols'] == '3', (v['cls'], v['cols']))
        check('strip takes at most 56 % of the card, the car keeps the rest', v['infoBox']['h'] <= .56 * v['rootH'] and v['bottom'] >= v['infoBox']['h'], (v['infoBox'], v['bottom']))
        check('the fly-in ended at the home view', v['camOff'] < .02, v['camOff'])
        await shot(pg, 'ro_800x640_parked'); await pg.close()

        print('2. Something open: driver door, frunk, unlocked')
        pg = await page(RO + '&door=1&frunk=1&lock=unlocked&win=1')
        v = await pg.evaluate(LOOK); r = await pg.evaluate(POKE)
        check('still no service call', r['calls'] == 0, r['calls'])
        check('the shield warns and names what is open', v['sum'] and v['sum']['tone'] == 'warn' and v['sum']['text'] == 'Entriegelt · Türen offen · Fenster offen · Frunk offen', v['sum'])
        check('nothing cut off in the panel', not v['cut'], v['cut'])
        check('frunk tag says "Offen" and is orange', v['tags'][1]['small'] == 'Offen' and v['tags'][1]['warn'], v['tags'][1])
        check('lock tag says "Entriegelt" and is orange', v['tags'][0]['small'] == 'Entriegelt' and v['tags'][0]['warn'], v['tags'][0])
        await shot(pg, 'ro_800x640_open'); await pg.close()

        print('3. Charging at home (AC)')
        pg = await page(RO + '&chg=charging')
        v = await pg.evaluate(LOOK); r = await pg.evaluate(POKE)
        keys = [x.split('=')[0] for x in v['secs']['charging']]
        check('still no service call', r['calls'] == 0, r['calls'])
        check('live charging rows', keys[:6] == ['Ladeort', 'Leistung', 'Strom', 'Ladetempo', 'Geladen', 'Voll um'] and 'Ladeort=Zuhause' in v['secs']['charging'] and 'Strom=16 A · 229 V' in v['secs']['charging'], v['secs']['charging'])
        check('open charge port with the cable in is not a warning', v['sum']['tone'] == 'ok' and 'Ladeklappe' not in v['sum']['text'], v['sum'])
        check('while charging no "last charge" row', not any(x.startswith('Zuletzt geladen') for x in v['secs']['charging']), v['secs']['charging'])
        check('strip still at most 60 % of the card', v['infoBox']['h'] <= .6 * v['rootH'], v['infoBox'])
        check('nothing cut off in the panel', not v['cut'], v['cut'])
        check('every tag inside the card', v['pillsOut'] == 0, v['pillsOut'])
        await shot(pg, 'ro_800x640_charging'); await pg.close()

        pg = await page(RO + '&chg=charging&fast=1&loc=not_home')
        v = await pg.evaluate(LOOK)
        check('Supercharger recognised', 'Ladeort=Supercharger' in v['secs']['charging'], v['secs']['charging'])
        await pg.close()

        print('4. Asleep, update available, person in the car')
        pg = await page(RO + '&asleep=1&upd=1&user=1&sentry=on')
        v = await pg.evaluate(LOOK)
        stand = [x for x in v['secs']['vehicle'] if x.startswith('Stand=')]
        check('asleep, with the time of the last reading', 'Status=Schläft' in v['secs']['vehicle'] and bool(stand) and re.fullmatch(r'Stand=\d\d:\d\d', stand[0]) is not None, v['secs']['vehicle'])
        check('nothing cut off in the panel', not v['cut'], v['cut'])
        check('update row and installed version', 'Update=2026.44.1' in v['secs']['vehicle'] and 'Software=2026.38.200' in v['secs']['vehicle'], v['secs']['vehicle'])
        links = await pg.evaluate(LINKS)
        check('each of the two versions links to its own release notes', [l[:2] for l in links] == [['Software', NOTES % '2026.38.200'], ['Update', NOTES % '2026.44.1']], links)
        check('person in car and sentry on: pills, highlighted', v['pills'] == ['sentry=Wächter: An!', 'cop=Hitzeschutz: An', 'person=Person im Auto!'], v['pills'])
        await shot(pg, 'ro_800x640_asleep'); await pg.close()

        print('5. No statistics / recorder refuses')
        for qs in ('&stats=0', '&statsfail=1'):
            pg = await page(RO + qs, wait=3000)
            v = await pg.evaluate(LOOK)
            check('no statistics rows with ' + qs, not any(x.startswith(('Heute', 'Diesen')) for x in v['secs']['charging']), v['secs']['charging'])
            check('the last charge is still there with ' + qs + ' (from the sensor)', any(x.startswith('Zuletzt geladen=34,0 kWh') for x in v['secs']['charging']), v['secs']['charging'])
            await pg.close()
        pg = await page(RO + '&hist=0', wait=3000)
        v = await pg.evaluate(LOOK)
        check('no history: drives show the last trip from the integration only', v['secs'].get('drive') == ['Letzte Fahrt=51 km · 50 min'], v['secs'].get('drive'))
        await pg.close()
        pg = await page(RO + '&hist=0&notrip=1', wait=3000)
        v = await pg.evaluate(LOOK)
        check('no history and no trip sensors: no drives section, two tables', 'drive' not in v['secs'] and v['cols'] == '2', (list(v['secs'].keys()), v['cols']))
        await pg.close()
        pg = await page(RO + '&notrip=1', wait=3000)
        v = await pg.evaluate(LOOK)
        check('no trip sensors: the last trip from the odometer history', 'Letzte Fahrt=51 km · 50 min' in v['secs']['drive'] or any(re.fullmatch(r'Letzte Fahrt=51 km · \d+ min', x) for x in v['secs']['drive']), v['secs']['drive'])
        await pg.close()

        print('6. Layouts')
        pg = await page(RO, 1280, 800)
        v = await pg.evaluate(LOOK)
        check('1280 px: panel beside the car, car centred left of it', 'info-side' in v['cls'] and v['right'] > 200 and v['infoBox']['x'] > 700, (v['cls'], v['right'], v['infoBox']))
        check('1280 px: panel fits the card', v['infoBox']['y'] + v['infoBox']['h'] <= v['rootH'], (v['infoBox'], v['rootH']))
        await shot(pg, 'ro_1280x800_parked'); await pg.close()
        pg = await page(RO + '&chg=charging', 1280, 800); await shot(pg, 'ro_1280x800_charging'); await pg.close()
        pg = await page(RO, 800, 1280)
        v = await pg.evaluate(LOOK)
        check('portrait tablet: strip, three tables', 'info-strip' in v['cls'] and v['cols'] == '3', (v['cls'], v['cols']))
        await shot(pg, 'ro_800x1280_portrait'); await pg.close()
        pg = await page(RO.replace('&h=640px', ''), 400, 800)
        v = await pg.evaluate(LOOK)
        check('phone: two columns below the stage', 'narrow' in v['cls'] and 'info-strip' in v['cls'] and v['cols'] == '2', (v['cls'], v['cols']))
        check('phone, all shut: no labels on the car (the panel has it all), nothing cut off', v['tagsShown'] == [] and not v['cut'], (v['tagsShown'], v['cut']))
        check('phone: shorter values (no day, no time, kWh without /100 km)', 'Verbrauch=17,7 kWh' in v['secs']['drive'] and 'Standverlust=−1 %' in v['secs']['drive'] and 'Zuletzt geladen=34,0 kWh' in v['secs']['charging'], (v['secs']['drive'], v['secs']['charging']))
        check('phone: five tiles and the shield, nothing cut off', len(v['tiles']) == 5 and v['sum']['hero'] and not v['cut'], (v['tiles'], v['cut']))
        # in Home Assistant the card grows with the strip; the test page has a fixed height, so let it grow here too
        await pg.evaluate("() => { for (const e of [document.documentElement, document.body, document.getElementById('app')]) e.style.height = 'auto'; }")
        await pg.wait_for_timeout(600)
        await pg.screenshot(path=os.path.join(out, 'ro_400_phone.png'), full_page=True, timeout=180000); await pg.close()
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
        check('tags: alerts on a tablet: nothing while lock, lids and port are as they should be', v['tagsShown'] == [], v['tagsShown'])
        await pg.close()
        pg = await page(RO + '&tags=none&frunk=1', 800, 640, wait=3500)
        check('tags: none: no labels at all', (await pg.evaluate(LOOK))['tagsShown'] == [])
        await pg.close()
        # a Full HD screen at 100 %: texts and labels grow with the card
        pg = await page(RO.replace('&h=640px', ''), 1920, 1024, wait=4500)
        v = await pg.evaluate(LOOK)
        check('1920 x 1024: header, labels and panel are scaled up (about 1.4), the panel fits and nothing is cut off', 1.35 <= v['ui'] <= 1.5 and v['infoBox']['w'] > 600 and v['infoBox']['x'] + v['infoBox']['w'] <= v['rootW'] and v['infoBox']['y'] + v['infoBox']['h'] <= v['rootH'] and not v['cut'] and v['pillsOut'] == 0, (v['ui'], v['infoBox'], v['cut']))
        check('1920 x 1024: the car keeps clear of the bigger panel', v['right'] > 600, v['right'])
        await shot(pg, 'ro_1920x1024_parked'); await pg.close()
        pg = await page(RO.replace('&h=640px', ''), 1280, 744, wait=3500)
        check('1280 x 744: no scaling', (await pg.evaluate(LOOK))['ui'] == 1)
        await pg.close()
        pg = await page(RO.replace('&h=640px', '') + '&scale=1.3', 1280, 744, wait=3500)
        v = await pg.evaluate(LOOK)
        check('scale: 1.3 sets the factor by hand (panel 488 px wide for the five tiles, times 1.3)', v['ui'] == 1.3 and 620 < v['infoBox']['w'] < 650, (v['ui'], v['infoBox']))
        await pg.close()
        pg = await page(DE.replace('&h=640px', ''), 1920, 1024, wait=3500)
        check('no scaling outside read-only mode', (await pg.evaluate(LOOK))['ui'] == 1)
        await pg.close()
        pg = await page(RO.replace('theme=dark', 'theme=light') + '&door=1', 800, 640); await shot(pg, 'ro_800x640_light_open'); await pg.close()
        pg = await page(RO + '&info=security,charging', 800, 640)
        v = await pg.evaluate(LOOK)
        check('info: [security, charging] shows the shield and one table, and reads no history', list(v['secs'].keys()) == ['security', 'charging'] and v['cols'] == '1' and v['tiles'] == [] and 'history/history_during_period' not in await pg.evaluate('() => window.__ws.map(m => m.type)'), (list(v['secs'].keys()), v['cols']))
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
        check('release_notes: false leaves the version as plain text', await pg.evaluate(LINKS) == [] and 'Software=2026.38.200' in v['secs']['vehicle'], v['secs']['vehicle'])
        await pg.close()
        pg = await page(RO + '&relurl=https://example.org/notes', wait=2500)
        check('a release page named by the integration itself is preferred', [l[1] for l in await pg.evaluate(LINKS)] == ['https://example.org/notes'])
        bad = await pg.evaluate("""() => { const up = window.__card._ent('update'); const out = [];
          for (const v of ['javascript:alert(1)', '2026.38.200"><b>', '../../x', '', 'abc']) { window.__set(up, null, { installed_version: v, latest_version: v, release_url: 'javascript:alert(1)' });
            out.push([...window.__card.shadowRoot.querySelectorAll('.info a.ir')].map(e => e.getAttribute('href'))); }
          window.__set(up, null, { installed_version: '2026.38.200 0a1b2c3d', latest_version: '2026.38.200 0a1b2c3d', release_url: null });
          out.push([...window.__card.shadowRoot.querySelectorAll('.info a.ir')].map(e => e.getAttribute('href'))); return out; }""")
        check('no link from anything that is not a version number; a build suffix is dropped', bad == [[], [], [], [], [], [NOTES % '2026.38.200']], bad)
        await pg.close()

        print('6d. Mini-map (map: true)')
        MAP = """() => { const c = window.__card, m = c._mini, cv = m.canvas, el = c.$.mmap, g = cv.getContext('2d');
          const d = cv.width ? g.getImageData(0, 0, cv.width, cv.height).data : [], a = (x, y) => d[(Math.round(y) * cv.width + Math.round(x)) * 4 + 3];
          let ink = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 8) ink++;
          const R = e => { const r = e.getBoundingClientRect(); return [r.x, r.y, r.right, r.bottom].map(Math.round); }, dot = R(c.$.mdot), osm = el.querySelector('.mosm');
          return { on: el.classList.contains('on'), dotOn: c.$.mdot.classList.contains('on'), opacity: +getComputedStyle(el).opacity, box: c._mapBox, rect: R(el), draws: m.draws, share: d.length ? ink / (d.length / 4) : 0,
            corners: d.length ? [a(0, 0), a(cv.width - 1, 0), a(0, cv.height - 1)] : [], centre: d.length && c._mapBox ? a(c._mapBox.ax * (cv.width - 1), c._mapBox.ay * (cv.height - 1)) : -1,
            dot: [(dot[0] + dot[2]) / 2, (dot[1] + dot[3]) / 2], info: R(c.$.info), hdr: R(c.$.hdr), stage: R(c.$.stage), menu: R(c.$.menu), foot: R(c.$.foot), osm: osm.textContent, osmBox: R(osm), fetch: window.__fetch.slice(),
            addr: c.$.maddr.classList.contains('on') ? (c.$.maddr.querySelector('.mad') || {}).textContent || '' : '', addrBox: R(c.$.maddr), want: window.__addr,
            nav: c.$.maddr.classList.contains('on') ? (c.$.maddr.querySelector('.mnav') || {}).textContent || '' : '',
            // the two markers: the car's dot and the destination's ring (centres), and which zoom level the tiles are of
            marks: m.marks, destOn: c.$.mdest.classList.contains('on'), destAt: (r => [(r[0] + r[2]) / 2, (r[1] + r[3]) / 2])(R(c.$.mdest)), zoom: +(m.key.split('|')[0] || 0), place: m.place,
            credit: (c.shadowRoot.querySelector('.info .credit') || c.shadowRoot.querySelector('.scredit')).textContent, behind: !!(el.compareDocumentPosition(c.$.canvas) & Node.DOCUMENT_POSITION_FOLLOWING),
            gl: c._scene && !c._scene.failed && c.$.canvas === c._scene.renderer.domElement }; }"""
        TILE = re.compile(r'^/api/map_tiles/vector/14/\d+/\d+\.mvt$')
        inside = lambda p, r: r[0] <= p[0] <= r[2] and r[1] <= p[1] <= r[3]
        pg = await page(RO + '&map=1')
        m = await pg.evaluate(MAP)
        check('map and marker are shown', m['on'] and m['dotOn'] and m['opacity'] > .95, m)
        check('one picture, from at most four tiles of the Home Assistant proxy, each asked for once', m['draws'] == 1 and 1 <= len(m['fetch']) <= 4 and all(TILE.match(u) for u in m['fetch']) and len(set(m['fetch'])) == len(m['fetch']), (m['draws'], m['fetch']))
        check('the picture has streets and houses in it, and runs out to nothing at its borders', .1 < m['share'] < .9 and max(m['corners']) < 8, (m['share'], m['corners']))
        check('it lies behind the 3D canvas, which is still the car\'s', m['behind'] and m['gl'], (m['behind'], m['gl']))
        check('bottom right of the free stage: the marker above the strip, the picture inside the stage', m['rect'][2] == m['stage'][2] and m['rect'][3] <= m['stage'][3] and m['rect'][0] > m['stage'][2] / 2 and m['dot'][1] < m['info'][1] - 30, (m['rect'], m['dot'], m['info'], m['stage']))
        check('the marker is on free ground: not under the header, not under the panel', inside(m['dot'], m['stage']) and not inside(m['dot'], m['hdr']) and not inside(m['dot'], m['info']), (m['dot'], m['hdr'], m['info']))
        check('"© OpenStreetMap" at the map and in the credit line; the model credit is still there', 'OpenStreetMap' in m['osm'] and 'OpenStreetMap' in m['credit'] and 'CC BY-NC' in m['credit'] and inside(m['osmBox'][:2], m['stage']), (m['osm'], m['credit']))
        # the address: the house number nearest to the car and the street nearest to that house, although a named footpath runs right under the car
        check('address in the corner of the map: street and house number', m['addr'] == m['want']['parked'] and m['addr'].endswith(' 7a') and 'Trampelpfad' not in m['addr'], (m['addr'], m['want']))
        check('the address is inside the stage, above the strip, clear of the marker, with "© OpenStreetMap" under it', inside(m['addrBox'][:2], m['stage']) and m['addrBox'][3] <= m['info'][1] and not inside(m['dot'], m['addrBox']) and m['osmBox'][1] >= m['addrBox'][3] - 2 and m['osmBox'][3] <= m['info'][1], (m['addrBox'], m['osmBox'], m['info'], m['dot']))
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
        pg = await page(RO.replace('theme=dark', 'theme=light') + '&map=1'); await shot(pg, 'ro_800x640_map_light'); await pg.close()
        pg = await page(RO + '&map=1&chg=charging')
        m = await pg.evaluate(MAP)
        check('charging: map still shown (drawn again at most when the panel grew)', m['on'] and 1 <= m['draws'] <= 3, m['draws'])
        await shot(pg, 'ro_800x640_map_charging'); await pg.close()
        pg = await page(RO.replace('&h=640px', '&h=640px') + '&map=1', 1280, 640)
        m = await pg.evaluate(MAP); v = await pg.evaluate(LOOK)
        check('1280 px: the panel takes the whole height, so the map is at the bottom beside it, the marker on free ground', 'info-side' in v['cls'] and m['on'] and m['rect'][2] <= m['info'][0] + 1 and m['rect'][3] <= m['stage'][3] and inside(m['dot'], m['stage']) and not inside(m['dot'], m['info']) and not inside(m['dot'], m['hdr']), (m['dot'], m['info'], m['rect']))
        check('1280 px: the picture ends before the car (transparent at its left border)', m['corners'][0] < 8 and m['corners'][2] < 8, m['corners'])
        await shot(pg, 'ro_1280x640_map'); await pg.close()
        pg = await page(RO + '&map=1', 1280, 800)
        m = await pg.evaluate(MAP)
        check('1280 x 800: map at the bottom beside the panel', m['on'] and m['rect'][2] <= m['info'][0] + 1 and not inside(m['dot'], m['info']), (m['dot'], m['info'], m['rect']))
        await shot(pg, 'ro_1280x800_map'); await pg.close()
        for pos, want in (('bottom-left', lambda m: m['rect'][0] == m['stage'][0] and m['dot'][0] < m['stage'][2] / 3 and m['dot'][1] < m['info'][1] - 30),('top-right', lambda m: m['rect'][2] == m['stage'][2] and m['rect'][1] == m['stage'][1])):
            pg = await page(RO + '&map=1&mappos=' + pos, wait=3000)
            m = await pg.evaluate(MAP)
            check('map_position: ' + pos, m['on'] and want(m), (m['rect'], m['stage'], m['info']))
            await pg.close()
        pg = await page(RO.replace('&h=640px', '') + '&map=1', 400, 800, wait=4000)
        m = await pg.evaluate(MAP)
        check('phone: map in the stage, not under the header', m['on'] and inside(m['dot'], m['stage']) and not inside(m['dot'], m['hdr']), (m['dot'], m['stage'], m['hdr']))
        await pg.evaluate("() => { for (const e of [document.documentElement, document.body, document.getElementById('app')]) e.style.height = 'auto'; }")
        await pg.wait_for_timeout(600)
        await pg.screenshot(path=os.path.join(out, 'ro_400_phone_map.png'), full_page=True, timeout=180000); await pg.close()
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
        check('destination nearby: both markers on the map, apart, inside the picture, above the strip', m['on'] and m['dotOn'] and m['destOn'] and far > 60 and all(inside(p, m['rect']) and p[1] < m['info'][1] for p in (m['dot'], m['destAt'])), (m['dot'], m['destAt'], m['rect'], m['info']))
        # with the shield and the tiles the strip is taller (half the card at 800 x 640): the free corner is smaller, one zoom level out is fine
        ZN = re.compile(r'^/api/map_tiles/vector/1[34]/\d+/\d+\.mvt$')
        check('the map is zoomed out just enough for the two (13 or 14, one level, at most nine tiles)', m['zoom'] in (13, 14) and all(ZN.match(u) and ('/%d/' % m['zoom']) in u for u in m['fetch']) and len(m['fetch']) <= 9, (m['zoom'], m['fetch']))
        check('both markers are clear of the 3D car (in the outer part of the picture)', min(m['dot'][0], m['destAt'][0]) > m['rect'][0] + .3 * (m['rect'][2] - m['rect'][0]), (m['dot'], m['destAt'], m['rect']))
        check('the line at the map names the destination, the time of arrival and the distance; the address stays at the finest zoom', re.fullmatch(r'➜ Ziel · \d\d:\d\d · 1,1 km', m['nav']) is not None and m['addr'] == (m['want']['parked'] if m['zoom'] == 14 else ''), (m['nav'], m['addr'], m['zoom']))
        check('the panel says when the car arrives and how far it still is', any(re.fullmatch(r'Ankunft=\d\d:\d\d · 1[78] min', x) for x in v['secs']['vehicle']) and 'Noch=1,1 km' in v['secs']['vehicle'] and not v['cut'], (v['secs']['vehicle'], v['cut']))
        check('all of it without a service call', await pg.evaluate('() => window.__calls.length') == 0)
        await shot(pg, 'ro_800x640_map_dest'); await pg.close()
        pg = await page(RO.replace('&h=640px', '') + '&map=1&nav=1&drive=1&loc=not_home', 1280, 744, wait=4000)
        m = await pg.evaluate(MAP)
        ZT = re.compile(r'^/api/map_tiles/vector/(\d+)/\d+/\d+\.mvt$')
        check('destination far away: coarser tiles, so that both markers are on the map', m['destOn'] and m['dotOn'] and 9 <= m['zoom'] <= 12 and all(inside(p, m['rect']) for p in (m['dot'], m['destAt'])) and m['destAt'][0] < m['dot'][0] and m['destAt'][1] < m['dot'][1], (m['zoom'], m['dot'], m['destAt'], m['rect']))
        check('only tiles of that one zoom level, at most nine', all(ZT.match(u) and int(ZT.match(u).group(1)) == m['zoom'] for u in m['fetch']) and len(m['fetch']) <= 9, m['fetch'])
        check('zoomed out: the destination line, and no address (house numbers are in the finest tiles only)', re.fullmatch(r'➜ Ziel · \d\d:\d\d · 12 km', m['nav']) is not None and m['addr'] == '', (m['nav'], m['addr']))
        await shot(pg, 'ro_1280x744_map_dest'); await pg.close()
        pg = await page(RO + '&map=1&nav=near&mapdest=0', wait=3500)
        m = await pg.evaluate(MAP); v = await pg.evaluate(LOOK)
        check('map_destination: false: the map stays around the car, no line about the destination; the panel still has the arrival', not m['destOn'] and m['nav'] == '' and abs(m['dot'][0] - (m['rect'][0] + m['box']['ax'] * m['box']['w'])) < 2 and any(x.startswith('Ankunft=') for x in v['secs']['vehicle']), (m['destOn'], m['nav']))
        await pg.close()
        pg = await page(DE + '&map=1', 1280, 800, wait=4000)
        m = await pg.evaluate(MAP)
        check('with the menu (not read-only) the map keeps clear of the menu and of the footer', m['on'] and m['rect'][2] <= m['menu'][0] and m['rect'][3] <= m['foot'][1] + 1 and inside(m['dot'], m['stage']), (m['rect'], m['menu'], m['foot']))
        await shot(pg, 'normal_1280x800_map'); await pg.close()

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
    check('callWS only in stats.js and trips.js', sorted(f for f, t in text.items() if 'callWS' in t) == ['stats.js', 'trips.js'], [f for f, t in text.items() if 'callWS' in t])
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
    check('nothing asks Home Assistant to refresh the car (update_entity)', not any('update_entity' in t for t in text.values()))
    check('the only HTTP request is for map tiles (fetchWithAuth only in minimap.js, no fetch or XMLHttpRequest elsewhere)', [f for f, t in text.items() if 'fetchWithAuth' in t] == ['minimap.js'] and not any(re.search(r'\bfetch\(|XMLHttpRequest|sendBeacon|new WebSocket', t) for t in text.values()), [f for f, t in text.items() if re.search(r'fetchWithAuth|\bfetch\(|XMLHttpRequest', t)])

    print('\n' + ('ALL CHECKS PASSED' if not fails else f'{len(fails)} CHECK(S) FAILED: ' + '; '.join(fails)))
    sys.exit(1 if fails else 0)

asyncio.run(main(sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.abspath(__file__)), 'out')))
