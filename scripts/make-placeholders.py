"""Draw one neutral placeholder JPG per photo slot into public/images/.

Each placeholder is the slot's real aspect ratio and shows its number, caption
and ratio, so the layout can be judged before the real photos arrive.
Run:  npm run placeholders
"""
import json, os, glob
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'public', 'images')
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
    img = Image.new('RGB', (w, h), base)
    d = ImageDraw.Draw(img)
    # soft diagonal gradient + fine scanlines, so it reads as "image" not "box"
    for y in range(0, h, 2):
        k = y / h
        c = tuple(max(0, min(255, int(v * (0.82 + 0.3 * (1 - k))))) for v in base)
        d.line([(0, y), (w, y)], fill=c)
    dark = sum(base) / 3 < 120
    ink = (243, 242, 238) if dark else (12, 12, 11)
    accent = (255, 74, 20)
    big = font(int(min(w, h) * 0.2))
    small = font(max(18, int(min(w, h) * 0.035)))
    num = str(p['n']).zfill(2)
    d.text((int(w * 0.28), int(h * 0.27)), num, font=big, fill=ink)
    # crop guide: middle band most crops keep
    d.rectangle([int(w * 0.25), int(h * 0.25), int(w * 0.75), int(h * 0.75)], outline=accent, width=max(2, w // 400))
    lines = [p['caption'], f"{p['ratio']}  ·  {p['batch']}", p['page']]
    small = font(max(14, int(min(w, h) * 0.024)))
    y = int(h * 0.72) - len(lines) * int(small.size * 1.4)
    for ln in lines:
        d.text((int(w * 0.28), y), ln[:int(w * 0.44 / (small.size * 0.6))], font=small, fill=ink)
        y += int(small.size * 1.4)
    img.save(os.path.join(OUT, p['file']), 'JPEG', quality=72, optimize=True, progressive=True)

print(f"Made {len(DATA['photos'])} placeholders in public/images/")
