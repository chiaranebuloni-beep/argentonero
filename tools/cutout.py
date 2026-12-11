#!/usr/bin/env python3
"""Scontorna le foto prodotto (macOS Vision), toglie il riflesso, centra e aggiunge un'ombra morbida.
Richiede il binario `cut` compilato da tools/cut.swift:  swiftc -O tools/cut.swift -o /tmp/cut
Uso: python3 tools/cutout.py /tmp/cut"""
import os, sys, subprocess, pathlib, tempfile
from PIL import Image, ImageChops, ImageFilter, ImageDraw

root = pathlib.Path(__file__).resolve().parent.parent
cut_bin = sys.argv[1]
src_dir = root / 'assets' / 'products'
out_dir = root / 'assets' / 'products-cut'
SIZE = 1000          # lato finale
FILL = 0.60          # quanto del lato occupa il gioiello (più piccolo = più aria intorno)
tmp = pathlib.Path(tempfile.mkdtemp())

BG = (38, 36, 37)   # grigio di sfondo delle foto originali

def find_contact(img):
    """Il riflesso è molto più scuro del gioiello: parte dove la luminosità massima per riga crolla.
    Ritorna la riga (px dell'immagine) dove il gioiello tocca il piano, oppure None se non è affidabile."""
    W = 300
    sm = img.convert('RGB').resize((W, int(img.height * W / img.width)), Image.BOX)
    diff = ImageChops.difference(sm, Image.new('RGB', sm.size, BG))
    r, g, b = diff.split()
    m = ImageChops.lighter(ImageChops.lighter(r, g), b)
    bb = m.point(lambda v: 255 if v > 22 else 0).getbbox()
    if not bb:
        return None
    top, bot = bb[1], min(bb[3], sm.height) - 1
    px = m.load()
    rowmax = [max(px[x, y] for x in range(W)) for y in range(sm.height)]
    vals = sorted(rowmax[top:bot + 1])
    peak = vals[int(len(vals) * 0.9)]
    yb = None
    for y in range(bot, top, -1):
        if rowmax[y] >= peak * 0.72:
            yb = y; break
    H = bot - top
    # il riflesso occupa al massimo la metà bassa: se il punto è fuori da 50%-92% non ci fidiamo
    if yb is None or not (top + H * 0.44 <= yb <= top + H * 0.93):
        return None
    return int((yb + 4) * img.height / sm.height)

def process_necklace(inp, outp):
    """Collane: nelle foto la catena esce dal bordo. Si tiene l'inquadratura originale (niente
    ritaglio né ricentratura), così la catena scende dal bordo del riquadro e non sembra tagliata.
    La foto indossata (.jpg) resta intera, senza scontorno."""
    img = Image.open(inp).convert('RGB')
    if inp.suffix.lower() in ('.jpg', '.jpeg'):
        im = img.convert('RGBA')
    else:
        raw = tmp / 'cut.png'
        r = subprocess.run([cut_bin, str(inp), str(raw)], capture_output=True, text=True)
        if 'OK' not in r.stdout:
            return False
        im = img.convert('RGBA'); im.putalpha(Image.open(raw).convert('RGBA').split()[-1])
    outp.parent.mkdir(parents=True, exist_ok=True)
    im.resize((SIZE, SIZE), Image.LANCZOS).save(outp, optimize=True)
    return True

def process(inp, outp):
    """Fondo grigio -> trasparente. Il gioiello è scontornato; il riflesso/ombra della foto resta,
    con la trasparenza ricavata dalla differenza rispetto al grigio di fondo."""
    raw = tmp / 'cut.png'
    img = Image.open(inp).convert('RGB')
    y0 = find_contact(img)
    work = img.copy()
    yc = None
    if y0 is not None:
        yc = y0 + int(img.height * 0.010)            # un po' di riflesso vicino al contatto resta unito al gioiello
        ImageDraw.Draw(work).rectangle([0, yc, img.width, img.height], fill=BG)
    work.save(tmp / 'clean.png')
    r = subprocess.run([cut_bin, str(tmp / 'clean.png'), str(raw)], capture_output=True, text=True)
    if 'OK' not in r.stdout:
        return False
    vis_a = Image.open(raw).convert('RGBA').split()[-1]       # gioiello (senza riflesso)
    if yc is not None:
        # riflesso: trasparenza proporzionale a quanto la foto è più chiara del fondo
        bgimg = Image.new('RGB', img.size, BG)
        d = ImageChops.subtract(img, bgimg)
        dr, dg, db = d.split()
        key = ImageChops.lighter(ImageChops.lighter(dr, dg), db).point(lambda v: min(255, int(v * 255 / 95)))
        ramp = Image.new('L', img.size, 0)
        ImageDraw.Draw(ramp).rectangle([0, yc - 10, img.width, img.height], fill=255)
        ramp = ramp.filter(ImageFilter.GaussianBlur(8))
        alpha = Image.composite(key, vis_a, ramp)
        # il riflesso sfuma gradualmente fino a sparire (niente tagli netti in fondo)
        kb = key.point(lambda v: 255 if v > 16 else 0).crop((0, yc, img.width, img.height)).getbbox()
        yend = yc + (kb[3] if kb else img.height - yc)
        col = Image.new('L', (1, img.height), 255)
        col.putdata([255 if y < yc else int(255 * max(0.0, 1 - (y - yc) / max(1, yend - yc)) ** 0.8) for y in range(img.height)])
        alpha = ImageChops.multiply(alpha, col.resize(img.size))
    else:
        alpha = vis_a
    im = img.convert('RGBA'); im.putalpha(alpha)
    bb = alpha.point(lambda v: 255 if v > 14 else 0).getbbox()
    if not bb:
        return False
    obj = im.crop(bb)
    scale = min(SIZE * FILL / obj.width, SIZE * FILL / obj.height)
    obj = obj.resize((max(1, int(obj.width * scale)), max(1, int(obj.height * scale))), Image.LANCZOS)
    canvas = Image.new('RGBA', (SIZE, SIZE), (0, 0, 0, 0))
    canvas.alpha_composite(obj, ((SIZE - obj.width) // 2, (SIZE - obj.height) // 2))
    outp.parent.mkdir(parents=True, exist_ok=True)
    canvas.save(outp, optimize=True)
    return True

ok = bad = 0
for folder in sorted(p for p in src_dir.iterdir() if p.is_dir()):
    if os.environ.get('ONLY') and not folder.name.startswith(tuple(os.environ['ONLY'].split(','))):
        continue
    for f in sorted(folder.iterdir()):
        if f.suffix.lower() not in ('.png', '.jpg', '.jpeg'):
            continue
        out = out_dir / folder.name / (f.stem + '.png')
        fn = process_necklace if folder.name.startswith(('collana', 'catena')) else process
        if fn(f, out):
            ok += 1
        else:
            bad += 1; print('FALLITO', f)
print('fatte', ok, 'fallite', bad)
