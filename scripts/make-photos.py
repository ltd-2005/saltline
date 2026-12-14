"""Build the web copies of every photo.

    python3 scripts/make-photos.py [--force] [slot-number ...]      (npm run photos)

Originals live in photos/ (one JPG per slot, as written by import-photos.py or
make-placeholders.py). For each one this writes AVIF and WebP copies at several
widths into public/images/ (N-slug-800.avif, N-slug-800.webp, ...) and records
the sizes and a tint colour in site/src/data/photo-files.json, which the page
builder reads to write <picture> tags.

Quality is set by measurement, not by eye: for each file the encoder steps the
quality up until the copy scores SSIM >= 0.96 against the resized original, so
smooth photos stay small and textured ones get more bits. Files newer than their
original are skipped unless --force is given.
"""
import base64, io, json, os, re, sys
from concurrent.futures import ProcessPoolExecutor
import numpy as np
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'photos')
OUT = os.path.join(ROOT, 'public', 'images')
MANIFEST = os.path.join(ROOT, 'site', 'src', 'data', 'photo-files.json')
WIDTHS = [480, 800, 1200, 1600, 2400]          # the largest is never wider than the original
QUALITY = {'avif': range(50, 91, 4), 'webp': range(72, 96, 3)}
TARGET = 0.97   # Đạt asked for high quality; 0.97 keeps fine grain intact

def box(a, k=8):
    c = np.cumsum(np.cumsum(np.pad(a, ((1, 0), (1, 0))), 0), 1)
    return (c[k:, k:] - c[:-k, k:] - c[k:, :-k] + c[:-k, :-k]) / (k * k)

def lum(im):
    return np.asarray(im.convert('L'), dtype=np.float64)

def ssim(a, b):
    mx, my = box(a), box(b)
    vx, vy, cv = box(a * a) - mx ** 2, box(b * b) - my ** 2, box(a * b) - mx * my
    return float((((2 * mx * my + 6.5025) * (2 * cv + 58.5225)) / ((mx ** 2 + my ** 2 + 6.5025) * (vx + vy + 58.5225))).mean())

def encode(im, ext, q):
    buf = io.BytesIO()
    if ext == 'avif': im.save(buf, 'AVIF', quality=q, speed=4)
    else: im.save(buf, 'WEBP', quality=q, method=6)
    return buf.getvalue()

def best(im, ext):
    ref = lum(im)
    data = None
    for q in QUALITY[ext]:
        data = encode(im, ext, q)
        if ssim(ref, lum(Image.open(io.BytesIO(data)))) >= TARGET:
            return data, q
    return data, q

def build(name, force):
    base = os.path.splitext(name)[0]
    src = os.path.join(SRC, name)
    im = Image.open(src).convert('RGB')
    W, H = im.size
    widths = [w for w in WIDTHS if w < W * 0.85] + [min(W, WIDTHS[-1])]
    mtime = os.path.getmtime(src)
    report = []
    for w in widths:
        h = round(H * w / W)
        small = None
        for ext in ('avif', 'webp'):
            dest = os.path.join(OUT, f'{base}-{w}.{ext}')
            if not force and os.path.exists(dest) and os.path.getmtime(dest) >= mtime:
                continue
            small = small or (im if w == W else im.resize((w, h), Image.LANCZOS))
            data, q = best(small, ext)
            open(dest, 'wb').write(data)
            report.append(f'{w}.{ext} q{q} {len(data) // 1024}KB')
    tint = im.resize((1, 1), Image.BOX).getpixel((0, 0))
    # a 20 px wide blurred preview, inlined behind the photo so its frame shows the picture's shapes
    # and light at once instead of a flat colour while the real file loads
    tiny = im.resize((20, max(1, round(20 * H / W))), Image.BOX)
    buf = io.BytesIO(); tiny.save(buf, 'WEBP', quality=45, method=6)
    lqip = 'data:image/webp;base64,' + base64.b64encode(buf.getvalue()).decode()
    entry = {'w': W, 'h': H, 'widths': widths, 'tint': '#%02x%02x%02x' % tint, 'lqip': lqip}
    return base, entry, report

def main():
    force = '--force' in sys.argv
    only = {int(a) for a in sys.argv[1:] if a.isdigit()}
    os.makedirs(OUT, exist_ok=True)
    names = sorted(n for n in os.listdir(SRC) if re.search(r'\.(jpe?g|png)$', n, re.I))
    if only: names = [n for n in names if int(re.match(r'\d+', n).group()) in only]
    manifest = json.load(open(MANIFEST)) if os.path.exists(MANIFEST) else {}
    with ProcessPoolExecutor() as pool:
        for base, entry, report in pool.map(build, names, [force] * len(names)):
            manifest[base] = entry
            print(f'  {base}: ' + (', '.join(report) if report else 'up to date'))
    live = {os.path.splitext(n)[0] for n in os.listdir(SRC)}
    manifest = {k: manifest[k] for k in sorted(manifest, key=lambda k: int(k.split('-')[0])) if k in live}
    json.dump(manifest, open(MANIFEST, 'w'), indent=1)
    # remove copies whose original is gone or whose width is no longer made
    keep = {f'{b}-{w}.{e}' for b, m in manifest.items() for w in m['widths'] for e in ('avif', 'webp')}
    for f in os.listdir(OUT):
        if f not in keep: os.remove(os.path.join(OUT, f))
    print(f'{len(manifest)} photos, {len(keep)} files in public/images')

if __name__ == '__main__':
    main()
