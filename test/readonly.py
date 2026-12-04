"""Read-only mode: no command can leave the card, the tags show states, the info panel shows the car.

Usage:  python test/readonly.py [output_dir]
Needs:  npm run build   and   python -m http.server 8765   (both in the repo root)

Checks (exit code 1 if one fails):
  1. Zero service calls: every element is clicked, the keyboard is used, and the command functions are called directly.
  2. The only WebSocket command is the statistics read (recorder/statistics_during_period), at most once.
  3. Tags say Closed / Open / Locked / Unlocked; an open cover is orange. No menu, no menu button, no dialog.
  4. Info panel: summary line, rows for doors/windows/charging/climate/vehicle; unknown values produce no row; no tyre block.
  5. Layout: strip under the car at 800 px, panel beside the car at 1280 px, two columns on a phone.
  6. Without readonly the card still has its menu and still sends commands; with an empty menu the panel is gone.
  7. Source: callService exists once (in _call), callWS only in src/stats.js.
Screenshots of the main states are written to output_dir."""
import sys, os, re, asyncio
from playwright.async_api import async_playwright

URL = 'http://localhost:8765/test/index.html?'
DE = 'integ=fleet_de&model=modely_standard&plate=GF%20T%202026E&platec=D&lang=en&cfglang=de&int=black&theme=dark&h=640px'
RO = DE + '&ro=1'
ARGS = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']
fails = []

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
  return { cls: r.className, menu: shown('.menu'), menubtn: shown('.menubtn'), scrim: sr.querySelector('.scrim').classList.contains('show'), info: shown('.info'), scredit: shown('.scredit'),
    credit: (sr.querySelector('.info .credit') || sr.querySelector('.scredit')).textContent,
    buttonsInTags: sr.querySelectorAll('.tags button').length, tags: [0, 1, 2, 3].map(tag), tyres: sr.querySelector('.tyres').innerHTML, odo: sr.querySelector('.odo').innerHTML,
    sum: sum ? { text: sum.textContent, tone: sum.classList.contains('warn') ? 'warn' : 'ok' } : null, secs, text: sr.querySelector('.info').textContent,
    cut: [...sr.querySelectorAll('.ir .k, .ir .v, .isum span')].filter(e => e.scrollWidth > e.clientWidth + 1).map(e => e.textContent),
    pillsOut: [...sr.querySelectorAll('.tag:not(.hide) .pill')].map(e => e.getBoundingClientRect()).filter(b => b.top < 0 || b.left < 0 || b.right > r.clientWidth).length,
    camOff: (S => +S.camera.position.distanceTo(S.HOME.target.clone().addScaledVector(S.HOME.dir, S._homeDist())).toFixed(3))(c._scene),
    cols: r.style.getPropertyValue('--info-cols'), right: c._scene.rightInset, bottom: c._scene.bottomInset, status: sr.querySelector('.status').textContent,
    infoBox: (b => ({ x: b.x, y: b.y, w: b.width, h: b.height }))(sr.querySelector('.info').getBoundingClientRect()), rootH: r.clientHeight, rootW: r.clientWidth };
}"""

async def main(out):
    os.makedirs(out, exist_ok=True)
    async with async_playwright() as p:
        b = await (p.chromium.launch(channel='chrome', args=['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist']) if sys.platform == 'win32' else p.chromium.launch(executable_path='/usr/bin/google-chrome', args=ARGS))
        errors = []

        async def page(qs, w=800, h=640, wait=6500):
            pg = await b.new_page(viewport={'width': w, 'height': h}, device_scale_factor=1)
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
        # real mouse clicks on every tag and in the middle of the panel
        for box in await pg.evaluate("() => [...window.__card.shadowRoot.querySelectorAll('.tag .pill, .info .ir')].map(e => { const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })"):
            await pg.mouse.click(box[0], box[1])
        await pg.keyboard.press('Tab'); await pg.keyboard.press('Enter'); await pg.keyboard.press('Space')
        r = await pg.evaluate(POKE)
        check('no service call after clicking and calling everything', r['calls'] == 0, r['calls'])
        check('only the statistics read on the WebSocket, at most once', len(r['ws']) <= 1 and all(t == 'recorder/statistics_during_period' for t in r['ws']), r['ws'])
        check('no menu, no menu button, no dialog', not v['menu'] and not v['menubtn'] and not v['scrim'], v['cls'])
        check('tags are labels, not buttons', v['buttonsInTags'] == 0 and all(t and t['pill'] == 'DIV' for t in v['tags']), v['tags'])
        check('lock tag says "Verriegelt"', v['tags'][0]['small'] == 'Verriegelt' and not v['tags'][0]['warn'], v['tags'][0])
        check('closed frunk, trunk and charge port say "Geschlossen"', all(v['tags'][i]['small'] == 'Geschlossen' and not v['tags'][i]['warn'] for i in (1, 2, 3)), v['tags'])
        check('summary: all closed and locked (green)', v['sum'] == {'text': 'Alles zu und verriegelt', 'tone': 'ok'}, v['sum'])
        check('four sections', list(v['secs'].keys()) == ['security', 'charging', 'climate', 'vehicle'], list(v['secs'].keys()))
        check('security rows', [x.split('=')[0] for x in v['secs']['security']] == ['Schloss', 'Türen', 'Fenster', 'Frunk', 'Kofferraum', 'Ladeklappe', 'Wächter'], v['secs']['security'])
        check('charging rows (not charging)', [x.split('=')[0] for x in v['secs']['charging']] == ['Ladelimit', 'Ladestrom', 'Kabel', 'Kabelsperre', 'Geplantes Laden', 'Heute geladen', 'Diesen Monat', 'Verbrauch'], v['secs']['charging'])
        check('target temperature from the separate sensor', 'Klima=Aus · 20,5°' in v['secs']['climate'], v['secs']['climate'])
        check('no rear seat rows while unavailable', not any('Rücksitz' in x for x in v['secs']['climate']), v['secs']['climate'])
        check('vehicle rows', [x.split('=')[0] for x in v['secs']['vehicle']] == ['Standort', 'Status', 'Stand', 'Kilometer', 'Software'], v['secs']['vehicle'])
        check('nothing cut off in the panel', not v['cut'], v['cut'])
        check('every tag inside the card', v['pillsOut'] == 0, v['pillsOut'])
        check('range from the sensor that has a value (key order)', '284 km' in await pg.evaluate("() => window.__card.shadowRoot.querySelector('.rng').textContent"))
        check('no dash, no raw key, no "undefined" in the panel', not re.search(r'—|undefined|null|NaN|\bi_[a-z]', v['text']), v['text'])
        check('no tyre block without tyre values', v['tyres'] == '' and 'Reifen' not in v['text'])
        check('odometer only in the panel', v['odo'] == '')
        check('3D model credit still visible', 'BloxBloger' in v['credit'] and 'CC BY-NC' in v['credit'], v['credit'])
        check('strip under the car, four columns', 'info-strip' in v['cls'] and 'narrow' not in v['cls'] and v['cols'] == '4', (v['cls'], v['cols']))
        check('strip takes at most 40 % of the card', v['infoBox']['h'] <= .4 * v['rootH'], v['infoBox'])
        check('the fly-in ended at the home view', v['camOff'] < .02, v['camOff'])
        await shot(pg, 'ro_800x640_parked'); await pg.close()

        print('2. Something open: driver door, frunk, unlocked')
        pg = await page(RO + '&door=1&frunk=1&lock=unlocked&win=1')
        v = await pg.evaluate(LOOK); r = await pg.evaluate(POKE)
        check('still no service call', r['calls'] == 0, r['calls'])
        check('summary warns: unlocked and 3 open', v['sum'] and v['sum']['tone'] == 'warn' and 'Entriegelt' in v['sum']['text'] and '3 offen' in v['sum']['text'], v['sum'])
        check('rows name what is open, in orange', 'Schloss=Entriegelt!' in v['secs']['security'] and 'Türen=Fahrer offen!' in v['secs']['security'] and 'Fenster=Beif. hinten offen!' in v['secs']['security'] and 'Frunk=Offen!' in v['secs']['security'], v['secs']['security'])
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
        check('open charge port with the cable in is not a warning', v['sum']['tone'] == 'ok' and 'Ladeklappe=Offen' in v['secs']['security'], (v['sum'], v['secs']['security']))
        check('strip still at most 45 % of the card', v['infoBox']['h'] <= .45 * v['rootH'], v['infoBox'])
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
        check('person in car and sentry on', 'Person im Auto=Ja' in v['secs']['security'] and 'Wächter=An' in v['secs']['security'], v['secs']['security'])
        await shot(pg, 'ro_800x640_asleep'); await pg.close()

        print('5. No statistics / recorder refuses')
        for qs in ('&stats=0', '&statsfail=1'):
            pg = await page(RO + qs, wait=3000)
            v = await pg.evaluate(LOOK)
            check('no statistics rows with ' + qs, not any(x.startswith(('Heute', 'Diesen', 'Verbrauch')) for x in v['secs']['charging']), v['secs']['charging'])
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
        check('portrait tablet: strip, four columns', 'info-strip' in v['cls'] and v['cols'] == '4', (v['cls'], v['cols']))
        await shot(pg, 'ro_800x1280_portrait'); await pg.close()
        pg = await page(RO.replace('&h=640px', ''), 400, 800)
        v = await pg.evaluate(LOOK)
        check('phone: two columns below the stage', 'narrow' in v['cls'] and 'info-strip' in v['cls'] and v['cols'] == '2', (v['cls'], v['cols']))
        # in Home Assistant the card grows with the strip; the test page has a fixed height, so let it grow here too
        await pg.evaluate("() => { for (const e of [document.documentElement, document.body, document.getElementById('app')]) e.style.height = 'auto'; }")
        await pg.wait_for_timeout(600)
        await pg.screenshot(path=os.path.join(out, 'ro_400_phone.png'), full_page=True, timeout=180000); await pg.close()
        pg = await page(RO.replace('theme=dark', 'theme=light') + '&door=1', 800, 640); await shot(pg, 'ro_800x640_light_open'); await pg.close()
        pg = await page(RO + '&info=security,charging', 800, 640)
        v = await pg.evaluate(LOOK)
        check('info: [security, charging] shows two columns', list(v['secs'].keys()) == ['security', 'charging'] and v['cols'] == '2', (list(v['secs'].keys()), v['cols']))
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
        check('still no service call', await pg.evaluate('() => window.__calls.length') == 0)
        await pg.close()
        pg = await page(RO, wait=4000)
        v = await pg.evaluate(PARTS)
        check('all shut: no courtesy light, no zoom', v['light'] == 0 and v['zoom'] == 0 and set(v['parts'].values()) == {0}, v)
        await pg.close()
        pg = await page(RO.replace('modely_standard', 'modely_juniper').replace('&plate=GF%20T%202026E&platec=D', '') + '&trunk=1&doors=1', wait=4000)
        v = await pg.evaluate(PARTS)
        check('Model Y (2025+): tailgate and three doors open, no plate, own wheels', v['parts'] == {'frunk': 0, 'trunk': -62, 'df': 0, 'dr': -58, 'pf': 58, 'pr': 58} and v['plates'] == [False, False] and v['covers'] == 0 and v['spokes'], v)
        await pg.close()
        pg = await page('theme=dark&lang=en&door=1&frunk=1&plate=AB%20123', 1280, 800, wait=4000)
        v = await pg.evaluate(PARTS)
        check('models without pieces are untouched (Model 3: orange pulse only)', v['parts'] == {} and v['plates'] == [] and v['covers'] == 0, v)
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

    print('8. Source')
    src = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'src')
    text = {f: open(os.path.join(src, f), encoding='utf-8').read() for f in os.listdir(src) if f.endswith('.js')}
    check('callService exists once, in _call', sum(len(re.findall(r'callService', t)) for t in text.values()) == 1 and 'async _call(' in text['card.js'].split('callService')[0][-400:])
    check('callWS only in stats.js', [f for f, t in text.items() if 'callWS' in t] == ['stats.js'], [f for f, t in text.items() if 'callWS' in t])
    check('nothing asks Home Assistant to refresh the car (update_entity)', not any('update_entity' in t for t in text.values()))

    print('\n' + ('ALL CHECKS PASSED' if not fails else f'{len(fails)} CHECK(S) FAILED: ' + '; '.join(fails)))
    sys.exit(1 if fails else 0)

asyncio.run(main(sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.abspath(__file__)), 'out')))
