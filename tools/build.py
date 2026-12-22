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
      <a href="copritappo.html" data-i18n="nav.moto">[Moto]</a>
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
  <div class="mm-group" id="mmCat">
    <button type="button" class="mm-toggle" aria-expanded="false" aria-controls="mmSub"><span data-i18n="nav.catalog">[Catalogo]</span><i aria-hidden="true"></i></button>
    <div class="mm-sub" id="mmSub">
      <a href="catalogo.html" data-i18n="nav.all">[Tutto il catalogo]</a>
      <a href="catalogo.html?cat=anelli" data-i18n="nav.rings">[Anelli]</a>
      <a href="catalogo.html?cat=collane" data-i18n="nav.necklaces">[Collane]</a>
      <a href="catalogo.html?cat=bracciali" data-i18n="nav.bracelets">[Bracciali]</a>
    </div>
  </div>
  <a href="copritappo.html" data-i18n="nav.moto">[Moto]</a>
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
    <p class="ft-legal"><a href="privacy.html">Privacy</a><a href="cookie.html">Cookie</a><a href="#" id="ckManage" data-i18n="ft.ck">Gestisci cookie</a><a href="spedizioni-resi.html#spedizioni" data-i18n="ft.ship">Spedizioni</a><a href="spedizioni-resi.html#resi" data-i18n="ft.returns">Resi e rimborsi</a><span>© 2026 Argento Nero</span></p>
  </div>
</footer>

<script src="js/de.js?v=@@V@@"></script>
<script src="js/cart.js?v=@@V@@"></script>
<script src="/api/catalog.js?v=@@V@@"></script>
<script src="js/main.js?v=@@V@@"></script>
<script src="js/cookies.js?v=@@V@@"></script>
</body>
</html>
'''

def page(name, title, desc, body, cls='sub'):
    html = HEAD.format(title=title, desc=desc, page=name.replace('.html', ''), cls=cls, v=VER) + body + FOOT.replace('@@V@@', VER)
    html = html.replace('@@V@@', VER)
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
MOTO = '''<!-- NON SOLO GIOIELLI: pannelli chiari ai lati, immagine al centro -->
<section class="ed ed2 duo2" id="moto">
  <div class="ed-paper statement">
    <svg class="arr tl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><path d="M5 21V7h14M14.5 2.5 19 7l-4.5 4.5"/></svg><svg class="arr tr" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><path d="M5 21V7h14M14.5 2.5 19 7l-4.5 4.5"/></svg><svg class="arr bl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><path d="M5 21V7h14M14.5 2.5 19 7l-4.5 4.5"/></svg><svg class="arr br" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><path d="M5 21V7h14M14.5 2.5 19 7l-4.5 4.5"/></svg>
    <p class="mono mini" data-i18n="mv.tag">[Su misura · Moto]</p>
    <h2 class="ed-h c" data-i18n-html="mv.h2">Copri tappo<br>su misura</h2>
    <p class="duo2-p" data-i18n="mv.p">Disegnati con te, in 3D, fatti a mano.</p>
    <a class="btn duo2-btn" href="copritappo.html" data-i18n="mv.cta">Scopri i lavori</a>
  </div>
  <a class="duo2-mid" id="duoMid" href="copritappo.html" aria-label="Copri tappo su misura e profumo"><img class="on" data-href="copritappo.html" src="assets/products-cut/copritappo/hero-3x4.jpg" alt="Copri tappo in argento con un serpente in rilievo montato sul serbatoio di una Harley Davidson" loading="lazy"><picture><source media="(min-width:1001px)" srcset="assets/products-cut/profumo/ambientato-5x4.jpg"><img class="pf" data-href="profumo.html" src="assets/products-cut/profumo/1.jpg" alt="Profumo Oniricum Recuper" loading="lazy"></picture><span class="duo2-ind"><span class="duo2-it mono" data-s="0"><i></i><b data-i18n="nav.moto">[Moto]</b></span><span class="duo2-it mono" data-s="1"><i></i><b data-i18n="pf.tag">[Profumo]</b></span></span></a>
  <div class="ed-paper statement">
    <svg class="arr tl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><path d="M5 21V7h14M14.5 2.5 19 7l-4.5 4.5"/></svg><svg class="arr tr" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><path d="M5 21V7h14M14.5 2.5 19 7l-4.5 4.5"/></svg><svg class="arr bl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><path d="M5 21V7h14M14.5 2.5 19 7l-4.5 4.5"/></svg><svg class="arr br" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><path d="M5 21V7h14M14.5 2.5 19 7l-4.5 4.5"/></svg>
    <p class="mono mini" data-i18n="pf.tag">[Profumo]</p>
    <h2 class="ed-h c" data-i18n-html="pf.h">Oniricum<br>Recuper</h2>
    <p class="duo2-p" data-i18n="pf.p">Geranio, benzoino, cuoio, oud e ambra.</p>
    <a class="btn duo2-btn" href="profumo.html" data-i18n="pf.cta">Scopri il profumo</a>
  </div>
</section>

'''
OBJ = '''<!-- NON SOLO GIOIELLI -->
<section class="car-sec obj" id="oggetti">
  <div class="cat-head bs-head">
    <p class="mono mini" data-i18n="ob.tag">[Non solo gioielli]</p>
    <h2 class="d-title" data-i18n="ob.h">Per la casa e per te</h2>
    <p class="c-text" data-i18n="ob.p">Il copritappo e il profumo Argento Nero: due oggetti per portare lo stesso segno nella vita di tutti i giorni.</p>
  </div>
  <div class="list grid obj-grid" id="objGrid"></div>
  <div class="car-foot"><a class="viewall mono" href="catalogo.html?cat=oggetti" data-i18n="ob.all">[Vedi gli oggetti]</a></div>
</section>

'''
PHRASE = '''<!-- FRASE -->
<section class="phrase"><p class="d-title" data-i18n-html="ph.t">Disegnato in 3D, rifinito a mano: <br>per chi non passa inosservato.</p><p class="phrase-sig">Argento Nero</p></section>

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
     hero_e + PHRASE + ed2 + BESTSELLER + DETAIL + featured + MOTO + POPUP, cls='home')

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
    <p class="cs-sub" data-i18n="c.sub">Un gioiello unico, disegnato con te e fatto a mano in Italia.</p>
  </div>
</section>
<div class="ticker mono" aria-hidden="true"><div class="tk-track" data-i18n-html="tk.t"></div></div>
'''
page('su-misura.html', 'Gioielli su misura in argento 925 | Argento Nero',
     'Crea un gioiello personalizzato in argento 925: ci racconti l\'idea, disegniamo il progetto insieme e lo realizziamo a mano in Italia.', su_hero + custom_page + form)


# ---------- COPRITAPPO (pagina dedicata) ----------
ct_hero = '''<section class="ctp-hero">
  <div class="ctp-txt">
    <p class="mono crumb"><span data-i18n="ct2.tag">[Su misura · Moto]</span></p>
    <h1 class="d-title huge" data-i18n-html="ct2.title">Il tuo copri tappo,<br>disegnato da zero.</h1>
    <p class="cs-sub" data-i18n="ct2.sub">Una customizzazione davvero unica per la tua Harley Davidson.</p>
    <div class="ctp-cta"><a class="btn" data-wa="wa.ct2" href="#" target="_blank" rel="noopener" data-i18n="ct2.cta">Scrivici su WhatsApp</a><a class="btn ghost" href="#come" data-i18n="ct2.see">Come funziona ↓</a></div>
  </div>
  <picture class="ctp-bg"><source media="(max-width:900px)" srcset="assets/products-cut/copritappo/hero-3x4.jpg"><img src="assets/products-cut/copritappo/hero-16x9.jpg" alt="Copri tappo in argento con un serpente in rilievo montato sul serbatoio nero di una Harley Davidson"></picture>
</section>
<div class="ticker mono" aria-hidden="true"><div class="tk-track" data-i18n-html="tk7.t"></div></div>
<section class="ctp-how" id="come">
  <h2 class="d-title" data-i18n="ct2.how">Come funziona</h2>
  <ol>
    <li><b class="mono">01</b><h3 data-i18n="ct2.s1t">Ci racconti l'idea</h3><p data-i18n="ct2.s1p">Mostraci o descrivici la tua idea.</p></li>
    <li><b class="mono">02</b><h3 data-i18n="ct2.s2t">Valutiamo le opzioni</h3><p data-i18n="ct2.s2p">Guardiamo insieme cosa è fattibile per ottenere quello che desideri.</p></li>
    <li><b class="mono">03</b><h3 data-i18n="ct2.s3t">Progetto in 3D</h3><p data-i18n="ct2.s3p">Elaboriamo il progetto e ti mostriamo direttamente in 3D la tua creazione.</p></li>
    <li><b class="mono">04</b><h3 data-i18n="ct2.s4t">Aggiustamenti</h3><p data-i18n="ct2.s4p">Discutiamo modifiche e dettagli finché il risultato non è perfetto per te.</p></li>
    <li><b class="mono">05</b><h3 data-i18n="ct2.s5t">Realizzazione a mano</h3><p data-i18n="ct2.s5p">Dopo l'approvazione definitiva realizziamo il copri tappo con metodi artigianali.</p></li>
  </ol>
</section>
<section class="ctp-gmg">
  <figure><img src="assets/products-cut/copritappo/lavori/1-bn.jpg" alt="Un cliente mostra un copri tappo con la scimmia" loading="lazy"></figure>
  <figure><img src="assets/products-cut/copritappo/lavori/3-bn.jpg" alt="Copri tappo con la scimmia su una mensola" loading="lazy"></figure>
  <div><p class="mono">[<span data-i18n="ct2.gt">Collaborazioni</span>]</p><h2 class="ctp-gmlogo"><img src="assets/brand/partner/gasmonkey.png" alt="Gas Monkey Garage" width="555" height="60" loading="lazy"></h2><p data-i18n="ct2.gp">Abbiamo collaborato con Gas Monkey Garage, customizzatore americano protagonista su DMAX. Il progetto è tutto italiano e coperto da copyright.</p><p class="ctp-bl" data-i18n="ct2.bp2">Realizziamo anche fibbie per cinture su disegno.</p></div>
</section>
<section class="ctp-gal">
  <h2 class="d-title" data-i18n="ct2.gal">Dal disegno al pezzo</h2>
  <div class="ctp-anim" id="ctpAnim">
    <div class="ctp-stage">
      <img class="on" src="assets/products-cut/copritappo/4.jpg" alt="Disegno di un serpente con le fauci aperte" loading="lazy">
      <img src="assets/products-cut/copritappo/5.jpg" alt="Modello 3D del copri tappo con il serpente in rilievo" loading="lazy">
      <img src="assets/products-cut/copritappo/2.jpg" alt="Copri tappo con il serpente in rilievo tenuto tra le mani" loading="lazy">
    </div>
    <div class="ctp-steps mono">
      <button type="button" class="on" data-s="0"><b>01</b> <span data-i18n="ct2.g1">[Il disegno]</span></button>
      <button type="button" data-s="1"><b>02</b> <span data-i18n="ct2.g2">[Il modello 3D]</span></button>
      <button type="button" data-s="2"><b>03</b> <span data-i18n="ct2.g3">[Il pezzo realizzato]</span></button>
    </div>
  </div>
</section>
<section class="ctp-end">
  <h2 class="d-title" data-i18n-html="ct2.end">Hai un'idea<br>per il tuo serbatoio?</h2>
  <a class="btn" data-wa="wa.ct2" href="#" target="_blank" rel="noopener" data-i18n="ct2.cta">Scrivici su WhatsApp</a>
</section>
'''
page('copritappo.html', 'Copri tappo per serbatoio personalizzato, Harley Davidson | Argento Nero',
     'Crea il tuo copri tappo per serbatoio Harley Davidson: ci racconti l\'idea, lo disegniamo in 3D con te e lo realizziamo a mano.', ct_hero)

pf_page = '''<section class="pfp-hero">
  <div class="pfp-img"><picture><source media="(min-width:861px)" srcset="assets/products-cut/profumo/ambientato-5x4.jpg"><img src="assets/products-cut/profumo/1.jpg" alt="Profumo Oniricum Recuper con porta profumo e portachiavi in argento, fotografia in bianco e nero"></picture></div>
  <div class="pfp-info">
    <p class="mono" data-i18n="pg.tag">[Profumo]</p>
    <h1 class="d-title pfp-name">Oniricum Recuper</h1>
    <p class="pfp-lead" data-i18n="pg.lead">Il profumo che ti segue sempre.</p>
    <p class="pp-price">€ 48</p>
    <button class="btn" id="pfAdd" type="button" data-i18n="p.add">Aggiungi al carrello</button>
    <a class="btn ghost" data-wa="wa.pf" href="#" target="_blank" rel="noopener" data-i18n="p.ask">Chiedi su WhatsApp</a>
    <p class="pfp-p" data-i18n="pg.p1">p1</p>
    <p class="pfp-p" data-i18n="pg.p2">p2</p>
    <div class="pfp-feat"><div><svg class="pf-ic" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M20 5 H28 V11 H20 Z M16 11 H32 V19 H16 Z M14 19 H34 V43 H14 Z M20 28 H28 M20 34 H28"/></svg><div><h3 data-i18n="pg.f1t">Profumo 2 ml</h3><p data-i18n="pg.f1p">f1</p></div></div><div><svg class="pf-ic" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><circle cx="16" cy="16" r="9"/><path d="M22.5 22.5 L41 41 M33 33 L38 28 M37 37 L42 32"/></svg><div><h3 data-i18n="pg.f2t">Porta profumo e portachiavi</h3><p data-i18n="pg.f2p">f2</p></div></div><div><svg class="pf-ic" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M9 22 A15 15 0 0 1 37 14 M37 5 V14 H28 M39 26 A15 15 0 0 1 11 34 M11 43 V34 H20"/></svg><div><h3 data-i18n="pg.f3t">Riutilizzabile e sostituibile</h3><p data-i18n="pg.f3p">f3</p></div></div></div>
  </div>
</section>
<section class="pfn">
  <h2 data-i18n="pg.nt">Le note</h2>
  <div class="pfn-row"><h3 class="mono" data-i18n="pg.n1">Note di testa</h3><ul><li><svg class="pf-ic" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><circle cx="24.0" cy="13.0" r="8"/><circle cx="34.5" cy="20.6" r="8"/><circle cx="30.5" cy="32.9" r="8"/><circle cx="17.5" cy="32.9" r="8"/><circle cx="13.5" cy="20.6" r="8"/><circle cx="24" cy="24" r="3"/></svg><span data-i18n="pg.geranio">Geranio</span></li><li><svg class="pf-ic" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M24 3 C29 10 31.5 19 30.5 28 C30 33 27.5 36 25 37 V44 M24 3 C19 10 16.5 19 17.5 28 C18 33 20.5 36 23 37 V44 M21 44 H27 M24 10 L21 14 M24 10 L27 14 M24 18 L20.5 23 M24 18 L27.5 23 M24 26 L20 31 M24 26 L28 31"/></svg><span data-i18n="pg.cipresso">Cipresso</span></li><li class="blank" aria-hidden="true"><span>✦</span></li></ul></div>
  <div class="pfn-row"><h3 class="mono" data-i18n="pg.n2">Note di cuore</h3><ul><li><svg class="pf-ic" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M24 6 L38 14 V32 L24 42 L10 32 V14 Z M24 6 V42 M10 14 L24 22 L38 14 M10 32 L24 22 L38 32"/></svg><span data-i18n="pg.benzoino">Benzoino</span></li><li><svg class="pf-ic" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M14 7 H34 L40 24 L34 41 H14 L8 24 Z M17 15 V22 M17 28 V33 M24 12 V19 M24 25 V36 M31 15 V22 M31 28 V33"/></svg><span data-i18n="pg.betulla">Betulla</span></li><li><svg class="pf-ic" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><circle cx="24" cy="5" r="2.2"/><path d="M24 7.2 V17 M11 29 C11 21 17 17 24 17 C31 17 37 21 37 29 Z M9 29 H39 C39 37 33 43 24 43 C15 43 9 37 9 29 Z M20 43 L18 46 H30 L28 43 M17 15 C14 12 19 10 16 6 M31 15 C28 12 33 10 30 6"/><circle cx="19" cy="24" r="1"/><circle cx="24" cy="22" r="1"/><circle cx="29" cy="24" r="1"/></svg><span data-i18n="pg.incenso">Incenso</span></li></ul></div>
  <div class="pfn-row"><h3 class="mono" data-i18n="pg.n3">Note di fondo</h3><ul><li><svg class="pf-ic" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M8 13 C14 9 20 13 26 10 C32 7 38 11 40 16 C42 22 38 26 40 32 C38 38 30 38 24 40 C18 42 12 38 9 34 C6 28 10 21 8 13 Z"/><path d="M13 18 C18 15 22 18 26 16 C31 14 35 17 36 20 C37 24 34 27 36 31 C34 34 29 34 24 36 C19 37 15 34 13 31 C11 27 14 23 13 18 Z" stroke-dasharray="2.6 2.6"/></svg><span data-i18n="pg.cuoio">Cuoio</span></li><li><svg class="pf-ic" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M7 18 L14 11 L22 14 L30 9 L40 14 L41 30 L34 37 L24 34 L16 39 L7 32 Z M11 21 C17 19 24 23 37 19 M10 26 C17 24 26 28 38 25 M11 31 C17 30 24 32 33 31"/><ellipse cx="24" cy="26" rx="3.2" ry="2.2"/></svg><span data-i18n="pg.oud">Oud</span></li><li><svg class="pf-ic" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M24 5 L40 16 L34 40 H14 L8 16 Z M8 16 H40 M24 5 L18 16 L24 40 L30 16 Z"/></svg><span data-i18n="pg.ambra">Ambra</span></li></ul></div>
</section>
<section class="pfp-less"><p class="d-title">Less is more.</p></section>
'''
page('profumo.html', 'Profumo Oniricum Recuper con porta profumo portachiavi | Argento Nero',
     'Oniricum Recuper: profumo da 2 ml con porta profumo in argento e portachiavi, riutilizzabile e sostituibile. Note di geranio, cipresso, benzoino, cuoio, oud e ambra.', pf_page)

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
    <a class="ct-cell" href="mailto:ordini@argentonero.shop">
      <span class="mono">[Email]</span>
      <b>ordini@argentonero.shop</b>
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
# AREA CLIENTE SPENTA (04/12): per riattivarla togliere il commento e rimettere il link nell'header.
# page('account.html', 'Il mio account | Argento Nero', 'Area cliente: i tuoi ordini e il tracking della spedizione.',
# '<section class="acc"><p class="mono" style="opacity:.7;margin:0 0 10px">[ACCOUNT]</p><div id="acc"></div></section><script src="js/account.js?v=@@V@@"></script>')
page('spedizioni-resi.html', 'Spedizioni e resi | Argento Nero', 'Tempi di lavorazione, costi di spedizione, dazi, diritto di recesso e resi di Argento Nero.',
 '''<section class="acc pol">
<p class="mono" style="opacity:.7;margin:0 0 10px">[SPEDIZIONI E RESI]</p>
<p class="pol-note" id="polNote" hidden></p>
<h2 class="acc-h" id="spedizioni">Spedizioni</h2>
<div class="pol-b">
<h3>Costi</h3>
<p>Italia: 6,50 € con corriere espresso, consegna in 24/48 ore dall'avvenuta spedizione. Spedizione gratuita per ordini da 100 € in su.</p>
<p>Resto del mondo: Spedizione Express 12,00 €, consegna in 3/5 giorni lavorativi.</p>
<h3>Tempo di lavorazione</h3>
<p>Il tempo necessario per preparare un ordine per la spedizione varia da 7 a 15 giorni lavorativi. Per dettagli, verifica i singoli articoli. La spedizione avviene 1 o 2 giorni lavorativi dopo il tempo di lavorazione.</p>
<h3>Tempi di spedizione previsti</h3>
<p>Faremo del nostro meglio per rispettare i tempi di spedizione previsti, ma non possiamo garantirli. I tempi effettivi di consegna dipendono dal metodo di spedizione scelto.</p>
<h3>Dazi doganali e imposte sulle importazioni</h3>
<p>Gli acquirenti sono responsabili degli eventuali diritti doganali applicabili. Non siamo responsabili degli eventuali ritardi causati dai controlli doganali.</p>
</div>
<h2 class="acc-h" id="resi" style="margin-top:56px">Resi e rimborsi</h2>
<div class="pol-b">
<h3>Diritto di recesso</h3>
<p>Se hai acquistato un gioiello tramite questo sito e vuoi effettuare il reso (e non il cambio), puoi esercitare il diritto di recesso entro 14 giorni continuativi dal giorno del ricevimento dell'articolo. Il recesso può riguardare tutti i gioielli acquistati o solo una parte.</p>
<p>Scrivi a <a href="mailto:ordini@argentonero.shop">ordini@argentonero.shop</a> con oggetto "Reso ordine numero #… (5 cifre)". Comunicazione e spedizione devono avvenire entro 14 giorni continuativi dal ricevimento della merce, altrimenti non verranno prese in carico. Ti consigliamo comunque di contattarci per facilitare la procedura.</p>
<h3>Come restituire</h3>
<p>Le spese di reso sono a carico del cliente. La spedizione va inviata a: Golden Eyes S.r.l., Via XXV Aprile, 52048 Monte San Savino (AR), entro 14 giorni continuativi dal ricevimento; fa fede la data di consegna registrata dal corriere. Per l'estero la spedizione di reso è a carico del cliente, compresi oneri e dazi doganali.</p>
<h3>Rimborso</h3>
<p>Il rimborso avviene con la stessa modalità di pagamento usata dal cliente, una volta ricevuto il reso e se rispetta le condizioni: stesse condizioni in cui è stato spedito, intatto, senza segni di usura, nella confezione originale e con il sigillo di garanzia. Lo storno avviene quando l'oggetto è stato consegnato presso la sede di Golden Eyes S.r.l., dove viene ispezionato.</p>
<p>L'importo viene riaccreditato entro 7 giorni lavorativi dalla comunicazione di accettazione, sullo stesso conto usato per l'acquisto. Le spese di spedizione sono escluse dal rimborso. Sono escluse anche le spese di incisione "pantografo interna", se presenti nell'ordine, perché già eseguite. In caso di spedizione gratuita per ordini di un certo importo, se l'ordine viene restituito i costi di spedizione vengono scalati dall'importo rimborsato.</p>
<p>Golden Eyes S.r.l. si riserva il diritto di rifiutare le restituzioni fuori dal limite di tempo, se i gioielli non sono nelle stesse condizioni in cui sono stati inviati o sono privi del sigillo di garanzia, e può negare il rimborso finché non riceve la merce o la prova dell'avvenuta restituzione.</p>
<h3>Esclusioni</h3>
<p>Per ragioni di igiene e sicurezza gli orecchini non possono essere cambiati né resi. Sono esclusi da resi e cambi le carte regalo e tutti i prodotti personalizzati (su misura, con incisioni, personalizzati nel design).</p>
<h3>Cancellazione di un ordine</h3>
<p>Puoi annullare gratuitamente e senza dare spiegazioni qualsiasi ordine di un prodotto non personalizzato, fino a quando non è contrassegnato come completato.</p>
</div></section>
<script>(function(){var l='it';try{l=localStorage.getItem('an-lang')||'it'}catch(e){}var n=document.getElementById('polNote');if(l!=='it'){n.hidden=false;n.textContent=l==='de'?'Die Übersetzung dieser Seite folgt. Es gilt der italienische Text.':'Translation of this page coming soon. The Italian text applies.'}})();</script>''')
page('carrello.html', 'Carrello | Argento Nero', 'Il tuo carrello Argento Nero.',
 '<section class="acc"><p class="mono" style="opacity:.7;margin:0 0 10px">[CARRELLO]</p><div id="cartPage"></div></section><script src="js/carrello.js?v=@@V@@"></script>')
page('pagamento.html', 'Pagamento | Argento Nero', 'Pagamento sicuro.',
 '<section class="acc"><p class="mono" style="opacity:.7;margin:0 0 10px">[PAGAMENTO]</p><div id="payPage"><p class="acc-m">…</p></div></section><script src="js/pagamento.js?v=@@V@@"></script>')
page('grazie.html', 'Grazie | Argento Nero', 'Ordine ricevuto.',
 '''<section class="acc"><p class="mono" style="opacity:.7;margin:0 0 10px">[ORDINE]</p><div id="thx"><p>…</p></div></section>
<script>(function(){var l='it';try{l=localStorage.getItem('an-lang')||'it'}catch(e){}
var T={it:{ok:'Grazie! Ordine ricevuto',n:'Numero ordine',m:'Ti scriveremo quando il tuo pezzo sarà in spedizione. Riceverai tutto via email: conserva il numero d\\'ordine.',a:'',h:'Torna alla home',w:'Pagamento non ancora confermato. Se hai pagato, controlla la tua email tra qualche minuto o scrivici.',e:'Ordine non trovato.'},
en:{ok:'Thank you! Order received',n:'Order number',m:'We will write to you when your piece ships. You will get everything by email: keep your order number.',a:'',h:'Back to home',w:'Payment not confirmed yet. If you paid, check your email in a few minutes or contact us.',e:'Order not found.'},
de:{ok:'Danke! Bestellung erhalten',n:'Bestellnummer',m:'Wir schreiben dir, sobald dein Stück versendet wird. Alles Weitere erhältst du per E-Mail: bewahre die Bestellnummer auf.',a:'',h:'Zur Startseite',w:'Zahlung noch nicht bestätigt. Falls du bezahlt hast, schau in einigen Minuten in deine E-Mails oder kontaktiere uns.',e:'Bestellung nicht gefunden.'}}[l]||{};
var q=location.search||'';fetch('/api/checkout/confirm'+q).then(function(r){return r.json().then(function(j){return[r.ok,j]})}).then(function(x){var d=document.getElementById('thx');
if(!x[0]){d.innerHTML='<h2 class="acc-h">'+T.e+'</h2>';return}
if(x[1].paid){try{localStorage.removeItem('an-cart2')}catch(e){}var cn=document.getElementById('cartN');if(cn)cn.textContent='0';var cb=document.getElementById('cartBtn');if(cb)cb.classList.remove('has');d.innerHTML='<h2 class="acc-h">'+T.ok+'</h2><p class="acc-m">'+T.n+': <b>'+x[1].number+'</b></p><p style="max-width:52ch;line-height:1.6">'+T.m+'</p><p style="display:flex;gap:10px;flex-wrap:wrap;margin-top:22px"><a class="btn" href="index.html">'+T.h+'</a></p>'}
else d.innerHTML='<h2 class="acc-h">'+x[1].number+'</h2><p>'+T.w+'</p>'})})();</script>''')
page('privacy.html', 'Privacy | Argento Nero', 'Informativa sul trattamento dei dati personali di Argento Nero.',
 '''<section class="acc pol"><p class="mono" style="opacity:.7;margin:0 0 10px">[PRIVACY]</p><p class="pol-note" id="polNote" hidden></p>
<h2 class="acc-h">Informativa sulla privacy</h2>
<div class="pol-b">
<p>Informativa sul trattamento dei dati personali ai sensi del Regolamento (UE) 2016/679 (GDPR).</p>
<h3>Titolare del trattamento</h3>
<p>Golden Eyes S.r.l., Via XXV Aprile 90A, 52048 Monte San Savino (AR). Contatti: <a href="mailto:ordini@argentonero.shop">ordini@argentonero.shop</a> · tel. +39 392 276 6791 · modulo contatti del sito.</p>
<h3>Quali dati trattiamo e perché</h3>
<p><b>Acquisti sul sito.</b> Nome, email, indirizzo di spedizione, telefono e dati dell'ordine servono per concludere il contratto di vendita, spedire, emettere i documenti fiscali e adempiere agli obblighi di legge (amministrativi, contabili, fiscali). Base giuridica: esecuzione del contratto e obbligo legale. Conferire questi dati è necessario per acquistare.</p>
<p><b>Marketing (facoltativo).</b> Solo con il tuo consenso possiamo inviarti newsletter, novità e anteprime sui nostri prodotti. Puoi revocare il consenso in ogni momento dal link in fondo a ogni email o scrivendoci. Base giuridica: consenso.</p>
<p><b>Vendita di prodotti simili (soft spam).</b> Possiamo usare l'email che ci hai dato con un acquisto per proporti prodotti analoghi, senza chiedere il consenso, finché non ti opponi. Puoi opporti in ogni momento. Base giuridica: legittimo interesse.</p>
<p><b>Richieste di assistenza.</b> Usiamo i dati che ci invii (email, telefono, WhatsApp, modulo contatti) per risponderti. Base giuridica: legittimo interesse a dare seguito alle richieste.</p>
<h3>Pagamenti</h3>
<p>Il pagamento avviene su una pagina sicura di Stripe Payments Europe Ltd. (carte, Apple Pay, Google Pay e altri metodi attivi). I dati della carta sono inseriti direttamente su Stripe, che agisce come titolare autonomo del trattamento, e non passano dai nostri server. Possiamo ricevere da Stripe l'esito del pagamento, nome, email, telefono e indirizzo di spedizione. In caso di rimborso potremo chiederti le coordinate bancarie solo se il rimborso non è possibile sul metodo di pagamento originale.</p>
<h3>Dati particolari o giudiziari</h3>
<p>Non trattiamo dati particolari né giudiziari.</p>
<h3>Modalità del trattamento</h3>
<p>Il trattamento avviene con strumenti elettronici e automatizzati, con misure adeguate a garantire sicurezza e riservatezza. I dati sono pertinenti e non eccedenti rispetto ai servizi resi, e gestiti in ambienti ad accesso controllato.</p>
<h3>A chi possiamo comunicare i dati</h3>
<p>Possiamo comunicare i tuoi dati a: autorità e soggetti che vi accedono per legge; corrieri e spedizionieri incaricati delle consegne; Stripe e i circuiti di pagamento; fornitori che ospitano e mantengono il sito e i sistemi (hosting, database); il servizio di invio email e newsletter (Brevo), solo per chi ha dato il consenso; consulenti legali, fiscali e amministrativi; dipendenti e collaboratori autorizzati. I dati non vengono diffusi, se non in forma anonima e aggregata per statistiche.</p>
<h3>Tempi di conservazione</h3>
<p>I dati per finalità di marketing sono conservati per 12 mesi, poi potremo chiederti di rinnovare il consenso oppure li renderemo anonimi. Gli altri dati sono conservati per il tempo necessario ai servizi richiesti. I dati degli ordini sono conservati per il tempo richiesto dagli obblighi di legge contabili e fiscali.</p>
<h3>I tuoi diritti</h3>
<p>Puoi chiedere l'accesso ai tuoi dati, la rettifica, la cancellazione, la limitazione del trattamento, opporti al trattamento e chiedere la portabilità. Puoi revocare il consenso in qualsiasi momento, senza pregiudicare la liceità del trattamento già svolto. Puoi proporre reclamo al Garante per la protezione dei dati personali. Per esercitare i diritti scrivi ai contatti qui sopra.</p>
<h3>Modifiche</h3>
<p>Possiamo modificare questa informativa in ogni momento, dandone adeguata pubblicità sul sito. Ti invitiamo a consultarla regolarmente.</p>
</div></section><script>(function(){var l='it';try{l=localStorage.getItem('an-lang')||'it'}catch(e){}var n=document.getElementById('polNote');if(l!=='it'){n.hidden=false;n.textContent=l==='de'?'Die Übersetzung dieser Seite folgt. Es gilt der italienische Text.':'Translation of this page coming soon. The Italian text applies.'}})();</script>''')
page('cookie.html', 'Cookie policy | Argento Nero', 'Informativa sui cookie di Argento Nero.',
 '''<section class="acc pol"><p class="mono" style="opacity:.7;margin:0 0 10px">[COOKIE]</p><p class="pol-note" id="polNote" hidden></p>
<h2 class="acc-h">Cookie policy</h2>
<div class="pol-b">
<h3>Cosa sono i cookie</h3>
<p>Un cookie è un piccolo file di testo che il sito invia al tuo dispositivo e che viene rimandato al sito alla visita successiva. Si distinguono per chi li installa (prima parte: il gestore del sito; terze parti: altri soggetti) e per lo scopo: i cookie tecnici permettono la navigazione e ricordano alcune scelte (per esempio la lingua); i cookie di profilazione e statistici seguono la navigazione per analisi o pubblicità. Solo questi ultimi richiedono il tuo consenso preventivo.</p>
<h3>Cookie e dati salvati da questo sito</h3>
<p><b>Tecnici (sempre attivi, senza consenso):</b> lingua scelta, carrello salvato nel tuo browser, memorizzazione della tua scelta sui cookie. Non servono a profilarti.</p>
<p><b>Statistici e di marketing (solo con il tuo consenso):</b> se li attiviamo (per esempio Google Analytics per misurare le visite, oppure il pixel di Meta per le campagne su Facebook e Instagram) verranno caricati solo dopo che avrai premuto "Accetta" nel banner. Se rifiuti, non vengono caricati.</p>
<h3>Come dare o ritirare il consenso</h3>
<p>Alla prima visita compare un banner: puoi accettare o rifiutare i cookie non tecnici. Puoi cambiare idea in ogni momento dal link "Gestisci cookie" in fondo alla pagina. Puoi anche impostare il browser per bloccare i cookie: <a href="https://support.google.com/accounts/answer/61416?hl=it" target="_blank" rel="noopener">Chrome</a>, <a href="https://support.mozilla.org/it/kb/Attivare%20e%20disattivare%20i%20cookie" target="_blank" rel="noopener">Firefox</a>, <a href="https://support.apple.com/it-it/105082" target="_blank" rel="noopener">Safari</a>, <a href="https://support.microsoft.com/it-it/microsoft-edge/eliminare-i-cookie-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" target="_blank" rel="noopener">Edge</a>. Per i cookie di terze parti puoi usare anche <a href="https://www.youronlinechoices.com" target="_blank" rel="noopener">youronlinechoices.com</a>.</p>
<h3>Terze parti</h3>
<p>Google (misurazione delle visite): <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">informativa</a> · <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener">disattivazione</a>. Meta (Facebook e Instagram, pubblicità): <a href="https://www.facebook.com/privacy/explanation" target="_blank" rel="noopener">informativa</a> · <a href="https://www.facebook.com/policies/cookies/" target="_blank" rel="noopener">cookie</a>. Le finalità dei cookie di terze parti sono stabilite da quei soggetti. Il gestore del sito risponde solo dei cookie di prima parte.</p>
<h3>Altre informazioni</h3>
<p>I dati raccolti dai cookie sono usati solo per le finalità indicate. I cookie tecnici non richiedono consenso perché necessari al funzionamento del sito; rimuoverli può peggiorare la navigazione. Per i dati personali vedi la <a href="privacy.html">informativa privacy</a>.</p>
</div></section><script>(function(){var l='it';try{l=localStorage.getItem('an-lang')||'it'}catch(e){}var n=document.getElementById('polNote');if(l!=='it'){n.hidden=false;n.textContent=l==='de'?'Die Übersetzung dieser Seite folgt. Es gilt der italienische Text.':'Translation of this page coming soon. The Italian text applies.'}})();</script>''')
page('contatti.html', 'Contatti | Argento Nero',
     'Contatta Argento Nero: WhatsApp, email e sede a Monte San Savino (Arezzo). Scrivici per informazioni, misure e progetti su misura.', contatti)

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
