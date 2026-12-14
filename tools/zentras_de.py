"""Aggiunge a Zentras le lettere tedesche (ä ö ü Ä Ö Ü ß) componendo i glifi già presenti del font.
Uso: python3 tools/zentras_de.py   (serve fontTools; legge assets/fonts/Zentras.ttf, scrive assets/fonts/Zentras-DE.ttf)"""
import sys
from fontTools.ttLib import TTFont
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.transformPen import TransformPen
src, dst = 'assets/fonts/Zentras.ttf', 'assets/fonts/Zentras-DE.ttf'
f = TTFont(src); gs = f.getGlyphSet(); cmap = f.getBestCmap(); hmtx = f['hmtx']; glyf = f['glyf']
g = lambda ch: cmap[ord(ch)]
def add(name, uni, parts, adv):
    pen = TTGlyphPen(gs)
    for gname, dx, dy, sx, sy in parts:
        gs[gname].draw(TransformPen(pen, (sx, 0, 0, sy, dx, dy)))
    glyf[name] = pen.glyph()
    hmtx[name] = (adv, 20)
    for t in f['cmap'].tables:
        if t.isUnicode(): t.cmap[uni] = name
DOT = g('.')
def dots(base, w, top):
    gap = 70; tot = 122 * 2 + gap; x0 = (w - tot) / 2 - 20
    return [(DOT, x0, top, 1, 1), (DOT, x0 + 122 + gap, top, 1, 1)]
order = f.getGlyphOrder()
for ch, uni, top in [('a', 0xe4, 775), ('o', 0xf6, 775), ('u', 0xfc, 775), ('A', 0xc4, 900), ('O', 0xd6, 900), ('U', 0xdc, 900)]:
    w = hmtx[g(ch)][0]
    name = {0xe4:'adieresis',0xf6:'odieresis',0xfc:'udieresis',0xc4:'Adieresis',0xd6:'Odieresis',0xdc:'Udieresis'}[uni]
    add(name, uni, [(g(ch), 0, 0, 1, 1)] + dots(ch, w, top), w)
# ß: fusto della l + pance della B (senza il suo fusto), unite in un solo disegno (serve skia-pathops)
import pathops
p = pathops.Path(); gs[g('B')].draw(p.getPen(glyphSet=gs))
cut = pathops.Path(); cp = cut.getPen(); cp.moveTo((-50, -50)); cp.lineTo((135, -50)); cp.lineTo((135, 900)); cp.lineTo((-50, 900)); cp.closePath()
bowls = pathops.op(p, cut, pathops.PathOp.DIFFERENCE)
stem = pathops.Path(); gs[g('l')].draw(stem.getPen(glyphSet=gs))
moved = pathops.Path(); bowls.draw(TransformPen(moved.getPen(), (1, 0, 0, 0.86, 36, 0)))
both = pathops.op(stem, moved, pathops.PathOp.UNION)
pen = TTGlyphPen(gs); both.draw(pen)
glyf['germandbls'] = pen.glyph(); hmtx['germandbls'] = (462, 20)
for t in f['cmap'].tables:
    if t.isUnicode(): t.cmap[0xdf] = 'germandbls'
f['maxp'].numGlyphs = len(f.getGlyphOrder())
if 'post' in f: f['post'].formatType = 3.0
f.save(dst); print('ok', dst)
