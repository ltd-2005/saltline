"""Import finished photos into the site.

    python3 scripts/import-photos.py ~/Downloads/saltline-photos [--trim] [--dry-run]

Matches every image in the folder to a slot by its leading number
("12-anything.png") or, if it has none, by its slug ("room-b-at-four-in-the-afternoon.jpg").
The leading number is ignored when matching by slug, so both naming styles work.
Each photo is centre-cropped to its slot's aspect ratio, resized to at most
2400 px on the long side and saved as photos/<number>-<slug>.jpg,
replacing the placeholder. Then the web copies (AVIF + WebP at several widths)
are rebuilt for the imported slots with scripts/make-photos.py.  --trim removes a plain border first (a safety net
for generators that add one).  Run `npm run placeholders` first if you haven't.
"""
import json, os, re, subprocess, sys
from PIL import Image, ImageChops

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
subprocess.run(['node', os.path.join(ROOT, 'scripts', 'photos-manifest.mjs')], check=True, stdout=subprocess.DEVNULL)
DATA = json.load(open(os.path.join(ROOT, 'scripts', '.photos.json')))
OUT = os.path.join(ROOT, 'photos')

def slug_of(name):
    return re.sub(r'^\d+[-_ ]*', '', os.path.splitext(name)[0]).lower()

def trim(img):
    bg = Image.new(img.mode, img.size, img.getpixel((0, 0)))
    diff = ImageChops.add(ImageChops.difference(img, bg), ImageChops.difference(img, bg), 2.0, -30)
    box = diff.getbbox()
    return img.crop(box) if box and (box[2] - box[0]) > img.width * 0.6 else img

def fit(img, ratio):
    a, b = [int(x) for x in ratio.split(':')]
    target = a / b
    w, h = img.size
    if w / h > target:
        nw = round(h * target); x = (w - nw) // 2; img = img.crop((x, 0, x + nw, h))
    else:
        nh = round(w / target); y = (h - nh) // 2; img = img.crop((0, y, w, y + nh))
    img.thumbnail((2400, 2400), Image.LANCZOS)
    return img

def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    if not args:
        print(__doc__); sys.exit(1)
    src = os.path.expanduser(args[0])
    by_n = {p['n']: p for p in DATA['photos']}
    by_slug = {slug_of(p['file']): p for p in DATA['photos']}
    done = set()
    for name in sorted(os.listdir(src)):
        if not re.search(r'\.(jpe?g|png|webp|tiff?)$', name, re.I):
            continue
        m = re.match(r'^(\d+)', name)
        p = by_n.get(int(m.group(1))) if m else None
        p = p or by_slug.get(slug_of(name))
        if not p:
            print(f'  ? {name}: no matching slot, skipped'); continue
        img = Image.open(os.path.join(src, name)).convert('RGB')
        if '--trim' in sys.argv:
            img = trim(img)
        img = fit(img, p['ratio'])
        dest = os.path.join(OUT, p['file'])
        if '--dry-run' not in sys.argv:
            img.save(dest, 'JPEG', quality=95, subsampling=0, optimize=True, progressive=True)
        done.add(p['n'])
        print(f'  ✓ {name} → {p["file"]} ({img.width}×{img.height})')
    missing = [str(n) for n in by_n if n not in done]
    if done and '--dry-run' not in sys.argv:
        subprocess.run([sys.executable, os.path.join(ROOT, 'scripts', 'make-photos.py'), *map(str, sorted(done))], check=True)
    print(f'\n{len(done)} imported. Still placeholders: {", ".join(missing) or "none"}')

main()
