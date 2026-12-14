# Saltline · image prompts

50 photos, one per image slot on the site. Each prompt below makes one file. Save it under the exact file name given (or drop all of them in one folder and run `python3 scripts/import-photos.py <folder>`), which puts it in `photos/` and builds the web copies.

## File names

Every file name starts with its number, then a slug of its caption, for example `1-fog-rolling-past-the-old-brick-mill-at-blue-hour.jpg`. Numbers run 1 to 50 with no gaps and follow the batches below, so photos that belong together have neighbouring numbers. The import script (`scripts/import-photos.py`) ignores the leading number when it matches files, so a file named either `1-fog-rolling-past-the-old-brick-mill-at-blue-hour.jpg` or `fog-rolling-past-the-old-brick-mill-at-blue-hour.jpg` lands in the right slot.

## Batches

Generate each batch in one sitting, with the same tool, model and settings, so light and colour match across it.

- **Batch 1: The mill outside, blue-hour fog** (photos 1 to 2). Same 1924 brick spice mill, same wet street, same cold blue hour with fog. Shoot both as if on one evening.
- **Batch 2: Room A, the live room under amber haze** (photos 3 to 8). Exposed brick, old timber trusses, worn rugs, tungsten lamps and a thin haze in the air. Warm amber against deep shadow in every frame.
- **Batch 3: Room B, the mix room** (photos 9 to 17). Charcoal acoustic panels, a long analogue console, cool daylight from a high clerestory window mixed with small amber desk lamps.
- **Batch 4: Room C, the mastering suite** (photos 18 to 22). Pale oak, white plaster, soft north light, very few objects. Calm and bright, with one deep shadow somewhere in each frame.
- **Batch 5: The vocal booth and editing pods at night** (photos 23 to 30). Small rooms after dark: grey felt walls, desk lamps, screen glow, a little orange from a single bulb. Same night, same lamps.
- **Batch 6: Gear and the workbench** (photos 31 to 33). Close, tactile macro shots with hard raking light from one side and dark falloff. Same bench lamp colour throughout.
- **Batch 7: Life at the mill, late afternoon** (photos 34 to 37). Kitchen, lounge and tracking days. Low gold afternoon sun through tall factory windows, dust in the light.
- **Batch 8: The mill's past** (photos 38 to 40). Faded, slightly warm colour like a 2010-era photo print scan, soft contrast. Same building before and during renovation, plus the first garage.
- **Batch 9: Record covers, night series** (photos 41 to 45). Square abstract photographs of Bay Area textures after dark. Deep blacks, one strong light source each. They must sit together as a set on one strip.
- **Batch 10: Record covers, day series** (photos 46 to 50). Square abstract photographs of Bay Area textures by day: fog, salt, concrete, water. Bright, airy, a little washed out. One set.

## How the pictures are cropped

The site crops most photos more than once, so keep the subject inside the middle half of the frame, slightly off centre. Each prompt lists its slot shape and every crop it gets. Common crops:

- Full-screen headers are cropped to a tall phone shape on mobile, keeping about the middle 30% of the width.
- 3:2 images become 4:5 on phones, keeping the middle 53% of the width.
- The four room panels on the home page collapse to thin 1:4 slivers, keeping about the middle 30%.
- Photos 1, 3, 4, 5, 7, 8, 9, 10, 12, 13, 16, 18, 19, 20, 21, 22, 23, 24, 25, 28, 30, 31, 32, 33, 34, 36, 38, 39, 40, 41, 44, 49, 50 also appear as small rounded pills, inside the home headline or in the moving marquee bands, cropped to a short wide strip from the middle of the frame. These need one bold, simple subject in the middle band, and no people.
- The album covers also float on the Recent work wall, each cropped to a different shape (tall, wide or square), so keep the subject well inside the centre.
- Photo 14 is the tall background of that wall. It is shown as a coarse two-tone dither, so strong light and dark shapes matter more than fine detail.

## People

About 15% of the photos include people (8 of 50: photos 2, 6, 15, 17, 27, 29, 35, 37). Nobody faces the camera and no faces are visible: people are seen from behind, from the side at a distance, or cropped at the shoulders. There are no portraits anywhere on the site, including the Team page.

## Rules for the edges

Every image must fill the canvas to all four edges. No border, frame, mat, rounded corners, shadow, letterbox bars, watermark or corner logo. A generator's own corner watermark can't be removed with a prompt: regenerate it or switch tools, and don't save that file. `scripts/import-photos.py --trim` can trim a plain border as a safety net.

## Shared style (add to every prompt)

Editorial documentary photograph of a working recording studio in West Oakland, California. Natural, slightly imperfect light, real materials, a little film grain, muted colour with deep blacks. The mood is warm, quiet and a bit foggy. The site around it is black, off-white and one International-orange accent, so keep colours restrained and let any orange in the frame come from real lamps or signage.

Avoid: mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, catalogue-perfect styling, glossy CGI, lens-flare sparkles, readable text or logos, faces, people looking at the camera, blurred faces, portraits, headshots. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, logo, sparkle or text in a corner, and never a photo of a printed or framed picture.

# Batch 1: The mill outside, blue-hour fog (photos 1 to 2)

Same 1924 brick spice mill, same wet street, same cold blue hour with fog. Shoot both as if on one evening.

## 1. Fog rolling past the old brick mill at blue hour

- **File:** `1-fog-rolling-past-the-old-brick-mill-at-blue-hour.jpg`
- **Where:** Home, full-screen hero background
- **Shape:** 16:9. Crops: full-screen desktop 16:9; tall phone 9:19 (keeps the middle 30% of the width); marquee photo pill on works/saltwater-hymns, about 2:1, keeps the middle half of the height.
- **People:** none

> The exterior of a three-storey 1924 brick spice mill in West Oakland at blue hour, thick fog drifting through the street, one tall factory window glowing amber from inside, wet asphalt reflecting it, a rusted loading dock and a single sodium street lamp. COMPOSITION: Low three-quarter angle from across the street, the building running off the right edge, the glowing window just left of centre, fog heavier on the left. Keep the main subject within the middle half of the frame, a little off centre, with small real-life imperfections such as a slightly crooked object or uneven light. This photo also appears as a small pill inside a headline, so the subject must read clearly at a tiny size in the middle band. EDGE TO EDGE: the photograph fills the whole 16:9 canvas to every edge, with no border, frame, watermark or text. 16:9 aspect ratio.

## 2. Morning fog on Wood Street with someone carrying coffee

- **File:** `2-morning-fog-on-wood-street-with-someone-carrying-coffee.jpg`
- **Where:** About, wide header strip
- **Shape:** 21:9. Crops: wide strip 21:9; phone 4:5 (keeps the middle 40% of the width).
- **People:** yes, seen from behind or the side, no faces

> The same brick mill at early blue-grey morning, fog lifting, one person in a dark jacket walking away along the pavement carrying a paper coffee cup, seen from behind at a distance. COMPOSITION: Long lens from down the street, the façade receding at an angle, the walker small and slightly right of centre, a parked van cutting into the left edge. Keep the main subject within the middle half of the frame, a little off centre, with small real-life imperfections such as a slightly crooked object or uneven light. EDGE TO EDGE: the photograph fills the whole 21:9 canvas to every edge, with no border, frame, watermark or text. 21:9 aspect ratio.

# Batch 2: Room A, the live room under amber haze (photos 3 to 8)

Exposed brick, old timber trusses, worn rugs, tungsten lamps and a thin haze in the air. Warm amber against deep shadow in every frame.

## 3. The live room under amber haze

- **File:** `3-the-live-room-under-amber-haze.jpg`
- **Where:** The Rooms, full-screen header
- **Shape:** 16:9. Crops: full-screen 16:9; phone 9:19 (middle 30%); 4:5 centre picture under the crossing marquees on booking, keeps the middle 64% of the width; bands cross its middle third; marquee photo pill on booking, about 2:1, keeps the middle half of the height; 4:5 centre picture under the crossing marquees on rooms, keeps the middle 64% of the width; bands cross its middle third; marquee photo pill on rooms, about 2:1, keeps the middle half of the height.
- **People:** none

> A large live recording room with a 38-foot timbered ceiling and bare brick walls, worn Persian rugs, a grand piano under a dust cover, microphone stands left mid-session, thin haze catching beams from tungsten lamps. COMPOSITION: Wide view from a raised corner, the piano off to the left third, light beams falling diagonally from the right, an empty chair slightly askew. Keep the main subject within the middle half of the frame, a little off centre, with small real-life imperfections such as a slightly crooked object or uneven light. This photo also appears as a small pill inside a headline, so the subject must read clearly at a tiny size in the middle band. EDGE TO EDGE: the photograph fills the whole 16:9 canvas to every edge, with no border, frame, watermark or text. 16:9 aspect ratio.

## 4. Microphones waiting in the live room

- **File:** `4-microphones-waiting-in-the-live-room.jpg`
- **Where:** Home, rooms accordion panel (Room A)
- **Shape:** 3:4. Crops: tall panel 3:4; collapsed sliver 1:4 (keeps the middle 30%); marquee photo pill on home, about 2:1, keeps the middle half of the height; marquee photo pill on production, about 2:1, keeps the middle half of the height.
- **People:** none

> A cluster of microphone stands with vintage condenser mics around a drum riser in the brick live room, cables snaking across rugs, amber lamp glow behind. COMPOSITION: Low angle between the stands, the nearest mic slightly left of centre and out of focus, the rest at uneven distances. Keep the main subject within the middle half of the frame, a little off centre, with small real-life imperfections such as a slightly crooked object or uneven light. This photo also appears as a small pill inside a headline, so the subject must read clearly at a tiny size in the middle band. EDGE TO EDGE: the photograph fills the whole 3:4 canvas to every edge, with no border, frame, watermark or text. 3:4 aspect ratio.

## 5. An upright piano and a tangle of patch cables

- **File:** `5-an-upright-piano-and-a-tangle-of-patch-cables.jpg`
- **Where:** Home, service row preview (Production)
- **Shape:** 4:5. Crops: floating preview 4:5; marquee photo pill on home, about 2:1, keeps the middle half of the height; marquee photo pill on production, about 2:1, keeps the middle half of the height.
- **People:** none

> An old upright piano with its front panel removed showing hammers, a small modular synth case on top with patch cables hanging down, amber lamp light. COMPOSITION: Angled from the left, hammers running diagonally, synth case off-centre right and slightly crooked. Keep the main subject within the middle half of the frame, a little off centre, with small real-life imperfections such as a slightly crooked object or uneven light. This photo also appears as a small pill inside a headline, so the subject must read clearly at a tiny size in the middle band. EDGE TO EDGE: the photograph fills the whole 4:5 canvas to every edge, with no border, frame, watermark or text. 4:5 aspect ratio.

## 6. A drummer warming up in the live room

- **File:** `6-a-drummer-warming-up-in-the-live-room.jpg`
- **Where:** Production, wide image
- **Shape:** 3:2. Crops: wide 3:2; phone 4:5 (middle 53%).
- **People:** yes, seen from behind or the side, no faces

> A drummer seen from behind and slightly to the side, shoulders and arms only, playing a vintage kit on a rug in the brick room, overhead mics above, haze in the lamp light. COMPOSITION: Over-the-shoulder from behind-left, the kit spreading to the right, cymbals catching light, the drummer cropped at the left edge. Keep the main subject within the middle half of the frame, a little off centre, with small real-life imperfections such as a slightly crooked object or uneven light. EDGE TO EDGE: the photograph fills the whole 3:2 canvas to every edge, with no border, frame, watermark or text. 3:2 aspect ratio.

## 7. The synth corner after a long session

- **File:** `7-the-synth-corner-after-a-long-session.jpg`
- **Where:** Production, tall image
- **Shape:** 4:5. Crops: tall 4:5; 4:5 centre picture under the crossing marquees on production, keeps the middle 64% of the width; bands cross its middle third; marquee photo pill on production, about 2:1, keeps the middle half of the height.
- **People:** none

> A corner of the live room stacked with vintage synthesizers and drum machines on mismatched stands, coffee mug, a coiled cable, warm lamp light and brick behind. COMPOSITION: Three-quarter view into the corner, stands at uneven heights, the mug at the right edge. Keep the main subject within the middle half of the frame, a little off centre, with small real-life imperfections such as a slightly crooked object or uneven light. This photo also appears as a small pill inside a headline, so the subject must read clearly at a tiny size in the middle band. EDGE TO EDGE: the photograph fills the whole 4:5 canvas to every edge, with no border, frame, watermark or text. 4:5 aspect ratio.

## 8. A reel of tape on an old machine

- **File:** `8-a-reel-of-tape-on-an-old-machine.jpg`
- **Where:** Home, small pill inside the intro headline "We make records sound like the room they were made in"
- **Shape:** 3:2. Crops: headline pill 3:2 centre crop, about 1/6 of its height visible as a rounded lozenge; 4:5 centre picture under the crossing marquees on home, keeps the middle 64% of the width; bands cross its middle third; marquee photo pill on home, about 2:1, keeps the middle half of the height; marquee photo pill on pricing, about 2:1, keeps the middle half of the height.
- **People:** none

> A bold close-up of a large reel of brown magnetic tape threaded on a vintage tape machine, amber light on the metal flange. One simple strong subject. COMPOSITION: The reel fills the middle band of the frame, slightly left of centre, rotated off-axis so the spokes are not level. Keep the main subject within the middle half of the frame, a little off centre, with small real-life imperfections such as a slightly crooked object or uneven light. This photo also appears as a small pill inside a headline, so the subject must read clearly at a tiny size in the middle band. EDGE TO EDGE: the photograph fills the whole 3:2 canvas to every edge, with no border, frame, watermark or text. 3:2 aspect ratio.

# Batch 3: Room B, the mix room (photos 9 to 17)

Charcoal acoustic panels, a long analogue console, cool daylight from a high clerestory window mixed with small amber desk lamps.

## 9. The long console in the mix room

- **File:** `9-the-long-console-in-the-mix-room.jpg`
- **Where:** Home, rooms accordion panel (Room B)
- **Shape:** 3:4. Crops: tall panel 3:4; collapsed sliver 1:4 (middle 30%); marquee photo pill on mixing, about 2:1, keeps the middle half of the height; 4:5 centre picture under the crossing marquees on pricing, keeps the middle 64% of the width; bands cross its middle third; marquee photo pill on pricing, about 2:1, keeps the middle half of the height; marquee photo pill on team, about 2:1, keeps the middle half of the height.
- **People:** none

> A long analogue mixing console in a dark room with charcoal acoustic panels, near-field speakers on stands, cool daylight from a high window and two small amber desk lamps. COMPOSITION: From the end of the console looking along its length, channels converging off-axis to the right, one lamp left of centre. Keep the main subject within the middle half of the frame, a little off centre, with small real-life imperfections such as a slightly crooked object or uneven light. This photo also appears as a small pill inside a headline, so the subject must read clearly at a tiny size in the middle band. EDGE TO EDGE: the photograph fills the whole 3:4 canvas to every edge, with no border, frame, watermark or text. 3:4 aspect ratio.

## 10. Fader caps in a row, one pushed up

- **File:** `10-fader-caps-in-a-row-one-pushed-up.jpg`
- **Where:** Home, service row preview (Mixing)
- **Shape:** 4:5. Crops: floating preview 4:5; marquee photo pill on about, about 2:1, keeps the middle half of the height; marquee photo pill on faq, about 2:1, keeps the middle half of the height.
- **People:** none

> A macro of console fader caps in daylight from above, one fader pushed far higher than the rest, little hand-written tape labels. COMPOSITION: Tilted diagonal view, the raised fader slightly right of centre, shallow focus falling off on both sides. Keep the main subject within the middle half of the frame, a little off centre, with small real-life imperfections such as a slightly crooked object or uneven light. This photo also appears as a small pill inside a headline, so the subject must read clearly at a tiny size in the middle band. EDGE TO EDGE: the photograph fills the whole 4:5 canvas to every edge, with no border, frame, watermark or text. 4:5 aspect ratio.

## 11. Speakers hanging from the mix room ceiling

- **File:** `11-speakers-hanging-from-the-mix-room-ceiling.jpg`
- **Where:** Home, service row preview (Immersive / Atmos)
- **Shape:** 4:5. Crops: floating preview 4:5.
- **People:** none

> Small studio speakers mounted in a ring on the dark acoustic ceiling of the mix room, a high clerestory window letting in a soft beam. COMPOSITION: Looking up at a steep angle, the ring of speakers cut off by the frame on one side, window beam crossing from the top left. Keep the main subject within the middle half of the frame, a little off centre, with small real-life imperfections such as a slightly crooked object or uneven light. EDGE TO EDGE: the photograph fills the whole 4:5 canvas to every edge, with no border, frame, watermark or text. 4:5 aspect ratio.

## 12. Room B at four in the afternoon

- **File:** `12-room-b-at-four-in-the-afternoon.jpg`
- **Where:** The Rooms, Room B image
- **Shape:** 3:2. Crops: wide 3:2; phone 4:5 (middle 53%); marquee photo pill on rooms, about 2:1, keeps the middle half of the height.
- **People:** none

> The full mix room: console, leather sofa at the back, acoustic panels, a big window high up, daylight and amber lamps, a jacket thrown on the sofa arm. COMPOSITION: From the back corner behind the sofa, the console off to the right, the window at the top left, uneven light. Keep the main subject within the middle half of the frame, a little off centre, with small real-life imperfections such as a slightly crooked object or uneven light. This photo also appears as a small pill inside a headline, so the subject must read clearly at a tiny size in the middle band. EDGE TO EDGE: the photograph fills the whole 3:2 canvas to every edge, with no border, frame, watermark or text. 3:2 aspect ratio.

## 13. Channel strips in cold window light

- **File:** `13-channel-strips-in-cold-window-light.jpg`
- **Where:** Mixing, page header image
- **Shape:** 16:9. Crops: full width 16:9; phone 4:5 (middle 45%); 4:5 centre picture under the crossing marquees on mixing, keeps the middle 64% of the width; bands cross its middle third; marquee photo pill on mixing, about 2:1, keeps the middle half of the height.
- **People:** none

> A dramatic close view across many console channel strips with knobs and meters, cold window light from the side, deep shadows between rows. COMPOSITION: Low raking angle, knobs receding to the top right, focus on a strip slightly left of centre. Keep the main subject within the middle half of the frame, a little off centre, with small real-life imperfections such as a slightly crooked object or uneven light. This photo also appears as a small pill inside a headline, so the subject must read clearly at a tiny size in the middle band. EDGE TO EDGE: the photograph fills the whole 16:9 canvas to every edge, with no border, frame, watermark or text. 16:9 aspect ratio.

## 14. Daylight falling down the tall mix room window

- **File:** `14-daylight-falling-down-the-tall-mix-room-window.jpg`
- **Where:** Home, Recent work gallery: tall background the visitor scrolls down through, shown dithered in two tones behind the floating covers
- **Shape:** 9:16. Crops: tall 9:16 portrait, full width of the section, scrolled top to bottom while the section passes; shown as a coarse two-tone dither, so strong light and dark shapes matter more than detail.
- **People:** none

> The tall clerestory window of Room B seen floor to ceiling: a long shaft of cold daylight falls down the charcoal acoustic panels onto the end of the console, dust in the beam, deep shadow on both sides. COMPOSITION: Vertical frame, the light shaft runs from the top right to the lower left at a slight angle, the console corner low and off to the left. Keep the main subject within the middle half of the frame, a little off centre, with small real-life imperfections such as a slightly crooked object or uneven light. EDGE TO EDGE: the photograph fills the whole 9:16 canvas to every edge, with no border, frame, watermark or text. 9:16 aspect ratio.

## 15. Hands riding a fader during a mix

- **File:** `15-hands-riding-a-fader-during-a-mix.jpg`
- **Where:** About, tall image
- **Shape:** 4:5. Crops: tall 4:5.
- **People:** yes, seen from behind or the side, no faces

> An engineer's hands and forearms (sleeves rolled, no face, cropped at the elbow) riding two faders on the console, warm lamp light on the skin and cool light on the panel. COMPOSITION: From slightly above and to the right, hands entering from the bottom left, fader rows on a diagonal. Keep the main subject within the middle half of the frame, a little off centre, with small real-life imperfections such as a slightly crooked object or uneven light. EDGE TO EDGE: the photograph fills the whole 4:5 canvas to every edge, with no border, frame, watermark or text. 4:5 aspect ratio.

## 16. Session notes on the console bridge

- **File:** `16-session-notes-on-the-console-bridge.jpg`
- **Where:** Mixing, square image
- **Shape:** 1:1. Crops: square 1:1; marquee photo pill on mixing, about 2:1, keeps the middle half of the height.
- **People:** none

> Hand-written mix notes on yellow paper, a pencil and a cold coffee resting on the meter bridge of the console, illegible scribbles, daylight. COMPOSITION: Top-down but skewed 15 degrees, paper overlapping the edge of the console, pencil crossing it unevenly. Keep the main subject within the middle half of the frame, a little off centre, with small real-life imperfections such as a slightly crooked object or uneven light. This photo also appears as a small pill inside a headline, so the subject must read clearly at a tiny size in the middle band. EDGE TO EDGE: the photograph fills the whole 1:1 canvas to every edge, with no border, frame, watermark or text. 1:1 aspect ratio.

## 17. Two engineers at the console, seen from behind

- **File:** `17-two-engineers-at-the-console-seen-from-behind.jpg`
- **Where:** Team, wide image
- **Shape:** 3:2. Crops: wide 3:2; phone 4:5 (middle 53%).
- **People:** yes, seen from behind or the side, no faces

> Two people seen from behind sitting at the long console, one leaning back with arms crossed, one pointing at a screen, silhouetted against the speakers, no faces visible. COMPOSITION: From the back of the room at standing height, the pair left of centre and not evenly spaced, console stretching right. Keep the main subject within the middle half of the frame, a little off centre, with small real-life imperfections such as a slightly crooked object or uneven light. EDGE TO EDGE: the photograph fills the whole 3:2 canvas to every edge, with no border, frame, watermark or text. 3:2 aspect ratio.

# Batch 4: Room C, the mastering suite (photos 18 to 22)

Pale oak, white plaster, soft north light, very few objects. Calm and bright, with one deep shadow somewhere in each frame.

## 18. The calm of the mastering suite

- **File:** `18-the-calm-of-the-mastering-suite.jpg`
- **Where:** Home, rooms accordion panel (Room C)
- **Shape:** 3:4. Crops: tall panel 3:4; collapsed sliver 1:4 (middle 30%); 4:5 centre picture under the crossing marquees on home, keeps the middle 64% of the width; bands cross its middle third; marquee photo pill on home, about 2:1, keeps the middle half of the height; marquee photo pill on mastering, about 2:1, keeps the middle half of the height.
- **People:** none

> A minimal mastering room: pale oak desk, two tall floor-standing monitors, white plaster walls, a single rack of equipment, soft north light. COMPOSITION: Off-axis from the left, one monitor close and cropped, the other further away, desk crossing at an angle. Keep the main subject within the middle half of the frame, a little off centre, with small real-life imperfections such as a slightly crooked object or uneven light. This photo also appears as a small pill inside a headline, so the subject must read clearly at a tiny size in the middle band. EDGE TO EDGE: the photograph fills the whole 3:4 canvas to every edge, with no border, frame, watermark or text. 3:4 aspect ratio.

## 19. A stepped knob on a mastering EQ

- **File:** `19-a-stepped-knob-on-a-mastering-eq.jpg`
- **Where:** Home, service row preview (Mastering)
- **Shape:** 4:5. Crops: floating preview 4:5; marquee photo pill on gear, about 2:1, keeps the middle half of the height; marquee photo pill on home, about 2:1, keeps the middle half of the height.
- **People:** none

> A close-up of large stepped knobs on a mastering equaliser faceplate, engraved numbers, soft daylight, one deep shadow. COMPOSITION: Angled from below-right, the nearest knob slightly off-centre, the rest falling out of focus. Keep the main subject within the middle half of the frame, a little off centre, with small real-life imperfections such as a slightly crooked object or uneven light. This photo also appears as a small pill inside a headline, so the subject must read clearly at a tiny size in the middle band. EDGE TO EDGE: the photograph fills the whole 4:5 canvas to every edge, with no border, frame, watermark or text. 4:5 aspect ratio.

## 20. Room C with the blinds half open

- **File:** `20-room-c-with-the-blinds-half-open.jpg`
- **Where:** The Rooms, Room C image
- **Shape:** 3:2. Crops: wide 3:2; phone 4:5 (middle 53%); marquee photo pill on rooms, about 2:1, keeps the middle half of the height.
- **People:** none

> The full mastering suite with blinds half open throwing striped light across the oak floor and desk, tall monitors, a single chair turned slightly away. COMPOSITION: From the doorway at an angle, stripes of light running diagonally, chair off-centre left. Keep the main subject within the middle half of the frame, a little off centre, with small real-life imperfections such as a slightly crooked object or uneven light. This photo also appears as a small pill inside a headline, so the subject must read clearly at a tiny size in the middle band. EDGE TO EDGE: the photograph fills the whole 3:2 canvas to every edge, with no border, frame, watermark or text. 3:2 aspect ratio.

## 21. The vinyl cutting lathe mid-cut

- **File:** `21-the-vinyl-cutting-lathe-mid-cut.jpg`
- **Where:** Mastering, wide image
- **Shape:** 3:2. Crops: wide 3:2; phone 4:5 (middle 53%); marquee photo pill on editing, about 2:1, keeps the middle half of the height; 4:5 centre picture under the crossing marquees on mastering, keeps the middle 64% of the width; bands cross its middle third; marquee photo pill on mastering, about 2:1, keeps the middle half of the height.
- **People:** none

> A vintage vinyl cutting lathe with a lacquer disc on the platter, microscope arm and cutting head lowered, a thin curl of swarf, bright north light. COMPOSITION: Three-quarter from the right, the platter slightly left, microscope arm crossing the frame diagonally. Keep the main subject within the middle half of the frame, a little off centre, with small real-life imperfections such as a slightly crooked object or uneven light. This photo also appears as a small pill inside a headline, so the subject must read clearly at a tiny size in the middle band. EDGE TO EDGE: the photograph fills the whole 3:2 canvas to every edge, with no border, frame, watermark or text. 3:2 aspect ratio.

## 22. One monitor at dusk

- **File:** `22-one-monitor-at-dusk.jpg`
- **Where:** Mastering, tall image
- **Shape:** 4:5. Crops: tall 4:5; marquee photo pill on mastering, about 2:1, keeps the middle half of the height.
- **People:** none

> A single tall floor-standing studio monitor in the mastering room at dusk, the last light on its cabinet edge, wall in soft shadow. COMPOSITION: The monitor slightly left of centre, shot from a low angle so it leans a little, empty wall on the right. Keep the main subject within the middle half of the frame, a little off centre, with small real-life imperfections such as a slightly crooked object or uneven light. This photo also appears as a small pill inside a headline, so the subject must read clearly at a tiny size in the middle band. EDGE TO EDGE: the photograph fills the whole 4:5 canvas to every edge, with no border, frame, watermark or text. 4:5 aspect ratio.

# Batch 5: The vocal booth and editing pods at night (photos 23 to 30)

Small rooms after dark: grey felt walls, desk lamps, screen glow, a little orange from a single bulb. Same night, same lamps.

## 23. The vocal booth door ajar at night

- **File:** `23-the-vocal-booth-door-ajar-at-night.jpg`
- **Where:** Home, rooms accordion panel (The Annex)
- **Shape:** 3:4. Crops: tall panel 3:4; collapsed sliver 1:4 (middle 30%); marquee photo pill on booking, about 2:1, keeps the middle half of the height; marquee photo pill on vocal-tuning, about 2:1, keeps the middle half of the height.
- **People:** none

> A small vocal booth seen through a heavy door left ajar, grey felt walls, a condenser microphone with a pop filter, a single bare orange bulb. COMPOSITION: Through the gap of the door from the left, the mic slightly right of centre, door edge filling the left third. Keep the main subject within the middle half of the frame, a little off centre, with small real-life imperfections such as a slightly crooked object or uneven light. This photo also appears as a small pill inside a headline, so the subject must read clearly at a tiny size in the middle band. EDGE TO EDGE: the photograph fills the whole 3:4 canvas to every edge, with no border, frame, watermark or text. 3:4 aspect ratio.

## 24. A condenser mic in the booth

- **File:** `24-a-condenser-mic-in-the-booth.jpg`
- **Where:** Home, service row preview (Vocal tuning)
- **Shape:** 4:5. Crops: floating preview 4:5; marquee photo pill on home, about 2:1, keeps the middle half of the height; marquee photo pill on vocal-tuning, about 2:1, keeps the middle half of the height.
- **People:** none

> A large-diaphragm condenser microphone in a shock mount, close, against grey felt, warm bulb light glinting off the grille. COMPOSITION: Tilted three-quarter view from below, mic slightly left, felt wall falling into darkness on the right. Keep the main subject within the middle half of the frame, a little off centre, with small real-life imperfections such as a slightly crooked object or uneven light. This photo also appears as a small pill inside a headline, so the subject must read clearly at a tiny size in the middle band. EDGE TO EDGE: the photograph fills the whole 4:5 canvas to every edge, with no border, frame, watermark or text. 4:5 aspect ratio.

## 25. A waveform glowing on a screen in the dark

- **File:** `25-a-waveform-glowing-on-a-screen-in-the-dark.jpg`
- **Where:** Home, service row preview (Editing & restoration)
- **Shape:** 4:5. Crops: floating preview 4:5; marquee photo pill on editing, about 2:1, keeps the middle half of the height; marquee photo pill on pricing, about 2:1, keeps the middle half of the height.
- **People:** none

> A monitor in a dark editing pod showing a bright audio waveform and spectrogram (no readable text), keyboard and headphones lit by the screen glow. COMPOSITION: From the side at a steep angle, screen off-centre right, headphones half off the desk edge. Keep the main subject within the middle half of the frame, a little off centre, with small real-life imperfections such as a slightly crooked object or uneven light. This photo also appears as a small pill inside a headline, so the subject must read clearly at a tiny size in the middle band. EDGE TO EDGE: the photograph fills the whole 4:5 canvas to every edge, with no border, frame, watermark or text. 4:5 aspect ratio.

## 26. The annex corridor between booths

- **File:** `26-the-annex-corridor-between-booths.jpg`
- **Where:** The Rooms, Annex image
- **Shape:** 3:2. Crops: wide 3:2; phone 4:5 (middle 53%).
- **People:** none

> A narrow corridor with two booth doors with small windows glowing, felt panels, cables along the floor, a single orange bulb at the far end. COMPOSITION: Angled down the corridor from one side, doors at uneven distances, the bulb right of centre. Keep the main subject within the middle half of the frame, a little off centre, with small real-life imperfections such as a slightly crooked object or uneven light. EDGE TO EDGE: the photograph fills the whole 3:2 canvas to every edge, with no border, frame, watermark or text. 3:2 aspect ratio.

## 27. A singer in headphones, from behind

- **File:** `27-a-singer-in-headphones-from-behind.jpg`
- **Where:** Vocal Tuning, tall image
- **Shape:** 4:5. Crops: tall 4:5.
- **People:** yes, seen from behind or the side, no faces

> A singer seen from behind wearing studio headphones, standing at a microphone in the felt booth, one hand raised slightly, warm bulb above. COMPOSITION: From behind and to the right, the singer cropped at the shoulders on the left side, mic and pop filter right of centre. Keep the main subject within the middle half of the frame, a little off centre, with small real-life imperfections such as a slightly crooked object or uneven light. EDGE TO EDGE: the photograph fills the whole 4:5 canvas to every edge, with no border, frame, watermark or text. 4:5 aspect ratio.

## 28. Light through a pop filter

- **File:** `28-light-through-a-pop-filter.jpg`
- **Where:** Vocal Tuning, wide image
- **Shape:** 3:2. Crops: wide 3:2; phone 4:5 (middle 53%); 4:5 centre picture under the crossing marquees on vocal-tuning, keeps the middle 64% of the width; bands cross its middle third; marquee photo pill on vocal-tuning, about 2:1, keeps the middle half of the height.
- **People:** none

> Macro through the mesh of a pop filter toward the microphone grille, warm bulb light making a soft circular glow, felt texture behind. COMPOSITION: Pop filter ring cutting across the frame off-axis, mic grille slightly right, deep falloff. Keep the main subject within the middle half of the frame, a little off centre, with small real-life imperfections such as a slightly crooked object or uneven light. This photo also appears as a small pill inside a headline, so the subject must read clearly at a tiny size in the middle band. EDGE TO EDGE: the photograph fills the whole 3:2 canvas to every edge, with no border, frame, watermark or text. 3:2 aspect ratio.

## 29. An editor working late, seen from behind

- **File:** `29-an-editor-working-late-seen-from-behind.jpg`
- **Where:** Editing & Restoration, wide image
- **Shape:** 3:2. Crops: wide 3:2; phone 4:5 (middle 53%).
- **People:** yes, seen from behind or the side, no faces

> An audio editor seen from behind in a dark pod, headphones on, leaning toward two screens of waveforms (no readable text), a desk lamp pooled on notes. COMPOSITION: Over the shoulder from behind-right, the editor's back filling the right third, screens left of centre. Keep the main subject within the middle half of the frame, a little off centre, with small real-life imperfections such as a slightly crooked object or uneven light. EDGE TO EDGE: the photograph fills the whole 3:2 canvas to every edge, with no border, frame, watermark or text. 3:2 aspect ratio.

## 30. A box of old cassettes waiting for restoration

- **File:** `30-a-box-of-old-cassettes-waiting-for-restoration.jpg`
- **Where:** Editing & Restoration, square image
- **Shape:** 1:1. Crops: square 1:1; 4:5 centre picture under the crossing marquees on editing, keeps the middle 64% of the width; bands cross its middle third; marquee photo pill on editing, about 2:1, keeps the middle half of the height; marquee photo pill on faq, about 2:1, keeps the middle half of the height.
- **People:** none

> A cardboard box of old cassette tapes and a few reel boxes with faded hand-written labels (illegible), under a desk lamp in the editing pod. COMPOSITION: From above at an angle, tapes spilling unevenly toward the bottom left, lamp light falling from the right. Keep the main subject within the middle half of the frame, a little off centre, with small real-life imperfections such as a slightly crooked object or uneven light. This photo also appears as a small pill inside a headline, so the subject must read clearly at a tiny size in the middle band. EDGE TO EDGE: the photograph fills the whole 1:1 canvas to every edge, with no border, frame, watermark or text. 1:1 aspect ratio.

# Batch 6: Gear and the workbench (photos 31 to 33)

Close, tactile macro shots with hard raking light from one side and dark falloff. Same bench lamp colour throughout.

## 31. Inside the microphone locker

- **File:** `31-inside-the-microphone-locker.jpg`
- **Where:** Gear, wide image
- **Shape:** 3:2. Crops: wide 3:2; phone 4:5 (middle 53%); 4:5 centre picture under the crossing marquees on faq, keeps the middle 64% of the width; bands cross its middle third; marquee photo pill on faq, about 2:1, keeps the middle half of the height; 4:5 centre picture under the crossing marquees on gear, keeps the middle 64% of the width; bands cross its middle third; marquee photo pill on gear, about 2:1, keeps the middle half of the height.
- **People:** none

> An open wooden cabinet holding vintage microphones on foam and in wooden boxes, one box open, hard raking light from the left. COMPOSITION: Angled view into the cabinet, shelves on a slant, the open box slightly off-centre. Keep the main subject within the middle half of the frame, a little off centre, with small real-life imperfections such as a slightly crooked object or uneven light. This photo also appears as a small pill inside a headline, so the subject must read clearly at a tiny size in the middle band. EDGE TO EDGE: the photograph fills the whole 3:2 canvas to every edge, with no border, frame, watermark or text. 3:2 aspect ratio.

## 32. Patch bay and outboard rack

- **File:** `32-patch-bay-and-outboard-rack.jpg`
- **Where:** Gear, tall image
- **Shape:** 4:5. Crops: tall 4:5; marquee photo pill on gear, about 2:1, keeps the middle half of the height; marquee photo pill on team, about 2:1, keeps the middle half of the height.
- **People:** none

> A dense rack of vintage outboard compressors and a patch bay with a few hanging cables, warm VU glow, hard side light. COMPOSITION: Close and angled from the right, cables drooping unevenly across the left half. Keep the main subject within the middle half of the frame, a little off centre, with small real-life imperfections such as a slightly crooked object or uneven light. This photo also appears as a small pill inside a headline, so the subject must read clearly at a tiny size in the middle band. EDGE TO EDGE: the photograph fills the whole 4:5 canvas to every edge, with no border, frame, watermark or text. 4:5 aspect ratio.

## 33. The tech bench mid-repair

- **File:** `33-the-tech-bench-mid-repair.jpg`
- **Where:** Team, square image
- **Shape:** 1:1. Crops: square 1:1; 4:5 centre picture under the crossing marquees on team, keeps the middle 64% of the width; bands cross its middle third; marquee photo pill on team, about 2:1, keeps the middle half of the height.
- **People:** none

> A workbench with an opened vintage compressor showing tubes and wiring, soldering iron in its stand, little drawers of parts, a magnifier lamp. COMPOSITION: Top-down skewed view, the open unit slightly left, tools scattered at uneven angles. Keep the main subject within the middle half of the frame, a little off centre, with small real-life imperfections such as a slightly crooked object or uneven light. This photo also appears as a small pill inside a headline, so the subject must read clearly at a tiny size in the middle band. EDGE TO EDGE: the photograph fills the whole 1:1 canvas to every edge, with no border, frame, watermark or text. 1:1 aspect ratio.

# Batch 7: Life at the mill, late afternoon (photos 34 to 37)

Kitchen, lounge and tracking days. Low gold afternoon sun through tall factory windows, dust in the light.

## 34. The mill kitchen in late sun

- **File:** `34-the-mill-kitchen-in-late-sun.jpg`
- **Where:** About, wide image
- **Shape:** 3:2. Crops: wide 3:2; phone 4:5 (middle 53%); 4:5 centre picture under the crossing marquees on about, keeps the middle 64% of the width; bands cross its middle third; marquee photo pill on about, about 2:1, keeps the middle half of the height.
- **People:** none

> A studio kitchen in an old factory: long wooden table, mismatched chairs, a record player on the counter, coffee press, gold late-afternoon light through tall steel windows. COMPOSITION: From one end of the table at an angle, chairs pushed out unevenly, sun stripes across the table. Keep the main subject within the middle half of the frame, a little off centre, with small real-life imperfections such as a slightly crooked object or uneven light. This photo also appears as a small pill inside a headline, so the subject must read clearly at a tiny size in the middle band. EDGE TO EDGE: the photograph fills the whole 3:2 canvas to every edge, with no border, frame, watermark or text. 3:2 aspect ratio.

## 35. A break on the lounge sofa

- **File:** `35-a-break-on-the-lounge-sofa.jpg`
- **Where:** Pricing, wide image
- **Shape:** 21:9. Crops: wide strip 21:9; phone 4:5 (middle 40%).
- **People:** yes, seen from behind or the side, no faces

> Two musicians on a worn leather sofa in the lounge, seen from behind and the side at a distance, one tuning a guitar, one holding a mug, gold light, no faces visible. COMPOSITION: Wide from behind the sofa at an angle, the pair right of centre and not evenly spaced, a plant cutting into the left edge. Keep the main subject within the middle half of the frame, a little off centre, with small real-life imperfections such as a slightly crooked object or uneven light. EDGE TO EDGE: the photograph fills the whole 21:9 canvas to every edge, with no border, frame, watermark or text. 21:9 aspect ratio.

## 36. Test pressings on the kitchen table

- **File:** `36-test-pressings-on-the-kitchen-table.jpg`
- **Where:** Case Study, wide header image
- **Shape:** 16:9. Crops: full width 16:9; phone 4:5 (middle 45%); 4:5 centre picture under the crossing marquees on works/saltwater-hymns, keeps the middle 64% of the width; bands cross its middle third; marquee photo pill on works/saltwater-hymns, about 2:1, keeps the middle half of the height.
- **People:** none

> Several black vinyl test pressings in plain white sleeves fanned unevenly across a wooden table in gold afternoon light, one record half out of its sleeve. COMPOSITION: Low angle along the table, records overlapping at different angles, the half-out record slightly left. Keep the main subject within the middle half of the frame, a little off centre, with small real-life imperfections such as a slightly crooked object or uneven light. This photo also appears as a small pill inside a headline, so the subject must read clearly at a tiny size in the middle band. EDGE TO EDGE: the photograph fills the whole 16:9 canvas to every edge, with no border, frame, watermark or text. 16:9 aspect ratio.

## 37. Tracking guitar by the big window

- **File:** `37-tracking-guitar-by-the-big-window.jpg`
- **Where:** Case Study, tall image
- **Shape:** 4:5. Crops: tall 4:5.
- **People:** yes, seen from behind or the side, no faces

> A guitarist seen from behind sitting on a stool by a tall factory window playing an acoustic guitar into a microphone, dusty gold light. COMPOSITION: From behind-left at a distance, the player right of centre, window frame cutting diagonally. Keep the main subject within the middle half of the frame, a little off centre, with small real-life imperfections such as a slightly crooked object or uneven light. EDGE TO EDGE: the photograph fills the whole 4:5 canvas to every edge, with no border, frame, watermark or text. 4:5 aspect ratio.

# Batch 8: The mill's past (photos 38 to 40)

Faded, slightly warm colour like a 2010-era photo print scan, soft contrast. Same building before and during renovation, plus the first garage.

## 38. The empty spice mill floor in 2011

- **File:** `38-the-empty-spice-mill-floor-in-2011.jpg`
- **Where:** Story, wide image (2011)
- **Shape:** 3:2. Crops: wide 3:2; phone 4:5 (middle 53%); marquee photo pill on booking, about 2:1, keeps the middle half of the height; marquee photo pill on story, about 2:1, keeps the middle half of the height.
- **People:** none

> The vast empty ground floor of an abandoned brick spice mill: timber columns, puddles, old sacks, light shafts from broken windows, faded warm colour like a scanned 2010-era print. COMPOSITION: Wide from a corner, columns receding at an angle, light shafts falling off-centre right. Keep the main subject within the middle half of the frame, a little off centre, with small real-life imperfections such as a slightly crooked object or uneven light. This photo also appears as a small pill inside a headline, so the subject must read clearly at a tiny size in the middle band. EDGE TO EDGE: the photograph fills the whole 3:2 canvas to every edge, with no border, frame, watermark or text. 3:2 aspect ratio.

## 39. The first garage setup in Emeryville

- **File:** `39-the-first-garage-setup-in-emeryville.jpg`
- **Where:** Story, square image (2009)
- **Shape:** 1:1. Crops: square 1:1; 4:5 centre picture under the crossing marquees on story, keeps the middle 64% of the width; bands cross its middle third; marquee photo pill on story, about 2:1, keeps the middle half of the height.
- **People:** none

> A cramped garage studio: moving blankets stapled to the walls, a small mixer on a door laid over two filing cabinets, a single microphone, a space heater, faded colour. COMPOSITION: From the garage doorway at an angle, the makeshift desk left of centre, blankets sagging unevenly. Keep the main subject within the middle half of the frame, a little off centre, with small real-life imperfections such as a slightly crooked object or uneven light. This photo also appears as a small pill inside a headline, so the subject must read clearly at a tiny size in the middle band. EDGE TO EDGE: the photograph fills the whole 1:1 canvas to every edge, with no border, frame, watermark or text. 1:1 aspect ratio.

## 40. Scaffolding in the live room, 2012

- **File:** `40-scaffolding-in-the-live-room-2012.jpg`
- **Where:** Story, tall image (2012)
- **Shape:** 4:5. Crops: tall 4:5; marquee photo pill on story, about 2:1, keeps the middle half of the height.
- **People:** none

> The future live room under renovation: scaffolding, timber trusses being restored, plastic sheeting, a work lamp, faded warm colour. COMPOSITION: Looking up past the scaffolding at a steep angle, trusses on a diagonal, work lamp off-centre. Keep the main subject within the middle half of the frame, a little off centre, with small real-life imperfections such as a slightly crooked object or uneven light. This photo also appears as a small pill inside a headline, so the subject must read clearly at a tiny size in the middle band. EDGE TO EDGE: the photograph fills the whole 4:5 canvas to every edge, with no border, frame, watermark or text. 4:5 aspect ratio.

# Batch 9: Record covers, night series (photos 41 to 45)

Square abstract photographs of Bay Area textures after dark. Deep blacks, one strong light source each. They must sit together as a set on one strip.

## 41. Bay water at night under a single pier light

- **File:** `41-bay-water-at-night-under-a-single-pier-light.jpg`
- **Where:** Home, Recent work wall (Wren Calloway, "Saltwater Hymns")
- **Shape:** 1:1. Crops: square 1:1 file; Recent work wall tile cropped to 3:4; Recent work wall tile on home, cropped to 1:1; marquee photo pill on works/saltwater-hymns, about 2:1, keeps the middle half of the height.
- **People:** none

> Black bay water with one long orange reflection from a pier light, ripples breaking it into fragments. COMPOSITION: Reflection running diagonally from the top right, most of the frame dark. Keep the main subject within the middle half of the frame, a little off centre, with small real-life imperfections such as a slightly crooked object or uneven light. This photo also appears as a small pill inside a headline, so the subject must read clearly at a tiny size in the middle band. EDGE TO EDGE: the photograph fills the whole 1:1 canvas to every edge, with no border, frame, watermark or text. 1:1 aspect ratio.

## 42. A ferry deck rail in the dark

- **File:** `42-a-ferry-deck-rail-in-the-dark.jpg`
- **Where:** Home, Recent work wall (Ada Sol, "Night Ferry")
- **Shape:** 1:1. Crops: square 1:1 file; Recent work wall tile cropped to 1:1; Recent work wall tile on home, cropped to 3:4.
- **People:** none

> A white-painted ferry deck rail at night, wet with spray, city lights reduced to soft bokeh behind. COMPOSITION: The rail entering low from the left at a steep angle, bokeh clustered upper right. Keep the main subject within the middle half of the frame, a little off centre, with small real-life imperfections such as a slightly crooked object or uneven light. EDGE TO EDGE: the photograph fills the whole 1:1 canvas to every edge, with no border, frame, watermark or text. 1:1 aspect ratio.

## 43. A neon sign blurred through a wet window

- **File:** `43-a-neon-sign-blurred-through-a-wet-window.jpg`
- **Where:** Home, Recent work wall (Nightjar Assembly, "Telegraph")
- **Shape:** 1:1. Crops: square 1:1 file; Recent work wall tile cropped to 4:5; Recent work wall tile on home, cropped to 4:5.
- **People:** none

> A red and white neon shop sign (no readable letters) seen blurred through a rain-streaked window at night. COMPOSITION: The glow off-centre left, rain streaks running at a slight slant. Keep the main subject within the middle half of the frame, a little off centre, with small real-life imperfections such as a slightly crooked object or uneven light. EDGE TO EDGE: the photograph fills the whole 1:1 canvas to every edge, with no border, frame, watermark or text. 1:1 aspect ratio.

## 44. Freeway light trails under an overpass

- **File:** `44-freeway-light-trails-under-an-overpass.jpg`
- **Where:** Works, gallery (Saint Juniper, "880 Southbound")
- **Shape:** 1:1. Crops: square 1:1; Recent work wall tile on home, cropped to 5:4; 4:5 centre picture under the crossing marquees on works, keeps the middle 64% of the width; bands cross its middle third; marquee photo pill on works, about 2:1, keeps the middle half of the height.
- **People:** none

> Long-exposure light trails of traffic under a concrete freeway overpass at night, columns in silhouette. COMPOSITION: Trails curving from the bottom left, columns at uneven intervals, overpass edge cut by the top. Keep the main subject within the middle half of the frame, a little off centre, with small real-life imperfections such as a slightly crooked object or uneven light. This photo also appears as a small pill inside a headline, so the subject must read clearly at a tiny size in the middle band. EDGE TO EDGE: the photograph fills the whole 1:1 canvas to every edge, with no border, frame, watermark or text. 1:1 aspect ratio.

## 45. A weed growing from a crack in a lit car park

- **File:** `45-a-weed-growing-from-a-crack-in-a-lit-car-park.jpg`
- **Where:** Works, gallery (Kilo Ortega, "Concrete Garden")
- **Shape:** 1:1. Crops: square 1:1; Recent work wall tile on home, cropped to 4:5.
- **People:** none

> A single weed with leaves growing from a crack in concrete, lit hard by a sodium lamp at night, long shadow. COMPOSITION: Plant slightly right of centre, crack running diagonally, shadow stretching to the top left. Keep the main subject within the middle half of the frame, a little off centre, with small real-life imperfections such as a slightly crooked object or uneven light. EDGE TO EDGE: the photograph fills the whole 1:1 canvas to every edge, with no border, frame, watermark or text. 1:1 aspect ratio.

# Batch 10: Record covers, day series (photos 46 to 50)

Square abstract photographs of Bay Area textures by day: fog, salt, concrete, water. Bright, airy, a little washed out. One set.

## 46. Lake water and a stone wall in flat light

- **File:** `46-lake-water-and-a-stone-wall-in-flat-light.jpg`
- **Where:** Home, Recent work wall (The Low Bridges, "Merritt")
- **Shape:** 1:1. Crops: square 1:1 file; Recent work wall tile cropped to 4:3; Recent work wall tile on home, cropped to 4:3.
- **People:** none

> Pale lake water lapping against an old stone embankment in flat overcast light, a few birds as tiny marks far away. COMPOSITION: Embankment edge running diagonally from bottom left, water filling most of the frame. Keep the main subject within the middle half of the frame, a little off centre, with small real-life imperfections such as a slightly crooked object or uneven light. EDGE TO EDGE: the photograph fills the whole 1:1 canvas to every edge, with no border, frame, watermark or text. 1:1 aspect ratio.

## 47. A bridge tower disappearing into fog

- **File:** `47-a-bridge-tower-disappearing-into-fog.jpg`
- **Where:** Home, Recent work wall (June & The Overpass, "Fog Index")
- **Shape:** 1:1. Crops: square 1:1 file; Recent work wall tile cropped to 1:1; Recent work wall tile on home, cropped to 1:1.
- **People:** none

> A steel suspension bridge tower fading into dense white fog, only the lower part visible, cables vanishing upward. COMPOSITION: The tower right of centre and leaning slightly from a low angle, empty fog on the left. Keep the main subject within the middle half of the frame, a little off centre, with small real-life imperfections such as a slightly crooked object or uneven light. EDGE TO EDGE: the photograph fills the whole 1:1 canvas to every edge, with no border, frame, watermark or text. 1:1 aspect ratio.

## 48. Rusted shipping cranes against a pale sky

- **File:** `48-rusted-shipping-cranes-against-a-pale-sky.jpg`
- **Where:** Home, Recent work wall (Marisol Blue, "Tender Machines")
- **Shape:** 1:1. Crops: square 1:1 file; Recent work wall tile cropped to 3:4.
- **People:** none

> The rusted arms of port container cranes against a pale washed-out sky, a few cables and pulleys in detail. COMPOSITION: Crane arms crossing the frame at two different angles, the joint off-centre. Keep the main subject within the middle half of the frame, a little off centre, with small real-life imperfections such as a slightly crooked object or uneven light. EDGE TO EDGE: the photograph fills the whole 1:1 canvas to every edge, with no border, frame, watermark or text. 1:1 aspect ratio.

## 49. A headland path in bright sea haze

- **File:** `49-a-headland-path-in-bright-sea-haze.jpg`
- **Where:** Works, gallery (Halyard, "Point Bonita")
- **Shape:** 1:1. Crops: square 1:1; Recent work wall tile on home, cropped to 1:1; marquee photo pill on works, about 2:1, keeps the middle half of the height.
- **People:** none

> A narrow dirt path over a coastal headland disappearing into bright sea haze, dry grass, a weathered fence post. COMPOSITION: Path curving away from the bottom right, the fence post slightly left and leaning. Keep the main subject within the middle half of the frame, a little off centre, with small real-life imperfections such as a slightly crooked object or uneven light. This photo also appears as a small pill inside a headline, so the subject must read clearly at a tiny size in the middle band. EDGE TO EDGE: the photograph fills the whole 1:1 canvas to every edge, with no border, frame, watermark or text. 1:1 aspect ratio.

## 50. Salt pond colours seen from above

- **File:** `50-salt-pond-colours-seen-from-above.jpg`
- **Where:** Works, gallery (Theo Asante, "Mile 0")
- **Shape:** 1:1. Crops: square 1:1; Recent work wall tile on home, cropped to 16:10; marquee photo pill on works, about 2:1, keeps the middle half of the height.
- **People:** none

> Aerial view of South Bay salt evaporation ponds in pale rust and mint tones, separated by thin levees. COMPOSITION: Levees crossing at irregular angles, no line level with the frame. Keep the main subject within the middle half of the frame, a little off centre, with small real-life imperfections such as a slightly crooked object or uneven light. This photo also appears as a small pill inside a headline, so the subject must read clearly at a tiny size in the middle band. EDGE TO EDGE: the photograph fills the whole 1:1 canvas to every edge, with no border, frame, watermark or text. 1:1 aspect ratio.
