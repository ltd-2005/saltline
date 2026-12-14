// Single source of truth for every photo on the site.
// Numbers are NOT typed anywhere: they are derived from batch order below.
// Change the order of BATCHES (or of photos inside a batch) and every file
// name, every <img> on every page and the prompt file renumber together.
//
// Pages reference a photo by key:  {{photo:home-hero}}  /  {{alt:home-hero}}

export const BATCHES = [
  {
    id: 'outside',
    name: 'The mill outside, blue-hour fog',
    note: 'Same 1924 brick spice mill, same wet street, same cold blue hour with fog. Shoot both as if on one evening.',
  },
  {
    id: 'room-a',
    name: 'Room A, the live room under amber haze',
    note: 'Exposed brick, old timber trusses, worn rugs, tungsten lamps and a thin haze in the air. Warm amber against deep shadow in every frame.',
  },
  {
    id: 'room-b',
    name: 'Room B, the mix room',
    note: 'Charcoal acoustic panels, a long analogue console, cool daylight from a high clerestory window mixed with small amber desk lamps.',
  },
  {
    id: 'room-c',
    name: 'Room C, the mastering suite',
    note: 'Pale oak, white plaster, soft north light, very few objects. Calm and bright, with one deep shadow somewhere in each frame.',
  },
  {
    id: 'booth',
    name: 'The vocal booth and editing pods at night',
    note: 'Small rooms after dark: grey felt walls, desk lamps, screen glow, a little orange from a single bulb. Same night, same lamps.',
  },
  {
    id: 'bench',
    name: 'Gear and the workbench',
    note: 'Close, tactile macro shots with hard raking light from one side and dark falloff. Same bench lamp colour throughout.',
  },
  {
    id: 'life',
    name: 'Life at the mill, late afternoon',
    note: 'Kitchen, lounge and tracking days. Low gold afternoon sun through tall factory windows, dust in the light.',
  },
  {
    id: 'past',
    name: 'The mill\'s past',
    note: 'Faded, slightly warm colour like a 2010-era photo print scan, soft contrast. Same building before and during renovation, plus the first garage.',
  },
  {
    id: 'covers-night',
    name: 'Record covers, night series',
    note: 'Square abstract photographs of Bay Area textures after dark. Deep blacks, one strong light source each. They must sit together as a set on one strip.',
  },
  {
    id: 'covers-day',
    name: 'Record covers, day series',
    note: 'Square abstract photographs of Bay Area textures by day: fog, salt, concrete, water. Bright, airy, a little washed out. One set.',
  },
];

// ratio = the slot's own shape. crops = every crop the photo gets on the site.
export const PHOTOS = [
  // ── Batch: outside
  { key: 'home-hero', batch: 'outside', page: 'Home, full-screen hero background', ratio: '16:9', crops: ['full-screen desktop 16:9', 'tall phone 9:19 (keeps the middle 30% of the width)'], people: false,
    caption: 'Fog rolling past the old brick mill at blue hour',
    subject: 'The exterior of a three-storey 1924 brick spice mill in West Oakland at blue hour, thick fog drifting through the street, one tall factory window glowing amber from inside, wet asphalt reflecting it, a rusted loading dock and a single sodium street lamp.',
    composition: 'Low three-quarter angle from across the street, the building running off the right edge, the glowing window just left of centre, fog heavier on the left.' },
  { key: 'about-street', batch: 'outside', page: 'About, wide header strip', ratio: '21:9', crops: ['wide strip 21:9', 'phone 4:5 (keeps the middle 40% of the width)'], people: true,
    caption: 'Evening fog on Wood Street with someone walking home',
    subject: 'The same brick mill on the same foggy blue-hour evening, one person in a dark jacket walking away along the wet pavement with a tote bag over one shoulder, seen from behind at a distance, a lit window above them.',
    composition: 'Long lens from down the street, the façade receding at an angle, the walker small and slightly right of centre, a parked van cutting into the left edge.' },

  // ── Batch: room-a
  { key: 'rooms-live-room', batch: 'room-a', page: 'The Rooms, full-screen header', ratio: '16:9', crops: ['full-screen 16:9', 'phone 9:19 (middle 30%)'], people: false,
    caption: 'The live room under amber haze',
    subject: 'A large live recording room with a 38-foot timbered ceiling and bare brick walls, worn Persian rugs, a grand piano under a dust cover, microphone stands left mid-session, thin haze catching beams from tungsten lamps.',
    composition: 'Wide view from a raised corner, the piano off to the left third, light beams falling diagonally from the right, an empty chair slightly askew.' },
  { key: 'room-panel-a', batch: 'room-a', page: 'Home, rooms accordion panel (Room A)', ratio: '3:4', crops: ['tall panel 3:4', 'collapsed sliver 1:4 (keeps the middle 30%)'], people: false,
    caption: 'Microphones waiting in the live room',
    subject: 'A cluster of microphone stands with vintage condenser mics around a drum riser in the brick live room, cables snaking across rugs, amber lamp glow behind.',
    composition: 'Low angle between the stands, the nearest mic slightly left of centre and out of focus, the rest at uneven distances.' },
  { key: 'svc-production', batch: 'room-a', page: 'Home, service row preview (Production)', ratio: '4:5', crops: ['floating preview 4:5'], people: false,
    caption: 'An upright piano and a tangle of patch cables',
    subject: 'An old upright piano with its front panel removed showing hammers, a small modular synth case on top with patch cables hanging down, amber lamp light.',
    composition: 'Angled from the left, hammers running diagonally, synth case off-centre right and slightly crooked.' },
  { key: 'production-drum-kit', batch: 'room-a', page: 'Production, wide image', ratio: '3:2', crops: ['wide 3:2', 'phone 4:5 (middle 53%)'], people: true,
    caption: 'A drummer warming up in the live room',
    subject: 'A drummer seen from behind and slightly to the side, shoulders and arms only, playing a vintage kit on a rug in the brick room, overhead mics above, haze in the lamp light.',
    composition: 'Over-the-shoulder from behind-left, the kit spreading to the right, cymbals catching light, the drummer cropped at the left edge.' },
  { key: 'production-synth-corner', batch: 'room-a', page: 'Production, tall image', ratio: '4:5', crops: ['tall 4:5'], people: false,
    caption: 'The synth corner after a long session',
    subject: 'A corner of the live room stacked with vintage synthesizers and drum machines on mismatched stands, coffee mug, a coiled cable, warm lamp light and brick behind.',
    composition: 'Three-quarter view into the corner, stands at uneven heights, the mug at the right edge.' },
  { key: 'home-pill-tape', batch: 'room-a', page: 'Home, small pill inside the intro headline "We make records sound like the room they were made in"', ratio: '3:2', crops: ['headline pill 3:2 centre crop, about 1/6 of its height visible as a rounded lozenge'], people: false,
    caption: 'A reel of tape on an old machine',
    subject: 'A bold close-up of a large reel of brown magnetic tape threaded on a vintage tape machine, amber light on the metal flange. One simple strong subject.',
    composition: 'The reel fills the middle band of the frame, slightly left of centre, rotated off-axis so the spokes are not level.' },

  // ── Batch: room-b
  { key: 'room-panel-b', batch: 'room-b', page: 'Home, rooms accordion panel (Room B)', ratio: '3:4', crops: ['tall panel 3:4', 'collapsed sliver 1:4 (middle 30%)'], people: false,
    caption: 'The long console in the mix room',
    subject: 'A long analogue mixing console in a dark room with charcoal acoustic panels, near-field speakers on stands, cool daylight from a high window and two small amber desk lamps.',
    composition: 'From the end of the console looking along its length, channels converging off-axis to the right, one lamp left of centre.' },
  { key: 'svc-mixing', batch: 'room-b', page: 'Home, service row preview (Mixing)', ratio: '4:5', crops: ['floating preview 4:5'], people: false,
    caption: 'Fader caps in a row, one pushed up',
    subject: 'A macro of console fader caps in daylight from above, one fader pushed far higher than the rest, little hand-written tape labels.',
    composition: 'Tilted diagonal view, the raised fader slightly right of centre, shallow focus falling off on both sides.' },
  { key: 'svc-atmos', batch: 'room-b', page: 'Home, service row preview (Immersive / Atmos)', ratio: '4:5', crops: ['floating preview 4:5'], people: false,
    caption: 'Speakers hanging from the mix room ceiling',
    subject: 'Small studio speakers mounted in a ring on the dark acoustic ceiling of the mix room, a high clerestory window letting in a soft beam.',
    composition: 'Looking up at a steep angle, the ring of speakers cut off by the frame on one side, window beam crossing from the top left.' },
  { key: 'rooms-mix-room', batch: 'room-b', page: 'The Rooms, Room B image', ratio: '3:2', crops: ['wide 3:2', 'phone 4:5 (middle 53%)'], people: false,
    caption: 'Room B at four in the afternoon',
    subject: 'The full mix room: console, leather sofa at the back, acoustic panels, a big window high up, daylight and amber lamps, a jacket thrown on the sofa arm.',
    composition: 'From the back corner behind the sofa, the console off to the right, the window at the top left, uneven light.' },
  { key: 'mixing-hero-faders', batch: 'room-b', page: 'Mixing, page header image', ratio: '16:9', crops: ['full width 16:9', 'phone 4:5 (middle 45%)'], people: false,
    caption: 'Channel strips in cold window light',
    subject: 'A dramatic close view across many console channel strips with knobs and meters, cold window light from the side, deep shadows between rows.',
    composition: 'Low raking angle, knobs receding to the top right, focus on a strip slightly left of centre.' },
  { key: 'home-works-bg', batch: 'room-b', page: 'Home, Recent work gallery: tall background the visitor scrolls down through, shown dithered in two tones behind the floating covers', ratio: '9:16', crops: ['tall 9:16 portrait, full width of the section, scrolled top to bottom while the section passes', 'shown as a coarse two-tone dither, so strong light and dark shapes matter more than detail'], people: false,
    caption: 'Daylight falling down the tall mix room window',
    subject: 'The tall clerestory window of Room B seen floor to ceiling: a long shaft of cold daylight falls down the charcoal acoustic panels onto the end of the console, dust in the beam, deep shadow on both sides.',
    composition: 'Vertical frame, the light shaft runs from the top right to the lower left at a slight angle, the console corner low and off to the left.' },
  { key: 'about-hands-console', batch: 'room-b', page: 'About, tall image', ratio: '4:5', crops: ['tall 4:5'], people: true,
    caption: 'Hands riding a fader during a mix',
    subject: 'An engineer\'s hands and forearms (sleeves rolled, no face, cropped at the elbow) riding two faders on the console, warm lamp light on the skin and cool light on the panel.',
    composition: 'From slightly above and to the right, hands entering from the bottom left, fader rows on a diagonal.' },
  { key: 'mixing-session-notes', batch: 'room-b', page: 'Mixing, square image', ratio: '1:1', crops: ['square 1:1'], people: false,
    caption: 'Session notes on the console bridge',
    subject: 'Hand-written mix notes on yellow paper, a pencil and a cold coffee resting on the meter bridge of the console, illegible scribbles, daylight.',
    composition: 'Top-down but skewed 15 degrees, paper overlapping the edge of the console, pencil crossing it unevenly.' },
  { key: 'team-at-console', batch: 'room-b', page: 'Team, wide image', ratio: '3:2', crops: ['wide 3:2', 'phone 4:5 (middle 53%)'], people: true,
    caption: 'Two engineers at the console, seen from behind',
    subject: 'Two people seen from behind sitting at the long console, one leaning back with arms crossed, one pointing at a screen, silhouetted against the speakers, no faces visible.',
    composition: 'From the back of the room at standing height, the pair left of centre and not evenly spaced, console stretching right.' },

  // ── Batch: room-c
  { key: 'room-panel-c', batch: 'room-c', page: 'Home, rooms accordion panel (Room C)', ratio: '3:4', crops: ['tall panel 3:4', 'collapsed sliver 1:4 (middle 30%)'], people: false,
    caption: 'The calm of the mastering suite',
    subject: 'A minimal mastering room: pale oak desk, two tall floor-standing monitors, white plaster walls, a single rack of equipment, soft north light.',
    composition: 'Off-axis from the left, one monitor close and cropped, the other further away, desk crossing at an angle.' },
  { key: 'svc-mastering', batch: 'room-c', page: 'Home, service row preview (Mastering)', ratio: '4:5', crops: ['floating preview 4:5'], people: false,
    caption: 'A stepped knob on a mastering EQ',
    subject: 'A close-up of large stepped knobs on a mastering equaliser faceplate, engraved numbers, soft daylight, one deep shadow.',
    composition: 'Angled from below-right, the nearest knob slightly off-centre, the rest falling out of focus.' },
  { key: 'rooms-mastering-suite', batch: 'room-c', page: 'The Rooms, Room C image', ratio: '3:2', crops: ['wide 3:2', 'phone 4:5 (middle 53%)'], people: false,
    caption: 'Room C with the blinds half open',
    subject: 'The full mastering suite with blinds half open throwing striped light across the oak floor and desk, tall monitors, a single chair turned slightly away.',
    composition: 'From the doorway at an angle, stripes of light running diagonally, chair off-centre left.' },
  { key: 'mastering-lathe', batch: 'room-c', page: 'Mastering, wide image', ratio: '3:2', crops: ['wide 3:2', 'phone 4:5 (middle 53%)'], people: false,
    caption: 'The vinyl cutting lathe mid-cut',
    subject: 'A vintage vinyl cutting lathe with a lacquer disc on the platter, microscope arm and cutting head lowered, a thin curl of swarf, bright north light.',
    composition: 'Three-quarter from the right, the platter slightly left, microscope arm crossing the frame diagonally.' },
  { key: 'mastering-monitors-dark', batch: 'room-c', page: 'Mastering, tall image', ratio: '4:5', crops: ['tall 4:5'], people: false,
    caption: 'One monitor at dusk',
    subject: 'A single tall floor-standing studio monitor in the mastering room at dusk, the last light on its cabinet edge, wall in soft shadow.',
    composition: 'The monitor slightly left of centre, shot from a low angle so it leans a little, empty wall on the right.' },

  // ── Batch: booth
  { key: 'room-panel-d', batch: 'booth', page: 'Home, rooms accordion panel (The Annex)', ratio: '3:4', crops: ['tall panel 3:4', 'collapsed sliver 1:4 (middle 30%)'], people: false,
    caption: 'The vocal booth door ajar at night',
    subject: 'A small vocal booth seen through a heavy door left ajar, grey felt walls, a condenser microphone with a pop filter, a single bare orange bulb.',
    composition: 'Through the gap of the door from the left, the mic slightly right of centre, door edge filling the left third.' },
  { key: 'svc-vocal', batch: 'booth', page: 'Home, service row preview (Vocal tuning)', ratio: '4:5', crops: ['floating preview 4:5'], people: false,
    caption: 'A condenser mic in the booth',
    subject: 'A large-diaphragm condenser microphone in a shock mount, close, against grey felt, warm bulb light glinting off the grille.',
    composition: 'Tilted three-quarter view from below, mic slightly left, felt wall falling into darkness on the right.' },
  { key: 'svc-editing', batch: 'booth', page: 'Home, service row preview (Editing & restoration)', ratio: '4:5', crops: ['floating preview 4:5'], people: false,
    caption: 'A waveform glowing on a screen in the dark',
    subject: 'A monitor in a dark editing pod showing a bright audio waveform and spectrogram (no readable text), keyboard and headphones lit by the screen glow.',
    composition: 'From the side at a steep angle, screen off-centre right, headphones half off the desk edge.' },
  { key: 'rooms-vocal-booth', batch: 'booth', page: 'The Rooms, Annex image', ratio: '3:2', crops: ['wide 3:2', 'phone 4:5 (middle 53%)'], people: false,
    caption: 'The annex corridor between booths',
    subject: 'A narrow corridor with two booth doors with small windows glowing, felt panels, cables along the floor, a single orange bulb at the far end.',
    composition: 'Angled down the corridor from one side, doors at uneven distances, the bulb right of centre.' },
  { key: 'vocal-singer', batch: 'booth', page: 'Vocal Tuning, tall image', ratio: '4:5', crops: ['tall 4:5'], people: true,
    caption: 'A singer in headphones, from behind',
    subject: 'A singer seen from behind wearing studio headphones, standing at a microphone in the felt booth, one hand raised slightly, warm bulb above.',
    composition: 'From behind and to the right, the singer cropped at the shoulders on the left side, mic and pop filter right of centre.' },
  { key: 'vocal-pop-filter', batch: 'booth', page: 'Vocal Tuning, wide image', ratio: '3:2', crops: ['wide 3:2', 'phone 4:5 (middle 53%)'], people: false,
    caption: 'Light through a pop filter',
    subject: 'Macro through the mesh of a pop filter toward the microphone grille, warm bulb light making a soft circular glow, felt texture behind.',
    composition: 'Pop filter ring cutting across the frame off-axis, mic grille slightly right, deep falloff.' },
  { key: 'editing-editor-desk', batch: 'booth', page: 'Editing & Restoration, wide image', ratio: '3:2', crops: ['wide 3:2', 'phone 4:5 (middle 53%)'], people: true,
    caption: 'An editor working late, seen from behind',
    subject: 'An audio editor seen from behind in a dark pod, headphones on, leaning toward two screens of waveforms (no readable text), a desk lamp pooled on notes.',
    composition: 'Over the shoulder from behind-right, the editor\'s back filling the right third, screens left of centre.' },
  { key: 'editing-cassettes', batch: 'booth', page: 'Editing & Restoration, square image', ratio: '1:1', crops: ['square 1:1'], people: false,
    caption: 'A box of old cassettes waiting for restoration',
    subject: 'A cardboard box of old cassette tapes and a few reel boxes with faded hand-written labels (illegible), under a desk lamp in the editing pod.',
    composition: 'From above at an angle, tapes spilling unevenly toward the bottom left, lamp light falling from the right.' },

  // ── Batch: bench
  { key: 'gear-mic-locker', batch: 'bench', page: 'Gear, wide image', ratio: '3:2', crops: ['wide 3:2', 'phone 4:5 (middle 53%)'], people: false,
    caption: 'Inside the microphone locker',
    subject: 'An open wooden cabinet holding vintage microphones on foam and in wooden boxes, one box open, hard raking light from the left.',
    composition: 'Angled view into the cabinet, shelves on a slant, the open box slightly off-centre.' },
  { key: 'gear-outboard-rack', batch: 'bench', page: 'Gear, tall image', ratio: '4:5', crops: ['tall 4:5'], people: false,
    caption: 'Patch bay and outboard rack',
    subject: 'A dense rack of vintage outboard compressors and a patch bay with a few hanging cables, warm VU glow, hard side light.',
    composition: 'Close and angled from the right, cables drooping unevenly across the left half.' },
  { key: 'team-workbench', batch: 'bench', page: 'Team, square image', ratio: '1:1', crops: ['square 1:1'], people: false,
    caption: 'The tech bench mid-repair',
    subject: 'A workbench with an opened vintage compressor showing tubes and wiring, soldering iron in its stand, little drawers of parts, a magnifier lamp.',
    composition: 'Top-down skewed view, the open unit slightly left, tools scattered at uneven angles.' },

  // ── Batch: life
  { key: 'about-kitchen', batch: 'life', page: 'About, wide image', ratio: '3:2', crops: ['wide 3:2', 'phone 4:5 (middle 53%)'], people: false,
    caption: 'The mill kitchen in late sun',
    subject: 'A studio kitchen in an old factory: long wooden table, mismatched chairs, a record player on the counter, coffee press, gold late-afternoon light through tall steel windows.',
    composition: 'From one end of the table at an angle, chairs pushed out unevenly, sun stripes across the table.' },
  { key: 'pricing-lounge', batch: 'life', page: 'Pricing, wide image', ratio: '21:9', crops: ['wide strip 21:9', 'phone 4:5 (middle 40%)'], people: true,
    caption: 'A break on the lounge sofa',
    subject: 'Two musicians on a worn leather sofa in the lounge, seen from behind and the side at a distance, one tuning a guitar, one holding a mug, gold light, no faces visible.',
    composition: 'Wide from behind the sofa at an angle, the pair right of centre and not evenly spaced, a plant cutting into the left edge.' },
  { key: 'case-test-pressings', batch: 'life', page: 'Case Study, wide header image', ratio: '16:9', crops: ['full width 16:9', 'phone 4:5 (middle 45%)'], people: false,
    caption: 'Test pressings on the kitchen table',
    subject: 'Several black vinyl test pressings in plain white sleeves fanned unevenly across a wooden table in gold afternoon light, one record half out of its sleeve.',
    composition: 'Low angle along the table, records overlapping at different angles, the half-out record slightly left.' },
  { key: 'case-guitarist', batch: 'life', page: 'Case Study, tall image', ratio: '4:5', crops: ['tall 4:5'], people: true,
    caption: 'Tracking guitar by the big window',
    subject: 'A guitarist seen from behind sitting on a stool by a tall factory window playing an acoustic guitar into a microphone, dusty gold light.',
    composition: 'From behind-left at a distance, the player right of centre, window frame cutting diagonally.' },

  // ── Batch: past
  { key: 'story-old-mill', batch: 'past', page: 'Story, wide image (2011)', ratio: '3:2', crops: ['wide 3:2', 'phone 4:5 (middle 53%)'], people: false,
    caption: 'The empty spice mill floor in 2011',
    subject: 'The vast empty ground floor of an abandoned brick spice mill: timber columns, puddles, old sacks, light shafts from broken windows, faded warm colour like a scanned 2010-era print.',
    composition: 'Wide from a corner, columns receding at an angle, light shafts falling off-centre right.' },
  { key: 'story-garage', batch: 'past', page: 'Story, square image (2009)', ratio: '1:1', crops: ['square 1:1'], people: false,
    caption: 'The first garage setup in Emeryville',
    subject: 'A cramped garage studio: moving blankets stapled to the walls, a small mixer on a door laid over two filing cabinets, a single microphone, a space heater, faded colour.',
    composition: 'From the garage doorway at an angle, the makeshift desk left of centre, blankets sagging unevenly.' },
  { key: 'story-renovation', batch: 'past', page: 'Story, tall image (2012)', ratio: '4:5', crops: ['tall 4:5'], people: false,
    caption: 'Scaffolding in the live room, 2012',
    subject: 'The future live room under renovation: scaffolding, timber trusses being restored, plastic sheeting, a work lamp, faded warm colour.',
    composition: 'Looking up past the scaffolding at a steep angle, trusses on a diagonal, work lamp off-centre.' },

  // ── Batch: covers-night
  { key: 'cover-saltwater-hymns', batch: 'covers-night', page: 'Home, Recent work wall (Wren Calloway, "Saltwater Hymns")', ratio: '1:1', crops: ['square 1:1 file', 'Recent work wall tile cropped to 3:4'], people: false,
    caption: 'Bay water at night under a single pier light',
    subject: 'Black bay water with one long orange reflection from a pier light, ripples breaking it into fragments.',
    composition: 'Reflection running diagonally from the top right, most of the frame dark.' },
  { key: 'cover-night-ferry', batch: 'covers-night', page: 'Home, Recent work wall (Ada Sol, "Night Ferry")', ratio: '1:1', crops: ['square 1:1 file', 'Recent work wall tile cropped to 1:1'], people: false,
    caption: 'A ferry deck rail in the dark',
    subject: 'A white-painted ferry deck rail at night, wet with spray, city lights reduced to soft bokeh behind.',
    composition: 'The rail entering low from the left at a steep angle, bokeh clustered upper right.' },
  { key: 'cover-telegraph', batch: 'covers-night', page: 'Home, Recent work wall (Nightjar Assembly, "Telegraph")', ratio: '1:1', crops: ['square 1:1 file', 'Recent work wall tile cropped to 4:5'], people: false,
    caption: 'A neon sign blurred through a wet window',
    subject: 'A red and white neon shop sign (no readable letters) seen blurred through a rain-streaked window at night.',
    composition: 'The glow off-centre left, rain streaks running at a slight slant.' },
  { key: 'cover-880-southbound', batch: 'covers-night', page: 'Works, gallery (Saint Juniper, "880 Southbound")', ratio: '1:1', crops: ['square 1:1'], people: false,
    caption: 'Freeway light trails under an overpass',
    subject: 'Long-exposure light trails of traffic under a concrete freeway overpass at night, columns in silhouette.',
    composition: 'Trails curving from the bottom left, columns at uneven intervals, overpass edge cut by the top.' },
  { key: 'cover-concrete-garden', batch: 'covers-night', page: 'Works, gallery (Kilo Ortega, "Concrete Garden")', ratio: '1:1', crops: ['square 1:1'], people: false,
    caption: 'A weed growing from a crack in a lit car park',
    subject: 'A single weed with leaves growing from a crack in concrete, lit hard by a sodium lamp at night, long shadow.',
    composition: 'Plant slightly right of centre, crack running diagonally, shadow stretching to the top left.' },

  // ── Batch: covers-day
  { key: 'cover-merritt', batch: 'covers-day', page: 'Home, Recent work wall (The Low Bridges, "Merritt")', ratio: '1:1', crops: ['square 1:1 file', 'Recent work wall tile cropped to 4:3'], people: false,
    caption: 'Lake water and a stone wall in flat light',
    subject: 'Pale lake water lapping against an old stone embankment in flat overcast light, a few birds as tiny marks far away.',
    composition: 'Embankment edge running diagonally from bottom left, water filling most of the frame.' },
  { key: 'cover-fog-index', batch: 'covers-day', page: 'Home, Recent work wall (June & The Overpass, "Fog Index")', ratio: '1:1', crops: ['square 1:1 file', 'Recent work wall tile cropped to 1:1'], people: false,
    caption: 'A bridge tower disappearing into fog',
    subject: 'A steel suspension bridge tower fading into dense white fog, only the lower part visible, cables vanishing upward.',
    composition: 'The tower right of centre and leaning slightly from a low angle, empty fog on the left.' },
  { key: 'cover-tender-machines', batch: 'covers-day', page: 'Home, Recent work wall (Marisol Blue, "Tender Machines")', ratio: '1:1', crops: ['square 1:1 file', 'Recent work wall tile cropped to 3:4'], people: false,
    caption: 'Rusted shipping cranes against a pale sky',
    subject: 'The rusted arms of port container cranes against a pale washed-out sky, a few cables and pulleys in detail.',
    composition: 'Crane arms crossing the frame at two different angles, the joint off-centre.' },
  { key: 'cover-point-bonita', batch: 'covers-day', page: 'Works, gallery (Halyard, "Point Bonita")', ratio: '1:1', crops: ['square 1:1'], people: false,
    caption: 'A headland path in bright sea haze',
    subject: 'A narrow dirt path over a coastal headland disappearing into bright sea haze, dry grass, a weathered fence post.',
    composition: 'Path curving away from the bottom right, the fence post slightly left and leaning.' },
  { key: 'cover-mile-0', batch: 'covers-day', page: 'Works, gallery (Theo Asante, "Mile 0")', ratio: '1:1', crops: ['square 1:1'], people: false,
    caption: 'Salt pond colours seen from above',
    subject: 'Aerial view of South Bay salt evaporation ponds in pale rust and mint tones, separated by thin levees.',
    composition: 'Levees crossing at irregular angles, no line level with the frame.' },
];

// Derived numbering: batch order, then order inside the batch.
export function numbered() {
  const out = [];
  let n = 1;
  for (const b of BATCHES) {
    for (const p of PHOTOS.filter((x) => x.batch === b.id)) {
      out.push({ ...p, n, file: `${n}-${slug(p.caption)}.jpg` });
      n++;
    }
  }
  return out;
}

export function batchRanges() {
  const list = numbered();
  return BATCHES.map((b) => {
    const nums = list.filter((p) => p.batch === b.id).map((p) => p.n);
    return { ...b, from: Math.min(...nums), to: Math.max(...nums), count: nums.length };
  });
}

export function slug(s) {
  return s.toLowerCase().replace(/['"]/g, '').replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 70).replace(/-$/, '');
}
