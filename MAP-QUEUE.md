# Map queue — locations found online, waiting for you to place them

The hourly news sweep writes here. Each entry is something it found reported online but **could not
place on the map by itself** — the source described it in words, not in coordinates.

## How to clear an entry (about 20 seconds each)

1. Open <https://vicecitysupport.com/map/interactive/?coords>
2. Hover or tap the spot. The readout bottom-right gives you `"x": 31.4, "y": 68.2`.
3. Paste a line into `src/data/map-markers.json` → `"markers"`, using the entry below:
   ```json
   { "cat": "cocaine-flamingos", "x": 31.4, "y": 68.2, "name": "…", "note": "…", "status": "unverified" }
   ```
4. Delete the entry from this file, commit, push.

Set `"status": "confirmed"` only once you've seen it in-game yourself.

---

## Pending

### 2027-01-01 18:15 · Vehicle spawns · "Sheriff / unmarked Bison 1800 (keepable police truck): construction pull-off, North Mariana County; plus police showpiece vehicles"
- Source: https://alcasthq.com/gta-6-police-cars/ (9 Dec), https://rankedboost.com/gta/police-cars/ (upd. 31 Dec), https://gta6info.com/wiki/Police_Vehicles (ed. 25 Dec); no coordinates
- Bison: construction pull-off beside the highway (US-82 per RankedBoost) across from Richardson Hunting Supplies; one video says by a gas station and gun store in the south of North Mariana County; a Japanese guide says near the Tola Bay map label. Random spawn (construction / Sheriff / unmarked). Showpieces (not keepable): Enforcer Coquette on pedestal outside Capri police station; Alpha Bison in Highway Patrol station garage, US-628, Moreau; Police Maverick on Crosstown police station roof; L35P police boat in swamp south of Watson Bay; police Tempesta at VCPD recruitment display (Vice Museum of Art vs Atlantic Ave, Ocean Beach — disputed).
- Several police stations already have markers (police category) but rooftop/pedestal offsets aren't described. Suggested category: vehicle-spawns. Page: /gameplay/can-you-own-a-police-car-in-gta-6/

### 2026-12-31 06:15 · Shops · "Mask shops: Suburban (Downtown Vice City), Aline's Thrift Store (La Perle, by Drip Drops), Bargain World (Port Gellhorn), Quickscope (Downtown), Big Shots (Hamlet), Iron & Oak (Stockyard), Phil's Ammu-Nation (Southside); luchador mask in the Gentrifier's trailer, backyard wrestling ring off Grisette Ave, Hamlet"
- Source: https://gtaplaybook.com/gta6/gameplay/masks-and-disguises/ (upd. 25 Dec), https://openleonida.com/guides/gta-vi-masks-gloves/ (upd. 28 Dec), https://allthings.how/gta-6-ski-mask-location/ (upd. 11 Dec); no coordinates
- Stock 305 already has a clothing marker (it's Ultimate Edition only — note could say so). Aline's position disputed: south of Drip Drops in west La Perle (GamesFuze) vs north of Crosstown next to Drip Drops (GTA Playbook). Bargain World already has an arcade pin outside it; a clothing pin could share that spot once checked.
- Suggested category: clothing (existing). Page: /gameplay/how-to-get-a-mask-in-gta-6/

### 2026-12-30 18:15 · Vehicles · "Pay 'n' Spray network (19 shops, orange spray-can icon), incl. Hamlet shop by Boone Speedway and a Downtown shop"
- Source: https://allthings.how/gta-6-pay-n-spray-how-to/ (upd. 25 Dec), https://games.gg/grand-theft-auto-vi/guides/how-to-repair-your-car-for-free-in-gta-6-call-joey/ (upd. 26 Dec); no coordinates
- 19 entries under Pause Map > Vehicles > Pay 'n' Sprays (All Things How). Only the Hamlet one is described ("by Boone Speedway"). Mod shops: 14, two Ultimate Edition only (GAMES.GG). No category exists yet; suggest a `pay-n-spray` category or reuse `garages` only if Dino prefers.
- Suggested category: pay-n-spray (new). Page: /gameplay/how-to-fix-your-car-for-free-in-gta-6/

### 2026-12-26 06:15 · Secrets · "Alien bunker, Southpoint Airfield (Alien Dreams quest) and UFO encounter roads near the Starlet Motel"
- Source: https://www.keengamer.com/articles/guides/gta-6-alien-dreams-walkthrough-ufo-abduction/ (upd. 1 Dec), https://games.gg/grand-theft-auto-vi/guides/alien-building-location-in-gta-6/ (upd. 24 Dec), https://allthings.how/gta-6-ufo-alien-easter-egg/ (upd. 24 Dec); no coordinates
- Bunker: fenced compound with a tall radio tower at Southpoint Airfield, swamps south of Hamlet, Pelican Valley, west of the road north from Key Lento over the Shoeless Keys (All Things How: north-east of Cottonmouth Lake; Insider Gaming: "Grassrivers"). No Southpoint Airfield marker exists yet. UFO car: dirt roads north-west of the Starlet Motel (marker L304), after 2 AM; All Things How adds Butternut Rd, SR-32, US-183 Gellhorn, US-70 Belville, Swamp Cabbage Rd Emerald Springs, Moonstone Hwy and SR-73 Manifest Canyon.
- Suggested category: secrets / easter eggs. Page: /gameplay/where-is-the-ufo-in-gta-6/

### 2026-12-26 06:15 · Arcade · "Arcade cabinets (29 more): Game Horde Port Gellhorn, Lovemunch and Richardson Jewelry Downtown, Electric Boulevard, Dr Froogal Stockyard, Emilio's Rockridge, Balsero, Port Vice City, Chacey's Counter Ocean Beach, Podium Sports Southside, Washington Beach, Vice Beach, Big Day Motel Ambrosia, Thirsty Wolf Belville, Skeeter's and Ramon's Groceries Hamlet, Paradise RV Park motel, Watson Bay, Barrage Gun Supply Southwind, Grayson, Frampton Islands, Xero Food Mart southern Kelly County"
- Source: https://www.u7buy.com/blog/gta-6-arcade-games/ (20 Dec; single detailed list, 15 Bang For Your Buck + 16 Street Trash III); no coordinates
- Rusty Anchor and Jacob's Tavern placed on existing bar markers this run. Chacey's marker L1745 is in Southside (El Joven Blvd) but the guide says Ocean Beach, so not placed. Thirsty Wolf and Skeeter's only have best-guess pool pins.
- Suggested category: arcade. Page: /collectibles/all-video-game-locations/

### 2026-12-26 00:15 · Secrets · "Kirk's 'Have You Seen Skunk Ape?' flyers (Skeeter's Hamlet, The Rusty Anchor Key Lento, a Fleeca bank) and first Bigfoot sighting at Cottonmouth Lake"
- Source: https://www.gtabase.com/gta-6/articles/gta-6-bigfoot-location-how-to-find-the-skunk-ape , https://www.bisecthosting.com/blog/gta-6-bigfoot-skunk-ape-location-mission-side-quest-guide-walkthrough (7 Dec), https://www.techy.how/tutorials/gta-6-skunk-ape-bigfoot (checked 7 Dec); no coordinates
- Flyer on a noticeboard at Skeeter's bar, Hamlet (all three guides) and/or The Rusty Anchor, Key Lento (two guides); GTABase adds "the Fleeca bank" (which one not stated). First sighting: Cottonmouth Lake south of Hamlet, deer carcass by the road (GTABase, Techy) vs marsh south of Boone Speedway (BisectHosting); older PC Gamer entry below (west of Gambit Bay) may be a different spot. Kirk's meeting marker near Pelican River; effigies in Pelican Valley. Both bars already have markers (The Rusty Anchor, and a best-guess "Pool: Skeeter's") — a flyer pin needs the noticeboard seen in-game.
- Suggested category: secrets / easter eggs. Page: /gameplay/where-is-bigfoot-in-gta-6/

### 2026-12-25 00:15 · Meditation · "Chapter 2 backup meditation (Jason's house replacement), east of Port Gellhorn"
- Source: https://www.videogameschronicle.com/guide/gta-6-all-meditation-spot-locations-grand-theft-auto/ (upd. 23 Nov), https://www.neonlightsmedia.com/blog/gta-6-meditation-spots (15 Dec), https://thetab.com/2026/12/18/girl-chill-all-the-meditation-spots-in-gta-vi-so-you-can-get-permanent-boosts-to-focus (18 Dec); no coordinates
- After Coffee Break, Lucia texts Jason to meditate if the Chapter 1 session was skipped. Described as a grassy hilltop just east of Port Gellhorn, Kelly County (VGC says only "Gellhorn"). KeenGamer says no backup exists. Only add if seen in-game.
- Suggested category: meditation. Page: /collectibles/all-meditation-spot-locations/

### 2026-12-22 12:15 · Vehicle spots · "Helicopter pads: Hamlet private helipad, Rockridge Hospital roof, Flamingo Island, Wild Hog Airfield, north Ambrosia, Moreau ranger base"
- Source: https://gamingpromax.com/how-to-get-helicopter-in-gta-6/ (24 Nov), https://games.gg/grand-theft-auto-vi/guides/grand-theft-auto-6-helicopter-locations-where-to-find-one/ (upd. 18 Dec), https://www.gamer.org/gta-6-early-helicopter-spawn-locations-flight-controls/ (27 Nov), https://xboxplay.games/gta-6/gta-6-how-to-get-a-helicopter-spawn-locations-77443 (20 Nov); no coordinates
- Hamlet: private helipad east of Hamlet near Key Lento, guards at gate, climb side fence (SuperVolito or Swift). Rockridge Hospital: roof via outside ladder, not always spawned (an "unsure" Rockridge hospital marker L2760 exists at 67.3/49.67 — check it's the right building). Flamingo Island: Maverick (+ Sea Sparrow per games.gg) and a plane. Wild Hog Airfield, south of Port Gellhorn, Kelly County: helipad by the strip with a Buzzard. North of Ambrosia: helipad. Moreau, Lummox County: National Park Ranger base with a Maverick; another remote pad at the far north edge. Ocean Beach beachfront hotel roof.
- Suggested category: vehicle-spots. Page: /gameplay/how-to-get-a-helicopter-in-gta-6/

### 2026-12-20 18:15 · Parachutes · "Free parachute: Badger R&D Tower, Key Lento" and base-jump roofs "Maven Residences", "Crimson Palms Condominiums"
- Source: https://www.shacknews.com/article/151460/how-to-get-a-parachute-in-gta-6 (23 Nov; tower) plus https://games.gg/grand-theft-auto-vi/guides/gta-6-how-to-get-a-parachute/ (upd. 21 Nov) and https://www.ofzenandcomputing.com/how-to-get-a-parachute-in-gta-6-and-best-places-to-jump/ (20 Nov); no coordinates
- Badger R&D Tower: just south of Jason's house in Key Lento; also a WAiNK landmark scan; parachute on the metal platform at the top (enter by the bottom door). Maven Residences: lift to a roof helipad, south-west of Panos Plaza. Crimson Palms Condominiums: northern Washington Beach. Both are base-jump spots (25 reported, mostly Vice-Dale County roofs).
- Suggested category: other (or viewpoints for the jump spots). Page: /gameplay/how-to-get-a-parachute-in-gta-6/

### 2026-12-17 12:15 · Police / impound · "Police impound lots (Key Lento, Hamlet, Port Gellhorn and others)"
- Source: https://www.keengamer.com/articles/guides/gta-6-how-to-get-your-impounded-car-back-from-every-lot/ (upd. 8 Dec; says 11 lots, single source) plus https://allthings.how/gta-6-impounded-car-how-to-get-it-back/ (upd. 15 Dec); no coordinates
- Key Lento: beside the police station, across from the Fleeca bank. Port Gellhorn: beside the police station on Butternut Road, east of the highway through town. Hamlet: scissor lift by a POLICE IMPOUND sign. Downtown Vice City: fenced yard next to the police station, through the VCPD / Parking Department garage. Crosstown: multi-storey police impound west of the Crosstown station (Infernus page). Others named: Capri, Ocean Beach, Washington Beach, Tequesta, Ambrosia, Waning Sands, Moreau.
- Each lot sits next to a station; several stations are already on the map (police category), but the lots' exact offsets aren't described. Suggested category: police. Page: /gameplay/how-to-get-your-impounded-car-back-in-gta-6/

### 2026-12-17 00:15 · Weapons · "Blue-door weapons room, Bluegrass (11 guns, grenades, body armor; restocks daily)"
- Source: https://gaminghq.eu/2026/12/15/gta-6-hidden-weapons-warehouse/ (15 Dec) plus GameRant (14 Dec) and ScreenRant (15 Dec); no coordinates
- Hangar-like building under a railroad bridge in Bluegrass, South Vice-Dale County: south-west of Vice City International Airport, north of Hamlet. Large blue sliding door, next to a building with FOR SALE painted on the wall; excavator parked beside it. Opened by switching Jason/Lucia at the door or ramming it with the excavator.
- Suggested category: weapons. Page: /gameplay/where-to-find-free-weapons-in-gta-6/

### 2026-12-15 06:15 · Gang hideout · "Kolts Stash House, Port Gellhorn (Kolts & Associates; no-code safe, vent cash, Kolt 556 rifle)"
- Source: https://games.gg/grand-theft-auto-vi/guides/grand-theft-auto-6-stash-house-guide-safe-vent-cash-556-rifle/ (upd. 12 Dec) plus KeenGamer and GTA BOOM; no coordinates
- Small house in the residential streets of north Port Gellhorn, Kelly County: just north-west of the Wasteland Off-Road mod shop, a few streets east of Brooks Boatworks. Back fence and pool behind it.
- Suggested category: gangs. Page: /gameplay/how-to-rob-the-kolts-stash-house-in-gta-6/

### 2026-12-15 06:15 · Money spot · "Rusty car in the swamp off Cottonmouth Lake (respawning drug bricks, reported glitch)"
- Source: https://comicbook.com/gaming/news/gta-6-players-found-a-new-infinite-spawn-money-glitch-where-to-go-how-to-do-it/ (14 Dec); spot only shown on the article's map image, text says "the swamp just off Cottonmouth Lake"; alligators nearby
- Single source, unconfirmed. Page: /gameplay/is-there-a-money-glitch-in-gta-6/
- 2026-12-16: second source GamingBible (14 Dec): among trees, south-east of Gullet Marsh and west of Shoeless Keys; still no coordinates. https://www.gamingbible.com/news/gta-6-abandoned-car-money-stash-location-guide-315429-20261214

### 2026-12-15 00:15 · Gang hideout · "June Warehouse, Port Gellhorn (Kolts & Associates; no-code safe, Vatra SMG, Truth & Justice Caracara)"
- Source: https://games.gg/grand-theft-auto-vi/guides/kolt-and-associates-robbery-opportunity-walkthrough-grand-theft-auto-6/ (upd. 12 Dec) plus Gaming Pro Max and Xbox & Play; no coordinates
- Southern Port Gellhorn, Kelly County: blue and white building just west of the Delights strip club, near US-9 / Glenwood Avenue, across from Sarena's Bargain Store.
- Suggested category: gangs. Page: /gameplay/how-to-rob-june-warehouse-in-gta-6/

### 2026-12-15 00:15 · Gang hideout · "Kingpin Bowling Alley, Port Gellhorn (Kolts & Associates; safe 0300, Moreland 850, watch)"
- Source: https://games.gg/grand-theft-auto-vi/guides/kolt-and-associates-robbery-opportunity-walkthrough-grand-theft-auto-6/ (upd. 12 Dec) plus PC Gamer, VGC; no coordinates
- Southern Port Gellhorn, just south of the Pawn & Gun. Enter from the south side.
- Suggested category: gangs. Page: /gameplay/how-to-rob-kingpin-bowling-alley-in-gta-6/

### 2026-12-14 18:15 · Gang hideout · "La Cascara Motel, Port Gellhorn (Kolts & Associates; safe 6969, Scrapper VF5C, Firebug Dominator)"
- Source: https://www.gamesradar.com/games/grand-theft-auto/gta-6-lieutenant-room-safe-code-la-cascara/ (3 Dec) plus Insider Gaming and games.gg; no coordinates
- North-west end / western waterfront of Port Gellhorn, beach on the north side behind it. Four-floor motel, safe on the top floor.
- Suggested category: gangs. Page: /gameplay/how-to-rob-la-cascara-motel-in-gta-6/

### 2026-12-14 18:15 · Gang hideout · "Brooks Boatworks, Port Gellhorn (Kolts & Associates; safe 6823, Clunker 556, Caracara)"
- Source: https://www.pcgamer.com/games/grand-theft-auto/gta-6-brooks-boatworks-safe-code/ (21 Nov) and VGC; no coordinates
- North side of Port Gellhorn, just right of (past) the larger bridge. Main gate guarded; unlocked side gate to the right.
- Suggested category: gangs. Page: /gameplay/how-to-rob-brooks-boatworks-in-gta-6/

### 2026-12-14 12:15 · Gang hideout · "Nova Auto Junkyard, Hamlet (M7; gold KZ-59, Teniente Manana, safe 7777)"
- Source: https://www.videogameschronicle.com/guide/gta-6-nova-auto-junkyard-safe-code (3 Dec) and two player guides; no coordinates
- Eastern / north-eastern Hamlet, Mariana County, beside the highway near the Layin' Ink tattoo shop; one guide says east of Boone Speedway. KZ-59 under the northern awning, Manana in the garage.
- Suggested category: gangs. Page: /gameplay/how-to-rob-nova-auto-junkyard-in-gta-6/

### 2026-12-14 12:15 · Robbery / rare car · "Waxman Island yard (Purple Drank Emerus, Quarter Mile ES9, safe 5800)"
- Source: https://games.gg/grand-theft-auto-vi/guides/grand-theft-auto-6-waxman-island-safe-code-purple-drank-emerus/ (updated 12 Dec); no coordinates
- games.gg: Chatfield Storage and Logistics, Bowsprit Street, west Waxman Island under the highway, next to the Pay 'n' Spray. XboxPlay (23 Nov) says the east of the island instead, so check in-game before pinning.
- Suggested category: vehicle-spawns or gangs. Page: /gameplay/how-to-rob-waxman-island-in-gta-6/

### 2026-12-14 06:15 · Secret / loot · "Tequesta storage unit stash (grenade launcher, rifle, armour)"
- Source: https://insider-gaming.com/best-secret-loot-location-early-game-gta-6/ (21 Nov); no coordinates
- Unlocked storage unit in an apartment complex in Tequesta, Vice-Dale County, directly opposite the Vice Seven Condominiums gym. Exact unit shown only in the guide's screenshots.
- Suggested category: weapons or a secrets category. Page: /gameplay/where-is-the-secret-storage-unit-in-gta-6/

### 2026-12-14 06:15 · Gang hideout · "M7 Weed Grow, Lake Tallaloko (Marabunta Grande Type 9 SMG, Verdant Buccaneer)"
- Source: https://gamingpromax.com/gta-6-marabunta-grande-type-9-verdant-buccaneer/ (5 Dec); no coordinates
- Compound on the north-east shore of Lake Tallaloko, East Lummox County, nearest town Millport. Car parked outside by the greenhouses.
- Suggested category: gangs. Page: /gameplay/how-to-rob-the-m7-weed-grow-in-gta-6/

### 2026-12-14 06:15 · Gang hideout · "Kamar Devon Community Center, Southside"
- Source: https://xboxplay.games/gta-6/gta-6-kamar-devon-community-center-valuable-locations-77548 (24 Nov); no coordinates
- Southside, south-west Vice City, south of Vice City International Airport; white and red graffiti walls, SUV parked by the barricaded front door.
- Suggested category: gangs. Page: /gameplay/how-to-rob-kamar-devon-community-center-in-gta-6/

### 2026-12-14 06:15 · Easter egg · "Mario and Luigi hats block, Moreau ruins"
- Source: https://kotaku.com/gta-6-includes-a-mario-and-luigi-easter-egg-2000759536 (23 Nov); no coordinates
- Brick-and-stone ruins in the woods in south-west Moreau, Lummox County; floating half-invisible block above one of the tallest parts.
- Suggested category: a secrets/easter-egg category. Page: /gameplay/gta-6-easter-eggs/

### 2026-12-13 12:15 · Secret / underwater · "Burg Industries underwater labs (five, east of Little Hardin Island)"
- Source: https://comingsoon.net/games/news/2244205-gta-6-underwater-easter-egg-burg-industries (11 Dec, PlayStation LifeStyle crosspost of an Enigma Gaming clip on X); no coordinates
- Five sunken research stations in the sea east of Little Hardin Island (eastern Leonida), each marked by large yellow buoys or metal frames above the water; hatch underneath. Separate earlier report: a BURG station west of Mile Zero Air Station under a yellow buoy.
- No marker for these in map-markers.json. Suggested category: a secrets/easter-egg category. Page: /gameplay/where-are-the-burg-industries-underwater-labs-in-gta-6/

### 2026-12-13 00:15 · Secret / safe · "Belpoint wrecked yacht safe (code 731997)"
- Sources: https://www.keengamer.com/articles/guides/gta-6-belpoint-yacht-safe-code-and-location/ (8 Dec), https://rarethief.com/gta-vi-belpoint-yacht-safe-code-and-bg-ark-royal-ashore-watch/ (5 Dec); no coordinates
- Yacht run aground on its side in a lagoon at the southern tip of Belpoint island (SW of Capri), north shore of the lagoon by a small wooded point, pink flamingo floats around it. How To GTA 6 says grid G3 on the official map.
- Our Belpoint markers (lighthouse scan, flamingo pins at the SE docks/beach) are nearby but none marks this spot. Suggested category: a secrets/easter-egg category. Page: /gameplay/where-is-the-belpoint-yacht-safe-in-gta-6/

### 2026-12-12 18:15 · Weapons · "Unique weapon spots: Outlaw's Cabin (Martha's 1922 Pistol), shed south of Bonanza (Lyle's revolver), Payday Loans Little Cuba (Nipper .38)"
- Source: https://www.gamespot.com/articles/gta-6-standout-weapons-legendary-missable-unique/ (1 Dec); no coordinates
- Martha's 1922 Pistol: Outlaw's Cabin, northern Lummox County; visit the cellar, take the card, check the fireplace.
- Lyle's H&L .38 Revolver: rundown shed south of Bonanza, trunk of a vintage Vamos.
- Low Point Nipper .38: Payday Loans store, Little Cuba, Vice City (Lucia only).
- None of these buildings has a marker in map-markers.json. Suggested category: a weapons category. Page: /gameplay/which-unique-weapons-are-missable-in-gta-6/

### 2026-12-12 00:15 · Secret / vehicle spawn · "Secret prison tunnel shed and Anthony's Auto Repair (Stallion garage)"
- Sources: https://www.gfinityesports.com/article/gta-6-how-to-find-the-secret-prison-tunnel-safe-code-rewards (2 Dec, upd. 8 Dec), https://www.gamingdeputy.com/france/gta-6-tunnel-secret-prison-code-coffre/ (2 Dec); no coordinates
- Shed: small shed just north of Leonida State Prison, northeast of Capri, next to the Emerald River. A gtadb "Prison" marker (L527, Kelly County) exists but "just north" is not precise enough to pin the shed.
- Garage: Anthony's Auto Repair, a small house just west of Ambrosia; keypad 120113, Classique Emancipator Stallion inside. No Anthony's marker in map-markers.json.

### 2026-12-11 18:15 · Vehicle spawn · "Bulletproof cars: Devil's Rope Gauntlet (Hog Stars Garage, Ambrosia) and Bourbon Windsor (Sound4Sound Studio, Stockyard)"
- Sources: https://www.vice.com/en/article/gta-6-bulletproof-car-location/ (7 Dec), https://www.keengamer.com/articles/guides/gta-6-all-bulletproof-car-locations-and-how-to-get-them/ (7 Dec), https://alcasthq.com/gta-6-bulletproof-cars/ (10 Dec); no coordinates
- Gauntlet: Hog Stars Garage (Final Chapter biker hideout) on Acacia Street, Ambrosia, directly behind Big Joe's Car Wash, just north of Ambrosia's Pay 'n' Spray. No Hog Stars, Big Joe's or Ambrosia Pay 'n' Spray marker in map-markers.json.
- Windsor: Sound4Sound Studio (San4San hideout), Stockyard, north Vice City. No studio marker; Stockyard shop markers are nearby but don't pin the building.
- Suggested category: a vehicle-spawn category. Page: /gameplay/where-to-find-bulletproof-cars-in-gta-6/

### 2026-12-11 12:15 · Secret / landmark · "Presidential bunker (Sharktooth Island) and IAA blacksite hatch (Grassrivers)"
- Source: https://www.windowscentral.com/gaming/how-to-start-and-complete-the-gta-6-presidential-bunker-and-brainwashing-secret-mission-to-get-a-permanent-max-focus-boost (10 Dec); no coordinates
- Start: veteran Jose Bermudez at the memorial in Downtown Vice City; his apartment is in Little Cuba (second floor, Cuban flag outside).
- Bunker: Sharktooth Island, just north of Waning Sands (swim from Waning Sands' northernmost point); door on the island's north side over the mound. No Sharktooth Island marker in map-markers.json.
- Blacksite: hatch in the trees in Grassrivers, south of the gun shop (not the main entrance). Gun shop not identified.
- Suggested category: a landmark/secret category. Page: /gameplay/how-to-do-the-presidential-bunker-secret-mission-in-gta-6/

### 2026-12-11 06:15 · Easter egg / landmark · "Pet cemetery and Benson Real Estate office (Grayson, Lummox County)"
- Sources: https://holdtoreset.com/where-to-find-the-pet-cemetery-easter-egg-in-gta-6/ (upd. 9 Dec), https://games.gg/grand-theft-auto-vi/guides/grand-theft-auto-6-black-cat-pet-cemetery-mystery-solution/ (8 Dec); no coordinates
- Cemetery: clearing in the woods on the south edge of Grayson, near State Road/Route 73, reached by a trail from the Benson Real Estate office on Grayson's main road. Grayson is on San Malo Bay (north-west vs south-west Lummox County disputed). No Grayson or Benson marker in map-markers.json.
- Suggested category: a landmark/secret category. Page: /gameplay/where-is-the-pet-cemetery-in-gta-6/

### 2026-12-11 00:15 · Easter egg / landmark · "Ghost lady (La Llorona) road, north of Bret's Killtelligence Provisions (Lummox County)"
- Sources: https://www.gtaboom.com/how-to-trigger-the-gta-6-ghost-lady-in-lummox-county-9d7f (30 Nov), https://holdtoreset.com/where-to-find-the-la-llorona-ghost-in-gta-6/ (upd. 9 Dec); no coordinates
- Road running north from Bret's Killtelligence Provisions marker near Mount Kalaga; right fork at the railroad crossing north-east of that marker (GTA BOOM). Other reported spots: back roads around Grayson, Sassafras Road near a tunnel (east Lummox County). Hold To Reset says no fixed spot. No Bret's marker in map-markers.json.
- Suggested category: a landmark/secret category. Page: /gameplay/where-is-the-ghost-lady-in-gta-6/

### 2026-12-10 18:15 · Landmark / weapon · "St. Lucia Lighthouse ghost ship and Cursed Knife wreck (Little Hardin Island)"
- Sources: https://www.keengamer.com/articles/guides/gta-6-ghost-ship-walkthrough-and-cursed-knife-location/ (7 Dec), https://gtaculture.com/guides/gta-6-ghosts-paranormal (upd. 7 Dec); no coordinates
- Lighthouse on the northern tip of Little Hardin Island, north-east Leonida, across the basin south-east of Millport (near Richard Barebone State Park per GTA Culture). Ruined keeper's cottage north-west of it. Cursed Knife in a sunken rowboat somewhere east of the lighthouse (find with metal detector). No Little Hardin or St. Lucia marker in map-markers.json; the existing "Lighthouse" pins are Catalan Key and Lummox County, not this one.
- Suggested category: `landmarks` (lighthouse) plus `weapons` for the knife. Page: /gameplay/where-is-the-ghost-ship-in-gta-6/

### 2026-12-10 12:15 · Rare car spawn · "Annis Drifter Elegy (Gellhorn International Raceway workshop)"
- Sources: https://www.magicgameworld.com/gta-6-drifter-elegy-location-enter-the-gellhorn-raceway-workshop/ (upd. 7 Dec), https://gamesfuze.com/guides/how-to-get-a-drift-car-in-gta-6/ (24 Nov); no coordinates
- Inside a workshop at Gellhorn International Raceway (marker "Gellhorn International Raceway", x 25.49 / y 41.66). Magic Game World: Qwick-Fix workshop near the bottom loop of the smaller winding circuit, behind the grandstand bend, two roller shutters + grey side door. GamesFuze: paddock area behind the drag strip, near the long straight. The two disagree on which building, so not placed.
- Suggested category: `vehicle-spawns` (or rare cars). Page: /gameplay/how-to-drift-in-gta-6/

### 2026-12-10 00:15 · Landmark / item · "Crashed drug plane (Pelican Valley) and Undaunted cocaine yacht (west of Bobcat Key)"
- Source: https://www.altchar.com/guides/grand-theft-auto-6-how-to-find-the-crashed-drug-plane-and-its-hidden-cocaine-yacht-auOLF1R05PeV (4 Dec); no coordinates
- Plane: on a bank on the west side of Pelican Valley (Grassrivers swamp between Gullet Marsh and Wetman Bay, north-west of Key Lento), 2 cocaine bricks + pilot's notepad. Yacht "Undaunted": open water due west of Bobcat Key (small airstrip near Tola Bay, north-west of Watson Bay), cash + 3 bricks. No placeable landmark in map-markers.json.
- Suggested category: a landmark/secret category. Page: /gameplay/where-is-the-crashed-drug-plane-in-gta-6/

### 2026-12-09 12:15 · Weapon / landmark · "Dawson Dam control room and Patriarch DRX wreck (Kalaga Reservoir)"
- Sources: https://holdtoreset.com/how-to-drain-the-kalaga-reservoir-in-gta-6/ (5 Dec), https://www.mmoso.com/news/gta-6-kalaga-reservoir-patriarch-drx-guide (7 Dec); no coordinates
- Dawson Dam at the north end of Kalaga Reservoir (long narrow lake west of Lake Tallaloko, south of Moreau, Mount Kalaga National Park, Lummox County), near the highway bridge; control building with roof hatch. Patriarch DRX pistol beside an old station wagon in the south-west part of the lake bed, south of the dam. No dam or reservoir landmark in map-markers.json to derive from.
- Suggested category: `weapons` (pistol) plus a landmark for the dam. Page: /gameplay/how-to-drain-the-kalaga-reservoir-in-gta-6/

### 2026-12-09 06:15 · Curiosity / landmark · "Christmas house (Key Lento stilt house, festive poodle, Rudolph Tao boat)"
- Sources: https://www.gfinityesports.com/article/gta-6-christmas-house-location-all-collectibles (upd. 8 Dec), https://xboxplay.games/gta-6/gta-6-christmas-house-location-key-lento-poodle-guide-77761 (3 Dec); no coordinates
- Decorated stilt house on Key Lento's north coast, waterfront side of Sunset Drive, about half a mile south-west of Jason's House (marker "Jason's House", x 57.69 / y 86.06) beyond the Badger R&D tower; near Key Lento Fleeca and Plunge Masters. "About half a mile" is not exact enough to derive x/y, and the two guides place it slightly differently.
- Suggested category: `waink` (Curiosities) or `landmarks`. Page: /gameplay/where-is-the-christmas-house-in-gta-6/

### 2026-12-07 18:15 · Rare car spawn · "Pegassi Vitello: Waning Sands villa garage / Ocean Beach Drive car meet"
- Sources: https://vulkk.com/2026/12/04/gta-6-randys-wish-list-pegassi-vitello-guide/ (4 Dec), https://www.altchar.com/guides/grand-theft-auto-6-how-to-find-the-pegassi-vitello-a2pnb9V8BCpz (3 Dec); no coordinates
- Randy's Vitello (Vulkk): garage on the right side of a gated villa in Waning Sands, dog inside. Street spawn (AltChar): Ocean Beach Drive in front of the seafront buildings, or the NPC car meet at the end of Ocean Beach Drive; also NINE1NINE / Jack of Hearts areas. No villa or car-meet landmark in map-markers.json to derive from.
- Suggested category: `vehicle-spawns` (or rare cars). Page: /gameplay/where-to-find-the-pegassi-vitello-in-gta-6/

### 2026-12-07 12:15 · Rare car spawn · "Pegassi Infernus: Crosstown police impound car park"
- Sources: https://www.pcgamer.com/games/grand-theft-auto/gta-6-pegassi-infernus-location/ (25 Nov), https://vulkk.com/2026/12/04/gta-6-randys-wish-list-pegassi-infernus-guide/ (4 Dec), https://insider-gaming.com/where-to-find-the-pegassi-infernus-gta-6/ ; no coordinates
- Police impound multi-storey car park in south-west Crosstown, just west of the Crosstown police station (NW 9th St per Insider Gaming; "not far from the hospital" per Vulkk). Purple Infernus on level 7 (PC Gamer) or 9 (Insider). Entry by yellow lift on the south side (PC Gamer) or keypad door in the south corner (Vulkk). No Crosstown police station marker exists in map-markers.json to derive from.
- Suggested category: `vehicle-spawns` (or rare cars). Page: /gameplay/where-to-find-the-pegassi-infernus-in-gta-6/

### 2026-12-07 06:15 · Rare car spawn · "Truffade Thrax: Andrew Node's garage (Starfish Island), Boone Speedway, Dalton Island Club"
- Sources: https://www.pcgamer.com/games/grand-theft-auto/gta-6-truffade-thrax-andrew-node-no-flusher/ (26 Nov) and https://www.keengamer.com/articles/guides/gta-6-truffade-thrax-location-and-andrew-node-quest/ (25 Nov); no coordinates
- Andrew Node's supercharged Thrax: white garage at his mansion on the southern side of Starfish Island (backwards-L house, reached by boat; garage on the right after going round the left of the house per PC Gamer). Guaranteed after the No Flusher graffiti hunt. Standard Thrax: random spawn on a transporter outside Boone Speedway, south-west Hamlet (KeenGamer). Randy's Thrax: behind the Dalton Island Club, ferry from Waxman Island (KeenGamer). None of these landmarks are in the markers file.
- Suggested category: `vehicle-spawns` (or rare cars). Page: /gameplay/where-to-find-the-truffade-thrax-in-gta-6/

### 2026-12-07 06:15 · Rare car spawn · "Declasse Mamba GT mansion, south Leaf Links (¡Dale Mamba!)"
- Sources: https://powerpyx.com/gta-6-dale-mamba-steal-the-declasse-mamba-gt-walkthrough (25 Nov, upd. 3 Dec), https://insider-gaming.com/where-to-find-the-mamba-gt-in-gta-6/ , https://patchcrazy.co.uk/how-to-steal-the-declasse-mamba-gt-gta-6/ ; no coordinates
- Guarded mansion at the south end of Leaf Links near the golf course; car in the driveway at the front, key behind the living-room sofa. Possibly the same mansion as the Red Queen Dubsta entry below (south Leaf Links) — unconfirmed.
- Suggested category: `vehicle-spawns` (or rare cars). Page: /gameplay/where-to-find-the-declasse-mamba-gt-in-gta-6/

### 2026-12-06 18:15 · Rare car spawn · "Pegassi Tempesta, Tallaloko Resort (Randy's job car)"
- Sources: https://vulkk.com/2026/12/04/gta-6-randys-wish-list-pegassi-tempesta-guide/ (4 Dec) and https://allthings.how/gta-6-pegassi-tempesta-location/ (updated 26 Nov); no coordinates
- Resort mostly ringed by hills; car up a slope past the road / in the driveway beside cabin number two. Enter where the fence meets the water (SE corner), exit NE under a toll-style gate. Disputed: AltChar puts a guaranteed Tempesta on Ocean Beach Drive in front of the seafront buildings; Insider Gaming a towed one on NE 3rd St near a building with a helipad. AllThingsHow one-offs: Mojito (hotel, Tequesta Retreat), Gold Rush (restaurant, Ocean Beach), Valiant (VCPD recruitment drive, Vice Beach).
- Suggested category: `vehicle-spawns` (or rare cars). Page: /gameplay/where-to-find-the-pegassi-tempesta-in-gta-6/

### 2026-12-06 12:15 · Rare car spawn · "Piccia Furia mansion garage, Peacock Estates"
- Sources: https://www.videogameschronicle.com/guide/gta-6-randys-wish-list-car-locations/ (3–4 Dec) and https://www.pushsquare.com/guides/gta-6-randys-wish-list-vehicle-locations (29 Nov); no coordinates
- Both guides put this Randy's Wish List car in the garage of a mansion in Peacock Estates. No single landmark in the markers file to place it from. Disputed: PC Gamer (3 Dec) found it outside NINE1NINE in Downtown instead (now pinned) and an alarm-free Chapter 4 Furia at the Y Hotel. Page: /gameplay/where-to-find-the-piccia-furia-in-gta-6/
- Suggested category: `vehicle-spawns` (or rare cars). Page: /gameplay/what-do-you-get-for-finishing-randys-wish-list-in-gta-6/

### 2026-12-06 00:15 · Rare car spawn · "Ocelot Bloodless Jugular garage, north Belville"
- Source: https://www.pcgamer.com/games/grand-theft-auto/gta-6-ocelot-bloodless-jugular-location/ (hands-on guide, 24 Nov; no coordinates)
- Northern edge of Belville (Leonard County). Cluster of four homes laid out in an X; the car is in the garage of the southernmost house. Key cloner needed; armed owner; standard tracker (no police).
- Suggested category: `vehicle-spawns` (or rare cars). Page: /gameplay/where-to-find-the-ocelot-bloodless-jugular-in-gta-6/

### 2026-12-06 00:15 · Rare car spawn · "Red Queen Dubsta mansion (south Leaf Links) and Freddie's Dubsta bunker (NW of Lake Leonida)"
- Source: https://www.pcgamer.com/games/grand-theft-auto/gta-6-benefactor-dubsta-location/ (hands-on guide, 3 Dec; no coordinates)
- Red Queen Dubsta: parked in front of a mansion in southern Leaf Links. Freddie's Dubsta: inside his doomsday bunker north-west of Lake Leonida. Both described as guaranteed. (Gilded Dubsta = Buckingham Jubilee mansion entry below.)
- Suggested category: `vehicle-spawns` (or rare cars). Page: /gameplay/where-to-find-the-benefactor-dubsta-in-gta-6/

### 2026-12-06 00:15 · Rare car spawn · "Bravado Banshee showroom, Southside (south Vice-Dale County)"
- Source: https://insider-gaming.com/where-to-find-the-bravado-banshee-in-gta-6/ (guide with video; no coordinates, no date shown)
- Large showroom building in the top-right of Southside, just left of Peacock Bay; the Banshee is inside. Drive out through the glass window.
- 2026-12-06 06:15 update: PC Gamer (26 Nov) + Magic Game World (30 Nov) name it Sunrise Premium Autos, north tip of Southside, NE of Hamlet, across the road (west) from Ron Gas - Southside, SW of Pay 'n' Spray - Salton. Neither Ron Gas nor the Salton Pay 'n' Spray is in the markers file, so still not placeable. Beebom (unconfirmed) also reports random Banshees outside Sweetbay Inn, East Buckley Drive, Capri (~3 am) and at a cream waterfront mansion in northern Capri.
- Suggested category: `vehicle-spawns` (or rare cars). Page: /gameplay/where-to-find-the-bravado-banshee-in-gta-6/

### 2026-12-05 18:15 · Rare car spawn · "Buckingham Jubilee mansion, north-west Starfish Island"
- Source: https://www.pcgamer.com/games/grand-theft-auto/gta-6-buckingham-jubilee-location/ (hands-on guide, 1 Dec; no coordinates)
- Mansion on the north-west side of Starfish Island, inside the gated private neighbourhood. Jubilee in the open driveway; Benefactor Gilded Dubsta always in the garage; Pegassi Infernus spawned on the right side of the house afterwards. Gate guards trigger the advanced tracker on exit.
- Suggested category: `vehicle-spawns` (or rare cars). Page: /gameplay/where-to-find-the-buckingham-jubilee-in-gta-6/

### 2026-12-04 06:15 · Rare car / garage · "Vanessa's lock-up (pink Pfister Growler), La Perle"
- Source: https://www.gamesradar.com/games/grand-theft-auto/gta-6-growler-pink-porsche/ (guide, updated 3 Dec; no coordinates)
- Lock-up in La Perle, right next to Auntie's Place. Door code 92665 (from Vanessa's laptop in the Chapter 3 apartment). Holds a baby-pink Pfister Growler; opening it unlocks the lock-up as a garage.
- Suggested category: `vehicle-spawns` (or rare cars). Page: /gameplay/how-to-get-vanessas-pink-growler-in-gta-6/

### 2026-12-03 06:15 · Money spot (glitch, reportedly patched) · "Red barn north-east of Hamlet (Apollo Aggregates?)"
- Source: https://kami-labs.fr/en/grand-theft-auto-6/faille-argent-gta-6-grange-hamlet/ (21 Nov; relays Insider Gaming and KeenGamer, which name it Apollo Aggregates; no coordinates)
- Red barn north-east / east of Hamlet, north of Key Lento, South Vice-Dale County. Cocaine in the small back office, cash bag in the open van in the middle.
- Glitch reportedly stopped working after Update 1.003 (Reddit via Bozok Media, 2 Dec) — the loot spot may still be worth a pin.
- Suggested category: `other` or a money category. Page: /gameplay/is-there-a-money-glitch-in-gta-6/

### 2026-12-02 18:15 · Collectible card / easter egg · "León Correo (Messi parody) cards ×3"
- Source: https://khelnow.com/gaming/gta-6-lionel-messi-leon-corre-card-202612 (news, 2 Dec; X posts by @433 27 Nov and @NitroFooty 29 Nov; no coordinates)
- Gold: villa on the south-east of Capri Island, top floor, "two houses north on the southern road" from the helipad (no helipad pin in our file).
- Dusty pink: inside the Waterfront Suites residential complex, Washington Island.
- Silver: inside a residential complex near Peacock Bay.
- Suggested category: `other` (easter egg) or a cards category. Pages: /gameplay/gta-6-easter-eggs/ , /collectibles/how-do-collectible-cards-work-in-gta-6/

### 2026-12-02 12:15 · Easter egg / puzzle · "Leonidan Supremacy mystery: Evergreen Cabin + clue spots"
- Source: https://rockstarintel.com/gta-vi-players-discover-a-hidden-mystery-across-leonida-how-to-access-hidden-locations/ (news, 30 Nov; credits u/akspree on r/GTA6; no coordinates)
- Evergreen Cabin, western side of Lake Tallaloko: locked room, code 7304 → Tallaloko Knife + jewellery lockbox (>$60k). This is the main pin.
- Clue spots, also unplaced: Blanco Memorial (Salton Memorial Island), bell at Tallaloko Amphitheater, Poppers Convenience back office (Watson Bay), underwater BURG research facility. Monument (Manifest Canyon) and Big Entrance (Dalton Island) already have guide-placed WAiNK pins.
- 2026-12-08 update: VGC (30 Nov) puts the cabin in a guarded gated lakeside community in the Tallaloko Lakeside Resort area, near the Tallaloko Amphitheater, East Lummox County; BURG facility is west of Mile Zero Air Station under a yellow buoy (VGC, PC Games). Still no coordinates and no matching landmark in map-markers.json (only a best-guess Millport drone-race pin).
- Suggested category: `other` (easter egg). Page: /gameplay/how-to-solve-the-leonidan-supremacy-mystery-in-gta-6/

### 2026-12-02 06:15 · Easter egg · "Undead Nightmare painting garage, Rialto Islands"
- Source: https://www.keengamer.com/articles/news/gta-6-players-discover-hidden-undead-nightmare-easter-egg/ (news, 30 Nov; credits Synth Potato on X; no coordinates)
- Hidden garage in the northernmost building on the Rialto Islands; easel painting of Ayauhtéotl with the jade mask. Rialto Islands has gtadb markers (Redwood Suites, Rivo Bridge) but none is "the northernmost building".
- Suggested category: `other` (easter egg). Page: /gameplay/gta-6-easter-eggs/

### 2026-12-02 06:15 · Money spot · "Manatee Motel (safe, tiger, Laird 350)"
- Source: https://www.gtaboom.com/gta-6-early-money-motel-tiger-attack-614c (hands-on guide, 19 Nov; no coordinates)
- South of Hamlet and north-east of Cottonmouth Lake, Mariana County. Safe ~$1,066 + $342 + cocaine; Kingfisher's Laird 350. Same motel as the older Laird 350 entry in this file.
- Suggested category: `other` or `weapons`. Pages: /gameplay/how-to-make-money-in-gta-6/ , /gameplay/where-to-find-free-weapons-in-gta-6/

### 2026-11-29 · Planes · "Bottcher Duster airstrip off Boundary Road, Mariana County"
- Source: https://beebom.com/how-to-get-plane-in-gta-6/ (guide, 19 Nov; no coordinates)
- Small airstrip off Boundary Road, about 1.4 km from Jason's Key Lento house; reached by driving north toward Hamlet then looping south. Two gtadb "Airfield" markers sit in Mariana County, so it's unclear which one this is.
- Suggested category: `vehicle-spots`.

### 2026-11-29 · Planes · "McKittrick Farm airstrip (Kyle's Mallard), Frogswater"
- Source: https://howtovideogame.com/gta-6-plane-locations/ (guide, 25 Nov; no coordinates)
- Dirt runway with hangars at McKittrick Farm, Frogswater, Kelly County, just east of Port Gellhorn. The gtadb "Airfield" marker labelled Port Gellhorn may be it, but the source doesn't say so.
- Suggested category: `vehicle-spots`.

### 2026-11-29 · Planes · "Wild Hog Point small planes, western Kelly County"
- Source: https://gtaculture.com/guides/gta-6-how-to-get-a-plane-helicopter (fan wiki citing GameSpot, 27 Nov; no coordinates)
- On the coast west of Port Gellhorn. Open two-seat planes parked. No Wild Hog Point marker to derive from.
- Suggested category: `vehicle-spots`.

### 2026-11-29 00:15 · Mod shops · "Eight mod shops not yet on the map"
- Source: https://www.powerpyx.com/gta-6-all-mod-shops-locations/ , https://gamesfuze.com/locations/how-to-customize-your-car-in-gta-6-all-locations/ (guides, 18–24 Nov; county only, no coordinates)
- Capri Classic (muscle cars, Mariana County); Two Wheel Fury Motorsport (sports bikes, Vice-Dale); Vice Auto Customs (tuners, Vice-Dale); Lowballers Customs (lowriders, Vice-Dale); Stockyard Speedshop (hot rods, Vice-Dale); Whisler Motorsport (racing, Kelly County); Dirt Merchants (dirt bikes, Kelly County); Ledford Motorcycle Workshop (choppers, Lummox County). Already pinned: Coastal Auto Care, Euroform, Vice Vinyl, Rideout Customs, Wasteland Off-Road, One-Eyed Willie's. In-game: Map > Vehicles > Mod Shops lists discovered ones.
- Suggested category: `garages`.

### 2026-11-28 12:15 · Golf · "Dino Golf Challenge (abandoned mini golf), Frogswater"
- Source: https://www.ppe.pl/poradniki/432031/gta-6-golf-i-minigolf-jak-grac-i-wygrywac-zasady-mini-gry.html , https://www.powerpyx.com/gta-6-all-golf-course-locations/ (guides, 18–26 Nov; no coordinates given)
- Abandoned mini golf course in Frogswater, Kelly County, free to play. One of the 3 mini golf courses on /collectibles/all-golf-course-locations/ (the only one without a pin). No Frogswater marker in map-markers.json to derive from.
- Suggested category: `golf`.

### 2026-11-28 00:15 · Strangers & Freaks · "Freddie's doomsday compound (hurricane questline)"
- Source: https://www.keengamer.com/articles/guides/gta-6-hurricane-weather-guide-freddies-questline-walkthrough/ (guide, 27 Nov; no coordinates given)
- North of Lake Leonida in North Leonard County, close to the Lummox County border and SR-27. Hidden tunnel under an orange shipping container; water tower entry on the second visit. No nearby marker in map-markers.json to derive from.
- Suggested category: `other` (or a new `side-missions` category).

### 2026-11-28 00:15 · Easter eggs · "Haunted hotel for sale, Crosstown"
- Source: https://www.addictinggames.com/news/gta-6-players-discover-a-haunted-hotel-with-a-dark-secret (news, 20 Nov; no coordinates, no hotel name)
- Abandoned hotel "up for sale" in Crosstown, across the interstate from downtown Vice City. Rooftop has the seller's note and a collectible luxury watch. Crosstown has several gtadb markers, but none is this hotel, so the spot can't be derived.
- Suggested category: a new `easter-eggs` category.

### 2026-11-27 06:15 · Easter eggs · "Cool Dog's Dog Island beach (jet-ski dog)"
- Source: https://www.gfinityesports.com/article/gta-6-how-to-find-cool-dog-lucky-dog , https://gamesfuze.com/guides/how-to-find-dog-island-in-gta-6/ (guides, 19–24 Nov; no coordinates given)
- The rescue itself happens anywhere in open water in Gambit Bay near Key Lento (Partridge Bay also reported), so it isn't a fixed pin. The beach he takes you to ("Dog Island", several dogs, lockbox with sunglasses by an upturned boat, wallet ~$1,200) is a fixed place but no guide describes where it is. No marker to derive from.
- Suggested category: a new `easter-eggs` category.

### 2026-11-26 18:15 · Easter eggs · "Arthur Morgan's hat yard sale, south Port Gellhorn"
- Source: https://www.gfinityesports.com/article/gta-6-how-to-find-arthur-morgans-hat-red-dead-redemption-2-easter-egg , https://gameshorizon.com/guides/gta-6-arthur-morgans-hat-easter-egg-location/ (guides, 19–24 Nov; no coordinates given)
- Yard sale at a house with balloons tied outside, south side of Port Gellhorn; hat ("Genuine Cowboy Hat", $35) by the couch. Reported Chapter 2, possibly Lucia only. No nearby marker in map-markers.json to derive from.
- Suggested category: a new `easter-eggs` category.

### 2026-11-26 12:15 · Secret mission · "Capri Cops mission start, central Capri plaza"
- Source: https://gamerant.com/gta-6-capri-cops-secret-mission-cell-keys/ , https://gamerhour.net/guides/gta-6-secret-mission-capri-cops-kidnap-you-guide/ (guides, 24–25 Nov; no coordinates given, exact spot only in an image)
- Get taken in by Capri police around the central plaza of Capri (town west of Vice City). The cage lock-up you wake in has a dock with a boat; its location isn't described. No "central plaza" marker exists in map-markers.json to derive from.
- Suggested category: a new `easter-eggs` / secret-missions category. Reward: CPD Moreland 850 shotgun (weapons).

### 2026-11-25 12:15 · Easter eggs · "Circles of Hell house (metalheads' garage), northern Port Gellhorn"
- Source: https://www.gamingbible.com/news/gta-6-secret-hell-mission-satan-location-rewards-623661-20261123 (news, 23 Nov; no coordinates given)
- House with an open garage in the north of Port Gellhorn, north of the Stash House illegal operation. Night only (midnight–4 AM suggested). No Stash House marker exists in map-markers.json to derive from.
- Suggested category: a new `easter-eggs` category.

### 2026-11-24 18:15 · Easter eggs · "Vice City portal chain: Badger R&D radio tower, 12 LPL substations, Reactor 2 at LPL Turtle Head power station"
- Source: https://www.thetechbasket.com/gta-6-vice-city-portal-easter-egg/ (guide, 24 Nov), https://www.forbes.com/sites/paultassi/2026/11/23/a-gta-6-player-finds-tommy-vercettis-shirt-portal-to-original-vice-city/ (no coordinates given)
- Start: Badger R&D radio tower, Key Lento (top floor power switch + button).
- Substations in order: Downtown Vice City, Balsero, Key Lento, north end of Vice Beach, North Vice City, Port Gellhorn, Hamlet, Gloriana Key, Hamlet, Port Gellhorn, Hamlet, near Breakwater Quarry (SW of the airport). Two "Electric Substation" gtadb pins exist at the airport (L2436, L2552) but no source ties them to this chain.
- Portal: Reactor 2, LPL Turtle Head power station, east of Hamlet (7 PM–6 AM). Not the Fuzzard Power Station already pinned in Peregrine Bay.
- Suggested category: a new `easter-eggs` category.

### 2026-11-24 12:15 · Easter eggs / meteorites · "Max Manhours' cabin + meteorite chunk under the north pier, Belpoint Island"
- Source: https://showgamer.com/en/guides/8122-gde-nayti-maksa-menhauersa-v-gta-6-tayna-ostrova-belpoynt (guide, 21 Nov; no coordinates given)
- Max Manhours' cabin: the northern tip of Belpoint Island (west of Capri, Mariana County). Talk to him through the window to the left of the door. Our Belpoint flamingo pins are at the south-east end, around x 17.1–17.6, y 57.4–57.8.
- Meteorite chunk: under the northern wooden pier on Belpoint, below a Santa Claus decoration; it glows purple.
- Suggested category: a new `easter-eggs` category for the cabin. Use a new `meteorites` category for the chunk.

### 2026-11-24 00:15 · Vehicle spots · "Private helipad east of Hamlet (Maverick-type helicopter)"
- Source: https://gamerant.com/gta-6-helicopter-location/ (hands-on, 19 Nov; no coordinates), https://happygamer.com/gta-6-how-to-get-a-helicopter-179627/ (secondhand)
- Private helipad in a guarded compound east of Hamlet, close to Key Lento. Guards at the gate checkpoint; you can climb the chain-link fence at the side. Helicopter is unlocked; no wanted level reported for taking it.
- Suggested category: `vehicle-spots`.

### 2026-11-23 00:15 · Easter eggs · "Giant crab, simulation house, merman, Dexter apartment"
- Source: https://gameriv.com/gta-6-easter-eggs/ (player reports collected by GameRiv, 22 Nov; unconfirmed, no coordinates given)
- Giant mutant crab: inside a building in Gullet Marsh (which building not stated).
- "It's a simulation" house: a house in Belville; conspiracy den in its garage.
- Merman: small island near Shores Keys, north-east of Key Lento.
- Dexter-style apartment: Trinity Apartments, Washington Island, Vice Beach; Slice of Life-style boat moored nearby.
- Suggested category: existing easter-egg/secret category if there is one, otherwise a new `easter-eggs` category.

### 2026-11-22 18:15 · Treasure / dive sites · "Six shipwreck dive sites off Key Lento + Island Dreams charter dock"
- Source: https://www.gtaboom.com/gta-6-treasure-hunting-2b73 , https://www.slashgear.com/2322274/gta-6-how-to-make-money-early-underwater-shipwreck-treasure-dives-locations/ (launch-week guides, unconfirmed; no coordinates given)
- Island Dreams Boat Charters (Kenton's shop, scuba gear on the dock): Key Lento. Not on our map.
- Nuestra Señora de la Noche (7 finds): south-east of Key Lento's tip, the search circle nearest the island (not the one by Abismo Key).
- Nuestra Señora de la Ética Laxa (5): south of La Noche, off Abismo Key.
- Urca de Cinco Torres (6): off south-east Key Lento, beside the small hooked island in the island chain.
- Nuestra Señora Lujuriosa (6): south-west of that hooked island, between it and the longer island to the south.
- Urca de Santa Sierra (6): farther out, east of the two wrecks by the island chain.
- Nuestra Señora del Ocio (10 doubloons, Island Dreams wreck): east of Key Lento, north-east of Kenton's shop, past a small offshore island.
- Suggested category: a new `treasure` / dive-sites category. Dive sites show in-game as map search circles, so you can read them off the pause map.

### 2026-11-22 12:30 · Weapons / money · "Free early weapons + Apollo Aggregates loot warehouse"
- Source: https://www.noobfeed.com/articles/gta-6-early-game-guns , https://www.gamingbible.com/news/gta-6-hidden-warehouse-14000-easy-money-location-951211-20261120 (launch-week guides, unconfirmed)
- Loot warehouse (Type 9 SMG, Duke 556, Kalinga 50, marked bills, drugs, Leroy Rook card, ~$14,000 total): GamingBible calls it Apollo Aggregates near Hamlet, South Vice-Dale; NoobFeed says ~3 miles from Jason's house. The community map already has an "Apollo Aggregates" landmark at x 61.49, y 71.05 (Peregrine Bay, east of Hamlet) — probably the same place, but I didn't add a pin because the drone-race guide also puts an "Apollo Aggregates" in Balsero.
- Kingfisher W-22 rifle: Kingfisher Compound, Grassrivers, building nearest the water (after Donnie mentions the robbery). No Kingfisher marker on our map.
- Laird 350 sniper: stranded men on the road Grassrivers → Hamlet (or an abandoned motel south of Hamlet; source contradicts itself).
- Hobo shotgun: industrial storage building off the highway south of Hamlet (listen for screaming).
- Nipper .38 pistol: spy ship wreck, southern tip of the south-east Permit Keys island. Permit Keys not labelled on our map.
- Gorse 425 shotgun: abandoned smuggler boat, northernmost Permit Keys island.
- Suggested category: a new `weapons` category (free weapon pickups) if you want these as their own layer.

### 2026-11-22 07:00 · Cocaine Flamingos · "10 reported flamingos without a pin + 12 best-guess pins to check"
- **Pinned on Nov 22 (best guesses, please nudge in-game):** Abismo Key SE coast, Capri Halloween house, outside La Costa (Capri), Key Lento eccentric house, Featherstone north tip / south shore / SE shore, 3 at the Meerwunder wreck beach, Watson Bay north end, Watson Bay candle room. I took the northern Featherstone island to be the long spit at the top of the NW island group and the Meerwunder beach to be the SE corner of the lower-right island there. The base map has no labels for those, so both are assumptions. Capri's lake was assumed to be Tortoise Lake.
- **Reported but not placeable (no pin):**
  - Capri: on a dock beside a dead body (two more reported nearby, near music; use Focus). Unconfirmed.
  - Capri: by the sunken ship, among lawn flamingos where only one is real. Unconfirmed.
  - Capri: front yard of a locked house west of Volcano Coffee Co.
  - Sandbar island south of Cottonmouth Lake (Leonida Keys), west side of the island. Cottonmouth Lake isn't on our map.
  - Key Lento: in the corner between two trees, just left of a fire hydrant. Unconfirmed.
  - Mile Zero Air Station: among the shoreline rocks of Goose Key (wanted level). Goose Key looks like the big south-west airbase island with Southwind, but no side of the coast was given.
  - Port Gellhorn: on top of the garbage heap, under an old fridge. Unconfirmed; there's no landfill on our map.
  - Riquezas Keys: inside a building with a radar dome on the big south-west island. There are two radar candidates (Weather Radar ~25.6, 90.5 and Air Force Radar Station on Maroon Key ~43.3, 93.3).
  - Watson Bay: beach party camp on the shore (one map puts it at Southwind instead). Unconfirmed.
  - Watson Bay: standing on a table in a small building. Unconfirmed.
- **Source:** https://vicecitydb.org/collectibles/cocaine-flamingos (fan database, updated Nov 21; 30 of 125 listed)
- **Suggested category:** `cocaine-flamingos`

### 2026-11-21 18:15 · Tattoo shops · "8 tattoo studios without a pin"
- **Reported:** Layin' Ink, Dominion Ink, Hyper Ink, Cross My Heart, Inkomplete Tattoo Co., Black Spot Tattoo (all Vice-Dale County), Blood Sugar Tattoo and Freedom Tattoo (Kelly County). Only county given, no landmark. In-game they show as an orange heart icon (map filter Style > Tattoos). Inked Mermaid, Twa Ponya and Electric Fang are already pinned. Page: /gameplay/where-are-the-tattoo-shops-in-gta-6/
- **Source:** https://www.powerpyx.com/gta-6-all-tattoo-studios-locations/ (player guide, unconfirmed)
- **Suggested category:** `barbers`

### 2026-11-21 06:30 · Shooting ranges · "Griffin Shooting Range (NW Vice City) and Rodgers Ranch (NE Port Gellhorn)"
- **Reported:** GTA 6's two shooting ranges. Griffin Shooting Range is in the north-west of Vice City; Rodgers Ranch is in the north-east of Port Gellhorn. Neither is on the map yet and no landmark was given. 2026-12-23 update: KeenGamer says Griffin is "near Black Eagle Ammu-Nation" in Balsero (that store isn't in the markers file, so still not placeable); games.gg puts Rodgers Ranch on the north-east edge of Port Gellhorn, Kelly County. Page: /gameplay/how-do-shooting-ranges-work-in-gta-6/
- **Source:** https://www.powerpyx.com/gta-6-all-shooting-range-gold-medal-challenges/ (player guide, unconfirmed)
- **Suggested category:** `gun-shops` or a new `shooting-ranges` category

### 2026-11-21 06:30 · Shops · "Chuck's Tackle & Shot (fishing lures), Key Lento"
- **Reported:** sells fishing lures; near Jason's place in Key Lento (Jason's House marker is at 57.69, 86.06), exact spot not given. Page: /gameplay/can-you-fish-and-hunt-in-gta-6/
- **Source:** https://www.shacknews.com/article/151389/how-to-go-fishing-gta6 (launch-day guide, unconfirmed)
- **Suggested category:** `gun-shops` (it's a tackle-and-gun store) or `shops`

### 2026-11-20 22:30 · Races · "Hit 'n' Run VC first street race + Yago's restaurant (Little Cuba)"
- **Reported:** the first street race flag ("Join a Street Race") appears near the border of Salton and Little Cuba after the Ch3 mission Dealer's Choice. Yago's Cuban restaurant is in Little Cuba, across from the Little Cuba souvenir store, with Euroform Automotive (car mod shop) around the corner. Other race venues named only by area: Ocean Beach, Gloriana Key, Salton (Hit 'n' Run VC groups). Page: /gameplay/how-to-unlock-street-races-in-gta-6/
- **Source:** https://outputlag.com/guides/gta-6-street-races-yago/ , https://techwiser.com/gta-6-racing-locations/ (player guides, unconfirmed)
- **Suggested category:** `races` (restaurant/Euroform: `side-jobs` or `other`)

### 2026-11-20 22:30 · Secrets · "Four-horse statue near Manifest Canyon; talking parrots liquor store in the Keys"
- **Reported:** a statue of four horses (one wearing a traffic cone) near Manifest Canyon makes the controller vibrate and beep as you approach. A liquor store in the Keys where parrots reveal hidden cash near a generator. Both Reddit finds, no exact spot. Page: /gameplay/gta-6-easter-eggs/
- **Source:** https://www.gamingbible.com/news/gta-6-easter-eggs-778903-20261120 (press round-up of Reddit posts, unconfirmed)
- **Suggested category:** a new `secrets` category

### 2026-11-20 12:30 · Vehicle spots · "Mile Zero Air Station (military base, fighter jets)"
- **Reported:** military base on Goose Key, Mariana County, far south-west of the map, south-east of Key Lento via the southern bridges. Jets, tank, APC, Buzzard. Stunt jump "Mile Zero Air Station Southeast" on the south-east corner off the southern access road. No Mile Zero place on the community map to pin to (the Mariana County Guard Booth / Radio Tower at ~28,93 might be it, but that's a guess). Page: /gameplay/how-to-get-a-fighter-jet-in-gta-6/
- **Source:** https://www.pcgamer.com/games/grand-theft-auto/gta-6-military-base-location/ (press guide)
- **Suggested category:** `vehicle-spots` (and `stunt-jumps` for the jump)

### 2026-11-20 12:30 · Secrets · "Skunk ape (Bigfoot) sighting, west of Gambit Bay"
- **Reported:** take the boat from Jason's house in Key Lento across Gambit Bay to a dead-end road on the west side of the peninsula; Focus prompt before landing, effigy by a tree in the mangroves. Page: /gameplay/where-is-bigfoot-in-gta-6/
- **Source:** https://www.pcgamer.com/games/grand-theft-auto/gta-6-bigfoot-location-skunk-ape/ (press guide, unconfirmed)
- **Suggested category:** none fits; a new `secrets` category

### 2026-11-20 12:30 · Easter eggs · "Marquis boat with Los Santos GPS, Jason's house"
- **Reported:** Marquis sailboat (Michael's GTA V model) near Jason's starting house in Key Lento (Jason's House marker is at 57.69, 86.06); its GPS shows Los Santos. Page: /gameplay/gta-6-easter-eggs/
- **Source:** https://gamerant.com/grand-theft-auto-6-gta-5-easter-egg-michael-boat/ (player reports via press)
- **Suggested category:** a new `secrets` category

### 2026-11-20 10:45 · Garages · "Bonita Court Garage, Bay Harbor"
- **Reported:** buyable garage ($34,000) in Bay Harbor. We have no Bay Harbor place on the map yet to pin it to.
- **Source:** https://beebom.com/gta-6-garage-locations/ (press guide)
- **Suggested category:** `garages`

### 2026-11-20 10:45 · Collectibles · "Spots the map couldn't place"
- **Reported:** ¡BOMBAZO! Issue 2342 magazine (rack in Ron Stop'n'Snack, Oldby Island, Vice Beach) and the Grayson Assembly WAiNK landmark scan (Grayson, Lummox County). Neither Oldby Island nor Grayson is on the community map yet.
- **Source:** https://www.powerpyx.com/gta-6-all-magazines-books-comics-locations/ and https://www.powerpyx.com/gta-6-all-landmark-scan-locations/
- **Suggested category:** `magazines` / `waink`

### 2026-11-20 10:45 · Collectibles · "Pins placed from descriptions — nudge when you see them"
- **What:** the collectible pins, the area-level garages and fences, and the vehicle spots added on Nov 20 were placed by reading guide descriptions (notes say "Pin placed from the … description"). When you're near one in-game, drag-check it with `?coords` and fix x/y, then set `confirmed`.
- **Still to come:** guides have only published 8 of 125 Cocaine Flamingos (now 20 pinned, see the Nov 22 entry), 16 of 112 WAiNK scans, 20 of 27 magazines and no card or underwater locations yet. The news sweep should add the rest as guides fill in.

### 2026-11-20 04:30 · Easter eggs · "Fast and Furious car garage, Vespucci Island"
- **Reported:** green tuner car (Brian O'Conner nod) inside the garage of a white house near the middle of Vespucci Island; break into the garage. Page: /gameplay/gta-6-easter-eggs/
- **Source:** https://www.bgr.com/2322463/gta-6-hidden-fast-and-furious-paul-walker-car/ (player reports via press, unconfirmed)
- **Suggested category:** `garages` or a new `vehicle-spawns` / `secrets` category

### 2026-11-20 04:30 · Easter eggs · "Bird's nest egg on a radio tower"
- **Reported:** nest of eggs on top of a tall radio/communications tower, ~7-minute climb; throw an egg for a cutscene. Which tower is unconfirmed (several Radio Tower markers already exist from the community import). Page: /gameplay/gta-6-easter-eggs/
- **Source:** https://www.ibtimes.co.uk/gta-6-player-discovers-literal-easter-egg-leonida-1833342 (player video, unconfirmed)
- **Suggested category:** `viewpoints` or a new `secrets` category

### 2026-11-19 18:15 · Secrets · "UFO encounter, Kelly County"
- **Reported:** random night encounter (best after 2 AM in-game, after Chapter 1) on a dirt road east of Port Gellhorn in Kelly County, near the Starlet Motel safehouse. Parked car with flickering headlights and open trunk; trail into the woods. Unlocks trophy "The Truth Is Out There". Page: /gameplay/where-is-the-ufo-in-gta-6/
- **Source:** https://vgtimes.com/gaming-news/175102-gta-6-players-discover-ufo-encounter-that-unlocks-a-secret-trophy.html (player reports via press, unconfirmed)
- **Suggested category:** none fits; `viewpoints` or a new `secrets` category

<!-- Entries are appended below this line, newest first, in this shape:

### 2026-11-16 14:00 · Cocaine Flamingos · "Flamingo behind the Ocean Drive hotel"
- **Reported:** on the roof ledge of the pink hotel, east end of Ocean Drive
- **Source:** https://reddit.com/… (community report, unconfirmed)
- **Suggested category:** `cocaine-flamingos`

-->
