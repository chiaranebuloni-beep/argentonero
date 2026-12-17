#!/usr/bin/env python3
"""Genera il PDF stampabile della guida alle taglie (IT/EN) con Chrome headless.
Uso: python3 tools/size_guide.py
Scala: stampare al 100% (il PDF contiene un riquadro di verifica con la misura di una carta di credito).
Misure: taglia IT = circonferenza (mm) - 40; diametro = circonferenza / pi; USA = (diametro - 11,63) / 0,8128."""
import math, pathlib, subprocess, tempfile

root = pathlib.Path(__file__).resolve().parent.parent
out_dir = root / 'assets' / 'downloads'
out_dir.mkdir(parents=True, exist_ok=True)
chrome = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
zentras = (root / 'assets' / 'fonts' / 'Zentras-DE.ttf').as_uri()
logo = (root / 'assets' / 'brand' / 'logo.png').as_uri()

T = {
 'it': dict(lang='it', file='guida-taglie-argento-nero-it.pdf', title='Guida alle<br>taglie', tag='[Argento Nero · Gioielli in argento 925]',
   sub='Trova la misura del tuo anello in due minuti. Realizziamo ogni taglia su richiesta, senza costi extra.',
   steps=[('Un anello che ti calza', "Prendi un anello che porti già sulla stessa mano e dito. Appoggialo sul misuratore a pagina 1: misura l'INTERNO dell'anello (il foro dove entra il dito), non l'esterno: il bordo interno deve coincidere con un cerchio."),
          ('Oppure usa la striscia', 'Ritaglia la striscia qui sotto, avvolgila attorno al dito, segna il punto in cui si chiude e leggi la misura sulla scala.'),
          ('Dicci la misura', 'Indicala nell\'ordine o scrivici su WhatsApp. Se sei in dubbio fra due misure, scegli la più grande.')],
   gauge='[Misuratore di cerchi]', gauge_note="Appoggia l'anello sul cerchio: si misura l'interno, non l'esterno: il bordo interno deve combaciare con la linea.",
   scale='Verifica della scala: una carta di credito deve combaciare con questo riquadro. Stampa al 100%, senza «adatta alla pagina».',
   p2_title='Striscia<br>e tabella', strip='[Striscia da ritagliare]',
   strip_note='Ritaglia lungo la linea tratteggiata. Avvolgi la striscia attorno alla base del dito, segna dove si incontra con lo zero e leggi la misura IT sulla scala superiore. Misura la sera, quando le dita sono più grandi.',
   it_scale='misura IT', mm_scale='circonferenza (mm)',
   table='[Tabella completa]', cols=['Misura IT', 'Diametro mm', 'Circonf. mm', 'USA'],
   foot='Argento 925 · Fatto a mano in Italia · Nickel free', contact='argentonero.shop', page='Pagina'),
 'en': dict(lang='en', file='guida-taglie-argento-nero-en.pdf', title='Ring<br>size guide', tag='[Argento Nero · 925 silver jewelry]',
   sub='Find your ring size in two minutes. We make every size on request at no extra cost.',
   steps=[('A ring that fits', 'Take a ring you already wear on the same hand and finger. Place it on the gauge on page 1. Measure the INSIDE of the ring (the hole where the finger goes), not the outside: its inner edge must match one circle.'),
          ('Or use the strip', 'Cut out the strip below, wrap it around your finger, mark where it closes and read the size on the scale.'),
          ('Tell us your size', 'Add it to your order or message us on WhatsApp. If you are between two sizes, choose the larger one.')],
   gauge='[Circle gauge]', gauge_note='Place the ring on the circle. Measure the inside, not the outside: its inner edge must match the line.',
   scale='Scale check: a credit card must match this box. Print at 100%, without "fit to page".',
   p2_title='Strip<br>and chart', strip='[Cut-out strip]',
   strip_note='Cut along the dashed line. Wrap the strip around the base of your finger, mark where it meets the zero and read your IT size on the upper scale. Measure in the evening, when fingers are larger.',
   it_scale='IT size', mm_scale='circumference (mm)',
   table='[Full chart]', cols=['IT size', 'Diameter mm', 'Circ. mm', 'US'],
   foot='925 silver · Handmade in Italy · Nickel free', contact='argentonero.shop', page='Page'),
 'de': dict(lang='de', file='guida-taglie-argento-nero-de.pdf', title='Ring-<br>größentabelle', tag='[Argento Nero · Schmuck aus 925er Silber]',
   sub='Finde deine Ringgröße in zwei Minuten. Wir fertigen jede Größe auf Anfrage ohne Aufpreis.',
   steps=[('Ein Ring, der passt', 'Nimm einen Ring, den du an derselben Hand und demselben Finger trägst. Lege ihn auf den Kreismesser auf Seite 1: Gemessen wird INNEN (das Loch für den Finger), nicht außen: Sein Innenrand muss mit einem Kreis übereinstimmen.'),
          ('Oder nimm den Streifen', 'Schneide den Streifen unten aus, wickle ihn um den Finger, markiere, wo er sich schließt, und lies die Größe auf der Skala ab.'),
          ('Sag uns deine Größe', 'Gib sie bei der Bestellung an oder schreib uns auf WhatsApp. Wenn du zwischen zwei Größen liegst, wähle die größere.')],
   gauge='[Kreismesser]', gauge_note='Lege den Ring auf den Kreis: Gemessen wird innen, nicht außen: Sein Innenrand muss mit der Linie übereinstimmen.',
   scale='Maßstabsprüfung: Eine Kreditkarte muss mit diesem Rahmen übereinstimmen. In 100 % drucken, ohne „An Seite anpassen“.',
   p2_title='Streifen<br>und Tabelle', strip='[Streifen zum Ausschneiden]',
   strip_note='An der gestrichelten Linie ausschneiden. Wickle den Streifen um den Fingeransatz, markiere, wo er die Null trifft, und lies deine IT-Größe auf der oberen Skala ab. Miss am Abend, wenn die Finger größer sind.',
   it_scale='Größe IT', mm_scale='Umfang (mm)',
   table='[Komplette Tabelle]', cols=['Größe IT', 'Durchmesser mm', 'Umfang mm', 'US'],
   foot='925er Silber · Handgefertigt in Italien · Nickelfrei', contact='argentonero.shop', page='Seite'),
}

def d_of(n): return (40 + n) / math.pi
def us_of(n): return round(((d_of(n) - 11.63) / 0.8128) * 2) / 2
def f1(x, lang): return f'{x:.1f}'.replace('.', '.' if lang == 'en' else ',')

ARROW = '<svg class="arr {c}" viewBox="0 0 24 24" fill="none" stroke="#0a0a0a" stroke-width="1.7" stroke-linecap="square"><path d="M5 21V7h14M14.5 2.5 19 7l-4.5 4.5"/></svg>'
arrows = ''.join(ARROW.format(c=c) for c in ('tl', 'tr', 'bl', 'br'))

def gauge_cells(lang):
    cells = ''
    for n in range(10, 30):
        d = d_of(n)
        cells += f'''<div class="cell"><svg viewBox="-12 -12 24 24" width="24mm" height="24mm"><circle r="{d/2:.3f}" fill="none" stroke="#0a0a0a" stroke-width=".28"/><path d="M-1.2 0H1.2M0 -1.2V1.2" stroke="#999" stroke-width=".15"/></svg><b>IT {n}</b><i>Ø {f1(d, lang)} mm</i></div>'''
    return cells

def strip_svg(t):
    L = 90.0
    Y0, Y1 = 9, 23                                  # fascia della striscia
    s = f'<svg class="strip" viewBox="0 0 {L} 31" width="{L}mm" height="31mm"><rect x="0.3" y="{Y0}" width="{L-0.6}" height="{Y1-Y0}" fill="none" stroke="#0a0a0a" stroke-width=".25" stroke-dasharray="1.2 .8"/>'
    for mm in range(0, 86):                          # scala in mm (sotto)
        h = 3.4 if mm % 10 == 0 else (2.4 if mm % 5 == 0 else 1.3)
        s += f'<path d="M{mm+2} {Y1}V{Y1-h}" stroke="#0a0a0a" stroke-width=".18"/>'
        if mm % 10 == 0 and mm > 0: s += f'<text x="{mm+2}" y="{Y1+3.4}" font-size="2.2" text-anchor="middle" font-family="Space Mono">{mm}</text>'
    s += f'<text x="2" y="{Y1+3.4}" font-size="2.2" text-anchor="middle" font-family="Space Mono">0</text>'
    for n in range(8, 31):                           # taglie IT (sopra): la taglia n si legge a 40+n mm
        x = 40 + n + 2
        long_ = n % 2 == 0
        s += f'<path d="M{x} {Y0}V{Y0+(4.2 if long_ else 2.4)}" stroke="#0a0a0a" stroke-width=".35"/>'
        if long_:
            ty = Y0 - 1.3 if (n // 2) % 2 == 0 else Y0 - 4.2     # etichette su due livelli per non sovrapporsi
            s += f'<text x="{x}" y="{ty}" font-size="2.7" text-anchor="middle" font-family="Zentras">{n}</text><path d="M{x} {ty+0.6}V{Y0}" stroke="#bbb" stroke-width=".12"/>' if (n // 2) % 2 else f'<text x="{x}" y="{ty}" font-size="2.7" text-anchor="middle" font-family="Zentras">{n}</text>'
    s += f'<text x="2" y="2.6" font-size="2" font-family="Space Mono">{t["it_scale"]} ↓</text>'
    s += f'<text x="2" y="{Y1+6.8}" font-size="1.9" font-family="Space Mono">↑ {t["mm_scale"]}</text></svg>'
    return s

def table_rows(lang, rng):
    return ''.join(f'<tr><td class="it">{n}</td><td>{f1(d_of(n), lang)}</td><td>{40+n}</td><td>{str(us_of(n)).replace(".", "." if lang=="en" else ",")}</td></tr>' for n in rng)

def html(t):
    lang = t['lang']
    steps = ''.join(f'<div class="st"><b>0{i+1}</b><h3>{h}</h3><p>{p}</p></div>' for i, (h, p) in enumerate(t['steps']))
    th = ''.join(f'<th>{c}</th>' for c in t['cols'])
    return f'''<!doctype html><html lang="{lang}"><head><meta charset="utf-8"><title>{t["title"].replace("<br>", " ")}</title>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;700;900&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet">
<style>
@font-face{{font-family:'Zentras';src:url('{zentras}') format('truetype')}}
@page{{size:A4;margin:0}}
*{{box-sizing:border-box;margin:0;padding:0}}
html,body{{width:210mm;background:#fff;color:#0a0a0a;font-family:'Archivo',sans-serif;font-size:9.4pt;line-height:1.45;-webkit-print-color-adjust:exact;print-color-adjust:exact}}
.page{{position:relative;width:210mm;height:297mm;padding:16mm 16mm 14mm;overflow:hidden;page-break-after:always}}
.arr{{position:absolute;width:7mm;height:7mm}}
.arr.tl{{top:6mm;left:6mm}}.arr.tr{{top:6mm;right:6mm;transform:scaleX(-1)}}.arr.bl{{bottom:6mm;left:6mm;transform:scaleY(-1)}}.arr.br{{bottom:6mm;right:6mm;transform:scale(-1,-1)}}
.mono{{font-family:'Space Mono',monospace;font-size:7.4pt;letter-spacing:.06em;text-transform:uppercase}}
.top{{display:flex;justify-content:space-between;align-items:flex-start;gap:8mm}}
.logo{{height:21mm;filter:invert(1)}}
.p2 h1{{font-size:34pt;margin-top:3mm}}.p2 .logo{{height:17mm}}.p2 .steps{{margin-top:5mm}}
h1{{font-family:'Zentras';font-weight:400;font-size:46pt;line-height:.92;margin-top:5mm}}
.sub{{max-width:112mm;margin-top:5mm;font-size:10pt}}
.steps{{display:grid;grid-template-columns:repeat(3,1fr);gap:0;margin-top:8mm;border-top:.35mm solid #0a0a0a}}
.st{{padding:3.5mm 4mm 0 0}}
.st b{{font-family:'Space Mono';font-weight:400;font-size:8pt;color:#777}}
.st h3{{font-family:'Archivo';font-weight:900;font-size:10.5pt;line-height:1.15;margin:1mm 0 1mm}}
.st p{{font-size:8.4pt;color:#333}}
.gh{{display:flex;justify-content:space-between;align-items:flex-end;margin-top:7mm;border-bottom:.2mm solid #0a0a0a;padding-bottom:1.5mm}}
.grid{{display:grid;grid-template-columns:repeat(5,1fr);margin-top:1mm}}
.cell{{display:flex;flex-direction:column;align-items:center;padding:1mm 0 2mm}}
.cell b{{font-family:'Space Mono';font-size:7.6pt}}
.cell i{{font-family:'Space Mono';font-style:normal;font-size:6.2pt;color:#777}}
.scale{{display:flex;gap:6mm;align-items:center;margin-top:3mm;border-top:.2mm solid #0a0a0a;padding-top:3mm}}
.card{{flex:none;width:85.6mm;height:54mm;border:.3mm solid #0a0a0a;border-radius:3.2mm;display:grid;place-items:center;font-family:'Space Mono';font-size:6.4pt;color:#777;text-transform:uppercase}}
.scale p{{font-size:8.2pt;color:#333}}
.foot{{position:absolute;left:16mm;right:16mm;bottom:10mm;display:flex;justify-content:space-between;color:#666}}
.strips{{display:flex;flex-direction:column;gap:3mm;margin-top:3mm}}
.strip{{display:block}}
.note{{max-width:150mm;margin:3mm 0 4mm;font-size:8.8pt;color:#333}}
.tb{{display:grid;grid-template-columns:1fr 1fr;gap:10mm;margin-top:4mm}}
table{{width:100%;border-collapse:collapse}}
th{{font-family:'Space Mono';font-weight:400;font-size:6.6pt;text-transform:uppercase;letter-spacing:.05em;text-align:center;padding:2mm 1mm;border-bottom:.35mm solid #0a0a0a;color:#555}}
th:first-child,td:first-child{{text-align:left}}
td{{font-family:'Space Mono';font-size:8.2pt;text-align:center;padding:.95mm 1mm;border-bottom:.15mm solid #bbb}}
td.it{{font-family:'Zentras';font-size:12.5pt;line-height:1;padding:.4mm 0}}
</style></head><body>
<section class="page">{arrows}
  <div class="top"><div><p class="mono">{t["tag"]}</p><h1>{t["title"]}</h1><p class="sub">{t["sub"]}</p></div><img class="logo" src="{logo}"></div>
  <div class="gh" style="margin-top:9mm"><span class="mono">{t["gauge"]}</span><span class="mono" style="color:#777;text-transform:none">{t["gauge_note"]}</span></div>
  <div class="grid">{gauge_cells(lang)}</div>
  <div class="scale"><div class="card">85,6 × 54 mm</div><p>{t["scale"]}</p></div>
  <div class="foot mono"><span>{t["foot"]}</span><span>{t["contact"]} · 1/2</span></div>
</section>
<section class="page p2">{arrows}
  <div class="top"><div><p class="mono">{t["tag"]}</p><h1>{t["p2_title"]}</h1></div><img class="logo" src="{logo}"></div>
  <div class="steps">{steps}</div>
  <div class="gh" style="margin-top:7mm"><span class="mono">{t["strip"]}</span></div>
  <p class="note">{t["strip_note"]}</p>
  <div class="strips">{strip_svg(t)}{strip_svg(t)}</div>
  <div class="gh" style="margin-top:6mm"><span class="mono">{t["table"]}</span></div>
  <div class="tb"><table><thead><tr>{th}</tr></thead><tbody>{table_rows(lang, range(8, 20))}</tbody></table>
  <table><thead><tr>{th}</tr></thead><tbody>{table_rows(lang, range(20, 31))}</tbody></table></div>
  <div class="foot mono"><span>{t["foot"]}</span><span>{t["contact"]} · 2/2</span></div>
</section></body></html>'''

for lang, t in T.items():
    h = pathlib.Path(tempfile.mkdtemp()) / f'guide-{lang}.html'
    h.write_text(html(t))
    import os, shutil
    if os.environ.get('GUIDE_HTML_DIR'): shutil.copy(h, pathlib.Path(os.environ['GUIDE_HTML_DIR']) / h.name)
    pdf = out_dir / t['file']
    subprocess.run([chrome, '--headless=new', '--disable-gpu', '--no-pdf-header-footer', '--allow-file-access-from-files',
                    '--virtual-time-budget=8000', '--user-data-dir=' + tempfile.mkdtemp(), f'--print-to-pdf={pdf}', h.as_uri()],
                   capture_output=True, timeout=120)
    print(lang, pdf.exists() and pdf.stat().st_size)
