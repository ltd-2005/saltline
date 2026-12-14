# Saltline image prompts

50 photos, one per image slot on the site. Each prompt below is complete on its own: copy the whole block for a photo into your image generator and it carries the aspect ratio, the target size, the camera and light, the colour grade, the realism notes and what to avoid. Nothing needs to be added from elsewhere.

Save each result under the exact file name given (or drop them all in one folder and run `python3 scripts/import-photos.py <folder>`), which puts it in `photos/` and builds the web copies.

## File names

Every file name starts with its number, then a slug of its caption, for example `1-fog-rolling-past-the-old-brick-mill-at-blue-hour.jpg`. Numbers run 1 to 50 with no gaps and follow the batches below, so photos that belong together have neighbouring numbers. The import script ignores the leading number when it matches files, so `1-fog-rolling-past-the-old-brick-mill-at-blue-hour.jpg` and `fog-rolling-past-the-old-brick-mill-at-blue-hour.jpg` both land in the right slot.

## Batches

Generate each batch in one sitting, with the same tool, model and settings, so light and colour match across it. Every prompt in a batch repeats the same camera, light and grade lines on purpose.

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

The site crops most photos more than once, so each prompt keeps the subject inside the middle half of the frame, a little off centre, and lists every crop it gets. Common crops:

- Full-screen headers are cropped to a tall phone shape on mobile, keeping about the middle 30% of the width.
- 3:2 images become 4:5 on phones, keeping the middle 53% of the width.
- The four room panels on the home page collapse to thin 1:4 slivers, keeping about the middle 30%.
- Photos 1, 3, 4, 5, 7, 8, 9, 10, 12, 13, 16, 18, 19, 20, 21, 22, 23, 24, 25, 28, 30, 31, 32, 33, 34, 36, 38, 39, 40, 41, 44, 49, 50 also appear as small rounded pills, inside the home headline or in the moving marquee bands, cropped to a short wide strip from the middle of the frame. These need one bold, simple subject in the middle band, and no people.
- The album covers also float on the Recent work wall, each cropped to a different shape (tall, wide or square), so the subject sits well inside the centre.
- Photo 14 is the tall background of that wall. It is shown as a coarse two-tone dither, so strong light and dark shapes matter more than fine detail.

## People

8 of 50 photos (about 16%) include people: photos 2, 6, 15, 17, 27, 29, 35, 37. Nobody faces the camera and no faces are visible: people are seen from behind, from the side at a distance, or cropped at the shoulders. There are no portraits anywhere on the site, including the Team page.

## Rules for the edges

Every image must fill the canvas to all four edges. No border, frame, mat, rounded corners, shadow, letterbox bars, watermark or corner logo. A generator's own corner watermark can't be removed with a prompt: regenerate it or switch tools, and don't save that file. `scripts/import-photos.py --trim` can trim a plain border as a safety net.

## Settings tips

- Set the aspect ratio in the tool as well as in the prompt, and generate at the largest size it offers. If it tops out lower than the target size, upscale with a photo-trained upscaler, not a "detail enhancer".
- Turn off any "vivid", "beautify" or "stylize" options, and keep the same seed or style reference across a batch where the tool allows it.
- Reject any result with warped gear, garbled text, mirrored halves or a corner watermark, and regenerate rather than fixing it by hand.

# Batch 1: The mill outside, blue-hour fog (photos 1 to 2)

Same 1924 brick spice mill, same wet street, same cold blue hour with fog. Shoot both as if on one evening.

## 1. Fog rolling past the old brick mill at blue hour

- **File:** `1-fog-rolling-past-the-old-brick-mill-at-blue-hour.jpg`
- **Where:** Home, full-screen hero background
- **Shape and size:** 16:9, 3840 x 2160 px or larger. Crops: full-screen desktop 16:9; tall phone 9:19 (keeps the middle 30% of the width); marquee photo pill on works/saltwater-hymns, about 2:1, keeps the middle half of the height.
- **People:** none

```text
Photorealistic editorial documentary photograph, 16:9 aspect ratio, 3840 x 2160 pixels or larger, high resolution, sharp, high quality.

SCENE: The exterior of a three-storey 1924 brick spice mill in West Oakland at blue hour, thick fog drifting through the street, one tall factory window glowing amber from inside, wet asphalt reflecting it, a rusted loading dock and a single sodium street lamp.

COMPOSITION: Low three-quarter angle from across the street, the building running off the right edge, the glowing window just left of centre, fog heavier on the left. Keep the main subject within the middle half of the frame, a little off centre, off-axis and asymmetric, with small real-life imperfections such as a slightly crooked object, a stray cable or uneven light. The picture is also cropped to: full-screen desktop 16:9; tall phone 9:19 (keeps the middle 30% of the width); marquee photo pill on works/saltwater-hymns, about 2:1, keeps the middle half of the height, so nothing important sits near the edges. It also appears as a tiny pill cut from the middle band, so the subject must read clearly at a small size there.

PEOPLE: none, no people or body parts in the frame.

CAMERA: Full-frame camera, 35mm lens at f/2, handheld at ISO 1600, 1/60 s, eye level or slightly low.

LIGHT: Cold blue hour about 20 minutes after sunset, fog sitting in the street, sodium and tungsten street lamps glowing warm with soft halos, wet asphalt picking up reflections. Same 1924 brick spice mill, same wet street, same cold blue hour with fog. Shoot both as if on one evening.

COLOUR AND GRADE: Colour negative film look like Kodak Portra 800 pushed one stop: cool blue-grey shadows, warm lamp highlights, fine visible grain, gentle highlight roll-off.

PLACE AND MOOD: Saltline is a recording studio in a 1924 brick spice mill on Wood Street in West Oakland, California: exposed brick, old timber, steel-framed factory windows, a white tide line of salt on the walls, real analogue gear and well-used furniture. The mood is warm, quiet and a little foggy. The site around the picture is black, off-white and one International-orange accent, so keep colours restrained; any orange in the frame comes only from real lamps, tape or signage.

REALISM: Make it look like a real unretouched photograph by a working documentary photographer: true optical depth of field, natural lens vignetting and slight softness at the corners, real film grain, believable dust, scuffs, cables and wear, physically plausible light and shadows, correct reflections and perspective, sharp at the focus point and nowhere too perfect. High detail, high dynamic range, no upscaling artefacts.

EDGE TO EDGE: the photograph fills the whole 16:9 canvas to every edge, with no border, frame, watermark or text.

Avoid: any sign of AI generation, CGI or 3D render look, plastic or waxy surfaces, over-smooth skin, extra or melted fingers, warped knobs, garbled or repeated patterns, impossible cables, HDR halos, oversharpening, oversaturated colour, glossy stock-photo styling, lens-flare sparkles, readable text, brand names or logos, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, catalogue-perfect arrangement, faces, people looking at the camera, blurred faces, portraits, headshots. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, signature, logo, sparkle or text in a corner, and never a photo of a printed or framed picture.
```

## 2. Morning fog on Wood Street with someone carrying coffee

- **File:** `2-morning-fog-on-wood-street-with-someone-carrying-coffee.jpg`
- **Where:** About, wide header strip
- **Shape and size:** 21:9, 5040 x 2160 px or larger. Crops: wide strip 21:9; phone 4:5 (keeps the middle 40% of the width).
- **People:** yes, seen from behind or the side, no faces

```text
Photorealistic editorial documentary photograph, 21:9 aspect ratio, 5040 x 2160 pixels or larger, high resolution, sharp, high quality.

SCENE: The same brick mill at early blue-grey morning, fog lifting, one person in a dark jacket walking away along the pavement carrying a paper coffee cup, seen from behind at a distance.

COMPOSITION: Long lens from down the street, the façade receding at an angle, the walker small and slightly right of centre, a parked van cutting into the left edge. Keep the main subject within the middle half of the frame, a little off centre, off-axis and asymmetric, with small real-life imperfections such as a slightly crooked object, a stray cable or uneven light. The picture is also cropped to: wide strip 21:9; phone 4:5 (keeps the middle 40% of the width), so nothing important sits near the edges.

PEOPLE: one or more people doing something natural, seen from behind, from the side at a distance or cropped at the shoulders, never facing the camera, no visible faces, relaxed real posture, real clothes with creases.

CAMERA: Full-frame camera, 35mm lens at f/2, handheld at ISO 1600, 1/60 s, eye level or slightly low.

LIGHT: Cold blue hour about 20 minutes after sunset, fog sitting in the street, sodium and tungsten street lamps glowing warm with soft halos, wet asphalt picking up reflections. Same 1924 brick spice mill, same wet street, same cold blue hour with fog. Shoot both as if on one evening.

COLOUR AND GRADE: Colour negative film look like Kodak Portra 800 pushed one stop: cool blue-grey shadows, warm lamp highlights, fine visible grain, gentle highlight roll-off.

PLACE AND MOOD: Saltline is a recording studio in a 1924 brick spice mill on Wood Street in West Oakland, California: exposed brick, old timber, steel-framed factory windows, a white tide line of salt on the walls, real analogue gear and well-used furniture. The mood is warm, quiet and a little foggy. The site around the picture is black, off-white and one International-orange accent, so keep colours restrained; any orange in the frame comes only from real lamps, tape or signage.

REALISM: Make it look like a real unretouched photograph by a working documentary photographer: true optical depth of field, natural lens vignetting and slight softness at the corners, real film grain, believable dust, scuffs, cables and wear, physically plausible light and shadows, correct reflections and perspective, sharp at the focus point and nowhere too perfect. High detail, high dynamic range, no upscaling artefacts.

EDGE TO EDGE: the photograph fills the whole 21:9 canvas to every edge, with no border, frame, watermark or text.

Avoid: any sign of AI generation, CGI or 3D render look, plastic or waxy surfaces, over-smooth skin, extra or melted fingers, warped knobs, garbled or repeated patterns, impossible cables, HDR halos, oversharpening, oversaturated colour, glossy stock-photo styling, lens-flare sparkles, readable text, brand names or logos, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, catalogue-perfect arrangement, faces, people looking at the camera, blurred faces, portraits, headshots. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, signature, logo, sparkle or text in a corner, and never a photo of a printed or framed picture.
```

# Batch 2: Room A, the live room under amber haze (photos 3 to 8)

Exposed brick, old timber trusses, worn rugs, tungsten lamps and a thin haze in the air. Warm amber against deep shadow in every frame.

## 3. The live room under amber haze

- **File:** `3-the-live-room-under-amber-haze.jpg`
- **Where:** The Rooms, full-screen header
- **Shape and size:** 16:9, 3840 x 2160 px or larger. Crops: full-screen 16:9; phone 9:19 (middle 30%); 4:5 centre picture under the crossing marquees on booking, keeps the middle 64% of the width; bands cross its middle third; marquee photo pill on booking, about 2:1, keeps the middle half of the height; 4:5 centre picture under the crossing marquees on rooms, keeps the middle 64% of the width; bands cross its middle third; marquee photo pill on rooms, about 2:1, keeps the middle half of the height.
- **People:** none

```text
Photorealistic editorial documentary photograph, 16:9 aspect ratio, 3840 x 2160 pixels or larger, high resolution, sharp, high quality.

SCENE: A large live recording room with a 38-foot timbered ceiling and bare brick walls, worn Persian rugs, a grand piano under a dust cover, microphone stands left mid-session, thin haze catching beams from tungsten lamps.

COMPOSITION: Wide view from a raised corner, the piano off to the left third, light beams falling diagonally from the right, an empty chair slightly askew. Keep the main subject within the middle half of the frame, a little off centre, off-axis and asymmetric, with small real-life imperfections such as a slightly crooked object, a stray cable or uneven light. The picture is also cropped to: full-screen 16:9; phone 9:19 (middle 30%); 4:5 centre picture under the crossing marquees on booking, keeps the middle 64% of the width; bands cross its middle third; marquee photo pill on booking, about 2:1, keeps the middle half of the height; 4:5 centre picture under the crossing marquees on rooms, keeps the middle 64% of the width; bands cross its middle third; marquee photo pill on rooms, about 2:1, keeps the middle half of the height, so nothing important sits near the edges. It also appears as a tiny pill cut from the middle band, so the subject must read clearly at a small size there.

PEOPLE: none, no people or body parts in the frame.

CAMERA: Full-frame camera, 35mm or 50mm lens at f/1.8 to f/2.8, ISO 1250, handheld, natural perspective with no wide-angle stretching.

LIGHT: Tungsten practical lamps at about 3000K, a thin haze in the air catching shafts of light, deep falloff into shadow, light coming from one side. Exposed brick, old timber trusses, worn rugs, tungsten lamps and a thin haze in the air. Warm amber against deep shadow in every frame.

COLOUR AND GRADE: Motion-picture film look like Kodak Vision3 500T: amber midtones, deep but not crushed blacks, soft halation around bulbs, fine organic grain.

PLACE AND MOOD: Saltline is a recording studio in a 1924 brick spice mill on Wood Street in West Oakland, California: exposed brick, old timber, steel-framed factory windows, a white tide line of salt on the walls, real analogue gear and well-used furniture. The mood is warm, quiet and a little foggy. The site around the picture is black, off-white and one International-orange accent, so keep colours restrained; any orange in the frame comes only from real lamps, tape or signage.

REALISM: Make it look like a real unretouched photograph by a working documentary photographer: true optical depth of field, natural lens vignetting and slight softness at the corners, real film grain, believable dust, scuffs, cables and wear, physically plausible light and shadows, correct reflections and perspective, sharp at the focus point and nowhere too perfect. High detail, high dynamic range, no upscaling artefacts.

EDGE TO EDGE: the photograph fills the whole 16:9 canvas to every edge, with no border, frame, watermark or text.

Avoid: any sign of AI generation, CGI or 3D render look, plastic or waxy surfaces, over-smooth skin, extra or melted fingers, warped knobs, garbled or repeated patterns, impossible cables, HDR halos, oversharpening, oversaturated colour, glossy stock-photo styling, lens-flare sparkles, readable text, brand names or logos, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, catalogue-perfect arrangement, faces, people looking at the camera, blurred faces, portraits, headshots. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, signature, logo, sparkle or text in a corner, and never a photo of a printed or framed picture.
```

## 4. Microphones waiting in the live room

- **File:** `4-microphones-waiting-in-the-live-room.jpg`
- **Where:** Home, rooms accordion panel (Room A)
- **Shape and size:** 3:4, 2400 x 3200 px or larger. Crops: tall panel 3:4; collapsed sliver 1:4 (keeps the middle 30%); marquee photo pill on home, about 2:1, keeps the middle half of the height; marquee photo pill on production, about 2:1, keeps the middle half of the height.
- **People:** none

```text
Photorealistic editorial documentary photograph, 3:4 aspect ratio, 2400 x 3200 pixels or larger, high resolution, sharp, high quality.

SCENE: A cluster of microphone stands with vintage condenser mics around a drum riser in the brick live room, cables snaking across rugs, amber lamp glow behind.

COMPOSITION: Low angle between the stands, the nearest mic slightly left of centre and out of focus, the rest at uneven distances. Keep the main subject within the middle half of the frame, a little off centre, off-axis and asymmetric, with small real-life imperfections such as a slightly crooked object, a stray cable or uneven light. The picture is also cropped to: tall panel 3:4; collapsed sliver 1:4 (keeps the middle 30%); marquee photo pill on home, about 2:1, keeps the middle half of the height; marquee photo pill on production, about 2:1, keeps the middle half of the height, so nothing important sits near the edges. It also appears as a tiny pill cut from the middle band, so the subject must read clearly at a small size there.

PEOPLE: none, no people or body parts in the frame.

CAMERA: Full-frame camera, 35mm or 50mm lens at f/1.8 to f/2.8, ISO 1250, handheld, natural perspective with no wide-angle stretching.

LIGHT: Tungsten practical lamps at about 3000K, a thin haze in the air catching shafts of light, deep falloff into shadow, light coming from one side. Exposed brick, old timber trusses, worn rugs, tungsten lamps and a thin haze in the air. Warm amber against deep shadow in every frame.

COLOUR AND GRADE: Motion-picture film look like Kodak Vision3 500T: amber midtones, deep but not crushed blacks, soft halation around bulbs, fine organic grain.

PLACE AND MOOD: Saltline is a recording studio in a 1924 brick spice mill on Wood Street in West Oakland, California: exposed brick, old timber, steel-framed factory windows, a white tide line of salt on the walls, real analogue gear and well-used furniture. The mood is warm, quiet and a little foggy. The site around the picture is black, off-white and one International-orange accent, so keep colours restrained; any orange in the frame comes only from real lamps, tape or signage.

REALISM: Make it look like a real unretouched photograph by a working documentary photographer: true optical depth of field, natural lens vignetting and slight softness at the corners, real film grain, believable dust, scuffs, cables and wear, physically plausible light and shadows, correct reflections and perspective, sharp at the focus point and nowhere too perfect. High detail, high dynamic range, no upscaling artefacts.

EDGE TO EDGE: the photograph fills the whole 3:4 canvas to every edge, with no border, frame, watermark or text.

Avoid: any sign of AI generation, CGI or 3D render look, plastic or waxy surfaces, over-smooth skin, extra or melted fingers, warped knobs, garbled or repeated patterns, impossible cables, HDR halos, oversharpening, oversaturated colour, glossy stock-photo styling, lens-flare sparkles, readable text, brand names or logos, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, catalogue-perfect arrangement, faces, people looking at the camera, blurred faces, portraits, headshots. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, signature, logo, sparkle or text in a corner, and never a photo of a printed or framed picture.
```

## 5. An upright piano and a tangle of patch cables

- **File:** `5-an-upright-piano-and-a-tangle-of-patch-cables.jpg`
- **Where:** Home, service row preview (Production)
- **Shape and size:** 4:5, 2400 x 3000 px or larger. Crops: floating preview 4:5; marquee photo pill on home, about 2:1, keeps the middle half of the height; marquee photo pill on production, about 2:1, keeps the middle half of the height.
- **People:** none

```text
Photorealistic editorial documentary photograph, 4:5 aspect ratio, 2400 x 3000 pixels or larger, high resolution, sharp, high quality.

SCENE: An old upright piano with its front panel removed showing hammers, a small modular synth case on top with patch cables hanging down, amber lamp light.

COMPOSITION: Angled from the left, hammers running diagonally, synth case off-centre right and slightly crooked. Keep the main subject within the middle half of the frame, a little off centre, off-axis and asymmetric, with small real-life imperfections such as a slightly crooked object, a stray cable or uneven light. The picture is also cropped to: floating preview 4:5; marquee photo pill on home, about 2:1, keeps the middle half of the height; marquee photo pill on production, about 2:1, keeps the middle half of the height, so nothing important sits near the edges. It also appears as a tiny pill cut from the middle band, so the subject must read clearly at a small size there.

PEOPLE: none, no people or body parts in the frame.

CAMERA: Full-frame camera, 35mm or 50mm lens at f/1.8 to f/2.8, ISO 1250, handheld, natural perspective with no wide-angle stretching.

LIGHT: Tungsten practical lamps at about 3000K, a thin haze in the air catching shafts of light, deep falloff into shadow, light coming from one side. Exposed brick, old timber trusses, worn rugs, tungsten lamps and a thin haze in the air. Warm amber against deep shadow in every frame.

COLOUR AND GRADE: Motion-picture film look like Kodak Vision3 500T: amber midtones, deep but not crushed blacks, soft halation around bulbs, fine organic grain.

PLACE AND MOOD: Saltline is a recording studio in a 1924 brick spice mill on Wood Street in West Oakland, California: exposed brick, old timber, steel-framed factory windows, a white tide line of salt on the walls, real analogue gear and well-used furniture. The mood is warm, quiet and a little foggy. The site around the picture is black, off-white and one International-orange accent, so keep colours restrained; any orange in the frame comes only from real lamps, tape or signage.

REALISM: Make it look like a real unretouched photograph by a working documentary photographer: true optical depth of field, natural lens vignetting and slight softness at the corners, real film grain, believable dust, scuffs, cables and wear, physically plausible light and shadows, correct reflections and perspective, sharp at the focus point and nowhere too perfect. High detail, high dynamic range, no upscaling artefacts.

EDGE TO EDGE: the photograph fills the whole 4:5 canvas to every edge, with no border, frame, watermark or text.

Avoid: any sign of AI generation, CGI or 3D render look, plastic or waxy surfaces, over-smooth skin, extra or melted fingers, warped knobs, garbled or repeated patterns, impossible cables, HDR halos, oversharpening, oversaturated colour, glossy stock-photo styling, lens-flare sparkles, readable text, brand names or logos, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, catalogue-perfect arrangement, faces, people looking at the camera, blurred faces, portraits, headshots. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, signature, logo, sparkle or text in a corner, and never a photo of a printed or framed picture.
```

## 6. A drummer warming up in the live room

- **File:** `6-a-drummer-warming-up-in-the-live-room.jpg`
- **Where:** Production, wide image
- **Shape and size:** 3:2, 3600 x 2400 px or larger. Crops: wide 3:2; phone 4:5 (middle 53%).
- **People:** yes, seen from behind or the side, no faces

```text
Photorealistic editorial documentary photograph, 3:2 aspect ratio, 3600 x 2400 pixels or larger, high resolution, sharp, high quality.

SCENE: A drummer seen from behind and slightly to the side, shoulders and arms only, playing a vintage kit on a rug in the brick room, overhead mics above, haze in the lamp light.

COMPOSITION: Over-the-shoulder from behind-left, the kit spreading to the right, cymbals catching light, the drummer cropped at the left edge. Keep the main subject within the middle half of the frame, a little off centre, off-axis and asymmetric, with small real-life imperfections such as a slightly crooked object, a stray cable or uneven light. The picture is also cropped to: wide 3:2; phone 4:5 (middle 53%), so nothing important sits near the edges.

PEOPLE: one or more people doing something natural, seen from behind, from the side at a distance or cropped at the shoulders, never facing the camera, no visible faces, relaxed real posture, real clothes with creases.

CAMERA: Full-frame camera, 35mm or 50mm lens at f/1.8 to f/2.8, ISO 1250, handheld, natural perspective with no wide-angle stretching.

LIGHT: Tungsten practical lamps at about 3000K, a thin haze in the air catching shafts of light, deep falloff into shadow, light coming from one side. Exposed brick, old timber trusses, worn rugs, tungsten lamps and a thin haze in the air. Warm amber against deep shadow in every frame.

COLOUR AND GRADE: Motion-picture film look like Kodak Vision3 500T: amber midtones, deep but not crushed blacks, soft halation around bulbs, fine organic grain.

PLACE AND MOOD: Saltline is a recording studio in a 1924 brick spice mill on Wood Street in West Oakland, California: exposed brick, old timber, steel-framed factory windows, a white tide line of salt on the walls, real analogue gear and well-used furniture. The mood is warm, quiet and a little foggy. The site around the picture is black, off-white and one International-orange accent, so keep colours restrained; any orange in the frame comes only from real lamps, tape or signage.

REALISM: Make it look like a real unretouched photograph by a working documentary photographer: true optical depth of field, natural lens vignetting and slight softness at the corners, real film grain, believable dust, scuffs, cables and wear, physically plausible light and shadows, correct reflections and perspective, sharp at the focus point and nowhere too perfect. High detail, high dynamic range, no upscaling artefacts.

EDGE TO EDGE: the photograph fills the whole 3:2 canvas to every edge, with no border, frame, watermark or text.

Avoid: any sign of AI generation, CGI or 3D render look, plastic or waxy surfaces, over-smooth skin, extra or melted fingers, warped knobs, garbled or repeated patterns, impossible cables, HDR halos, oversharpening, oversaturated colour, glossy stock-photo styling, lens-flare sparkles, readable text, brand names or logos, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, catalogue-perfect arrangement, faces, people looking at the camera, blurred faces, portraits, headshots. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, signature, logo, sparkle or text in a corner, and never a photo of a printed or framed picture.
```

## 7. The synth corner after a long session

- **File:** `7-the-synth-corner-after-a-long-session.jpg`
- **Where:** Production, tall image
- **Shape and size:** 4:5, 2400 x 3000 px or larger. Crops: tall 4:5; 4:5 centre picture under the crossing marquees on production, keeps the middle 64% of the width; bands cross its middle third; marquee photo pill on production, about 2:1, keeps the middle half of the height.
- **People:** none

```text
Photorealistic editorial documentary photograph, 4:5 aspect ratio, 2400 x 3000 pixels or larger, high resolution, sharp, high quality.

SCENE: A corner of the live room stacked with vintage synthesizers and drum machines on mismatched stands, coffee mug, a coiled cable, warm lamp light and brick behind.

COMPOSITION: Three-quarter view into the corner, stands at uneven heights, the mug at the right edge. Keep the main subject within the middle half of the frame, a little off centre, off-axis and asymmetric, with small real-life imperfections such as a slightly crooked object, a stray cable or uneven light. The picture is also cropped to: tall 4:5; 4:5 centre picture under the crossing marquees on production, keeps the middle 64% of the width; bands cross its middle third; marquee photo pill on production, about 2:1, keeps the middle half of the height, so nothing important sits near the edges. It also appears as a tiny pill cut from the middle band, so the subject must read clearly at a small size there.

PEOPLE: none, no people or body parts in the frame.

CAMERA: Full-frame camera, 35mm or 50mm lens at f/1.8 to f/2.8, ISO 1250, handheld, natural perspective with no wide-angle stretching.

LIGHT: Tungsten practical lamps at about 3000K, a thin haze in the air catching shafts of light, deep falloff into shadow, light coming from one side. Exposed brick, old timber trusses, worn rugs, tungsten lamps and a thin haze in the air. Warm amber against deep shadow in every frame.

COLOUR AND GRADE: Motion-picture film look like Kodak Vision3 500T: amber midtones, deep but not crushed blacks, soft halation around bulbs, fine organic grain.

PLACE AND MOOD: Saltline is a recording studio in a 1924 brick spice mill on Wood Street in West Oakland, California: exposed brick, old timber, steel-framed factory windows, a white tide line of salt on the walls, real analogue gear and well-used furniture. The mood is warm, quiet and a little foggy. The site around the picture is black, off-white and one International-orange accent, so keep colours restrained; any orange in the frame comes only from real lamps, tape or signage.

REALISM: Make it look like a real unretouched photograph by a working documentary photographer: true optical depth of field, natural lens vignetting and slight softness at the corners, real film grain, believable dust, scuffs, cables and wear, physically plausible light and shadows, correct reflections and perspective, sharp at the focus point and nowhere too perfect. High detail, high dynamic range, no upscaling artefacts.

EDGE TO EDGE: the photograph fills the whole 4:5 canvas to every edge, with no border, frame, watermark or text.

Avoid: any sign of AI generation, CGI or 3D render look, plastic or waxy surfaces, over-smooth skin, extra or melted fingers, warped knobs, garbled or repeated patterns, impossible cables, HDR halos, oversharpening, oversaturated colour, glossy stock-photo styling, lens-flare sparkles, readable text, brand names or logos, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, catalogue-perfect arrangement, faces, people looking at the camera, blurred faces, portraits, headshots. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, signature, logo, sparkle or text in a corner, and never a photo of a printed or framed picture.
```

## 8. A reel of tape on an old machine

- **File:** `8-a-reel-of-tape-on-an-old-machine.jpg`
- **Where:** Home, small pill inside the intro headline "We make records sound like the room they were made in"
- **Shape and size:** 3:2, 3600 x 2400 px or larger. Crops: headline pill 3:2 centre crop, about 1/6 of its height visible as a rounded lozenge; 4:5 centre picture under the crossing marquees on home, keeps the middle 64% of the width; bands cross its middle third; marquee photo pill on home, about 2:1, keeps the middle half of the height; marquee photo pill on pricing, about 2:1, keeps the middle half of the height.
- **People:** none

```text
Photorealistic editorial documentary photograph, 3:2 aspect ratio, 3600 x 2400 pixels or larger, high resolution, sharp, high quality.

SCENE: A bold close-up of a large reel of brown magnetic tape threaded on a vintage tape machine, amber light on the metal flange. One simple strong subject.

COMPOSITION: The reel fills the middle band of the frame, slightly left of centre, rotated off-axis so the spokes are not level. Keep the main subject within the middle half of the frame, a little off centre, off-axis and asymmetric, with small real-life imperfections such as a slightly crooked object, a stray cable or uneven light. The picture is also cropped to: headline pill 3:2 centre crop, about 1/6 of its height visible as a rounded lozenge; 4:5 centre picture under the crossing marquees on home, keeps the middle 64% of the width; bands cross its middle third; marquee photo pill on home, about 2:1, keeps the middle half of the height; marquee photo pill on pricing, about 2:1, keeps the middle half of the height, so nothing important sits near the edges. It also appears as a tiny pill cut from the middle band, so the subject must read clearly at a small size there.

PEOPLE: none, no people or body parts in the frame.

CAMERA: Full-frame camera, 35mm or 50mm lens at f/1.8 to f/2.8, ISO 1250, handheld, natural perspective with no wide-angle stretching.

LIGHT: Tungsten practical lamps at about 3000K, a thin haze in the air catching shafts of light, deep falloff into shadow, light coming from one side. Exposed brick, old timber trusses, worn rugs, tungsten lamps and a thin haze in the air. Warm amber against deep shadow in every frame.

COLOUR AND GRADE: Motion-picture film look like Kodak Vision3 500T: amber midtones, deep but not crushed blacks, soft halation around bulbs, fine organic grain.

PLACE AND MOOD: Saltline is a recording studio in a 1924 brick spice mill on Wood Street in West Oakland, California: exposed brick, old timber, steel-framed factory windows, a white tide line of salt on the walls, real analogue gear and well-used furniture. The mood is warm, quiet and a little foggy. The site around the picture is black, off-white and one International-orange accent, so keep colours restrained; any orange in the frame comes only from real lamps, tape or signage.

REALISM: Make it look like a real unretouched photograph by a working documentary photographer: true optical depth of field, natural lens vignetting and slight softness at the corners, real film grain, believable dust, scuffs, cables and wear, physically plausible light and shadows, correct reflections and perspective, sharp at the focus point and nowhere too perfect. High detail, high dynamic range, no upscaling artefacts.

EDGE TO EDGE: the photograph fills the whole 3:2 canvas to every edge, with no border, frame, watermark or text.

Avoid: any sign of AI generation, CGI or 3D render look, plastic or waxy surfaces, over-smooth skin, extra or melted fingers, warped knobs, garbled or repeated patterns, impossible cables, HDR halos, oversharpening, oversaturated colour, glossy stock-photo styling, lens-flare sparkles, readable text, brand names or logos, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, catalogue-perfect arrangement, faces, people looking at the camera, blurred faces, portraits, headshots. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, signature, logo, sparkle or text in a corner, and never a photo of a printed or framed picture.
```

# Batch 3: Room B, the mix room (photos 9 to 17)

Charcoal acoustic panels, a long analogue console, cool daylight from a high clerestory window mixed with small amber desk lamps.

## 9. The long console in the mix room

- **File:** `9-the-long-console-in-the-mix-room.jpg`
- **Where:** Home, rooms accordion panel (Room B)
- **Shape and size:** 3:4, 2400 x 3200 px or larger. Crops: tall panel 3:4; collapsed sliver 1:4 (middle 30%); marquee photo pill on mixing, about 2:1, keeps the middle half of the height; 4:5 centre picture under the crossing marquees on pricing, keeps the middle 64% of the width; bands cross its middle third; marquee photo pill on pricing, about 2:1, keeps the middle half of the height; marquee photo pill on team, about 2:1, keeps the middle half of the height.
- **People:** none

```text
Photorealistic editorial documentary photograph, 3:4 aspect ratio, 2400 x 3200 pixels or larger, high resolution, sharp, high quality.

SCENE: A long analogue mixing console in a dark room with charcoal acoustic panels, near-field speakers on stands, cool daylight from a high window and two small amber desk lamps.

COMPOSITION: From the end of the console looking along its length, channels converging off-axis to the right, one lamp left of centre. Keep the main subject within the middle half of the frame, a little off centre, off-axis and asymmetric, with small real-life imperfections such as a slightly crooked object, a stray cable or uneven light. The picture is also cropped to: tall panel 3:4; collapsed sliver 1:4 (middle 30%); marquee photo pill on mixing, about 2:1, keeps the middle half of the height; 4:5 centre picture under the crossing marquees on pricing, keeps the middle 64% of the width; bands cross its middle third; marquee photo pill on pricing, about 2:1, keeps the middle half of the height; marquee photo pill on team, about 2:1, keeps the middle half of the height, so nothing important sits near the edges. It also appears as a tiny pill cut from the middle band, so the subject must read clearly at a small size there.

PEOPLE: none, no people or body parts in the frame.

CAMERA: Full-frame camera, 40mm lens at f/2.8, ISO 800, handheld at seated eye height.

LIGHT: Mixed light: cool daylight from a high clerestory window around 5600K across the room, small amber desk lamps around 2700K near the console, meter LEDs as tiny points. Charcoal acoustic panels, a long analogue console, cool daylight from a high clerestory window mixed with small amber desk lamps.

COLOUR AND GRADE: Muted film look like Fuji Pro 400H: soft greens and greys, low saturation, gentle contrast, fine grain.

PLACE AND MOOD: Saltline is a recording studio in a 1924 brick spice mill on Wood Street in West Oakland, California: exposed brick, old timber, steel-framed factory windows, a white tide line of salt on the walls, real analogue gear and well-used furniture. The mood is warm, quiet and a little foggy. The site around the picture is black, off-white and one International-orange accent, so keep colours restrained; any orange in the frame comes only from real lamps, tape or signage.

REALISM: Make it look like a real unretouched photograph by a working documentary photographer: true optical depth of field, natural lens vignetting and slight softness at the corners, real film grain, believable dust, scuffs, cables and wear, physically plausible light and shadows, correct reflections and perspective, sharp at the focus point and nowhere too perfect. High detail, high dynamic range, no upscaling artefacts.

EDGE TO EDGE: the photograph fills the whole 3:4 canvas to every edge, with no border, frame, watermark or text.

Avoid: any sign of AI generation, CGI or 3D render look, plastic or waxy surfaces, over-smooth skin, extra or melted fingers, warped knobs, garbled or repeated patterns, impossible cables, HDR halos, oversharpening, oversaturated colour, glossy stock-photo styling, lens-flare sparkles, readable text, brand names or logos, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, catalogue-perfect arrangement, faces, people looking at the camera, blurred faces, portraits, headshots. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, signature, logo, sparkle or text in a corner, and never a photo of a printed or framed picture.
```

## 10. Fader caps in a row, one pushed up

- **File:** `10-fader-caps-in-a-row-one-pushed-up.jpg`
- **Where:** Home, service row preview (Mixing)
- **Shape and size:** 4:5, 2400 x 3000 px or larger. Crops: floating preview 4:5; marquee photo pill on about, about 2:1, keeps the middle half of the height; marquee photo pill on faq, about 2:1, keeps the middle half of the height.
- **People:** none

```text
Photorealistic editorial documentary photograph, 4:5 aspect ratio, 2400 x 3000 pixels or larger, high resolution, sharp, high quality.

SCENE: A macro of console fader caps in daylight from above, one fader pushed far higher than the rest, little hand-written tape labels.

COMPOSITION: Tilted diagonal view, the raised fader slightly right of centre, shallow focus falling off on both sides. Keep the main subject within the middle half of the frame, a little off centre, off-axis and asymmetric, with small real-life imperfections such as a slightly crooked object, a stray cable or uneven light. The picture is also cropped to: floating preview 4:5; marquee photo pill on about, about 2:1, keeps the middle half of the height; marquee photo pill on faq, about 2:1, keeps the middle half of the height, so nothing important sits near the edges. It also appears as a tiny pill cut from the middle band, so the subject must read clearly at a small size there.

PEOPLE: none, no people or body parts in the frame.

CAMERA: Full-frame camera, 40mm lens at f/2.8, ISO 800, handheld at seated eye height.

LIGHT: Mixed light: cool daylight from a high clerestory window around 5600K across the room, small amber desk lamps around 2700K near the console, meter LEDs as tiny points. Charcoal acoustic panels, a long analogue console, cool daylight from a high clerestory window mixed with small amber desk lamps.

COLOUR AND GRADE: Muted film look like Fuji Pro 400H: soft greens and greys, low saturation, gentle contrast, fine grain.

PLACE AND MOOD: Saltline is a recording studio in a 1924 brick spice mill on Wood Street in West Oakland, California: exposed brick, old timber, steel-framed factory windows, a white tide line of salt on the walls, real analogue gear and well-used furniture. The mood is warm, quiet and a little foggy. The site around the picture is black, off-white and one International-orange accent, so keep colours restrained; any orange in the frame comes only from real lamps, tape or signage.

REALISM: Make it look like a real unretouched photograph by a working documentary photographer: true optical depth of field, natural lens vignetting and slight softness at the corners, real film grain, believable dust, scuffs, cables and wear, physically plausible light and shadows, correct reflections and perspective, sharp at the focus point and nowhere too perfect. High detail, high dynamic range, no upscaling artefacts.

EDGE TO EDGE: the photograph fills the whole 4:5 canvas to every edge, with no border, frame, watermark or text.

Avoid: any sign of AI generation, CGI or 3D render look, plastic or waxy surfaces, over-smooth skin, extra or melted fingers, warped knobs, garbled or repeated patterns, impossible cables, HDR halos, oversharpening, oversaturated colour, glossy stock-photo styling, lens-flare sparkles, readable text, brand names or logos, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, catalogue-perfect arrangement, faces, people looking at the camera, blurred faces, portraits, headshots. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, signature, logo, sparkle or text in a corner, and never a photo of a printed or framed picture.
```

## 11. Speakers hanging from the mix room ceiling

- **File:** `11-speakers-hanging-from-the-mix-room-ceiling.jpg`
- **Where:** Home, service row preview (Immersive / Atmos)
- **Shape and size:** 4:5, 2400 x 3000 px or larger. Crops: floating preview 4:5.
- **People:** none

```text
Photorealistic editorial documentary photograph, 4:5 aspect ratio, 2400 x 3000 pixels or larger, high resolution, sharp, high quality.

SCENE: Small studio speakers mounted in a ring on the dark acoustic ceiling of the mix room, a high clerestory window letting in a soft beam.

COMPOSITION: Looking up at a steep angle, the ring of speakers cut off by the frame on one side, window beam crossing from the top left. Keep the main subject within the middle half of the frame, a little off centre, off-axis and asymmetric, with small real-life imperfections such as a slightly crooked object, a stray cable or uneven light. The picture is also cropped to: floating preview 4:5, so nothing important sits near the edges.

PEOPLE: none, no people or body parts in the frame.

CAMERA: Full-frame camera, 40mm lens at f/2.8, ISO 800, handheld at seated eye height.

LIGHT: Mixed light: cool daylight from a high clerestory window around 5600K across the room, small amber desk lamps around 2700K near the console, meter LEDs as tiny points. Charcoal acoustic panels, a long analogue console, cool daylight from a high clerestory window mixed with small amber desk lamps.

COLOUR AND GRADE: Muted film look like Fuji Pro 400H: soft greens and greys, low saturation, gentle contrast, fine grain.

PLACE AND MOOD: Saltline is a recording studio in a 1924 brick spice mill on Wood Street in West Oakland, California: exposed brick, old timber, steel-framed factory windows, a white tide line of salt on the walls, real analogue gear and well-used furniture. The mood is warm, quiet and a little foggy. The site around the picture is black, off-white and one International-orange accent, so keep colours restrained; any orange in the frame comes only from real lamps, tape or signage.

REALISM: Make it look like a real unretouched photograph by a working documentary photographer: true optical depth of field, natural lens vignetting and slight softness at the corners, real film grain, believable dust, scuffs, cables and wear, physically plausible light and shadows, correct reflections and perspective, sharp at the focus point and nowhere too perfect. High detail, high dynamic range, no upscaling artefacts.

EDGE TO EDGE: the photograph fills the whole 4:5 canvas to every edge, with no border, frame, watermark or text.

Avoid: any sign of AI generation, CGI or 3D render look, plastic or waxy surfaces, over-smooth skin, extra or melted fingers, warped knobs, garbled or repeated patterns, impossible cables, HDR halos, oversharpening, oversaturated colour, glossy stock-photo styling, lens-flare sparkles, readable text, brand names or logos, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, catalogue-perfect arrangement, faces, people looking at the camera, blurred faces, portraits, headshots. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, signature, logo, sparkle or text in a corner, and never a photo of a printed or framed picture.
```

## 12. Room B at four in the afternoon

- **File:** `12-room-b-at-four-in-the-afternoon.jpg`
- **Where:** The Rooms, Room B image
- **Shape and size:** 3:2, 3600 x 2400 px or larger. Crops: wide 3:2; phone 4:5 (middle 53%); marquee photo pill on rooms, about 2:1, keeps the middle half of the height.
- **People:** none

```text
Photorealistic editorial documentary photograph, 3:2 aspect ratio, 3600 x 2400 pixels or larger, high resolution, sharp, high quality.

SCENE: The full mix room: console, leather sofa at the back, acoustic panels, a big window high up, daylight and amber lamps, a jacket thrown on the sofa arm.

COMPOSITION: From the back corner behind the sofa, the console off to the right, the window at the top left, uneven light. Keep the main subject within the middle half of the frame, a little off centre, off-axis and asymmetric, with small real-life imperfections such as a slightly crooked object, a stray cable or uneven light. The picture is also cropped to: wide 3:2; phone 4:5 (middle 53%); marquee photo pill on rooms, about 2:1, keeps the middle half of the height, so nothing important sits near the edges. It also appears as a tiny pill cut from the middle band, so the subject must read clearly at a small size there.

PEOPLE: none, no people or body parts in the frame.

CAMERA: Full-frame camera, 40mm lens at f/2.8, ISO 800, handheld at seated eye height.

LIGHT: Mixed light: cool daylight from a high clerestory window around 5600K across the room, small amber desk lamps around 2700K near the console, meter LEDs as tiny points. Charcoal acoustic panels, a long analogue console, cool daylight from a high clerestory window mixed with small amber desk lamps.

COLOUR AND GRADE: Muted film look like Fuji Pro 400H: soft greens and greys, low saturation, gentle contrast, fine grain.

PLACE AND MOOD: Saltline is a recording studio in a 1924 brick spice mill on Wood Street in West Oakland, California: exposed brick, old timber, steel-framed factory windows, a white tide line of salt on the walls, real analogue gear and well-used furniture. The mood is warm, quiet and a little foggy. The site around the picture is black, off-white and one International-orange accent, so keep colours restrained; any orange in the frame comes only from real lamps, tape or signage.

REALISM: Make it look like a real unretouched photograph by a working documentary photographer: true optical depth of field, natural lens vignetting and slight softness at the corners, real film grain, believable dust, scuffs, cables and wear, physically plausible light and shadows, correct reflections and perspective, sharp at the focus point and nowhere too perfect. High detail, high dynamic range, no upscaling artefacts.

EDGE TO EDGE: the photograph fills the whole 3:2 canvas to every edge, with no border, frame, watermark or text.

Avoid: any sign of AI generation, CGI or 3D render look, plastic or waxy surfaces, over-smooth skin, extra or melted fingers, warped knobs, garbled or repeated patterns, impossible cables, HDR halos, oversharpening, oversaturated colour, glossy stock-photo styling, lens-flare sparkles, readable text, brand names or logos, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, catalogue-perfect arrangement, faces, people looking at the camera, blurred faces, portraits, headshots. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, signature, logo, sparkle or text in a corner, and never a photo of a printed or framed picture.
```

## 13. Channel strips in cold window light

- **File:** `13-channel-strips-in-cold-window-light.jpg`
- **Where:** Mixing, page header image
- **Shape and size:** 16:9, 3840 x 2160 px or larger. Crops: full width 16:9; phone 4:5 (middle 45%); 4:5 centre picture under the crossing marquees on mixing, keeps the middle 64% of the width; bands cross its middle third; marquee photo pill on mixing, about 2:1, keeps the middle half of the height.
- **People:** none

```text
Photorealistic editorial documentary photograph, 16:9 aspect ratio, 3840 x 2160 pixels or larger, high resolution, sharp, high quality.

SCENE: A dramatic close view across many console channel strips with knobs and meters, cold window light from the side, deep shadows between rows.

COMPOSITION: Low raking angle, knobs receding to the top right, focus on a strip slightly left of centre. Keep the main subject within the middle half of the frame, a little off centre, off-axis and asymmetric, with small real-life imperfections such as a slightly crooked object, a stray cable or uneven light. The picture is also cropped to: full width 16:9; phone 4:5 (middle 45%); 4:5 centre picture under the crossing marquees on mixing, keeps the middle 64% of the width; bands cross its middle third; marquee photo pill on mixing, about 2:1, keeps the middle half of the height, so nothing important sits near the edges. It also appears as a tiny pill cut from the middle band, so the subject must read clearly at a small size there.

PEOPLE: none, no people or body parts in the frame.

CAMERA: Full-frame camera, 40mm lens at f/2.8, ISO 800, handheld at seated eye height.

LIGHT: Mixed light: cool daylight from a high clerestory window around 5600K across the room, small amber desk lamps around 2700K near the console, meter LEDs as tiny points. Charcoal acoustic panels, a long analogue console, cool daylight from a high clerestory window mixed with small amber desk lamps.

COLOUR AND GRADE: Muted film look like Fuji Pro 400H: soft greens and greys, low saturation, gentle contrast, fine grain.

PLACE AND MOOD: Saltline is a recording studio in a 1924 brick spice mill on Wood Street in West Oakland, California: exposed brick, old timber, steel-framed factory windows, a white tide line of salt on the walls, real analogue gear and well-used furniture. The mood is warm, quiet and a little foggy. The site around the picture is black, off-white and one International-orange accent, so keep colours restrained; any orange in the frame comes only from real lamps, tape or signage.

REALISM: Make it look like a real unretouched photograph by a working documentary photographer: true optical depth of field, natural lens vignetting and slight softness at the corners, real film grain, believable dust, scuffs, cables and wear, physically plausible light and shadows, correct reflections and perspective, sharp at the focus point and nowhere too perfect. High detail, high dynamic range, no upscaling artefacts.

EDGE TO EDGE: the photograph fills the whole 16:9 canvas to every edge, with no border, frame, watermark or text.

Avoid: any sign of AI generation, CGI or 3D render look, plastic or waxy surfaces, over-smooth skin, extra or melted fingers, warped knobs, garbled or repeated patterns, impossible cables, HDR halos, oversharpening, oversaturated colour, glossy stock-photo styling, lens-flare sparkles, readable text, brand names or logos, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, catalogue-perfect arrangement, faces, people looking at the camera, blurred faces, portraits, headshots. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, signature, logo, sparkle or text in a corner, and never a photo of a printed or framed picture.
```

## 14. Daylight falling down the tall mix room window

- **File:** `14-daylight-falling-down-the-tall-mix-room-window.jpg`
- **Where:** Home, Recent work gallery: tall background the visitor scrolls down through, shown dithered in two tones behind the floating covers
- **Shape and size:** 9:16, 2160 x 3840 px or larger. Crops: tall 9:16 portrait, full width of the section, scrolled top to bottom while the section passes; shown as a coarse two-tone dither, so strong light and dark shapes matter more than detail.
- **People:** none

```text
Photorealistic editorial documentary photograph, 9:16 aspect ratio, 2160 x 3840 pixels or larger, high resolution, sharp, high quality.

SCENE: The tall clerestory window of Room B seen floor to ceiling: a long shaft of cold daylight falls down the charcoal acoustic panels onto the end of the console, dust in the beam, deep shadow on both sides.

COMPOSITION: Vertical frame, the light shaft runs from the top right to the lower left at a slight angle, the console corner low and off to the left. Keep the main subject within the middle half of the frame, a little off centre, off-axis and asymmetric, with small real-life imperfections such as a slightly crooked object, a stray cable or uneven light. The picture is also cropped to: tall 9:16 portrait, full width of the section, scrolled top to bottom while the section passes; shown as a coarse two-tone dither, so strong light and dark shapes matter more than detail, so nothing important sits near the edges.

PEOPLE: none, no people or body parts in the frame.

CAMERA: Full-frame camera, 40mm lens at f/2.8, ISO 800, handheld at seated eye height.

LIGHT: Mixed light: cool daylight from a high clerestory window around 5600K across the room, small amber desk lamps around 2700K near the console, meter LEDs as tiny points. Charcoal acoustic panels, a long analogue console, cool daylight from a high clerestory window mixed with small amber desk lamps.

COLOUR AND GRADE: Muted film look like Fuji Pro 400H: soft greens and greys, low saturation, gentle contrast, fine grain.

PLACE AND MOOD: Saltline is a recording studio in a 1924 brick spice mill on Wood Street in West Oakland, California: exposed brick, old timber, steel-framed factory windows, a white tide line of salt on the walls, real analogue gear and well-used furniture. The mood is warm, quiet and a little foggy. The site around the picture is black, off-white and one International-orange accent, so keep colours restrained; any orange in the frame comes only from real lamps, tape or signage.

REALISM: Make it look like a real unretouched photograph by a working documentary photographer: true optical depth of field, natural lens vignetting and slight softness at the corners, real film grain, believable dust, scuffs, cables and wear, physically plausible light and shadows, correct reflections and perspective, sharp at the focus point and nowhere too perfect. High detail, high dynamic range, no upscaling artefacts.

EDGE TO EDGE: the photograph fills the whole 9:16 canvas to every edge, with no border, frame, watermark or text.

Avoid: any sign of AI generation, CGI or 3D render look, plastic or waxy surfaces, over-smooth skin, extra or melted fingers, warped knobs, garbled or repeated patterns, impossible cables, HDR halos, oversharpening, oversaturated colour, glossy stock-photo styling, lens-flare sparkles, readable text, brand names or logos, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, catalogue-perfect arrangement, faces, people looking at the camera, blurred faces, portraits, headshots. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, signature, logo, sparkle or text in a corner, and never a photo of a printed or framed picture.
```

## 15. Hands riding a fader during a mix

- **File:** `15-hands-riding-a-fader-during-a-mix.jpg`
- **Where:** About, tall image
- **Shape and size:** 4:5, 2400 x 3000 px or larger. Crops: tall 4:5.
- **People:** yes, seen from behind or the side, no faces

```text
Photorealistic editorial documentary photograph, 4:5 aspect ratio, 2400 x 3000 pixels or larger, high resolution, sharp, high quality.

SCENE: An engineer's hands and forearms (sleeves rolled, no face, cropped at the elbow) riding two faders on the console, warm lamp light on the skin and cool light on the panel.

COMPOSITION: From slightly above and to the right, hands entering from the bottom left, fader rows on a diagonal. Keep the main subject within the middle half of the frame, a little off centre, off-axis and asymmetric, with small real-life imperfections such as a slightly crooked object, a stray cable or uneven light. The picture is also cropped to: tall 4:5, so nothing important sits near the edges.

PEOPLE: one or more people doing something natural, seen from behind, from the side at a distance or cropped at the shoulders, never facing the camera, no visible faces, relaxed real posture, real clothes with creases.

CAMERA: Full-frame camera, 40mm lens at f/2.8, ISO 800, handheld at seated eye height.

LIGHT: Mixed light: cool daylight from a high clerestory window around 5600K across the room, small amber desk lamps around 2700K near the console, meter LEDs as tiny points. Charcoal acoustic panels, a long analogue console, cool daylight from a high clerestory window mixed with small amber desk lamps.

COLOUR AND GRADE: Muted film look like Fuji Pro 400H: soft greens and greys, low saturation, gentle contrast, fine grain.

PLACE AND MOOD: Saltline is a recording studio in a 1924 brick spice mill on Wood Street in West Oakland, California: exposed brick, old timber, steel-framed factory windows, a white tide line of salt on the walls, real analogue gear and well-used furniture. The mood is warm, quiet and a little foggy. The site around the picture is black, off-white and one International-orange accent, so keep colours restrained; any orange in the frame comes only from real lamps, tape or signage.

REALISM: Make it look like a real unretouched photograph by a working documentary photographer: true optical depth of field, natural lens vignetting and slight softness at the corners, real film grain, believable dust, scuffs, cables and wear, physically plausible light and shadows, correct reflections and perspective, sharp at the focus point and nowhere too perfect. High detail, high dynamic range, no upscaling artefacts.

EDGE TO EDGE: the photograph fills the whole 4:5 canvas to every edge, with no border, frame, watermark or text.

Avoid: any sign of AI generation, CGI or 3D render look, plastic or waxy surfaces, over-smooth skin, extra or melted fingers, warped knobs, garbled or repeated patterns, impossible cables, HDR halos, oversharpening, oversaturated colour, glossy stock-photo styling, lens-flare sparkles, readable text, brand names or logos, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, catalogue-perfect arrangement, faces, people looking at the camera, blurred faces, portraits, headshots. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, signature, logo, sparkle or text in a corner, and never a photo of a printed or framed picture.
```

## 16. Session notes on the console bridge

- **File:** `16-session-notes-on-the-console-bridge.jpg`
- **Where:** Mixing, square image
- **Shape and size:** 1:1, 3000 x 3000 px or larger. Crops: square 1:1; marquee photo pill on mixing, about 2:1, keeps the middle half of the height.
- **People:** none

```text
Photorealistic editorial documentary photograph, 1:1 aspect ratio, 3000 x 3000 pixels or larger, high resolution, sharp, high quality.

SCENE: Hand-written mix notes on yellow paper, a pencil and a cold coffee resting on the meter bridge of the console, illegible scribbles, daylight.

COMPOSITION: Top-down but skewed 15 degrees, paper overlapping the edge of the console, pencil crossing it unevenly. Keep the main subject within the middle half of the frame, a little off centre, off-axis and asymmetric, with small real-life imperfections such as a slightly crooked object, a stray cable or uneven light. The picture is also cropped to: square 1:1; marquee photo pill on mixing, about 2:1, keeps the middle half of the height, so nothing important sits near the edges. It also appears as a tiny pill cut from the middle band, so the subject must read clearly at a small size there.

PEOPLE: none, no people or body parts in the frame.

CAMERA: Full-frame camera, 40mm lens at f/2.8, ISO 800, handheld at seated eye height.

LIGHT: Mixed light: cool daylight from a high clerestory window around 5600K across the room, small amber desk lamps around 2700K near the console, meter LEDs as tiny points. Charcoal acoustic panels, a long analogue console, cool daylight from a high clerestory window mixed with small amber desk lamps.

COLOUR AND GRADE: Muted film look like Fuji Pro 400H: soft greens and greys, low saturation, gentle contrast, fine grain.

PLACE AND MOOD: Saltline is a recording studio in a 1924 brick spice mill on Wood Street in West Oakland, California: exposed brick, old timber, steel-framed factory windows, a white tide line of salt on the walls, real analogue gear and well-used furniture. The mood is warm, quiet and a little foggy. The site around the picture is black, off-white and one International-orange accent, so keep colours restrained; any orange in the frame comes only from real lamps, tape or signage.

REALISM: Make it look like a real unretouched photograph by a working documentary photographer: true optical depth of field, natural lens vignetting and slight softness at the corners, real film grain, believable dust, scuffs, cables and wear, physically plausible light and shadows, correct reflections and perspective, sharp at the focus point and nowhere too perfect. High detail, high dynamic range, no upscaling artefacts.

EDGE TO EDGE: the photograph fills the whole 1:1 canvas to every edge, with no border, frame, watermark or text.

Avoid: any sign of AI generation, CGI or 3D render look, plastic or waxy surfaces, over-smooth skin, extra or melted fingers, warped knobs, garbled or repeated patterns, impossible cables, HDR halos, oversharpening, oversaturated colour, glossy stock-photo styling, lens-flare sparkles, readable text, brand names or logos, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, catalogue-perfect arrangement, faces, people looking at the camera, blurred faces, portraits, headshots. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, signature, logo, sparkle or text in a corner, and never a photo of a printed or framed picture.
```

## 17. Two engineers at the console, seen from behind

- **File:** `17-two-engineers-at-the-console-seen-from-behind.jpg`
- **Where:** Team, wide image
- **Shape and size:** 3:2, 3600 x 2400 px or larger. Crops: wide 3:2; phone 4:5 (middle 53%).
- **People:** yes, seen from behind or the side, no faces

```text
Photorealistic editorial documentary photograph, 3:2 aspect ratio, 3600 x 2400 pixels or larger, high resolution, sharp, high quality.

SCENE: Two people seen from behind sitting at the long console, one leaning back with arms crossed, one pointing at a screen, silhouetted against the speakers, no faces visible.

COMPOSITION: From the back of the room at standing height, the pair left of centre and not evenly spaced, console stretching right. Keep the main subject within the middle half of the frame, a little off centre, off-axis and asymmetric, with small real-life imperfections such as a slightly crooked object, a stray cable or uneven light. The picture is also cropped to: wide 3:2; phone 4:5 (middle 53%), so nothing important sits near the edges.

PEOPLE: one or more people doing something natural, seen from behind, from the side at a distance or cropped at the shoulders, never facing the camera, no visible faces, relaxed real posture, real clothes with creases.

CAMERA: Full-frame camera, 40mm lens at f/2.8, ISO 800, handheld at seated eye height.

LIGHT: Mixed light: cool daylight from a high clerestory window around 5600K across the room, small amber desk lamps around 2700K near the console, meter LEDs as tiny points. Charcoal acoustic panels, a long analogue console, cool daylight from a high clerestory window mixed with small amber desk lamps.

COLOUR AND GRADE: Muted film look like Fuji Pro 400H: soft greens and greys, low saturation, gentle contrast, fine grain.

PLACE AND MOOD: Saltline is a recording studio in a 1924 brick spice mill on Wood Street in West Oakland, California: exposed brick, old timber, steel-framed factory windows, a white tide line of salt on the walls, real analogue gear and well-used furniture. The mood is warm, quiet and a little foggy. The site around the picture is black, off-white and one International-orange accent, so keep colours restrained; any orange in the frame comes only from real lamps, tape or signage.

REALISM: Make it look like a real unretouched photograph by a working documentary photographer: true optical depth of field, natural lens vignetting and slight softness at the corners, real film grain, believable dust, scuffs, cables and wear, physically plausible light and shadows, correct reflections and perspective, sharp at the focus point and nowhere too perfect. High detail, high dynamic range, no upscaling artefacts.

EDGE TO EDGE: the photograph fills the whole 3:2 canvas to every edge, with no border, frame, watermark or text.

Avoid: any sign of AI generation, CGI or 3D render look, plastic or waxy surfaces, over-smooth skin, extra or melted fingers, warped knobs, garbled or repeated patterns, impossible cables, HDR halos, oversharpening, oversaturated colour, glossy stock-photo styling, lens-flare sparkles, readable text, brand names or logos, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, catalogue-perfect arrangement, faces, people looking at the camera, blurred faces, portraits, headshots. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, signature, logo, sparkle or text in a corner, and never a photo of a printed or framed picture.
```

# Batch 4: Room C, the mastering suite (photos 18 to 22)

Pale oak, white plaster, soft north light, very few objects. Calm and bright, with one deep shadow somewhere in each frame.

## 18. The calm of the mastering suite

- **File:** `18-the-calm-of-the-mastering-suite.jpg`
- **Where:** Home, rooms accordion panel (Room C)
- **Shape and size:** 3:4, 2400 x 3200 px or larger. Crops: tall panel 3:4; collapsed sliver 1:4 (middle 30%); 4:5 centre picture under the crossing marquees on home, keeps the middle 64% of the width; bands cross its middle third; marquee photo pill on home, about 2:1, keeps the middle half of the height; marquee photo pill on mastering, about 2:1, keeps the middle half of the height.
- **People:** none

```text
Photorealistic editorial documentary photograph, 3:4 aspect ratio, 2400 x 3200 pixels or larger, high resolution, sharp, high quality.

SCENE: A minimal mastering room: pale oak desk, two tall floor-standing monitors, white plaster walls, a single rack of equipment, soft north light.

COMPOSITION: Off-axis from the left, one monitor close and cropped, the other further away, desk crossing at an angle. Keep the main subject within the middle half of the frame, a little off centre, off-axis and asymmetric, with small real-life imperfections such as a slightly crooked object, a stray cable or uneven light. The picture is also cropped to: tall panel 3:4; collapsed sliver 1:4 (middle 30%); 4:5 centre picture under the crossing marquees on home, keeps the middle 64% of the width; bands cross its middle third; marquee photo pill on home, about 2:1, keeps the middle half of the height; marquee photo pill on mastering, about 2:1, keeps the middle half of the height, so nothing important sits near the edges. It also appears as a tiny pill cut from the middle band, so the subject must read clearly at a small size there.

PEOPLE: none, no people or body parts in the frame.

CAMERA: Full-frame camera, 50mm lens at f/2.8, ISO 400, on a tripod, level horizon, slightly off-axis viewpoint.

LIGHT: Soft north window light, bright and even, with one deep shadow somewhere in the frame for depth. Pale oak, white plaster, soft north light, very few objects. Calm and bright, with one deep shadow somewhere in each frame.

COLOUR AND GRADE: Kodak Portra 160 look: clean whites with a hint of warmth, pale oak tones, low contrast, very fine grain.

PLACE AND MOOD: Saltline is a recording studio in a 1924 brick spice mill on Wood Street in West Oakland, California: exposed brick, old timber, steel-framed factory windows, a white tide line of salt on the walls, real analogue gear and well-used furniture. The mood is warm, quiet and a little foggy. The site around the picture is black, off-white and one International-orange accent, so keep colours restrained; any orange in the frame comes only from real lamps, tape or signage.

REALISM: Make it look like a real unretouched photograph by a working documentary photographer: true optical depth of field, natural lens vignetting and slight softness at the corners, real film grain, believable dust, scuffs, cables and wear, physically plausible light and shadows, correct reflections and perspective, sharp at the focus point and nowhere too perfect. High detail, high dynamic range, no upscaling artefacts.

EDGE TO EDGE: the photograph fills the whole 3:4 canvas to every edge, with no border, frame, watermark or text.

Avoid: any sign of AI generation, CGI or 3D render look, plastic or waxy surfaces, over-smooth skin, extra or melted fingers, warped knobs, garbled or repeated patterns, impossible cables, HDR halos, oversharpening, oversaturated colour, glossy stock-photo styling, lens-flare sparkles, readable text, brand names or logos, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, catalogue-perfect arrangement, faces, people looking at the camera, blurred faces, portraits, headshots. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, signature, logo, sparkle or text in a corner, and never a photo of a printed or framed picture.
```

## 19. A stepped knob on a mastering EQ

- **File:** `19-a-stepped-knob-on-a-mastering-eq.jpg`
- **Where:** Home, service row preview (Mastering)
- **Shape and size:** 4:5, 2400 x 3000 px or larger. Crops: floating preview 4:5; marquee photo pill on gear, about 2:1, keeps the middle half of the height; marquee photo pill on home, about 2:1, keeps the middle half of the height.
- **People:** none

```text
Photorealistic editorial documentary photograph, 4:5 aspect ratio, 2400 x 3000 pixels or larger, high resolution, sharp, high quality.

SCENE: A close-up of large stepped knobs on a mastering equaliser faceplate, engraved numbers, soft daylight, one deep shadow.

COMPOSITION: Angled from below-right, the nearest knob slightly off-centre, the rest falling out of focus. Keep the main subject within the middle half of the frame, a little off centre, off-axis and asymmetric, with small real-life imperfections such as a slightly crooked object, a stray cable or uneven light. The picture is also cropped to: floating preview 4:5; marquee photo pill on gear, about 2:1, keeps the middle half of the height; marquee photo pill on home, about 2:1, keeps the middle half of the height, so nothing important sits near the edges. It also appears as a tiny pill cut from the middle band, so the subject must read clearly at a small size there.

PEOPLE: none, no people or body parts in the frame.

CAMERA: Full-frame camera, 50mm lens at f/2.8, ISO 400, on a tripod, level horizon, slightly off-axis viewpoint.

LIGHT: Soft north window light, bright and even, with one deep shadow somewhere in the frame for depth. Pale oak, white plaster, soft north light, very few objects. Calm and bright, with one deep shadow somewhere in each frame.

COLOUR AND GRADE: Kodak Portra 160 look: clean whites with a hint of warmth, pale oak tones, low contrast, very fine grain.

PLACE AND MOOD: Saltline is a recording studio in a 1924 brick spice mill on Wood Street in West Oakland, California: exposed brick, old timber, steel-framed factory windows, a white tide line of salt on the walls, real analogue gear and well-used furniture. The mood is warm, quiet and a little foggy. The site around the picture is black, off-white and one International-orange accent, so keep colours restrained; any orange in the frame comes only from real lamps, tape or signage.

REALISM: Make it look like a real unretouched photograph by a working documentary photographer: true optical depth of field, natural lens vignetting and slight softness at the corners, real film grain, believable dust, scuffs, cables and wear, physically plausible light and shadows, correct reflections and perspective, sharp at the focus point and nowhere too perfect. High detail, high dynamic range, no upscaling artefacts.

EDGE TO EDGE: the photograph fills the whole 4:5 canvas to every edge, with no border, frame, watermark or text.

Avoid: any sign of AI generation, CGI or 3D render look, plastic or waxy surfaces, over-smooth skin, extra or melted fingers, warped knobs, garbled or repeated patterns, impossible cables, HDR halos, oversharpening, oversaturated colour, glossy stock-photo styling, lens-flare sparkles, readable text, brand names or logos, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, catalogue-perfect arrangement, faces, people looking at the camera, blurred faces, portraits, headshots. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, signature, logo, sparkle or text in a corner, and never a photo of a printed or framed picture.
```

## 20. Room C with the blinds half open

- **File:** `20-room-c-with-the-blinds-half-open.jpg`
- **Where:** The Rooms, Room C image
- **Shape and size:** 3:2, 3600 x 2400 px or larger. Crops: wide 3:2; phone 4:5 (middle 53%); marquee photo pill on rooms, about 2:1, keeps the middle half of the height.
- **People:** none

```text
Photorealistic editorial documentary photograph, 3:2 aspect ratio, 3600 x 2400 pixels or larger, high resolution, sharp, high quality.

SCENE: The full mastering suite with blinds half open throwing striped light across the oak floor and desk, tall monitors, a single chair turned slightly away.

COMPOSITION: From the doorway at an angle, stripes of light running diagonally, chair off-centre left. Keep the main subject within the middle half of the frame, a little off centre, off-axis and asymmetric, with small real-life imperfections such as a slightly crooked object, a stray cable or uneven light. The picture is also cropped to: wide 3:2; phone 4:5 (middle 53%); marquee photo pill on rooms, about 2:1, keeps the middle half of the height, so nothing important sits near the edges. It also appears as a tiny pill cut from the middle band, so the subject must read clearly at a small size there.

PEOPLE: none, no people or body parts in the frame.

CAMERA: Full-frame camera, 50mm lens at f/2.8, ISO 400, on a tripod, level horizon, slightly off-axis viewpoint.

LIGHT: Soft north window light, bright and even, with one deep shadow somewhere in the frame for depth. Pale oak, white plaster, soft north light, very few objects. Calm and bright, with one deep shadow somewhere in each frame.

COLOUR AND GRADE: Kodak Portra 160 look: clean whites with a hint of warmth, pale oak tones, low contrast, very fine grain.

PLACE AND MOOD: Saltline is a recording studio in a 1924 brick spice mill on Wood Street in West Oakland, California: exposed brick, old timber, steel-framed factory windows, a white tide line of salt on the walls, real analogue gear and well-used furniture. The mood is warm, quiet and a little foggy. The site around the picture is black, off-white and one International-orange accent, so keep colours restrained; any orange in the frame comes only from real lamps, tape or signage.

REALISM: Make it look like a real unretouched photograph by a working documentary photographer: true optical depth of field, natural lens vignetting and slight softness at the corners, real film grain, believable dust, scuffs, cables and wear, physically plausible light and shadows, correct reflections and perspective, sharp at the focus point and nowhere too perfect. High detail, high dynamic range, no upscaling artefacts.

EDGE TO EDGE: the photograph fills the whole 3:2 canvas to every edge, with no border, frame, watermark or text.

Avoid: any sign of AI generation, CGI or 3D render look, plastic or waxy surfaces, over-smooth skin, extra or melted fingers, warped knobs, garbled or repeated patterns, impossible cables, HDR halos, oversharpening, oversaturated colour, glossy stock-photo styling, lens-flare sparkles, readable text, brand names or logos, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, catalogue-perfect arrangement, faces, people looking at the camera, blurred faces, portraits, headshots. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, signature, logo, sparkle or text in a corner, and never a photo of a printed or framed picture.
```

## 21. The vinyl cutting lathe mid-cut

- **File:** `21-the-vinyl-cutting-lathe-mid-cut.jpg`
- **Where:** Mastering, wide image
- **Shape and size:** 3:2, 3600 x 2400 px or larger. Crops: wide 3:2; phone 4:5 (middle 53%); marquee photo pill on editing, about 2:1, keeps the middle half of the height; 4:5 centre picture under the crossing marquees on mastering, keeps the middle 64% of the width; bands cross its middle third; marquee photo pill on mastering, about 2:1, keeps the middle half of the height.
- **People:** none

```text
Photorealistic editorial documentary photograph, 3:2 aspect ratio, 3600 x 2400 pixels or larger, high resolution, sharp, high quality.

SCENE: A vintage vinyl cutting lathe with a lacquer disc on the platter, microscope arm and cutting head lowered, a thin curl of swarf, bright north light.

COMPOSITION: Three-quarter from the right, the platter slightly left, microscope arm crossing the frame diagonally. Keep the main subject within the middle half of the frame, a little off centre, off-axis and asymmetric, with small real-life imperfections such as a slightly crooked object, a stray cable or uneven light. The picture is also cropped to: wide 3:2; phone 4:5 (middle 53%); marquee photo pill on editing, about 2:1, keeps the middle half of the height; 4:5 centre picture under the crossing marquees on mastering, keeps the middle 64% of the width; bands cross its middle third; marquee photo pill on mastering, about 2:1, keeps the middle half of the height, so nothing important sits near the edges. It also appears as a tiny pill cut from the middle band, so the subject must read clearly at a small size there.

PEOPLE: none, no people or body parts in the frame.

CAMERA: Full-frame camera, 50mm lens at f/2.8, ISO 400, on a tripod, level horizon, slightly off-axis viewpoint.

LIGHT: Soft north window light, bright and even, with one deep shadow somewhere in the frame for depth. Pale oak, white plaster, soft north light, very few objects. Calm and bright, with one deep shadow somewhere in each frame.

COLOUR AND GRADE: Kodak Portra 160 look: clean whites with a hint of warmth, pale oak tones, low contrast, very fine grain.

PLACE AND MOOD: Saltline is a recording studio in a 1924 brick spice mill on Wood Street in West Oakland, California: exposed brick, old timber, steel-framed factory windows, a white tide line of salt on the walls, real analogue gear and well-used furniture. The mood is warm, quiet and a little foggy. The site around the picture is black, off-white and one International-orange accent, so keep colours restrained; any orange in the frame comes only from real lamps, tape or signage.

REALISM: Make it look like a real unretouched photograph by a working documentary photographer: true optical depth of field, natural lens vignetting and slight softness at the corners, real film grain, believable dust, scuffs, cables and wear, physically plausible light and shadows, correct reflections and perspective, sharp at the focus point and nowhere too perfect. High detail, high dynamic range, no upscaling artefacts.

EDGE TO EDGE: the photograph fills the whole 3:2 canvas to every edge, with no border, frame, watermark or text.

Avoid: any sign of AI generation, CGI or 3D render look, plastic or waxy surfaces, over-smooth skin, extra or melted fingers, warped knobs, garbled or repeated patterns, impossible cables, HDR halos, oversharpening, oversaturated colour, glossy stock-photo styling, lens-flare sparkles, readable text, brand names or logos, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, catalogue-perfect arrangement, faces, people looking at the camera, blurred faces, portraits, headshots. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, signature, logo, sparkle or text in a corner, and never a photo of a printed or framed picture.
```

## 22. One monitor at dusk

- **File:** `22-one-monitor-at-dusk.jpg`
- **Where:** Mastering, tall image
- **Shape and size:** 4:5, 2400 x 3000 px or larger. Crops: tall 4:5; marquee photo pill on mastering, about 2:1, keeps the middle half of the height.
- **People:** none

```text
Photorealistic editorial documentary photograph, 4:5 aspect ratio, 2400 x 3000 pixels or larger, high resolution, sharp, high quality.

SCENE: A single tall floor-standing studio monitor in the mastering room at dusk, the last light on its cabinet edge, wall in soft shadow.

COMPOSITION: The monitor slightly left of centre, shot from a low angle so it leans a little, empty wall on the right. Keep the main subject within the middle half of the frame, a little off centre, off-axis and asymmetric, with small real-life imperfections such as a slightly crooked object, a stray cable or uneven light. The picture is also cropped to: tall 4:5; marquee photo pill on mastering, about 2:1, keeps the middle half of the height, so nothing important sits near the edges. It also appears as a tiny pill cut from the middle band, so the subject must read clearly at a small size there.

PEOPLE: none, no people or body parts in the frame.

CAMERA: Full-frame camera, 50mm lens at f/2.8, ISO 400, on a tripod, level horizon, slightly off-axis viewpoint.

LIGHT: Soft north window light, bright and even, with one deep shadow somewhere in the frame for depth. Pale oak, white plaster, soft north light, very few objects. Calm and bright, with one deep shadow somewhere in each frame.

COLOUR AND GRADE: Kodak Portra 160 look: clean whites with a hint of warmth, pale oak tones, low contrast, very fine grain.

PLACE AND MOOD: Saltline is a recording studio in a 1924 brick spice mill on Wood Street in West Oakland, California: exposed brick, old timber, steel-framed factory windows, a white tide line of salt on the walls, real analogue gear and well-used furniture. The mood is warm, quiet and a little foggy. The site around the picture is black, off-white and one International-orange accent, so keep colours restrained; any orange in the frame comes only from real lamps, tape or signage.

REALISM: Make it look like a real unretouched photograph by a working documentary photographer: true optical depth of field, natural lens vignetting and slight softness at the corners, real film grain, believable dust, scuffs, cables and wear, physically plausible light and shadows, correct reflections and perspective, sharp at the focus point and nowhere too perfect. High detail, high dynamic range, no upscaling artefacts.

EDGE TO EDGE: the photograph fills the whole 4:5 canvas to every edge, with no border, frame, watermark or text.

Avoid: any sign of AI generation, CGI or 3D render look, plastic or waxy surfaces, over-smooth skin, extra or melted fingers, warped knobs, garbled or repeated patterns, impossible cables, HDR halos, oversharpening, oversaturated colour, glossy stock-photo styling, lens-flare sparkles, readable text, brand names or logos, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, catalogue-perfect arrangement, faces, people looking at the camera, blurred faces, portraits, headshots. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, signature, logo, sparkle or text in a corner, and never a photo of a printed or framed picture.
```

# Batch 5: The vocal booth and editing pods at night (photos 23 to 30)

Small rooms after dark: grey felt walls, desk lamps, screen glow, a little orange from a single bulb. Same night, same lamps.

## 23. The vocal booth door ajar at night

- **File:** `23-the-vocal-booth-door-ajar-at-night.jpg`
- **Where:** Home, rooms accordion panel (The Annex)
- **Shape and size:** 3:4, 2400 x 3200 px or larger. Crops: tall panel 3:4; collapsed sliver 1:4 (middle 30%); marquee photo pill on booking, about 2:1, keeps the middle half of the height; marquee photo pill on vocal-tuning, about 2:1, keeps the middle half of the height.
- **People:** none

```text
Photorealistic editorial documentary photograph, 3:4 aspect ratio, 2400 x 3200 pixels or larger, high resolution, sharp, high quality.

SCENE: A small vocal booth seen through a heavy door left ajar, grey felt walls, a condenser microphone with a pop filter, a single bare orange bulb.

COMPOSITION: Through the gap of the door from the left, the mic slightly right of centre, door edge filling the left third. Keep the main subject within the middle half of the frame, a little off centre, off-axis and asymmetric, with small real-life imperfections such as a slightly crooked object, a stray cable or uneven light. The picture is also cropped to: tall panel 3:4; collapsed sliver 1:4 (middle 30%); marquee photo pill on booking, about 2:1, keeps the middle half of the height; marquee photo pill on vocal-tuning, about 2:1, keeps the middle half of the height, so nothing important sits near the edges. It also appears as a tiny pill cut from the middle band, so the subject must read clearly at a small size there.

PEOPLE: none, no people or body parts in the frame.

CAMERA: Full-frame camera, 35mm lens at f/1.4, ISO 3200, handheld, close and quiet.

LIGHT: After dark, lit only by desk lamps, a single bare orange bulb and screen glow, everything else falling into near black. Small rooms after dark: grey felt walls, desk lamps, screen glow, a little orange from a single bulb. Same night, same lamps.

COLOUR AND GRADE: Tungsten film look like Cinestill 800T, used with restraint: teal-grey shadows, warm practicals, small natural halation, visible grain.

PLACE AND MOOD: Saltline is a recording studio in a 1924 brick spice mill on Wood Street in West Oakland, California: exposed brick, old timber, steel-framed factory windows, a white tide line of salt on the walls, real analogue gear and well-used furniture. The mood is warm, quiet and a little foggy. The site around the picture is black, off-white and one International-orange accent, so keep colours restrained; any orange in the frame comes only from real lamps, tape or signage.

REALISM: Make it look like a real unretouched photograph by a working documentary photographer: true optical depth of field, natural lens vignetting and slight softness at the corners, real film grain, believable dust, scuffs, cables and wear, physically plausible light and shadows, correct reflections and perspective, sharp at the focus point and nowhere too perfect. High detail, high dynamic range, no upscaling artefacts.

EDGE TO EDGE: the photograph fills the whole 3:4 canvas to every edge, with no border, frame, watermark or text.

Avoid: any sign of AI generation, CGI or 3D render look, plastic or waxy surfaces, over-smooth skin, extra or melted fingers, warped knobs, garbled or repeated patterns, impossible cables, HDR halos, oversharpening, oversaturated colour, glossy stock-photo styling, lens-flare sparkles, readable text, brand names or logos, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, catalogue-perfect arrangement, faces, people looking at the camera, blurred faces, portraits, headshots. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, signature, logo, sparkle or text in a corner, and never a photo of a printed or framed picture.
```

## 24. A condenser mic in the booth

- **File:** `24-a-condenser-mic-in-the-booth.jpg`
- **Where:** Home, service row preview (Vocal tuning)
- **Shape and size:** 4:5, 2400 x 3000 px or larger. Crops: floating preview 4:5; marquee photo pill on home, about 2:1, keeps the middle half of the height; marquee photo pill on vocal-tuning, about 2:1, keeps the middle half of the height.
- **People:** none

```text
Photorealistic editorial documentary photograph, 4:5 aspect ratio, 2400 x 3000 pixels or larger, high resolution, sharp, high quality.

SCENE: A large-diaphragm condenser microphone in a shock mount, close, against grey felt, warm bulb light glinting off the grille.

COMPOSITION: Tilted three-quarter view from below, mic slightly left, felt wall falling into darkness on the right. Keep the main subject within the middle half of the frame, a little off centre, off-axis and asymmetric, with small real-life imperfections such as a slightly crooked object, a stray cable or uneven light. The picture is also cropped to: floating preview 4:5; marquee photo pill on home, about 2:1, keeps the middle half of the height; marquee photo pill on vocal-tuning, about 2:1, keeps the middle half of the height, so nothing important sits near the edges. It also appears as a tiny pill cut from the middle band, so the subject must read clearly at a small size there.

PEOPLE: none, no people or body parts in the frame.

CAMERA: Full-frame camera, 35mm lens at f/1.4, ISO 3200, handheld, close and quiet.

LIGHT: After dark, lit only by desk lamps, a single bare orange bulb and screen glow, everything else falling into near black. Small rooms after dark: grey felt walls, desk lamps, screen glow, a little orange from a single bulb. Same night, same lamps.

COLOUR AND GRADE: Tungsten film look like Cinestill 800T, used with restraint: teal-grey shadows, warm practicals, small natural halation, visible grain.

PLACE AND MOOD: Saltline is a recording studio in a 1924 brick spice mill on Wood Street in West Oakland, California: exposed brick, old timber, steel-framed factory windows, a white tide line of salt on the walls, real analogue gear and well-used furniture. The mood is warm, quiet and a little foggy. The site around the picture is black, off-white and one International-orange accent, so keep colours restrained; any orange in the frame comes only from real lamps, tape or signage.

REALISM: Make it look like a real unretouched photograph by a working documentary photographer: true optical depth of field, natural lens vignetting and slight softness at the corners, real film grain, believable dust, scuffs, cables and wear, physically plausible light and shadows, correct reflections and perspective, sharp at the focus point and nowhere too perfect. High detail, high dynamic range, no upscaling artefacts.

EDGE TO EDGE: the photograph fills the whole 4:5 canvas to every edge, with no border, frame, watermark or text.

Avoid: any sign of AI generation, CGI or 3D render look, plastic or waxy surfaces, over-smooth skin, extra or melted fingers, warped knobs, garbled or repeated patterns, impossible cables, HDR halos, oversharpening, oversaturated colour, glossy stock-photo styling, lens-flare sparkles, readable text, brand names or logos, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, catalogue-perfect arrangement, faces, people looking at the camera, blurred faces, portraits, headshots. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, signature, logo, sparkle or text in a corner, and never a photo of a printed or framed picture.
```

## 25. A waveform glowing on a screen in the dark

- **File:** `25-a-waveform-glowing-on-a-screen-in-the-dark.jpg`
- **Where:** Home, service row preview (Editing & restoration)
- **Shape and size:** 4:5, 2400 x 3000 px or larger. Crops: floating preview 4:5; marquee photo pill on editing, about 2:1, keeps the middle half of the height; marquee photo pill on pricing, about 2:1, keeps the middle half of the height.
- **People:** none

```text
Photorealistic editorial documentary photograph, 4:5 aspect ratio, 2400 x 3000 pixels or larger, high resolution, sharp, high quality.

SCENE: A monitor in a dark editing pod showing a bright audio waveform and spectrogram (no readable text), keyboard and headphones lit by the screen glow.

COMPOSITION: From the side at a steep angle, screen off-centre right, headphones half off the desk edge. Keep the main subject within the middle half of the frame, a little off centre, off-axis and asymmetric, with small real-life imperfections such as a slightly crooked object, a stray cable or uneven light. The picture is also cropped to: floating preview 4:5; marquee photo pill on editing, about 2:1, keeps the middle half of the height; marquee photo pill on pricing, about 2:1, keeps the middle half of the height, so nothing important sits near the edges. It also appears as a tiny pill cut from the middle band, so the subject must read clearly at a small size there.

PEOPLE: none, no people or body parts in the frame.

CAMERA: Full-frame camera, 35mm lens at f/1.4, ISO 3200, handheld, close and quiet.

LIGHT: After dark, lit only by desk lamps, a single bare orange bulb and screen glow, everything else falling into near black. Small rooms after dark: grey felt walls, desk lamps, screen glow, a little orange from a single bulb. Same night, same lamps.

COLOUR AND GRADE: Tungsten film look like Cinestill 800T, used with restraint: teal-grey shadows, warm practicals, small natural halation, visible grain.

PLACE AND MOOD: Saltline is a recording studio in a 1924 brick spice mill on Wood Street in West Oakland, California: exposed brick, old timber, steel-framed factory windows, a white tide line of salt on the walls, real analogue gear and well-used furniture. The mood is warm, quiet and a little foggy. The site around the picture is black, off-white and one International-orange accent, so keep colours restrained; any orange in the frame comes only from real lamps, tape or signage.

REALISM: Make it look like a real unretouched photograph by a working documentary photographer: true optical depth of field, natural lens vignetting and slight softness at the corners, real film grain, believable dust, scuffs, cables and wear, physically plausible light and shadows, correct reflections and perspective, sharp at the focus point and nowhere too perfect. High detail, high dynamic range, no upscaling artefacts.

EDGE TO EDGE: the photograph fills the whole 4:5 canvas to every edge, with no border, frame, watermark or text.

Avoid: any sign of AI generation, CGI or 3D render look, plastic or waxy surfaces, over-smooth skin, extra or melted fingers, warped knobs, garbled or repeated patterns, impossible cables, HDR halos, oversharpening, oversaturated colour, glossy stock-photo styling, lens-flare sparkles, readable text, brand names or logos, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, catalogue-perfect arrangement, faces, people looking at the camera, blurred faces, portraits, headshots. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, signature, logo, sparkle or text in a corner, and never a photo of a printed or framed picture.
```

## 26. The annex corridor between booths

- **File:** `26-the-annex-corridor-between-booths.jpg`
- **Where:** The Rooms, Annex image
- **Shape and size:** 3:2, 3600 x 2400 px or larger. Crops: wide 3:2; phone 4:5 (middle 53%).
- **People:** none

```text
Photorealistic editorial documentary photograph, 3:2 aspect ratio, 3600 x 2400 pixels or larger, high resolution, sharp, high quality.

SCENE: A narrow corridor with two booth doors with small windows glowing, felt panels, cables along the floor, a single orange bulb at the far end.

COMPOSITION: Angled down the corridor from one side, doors at uneven distances, the bulb right of centre. Keep the main subject within the middle half of the frame, a little off centre, off-axis and asymmetric, with small real-life imperfections such as a slightly crooked object, a stray cable or uneven light. The picture is also cropped to: wide 3:2; phone 4:5 (middle 53%), so nothing important sits near the edges.

PEOPLE: none, no people or body parts in the frame.

CAMERA: Full-frame camera, 35mm lens at f/1.4, ISO 3200, handheld, close and quiet.

LIGHT: After dark, lit only by desk lamps, a single bare orange bulb and screen glow, everything else falling into near black. Small rooms after dark: grey felt walls, desk lamps, screen glow, a little orange from a single bulb. Same night, same lamps.

COLOUR AND GRADE: Tungsten film look like Cinestill 800T, used with restraint: teal-grey shadows, warm practicals, small natural halation, visible grain.

PLACE AND MOOD: Saltline is a recording studio in a 1924 brick spice mill on Wood Street in West Oakland, California: exposed brick, old timber, steel-framed factory windows, a white tide line of salt on the walls, real analogue gear and well-used furniture. The mood is warm, quiet and a little foggy. The site around the picture is black, off-white and one International-orange accent, so keep colours restrained; any orange in the frame comes only from real lamps, tape or signage.

REALISM: Make it look like a real unretouched photograph by a working documentary photographer: true optical depth of field, natural lens vignetting and slight softness at the corners, real film grain, believable dust, scuffs, cables and wear, physically plausible light and shadows, correct reflections and perspective, sharp at the focus point and nowhere too perfect. High detail, high dynamic range, no upscaling artefacts.

EDGE TO EDGE: the photograph fills the whole 3:2 canvas to every edge, with no border, frame, watermark or text.

Avoid: any sign of AI generation, CGI or 3D render look, plastic or waxy surfaces, over-smooth skin, extra or melted fingers, warped knobs, garbled or repeated patterns, impossible cables, HDR halos, oversharpening, oversaturated colour, glossy stock-photo styling, lens-flare sparkles, readable text, brand names or logos, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, catalogue-perfect arrangement, faces, people looking at the camera, blurred faces, portraits, headshots. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, signature, logo, sparkle or text in a corner, and never a photo of a printed or framed picture.
```

## 27. A singer in headphones, from behind

- **File:** `27-a-singer-in-headphones-from-behind.jpg`
- **Where:** Vocal Tuning, tall image
- **Shape and size:** 4:5, 2400 x 3000 px or larger. Crops: tall 4:5.
- **People:** yes, seen from behind or the side, no faces

```text
Photorealistic editorial documentary photograph, 4:5 aspect ratio, 2400 x 3000 pixels or larger, high resolution, sharp, high quality.

SCENE: A singer seen from behind wearing studio headphones, standing at a microphone in the felt booth, one hand raised slightly, warm bulb above.

COMPOSITION: From behind and to the right, the singer cropped at the shoulders on the left side, mic and pop filter right of centre. Keep the main subject within the middle half of the frame, a little off centre, off-axis and asymmetric, with small real-life imperfections such as a slightly crooked object, a stray cable or uneven light. The picture is also cropped to: tall 4:5, so nothing important sits near the edges.

PEOPLE: one or more people doing something natural, seen from behind, from the side at a distance or cropped at the shoulders, never facing the camera, no visible faces, relaxed real posture, real clothes with creases.

CAMERA: Full-frame camera, 35mm lens at f/1.4, ISO 3200, handheld, close and quiet.

LIGHT: After dark, lit only by desk lamps, a single bare orange bulb and screen glow, everything else falling into near black. Small rooms after dark: grey felt walls, desk lamps, screen glow, a little orange from a single bulb. Same night, same lamps.

COLOUR AND GRADE: Tungsten film look like Cinestill 800T, used with restraint: teal-grey shadows, warm practicals, small natural halation, visible grain.

PLACE AND MOOD: Saltline is a recording studio in a 1924 brick spice mill on Wood Street in West Oakland, California: exposed brick, old timber, steel-framed factory windows, a white tide line of salt on the walls, real analogue gear and well-used furniture. The mood is warm, quiet and a little foggy. The site around the picture is black, off-white and one International-orange accent, so keep colours restrained; any orange in the frame comes only from real lamps, tape or signage.

REALISM: Make it look like a real unretouched photograph by a working documentary photographer: true optical depth of field, natural lens vignetting and slight softness at the corners, real film grain, believable dust, scuffs, cables and wear, physically plausible light and shadows, correct reflections and perspective, sharp at the focus point and nowhere too perfect. High detail, high dynamic range, no upscaling artefacts.

EDGE TO EDGE: the photograph fills the whole 4:5 canvas to every edge, with no border, frame, watermark or text.

Avoid: any sign of AI generation, CGI or 3D render look, plastic or waxy surfaces, over-smooth skin, extra or melted fingers, warped knobs, garbled or repeated patterns, impossible cables, HDR halos, oversharpening, oversaturated colour, glossy stock-photo styling, lens-flare sparkles, readable text, brand names or logos, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, catalogue-perfect arrangement, faces, people looking at the camera, blurred faces, portraits, headshots. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, signature, logo, sparkle or text in a corner, and never a photo of a printed or framed picture.
```

## 28. Light through a pop filter

- **File:** `28-light-through-a-pop-filter.jpg`
- **Where:** Vocal Tuning, wide image
- **Shape and size:** 3:2, 3600 x 2400 px or larger. Crops: wide 3:2; phone 4:5 (middle 53%); 4:5 centre picture under the crossing marquees on vocal-tuning, keeps the middle 64% of the width; bands cross its middle third; marquee photo pill on vocal-tuning, about 2:1, keeps the middle half of the height.
- **People:** none

```text
Photorealistic editorial documentary photograph, 3:2 aspect ratio, 3600 x 2400 pixels or larger, high resolution, sharp, high quality.

SCENE: Macro through the mesh of a pop filter toward the microphone grille, warm bulb light making a soft circular glow, felt texture behind.

COMPOSITION: Pop filter ring cutting across the frame off-axis, mic grille slightly right, deep falloff. Keep the main subject within the middle half of the frame, a little off centre, off-axis and asymmetric, with small real-life imperfections such as a slightly crooked object, a stray cable or uneven light. The picture is also cropped to: wide 3:2; phone 4:5 (middle 53%); 4:5 centre picture under the crossing marquees on vocal-tuning, keeps the middle 64% of the width; bands cross its middle third; marquee photo pill on vocal-tuning, about 2:1, keeps the middle half of the height, so nothing important sits near the edges. It also appears as a tiny pill cut from the middle band, so the subject must read clearly at a small size there.

PEOPLE: none, no people or body parts in the frame.

CAMERA: Full-frame camera, 35mm lens at f/1.4, ISO 3200, handheld, close and quiet.

LIGHT: After dark, lit only by desk lamps, a single bare orange bulb and screen glow, everything else falling into near black. Small rooms after dark: grey felt walls, desk lamps, screen glow, a little orange from a single bulb. Same night, same lamps.

COLOUR AND GRADE: Tungsten film look like Cinestill 800T, used with restraint: teal-grey shadows, warm practicals, small natural halation, visible grain.

PLACE AND MOOD: Saltline is a recording studio in a 1924 brick spice mill on Wood Street in West Oakland, California: exposed brick, old timber, steel-framed factory windows, a white tide line of salt on the walls, real analogue gear and well-used furniture. The mood is warm, quiet and a little foggy. The site around the picture is black, off-white and one International-orange accent, so keep colours restrained; any orange in the frame comes only from real lamps, tape or signage.

REALISM: Make it look like a real unretouched photograph by a working documentary photographer: true optical depth of field, natural lens vignetting and slight softness at the corners, real film grain, believable dust, scuffs, cables and wear, physically plausible light and shadows, correct reflections and perspective, sharp at the focus point and nowhere too perfect. High detail, high dynamic range, no upscaling artefacts.

EDGE TO EDGE: the photograph fills the whole 3:2 canvas to every edge, with no border, frame, watermark or text.

Avoid: any sign of AI generation, CGI or 3D render look, plastic or waxy surfaces, over-smooth skin, extra or melted fingers, warped knobs, garbled or repeated patterns, impossible cables, HDR halos, oversharpening, oversaturated colour, glossy stock-photo styling, lens-flare sparkles, readable text, brand names or logos, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, catalogue-perfect arrangement, faces, people looking at the camera, blurred faces, portraits, headshots. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, signature, logo, sparkle or text in a corner, and never a photo of a printed or framed picture.
```

## 29. An editor working late, seen from behind

- **File:** `29-an-editor-working-late-seen-from-behind.jpg`
- **Where:** Editing & Restoration, wide image
- **Shape and size:** 3:2, 3600 x 2400 px or larger. Crops: wide 3:2; phone 4:5 (middle 53%).
- **People:** yes, seen from behind or the side, no faces

```text
Photorealistic editorial documentary photograph, 3:2 aspect ratio, 3600 x 2400 pixels or larger, high resolution, sharp, high quality.

SCENE: An audio editor seen from behind in a dark pod, headphones on, leaning toward two screens of waveforms (no readable text), a desk lamp pooled on notes.

COMPOSITION: Over the shoulder from behind-right, the editor's back filling the right third, screens left of centre. Keep the main subject within the middle half of the frame, a little off centre, off-axis and asymmetric, with small real-life imperfections such as a slightly crooked object, a stray cable or uneven light. The picture is also cropped to: wide 3:2; phone 4:5 (middle 53%), so nothing important sits near the edges.

PEOPLE: one or more people doing something natural, seen from behind, from the side at a distance or cropped at the shoulders, never facing the camera, no visible faces, relaxed real posture, real clothes with creases.

CAMERA: Full-frame camera, 35mm lens at f/1.4, ISO 3200, handheld, close and quiet.

LIGHT: After dark, lit only by desk lamps, a single bare orange bulb and screen glow, everything else falling into near black. Small rooms after dark: grey felt walls, desk lamps, screen glow, a little orange from a single bulb. Same night, same lamps.

COLOUR AND GRADE: Tungsten film look like Cinestill 800T, used with restraint: teal-grey shadows, warm practicals, small natural halation, visible grain.

PLACE AND MOOD: Saltline is a recording studio in a 1924 brick spice mill on Wood Street in West Oakland, California: exposed brick, old timber, steel-framed factory windows, a white tide line of salt on the walls, real analogue gear and well-used furniture. The mood is warm, quiet and a little foggy. The site around the picture is black, off-white and one International-orange accent, so keep colours restrained; any orange in the frame comes only from real lamps, tape or signage.

REALISM: Make it look like a real unretouched photograph by a working documentary photographer: true optical depth of field, natural lens vignetting and slight softness at the corners, real film grain, believable dust, scuffs, cables and wear, physically plausible light and shadows, correct reflections and perspective, sharp at the focus point and nowhere too perfect. High detail, high dynamic range, no upscaling artefacts.

EDGE TO EDGE: the photograph fills the whole 3:2 canvas to every edge, with no border, frame, watermark or text.

Avoid: any sign of AI generation, CGI or 3D render look, plastic or waxy surfaces, over-smooth skin, extra or melted fingers, warped knobs, garbled or repeated patterns, impossible cables, HDR halos, oversharpening, oversaturated colour, glossy stock-photo styling, lens-flare sparkles, readable text, brand names or logos, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, catalogue-perfect arrangement, faces, people looking at the camera, blurred faces, portraits, headshots. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, signature, logo, sparkle or text in a corner, and never a photo of a printed or framed picture.
```

## 30. A box of old cassettes waiting for restoration

- **File:** `30-a-box-of-old-cassettes-waiting-for-restoration.jpg`
- **Where:** Editing & Restoration, square image
- **Shape and size:** 1:1, 3000 x 3000 px or larger. Crops: square 1:1; 4:5 centre picture under the crossing marquees on editing, keeps the middle 64% of the width; bands cross its middle third; marquee photo pill on editing, about 2:1, keeps the middle half of the height; marquee photo pill on faq, about 2:1, keeps the middle half of the height.
- **People:** none

```text
Photorealistic editorial documentary photograph, 1:1 aspect ratio, 3000 x 3000 pixels or larger, high resolution, sharp, high quality.

SCENE: A cardboard box of old cassette tapes and a few reel boxes with faded hand-written labels (illegible), under a desk lamp in the editing pod.

COMPOSITION: From above at an angle, tapes spilling unevenly toward the bottom left, lamp light falling from the right. Keep the main subject within the middle half of the frame, a little off centre, off-axis and asymmetric, with small real-life imperfections such as a slightly crooked object, a stray cable or uneven light. The picture is also cropped to: square 1:1; 4:5 centre picture under the crossing marquees on editing, keeps the middle 64% of the width; bands cross its middle third; marquee photo pill on editing, about 2:1, keeps the middle half of the height; marquee photo pill on faq, about 2:1, keeps the middle half of the height, so nothing important sits near the edges. It also appears as a tiny pill cut from the middle band, so the subject must read clearly at a small size there.

PEOPLE: none, no people or body parts in the frame.

CAMERA: Full-frame camera, 35mm lens at f/1.4, ISO 3200, handheld, close and quiet.

LIGHT: After dark, lit only by desk lamps, a single bare orange bulb and screen glow, everything else falling into near black. Small rooms after dark: grey felt walls, desk lamps, screen glow, a little orange from a single bulb. Same night, same lamps.

COLOUR AND GRADE: Tungsten film look like Cinestill 800T, used with restraint: teal-grey shadows, warm practicals, small natural halation, visible grain.

PLACE AND MOOD: Saltline is a recording studio in a 1924 brick spice mill on Wood Street in West Oakland, California: exposed brick, old timber, steel-framed factory windows, a white tide line of salt on the walls, real analogue gear and well-used furniture. The mood is warm, quiet and a little foggy. The site around the picture is black, off-white and one International-orange accent, so keep colours restrained; any orange in the frame comes only from real lamps, tape or signage.

REALISM: Make it look like a real unretouched photograph by a working documentary photographer: true optical depth of field, natural lens vignetting and slight softness at the corners, real film grain, believable dust, scuffs, cables and wear, physically plausible light and shadows, correct reflections and perspective, sharp at the focus point and nowhere too perfect. High detail, high dynamic range, no upscaling artefacts.

EDGE TO EDGE: the photograph fills the whole 1:1 canvas to every edge, with no border, frame, watermark or text.

Avoid: any sign of AI generation, CGI or 3D render look, plastic or waxy surfaces, over-smooth skin, extra or melted fingers, warped knobs, garbled or repeated patterns, impossible cables, HDR halos, oversharpening, oversaturated colour, glossy stock-photo styling, lens-flare sparkles, readable text, brand names or logos, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, catalogue-perfect arrangement, faces, people looking at the camera, blurred faces, portraits, headshots. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, signature, logo, sparkle or text in a corner, and never a photo of a printed or framed picture.
```

# Batch 6: Gear and the workbench (photos 31 to 33)

Close, tactile macro shots with hard raking light from one side and dark falloff. Same bench lamp colour throughout.

## 31. Inside the microphone locker

- **File:** `31-inside-the-microphone-locker.jpg`
- **Where:** Gear, wide image
- **Shape and size:** 3:2, 3600 x 2400 px or larger. Crops: wide 3:2; phone 4:5 (middle 53%); 4:5 centre picture under the crossing marquees on faq, keeps the middle 64% of the width; bands cross its middle third; marquee photo pill on faq, about 2:1, keeps the middle half of the height; 4:5 centre picture under the crossing marquees on gear, keeps the middle 64% of the width; bands cross its middle third; marquee photo pill on gear, about 2:1, keeps the middle half of the height.
- **People:** none

```text
Photorealistic editorial documentary photograph, 3:2 aspect ratio, 3600 x 2400 pixels or larger, high resolution, sharp, high quality.

SCENE: An open wooden cabinet holding vintage microphones on foam and in wooden boxes, one box open, hard raking light from the left.

COMPOSITION: Angled view into the cabinet, shelves on a slant, the open box slightly off-centre. Keep the main subject within the middle half of the frame, a little off centre, off-axis and asymmetric, with small real-life imperfections such as a slightly crooked object, a stray cable or uneven light. The picture is also cropped to: wide 3:2; phone 4:5 (middle 53%); 4:5 centre picture under the crossing marquees on faq, keeps the middle 64% of the width; bands cross its middle third; marquee photo pill on faq, about 2:1, keeps the middle half of the height; 4:5 centre picture under the crossing marquees on gear, keeps the middle 64% of the width; bands cross its middle third; marquee photo pill on gear, about 2:1, keeps the middle half of the height, so nothing important sits near the edges. It also appears as a tiny pill cut from the middle band, so the subject must read clearly at a small size there.

PEOPLE: none, no people or body parts in the frame.

CAMERA: 100mm macro lens at f/5.6, ISO 200, on a tripod, close focus with a shallow but believable depth of field.

LIGHT: One hard bench lamp raking across from the left at a low angle, showing every scratch, screw head and fingerprint, dark falloff on the right. Close, tactile macro shots with hard raking light from one side and dark falloff. Same bench lamp colour throughout.

COLOUR AND GRADE: Kodak Portra 400 look: true metal colours, warm lamp, rich blacks, fine grain.

PLACE AND MOOD: Saltline is a recording studio in a 1924 brick spice mill on Wood Street in West Oakland, California: exposed brick, old timber, steel-framed factory windows, a white tide line of salt on the walls, real analogue gear and well-used furniture. The mood is warm, quiet and a little foggy. The site around the picture is black, off-white and one International-orange accent, so keep colours restrained; any orange in the frame comes only from real lamps, tape or signage.

REALISM: Make it look like a real unretouched photograph by a working documentary photographer: true optical depth of field, natural lens vignetting and slight softness at the corners, real film grain, believable dust, scuffs, cables and wear, physically plausible light and shadows, correct reflections and perspective, sharp at the focus point and nowhere too perfect. High detail, high dynamic range, no upscaling artefacts.

EDGE TO EDGE: the photograph fills the whole 3:2 canvas to every edge, with no border, frame, watermark or text.

Avoid: any sign of AI generation, CGI or 3D render look, plastic or waxy surfaces, over-smooth skin, extra or melted fingers, warped knobs, garbled or repeated patterns, impossible cables, HDR halos, oversharpening, oversaturated colour, glossy stock-photo styling, lens-flare sparkles, readable text, brand names or logos, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, catalogue-perfect arrangement, faces, people looking at the camera, blurred faces, portraits, headshots. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, signature, logo, sparkle or text in a corner, and never a photo of a printed or framed picture.
```

## 32. Patch bay and outboard rack

- **File:** `32-patch-bay-and-outboard-rack.jpg`
- **Where:** Gear, tall image
- **Shape and size:** 4:5, 2400 x 3000 px or larger. Crops: tall 4:5; marquee photo pill on gear, about 2:1, keeps the middle half of the height; marquee photo pill on team, about 2:1, keeps the middle half of the height.
- **People:** none

```text
Photorealistic editorial documentary photograph, 4:5 aspect ratio, 2400 x 3000 pixels or larger, high resolution, sharp, high quality.

SCENE: A dense rack of vintage outboard compressors and a patch bay with a few hanging cables, warm VU glow, hard side light.

COMPOSITION: Close and angled from the right, cables drooping unevenly across the left half. Keep the main subject within the middle half of the frame, a little off centre, off-axis and asymmetric, with small real-life imperfections such as a slightly crooked object, a stray cable or uneven light. The picture is also cropped to: tall 4:5; marquee photo pill on gear, about 2:1, keeps the middle half of the height; marquee photo pill on team, about 2:1, keeps the middle half of the height, so nothing important sits near the edges. It also appears as a tiny pill cut from the middle band, so the subject must read clearly at a small size there.

PEOPLE: none, no people or body parts in the frame.

CAMERA: 100mm macro lens at f/5.6, ISO 200, on a tripod, close focus with a shallow but believable depth of field.

LIGHT: One hard bench lamp raking across from the left at a low angle, showing every scratch, screw head and fingerprint, dark falloff on the right. Close, tactile macro shots with hard raking light from one side and dark falloff. Same bench lamp colour throughout.

COLOUR AND GRADE: Kodak Portra 400 look: true metal colours, warm lamp, rich blacks, fine grain.

PLACE AND MOOD: Saltline is a recording studio in a 1924 brick spice mill on Wood Street in West Oakland, California: exposed brick, old timber, steel-framed factory windows, a white tide line of salt on the walls, real analogue gear and well-used furniture. The mood is warm, quiet and a little foggy. The site around the picture is black, off-white and one International-orange accent, so keep colours restrained; any orange in the frame comes only from real lamps, tape or signage.

REALISM: Make it look like a real unretouched photograph by a working documentary photographer: true optical depth of field, natural lens vignetting and slight softness at the corners, real film grain, believable dust, scuffs, cables and wear, physically plausible light and shadows, correct reflections and perspective, sharp at the focus point and nowhere too perfect. High detail, high dynamic range, no upscaling artefacts.

EDGE TO EDGE: the photograph fills the whole 4:5 canvas to every edge, with no border, frame, watermark or text.

Avoid: any sign of AI generation, CGI or 3D render look, plastic or waxy surfaces, over-smooth skin, extra or melted fingers, warped knobs, garbled or repeated patterns, impossible cables, HDR halos, oversharpening, oversaturated colour, glossy stock-photo styling, lens-flare sparkles, readable text, brand names or logos, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, catalogue-perfect arrangement, faces, people looking at the camera, blurred faces, portraits, headshots. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, signature, logo, sparkle or text in a corner, and never a photo of a printed or framed picture.
```

## 33. The tech bench mid-repair

- **File:** `33-the-tech-bench-mid-repair.jpg`
- **Where:** Team, square image
- **Shape and size:** 1:1, 3000 x 3000 px or larger. Crops: square 1:1; 4:5 centre picture under the crossing marquees on team, keeps the middle 64% of the width; bands cross its middle third; marquee photo pill on team, about 2:1, keeps the middle half of the height.
- **People:** none

```text
Photorealistic editorial documentary photograph, 1:1 aspect ratio, 3000 x 3000 pixels or larger, high resolution, sharp, high quality.

SCENE: A workbench with an opened vintage compressor showing tubes and wiring, soldering iron in its stand, little drawers of parts, a magnifier lamp.

COMPOSITION: Top-down skewed view, the open unit slightly left, tools scattered at uneven angles. Keep the main subject within the middle half of the frame, a little off centre, off-axis and asymmetric, with small real-life imperfections such as a slightly crooked object, a stray cable or uneven light. The picture is also cropped to: square 1:1; 4:5 centre picture under the crossing marquees on team, keeps the middle 64% of the width; bands cross its middle third; marquee photo pill on team, about 2:1, keeps the middle half of the height, so nothing important sits near the edges. It also appears as a tiny pill cut from the middle band, so the subject must read clearly at a small size there.

PEOPLE: none, no people or body parts in the frame.

CAMERA: 100mm macro lens at f/5.6, ISO 200, on a tripod, close focus with a shallow but believable depth of field.

LIGHT: One hard bench lamp raking across from the left at a low angle, showing every scratch, screw head and fingerprint, dark falloff on the right. Close, tactile macro shots with hard raking light from one side and dark falloff. Same bench lamp colour throughout.

COLOUR AND GRADE: Kodak Portra 400 look: true metal colours, warm lamp, rich blacks, fine grain.

PLACE AND MOOD: Saltline is a recording studio in a 1924 brick spice mill on Wood Street in West Oakland, California: exposed brick, old timber, steel-framed factory windows, a white tide line of salt on the walls, real analogue gear and well-used furniture. The mood is warm, quiet and a little foggy. The site around the picture is black, off-white and one International-orange accent, so keep colours restrained; any orange in the frame comes only from real lamps, tape or signage.

REALISM: Make it look like a real unretouched photograph by a working documentary photographer: true optical depth of field, natural lens vignetting and slight softness at the corners, real film grain, believable dust, scuffs, cables and wear, physically plausible light and shadows, correct reflections and perspective, sharp at the focus point and nowhere too perfect. High detail, high dynamic range, no upscaling artefacts.

EDGE TO EDGE: the photograph fills the whole 1:1 canvas to every edge, with no border, frame, watermark or text.

Avoid: any sign of AI generation, CGI or 3D render look, plastic or waxy surfaces, over-smooth skin, extra or melted fingers, warped knobs, garbled or repeated patterns, impossible cables, HDR halos, oversharpening, oversaturated colour, glossy stock-photo styling, lens-flare sparkles, readable text, brand names or logos, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, catalogue-perfect arrangement, faces, people looking at the camera, blurred faces, portraits, headshots. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, signature, logo, sparkle or text in a corner, and never a photo of a printed or framed picture.
```

# Batch 7: Life at the mill, late afternoon (photos 34 to 37)

Kitchen, lounge and tracking days. Low gold afternoon sun through tall factory windows, dust in the light.

## 34. The mill kitchen in late sun

- **File:** `34-the-mill-kitchen-in-late-sun.jpg`
- **Where:** About, wide image
- **Shape and size:** 3:2, 3600 x 2400 px or larger. Crops: wide 3:2; phone 4:5 (middle 53%); 4:5 centre picture under the crossing marquees on about, keeps the middle 64% of the width; bands cross its middle third; marquee photo pill on about, about 2:1, keeps the middle half of the height.
- **People:** none

```text
Photorealistic editorial documentary photograph, 3:2 aspect ratio, 3600 x 2400 pixels or larger, high resolution, sharp, high quality.

SCENE: A studio kitchen in an old factory: long wooden table, mismatched chairs, a record player on the counter, coffee press, gold late-afternoon light through tall steel windows.

COMPOSITION: From one end of the table at an angle, chairs pushed out unevenly, sun stripes across the table. Keep the main subject within the middle half of the frame, a little off centre, off-axis and asymmetric, with small real-life imperfections such as a slightly crooked object, a stray cable or uneven light. The picture is also cropped to: wide 3:2; phone 4:5 (middle 53%); 4:5 centre picture under the crossing marquees on about, keeps the middle 64% of the width; bands cross its middle third; marquee photo pill on about, about 2:1, keeps the middle half of the height, so nothing important sits near the edges. It also appears as a tiny pill cut from the middle band, so the subject must read clearly at a small size there.

PEOPLE: none, no people or body parts in the frame.

CAMERA: Full-frame camera, 35mm lens at f/2.8, ISO 640, handheld, unposed documentary framing.

LIGHT: Low gold late-afternoon sun through tall multi-pane factory windows, long shadows, dust drifting in the light beams. Kitchen, lounge and tracking days. Low gold afternoon sun through tall factory windows, dust in the light.

COLOUR AND GRADE: Kodak Portra 400 look: warm golden highlights, soft shadows, natural skin and wood tones, fine grain.

PLACE AND MOOD: Saltline is a recording studio in a 1924 brick spice mill on Wood Street in West Oakland, California: exposed brick, old timber, steel-framed factory windows, a white tide line of salt on the walls, real analogue gear and well-used furniture. The mood is warm, quiet and a little foggy. The site around the picture is black, off-white and one International-orange accent, so keep colours restrained; any orange in the frame comes only from real lamps, tape or signage.

REALISM: Make it look like a real unretouched photograph by a working documentary photographer: true optical depth of field, natural lens vignetting and slight softness at the corners, real film grain, believable dust, scuffs, cables and wear, physically plausible light and shadows, correct reflections and perspective, sharp at the focus point and nowhere too perfect. High detail, high dynamic range, no upscaling artefacts.

EDGE TO EDGE: the photograph fills the whole 3:2 canvas to every edge, with no border, frame, watermark or text.

Avoid: any sign of AI generation, CGI or 3D render look, plastic or waxy surfaces, over-smooth skin, extra or melted fingers, warped knobs, garbled or repeated patterns, impossible cables, HDR halos, oversharpening, oversaturated colour, glossy stock-photo styling, lens-flare sparkles, readable text, brand names or logos, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, catalogue-perfect arrangement, faces, people looking at the camera, blurred faces, portraits, headshots. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, signature, logo, sparkle or text in a corner, and never a photo of a printed or framed picture.
```

## 35. A break on the lounge sofa

- **File:** `35-a-break-on-the-lounge-sofa.jpg`
- **Where:** Pricing, wide image
- **Shape and size:** 21:9, 5040 x 2160 px or larger. Crops: wide strip 21:9; phone 4:5 (middle 40%).
- **People:** yes, seen from behind or the side, no faces

```text
Photorealistic editorial documentary photograph, 21:9 aspect ratio, 5040 x 2160 pixels or larger, high resolution, sharp, high quality.

SCENE: Two musicians on a worn leather sofa in the lounge, seen from behind and the side at a distance, one tuning a guitar, one holding a mug, gold light, no faces visible.

COMPOSITION: Wide from behind the sofa at an angle, the pair right of centre and not evenly spaced, a plant cutting into the left edge. Keep the main subject within the middle half of the frame, a little off centre, off-axis and asymmetric, with small real-life imperfections such as a slightly crooked object, a stray cable or uneven light. The picture is also cropped to: wide strip 21:9; phone 4:5 (middle 40%), so nothing important sits near the edges.

PEOPLE: one or more people doing something natural, seen from behind, from the side at a distance or cropped at the shoulders, never facing the camera, no visible faces, relaxed real posture, real clothes with creases.

CAMERA: Full-frame camera, 35mm lens at f/2.8, ISO 640, handheld, unposed documentary framing.

LIGHT: Low gold late-afternoon sun through tall multi-pane factory windows, long shadows, dust drifting in the light beams. Kitchen, lounge and tracking days. Low gold afternoon sun through tall factory windows, dust in the light.

COLOUR AND GRADE: Kodak Portra 400 look: warm golden highlights, soft shadows, natural skin and wood tones, fine grain.

PLACE AND MOOD: Saltline is a recording studio in a 1924 brick spice mill on Wood Street in West Oakland, California: exposed brick, old timber, steel-framed factory windows, a white tide line of salt on the walls, real analogue gear and well-used furniture. The mood is warm, quiet and a little foggy. The site around the picture is black, off-white and one International-orange accent, so keep colours restrained; any orange in the frame comes only from real lamps, tape or signage.

REALISM: Make it look like a real unretouched photograph by a working documentary photographer: true optical depth of field, natural lens vignetting and slight softness at the corners, real film grain, believable dust, scuffs, cables and wear, physically plausible light and shadows, correct reflections and perspective, sharp at the focus point and nowhere too perfect. High detail, high dynamic range, no upscaling artefacts.

EDGE TO EDGE: the photograph fills the whole 21:9 canvas to every edge, with no border, frame, watermark or text.

Avoid: any sign of AI generation, CGI or 3D render look, plastic or waxy surfaces, over-smooth skin, extra or melted fingers, warped knobs, garbled or repeated patterns, impossible cables, HDR halos, oversharpening, oversaturated colour, glossy stock-photo styling, lens-flare sparkles, readable text, brand names or logos, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, catalogue-perfect arrangement, faces, people looking at the camera, blurred faces, portraits, headshots. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, signature, logo, sparkle or text in a corner, and never a photo of a printed or framed picture.
```

## 36. Test pressings on the kitchen table

- **File:** `36-test-pressings-on-the-kitchen-table.jpg`
- **Where:** Case Study, wide header image
- **Shape and size:** 16:9, 3840 x 2160 px or larger. Crops: full width 16:9; phone 4:5 (middle 45%); 4:5 centre picture under the crossing marquees on works/saltwater-hymns, keeps the middle 64% of the width; bands cross its middle third; marquee photo pill on works/saltwater-hymns, about 2:1, keeps the middle half of the height.
- **People:** none

```text
Photorealistic editorial documentary photograph, 16:9 aspect ratio, 3840 x 2160 pixels or larger, high resolution, sharp, high quality.

SCENE: Several black vinyl test pressings in plain white sleeves fanned unevenly across a wooden table in gold afternoon light, one record half out of its sleeve.

COMPOSITION: Low angle along the table, records overlapping at different angles, the half-out record slightly left. Keep the main subject within the middle half of the frame, a little off centre, off-axis and asymmetric, with small real-life imperfections such as a slightly crooked object, a stray cable or uneven light. The picture is also cropped to: full width 16:9; phone 4:5 (middle 45%); 4:5 centre picture under the crossing marquees on works/saltwater-hymns, keeps the middle 64% of the width; bands cross its middle third; marquee photo pill on works/saltwater-hymns, about 2:1, keeps the middle half of the height, so nothing important sits near the edges. It also appears as a tiny pill cut from the middle band, so the subject must read clearly at a small size there.

PEOPLE: none, no people or body parts in the frame.

CAMERA: Full-frame camera, 35mm lens at f/2.8, ISO 640, handheld, unposed documentary framing.

LIGHT: Low gold late-afternoon sun through tall multi-pane factory windows, long shadows, dust drifting in the light beams. Kitchen, lounge and tracking days. Low gold afternoon sun through tall factory windows, dust in the light.

COLOUR AND GRADE: Kodak Portra 400 look: warm golden highlights, soft shadows, natural skin and wood tones, fine grain.

PLACE AND MOOD: Saltline is a recording studio in a 1924 brick spice mill on Wood Street in West Oakland, California: exposed brick, old timber, steel-framed factory windows, a white tide line of salt on the walls, real analogue gear and well-used furniture. The mood is warm, quiet and a little foggy. The site around the picture is black, off-white and one International-orange accent, so keep colours restrained; any orange in the frame comes only from real lamps, tape or signage.

REALISM: Make it look like a real unretouched photograph by a working documentary photographer: true optical depth of field, natural lens vignetting and slight softness at the corners, real film grain, believable dust, scuffs, cables and wear, physically plausible light and shadows, correct reflections and perspective, sharp at the focus point and nowhere too perfect. High detail, high dynamic range, no upscaling artefacts.

EDGE TO EDGE: the photograph fills the whole 16:9 canvas to every edge, with no border, frame, watermark or text.

Avoid: any sign of AI generation, CGI or 3D render look, plastic or waxy surfaces, over-smooth skin, extra or melted fingers, warped knobs, garbled or repeated patterns, impossible cables, HDR halos, oversharpening, oversaturated colour, glossy stock-photo styling, lens-flare sparkles, readable text, brand names or logos, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, catalogue-perfect arrangement, faces, people looking at the camera, blurred faces, portraits, headshots. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, signature, logo, sparkle or text in a corner, and never a photo of a printed or framed picture.
```

## 37. Tracking guitar by the big window

- **File:** `37-tracking-guitar-by-the-big-window.jpg`
- **Where:** Case Study, tall image
- **Shape and size:** 4:5, 2400 x 3000 px or larger. Crops: tall 4:5.
- **People:** yes, seen from behind or the side, no faces

```text
Photorealistic editorial documentary photograph, 4:5 aspect ratio, 2400 x 3000 pixels or larger, high resolution, sharp, high quality.

SCENE: A guitarist seen from behind sitting on a stool by a tall factory window playing an acoustic guitar into a microphone, dusty gold light.

COMPOSITION: From behind-left at a distance, the player right of centre, window frame cutting diagonally. Keep the main subject within the middle half of the frame, a little off centre, off-axis and asymmetric, with small real-life imperfections such as a slightly crooked object, a stray cable or uneven light. The picture is also cropped to: tall 4:5, so nothing important sits near the edges.

PEOPLE: one or more people doing something natural, seen from behind, from the side at a distance or cropped at the shoulders, never facing the camera, no visible faces, relaxed real posture, real clothes with creases.

CAMERA: Full-frame camera, 35mm lens at f/2.8, ISO 640, handheld, unposed documentary framing.

LIGHT: Low gold late-afternoon sun through tall multi-pane factory windows, long shadows, dust drifting in the light beams. Kitchen, lounge and tracking days. Low gold afternoon sun through tall factory windows, dust in the light.

COLOUR AND GRADE: Kodak Portra 400 look: warm golden highlights, soft shadows, natural skin and wood tones, fine grain.

PLACE AND MOOD: Saltline is a recording studio in a 1924 brick spice mill on Wood Street in West Oakland, California: exposed brick, old timber, steel-framed factory windows, a white tide line of salt on the walls, real analogue gear and well-used furniture. The mood is warm, quiet and a little foggy. The site around the picture is black, off-white and one International-orange accent, so keep colours restrained; any orange in the frame comes only from real lamps, tape or signage.

REALISM: Make it look like a real unretouched photograph by a working documentary photographer: true optical depth of field, natural lens vignetting and slight softness at the corners, real film grain, believable dust, scuffs, cables and wear, physically plausible light and shadows, correct reflections and perspective, sharp at the focus point and nowhere too perfect. High detail, high dynamic range, no upscaling artefacts.

EDGE TO EDGE: the photograph fills the whole 4:5 canvas to every edge, with no border, frame, watermark or text.

Avoid: any sign of AI generation, CGI or 3D render look, plastic or waxy surfaces, over-smooth skin, extra or melted fingers, warped knobs, garbled or repeated patterns, impossible cables, HDR halos, oversharpening, oversaturated colour, glossy stock-photo styling, lens-flare sparkles, readable text, brand names or logos, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, catalogue-perfect arrangement, faces, people looking at the camera, blurred faces, portraits, headshots. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, signature, logo, sparkle or text in a corner, and never a photo of a printed or framed picture.
```

# Batch 8: The mill's past (photos 38 to 40)

Faded, slightly warm colour like a 2010-era photo print scan, soft contrast. Same building before and during renovation, plus the first garage.

## 38. The empty spice mill floor in 2011

- **File:** `38-the-empty-spice-mill-floor-in-2011.jpg`
- **Where:** Story, wide image (2011)
- **Shape and size:** 3:2, 3600 x 2400 px or larger. Crops: wide 3:2; phone 4:5 (middle 53%); marquee photo pill on booking, about 2:1, keeps the middle half of the height; marquee photo pill on story, about 2:1, keeps the middle half of the height.
- **People:** none

```text
Photorealistic editorial documentary photograph, 3:2 aspect ratio, 3600 x 2400 pixels or larger, high resolution, sharp, high quality.

SCENE: The vast empty ground floor of an abandoned brick spice mill: timber columns, puddles, old sacks, light shafts from broken windows, faded warm colour like a scanned 2010-era print.

COMPOSITION: Wide from a corner, columns receding at an angle, light shafts falling off-centre right. Keep the main subject within the middle half of the frame, a little off centre, off-axis and asymmetric, with small real-life imperfections such as a slightly crooked object, a stray cable or uneven light. The picture is also cropped to: wide 3:2; phone 4:5 (middle 53%); marquee photo pill on booking, about 2:1, keeps the middle half of the height; marquee photo pill on story, about 2:1, keeps the middle half of the height, so nothing important sits near the edges. It also appears as a tiny pill cut from the middle band, so the subject must read clearly at a small size there.

PEOPLE: none, no people or body parts in the frame.

CAMERA: A 2010-era compact camera or 35mm point-and-shoot, slightly soft lens, on-camera framing.

LIGHT: Plain daylight or a weak on-camera flash, nothing styled. Faded, slightly warm colour like a 2010-era photo print scan, soft contrast. Same building before and during renovation, plus the first garage.

COLOUR AND GRADE: A scanned colour print from around 2010: faded, slightly warm colour, lifted blacks, soft contrast, faint print texture and dust specks.

PLACE AND MOOD: Saltline is a recording studio in a 1924 brick spice mill on Wood Street in West Oakland, California: exposed brick, old timber, steel-framed factory windows, a white tide line of salt on the walls, real analogue gear and well-used furniture. The mood is warm, quiet and a little foggy. The site around the picture is black, off-white and one International-orange accent, so keep colours restrained; any orange in the frame comes only from real lamps, tape or signage.

REALISM: Make it look like a real unretouched photograph by a working documentary photographer: true optical depth of field, natural lens vignetting and slight softness at the corners, real film grain, believable dust, scuffs, cables and wear, physically plausible light and shadows, correct reflections and perspective, sharp at the focus point and nowhere too perfect. High detail, high dynamic range, no upscaling artefacts.

EDGE TO EDGE: the photograph fills the whole 3:2 canvas to every edge, with no border, frame, watermark or text.

Avoid: any sign of AI generation, CGI or 3D render look, plastic or waxy surfaces, over-smooth skin, extra or melted fingers, warped knobs, garbled or repeated patterns, impossible cables, HDR halos, oversharpening, oversaturated colour, glossy stock-photo styling, lens-flare sparkles, readable text, brand names or logos, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, catalogue-perfect arrangement, faces, people looking at the camera, blurred faces, portraits, headshots. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, signature, logo, sparkle or text in a corner, and never a photo of a printed or framed picture.
```

## 39. The first garage setup in Emeryville

- **File:** `39-the-first-garage-setup-in-emeryville.jpg`
- **Where:** Story, square image (2009)
- **Shape and size:** 1:1, 3000 x 3000 px or larger. Crops: square 1:1; 4:5 centre picture under the crossing marquees on story, keeps the middle 64% of the width; bands cross its middle third; marquee photo pill on story, about 2:1, keeps the middle half of the height.
- **People:** none

```text
Photorealistic editorial documentary photograph, 1:1 aspect ratio, 3000 x 3000 pixels or larger, high resolution, sharp, high quality.

SCENE: A cramped garage studio: moving blankets stapled to the walls, a small mixer on a door laid over two filing cabinets, a single microphone, a space heater, faded colour.

COMPOSITION: From the garage doorway at an angle, the makeshift desk left of centre, blankets sagging unevenly. Keep the main subject within the middle half of the frame, a little off centre, off-axis and asymmetric, with small real-life imperfections such as a slightly crooked object, a stray cable or uneven light. The picture is also cropped to: square 1:1; 4:5 centre picture under the crossing marquees on story, keeps the middle 64% of the width; bands cross its middle third; marquee photo pill on story, about 2:1, keeps the middle half of the height, so nothing important sits near the edges. It also appears as a tiny pill cut from the middle band, so the subject must read clearly at a small size there.

PEOPLE: none, no people or body parts in the frame.

CAMERA: A 2010-era compact camera or 35mm point-and-shoot, slightly soft lens, on-camera framing.

LIGHT: Plain daylight or a weak on-camera flash, nothing styled. Faded, slightly warm colour like a 2010-era photo print scan, soft contrast. Same building before and during renovation, plus the first garage.

COLOUR AND GRADE: A scanned colour print from around 2010: faded, slightly warm colour, lifted blacks, soft contrast, faint print texture and dust specks.

PLACE AND MOOD: Saltline is a recording studio in a 1924 brick spice mill on Wood Street in West Oakland, California: exposed brick, old timber, steel-framed factory windows, a white tide line of salt on the walls, real analogue gear and well-used furniture. The mood is warm, quiet and a little foggy. The site around the picture is black, off-white and one International-orange accent, so keep colours restrained; any orange in the frame comes only from real lamps, tape or signage.

REALISM: Make it look like a real unretouched photograph by a working documentary photographer: true optical depth of field, natural lens vignetting and slight softness at the corners, real film grain, believable dust, scuffs, cables and wear, physically plausible light and shadows, correct reflections and perspective, sharp at the focus point and nowhere too perfect. High detail, high dynamic range, no upscaling artefacts.

EDGE TO EDGE: the photograph fills the whole 1:1 canvas to every edge, with no border, frame, watermark or text.

Avoid: any sign of AI generation, CGI or 3D render look, plastic or waxy surfaces, over-smooth skin, extra or melted fingers, warped knobs, garbled or repeated patterns, impossible cables, HDR halos, oversharpening, oversaturated colour, glossy stock-photo styling, lens-flare sparkles, readable text, brand names or logos, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, catalogue-perfect arrangement, faces, people looking at the camera, blurred faces, portraits, headshots. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, signature, logo, sparkle or text in a corner, and never a photo of a printed or framed picture.
```

## 40. Scaffolding in the live room, 2012

- **File:** `40-scaffolding-in-the-live-room-2012.jpg`
- **Where:** Story, tall image (2012)
- **Shape and size:** 4:5, 2400 x 3000 px or larger. Crops: tall 4:5; marquee photo pill on story, about 2:1, keeps the middle half of the height.
- **People:** none

```text
Photorealistic editorial documentary photograph, 4:5 aspect ratio, 2400 x 3000 pixels or larger, high resolution, sharp, high quality.

SCENE: The future live room under renovation: scaffolding, timber trusses being restored, plastic sheeting, a work lamp, faded warm colour.

COMPOSITION: Looking up past the scaffolding at a steep angle, trusses on a diagonal, work lamp off-centre. Keep the main subject within the middle half of the frame, a little off centre, off-axis and asymmetric, with small real-life imperfections such as a slightly crooked object, a stray cable or uneven light. The picture is also cropped to: tall 4:5; marquee photo pill on story, about 2:1, keeps the middle half of the height, so nothing important sits near the edges. It also appears as a tiny pill cut from the middle band, so the subject must read clearly at a small size there.

PEOPLE: none, no people or body parts in the frame.

CAMERA: A 2010-era compact camera or 35mm point-and-shoot, slightly soft lens, on-camera framing.

LIGHT: Plain daylight or a weak on-camera flash, nothing styled. Faded, slightly warm colour like a 2010-era photo print scan, soft contrast. Same building before and during renovation, plus the first garage.

COLOUR AND GRADE: A scanned colour print from around 2010: faded, slightly warm colour, lifted blacks, soft contrast, faint print texture and dust specks.

PLACE AND MOOD: Saltline is a recording studio in a 1924 brick spice mill on Wood Street in West Oakland, California: exposed brick, old timber, steel-framed factory windows, a white tide line of salt on the walls, real analogue gear and well-used furniture. The mood is warm, quiet and a little foggy. The site around the picture is black, off-white and one International-orange accent, so keep colours restrained; any orange in the frame comes only from real lamps, tape or signage.

REALISM: Make it look like a real unretouched photograph by a working documentary photographer: true optical depth of field, natural lens vignetting and slight softness at the corners, real film grain, believable dust, scuffs, cables and wear, physically plausible light and shadows, correct reflections and perspective, sharp at the focus point and nowhere too perfect. High detail, high dynamic range, no upscaling artefacts.

EDGE TO EDGE: the photograph fills the whole 4:5 canvas to every edge, with no border, frame, watermark or text.

Avoid: any sign of AI generation, CGI or 3D render look, plastic or waxy surfaces, over-smooth skin, extra or melted fingers, warped knobs, garbled or repeated patterns, impossible cables, HDR halos, oversharpening, oversaturated colour, glossy stock-photo styling, lens-flare sparkles, readable text, brand names or logos, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, catalogue-perfect arrangement, faces, people looking at the camera, blurred faces, portraits, headshots. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, signature, logo, sparkle or text in a corner, and never a photo of a printed or framed picture.
```

# Batch 9: Record covers, night series (photos 41 to 45)

Square abstract photographs of Bay Area textures after dark. Deep blacks, one strong light source each. They must sit together as a set on one strip.

## 41. Bay water at night under a single pier light

- **File:** `41-bay-water-at-night-under-a-single-pier-light.jpg`
- **Where:** Home, Recent work wall (Wren Calloway, "Saltwater Hymns")
- **Shape and size:** 1:1, 3000 x 3000 px or larger. Crops: square 1:1 file; Recent work wall tile cropped to 3:4; Recent work wall tile on home, cropped to 1:1; marquee photo pill on works/saltwater-hymns, about 2:1, keeps the middle half of the height.
- **People:** none

```text
Photorealistic editorial documentary photograph, 1:1 aspect ratio, 3000 x 3000 pixels or larger, high resolution, sharp, high quality.

SCENE: Black bay water with one long orange reflection from a pier light, ripples breaking it into fragments.

COMPOSITION: Reflection running diagonally from the top right, most of the frame dark. Keep the main subject within the middle half of the frame, a little off centre, off-axis and asymmetric, with small real-life imperfections such as a slightly crooked object, a stray cable or uneven light. The picture is also cropped to: square 1:1 file; Recent work wall tile cropped to 3:4; Recent work wall tile on home, cropped to 1:1; marquee photo pill on works/saltwater-hymns, about 2:1, keeps the middle half of the height, so nothing important sits near the edges. It also appears as a tiny pill cut from the middle band, so the subject must read clearly at a small size there.

PEOPLE: none, no people or body parts in the frame.

CAMERA: Medium format camera, 80mm lens at f/8, ISO 100, long exposure on a tripod.

LIGHT: Night, one strong light source per frame (a sodium lamp, a window, a sign glow off frame), deep true blacks around it. Square abstract photographs of Bay Area textures after dark. Deep blacks, one strong light source each. They must sit together as a set on one strip.

COLOUR AND GRADE: Kodak Portra 800 look printed dark: deep blacks, rich but limited colour, fine grain.

PLACE AND MOOD: Saltline is a recording studio in a 1924 brick spice mill on Wood Street in West Oakland, California: exposed brick, old timber, steel-framed factory windows, a white tide line of salt on the walls, real analogue gear and well-used furniture. The mood is warm, quiet and a little foggy. The site around the picture is black, off-white and one International-orange accent, so keep colours restrained; any orange in the frame comes only from real lamps, tape or signage.

REALISM: Make it look like a real unretouched photograph by a working documentary photographer: true optical depth of field, natural lens vignetting and slight softness at the corners, real film grain, believable dust, scuffs, cables and wear, physically plausible light and shadows, correct reflections and perspective, sharp at the focus point and nowhere too perfect. High detail, high dynamic range, no upscaling artefacts.

EDGE TO EDGE: the photograph fills the whole 1:1 canvas to every edge, with no border, frame, watermark or text.

Avoid: any sign of AI generation, CGI or 3D render look, plastic or waxy surfaces, over-smooth skin, extra or melted fingers, warped knobs, garbled or repeated patterns, impossible cables, HDR halos, oversharpening, oversaturated colour, glossy stock-photo styling, lens-flare sparkles, readable text, brand names or logos, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, catalogue-perfect arrangement, faces, people looking at the camera, blurred faces, portraits, headshots. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, signature, logo, sparkle or text in a corner, and never a photo of a printed or framed picture.
```

## 42. A ferry deck rail in the dark

- **File:** `42-a-ferry-deck-rail-in-the-dark.jpg`
- **Where:** Home, Recent work wall (Ada Sol, "Night Ferry")
- **Shape and size:** 1:1, 3000 x 3000 px or larger. Crops: square 1:1 file; Recent work wall tile cropped to 1:1; Recent work wall tile on home, cropped to 3:4.
- **People:** none

```text
Photorealistic editorial documentary photograph, 1:1 aspect ratio, 3000 x 3000 pixels or larger, high resolution, sharp, high quality.

SCENE: A white-painted ferry deck rail at night, wet with spray, city lights reduced to soft bokeh behind.

COMPOSITION: The rail entering low from the left at a steep angle, bokeh clustered upper right. Keep the main subject within the middle half of the frame, a little off centre, off-axis and asymmetric, with small real-life imperfections such as a slightly crooked object, a stray cable or uneven light. The picture is also cropped to: square 1:1 file; Recent work wall tile cropped to 1:1; Recent work wall tile on home, cropped to 3:4, so nothing important sits near the edges.

PEOPLE: none, no people or body parts in the frame.

CAMERA: Medium format camera, 80mm lens at f/8, ISO 100, long exposure on a tripod.

LIGHT: Night, one strong light source per frame (a sodium lamp, a window, a sign glow off frame), deep true blacks around it. Square abstract photographs of Bay Area textures after dark. Deep blacks, one strong light source each. They must sit together as a set on one strip.

COLOUR AND GRADE: Kodak Portra 800 look printed dark: deep blacks, rich but limited colour, fine grain.

PLACE AND MOOD: Saltline is a recording studio in a 1924 brick spice mill on Wood Street in West Oakland, California: exposed brick, old timber, steel-framed factory windows, a white tide line of salt on the walls, real analogue gear and well-used furniture. The mood is warm, quiet and a little foggy. The site around the picture is black, off-white and one International-orange accent, so keep colours restrained; any orange in the frame comes only from real lamps, tape or signage.

REALISM: Make it look like a real unretouched photograph by a working documentary photographer: true optical depth of field, natural lens vignetting and slight softness at the corners, real film grain, believable dust, scuffs, cables and wear, physically plausible light and shadows, correct reflections and perspective, sharp at the focus point and nowhere too perfect. High detail, high dynamic range, no upscaling artefacts.

EDGE TO EDGE: the photograph fills the whole 1:1 canvas to every edge, with no border, frame, watermark or text.

Avoid: any sign of AI generation, CGI or 3D render look, plastic or waxy surfaces, over-smooth skin, extra or melted fingers, warped knobs, garbled or repeated patterns, impossible cables, HDR halos, oversharpening, oversaturated colour, glossy stock-photo styling, lens-flare sparkles, readable text, brand names or logos, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, catalogue-perfect arrangement, faces, people looking at the camera, blurred faces, portraits, headshots. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, signature, logo, sparkle or text in a corner, and never a photo of a printed or framed picture.
```

## 43. A neon sign blurred through a wet window

- **File:** `43-a-neon-sign-blurred-through-a-wet-window.jpg`
- **Where:** Home, Recent work wall (Nightjar Assembly, "Telegraph")
- **Shape and size:** 1:1, 3000 x 3000 px or larger. Crops: square 1:1 file; Recent work wall tile cropped to 4:5; Recent work wall tile on home, cropped to 4:5.
- **People:** none

```text
Photorealistic editorial documentary photograph, 1:1 aspect ratio, 3000 x 3000 pixels or larger, high resolution, sharp, high quality.

SCENE: A red and white neon shop sign (no readable letters) seen blurred through a rain-streaked window at night.

COMPOSITION: The glow off-centre left, rain streaks running at a slight slant. Keep the main subject within the middle half of the frame, a little off centre, off-axis and asymmetric, with small real-life imperfections such as a slightly crooked object, a stray cable or uneven light. The picture is also cropped to: square 1:1 file; Recent work wall tile cropped to 4:5; Recent work wall tile on home, cropped to 4:5, so nothing important sits near the edges.

PEOPLE: none, no people or body parts in the frame.

CAMERA: Medium format camera, 80mm lens at f/8, ISO 100, long exposure on a tripod.

LIGHT: Night, one strong light source per frame (a sodium lamp, a window, a sign glow off frame), deep true blacks around it. Square abstract photographs of Bay Area textures after dark. Deep blacks, one strong light source each. They must sit together as a set on one strip.

COLOUR AND GRADE: Kodak Portra 800 look printed dark: deep blacks, rich but limited colour, fine grain.

PLACE AND MOOD: Saltline is a recording studio in a 1924 brick spice mill on Wood Street in West Oakland, California: exposed brick, old timber, steel-framed factory windows, a white tide line of salt on the walls, real analogue gear and well-used furniture. The mood is warm, quiet and a little foggy. The site around the picture is black, off-white and one International-orange accent, so keep colours restrained; any orange in the frame comes only from real lamps, tape or signage.

REALISM: Make it look like a real unretouched photograph by a working documentary photographer: true optical depth of field, natural lens vignetting and slight softness at the corners, real film grain, believable dust, scuffs, cables and wear, physically plausible light and shadows, correct reflections and perspective, sharp at the focus point and nowhere too perfect. High detail, high dynamic range, no upscaling artefacts.

EDGE TO EDGE: the photograph fills the whole 1:1 canvas to every edge, with no border, frame, watermark or text.

Avoid: any sign of AI generation, CGI or 3D render look, plastic or waxy surfaces, over-smooth skin, extra or melted fingers, warped knobs, garbled or repeated patterns, impossible cables, HDR halos, oversharpening, oversaturated colour, glossy stock-photo styling, lens-flare sparkles, readable text, brand names or logos, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, catalogue-perfect arrangement, faces, people looking at the camera, blurred faces, portraits, headshots. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, signature, logo, sparkle or text in a corner, and never a photo of a printed or framed picture.
```

## 44. Freeway light trails under an overpass

- **File:** `44-freeway-light-trails-under-an-overpass.jpg`
- **Where:** Works, gallery (Saint Juniper, "880 Southbound")
- **Shape and size:** 1:1, 3000 x 3000 px or larger. Crops: square 1:1; Recent work wall tile on home, cropped to 5:4; 4:5 centre picture under the crossing marquees on works, keeps the middle 64% of the width; bands cross its middle third; marquee photo pill on works, about 2:1, keeps the middle half of the height.
- **People:** none

```text
Photorealistic editorial documentary photograph, 1:1 aspect ratio, 3000 x 3000 pixels or larger, high resolution, sharp, high quality.

SCENE: Long-exposure light trails of traffic under a concrete freeway overpass at night, columns in silhouette.

COMPOSITION: Trails curving from the bottom left, columns at uneven intervals, overpass edge cut by the top. Keep the main subject within the middle half of the frame, a little off centre, off-axis and asymmetric, with small real-life imperfections such as a slightly crooked object, a stray cable or uneven light. The picture is also cropped to: square 1:1; Recent work wall tile on home, cropped to 5:4; 4:5 centre picture under the crossing marquees on works, keeps the middle 64% of the width; bands cross its middle third; marquee photo pill on works, about 2:1, keeps the middle half of the height, so nothing important sits near the edges. It also appears as a tiny pill cut from the middle band, so the subject must read clearly at a small size there.

PEOPLE: none, no people or body parts in the frame.

CAMERA: Medium format camera, 80mm lens at f/8, ISO 100, long exposure on a tripod.

LIGHT: Night, one strong light source per frame (a sodium lamp, a window, a sign glow off frame), deep true blacks around it. Square abstract photographs of Bay Area textures after dark. Deep blacks, one strong light source each. They must sit together as a set on one strip.

COLOUR AND GRADE: Kodak Portra 800 look printed dark: deep blacks, rich but limited colour, fine grain.

PLACE AND MOOD: Saltline is a recording studio in a 1924 brick spice mill on Wood Street in West Oakland, California: exposed brick, old timber, steel-framed factory windows, a white tide line of salt on the walls, real analogue gear and well-used furniture. The mood is warm, quiet and a little foggy. The site around the picture is black, off-white and one International-orange accent, so keep colours restrained; any orange in the frame comes only from real lamps, tape or signage.

REALISM: Make it look like a real unretouched photograph by a working documentary photographer: true optical depth of field, natural lens vignetting and slight softness at the corners, real film grain, believable dust, scuffs, cables and wear, physically plausible light and shadows, correct reflections and perspective, sharp at the focus point and nowhere too perfect. High detail, high dynamic range, no upscaling artefacts.

EDGE TO EDGE: the photograph fills the whole 1:1 canvas to every edge, with no border, frame, watermark or text.

Avoid: any sign of AI generation, CGI or 3D render look, plastic or waxy surfaces, over-smooth skin, extra or melted fingers, warped knobs, garbled or repeated patterns, impossible cables, HDR halos, oversharpening, oversaturated colour, glossy stock-photo styling, lens-flare sparkles, readable text, brand names or logos, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, catalogue-perfect arrangement, faces, people looking at the camera, blurred faces, portraits, headshots. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, signature, logo, sparkle or text in a corner, and never a photo of a printed or framed picture.
```

## 45. A weed growing from a crack in a lit car park

- **File:** `45-a-weed-growing-from-a-crack-in-a-lit-car-park.jpg`
- **Where:** Works, gallery (Kilo Ortega, "Concrete Garden")
- **Shape and size:** 1:1, 3000 x 3000 px or larger. Crops: square 1:1; Recent work wall tile on home, cropped to 4:5.
- **People:** none

```text
Photorealistic editorial documentary photograph, 1:1 aspect ratio, 3000 x 3000 pixels or larger, high resolution, sharp, high quality.

SCENE: A single weed with leaves growing from a crack in concrete, lit hard by a sodium lamp at night, long shadow.

COMPOSITION: Plant slightly right of centre, crack running diagonally, shadow stretching to the top left. Keep the main subject within the middle half of the frame, a little off centre, off-axis and asymmetric, with small real-life imperfections such as a slightly crooked object, a stray cable or uneven light. The picture is also cropped to: square 1:1; Recent work wall tile on home, cropped to 4:5, so nothing important sits near the edges.

PEOPLE: none, no people or body parts in the frame.

CAMERA: Medium format camera, 80mm lens at f/8, ISO 100, long exposure on a tripod.

LIGHT: Night, one strong light source per frame (a sodium lamp, a window, a sign glow off frame), deep true blacks around it. Square abstract photographs of Bay Area textures after dark. Deep blacks, one strong light source each. They must sit together as a set on one strip.

COLOUR AND GRADE: Kodak Portra 800 look printed dark: deep blacks, rich but limited colour, fine grain.

PLACE AND MOOD: Saltline is a recording studio in a 1924 brick spice mill on Wood Street in West Oakland, California: exposed brick, old timber, steel-framed factory windows, a white tide line of salt on the walls, real analogue gear and well-used furniture. The mood is warm, quiet and a little foggy. The site around the picture is black, off-white and one International-orange accent, so keep colours restrained; any orange in the frame comes only from real lamps, tape or signage.

REALISM: Make it look like a real unretouched photograph by a working documentary photographer: true optical depth of field, natural lens vignetting and slight softness at the corners, real film grain, believable dust, scuffs, cables and wear, physically plausible light and shadows, correct reflections and perspective, sharp at the focus point and nowhere too perfect. High detail, high dynamic range, no upscaling artefacts.

EDGE TO EDGE: the photograph fills the whole 1:1 canvas to every edge, with no border, frame, watermark or text.

Avoid: any sign of AI generation, CGI or 3D render look, plastic or waxy surfaces, over-smooth skin, extra or melted fingers, warped knobs, garbled or repeated patterns, impossible cables, HDR halos, oversharpening, oversaturated colour, glossy stock-photo styling, lens-flare sparkles, readable text, brand names or logos, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, catalogue-perfect arrangement, faces, people looking at the camera, blurred faces, portraits, headshots. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, signature, logo, sparkle or text in a corner, and never a photo of a printed or framed picture.
```

# Batch 10: Record covers, day series (photos 46 to 50)

Square abstract photographs of Bay Area textures by day: fog, salt, concrete, water. Bright, airy, a little washed out. One set.

## 46. Lake water and a stone wall in flat light

- **File:** `46-lake-water-and-a-stone-wall-in-flat-light.jpg`
- **Where:** Home, Recent work wall (The Low Bridges, "Merritt")
- **Shape and size:** 1:1, 3000 x 3000 px or larger. Crops: square 1:1 file; Recent work wall tile cropped to 4:3; Recent work wall tile on home, cropped to 4:3.
- **People:** none

```text
Photorealistic editorial documentary photograph, 1:1 aspect ratio, 3000 x 3000 pixels or larger, high resolution, sharp, high quality.

SCENE: Pale lake water lapping against an old stone embankment in flat overcast light, a few birds as tiny marks far away.

COMPOSITION: Embankment edge running diagonally from bottom left, water filling most of the frame. Keep the main subject within the middle half of the frame, a little off centre, off-axis and asymmetric, with small real-life imperfections such as a slightly crooked object, a stray cable or uneven light. The picture is also cropped to: square 1:1 file; Recent work wall tile cropped to 4:3; Recent work wall tile on home, cropped to 4:3, so nothing important sits near the edges.

PEOPLE: none, no people or body parts in the frame.

CAMERA: Medium format camera, 80mm lens at f/8, ISO 160, handheld or on a tripod.

LIGHT: Flat overcast or bright marine haze, almost no shadows. Square abstract photographs of Bay Area textures by day: fog, salt, concrete, water. Bright, airy, a little washed out. One set.

COLOUR AND GRADE: Kodak Portra 160 overexposed by one stop: airy, a little washed out, pale pastel colour, very fine grain.

PLACE AND MOOD: Saltline is a recording studio in a 1924 brick spice mill on Wood Street in West Oakland, California: exposed brick, old timber, steel-framed factory windows, a white tide line of salt on the walls, real analogue gear and well-used furniture. The mood is warm, quiet and a little foggy. The site around the picture is black, off-white and one International-orange accent, so keep colours restrained; any orange in the frame comes only from real lamps, tape or signage.

REALISM: Make it look like a real unretouched photograph by a working documentary photographer: true optical depth of field, natural lens vignetting and slight softness at the corners, real film grain, believable dust, scuffs, cables and wear, physically plausible light and shadows, correct reflections and perspective, sharp at the focus point and nowhere too perfect. High detail, high dynamic range, no upscaling artefacts.

EDGE TO EDGE: the photograph fills the whole 1:1 canvas to every edge, with no border, frame, watermark or text.

Avoid: any sign of AI generation, CGI or 3D render look, plastic or waxy surfaces, over-smooth skin, extra or melted fingers, warped knobs, garbled or repeated patterns, impossible cables, HDR halos, oversharpening, oversaturated colour, glossy stock-photo styling, lens-flare sparkles, readable text, brand names or logos, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, catalogue-perfect arrangement, faces, people looking at the camera, blurred faces, portraits, headshots. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, signature, logo, sparkle or text in a corner, and never a photo of a printed or framed picture.
```

## 47. A bridge tower disappearing into fog

- **File:** `47-a-bridge-tower-disappearing-into-fog.jpg`
- **Where:** Home, Recent work wall (June & The Overpass, "Fog Index")
- **Shape and size:** 1:1, 3000 x 3000 px or larger. Crops: square 1:1 file; Recent work wall tile cropped to 1:1; Recent work wall tile on home, cropped to 1:1.
- **People:** none

```text
Photorealistic editorial documentary photograph, 1:1 aspect ratio, 3000 x 3000 pixels or larger, high resolution, sharp, high quality.

SCENE: A steel suspension bridge tower fading into dense white fog, only the lower part visible, cables vanishing upward.

COMPOSITION: The tower right of centre and leaning slightly from a low angle, empty fog on the left. Keep the main subject within the middle half of the frame, a little off centre, off-axis and asymmetric, with small real-life imperfections such as a slightly crooked object, a stray cable or uneven light. The picture is also cropped to: square 1:1 file; Recent work wall tile cropped to 1:1; Recent work wall tile on home, cropped to 1:1, so nothing important sits near the edges.

PEOPLE: none, no people or body parts in the frame.

CAMERA: Medium format camera, 80mm lens at f/8, ISO 160, handheld or on a tripod.

LIGHT: Flat overcast or bright marine haze, almost no shadows. Square abstract photographs of Bay Area textures by day: fog, salt, concrete, water. Bright, airy, a little washed out. One set.

COLOUR AND GRADE: Kodak Portra 160 overexposed by one stop: airy, a little washed out, pale pastel colour, very fine grain.

PLACE AND MOOD: Saltline is a recording studio in a 1924 brick spice mill on Wood Street in West Oakland, California: exposed brick, old timber, steel-framed factory windows, a white tide line of salt on the walls, real analogue gear and well-used furniture. The mood is warm, quiet and a little foggy. The site around the picture is black, off-white and one International-orange accent, so keep colours restrained; any orange in the frame comes only from real lamps, tape or signage.

REALISM: Make it look like a real unretouched photograph by a working documentary photographer: true optical depth of field, natural lens vignetting and slight softness at the corners, real film grain, believable dust, scuffs, cables and wear, physically plausible light and shadows, correct reflections and perspective, sharp at the focus point and nowhere too perfect. High detail, high dynamic range, no upscaling artefacts.

EDGE TO EDGE: the photograph fills the whole 1:1 canvas to every edge, with no border, frame, watermark or text.

Avoid: any sign of AI generation, CGI or 3D render look, plastic or waxy surfaces, over-smooth skin, extra or melted fingers, warped knobs, garbled or repeated patterns, impossible cables, HDR halos, oversharpening, oversaturated colour, glossy stock-photo styling, lens-flare sparkles, readable text, brand names or logos, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, catalogue-perfect arrangement, faces, people looking at the camera, blurred faces, portraits, headshots. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, signature, logo, sparkle or text in a corner, and never a photo of a printed or framed picture.
```

## 48. Rusted shipping cranes against a pale sky

- **File:** `48-rusted-shipping-cranes-against-a-pale-sky.jpg`
- **Where:** Home, Recent work wall (Marisol Blue, "Tender Machines")
- **Shape and size:** 1:1, 3000 x 3000 px or larger. Crops: square 1:1 file; Recent work wall tile cropped to 3:4.
- **People:** none

```text
Photorealistic editorial documentary photograph, 1:1 aspect ratio, 3000 x 3000 pixels or larger, high resolution, sharp, high quality.

SCENE: The rusted arms of port container cranes against a pale washed-out sky, a few cables and pulleys in detail.

COMPOSITION: Crane arms crossing the frame at two different angles, the joint off-centre. Keep the main subject within the middle half of the frame, a little off centre, off-axis and asymmetric, with small real-life imperfections such as a slightly crooked object, a stray cable or uneven light. The picture is also cropped to: square 1:1 file; Recent work wall tile cropped to 3:4, so nothing important sits near the edges.

PEOPLE: none, no people or body parts in the frame.

CAMERA: Medium format camera, 80mm lens at f/8, ISO 160, handheld or on a tripod.

LIGHT: Flat overcast or bright marine haze, almost no shadows. Square abstract photographs of Bay Area textures by day: fog, salt, concrete, water. Bright, airy, a little washed out. One set.

COLOUR AND GRADE: Kodak Portra 160 overexposed by one stop: airy, a little washed out, pale pastel colour, very fine grain.

PLACE AND MOOD: Saltline is a recording studio in a 1924 brick spice mill on Wood Street in West Oakland, California: exposed brick, old timber, steel-framed factory windows, a white tide line of salt on the walls, real analogue gear and well-used furniture. The mood is warm, quiet and a little foggy. The site around the picture is black, off-white and one International-orange accent, so keep colours restrained; any orange in the frame comes only from real lamps, tape or signage.

REALISM: Make it look like a real unretouched photograph by a working documentary photographer: true optical depth of field, natural lens vignetting and slight softness at the corners, real film grain, believable dust, scuffs, cables and wear, physically plausible light and shadows, correct reflections and perspective, sharp at the focus point and nowhere too perfect. High detail, high dynamic range, no upscaling artefacts.

EDGE TO EDGE: the photograph fills the whole 1:1 canvas to every edge, with no border, frame, watermark or text.

Avoid: any sign of AI generation, CGI or 3D render look, plastic or waxy surfaces, over-smooth skin, extra or melted fingers, warped knobs, garbled or repeated patterns, impossible cables, HDR halos, oversharpening, oversaturated colour, glossy stock-photo styling, lens-flare sparkles, readable text, brand names or logos, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, catalogue-perfect arrangement, faces, people looking at the camera, blurred faces, portraits, headshots. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, signature, logo, sparkle or text in a corner, and never a photo of a printed or framed picture.
```

## 49. A headland path in bright sea haze

- **File:** `49-a-headland-path-in-bright-sea-haze.jpg`
- **Where:** Works, gallery (Halyard, "Point Bonita")
- **Shape and size:** 1:1, 3000 x 3000 px or larger. Crops: square 1:1; Recent work wall tile on home, cropped to 1:1; marquee photo pill on works, about 2:1, keeps the middle half of the height.
- **People:** none

```text
Photorealistic editorial documentary photograph, 1:1 aspect ratio, 3000 x 3000 pixels or larger, high resolution, sharp, high quality.

SCENE: A narrow dirt path over a coastal headland disappearing into bright sea haze, dry grass, a weathered fence post.

COMPOSITION: Path curving away from the bottom right, the fence post slightly left and leaning. Keep the main subject within the middle half of the frame, a little off centre, off-axis and asymmetric, with small real-life imperfections such as a slightly crooked object, a stray cable or uneven light. The picture is also cropped to: square 1:1; Recent work wall tile on home, cropped to 1:1; marquee photo pill on works, about 2:1, keeps the middle half of the height, so nothing important sits near the edges. It also appears as a tiny pill cut from the middle band, so the subject must read clearly at a small size there.

PEOPLE: none, no people or body parts in the frame.

CAMERA: Medium format camera, 80mm lens at f/8, ISO 160, handheld or on a tripod.

LIGHT: Flat overcast or bright marine haze, almost no shadows. Square abstract photographs of Bay Area textures by day: fog, salt, concrete, water. Bright, airy, a little washed out. One set.

COLOUR AND GRADE: Kodak Portra 160 overexposed by one stop: airy, a little washed out, pale pastel colour, very fine grain.

PLACE AND MOOD: Saltline is a recording studio in a 1924 brick spice mill on Wood Street in West Oakland, California: exposed brick, old timber, steel-framed factory windows, a white tide line of salt on the walls, real analogue gear and well-used furniture. The mood is warm, quiet and a little foggy. The site around the picture is black, off-white and one International-orange accent, so keep colours restrained; any orange in the frame comes only from real lamps, tape or signage.

REALISM: Make it look like a real unretouched photograph by a working documentary photographer: true optical depth of field, natural lens vignetting and slight softness at the corners, real film grain, believable dust, scuffs, cables and wear, physically plausible light and shadows, correct reflections and perspective, sharp at the focus point and nowhere too perfect. High detail, high dynamic range, no upscaling artefacts.

EDGE TO EDGE: the photograph fills the whole 1:1 canvas to every edge, with no border, frame, watermark or text.

Avoid: any sign of AI generation, CGI or 3D render look, plastic or waxy surfaces, over-smooth skin, extra or melted fingers, warped knobs, garbled or repeated patterns, impossible cables, HDR halos, oversharpening, oversaturated colour, glossy stock-photo styling, lens-flare sparkles, readable text, brand names or logos, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, catalogue-perfect arrangement, faces, people looking at the camera, blurred faces, portraits, headshots. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, signature, logo, sparkle or text in a corner, and never a photo of a printed or framed picture.
```

## 50. Salt pond colours seen from above

- **File:** `50-salt-pond-colours-seen-from-above.jpg`
- **Where:** Works, gallery (Theo Asante, "Mile 0")
- **Shape and size:** 1:1, 3000 x 3000 px or larger. Crops: square 1:1; Recent work wall tile on home, cropped to 16:10; marquee photo pill on works, about 2:1, keeps the middle half of the height.
- **People:** none

```text
Photorealistic editorial documentary photograph, 1:1 aspect ratio, 3000 x 3000 pixels or larger, high resolution, sharp, high quality.

SCENE: Aerial view of South Bay salt evaporation ponds in pale rust and mint tones, separated by thin levees.

COMPOSITION: Levees crossing at irregular angles, no line level with the frame. Keep the main subject within the middle half of the frame, a little off centre, off-axis and asymmetric, with small real-life imperfections such as a slightly crooked object, a stray cable or uneven light. The picture is also cropped to: square 1:1; Recent work wall tile on home, cropped to 16:10; marquee photo pill on works, about 2:1, keeps the middle half of the height, so nothing important sits near the edges. It also appears as a tiny pill cut from the middle band, so the subject must read clearly at a small size there.

PEOPLE: none, no people or body parts in the frame.

CAMERA: Medium format camera, 80mm lens at f/8, ISO 160, handheld or on a tripod.

LIGHT: Flat overcast or bright marine haze, almost no shadows. Square abstract photographs of Bay Area textures by day: fog, salt, concrete, water. Bright, airy, a little washed out. One set.

COLOUR AND GRADE: Kodak Portra 160 overexposed by one stop: airy, a little washed out, pale pastel colour, very fine grain.

PLACE AND MOOD: Saltline is a recording studio in a 1924 brick spice mill on Wood Street in West Oakland, California: exposed brick, old timber, steel-framed factory windows, a white tide line of salt on the walls, real analogue gear and well-used furniture. The mood is warm, quiet and a little foggy. The site around the picture is black, off-white and one International-orange accent, so keep colours restrained; any orange in the frame comes only from real lamps, tape or signage.

REALISM: Make it look like a real unretouched photograph by a working documentary photographer: true optical depth of field, natural lens vignetting and slight softness at the corners, real film grain, believable dust, scuffs, cables and wear, physically plausible light and shadows, correct reflections and perspective, sharp at the focus point and nowhere too perfect. High detail, high dynamic range, no upscaling artefacts.

EDGE TO EDGE: the photograph fills the whole 1:1 canvas to every edge, with no border, frame, watermark or text.

Avoid: any sign of AI generation, CGI or 3D render look, plastic or waxy surfaces, over-smooth skin, extra or melted fingers, warped knobs, garbled or repeated patterns, impossible cables, HDR halos, oversharpening, oversaturated colour, glossy stock-photo styling, lens-flare sparkles, readable text, brand names or logos, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, catalogue-perfect arrangement, faces, people looking at the camera, blurred faces, portraits, headshots. No white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette box, watermark, signature, logo, sparkle or text in a corner, and never a photo of a printed or framed picture.
```
