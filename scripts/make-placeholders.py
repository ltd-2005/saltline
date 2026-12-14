"""Draw one neutral placeholder JPG per photo slot into photos/ (then run npm run photos).

Each placeholder is the slot's real aspect ratio and shows its number, caption
and ratio, so the layout can be judged before the real photos arrive.
Run:  npm run placeholders
"""
import json, os, glob
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'photos')
DATA = json.load(open(os.path.join(ROOT, 'scripts', '.photos.json')))

TINTS = {  # one muted tone per batch so related photos read as a set
    'outside': (52, 60, 72), 'room-a': (86, 64, 46), 'room-b': (48, 52, 56), 'room-c': (176, 168, 152),
    'booth': (58, 52, 50), 'bench': (70, 62, 54), 'life': (150, 122, 84), 'past': (128, 112, 92),
    'covers-night': (24, 24, 26), 'covers-day': (196, 196, 190),
}

def font(size):
    for f in ['/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf', '/usr/share/fonts/dejavu/DejaVuSansMono.ttf']:
        if os.path.exists(f):
            return ImageFont.truetype(f, size)
    return ImageFont.load_default()

def size_for(ratio):
    a, b = [int(x) for x in ratio.split(':')]
    long = 1600
    return (long, round(long * b / a)) if a >= b else (round(long * a / b), long)

os.makedirs(OUT, exist_ok=True)
for old in glob.glob(os.path.join(OUT, '*.jpg')):
    os.remove(old)

for p in DATA['photos']:
    w, h = size_for(p['ratio'])
    base = TINTS.get(p['batch'], (90, 90, 90))
    # full-bleed stand-in: an off-centre pool of light plus grain, filling the whole frame,
    # with the number and caption printed straight onto it (no inner frame)
    import random
    rnd = random.Random(p['n'])
    cx, cy = w * (0.35 + 0.3 * rnd.random()), h * (0.3 + 0.4 * rnd.random())
    small_w, small_h = max(8, w // 8), max(8, h // 8)
    lo = Image.new('RGB', (small_w, small_h))
    px = lo.load()
    for yy in range(small_h):
        for xx in range(small_w):
            dx, dy = (xx * 8 - cx) / w, (yy * 8 - cy) / h
            k = max(0.0, 1 - (dx * dx + dy * dy) ** 0.5 * 1.5)
            f = 0.62 + 0.55 * k
            px[xx, yy] = tuple(max(0, min(255, int(v * f))) for v in base)
    img = lo.resize((w, h), Image.BICUBIC)
    noise = Image.effect_noise((w, h), 18).convert('RGB')
    img = Image.blend(img, noise, 0.06)
    d = ImageDraw.Draw(img)
    dark = sum(base) / 3 < 120
    ink = (243, 242, 238) if dark else (12, 12, 11)
    num = str(p['n']).zfill(2)
    big = font(int(min(w, h) * 0.42))
    d.text((int(w * 0.06), int(h - min(w, h) * 0.5)), num, font=big, fill=ink)
    small = font(max(16, int(min(w, h) * 0.03)))
    lines = [p['caption'], f"{p['ratio']}  ·  {p['batch']}"]
    y = int(min(w, h) * 0.06)
    for ln in lines:
        d.text((int(w * 0.06), y), ln[:int(w * 0.85 / (small.size * 0.6))], font=small, fill=ink)
        y += int(small.size * 1.4)
    img.save(os.path.join(OUT, p['file']), 'JPEG', quality=72, optimize=True, progressive=True)

print(f"Made {len(DATA['photos'])} placeholders in photos/")
