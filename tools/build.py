#!/usr/bin/env python3
"""Genera le pagine HTML del sito a partire da tools/home_src.html e dai blocchi qui sotto.
Uso: python3 tools/build.py  (dalla cartella del progetto)"""
import re, pathlib, time
VER = str(int(time.time()))

root = pathlib.Path(__file__).resolve().parent.parent
src = (root / 'tools' / 'home_src.html').read_text()

def between(a, b):
    i = src.index(a)
    j = src.index(b, i + 1) if b else len(src)
    return src[i:j]

hero = between('<!-- HERO', '<!-- EDITORIALE 1')
ed1 = between('<!-- EDITORIALE 1', '<!-- EDITORIALE 2')
ed2 = between('<!-- EDITORIALE 2', '<!-- CHI SIAMO')
about = between('<!-- CHI SIAMO', '<!-- CATALOGO')
custom = between('<!-- SU MISURA', '<!-- TAGLIE')
taglie = between('<!-- TAGLIE', '<!-- VIDEO')
video = between('<!-- VIDEO', '<!-- FAQ')
taglie = taglie.replace('<h2 class="d-title" data-i18n="z.title">Guida alle taglie</h2>', '', 1).replace('<!--PDF-->', '''<div class="pdf-dl"><a class="btn" data-pdf href="assets/downloads/guida-taglie-argento-nero-it.pdf" download><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 20h16"/></svg><span data-i18n="z.pdf">Scarica la guida stampabile (PDF)</span></a></div>''', 1)
faq = between('<!-- FAQ', '</main>')

# i link a pagine vere
hero = hero.replace('href="#catalogo" data-filter-link="anelli"', 'href="catalogo.html?cat=anelli"').replace('href="#catalogo" data-filter-link="fedi"', 'href="catalogo.html?t=fedi"').replace('href="#catalogo" data-filter-link="collane"', 'href="catalogo.html?cat=collane"').replace('href="#su-misura"', 'href="su-misura.html"')
about = about.replace('href="#su-misura"', 'href="su-misura.html"')

HEAD = '''<!doctype html>
<html lang="it">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<link rel="icon" href="assets/brand/logo.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;700;800;900&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet">
<meta name="theme-color" content="#050505">
<script type="importmap">{{"imports":{{"three":"./assets/vendor/three/build/three.module.js","three/addons/":"./assets/vendor/three/examples/jsm/"}}}}</script>
<script>try{{if(location.search.indexOf('preloader')>-1)sessionStorage.removeItem('an-pre');if(sessionStorage.getItem('an-pre'))document.documentElement.classList.add('no-pre');else document.documentElement.classList.add('loading')}}catch(e){{}}</script>
<link rel="stylesheet" href="css/style.css?v={v}">
<script type="application/ld+json">
{{"@context":"https://schema.org","@type":"Brand","name":"Argento Nero","url":"https://www.argentonero.shop/","description":"Gioielli in argento 925 fatti a mano in Italia, nickel free, con pietre naturali. Anelli, fedi e collane gotiche e rock, anche su misura."}}
</script>
<script type="application/ld+json" id="ld-faq"></script>
</head>
<body data-page="{page}" class="{cls}">
<div class="preloader" id="preloader" aria-hidden="true">
  <img class="pl-thorn" src="assets/reference/spine-cut-v.png" alt="">
  <div class="pl-inner">
    <img class="pl-seed" src="assets/brand/logo.png" alt="">
    <div class="pl-line"><i class="pl-linefill"></i></div>
    <span class="pl-cnt">000</span>
  </div>
</div>

<header class="site-header" id="top">
  <div class="hdr-left">
    <button class="burger" id="burger" aria-label="Menu"><i></i><i></i></button>
    <nav class="nav nav-left" aria-label="Principale">
      <a href="catalogo.html" data-i18n="nav.catalog">[Catalogo]</a>
      <a href="chi-siamo.html" data-i18n="nav.about">[Chi siamo]</a>
      <a href="su-misura.html" data-i18n="nav.custom">[Su misura]</a>
      <a href="taglie.html" data-i18n="nav.sizes">[Taglie]</a>
      <a href="faq.html" data-i18n="nav.faq">[FAQ]</a>
      <a href="contatti.html" data-i18n="nav.contact">[Contatti]</a>
    </nav>
  </div>
  <a class="brand" href="index.html" aria-label="Argento Nero"><img src="assets/brand/logo.png" alt="Argento Nero"></a>
  <div class="nav nav-right">
    <div class="langsw" role="group" aria-label="Lingua / Language">
      <button type="button" data-lang="it" aria-label="Italiano">IT</button>
      <button type="button" data-lang="en" aria-label="English">EN</button>
      <button type="button" data-lang="de" aria-label="Deutsch">DE</button>
    </div>
    <button class="cart" id="cartBtn" aria-label="Carrello"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 8h14l-1.2 11.2a1.6 1.6 0 0 1-1.6 1.4H7.8a1.6 1.6 0 0 1-1.6-1.4L5 8z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg><span class="cart-n" id="cartN">0</span></button>
  </div>
</header>

<div class="mobile-menu" id="mobileMenu">
  <a href="catalogo.html" data-i18n="nav.catalog">[Catalogo]</a>
  <a href="catalogo.html?cat=anelli" data-i18n="nav.rings">[Anelli]</a>
  <a href="catalogo.html?t=fedi" data-i18n="nav.bands">[Fedi]</a>
  <a href="catalogo.html?cat=collane" data-i18n="nav.necklaces">[Collane]</a>
  <a href="chi-siamo.html" data-i18n="nav.about">[Chi siamo]</a>
  <a href="su-misura.html" data-i18n="nav.custom">[Su misura]</a>
  <a href="taglie.html" data-i18n="nav.sizes">[Taglie]</a>
  <a href="video.html" data-i18n="nav.video">[Video]</a>
  <a href="faq.html" data-i18n="nav.faq">[FAQ]</a>
  <a href="contatti.html" data-i18n="nav.contact">[Contatti]</a>
</div>

<main>
'''

FOOT = '''
</main>

<footer class="footer ft2">
  <div class="ft-top">
    <a class="ft-logo" href="index.html" aria-label="Argento Nero"><img src="assets/brand/logo.png" alt="Argento Nero, emblema"></a>
    <div class="ft-social">
      <a data-wa="wa.generic" href="#" target="_blank" rel="noopener" aria-label="WhatsApp"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 8 19.3z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1.2-1.4-2-1-1 .8c-1-.4-2-1.4-2.4-2.4l.8-1-1-2z"/></svg></a>
      <a href="https://www.instagram.com/argentonero_/?hl=it" target="_blank" rel="noopener" aria-label="Instagram"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none"/></svg></a>
      <a href="https://www.facebook.com/people/Argento-Nero/100090586269687/" target="_blank" rel="noopener" aria-label="Facebook"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 8.5h2.5V5H14c-2.2 0-3.5 1.5-3.5 3.7V11H8v3.5h2.5V21H14v-6.5h2.4l.6-3.5H14V9.2c0-.5.3-.7.7-.7z"/></svg></a>
    </div>
  </div>
  <div class="ft-grid">
    <div class="ft-news">
      <p class="ft-lead" data-i18n="ft.news">Entra nel mondo Argento Nero: novità, nuovi pezzi e anteprime direttamente nella tua mail.</p>
      <form class="ft-form" onsubmit="return false">
        <input type="email" data-i18n-ph="ft.ph" placeholder="Registrati" aria-label="Email">
        <button type="submit" aria-label="Invia"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square" aria-hidden="true"><path d="M3 12h17M14 5.5 20.5 12 14 18.5"/></svg></button>
      </form>
      <a class="ft-store" href="contatti.html" data-i18n="ft.store">Vieni a trovarci</a>
    </div>
    <div class="ft-col">
      <h4 class="mono" data-i18n="ft.shop">[Negozio]</h4>
      <a href="catalogo.html?cat=anelli" data-i18n="f.rings">Anelli</a>
      <a href="catalogo.html?t=fedi" data-i18n="t.bands">Fedi</a>
      <a href="catalogo.html?cat=collane" data-i18n="f.necklaces">Collane</a>
      <a href="catalogo.html" data-i18n="vf.all">Tutto il catalogo</a>
    </div>
    <div class="ft-col">
      <h4 class="mono" data-i18n="ft.help">[Aiuto]</h4>
      <a href="su-misura.html" data-i18n="nav.custom">Su misura</a>
      <a href="taglie.html" data-i18n="nav.sizes">Taglie</a>
      <a href="faq.html" data-i18n="nav.faq">FAQ</a>
      <a href="video.html" data-i18n="nav.video">Video</a>
    </div>
    <div class="ft-col">
      <h4 class="mono" data-i18n="ft.brand">[Il brand]</h4>
      <a href="chi-siamo.html" data-i18n="nav.about">Chi siamo</a>
      <a href="contatti.html" data-i18n="nav.contact">Contatti</a>
    </div>
  </div>
  <div class="ft-bottom">
    <p>Golden Eyes S.r.l. · <span data-i18n="ft.addr">Via XXV Aprile, 90A, 52048 Monte San Savino AR</span> · <a href="mailto:ordini@argentonero.shop">ordini@argentonero.shop</a></p>
    <p class="ft-legal"><a href="https://www.argentonero.shop/privacy-policy" target="_blank" rel="noopener">Privacy</a><a href="https://www.argentonero.shop/about-1" target="_blank" rel="noopener">Cookie</a><a href="https://www.argentonero.shop/copia-di-privacy-policy" target="_blank" rel="noopener" data-i18n="ft.returns">Resi e rimborsi</a><span>© 2026 Argento Nero</span></p>
  </div>
</footer>

<script src="js/de.js?v=@@V@@"></script>
<script src="js/main.js?v=@@V@@"></script>
</body>
</html>
'''

def page(name, title, desc, body, cls='sub'):
    html = HEAD.format(title=title, desc=desc, page=name.replace('.html', ''), cls=cls, v=VER) + body + FOOT.replace('@@V@@', VER)
    html = re.sub(r'(src="assets/[^"?]+\.(?:webp|png|jpg|jpeg|svg))"', r'\1?v=' + VER + '"', html)   # le immagini cambiano URL a ogni build: niente cache vecchia
    html = re.sub(r'(src="assets/video/[^"?]+\.(?:webm|mp4))"', r'\1?v=' + VER + '"', html)
    (root / name).write_text(html)

# ---------- HOME ----------
featured = '''<!-- SU MISURA (anteprima): immagine a tutto schermo con il testo dentro -->
<section class="cu-full">
  <div class="cuf-bg"><img src="assets/reference/ambientazione-spine-anelli.webp" alt="Ramo di spine con due anelli infilati e una catena in argento" loading="lazy"></div>
  <div class="cuf-txt">
    <h2 class="d-title" data-i18n="c.tag2">Progetti personalizzati</h2>
    <a class="btn" href="su-misura.html" data-i18n="c.more">Scopri come funziona →</a>
  </div>
</section>
<section class="cuf-paper">
  <h3 data-i18n-html="cup.h">Hai in mente un pezzo<br>che non esiste ancora?</h3>
  <div class="cup-r"><ol>
    <li><b>01</b><span data-i18n="c.s1">Ci racconti l'idea o mandi un riferimento</span></li>
    <li><b>02</b><span data-i18n="c.s2">Disegniamo e approviamo insieme il progetto</span></li>
    <li><b>03</b><span data-i18n="c.s3">Realizziamo a mano in Italia e spediamo</span></li>
  </ol>
  <a class="cup-cta mono" href="su-misura.html"><span data-i18n="cup.cta">Personalizza il tuo gioiello</span><i aria-hidden="true">→</i></a></div>
</section>
'''
DETAIL = '''<!-- DETTAGLIO: lo scorrimento zooma su parti dell'anello e fa uscire le note -->
<section class="detail dtz calm" id="dettaglio">
  <div class="dtz-pin">
    <div class="dtz-head">
      <p class="mono" data-i18n="dt.tag">[Ogni pezzo]</p>
      <h2 class="d-title" data-i18n="dt.t">Argento vero, fatto a mano</h2>
    </div>
    <div class="dtz-stage">
      <div class="dtz-cam"><img class="dtz-img" src="assets/360/fede-pallinata/detail.webp" alt="Fede Piccola Pallinata in argento 925, vista di profilo" draggable="false"></div>
      <span class="dtz-c l" data-k="1" data-i18n="dz.1">Modellato in 3D, rifinito a mano</span>
      <span class="dtz-c r" data-k="2" data-i18n="dz.2">92,5% argento puro</span>
      <span class="dtz-c l" data-k="3" data-i18n="dz.3">Fondi ossidati, profondità</span>
      <span class="dtz-c r" data-k="4" data-i18n="dz.4">Senza nichel, anallergico</span>
    </div>
  </div>
</section>

'''
PHRASE = '''<!-- FRASE -->
<section class="phrase"><p class="d-title" data-i18n-html="ph.t">Disegnato in 3D, rifinito a mano:<br>per chi non passa inosservato.</p><p class="phrase-sig">Argento Nero</p></section>

'''
BESTSELLER = '''<!-- BEST SELLER -->
<section class="car-sec bs" id="bestseller">
  <div class="cat-head bs-head">
    <h2 class="d-title" data-i18n="bs.title">Best seller</h2>
    <div class="car-btns"><button id="carPrev" type="button" aria-label="Precedente">←</button><button id="carNext" type="button" aria-label="Successivo">→</button></div>
  </div>
  <div class="car" id="carousel"></div>
  <div class="car-foot"><a class="viewall mono" href="catalogo.html" data-i18n="vf.bar">[Vedi tutto il catalogo]</a></div>
</section>

'''
RING3D = '''<!-- ANELLO 3D CHE RUOTA -->
<section class="ring3d" id="ring3d" aria-label="Fede piccola pallinata in 3D">
  <div class="r3-stick"><div class="r3-stage" id="r3"></div></div>
</section>

'''
# ---------- HERO "E": come la reference (riga centrale spaziata, nome grande in basso a sinistra) ----------
hero_e = """<section class="vE">
  <div class="vE-bg"><img src="assets/reference/ambientazione-mani.webp" alt="Mani che coprono il volto, con anelli in argento 925 e un bracciale a catena"></div>
  <div class="vE-line mono">
    <div class="vE-trk">
    <span data-i18n="ve.3">Fatto a mano in Italia</span>
    <span>+</span>
    <span data-i18n="ve.4">Argento 925</span>
    <span>+</span>
    <span data-i18n="ve.5">Nickel free</span>
    <span class="vE-end">+</span>
    </div>
    <div class="vE-trk vE-dup" aria-hidden="true">
    <span data-i18n="ve.3">Fatto a mano in Italia</span>
    <span>+</span>
    <span data-i18n="ve.4">Argento 925</span>
    <span>+</span>
    <span data-i18n="ve.5">Nickel free</span>
    <span class="vE-end">+</span>
    </div>
  </div>
  <div class="vE-bottom">
    <div class="vE-name">
      <p class="mono vE-tag" data-i18n="ve.new">Nuova collezione</p>
      <h1 class="vE-h">Argento Nero</h1>
    </div>
    <div class="vE-side">
      <p class="banner-sub" data-i18n="hero.sub">Anelli, fedi e collane modellati in 3D e rifiniti a mano in Italia, con pietre naturali e finitura anticata. Gotico, rock, mai banale.</p>
      <a class="btn" href="#dichiarazione" data-i18n="hero.cta1">Scopri Argento Nero ↓</a>
    </div>
  </div>
</section>

"""
POPUP = """<div class="popup" id="popup" role="dialog" aria-modal="true" aria-labelledby="popH" hidden>
  <div class="pop-bd" data-pop-close></div>
  <div class="pop-box">
    <button class="pop-x" type="button" data-pop-close data-i18n-aria="pop.close" aria-label="Chiudi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></button>
    <div class="pop-img"><img src="assets/reference/ambientazione-spine-anelli.webp" alt="Ramo di spine con anelli in argento" loading="lazy"></div>
    <div class="pop-txt">
      <span class="pop-tag mono" data-i18n="pop.tag">[Newsletter]</span>
      <h2 id="popH" data-i18n-html="pop.h">Entra nel mondo<br>Argento Nero</h2>
      <p data-i18n="pop.p">Novità, nuovi pezzi e anteprime dei lavori su misura, prima di tutti. Niente spam, solo argento.</p>
      <form class="pop-form" novalidate>
        <input type="email" name="email" required autocomplete="email" data-i18n-ph="pop.ph" placeholder="La tua email" aria-label="Email">
        <label class="pop-ck"><input type="checkbox" name="consent_email" required><span data-i18n="pop.c1">Voglio ricevere email di Argento Nero. Puoi disiscriverti quando vuoi.</span></label>
        <label class="pop-ck"><input type="checkbox" name="consent_wa" class="pop-wa"><span data-i18n="pop.c2">Voglio ricevere anche su WhatsApp aggiornamenti sul mio ordine e novità.</span></label>
        <input type="tel" name="phone" class="pop-tel" autocomplete="tel" data-i18n-ph="pop.tel" placeholder="Numero WhatsApp" aria-label="WhatsApp" hidden>
        <p class="pop-legal" data-i18n-html="pop.legal">Leggi la <a href="https://www.argentonero.shop/privacy-policy" target="_blank" rel="noopener">Privacy Policy</a> e la <a href="https://www.argentonero.shop/about-1" target="_blank" rel="noopener">Cookie Policy</a>.</p>
        <button type="submit" class="mono" data-i18n="pop.btn">Iscriviti</button>
      </form>
      <p class="pop-ok mono" data-i18n="pop.ok">Grazie, ci sei dentro. A presto.</p>
      <button class="pop-no mono" type="button" data-pop-close data-i18n="pop.no">No, grazie</button>
    </div>
  </div>
</div>
"""

page('index.html', 'Argento Nero | Gioielli in argento 925 fatti a mano in Italia',
     'Argento Nero crea anelli, fedi e collane in argento 925 fatti a mano in Italia, nickel free, con pietre naturali. Stile gotico e rock, realizzazioni su misura.',
     hero_e + PHRASE + ed2 + BESTSELLER + DETAIL + featured + POPUP, cls='home')

# ---------- 4 PROPOSTE PER LA HERO (pagine separate: la home non cambia) ----------
PROPBAR = """<nav class="prop-bar mono" aria-label="Proposte">
  <a href="index.html">Attuale</a><a href="home-a.html">A</a><a href="home-b.html">B</a><a href="home-c.html">C</a><a href="home-d.html">D</a>
</nav>
"""
def vhero(cls, extra=''):
    h = hero.replace('<section class="hero">', '<section class="hero ' + cls + '">')
    return h.replace('    <div class="banner-txt">', extra + '    <div class="banner-txt">', 1)
STATS = """    <div class="vA-stats" aria-hidden="true">
      <div><b>925</b><span data-i18n="st.1">Argento</span></div>
      <div><b>0%</b><span data-i18n="st.2">Nichel</span></div>
      <div><b>100%</b><span data-i18n="st.3">A mano</span></div>
      <div><b>IT</b><span>Monte San Savino</span></div>
    </div>
"""
TILES = """    <div class="vD-tiles">
      <p class="mono vD-lab" data-i18n="bs.title">Best seller</p>
      <div class="vD-row">
        <a class="vD-tile" data-pid="uroboro" href="#"><img alt=""><span class="mono nm"></span><span class="mono pr"></span></a>
        <a class="vD-tile" data-pid="creazione-adamo" href="#"><img alt=""><span class="mono nm"></span><span class="mono pr"></span></a>
        <a class="vD-tile" data-pid="santa-lacrima" href="#"><img alt=""><span class="mono nm"></span><span class="mono pr"></span></a>
      </div>
    </div>
"""
hero_c = """<section class="hero vC">
  <div class="vC-left">
    <p class="mono" data-i18n="hero.tag">[Argento 925 · Fatto a mano in Italia]</p>
    <h1 class="wordmark"><span>Argento</span> <span>Nero</span></h1>
    <p class="banner-sub" data-i18n="hero.sub">Anelli, fedi e collane modellati in 3D e rifiniti a mano in Italia, con pietre naturali e finitura anticata. Gotico, rock, mai banale.</p>
    <a class="btn" href="#dichiarazione" data-i18n="hero.cta1">Scopri Argento Nero ↓</a>
  </div>
  <div class="vC-right"><img src="assets/reference/ambientazione-mani.webp" alt="Mani che coprono il volto, con anelli in argento 925 e un bracciale a catena"></div>
</section>
"""
variants = {
  'a': vhero('vA', STATS),
  'b': vhero('vB'),
  'c': hero_c,
  'd': vhero('vD', TILES),
}
for k, h in variants.items():
    page('home-' + k + '.html', 'Argento Nero | Proposta ' + k.upper(), 'Proposta ' + k.upper() + ' per la home di Argento Nero.',
         PROPBAR + h + PHRASE + ed2 + BESTSELLER + DETAIL + featured, cls='home')

# ---------- PROVA: nome dietro la persona (pagina separata, la home non cambia) ----------
hero_depth = '''<section class="hero hero-depth">
  <div class="hd-stage">
    <img class="hd-bg" src="assets/reference/ambientazione-mani.webp" alt="Mani che coprono il volto, con anelli in argento 925 e un bracciale a catena">
    <div class="hd-wordbox"><h1 class="hd-word" data-fit><span>Argento</span> <span>Nero</span></h1></div>
    <img class="hd-fg" src="assets/reference/ambientazione-mani-soggetto.webp" alt="" aria-hidden="true">
  </div>
  <div class="hd-under">
    <p class="mono" data-i18n="hero.tag">[Argento 925 · Fatto a mano in Italia]</p>
    <p class="banner-sub" data-i18n="hero.sub">Anelli, fedi e collane modellati in 3D e rifiniti a mano in Italia.</p>
    <a class="btn" href="catalogo.html" data-i18n="hero.cta3">Scopri la collezione</a>
  </div>
</section>
'''
page('hero-prova.html', 'Argento Nero | Prova hero', 'Prova: nome dietro la persona.', hero_depth, cls='home')

# ---------- CATALOGO ----------
catalogo = '''<section class="cs-hero cat-hero">
  <img class="cs-bg" src="assets/reference/ambientazione-catalogo.webp" alt="Anelli e catena in argento su roccia scura con un ramo di spine">
  <div class="cs-txt">
    <h1 class="d-title huge" data-i18n="cat.title">Catalogo</h1>
    <p class="cs-sub" data-i18n="cat.sub">Dodici creazioni in argento 925, tutte nickel free e consegnate nel packaging firmato Argento Nero.</p>
  </div>
</section>
<div class="ticker mono" aria-hidden="true"><div class="tk-track" data-i18n-html="tk4.t"></div></div>
<section class="catalog" id="catalogo">
  <div class="filters mono">
    <div class="tabs" id="tabs">
      <button class="on" data-f="tutti" data-i18n="f.all">Tutti</button>
      <button data-f="anelli" data-i18n="f.rings">Anelli</button>
      <button data-f="collane" data-i18n="f.necklaces">Collane</button>
    </div>
    <div class="chips" id="chips">
      <button class="on" data-t="tutti" data-i18n="t.all">Tutte le storie</button>
      <button data-t="pietre" data-i18n="t.stones">Pietre naturali</button>
      <button data-t="sacro" data-i18n="t.sacred">Sacro e mito</button>
      <button data-t="rock" data-i18n="t.rock">Rock e biker</button>
      <button data-t="fedi" data-i18n="t.bands">Fedi</button>
    </div>
  </div>
  <p class="mono count" id="count"></p>
  <div class="list grid" id="list"></div>
</section>
'''
page('catalogo.html', 'Catalogo | Anelli, fedi e collane in argento 925 | Argento Nero',
     'Catalogo Argento Nero: anelli, fedi e collane in argento 925 fatti a mano in Italia, con labradorite, ametista e quarzo whisky.', catalogo)

# ---------- SCHEDA PRODOTTO ----------
prodotto = '''<section class="pp-sec page-top">
  <p class="mono crumb"><a href="catalogo.html" data-i18n="cat.title">Catalogo</a> / <span id="crumbName"></span></p>
  <div class="pp" id="pp"></div>
  <div class="rel">
    <div class="cat-head"><h2 class="d-title" data-i18n="pp.rel">Potrebbe piacerti</h2></div>
    <div class="list grid" id="related"></div>
  </div>
</section>
'''
page('prodotto.html', 'Prodotto | Argento Nero', 'Scheda prodotto Argento Nero: gioiello in argento 925 fatto a mano in Italia.', prodotto, cls='sub product')

# ---------- SU MISURA ----------
form = '''<section class="cu-form-sec cu-slim">
  <div class="cu-wrap">
    <div>
      <h2 class="d-title" data-i18n="cu.h">Il tuo gioiello comincia qui</h2>
      <p class="c-text" data-i18n="cu.p">Compila e ti apriamo WhatsApp con il messaggio già pronto.</p>
    </div>
    <form class="cu-form" id="cuForm">
      <label><span class="mono" data-i18n="cu.type">Che cosa vuoi creare?</span>
        <select id="cuType"><option value="ring" data-i18n="cu.o1">Anello</option><option value="band" data-i18n="cu.o2">Fede</option><option value="neck" data-i18n="cu.o3">Collana o catena</option><option value="other" data-i18n="cu.o4">Altro</option></select></label>
      <label><span class="mono" data-i18n="cu.size">Misura (se la conosci)</span><input id="cuSize" type="text" placeholder="es. 18"><a class="cu-help mono" href="taglie.html" data-i18n="cu.sizehelp">Non la sai? Guida alle taglie →</a></label>
      <label class="full"><span class="mono" data-i18n="cu.idea">La tua idea</span><textarea id="cuIdea" rows="5" data-i18n-ph="cu.idea.ph"></textarea></label>
      <button class="btn full" type="submit" data-i18n="cu.send">Invia su WhatsApp</button>
    </form>
  </div>
</section>
'''
custom_page = '''<section class="cu-steps" id="su-misura">
  <ol>
    <li><b class="mono">01</b><span data-i18n="c.s1">Ci racconti l'idea o mandi un riferimento</span></li>
    <li><b class="mono">02</b><span data-i18n="c.s2">Disegniamo e approviamo insieme il progetto</span></li>
    <li><b class="mono">03</b><span data-i18n="c.s3">Realizziamo a mano in Italia e spediamo</span></li>
  </ol>
</section>
'''
su_hero = '''<section class="cs-hero cu-hero">
  <img class="cs-bg" src="assets/reference/ambientazione-su-misura-disegno.webp" alt="Anello in argento 925 con rilievo di due mani, accanto al suo disegno tecnico a matita con misure e dettagli">
  <div class="cs-txt">
    <p class="mono crumb"><span data-i18n="c.tag2">Progetti personalizzati</span></p>
    <h1 class="d-title huge" data-i18n-html="c.title">Il tuo pezzo,<br>disegnato da zero.</h1>
  </div>
</section>
<div class="ticker mono" aria-hidden="true"><div class="tk-track" data-i18n-html="tk.t"></div></div>
'''
page('su-misura.html', 'Gioielli su misura in argento 925 | Argento Nero',
     'Crea un gioiello personalizzato in argento 925: ci racconti l\'idea, disegniamo il progetto insieme e lo realizziamo a mano in Italia.', su_hero + custom_page + form)

# ---------- TAGLIE ----------
tab = '''<section class="sz-table">
  <h2 class="d-title" data-i18n="z.table">Tabella completa</h2>
  <div class="table-wrap">
    <table class="size-table">
      <thead><tr><th data-i18n="z.t1">Misura IT</th><th data-i18n="z.t2">Diametro (mm)</th><th data-i18n="z.t3">Circonferenza (mm)</th><th data-i18n="z.t4">Misura USA</th></tr></thead>
      <tbody id="sizeRows"></tbody>
    </table>
  </div>
</section>
'''
tg_hero = '''<section class="tg-hero">
  <img class="tg-bg" src="assets/reference/ambientazione-mano-anello.webp" alt="Una mano regge un anello in argento sospeso">
  <div class="tg-txt">
    <h1 class="d-title huge" data-i18n="z.title">Guida alle taglie</h1>
    <p class="tg-sub" data-i18n="z.hsub">Trova la misura giusta del tuo anello, da casa.</p>
  </div>
</section>
<div class="ticker mono" aria-hidden="true"><div class="tk-track" data-i18n-html="tk3.t"></div></div>
'''
page('taglie.html', 'Guida alle taglie degli anelli | Argento Nero',
     'Come trovare la taglia del tuo anello: misura il diametro o la circonferenza e scopri la misura italiana. Realizziamo ogni taglia su richiesta.', tg_hero + taglie + tab)

# ---------- VIDEO ----------
page('video.html', 'Video e reel | Argento Nero',
     'Il laboratorio Argento Nero in video: la lavorazione dell\'argento 925, i gesti e i dettagli dei nostri gioielli.', video)

# ---------- FAQ ----------
faq_hero = '''<section class="cs-hero cat-hero">
  <img class="cs-bg" src="assets/reference/ambientazione-faq.webp" alt="Anello in argento con grande pietra sfaccettata su roccia scura">
  <div class="cs-txt">
    <h1 class="d-title huge">FAQ</h1>
    <p class="cs-sub" data-i18n="fq.sub">Materiali, taglie, spedizioni e cura dell'argento: le risposte alle domande più frequenti.</p>
  </div>
</section>
<div class="ticker mono" aria-hidden="true"><div class="tk-track" data-i18n-html="tk5.t"></div></div>
'''
page('faq.html', 'Domande frequenti | Argento Nero',
     'Materiali, taglie, spedizioni, finitura anticata e cura dell\'argento: le risposte alle domande più frequenti su Argento Nero.', faq_hero + re.sub(r'\s*<h2 class="d-title">FAQ</h2>', '', faq))

# ---------- CONTATTI ----------
contatti = '''<section class="cs-hero cat-hero ct-hero">
  <img class="cs-bg" src="assets/reference/ambientazione-contatti.webp" alt="Dettaglio ravvicinato di rami di spine in bianco e nero">
  <div class="cs-txt">
    <h1 class="d-title huge" data-i18n="ct.title">Contatti</h1>
    <p class="cs-sub" data-i18n="ct.sub">Scrivici per un'informazione, una misura o un progetto su misura: rispondiamo entro 48 ore.</p>
  </div>
</section>
<div class="ticker mono" aria-hidden="true"><div class="tk-track" data-i18n-html="tk6.t"></div></div>
<section class="contact-page">
  <div class="ct-grid">
    <a class="ct-cell" data-wa="wa.generic" href="#" target="_blank" rel="noopener">
      <span class="mono" data-i18n="ct.wa.l">[WhatsApp]</span>
      <b data-i18n="ct.wa.t">Scrivici su WhatsApp</b>
      <span class="ct-go">→</span>
    </a>
    <a class="ct-cell" href="https://www.instagram.com/argentonero_/?hl=it" target="_blank" rel="noopener">
      <span class="mono">[Instagram]</span>
      <b data-i18n="ct.ig.t">Seguici su Instagram</b>
      <span class="ct-go">→</span>
    </a>
    <a class="ct-cell" href="mailto:ordini@argentonero.shop">
      <span class="mono">[Email]</span>
      <b>ordini@argentonero.shop</b>
      <span class="ct-go">→</span>
    </a>
    <a class="ct-cell" href="https://www.facebook.com/people/Argento-Nero/100090586269687/" target="_blank" rel="noopener">
      <span class="mono">[Facebook]</span>
      <b data-i18n="ct.fb.t">Seguici su Facebook</b>
      <span class="ct-go">→</span>
    </a>
    <a class="ct-cell" href="su-misura.html">
      <span class="mono" data-i18n="ct.cu.l">[Su misura]</span>
      <b data-i18n="ct.cu.t">Raccontaci il tuo progetto</b>
      <span class="ct-go">→</span>
    </a>
    <a class="ct-cell" href="https://www.google.com/maps/search/?api=1&query=Via+XXV+Aprile+90A+52048+Monte+San+Savino+AR" target="_blank" rel="noopener">
      <span class="mono" data-i18n="ct.where.l">[Sede]</span>
      <b data-i18n="ft.addr">Via XXV Aprile, 90A, 52048 Monte San Savino AR</b>
      <span class="ct-go" data-i18n="ct.map">Apri la mappa →</span>
    </a>
  </div>
</section>
'''
page('contatti.html', 'Contatti | Argento Nero',
     'Contatta Argento Nero: WhatsApp, Instagram e sede a Monte San Savino (Arezzo). Scrivici per informazioni, misure e progetti su misura.', contatti)

# ---------- CHI SIAMO ----------
ED1_CHI = ed1.replace('id="manifesto"', '')
ED1_CHI, n = re.subn(r'<img src="assets/reference/post-spine\.webp"[^>]*>', '<img class="ph-uro" src="assets/reference/ambientazione-uroboro.webp" alt="Anello Uroboro in argento 925, un serpente che si morde la coda, su roccia scura" loading="lazy">', ED1_CHI)
assert n == 1
chi = '''<section class="cs-hero">
  <img class="cs-bg" src="assets/reference/ambientazione-collo-croce.webp" alt="Silhouette di una donna con un orecchino a croce e un collare in argento">
  <div class="cs-txt">
    <h1 class="d-title huge" data-i18n="ab.title">Chi siamo</h1>
    <p class="cs-sub" data-i18n="ab.sub">Gioielli gotici in argento 925, modellati in 3D e rifiniti a mano in Italia.</p>
  </div>
</section>
<div class="ticker mono" aria-hidden="true"><div class="tk-track" data-i18n-html="tk2.t"></div></div>
<section class="ed ap-ed">
  <div class="ed-paper ap-paper">
    <h2 class="ed-h" data-i18n-html="ab2.h">Fatto a mano.<br>Pensato per restare.</h2>
    <div class="ap-cols">
      <p data-i18n="ab.p1"></p>
      <p data-i18n="ab.p2"></p>
      <p data-i18n="ab2.p3"></p>
    </div>
    <a class="link" href="su-misura.html" data-i18n="ab.cta">Crea il tuo pezzo →</a>
  </div>
</section>
''' + ED1_CHI + '''<section class="process proc-list">
  <h2 class="d-title" data-i18n="ab2.proc">Dal disegno al dito</h2>
  <ol class="sz-how">
    <li><b>01</b><div><h3 data-i18n="ab2.s1t">Disegno</h3><p data-i18n="ab2.s1p"></p></div></li>
    <li><b>02</b><div><h3 data-i18n="ab2.s2t">Modello</h3><p data-i18n="ab2.s2p"></p></div></li>
    <li><b>03</b><div><h3 data-i18n="ab2.s3t">Fusione</h3><p data-i18n="ab2.s3p"></p></div></li>
    <li><b>04</b><div><h3 data-i18n="ab2.s4t">Finitura a mano</h3><p data-i18n="ab2.s4p"></p></div></li>
  </ol>
</section>
<section class="materials">
  <h2 class="d-title" data-i18n="ab2.mat">Materiali</h2>
  <div class="mats">
    <div class="mat"><h3 data-i18n="ab2.m1t">Argento 925</h3><p data-i18n="ab2.m1p"></p></div>
    <div class="mat"><h3 data-i18n="ab2.m2t">Nickel free</h3><p data-i18n="ab2.m2p"></p></div>
    <div class="mat"><h3 data-i18n="ab2.m3t">Pietre naturali</h3><p data-i18n="ab2.m3p"></p></div>
  </div>
</section>
'''
page('chi-siamo.html', 'Chi siamo | Argento Nero, gioielli in argento 925 fatti a mano',
     'Argento Nero è un marchio di gioielli in argento 925 nato dal gotico, dal rock e dall\'artigianato italiano. Scopri il processo e i materiali.', chi)
print('ok')
