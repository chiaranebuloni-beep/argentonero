#!/usr/bin/env python3
"""Prepara un giro 360°: toglie lo sfondo ai fotogrammi, li ritaglia tutti uguali e li salva leggeri.
Uso:
  swiftc -O tools/cut.swift -o /tmp/cut          (una volta sola)
  python3 tools/spin_process.py /tmp/cut <cartella-con-gli-scatti> <cartella-prodotto>
Esempio:
  python3 tools/spin_process.py /tmp/cut ~/Desktop/scatti-uroboro anello-uroboro
Gli scatti vanno ordinati per nome (001.jpg, 002.jpg ...). Risultato: assets/360/<cartella-prodotto>/00.webp, 01.webp ...
Poi: python3 tools/spin_manifest.py"""
import sys, subprocess, pathlib, tempfile
from PIL import Image

cut_bin, src, slug = sys.argv[1], pathlib.Path(sys.argv[2]).expanduser(), sys.argv[3]
root = pathlib.Path(__file__).resolve().parent.parent
out = root / 'assets' / '360' / slug
out.mkdir(parents=True, exist_ok=True)
tmp = pathlib.Path(tempfile.mkdtemp())
files = sorted(f for f in src.iterdir() if f.suffix.lower() in ('.jpg', '.jpeg', '.png', '.webp', '.heic'))
if len(files) < 8:
    sys.exit('servono almeno 8 scatti (meglio 36)')

cut = []
for i, f in enumerate(files):
    dst = tmp / f'{i:03d}.png'
    r = subprocess.run([cut_bin, str(f), str(dst)], capture_output=True, text=True)
    if 'OK' not in r.stdout:
        sys.exit(f'scontorno fallito su {f.name}')
    cut.append(Image.open(dst).convert('RGBA'))

# riquadro comune a tutti i fotogrammi, così durante la rotazione il pezzo non "salta"
boxes = [im.split()[-1].point(lambda v: 255 if v > 20 else 0).getbbox() for im in cut]
x0 = min(b[0] for b in boxes); y0 = min(b[1] for b in boxes)
x1 = max(b[2] for b in boxes); y1 = max(b[3] for b in boxes)
pad = int(0.06 * max(x1 - x0, y1 - y0))
box = (max(0, x0 - pad), max(0, y0 - pad), min(cut[0].width, x1 + pad), min(cut[0].height, y1 + pad))
side = max(box[2] - box[0], box[3] - box[1])
for i, im in enumerate(cut):
    c = im.crop(box)
    sq = Image.new('RGBA', (side, side), (0, 0, 0, 0))
    sq.alpha_composite(c, ((side - c.width) // 2, (side - c.height) // 2))
    sq = sq.resize((1000, 1000), Image.LANCZOS)
    sq.save(out / f'{i:02d}.webp', quality=88)
print('fatto:', len(cut), 'fotogrammi in', out)
