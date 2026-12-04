"""Unisce i due passaggi (bozzetto + argento) nelle immagini del video.
python3 tools/blender/compose_fede.py <cartella_lines> <cartella_real> <cartella_out>"""
import sys, os
from PIL import Image, ImageChops
lines_d, real_d, out_d = sys.argv[1:4]
os.makedirs(out_d, exist_ok=True)
N = 135; W = 800
BG = (5, 5, 5)
CROP = (40, 40, 760, 760)
GAMMA = float(os.environ.get('GAMMA', '1.4')); GAIN = float(os.environ.get('GAIN', '0.92'))
LUT = [min(255, int(255 * ((v / 255) ** GAMMA) * GAIN)) for v in range(256)]
def darken(im):
    r, g, b, a = im.split()
    return Image.merge('RGBA', (r.point(LUT), g.point(LUT), b.point(LUT), a))
def ease(t): t = max(0.0, min(1.0, t)); return t * t * (3 - 2 * t)
def wipe(p, soft=0.18):
    """maschera 'tendina' da sinistra a destra, bordo morbido"""
    m = Image.new('L', (W, 1))
    px = m.load()
    edge = p * (1 + soft) - soft
    for x in range(W):
        t = (x / W - edge) / soft
        px[x, 0] = int(255 * (1 - max(0.0, min(1.0, t))))
    return m.resize((W, W))
for i in range(1, N + 1):
    ln = Image.open(os.path.join(lines_d, f'{i:04d}.png')).convert('RGBA')
    rl = darken(Image.open(os.path.join(real_d, f'{i:04d}.png')).convert('RGBA'))
    p1 = ease((i - 1) / 52)                     # il bozzetto si traccia
    p2 = ease((i - 44) / 58)                    # l'argento prende il posto
    lop = 1.0 - ease((i - 86) / 36)             # le linee si spengono
    # argento
    ra = ImageChops.multiply(rl.split()[3], wipe(p2))
    rl.putalpha(ra)
    # linee
    la = ImageChops.multiply(ln.split()[3], wipe(p1))
    la = la.point(lambda v: int(v * lop))
    ln.putalpha(la)
    out = Image.new('RGBA', (W, W), BG + (255,))
    out.alpha_composite(rl)
    out.alpha_composite(ln)
    out.crop(CROP).convert('RGB').save(os.path.join(out_d, f'{i:04d}.png'))
print('ok')
