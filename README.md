# Garage for Tesla RO

A fork of [Garage for Tesla](https://github.com/diogopires21-alt/garage-for-tesla) by Diogo Pires: the same 3D dashboard card for Home Assistant, plus a **read-only mode with an info panel** for dashboards that are only looked at, for example a wall tablet, or a car whose API key is not allowed to send commands.

> **Not affiliated with Tesla, Inc.** "Tesla", "Model 3" and "Model Y" are trademarks of Tesla, Inc. This is a free community project.

![Read-only mode with the info panel](docs/readonly-dark.png)

## What this fork adds

- **`readonly: true`**: no controls menu, no shortcuts, no confirmation dialogs. The tags on the car are plain labels. The card cannot send any command in this mode and cannot wake the car. The one service it may call is the refresh button's (see below), and only where that cannot wake the car.
- **Info panel** in read-only mode, no tables, everything as tiles in frosted glass. Top right a big **shield** ("All closed and locked", or what is open). Along the bottom a wide **climate** tile (inside and outside temperature; seat heaters, steering wheel and defrost as symbols: grey while off, red while heating, blue while ventilating), a tile each for **cabin overheat protection** (off, fan only, with A/C, cooling now) and **Sentry Mode**, which run on their own while the car is parked and draw power, and a card each for **Charging** (charged today, last charge, this month, battery bar with the limit, battery heater) and **Drives** (today's distance, an estimated consumption on a scale, what the car lost while parked, the last trip). The car's state (online or asleep, odometer, software and update, navigation) as lines under the header. Values that are unknown or unavailable are left out.
- **Nothing scrolls on a tablet**: on a wide card the tiles lie over the stage, the car stays in the middle and can be turned with a finger. On a narrow card (a phone) the tiles go under the car and the page scrolls: swipe up and down to scroll, sideways to turn the car.
- **Tags show the state**: a closed frunk says "Closed", not "Open" (the action). Open is orange.
- **The empty menu disappears**: with nothing to control there is no empty "Controls" panel and no menu button, and the car is centred in the whole card.
- **Doors, frunk and tailgate really open** on the Model Y (2025+) models: an open door swings out on its hinge with its window, handle, mirror and inner panel, the hood and the tailgate lift, and the camera backs off a little so everything stays in the picture. A courtesy light comes on inside, so you look into the cabin, the cargo area and the front trunk (with its tub) instead of into a black hole. The orange pulse stays on the open part.
- **Model Y Standard (2026)** as its own `car_model`: no light bar across the front and no lamp pods in the bumper corners, a plain tailgate with a black band between the tail lamps that carries the lettering, tail lamps with one band of light (along the top, down the outer edge), 18" wheels with the dark "Aperture" covers (a flat star with seven broad spokes under seven faceted fields, a seven-sided cap, the opening for the valve).
- **Licence plate**: `plate: "GF T 2026E"` writes your plate on the front and the rear plate of the Model Y models; `plate_country: D` adds the blue EU band.
- **Mini-map** (`map: true`): a faint street plan of where the car is: with the info panel on the right between the shield and the tiles (on a phone a card of its own under the tiles), without it in a corner of the card behind the car; in the light or the dark look of the card, with the address (street and house number) in the corner. It is drawn by the card from the map data Home Assistant itself serves, see [Mini-map](#mini-map).
- **Fits the screen it is on**: on a big screen (a Full HD tablet showing the card at 1920 px) the header, the labels on the car and the tiles grow with the card (and shrink a little on a small tablet); on a phone the labels on the car appear only for what is open, unlocked or plugged in, and no label leaves the card. `scale` and `tags` set both by hand.
- **Release notes**: in the info panel the software version is a link to the release notes of exactly that version.
- **`language`**: `en`, `de` or `pt`, independent of the Home Assistant profile language.
- **`fps`**: optional frame limit for tablets that show the card all day.
- Its own card type, `custom:garage-for-tesla-ro-card`, so it can be installed next to the original.

Without `readonly` the card behaves like the original 1.6.0, except for the tag texts, the hidden empty menu and the doors and lids that open on the Model Y (2025+).

![Model Y Standard with the driver door, the frunk and the tailgate open](docs/open-parts.png)

| From the side | Into the cargo area | Wheel cover |
|---|---|---|
| ![Driver door open, seen from the side](docs/open-parts-side.png) | ![Tailgate open, seen from behind](docs/open-parts-rear.png) | ![Wheel cover of the Model Y Standard](docs/wheel-cover.png) |

### Read-only mode

```yaml
type: custom:garage-for-tesla-ro-card
readonly: true
info: [security, climate, charging, drive, vehicle]   # optional: which sections, in which order; false = no panel
battery_kwh: 60                                # optional: usable battery for the consumption estimate (default 60 for the Model Y Standard, else 75)
language: de                                   # optional
```

What the panel shows:

| Section | Always | Only when it applies |
|---|---|---|
| `security` | The shield: "All closed and locked", or by name what is unlocked or open (doors, windows, frunk, trunk, charge port; an open port with the cable in is fine) | Pill "Person in car" |
| `climate` | Climate tile: inside temperature (big), outside temperature, on or off with the target; driver and passenger seat heaters, steering wheel and defrost as symbols ("A" on a heater that runs automatically; pointing at a symbol says its level). A tile for cabin overheat protection (off, fan only, with A/C, "cooling now"; orange while on, blue while it cools) and one for Sentry Mode (red while on) | Rear seat heaters and preconditioning while on |
| `charging` | Charged today (big), last charge (energy and day), charged this month, battery bar with the charge limit, cable, battery heater | While charging (the card turns green): power and where (home, Supercharger, other), energy added, full at, current and voltage. Scheduled charging |
| `drive` | Driven today, consumption (kWh/100 km, estimated, from 5 km on) on a scale (good up to 17.5, normal up to 22, high above), energy used while parked since the last trip or charge, last trip (distance and duration) | |
| `vehicle` | Lines under the header: online or asleep with the time of the last reading, odometer, software version and whether an update is waiting | While navigating: destination, arrival (time and minutes left), distance left, battery at arrival, traffic delay |

"Charged today" and "this month" come from Home Assistant's own long-term statistics of the "energy added" sensor; the drives from the history of the odometer, the range, the battery level, the charging state and of what draws power while parked (Sentry Mode, climate, overheat protection) over the last 30 days (as far as Home Assistant keeps the history, by default 10 days). These are two reads of Home Assistant's database, each at most every 10 minutes (the drives also when the odometer moves). They are not commands, and they do not reach the car.

The **consumption** is an estimate: the rated range the car lost while the odometer moved, turned into kWh with the size of the battery (`battery_kwh`). The car's own consumption figure is not available to Home Assistant. To keep the estimate steady and close to reality:

- the range a full battery would have (for the conversion) is the median over the polls of the 12 hours before each stretch, because the battery level comes in whole percent;
- a stretch is converted once, when it is driven: the figure of a drive that is over no longer changes while the car stands;
- a stretch with charging in it (a short stop at a charger between two polls) counts as distance but not for the consumption;
- the figure appears from 5 km on: on the first kilometres the warm-up (cabin and battery heating) gives numbers far off. Short trips in winter are still high; the grade says so.

The **scale** shows today's figure (the white marker; on a day without driving the last trip's) between good (up to 17.5), normal (up to 22) and high. The thin line on it is the **average** of all drives the history reaches back to, with its value above it: "Ø 10 days 18.6". Home Assistant keeps the detailed history for 10 days by default (`recorder: purge_keep_days`); with `purge_keep_days: 30` the average covers 30 days. The hourly long-term statistics are not used for this on purpose: an hour with a drive often also holds preconditioning or a parked car with the heating on, which would make short drives look far worse than they were.

The **last trip** comes from the integration if it has one (trip distance and duration), otherwise from the odometer.

**Used while parked** ("parked −3.1 kWh since 18:15") is the energy the car lost since the last drive or charge, from the range (finer than whole percent), shown after an hour without driving or charging ("30 days" instead of a time when there was no drive in the whole history). It is one total for everything that drew power: Sentry Mode, the climate, overheat protection and the awake car itself. The car reports no consumption per consumer, so the card does not split it. As a guide: with Sentry Mode on the car does not go to sleep, which typically costs about 0.2 to 0.3 kWh an hour; a sleeping car loses only a few watts.

The time of the last reading is the newest change among the car's sensors. A sleeping car is not asked for fresh values.

**Refresh button** (the round arrow in the line "Online · as of 18:29"): a tap asks Home Assistant to poll the car now instead of waiting for its next regular poll (every 10 minutes), and reads the charging statistics and the drives again. It is exactly the poll Home Assistant does by itself, so it does not wake the car:

- **Tesla Fleet**: Home Assistant first asks Tesla, with a free call, whether the car is online; only then does it fetch the car's data. A sleeping car stays asleep, the card says so ("The car is asleep and was not woken"), and the values stay as they were.
- **Tessie**: Home Assistant reads Tessie's last known state.

Other integrations get no button, because it is not checked there that a poll cannot wake the car. At most one refresh a minute. Technically it is `homeassistant.update_entity` on one sensor of the car; in read-only mode this is the only service the card may call, and only for that one entity. `refresh: false` removes the button.

**After a restart of Home Assistant** Tesla Fleet has no data from a sleeping car until the car wakes up by itself: every value is "unknown", the frunk and the trunk even say "open", and the refresh button cannot change that (the integration only asks whether the car is online). The card then shows the **last known state** from Home Assistant's history, the moment before the data went missing: locked, closed, battery, climate, location and so on, as the car last reported them. The status line says so ("No live data · as of 18:04", with the time of the car's last reading) and the shield and the climate tiles are a little paler. As soon as the car reports again everything is live. Two read-only queries of the recorder, once per gap; nothing reaches the car. Without any history (recorder off) the card says "No data from the car" and shows no value of the car rather than wrong ones. `last_known: false` turns it off.

The **software version** (and the version of a waiting update) is a link: a tap opens the release notes of that version on [Not a Tesla App](https://www.notateslaapp.com/software-updates/history/) in a new tab (in English). Home Assistant itself only knows the version number; the Tesla integrations deliver no release notes. If an integration does name a page of its own (`release_url` of the update entity), that page is opened instead. It is a plain link: nothing is loaded from that site until you tap it. `release_notes: false` turns the version back into plain text, for example on a kiosk tablet without a way back.

| Charging | Something open |
|---|---|
| ![Charging at home](docs/readonly-charging.png) | ![Unlocked, door, window and frunk open](docs/readonly-open.png) |
| **Narrower card: the tiles under the car** | **Light theme** |
| ![Narrower card](docs/readonly-narrow.png) | ![Light theme, driver door open](docs/readonly-light.png) |

### Mini-map

```yaml
map: true
map_position: bottom-right   # only without the info panel: bottom-right (default), bottom-left, top-right, top-left
map_span: 400                # optional: metres shown across 300 px; default 400 while parked, 1500 while driving
map_address: true            # the address in the corner of the map; false = none
map_destination: true        # while the car is being navigated somewhere: show the destination too; false = the car only
```

| Full HD: on the right, between the shield and the tiles | Light theme |
|---|---|
| ![Mini-map on the right](docs/map-side.png) | ![Mini-map in the light theme](docs/map-light.png) |
| **On the way: car and destination** | **Model Y Standard: tail lamps, black band, wheel covers** |
| ![Car and destination on the map](docs/map-destination.png) | ![Model Y Standard from behind](docs/standard-rear.png) |

A schematic street plan without labels: streets by importance, railways, water, green areas and, in the close view, buildings; a blue dot for the car. With the info panel it takes the right side of the card, between the shield and the tiles, behind the car, and fades out towards the car; on a phone it is a card of its own under the tiles. Without the info panel it sits in a corner (`map_position`) and fades out towards the car.

- **Where the data comes from:** OpenStreetMap vector tiles from Home Assistant's own map tile service (`/api/map_tiles/…`, **Home Assistant 2026.11 or newer**). The card asks only your Home Assistant, with the session the dashboard already has: the few small tiles around the car (one to four while parked), and new ones only when the car has moved out of them. No map service is contacted by the card and no API key is needed. On an older Home Assistant there is simply no map.
- **The address** ("Parkstraße 7a", while driving the street alone) is worked out from the same tiles, without a geocoding service. The tiles carry house numbers as points and street names along the streets, but not which street a number belongs to. So the card takes the house number nearest to the car (within 40 m) and the named street nearest to that house. That is a good guess, not a land register: at a corner, or with the last position from in front of an underground car park, it can be the neighbour's. If you have a sensor with the real address, give it to the card and it shows that instead: `entities: { address: sensor.my_car_address }`.
- **On the way somewhere:** while the car is being navigated to a destination, the map shows both: the car (a blue dot) and the destination (a ring), with a dotted straight line between them, and it zooms out as far as that takes, using coarser tiles for a destination far away. The corner says "➜ Destination · 14:32 · 12 km": the time of arrival and the distance left as the car reports them (the lines under the header say the same), and for the destination the name the integration gives or, without one, the place whose name on the map is nearest to it. The car tells Home Assistant where it is going but not which way it takes, so no route is drawn. `map_destination: false` keeps the map around the car.
- **The car is not involved:** the position is the one the `location` device tracker already has. Nothing is called, nothing wakes the car.
- **Off by default**, because the map and the address show where the car is, which usually means where you live. Think of it before you post a screenshot.
- Map data © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors, [ODbL](https://opendatacommons.org/licenses/odbl/).

### Big screens and phones

| Full HD (1920 px): header, labels and panel grow with the card | Phone: labels on the car only for what needs a look |
|---|---|
| ![Full HD](docs/fullhd.png) | ![Phone](docs/phone.png) |

The card takes the whole height it is given; in a **Panel** view that is the whole screen. In read-only mode it then adapts by itself:

- a card at least 900 px wide (a tablet in landscape): the tiles lie over the stage, nothing scrolls, the car can be turned. Header, labels on the car and tiles follow the size of the card (1280 × 720 is 1:1, up to 1.6 times on Full HD, down to 0.75 times). `scale: 1.3` sets the factor by hand, `scale: 1` switches it off;
- narrower (a phone, a tablet in portrait): the car on top, the tiles under it, the card is as tall as it needs and the page scrolls; vertical swipes on the car scroll, sideways ones turn it. Below 640 px the labels on the car are shown only for what is open, unlocked or plugged in (`tags: always` shows all of them, `tags: alerts` gives the quiet look on every screen, `tags: none` removes them).

![Garage for Tesla](docs/preview-dark.png)

## What you get

- **3D car** you can rotate, with a reflective glass floor and a background that matches your paint colour.
- **Information on the car itself**: lock state on the roof, frunk and trunk at each end, charging power at the charge port, tyre pressures on a top-down view, battery and range in the header.
- **Live effects on the 3D car**: charging light under the car, energy added written on the floor next to the car while the cable is plugged in, Sentry Mode scan, open doors/frunk and low tyres blinking orange, heated seats and heated steering wheel blinking red, ventilated seats blinking blue.
- **Charger next to the car**: a Wall Connector on a pedestal while charging at a normal (AC) charger, with the handle in the charge port and the light bar showing the state (green running while charging, blue when plugged in but not charging); a Supercharger V4 while fast charging. Option to show the Wall Connector always (cable coiled when unplugged) or no charger at all.
- **Controls menu on the right**, grouped like iOS Settings: security, climate, charging, doors & windows, quick actions. You choose which ones appear.
- **Shortcut row** under the car (lights, horn, climate, windows, frunk… you pick).
- Light and dark mode (follows Home Assistant or set it yourself), English, Portuguese and German (German translation by dedeyo).
- Safety prompts before unlocking or opening the frunk/trunk.
- Ventilated front seats (Tessie, Teslemetry, Tesla Custom Integration): tap the seat icon to switch between heating and ventilating; the icon shows which one the level buttons will use.

## Works with

The card does not log in to Tesla. It reads the entities that your Tesla integration already created in Home Assistant and finds them automatically:

| Integration | Status |
|---|---|
| [Tessie](https://www.home-assistant.io/integrations/tessie) | Tested |
| [Teslemetry](https://www.home-assistant.io/integrations/teslemetry) | Supported (same entity keys) |
| [Tesla Fleet](https://www.home-assistant.io/integrations/tesla_fleet) | Supported (same entity keys) |
| [Tesla Custom Integration](https://github.com/alandtse/tesla) | Best effort (matched by entity name) |
| [TeslaMate](https://docs.teslamate.org/docs/integrations/home_assistant) | Read only (no buttons): information only, see below |

The card editor shows which car and which integration the card is using, under the **Car** field.

After a restart of Home Assistant, Tesla Fleet has no data about a sleeping car until it wakes up, and it then reports the frunk and the trunk as open. While the car's lock has no state, the card treats an open frunk or trunk as unknown: it shows them shut in 3D and does not name them on the shield as open.

### TeslaMate

TeslaMate can create the car in Home Assistant by itself (MQTT discovery, see the [TeslaMate docs](https://docs.teslamate.org/docs/integrations/home_assistant)). The card then finds it like any other Tesla:

- **TeslaMate only**: you get the 3D car with battery, range, charging, doors, frunk/trunk, tyres, temperatures and location. TeslaMate cannot send commands to the car, so there are no buttons.
- **TeslaMate and another integration** (for example Tesla Fleet): pick the car from the other integration under **Car** and the TeslaMate car under **TeslaMate data**. The information comes from TeslaMate, which updates more often; the buttons keep using the other integration.

```yaml
type: custom:garage-for-tesla-ro-card
device_id: 0123456789abcdef            # the car from Tesla Fleet, Tessie, Teslemetry…
teslamate_device_id: fedcba9876543210  # the car created by TeslaMate
```

If something isn't detected, you can point the card to the right entity with `entities:` (see below).

<!-- ha-marketplace:exclude-start -->
## Install

The fork is not in the store's list, so it is added by its link.

**Home Assistant 2026.11 or newer**

1. Settings → Marketplace → **Add from link** and paste `https://github.com/AHEMOH/garage-for-tesla-ro`.
2. Install **Garage for Tesla RO** and reload the browser when asked.

**Older versions of Home Assistant (HACS)**: HACS → ⋮ → **Custom repositories**, paste the same link, type **Dashboard**, then install **Garage for Tesla RO**.

**By hand**: copy everything in [`dist/`](dist) to `/config/www/garage-for-tesla-ro/` and add `/local/garage-for-tesla-ro/garage-for-tesla-ro-card.js` as a dashboard resource (JavaScript module). The `.glb` files must stay next to the `.js` file.

The original card can stay installed; the two do not get in each other's way.
<!-- ha-marketplace:exclude-end -->

## Add it to a dashboard

The best fit is a dashboard (or view) in **Panel** mode so the card fills the screen:

1. Create a new dashboard, open a view, set the view type to **Panel (single card)**.
2. Add card → **Garage for Tesla RO**. Your car is picked automatically.

Minimal YAML:

```yaml
type: custom:garage-for-tesla-ro-card
```

All options:

```yaml
type: custom:garage-for-tesla-ro-card
device_id: 0123456789abcdef          # optional, first Tesla car found if empty
teslamate_device_id: fedcba987654321 # optional, the TeslaMate car: information comes from it (see TeslaMate above)
name: K.I.T.T.                       # optional, defaults to the device name
car_model: model3_highland           # model3_highland, model3_classic, modely_juniper, modely_standard, modely_classic
plate: GF T 2026E                    # optional: licence plate text (Model Y 2025+ and Standard); spaces or hyphens separate the groups
plate_country: D                     # optional: letter(s) in the blue EU band; without it the plate has no band
color: pearl_white                   # only colours that exist for the chosen model (see below)
interior: white                      # white or black
theme: auto                          # auto (follow HA), light, dark
charger: plugged                     # plugged (only while plugged in), always (Wall Connector also when unplugged), off
shortcuts: [flash, honk, climate, windows, frunk]
menu: [lock, sentry, climate, defrost, seat_fl, seat_fr, charge, charge_port, charge_limit, frunk, trunk, windows, flash, honk]
height: 720px                        # optional, full height by default
confirm: true                        # ask before unlock / frunk / trunk
feedback: true                       # false hides "Suggest an idea" and "Report a problem" at the end of the menu
readonly: false                      # true: display only, see "Read-only mode" above
info: [security, climate, charging, drive, vehicle]   # read-only: sections of the info panel; false = no panel
battery_kwh: 60                      # read-only, optional: usable battery for the consumption estimate
release_notes: true                  # read-only: the software version links to its release notes; false = plain text
refresh: true                        # read-only: refresh button in the status line (Tesla Fleet, Tessie; never wakes the car); false = none
last_known: true                     # read-only: while the car has no data (after a restart of HA), its last known state from the history; false = off
tags: auto                           # read-only: labels on the car: auto (all; on a phone only what is open, unlocked or plugged in), always, alerts, none
scale: 1.2                           # read-only, optional: size of header, labels and tiles (default: follows the size of the card)
map: false                           # true: mini-map of where the car is (Home Assistant 2026.11+), see "Mini-map" above
map_position: bottom-right           # without the info panel: bottom-right, bottom-left, top-right, top-left
map_span: 400                        # optional: metres across 300 px (default: 400 parked, 1500 driving)
map_address: true                    # the address in the corner of the mini-map; false = none
map_destination: true                # while navigating, the mini-map shows car and destination; false = the car only
language: de                         # optional: en, de, pt (default: the Home Assistant language)
fps: 30                              # optional: frame limit while the car is not being turned (default: no limit)
entities:                            # optional overrides
  battery: sensor.my_car_battery
```

Models and colours (only real factory colours for each one):

| `car_model` | Car | Colours |
|---|---|---|
| `model3_highland` | Model 3 (2024+) | `pearl_white`, `stealth_grey`, `quicksilver`, `diamond_black`, `solid_black`, `ultra_red`, `deep_blue`, `marine_blue` |
| `model3_classic` | Model 3 (2017–2023) | `pearl_white`, `midnight_silver`, `silver_metallic`, `solid_black`, `deep_blue`, `red_multicoat` |
| `modely_juniper` | Model Y (2025+) | `pearl_white`, `stealth_grey`, `quicksilver`, `diamond_black`, `solid_black`, `ultra_red`, `glacier_blue`, `deep_blue`, `marine_blue`, `frost_blue`, `coastal_blue` |
| `modely_standard` | Model Y Standard (2026) | `pearl_white`, `stealth_grey`, `diamond_black` |
| `modely_classic` | Model Y (2020–2024) | `pearl_white`, `midnight_silver`, `stealth_grey`, `quicksilver`, `solid_black`, `deep_blue`, `red_multicoat`, `ultra_red`, `midnight_cherry` |

Control keys (for `shortcuts:`, `menu:` and `entities:`): `lock, sentry, valet, climate, defrost, steering_heat, steering_level, seat_fl, seat_fr, seat_rl, seat_rr, charge, charge_port, charge_limit, charge_amps, frunk, trunk, windows, flash, honk, wake, homelink, boombox, keyless`.

### Info keys

The card finds these sensors by itself with Tessie, Teslemetry, Tesla Fleet and the Tesla Custom Integration. It also finds them in the car that TeslaMate creates. If yours come from somewhere else (for example Fleet Telemetry over MQTT), point the card to them under `entities:` with the keys below. Use the entity type shown: the card reads the state exactly as described.

| Key | Entity | What the card expects |
|---|---|---|
| `battery` | `sensor` | Battery level in % |
| `range` | `sensor` | Range, with its unit (km or mi) |
| `charging` | `sensor` | Charging state as text: `charging`, `starting`, `complete`, `stopped`, `disconnected` (any case) |
| `charge_power` | `sensor` | Charging power (kW), shown at the charge port while charging |
| `charge_rate` | `sensor` | Charging speed (km/h or mi/h). Not shown yet |
| `time_to_full` | `sensor` | When charging ends: a date/time (`device_class: timestamp`) or minutes left (or hours, with unit `h`) |
| `energy_added` | `sensor` | Energy added in this session (kWh), written on the floor next to the car while the cable is plugged in |
| `cable` | `binary_sensor` | Charge cable plugged in: `on` = plugged, `off` = not plugged. **Not** `charge_port`: that one is the charge port door control (a `cover`) |
| `fast_charger` | `binary_sensor` | Fast (DC) charging: `on` = fast. Shows the Supercharger instead of the Wall Connector |
| `charger_type` | `sensor` | Charger type: `Supercharger`, CCS or CHAdeMO = fast; `ACSingleWireCAN` = Wall Connector |
| `charger_current` | `sensor` | Current through the car's own charger (A). About 0 A while charging means fast charging |
| `wall_connector` | `sensor` | Optional: the state sensor of your Wall Connector (Tesla Wall Connector integration). An `error` state turns its light red |
| `odometer` | `sensor` | Odometer, with its unit. Its history gives the drives |
| `trip_dist`, `trip_min` | `sensor` | Optional: distance and duration (minutes) of the last trip, if the integration keeps one |
| `inside_temp`, `outside_temp` | `sensor` | Temperatures in °C or °F |
| `tpms_fl`, `tpms_fr`, `tpms_rl`, `tpms_rr` | `sensor` | Tyre pressure (front left, front right, rear left, rear right), with its unit (bar or psi) |
| `tpms_warn_fl`, `tpms_warn_fr`, `tpms_warn_rl`, `tpms_warn_rr` | `binary_sensor` | Low tyre pressure warning: `on` = low |
| `shift` | `sensor` | Gear: `P`, `R`, `N`, `D` (any case). `D`, `R` or `N` shows "Driving" |
| `speed` | `sensor` | Speed, with its unit, shown while driving |
| `location` | `device_tracker` | `home` or `not_home`. Any other zone name is shown as it is |
| `online` | `binary_sensor` | Car awake: `on` = awake, `off` = asleep |
| `update` | `update` | Software update: `on` = an update is available |
| `door_df`, `door_dr`, `door_pf`, `door_pr` | `binary_sensor` | Doors (driver front, driver rear, passenger front, passenger rear): `on` = open |

Example with the charge cable and the location set by hand:

```yaml
type: custom:garage-for-tesla-ro-card
entities:
  cable: binary_sensor.my_car_charge_cable    # on/off sensor, not the charge port door
  location: device_tracker.my_car_location   # home / not_home
```

## Ideas and problems

At the end of the controls menu there are two links, **Suggest an idea** and **Report a problem**. They open a form on GitHub with the card version already filled in (for problems also the 3D model, the integration, the Home Assistant version and the browser or app). The card sends nothing by itself: you see everything first and you decide whether to submit it. Your car's name, licence plate, location and entity names are not included.

In this fork the links point to the fork's own repository, not to the original project. In read-only mode there is no menu and so there are no links.

## Credits

The card is [Garage for Tesla](https://github.com/diogopires21-alt/garage-for-tesla) by **Diogo Pires** ([MIT licence](LICENSE)). This fork adds the read-only mode, the info panel and the options listed at the top.

3D models (compressed for the web, rotated and with renamed materials; the paint and seats are recoloured at runtime):

- Model 3 (2024+): ["2024 Tesla Model 3"](https://sketchfab.com/3d-models/2024-tesla-model-3-fd22be415215453693d67e33aa7812d0) by **RBLXSupercars**, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- Model 3 (2017–2023): ["Tesla M3 model"](https://sketchfab.com/3d-models/tesla-m3-model-3a602469d7874d1397efa67182198705) by **wintrez**, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- Model Y (2025+): ["2025 Tesla Model Y"](https://sketchfab.com/3d-models/2025-tesla-model-y-619601e7800d418da5922c4fa7833f74) by **BloxBloger**, [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). **Non-commercial use only**: you can use it freely at home, but not in anything sold or used commercially.
- Model Y Standard (2026): the same model by **BloxBloger**, same licence, **modified by this card when it loads**: the light bar between the headlights, the lamp pods in the front bumper and the red line between the tail lamps are removed and their lenses repainted, the light signature of the tail lamps is replaced by the band of light of the Standard, the lettering on the tailgate is hidden and written anew on the black strip, and the wheel spokes are replaced by wheel covers made for this card (bands, lettering and covers are generated by the card's own code). For both Model Y (2025+) models the doors, the hood and the tailgate are cut out as separate pieces so they can open. The credit line in the card says "modified".
- Model Y (2020–2024): ["Tesla Model Y 2021"](https://sketchfab.com/3d-models/tesla-model-y-2021-c0a86cac582d4b33aba0fb1b1912d970) by **763468712**, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Modified: paint holes and inward-facing panels fixed, glass made see-through, a centre screen added, and the mesh simplified.

Other:

- Wall Connector, pedestal and Supercharger V4: made from scratch for this card (from Tesla's published dimensions), [MIT licence](LICENSE) like the code.
- 3D engine: [three.js](https://threejs.org) (MIT).
- Font for the energy on the floor: [Inter](https://github.com/rsms/inter) Light by The Inter Project Authors, [SIL Open Font License 1.1](third-party/Inter-OFL.txt) (only the characters it needs are embedded).
- Mini-map: map data © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors ([ODbL](https://opendatacommons.org/licenses/odbl/)), as vector tiles in the [Shortbread](https://shortbread-tiles.org) schema served by your own Home Assistant. No map data is part of this project; the card draws what your Home Assistant delivers.
- Code: [MIT licence](LICENSE). The 3D models and the font keep their own licences: see [third-party](third-party/README.md).

## Development

```
npm ci
npm run build                 # dist/garage-for-tesla-ro-card.js and the .glb files
python -m http.server 8765    # in the repo root, for the test pages
python test/readonly.py       # read-only mode: clicks everything, fails if a single service call is made
```

`test/index.html?integ=fleet_de&model=modely_juniper&ro=1&cfglang=de` shows the read-only mode with the entities of the official Tesla Fleet integration on a German Home Assistant. Add `&map=1` for the mini-map: the test page serves one invented map tile (a street grid, a river, a park, houses) at invented coordinates, so no real place and no network is involved.
