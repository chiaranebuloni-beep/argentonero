#!/usr/bin/env python3
"""Dal disegno a carboncino delle spine ricava:
 - spine-cut-v.png  : spine bianche su fondo trasparente (verticale)
 - spine-time-v.png : mappa dei tempi di crescita (grigio 1..255), il ramo cresce dall'alto seguendo i rami
Uso: python3 tools/thorn_assets.py"""
import pathlib, math
from collections import deque
from PIL import Image, ImageFilter

root = pathlib.Path(__file__).resolve().parent.parent
ref = root / 'assets' / 'reference'

src = Image.open(ref / 'spine-disegno.jpg').convert('L')
src = src.rotate(90, expand=True).filter(ImageFilter.MedianFilter(3))   # verticale, meno grana
W, H = src.size

# 1) trasparenza: il fondo carta (grigio scuro con grana) diventa vuoto, le spine restano bianche
alpha = src.point(lambda v: max(0, min(255, int((v - 26) * 3.4))))
alpha = alpha.filter(ImageFilter.GaussianBlur(0.6))
edge = Image.new('L', (W, H), 255)
ed = edge.load()
for x in range(int(W * 0.90), W):
    v = int(255 * max(0.0, 1 - (x - W * 0.90) / (W * 0.10)))
    for y in range(H):
        ed[x, y] = v
from PIL import ImageChops
alpha = ImageChops.multiply(alpha, edge)
cut = Image.new('RGBA', (W, H), (236, 233, 231, 0))
cut.putalpha(alpha)
cut.save(ref / 'spine-cut-v.png', optimize=True)

# 2) mappa dei tempi: distanza lungo i rami a partire dall'alto
solid = alpha.point(lambda v: 255 if v > 55 else 0)
walk = solid.filter(ImageFilter.MaxFilter(11))   # collega rami vicini
wd = list(walk.getdata())
sd = list(solid.getdata())
INF = 10 ** 9
dist = [INF] * (W * H)
dq = deque()
for x in range(W):
    for y in range(0, 14):
        i = y * W + x
        if wd[i]:
            dist[i] = 0; dq.append(i)
while dq:
    i = dq.popleft()
    d = dist[i] + 1
    x = i % W
    for j in ((i - 1) if x > 0 else -1, (i + 1) if x < W - 1 else -1, i - W, i + W):
        if 0 <= j < W * H and wd[j] and dist[j] > d:
            dist[j] = d; dq.append(j)

reach = [v for v in dist if v < INF]
mx = max(reach) if reach else 1
out = []
for i in range(W * H):
    x, y = i % W, i // W
    wob = 0.07 * math.sin(x * 0.021 + y * 0.008) + 0.05 * math.sin(y * 0.043 - x * 0.011)   # fronte ondulato
    if dist[i] < INF:
        t = dist[i] / mx
    else:                                       # isole non collegate: crescono in base all'altezza
        t = y / H
    t = min(1.0, max(0.0, t * 0.9 + 0.05 + wob))
    out.append(1 + int(t ** 0.9 * 254))
tm = Image.new('L', (W, H))
tm.putdata(out)
tm.save(ref / 'spine-time-v.png', optimize=True)
print('ok', W, H, 'raggiunti', len(reach), 'su', W * H, 'max', mx)
