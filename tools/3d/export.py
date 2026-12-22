"""Turn rendered PNGs into the WebP files the site uses: python export.py <png dir> <public/3d>"""
import pathlib, sys
from concurrent.futures import ProcessPoolExecutor
import numpy as np
from PIL import Image

src, dst = map(pathlib.Path, sys.argv[1:3])
(dst / 'hero').mkdir(parents=True, exist_ok=True)

def export(f):
    im = np.array(Image.open(f).convert('RGBA')).astype(np.float32)
    n = im.shape[0]
    # Fade the ground shadow out before the frame edge, so no box shows on the page.
    d = np.minimum(np.arange(n), np.arange(n)[::-1]) / (n * .17)
    ramp = np.clip(d, 0, 1); ramp = ramp * ramp * (3 - 2 * ramp)
    fade = np.minimum(ramp[:, None], ramp[None, :])
    solid = im[..., 3] > 235
    im[..., 3] = np.where(solid, im[..., 3], im[..., 3] * fade)
    out = dst / 'hero' / f'{f.stem[-2:]}.webp' if f.stem.startswith('hero-') else dst / f'{f.stem}.webp'
    Image.fromarray(im.round().astype(np.uint8)).save(out, quality=82, method=6)
    print(out, out.stat().st_size // 1024, 'KB')

if __name__ == '__main__':
    with ProcessPoolExecutor() as pool:
        list(pool.map(export, sorted(src.glob('*.png'))))
