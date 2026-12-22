/* Argento Nero - bozza grafica (solo front-end) */
const WA_NUMBER = '393922766791';

const P = (slug, n) => `assets/products/${slug}/${n}`;
const PRODUCTS = [
  {id:'notte-velata', cat:'anelli', theme:['pietre'], price:140, folder:'anello-notte-velata', ext:['png','png','png','png'], badge:'',
   name:{it:'Anello Notte Velata',en:'Veiled Night Ring'}, stone:{it:'Labradorite naturale',en:'Natural labradorite'}, size:'20 mm',
   desc:{it:'Anello in argento 925 con labradorite naturale dal taglio ovale cabochon, custodita da una montatura traforata che ricorda una corona gotica. Profili a goccia e aperture laterali lasciano emergere i riflessi cangianti della pietra.',
         en:'925 silver ring with a natural oval cabochon labradorite, held in an openwork setting that recalls a gothic crown. Teardrop profiles and side openings reveal the stone\'s shifting reflections.'}},
  {id:'grande-gemma', cat:'anelli', theme:['pietre'], price:175, folder:'anello-grande-gemma', ext:['png','png','png'], badge:'',
   name:{it:'Anello Grande Gemma',en:'Grand Gem Ring'}, stone:{it:'Ametista naturale',en:'Natural amethyst'}, size:'22 mm',
   desc:{it:'Anello in argento 925 con ametista naturale dalle profonde sfumature viola, racchiusa in una montatura che ricorda rami intrecciati. Forme organiche e dettagli scuri per un carattere gotico.',
         en:'925 silver ring with a natural amethyst of deep violet hues, enclosed in a setting of intertwined branches. Organic shapes and dark details give it a gothic character.'}},
  {id:'antico-arcano', cat:'anelli', theme:['pietre'], price:180, folder:'anello-antico-arcano', ext:['png','png','png','png'], badge:'',
   name:{it:'Anello Antico Arcano',en:'Ancient Arcane Ring'}, stone:{it:'Labradorite naturale sfaccettata',en:'Natural faceted labradorite'}, size:'20,2 mm',
   desc:{it:'Anello imponente in argento 925 con labradorite naturale sfaccettata, incorniciata da volute in rilievo che avvolgono tutta la montatura. Estetica antica, ogni pietra ha sfumature e venature uniche.',
         en:'Imposing 925 silver ring with a natural faceted labradorite, framed by raised scrolls that wrap the entire setting. Ancient aesthetics: every stone has its own hues and veining.'}},
  {id:'biker', cat:'anelli', theme:['rock'], price:155, folder:'anello-biker-life-style', ext:['png','png','png'], badge:'',
   name:{it:'Anello Biker Life Style',en:'Biker Life Style Ring'}, stone:{it:'Nessuna pietra',en:'No stone'}, size:'16,8 mm',
   desc:{it:'«Sguardi cattivi, puzzo di benzina.» Anello massiccio in argento 925 con catene, fiamme e teschi in rilievo, che porta al dito l\'immaginario delle due ruote.',
         en:'"Mean looks, smell of gasoline." Massive 925 silver ring with chains, flames and skulls in relief, bringing the world of two wheels to your finger.'}},
  {id:'occhio-serpente', cat:'anelli', theme:['pietre','sacro'], price:255, folder:'anello-occhio-di-serpente', ext:['png','png','png','png'], badge:'Top',
   name:{it:'Anello Occhio di Serpente',en:'Serpent\'s Eye Ring'}, stone:{it:'Quarzo whisky',en:'Whisky quartz'}, size:'39 mm',
   desc:{it:'Anello scultura in argento 925 con quarzo whisky ambrato, avvolto da serpenti dalle scaglie scolpite a mano. Un pezzo importante, ipnotico, pensato per chi non passa inosservato.',
         en:'Sculptural 925 silver ring with an amber whisky quartz, coiled by hand-carved scaled serpents. A bold, hypnotic statement piece for those who never go unnoticed.'}},
  {id:'santa-lacrima', cat:'anelli', theme:['sacro'], price:115, folder:'anello-santa-lacrima', ext:['png','png','png'], badge:'',
   name:{it:'Anello Santa Lacrima',en:'Holy Tear Ring'}, stone:{it:'Nessuna pietra',en:'No stone'}, size:'18 mm',
   desc:{it:'Raffigura il dolore di Maria, il sacro dolore della Vergine che vede salire al cielo suo figlio. Reliquia in argento 925 dallo stile sacro e profondo, originale e mistica.',
         en:'It depicts the sorrow of Mary, the sacred grief of the Virgin watching her son rise to heaven. A 925 silver relic of deep, sacred style, original and mystical.'}},
  {id:'uroboro', cat:'anelli', theme:['sacro'], price:103, folder:'anello-uroboro', ext:['png','png','png','png'], badge:'',
   name:{it:'Anello Uroboro',en:'Ouroboros Ring'}, stone:{it:'Nessuna pietra',en:'No stone'}, size:'7,3 mm',
   desc:{it:'Il serpente che si morde la coda, simbolo di eternità e rinascita, scolpito in argento 925 con scaglie rifinite a mano e finitura anticata.',
         en:'The snake biting its own tail, symbol of eternity and rebirth, sculpted in 925 silver with hand-finished scales and an antique finish.'}},
  {id:'creazione-adamo', cat:'anelli', theme:['sacro'], price:150, folder:'creazione-di-adamo', ext:['png','png','png','png'], badge:'',
   name:{it:'Anello Creazione di Adamo',en:'Creation of Adam Ring'}, stone:{it:'Nessuna pietra',en:'No stone'}, size:'14,5 mm',
   desc:{it:'Ispirato all\'affresco di Michelangelo, l\'istante in cui la vita sfiora la mano dell\'uomo. Anello in argento 925 a rilievo, finitura anticata.',
         en:'Inspired by Michelangelo\'s fresco, the instant life touches the hand of man. Relief ring in 925 silver with an antique finish.'}},
  {id:'maglia-marina', cat:'anelli', theme:['fedi'], price:87, folder:'fede-maglia-marina', ext:['jpg','jpg'], badge:'',
   name:{it:'Fede Maglia Marina',en:'Marine Link Wedding Band'}, stone:{it:'Nessuna pietra',en:'No stone'}, size:'11 mm',
   desc:{it:'Fede a maglia marina, realizzabile in argento 925 o bronzo, con finitura anticata. Sottile, quotidiana, resistente.',
         en:'Marine link wedding band, available in 925 silver or bronze with an antique finish. Slim, everyday, durable.'}},
  {id:'piccola-pallinata', cat:'anelli', theme:['fedi'], price:95, folder:'fede-piccola-pallinata', ext:['png','png','png','png'], badge:'',
   name:{it:'Fede Piccola Pallinata',en:'Little Beaded Wedding Band'}, stone:{it:'Nessuna pietra',en:'No stone'}, size:'3,7 mm',
   desc:{it:'Fedina in argento 925 con superficie pallinata, finitura anticata. Delicata, da portare da sola o in coppia con altri anelli.',
         en:'925 silver band with a beaded surface and antique finish. Delicate, worn alone or stacked with other rings.'}},
  {id:'big-skulls', cat:'collane', theme:['rock'], price:890, folder:'catena-skulls-big', ext:['png','png','png','jpg'], badge:'',
   name:{it:'Catena Big Skulls',en:'Big Skulls Chain Necklace'}, stone:{it:'Nessuna pietra',en:'No stone'}, size:{it:'Spessore 15,3 mm',en:'15.3 mm thickness'},
   desc:{it:'Catena a maglie massicce in argento 925 con teschi e sfere, lavorata a mano in Italia. Finitura anticata o lucida, tutte le lunghezze su richiesta.',
         en:'Heavy-link 925 silver chain with skulls and spheres, handcrafted in Italy. Antique or polished finish, any length on request.'}},
  {id:'ancora-rondini', cat:'collane', theme:[], price:107, folder:'collana-con-pendente-ancora-e-rondini', ext:['png','png'], badge:'',
   name:{it:'Collana Ancora e Rondini',en:'Anchor and Swallows Necklace'}, stone:{it:'Nessuna pietra',en:'No stone'}, size:'20 mm',
   desc:{it:'Collana in argento 925 con pendente ancora e rondini, simbolo tattoo old school di viaggio e ritorno a casa. Finitura anticata o lucida.',
         en:'925 silver necklace with an anchor and swallows pendant, the old-school tattoo symbol of travel and coming home. Antique or polished finish.'}},
  {id:'copritappo', cat:'oggetti', theme:[], price:0, custom:true, folder:'copritappo', ext:['png','jpg','jpg','jpg'], badge:'',
   name:{it:'Copri tappo per serbatoio',en:'Custom fuel cap cover',de:'Individuelle Tankdeckel-Abdeckung'}, stone:{it:'—',en:'—'}, size:'—',
   desc:{it:'Il copri tappo gioiello per il serbatoio della tua Harley Davidson, creato su misura. Ci mostri o ci descrivi la tua idea e valutiamo insieme le opzioni fattibili. Elaboriamo il progetto e te lo mostriamo direttamente in 3D, poi discutiamo gli aggiustamenti finché il risultato non è perfetto. Dopo l\'approvazione definitiva lo realizziamo con metodi artigianali.',
         en:'A jewel-grade cap cover for your Harley Davidson fuel tank, made to your design. Show us or describe your idea and we will look at the feasible options together. We develop the project and show it to you directly in 3D, then adjust it until the result is perfect. After your final approval we make it with craft methods.'}},
  {id:'profumo', cat:'oggetti', theme:[], price:48, folder:'profumo', ext:['jpg','jpg','jpg'], badge:'',
   name:{it:'Profumo Oniricum Recuper',en:'Oniricum Recuper Perfume',de:'Parfüm Oniricum Recuper'}, stone:{it:'—',en:'—'}, size:'2 ml',
   desc:{it:'Oniricum Recuper in formato spray da 2 ml, con il suo porta profumo in bronzo rodiato: un portachiavi con teschietto in argento 925, da portare sempre con te. Quando il profumo è finito, il flacone si sostituisce e il porta profumo si riutilizza. Note di testa: geranio e cipresso. Note di cuore: benzoino, betulla e incenso. Note di fondo: cuoio, oud e ambra.',
         en:'Oniricum Recuper in a 2 ml spray, with its rhodium-plated bronze perfume holder: a keyring with a small 925 silver skull, made to be carried everywhere. When the perfume runs out, the vial is easily replaced and the holder reused. Top notes: geranium and cypress. Heart notes: benzoin, birch and incense. Base notes: leather, oud and amber.'}},
];
/* catalogo gestito dal pannello (js/catalog-data.js): se c'è, sostituisce l'elenco qui sopra */
if (window.CATALOG && Array.isArray(window.CATALOG.products) && window.CATALOG.products.length) {
  PRODUCTS.splice(0, PRODUCTS.length, ...window.CATALOG.products);
  PRODUCTS.forEach(p => { if (p.photos) p.ext = p.photos.map(u => u.split('?')[0].split('.').pop()); });
}


const T = {
  it:{
    'nav.moto':'[Moto]','nav.account':'[Account]','ft.ship':'Spedizioni','ft.ck':'Gestisci cookie','pg.tag':'[Profumo]','pg.lead':'Il profumo che ti segue sempre.','pg.p1':'Oniricum Recuper viene venduto insieme al suo porta profumo in bronzo rodiato, che è anche un portachiavi con un piccolo teschio in argento 925.','pg.p2':'Il formato da 2 ml è perfetto da portare sempre con te. Quando il profumo è finito, il flacone si sostituisce e il porta profumo si riutilizza.','pg.f1t':'Profumo 2 ml','pg.f1p':'Formato spray, perfetto da portare sempre con te.','pg.f2t':'Porta profumo e portachiavi','pg.f2p':'Bronzo rodiato, con ciondolo in argento 925.','pg.f3t':'Riutilizzabile e sostituibile','pg.f3p':'Cambi solo il flacone: il porta profumo resta tuo.','pg.nt':'Le note','pg.n1':'Note di testa','pg.n2':'Note di cuore','pg.n3':'Note di fondo','pg.geranio':'Geranio','pg.cipresso':'Cipresso','pg.benzoino':'Benzoino','pg.betulla':'Betulla','pg.incenso':'Incenso','pg.cuoio':'Cuoio','pg.oud':'Oud','pg.ambra':'Ambra','wa.pf':'Ciao, vorrei info sul profumo Oniricum Recuper.','ct2.gm':'Realizzato anche per Gas Monkey Garage · DMAX','mv.h2':'Copri tappo<br>su misura','pf.tag':'[Profumo]','pf.h':'Oniricum<br>Recuper','pf.p':'Geranio, benzoino, cuoio, oud e ambra.','pf.cta':'Scopri il profumo','mv.tag':'[Su misura · Moto]','mv.h':'Copri tappo su misura<br>per la tua Harley','mv.p':'Disegnati con te, in 3D, fatti a mano.','mv.cta':'Scopri i lavori','ct2.bp2':'Realizziamo anche fibbie per cinture su disegno.','ct2.wk':'I nostri lavori','ct2.wkp':'Ogni copri tappo è un pezzo unico, disegnato sull\'idea di chi lo monta.','ct2.gt':'Collaborazioni','ct2.gh':'Gas Monkey Garage','ct2.gp':'Abbiamo collaborato con Gas Monkey Garage, il customizzatore americano protagonista su DMAX. Il progetto è nato da noi: interamente italiano, disegnato in 3D, fatto a mano e protetto da copyright. È lo stesso lavoro che facciamo per te: un pezzo unico per la tua moto, che nessun altro ha.','ct2.bt':'Non solo copri tappo','ct2.bh':'Fibbie su disegno','ct2.bp':'Lo stesso metodo vale per le fibbie delle cinture e per altri accessori per la moto: scrivici cosa vuoi creare.','ct2.tag':'[Su misura · Moto]','ct2.title':'Il tuo copri tappo,<br>disegnato da zero.','ct2.sub':'Una customizzazione davvero unica per la tua Harley Davidson.','ct2.cta':'Scrivici su WhatsApp','ct2.see':'Come funziona ↓','ct2.how':'Come funziona','ct2.s1t':'Ci racconti l\'idea','ct2.s1p':'Mostraci o descrivici la tua idea.','ct2.s2t':'Valutiamo le opzioni','ct2.s2p':'Guardiamo insieme cosa è fattibile per ottenere quello che desideri.','ct2.s3t':'Progetto in 3D','ct2.s3p':'Elaboriamo il progetto e ti mostriamo direttamente in 3D la tua creazione.','ct2.s4t':'Aggiustamenti','ct2.s4p':'Discutiamo modifiche e dettagli finché il risultato non è perfetto per te.','ct2.s5t':'Realizzazione a mano','ct2.s5p':'Dopo l\'approvazione definitiva realizziamo il copri tappo con metodi artigianali.','ct2.gal':'Dal disegno al pezzo','ct2.g1':'[Il disegno]','ct2.g2':'[Il modello 3D]','ct2.g3':'[Il pezzo realizzato]','ct2.g4':'[Due finiture a confronto]','ct2.i1t':'Per chi','ct2.i1p':'Per il serbatoio della tua Harley Davidson.','ct2.i2t':'Prezzo e tempi','ct2.i2p':'Dipendono dal progetto: te li indichiamo con il preventivo, prima di iniziare.','ct2.i3t':'Come ordinare','ct2.i3p':'Scrivici su WhatsApp: rispondiamo entro 48 ore.','ct2.end':'Hai un\'idea<br>per il tuo serbatoio?','wa.ct2':'Ciao Argento Nero, vorrei un copri tappo personalizzato per la mia Harley Davidson.','tk7.t':'<span>Copri tappo su misura</span><i>✦</i><span>Progetto in 3D</span><i>✦</i><span>Fatto a mano in Italia</span><i>✦</i><span>Harley Davidson</span><i>✦</i><span>Copri tappo su misura</span><i>✦</i><span>Progetto in 3D</span><i>✦</i><span>Fatto a mano in Italia</span><i>✦</i><span>Harley Davidson</span><i>✦</i>','nav.rings':'[Anelli]','nav.objects':'[Oggetti]','f.objects':'Oggetti','cat.obj':'Oggetto','price.tbd':'In arrivo','price.quote':'Su preventivo','ob.tag':'[Non solo gioielli]','ob.all':'[Vedi gli oggetti]','ob.h':'Per la casa e per te','ob.p':'Il profumo Oniricum Recuper e gli altri oggetti Argento Nero: per portare lo stesso segno nella vita di tutti i giorni.','nav.bracelets':'[Bracciali]','nav.all':'[Tutto il catalogo]','nav.bands':'[Fedi]','nav.necklaces':'[Collane]','nav.custom':'[Su misura]','nav.sizes':'[Taglie]','nav.video':'[Video]','nav.cart':'Carrello',
    'hero.tag':'[Argento 925 · Fatto a mano in Italia]',
    'hero.sub':'Anelli, fedi e collane in argento 925. Forgiati a mano in Italia, con pietre naturali e finitura anticata. Gotico, rock, mai banale.',
    'hero.cta1':'Scopri la collezione','hero.cta2':'Crea il tuo pezzo',
    'cat.title':'Catalogo','cat.sub':'Dodici creazioni in argento 925, tutte nickel free e consegnate nel packaging firmato Argento Nero.',
    'f.all':'Tutti','f.rings':'Anelli','f.bands':'Fedi','f.necklaces':'Collane',
    't.all':'Tutte le storie','t.stones':'Pietre naturali','t.sacred':'Sacro e mito','t.rock':'Rock e biker','t.daily':'Ogni giorno',
    'st.tag':'[Manifesto]','st.title':'Ogni anello<br>è un segno.',
    'st.text':'Argento Nero nasce dall\'incontro tra l\'iconografia gotica e l\'energia del rock. Ogni pezzo è modellato e rifinito a mano in Italia, in argento 925 anticato: metallo che racconta, pietre che hanno venature uniche, nessuna produzione in serie.',
    's1.tag':'[01 · Pietre naturali]','s1.title':'Labradorite, ametista, quarzo whisky','s1.text':'Ogni pietra ha riflessi e venature proprie: nessun anello è identico all\'altro. Montature traforate, rami intrecciati, volute in rilievo.',
    's2.tag':'[02 · Sacro e mito]','s2.title':'Dolore, eternità, creazione','s2.text':'Santa Lacrima, Uroboro, Creazione di Adamo: gioielli che portano al dito un simbolo antico, scolpito in argento con dettagli di grande precisione.',
    's3.tag':'[03 · Rock e biker]','s3.title':'Sguardi cattivi, puzzo di benzina','s3.text':'Catene massicce, teschi, fiamme in rilievo. Pezzi pesanti, fatti per essere indossati ogni giorno e per durare una vita.',
    's.cta':'Vedi la selezione →',
    'c.tag':'[Progetti personalizzati]','c.how':'[Come funziona]','tk2.t':'<span>Argento 925</span><i>✦</i><span>Fatto a mano in Italia</span><i>✦</i><span>Nickel free</span><i>✦</i><span>Pezzi unici, mai in serie</span><i>✦</i><span>Argento 925</span><i>✦</i><span>Fatto a mano in Italia</span><i>✦</i><span>Nickel free</span><i>✦</i><span>Pezzi unici, mai in serie</span><i>✦</i>','tk.t':'<span>Disegno su misura</span><i>✦</i><span>Argento 925</span><i>✦</i><span>Fatto a mano in Italia</span><i>✦</i><span>Pietre e incisioni a scelta</span><i>✦</i><span>Nella tua misura</span><i>✦</i><span>Un solo pezzo: il tuo</span><i>✦</i><span>Risposta con proposta e preventivo</span><i>✦</i><span>Disegno su misura</span><i>✦</i><span>Argento 925</span><i>✦</i><span>Fatto a mano in Italia</span><i>✦</i><span>Pietre e incisioni a scelta</span><i>✦</i><span>Nella tua misura</span><i>✦</i><span>Un solo pezzo: il tuo</span><i>✦</i><span>Risposta con proposta e preventivo</span><i>✦</i>','c.tag2':'Progetti personalizzati','hero.scroll':'Scorri ↓','ph.t':'Disegnato in 3D, rifinito a mano: <br>per chi non passa inosservato.','c.sub':'Un gioiello unico, disegnato con te e fatto a mano in Italia.','c.title':'Il tuo pezzo,<br>disegnato da zero.',
    'c.text':'Hai un\'idea, un simbolo, un disegno? Lo trasformiamo in un gioiello unico in argento 925, anche con pietre e incisioni a scelta. Scrivici su WhatsApp: ti rispondiamo con una proposta e un preventivo.',
    'cup.cta':'Personalizza il tuo gioiello','c.s1':'Ci racconti l\'idea o mandi un riferimento','c.s2':'Disegniamo e approviamo insieme il progetto','c.s3':'Realizziamo a mano in Italia e spediamo','c.cta':'Scrivici su WhatsApp',
    'z.title':'Guida alle taglie','z.sub':'Realizziamo ogni anello nella tua misura, senza costi extra. Ecco come trovarla in due minuti.',
    'z.a.t':'Misura un anello che ti calza','z.a.p':'Prendi un anello che porti già alla stessa mano e dito. Misura il diametro INTERNO dell\'anello, cioè lo spazio dove entra il dito, non l\'esterno. ',
    'z.b.t':'Oppure usa un filo','z.b.p':'Avvolgi un filo attorno al dito, segna il punto di chiusura e misura la lunghezza: è la circonferenza.',
    'z.c.t':'Confronta con la tabella','z.c.p':'Trova la tua misura qui sotto e indicala nell\'ordine o su WhatsApp. Se sei in dubbio, ti aiutiamo noi.',
    'z.t1':'Misura IT','z.t2':'Diametro (mm)','z.t3':'Circonferenza (mm)',
    'v.title':'Video','v.sub':'Il laboratorio, i gesti, i dettagli. Reel in arrivo.',
    'ft.contact':'[Contatti]','ft.shop':'[Negozio]','ft.help':'[Aiuto]','ft.brand':'[Il brand]','ft.where':'[Sede]','ft.addr':'Via XXV Aprile, 90A, 52048 Monte San Savino AR','nav.faq':'[FAQ]','ft.info':'[Informazioni]','ft.promise':'[Il nostro impegno]','ft.promise.t':'Argento 925, nickel free, anallergico. Fatto a mano in Italia. Packaging firmato Argento Nero.',
    'p.add':'Aggiungi al carrello','p.ask':'Chiedi su WhatsApp','p.note':'[Tutte le misure su richiesta · Spedizione in Italia e nel mondo]',
    'p.mat':'Materiale','p.fin':'Finitura','p.stone':'Pietra','p.size':'Misura base','p.made':'Realizzazione',
    'p.matv':'Argento 925','p.finv':'Anticata','p.madev':'Fatto a mano in Italia, nickel free',
    'cat.ring':'Anello','cat.band':'Fede','cat.neck':'Collana','empty':'Nessun pezzo in questa selezione.',
    'hero.l':'[Argento 925]','hero.r':'[Fatto a mano in Italia]','hero.scroll':'Scorri ↓',
    'hero.sub':'Anelli, fedi e collane modellati in 3D e rifiniti a mano in Italia, con pietre naturali e finitura anticata. Gotico, rock, mai banale.',
    'vw.list':'Indice','vw.grid':'Galleria','rl.title':'Reliquiario',
    's1.tag':'[Pietre naturali]','s2.tag':'[Sacro e mito]','s3.tag':'[Rock e biker]',
    's1.text':'Ogni pietra ha riflessi e venature proprie: nessun anello è identico all\'altro.',
    's2.text':'Santa Lacrima, Uroboro, Creazione di Adamo: simboli antichi scolpiti in argento.',
    's3.text':'Catene massicce, teschi, fiamme in rilievo. Pezzi fatti per durare una vita.',
    's4.tag':'[Ogni giorno]','s4.title':'Fedi e dettagli da non togliere mai','s4.text':'Fedine e collane sottili, resistenti e anallergiche, da portare tutti i giorni.',
    'st.full':'Ogni anello è un segno. Argento Nero nasce dall\'incontro tra l\'iconografia gotica e l\'energia del rock. Ogni pezzo è modellato a mano in Italia, in argento 925 anticato. Metallo che racconta, pietre con venature uniche, nessuna produzione in serie.',
    'seal':'Scrivici su WhatsApp · Scrivici su WhatsApp · ',
    'z.d':'2. Metti l\'anello sullo schermo e misura l\'INTERNO','z.dhelp':'Appoggia l\'anello sullo schermo e muovi il cursore finché il cerchio coincide con l\'INTERNO dell\'anello (il foro), non con il bordo esterno.','z.cal':'1. Calibra lo schermo con una moneta da 2 euro','z.next':'Fatto, continua','z.redo':'Ricalibra lo schermo','z.calp':'Serve una volta sola e rende il cerchio della misura esatto sul tuo schermo. Appoggia una moneta da 2 euro sul cerchio e muovi il cursore finché il bordo della moneta coincide con quello del cerchio.','z.res':'Misura italiana','z.circ':'Circonferenza mm',
    'z.a.p':'Prendi un anello che porti già sulla stessa mano e dito. Misura il diametro INTERNO dell\'anello, cioè lo spazio dove entra il dito, non l\'esterno. Poi muovi il cursore.',
    'z.b.p':'Avvolgi un filo attorno al dito, segna il punto di chiusura e misura la lunghezza: è la circonferenza. Dividila per 3,14 per avere il diametro.',
    'z.c.t':'Dicci la misura','z.c.p':'Indicala nell\'ordine o scrivici su WhatsApp. Realizziamo ogni taglia senza costi extra.',
    'hero.cta1':'Scopri Argento Nero ↓',
    'e1.h1':'Il mondo sfuma.<br>L\'argento resta.','e1.wide':'<span>Argento</span><span>è</span><span>Carattere</span>',
    'e1.p1':'Argento Nero nasce dall\'incontro tra l\'iconografia gotica e l\'energia del rock. Ogni pezzo è modellato e rifinito a mano in Italia, in argento 925 anticato: metallo che racconta, pietre con venature uniche, nessuna produzione in serie.',
    'e1.p2':'Anelli massicci, fedi sottili, catene pesanti. Tutte le creazioni sono nickel free, quindi anallergiche, e vengono consegnate nel packaging firmato Argento Nero. Ogni anello si realizza nella tua misura, senza costi extra.',
    'e1.h2':'Il mondo sfuma.<br>L\'argento resta.',
    'e2.tag':'[Fatto a mano in Italia]','e2.h':'Ogni pezzo<br>nasce<br>a mano.',
    'ab.title':'Chi siamo',
    'ab.p1':'Argento Nero è un marchio di gioielli in argento 925 nato dall\'amore per il gotico, il rock e l\'artigianato italiano. Ogni creazione parte da un disegno, viene modellata in 3D, poi realizzata in metallo e rifinita a mano fino all\'ultimo dettaglio.',
    'ab.p2':'Usiamo solo metalli nickel free e pietre naturali come labradorite, ametista e quarzo whisky. Se hai un\'idea, la trasformiamo in un pezzo unico: scrivici e disegniamo insieme il tuo gioiello.',
    'ab.cta':'Crea il tuo pezzo →',
    'nav.about':'[Chi siamo]','tk4.t':'<span>Anelli e collane</span><i>✦</i><span>Argento 925</span><i>✦</i><span>Nickel free</span><i>✦</i><span>Packaging firmato Argento Nero</span><i>✦</i><span>Anelli e collane</span><i>✦</i><span>Argento 925</span><i>✦</i><span>Nickel free</span><i>✦</i><span>Packaging firmato Argento Nero</span><i>✦</i>','fq.sub':'Materiali, taglie, spedizioni e cura dell\'argento: le risposte alle domande più frequenti.','tk5.t':'<span>Materiali</span><i>✦</i><span>Taglie</span><i>✦</i><span>Spedizioni</span><i>✦</i><span>Cura dell\'argento</span><i>✦</i><span>Materiali</span><i>✦</i><span>Taglie</span><i>✦</i><span>Spedizioni</span><i>✦</i><span>Cura dell\'argento</span><i>✦</i>','tk6.t':'<span>WhatsApp</span><i>✦</i><span>Email</span><i>✦</i><span>Progetti su misura</span><i>✦</i><span>WhatsApp</span><i>✦</i><span>Email</span><i>✦</i><span>Progetti su misura</span><i>✦</i><span>WhatsApp</span><i>✦</i><span>Email</span><i>✦</i><span>Progetti su misura</span><i>✦</i>','cup.h':'Hai in mente un pezzo<br>che non esiste ancora?','z.hsub':'Trova la misura giusta del tuo anello, da casa.','tk3.t':'<span>Misura un anello</span><i>✦</i><span>Oppure usa un filo</span><i>✦</i><span>Scarica la guida e stampala</span><i>✦</i><span>Ogni taglia su richiesta, senza costi extra</span><i>✦</i><span>Misura un anello</span><i>✦</i><span>Oppure usa un filo</span><i>✦</i><span>Scarica la guida e stampala</span><i>✦</i><span>Ogni taglia su richiesta, senza costi extra</span><i>✦</i>','c.wa':'Scrivici su WhatsApp →','ft.returns':'Resi e rimborsi','ct.fb.t':'Seguici su Facebook','dz.1':'Modellato in 3D, rifinito a mano','dz.2':'92,5% argento puro','dz.3':'Fondi ossidati, profondità','dz.4':'Senza nichel, anallergico','ft.news':'Entra nel mondo Argento Nero: novità, nuovi pezzi e anteprime direttamente nella tua mail.','ft.ph':'Registrati','ft.store':'Vieni a trovarci','ft.vat':'da inserire','ve.1':'Scopri','ve.2':'la collezione','ve.3':'Fatto a mano in Italia','ve.4':'Argento 925','ve.5':'Nickel free','ve.new':'Nuova collezione','st.1':'Argento','st.2':'Nichel','st.3':'A mano','nav.contact':'[Contatti]','ct.title':'Contatti','ct.sub':'Scrivici per un\'informazione, una misura o un progetto su misura: rispondiamo entro 48 ore.','ct.wa.l':'[WhatsApp]','ct.wa.t':'Scrivici su WhatsApp','ct.ig.t':'Seguici su Instagram','ct.cu.l':'[Su misura]','ct.cu.t':'Raccontaci il tuo progetto','ct.where.l':'[Sede]','ct.map':'Apri la mappa →','sp.1':'Argento 925','sp.2':'0% nichel','sp.3':'Pietra naturale','sp.4':'Fatto a mano','sp.5':'Finitura anticata','dt.tag':'[Ogni pezzo]','dt.hint':'Trascina per girarlo','dt.t':'Argento vero, fatto a mano','z.h1':'Con un anello','z.h2':'In alternativa: con un filo','y.1t':'Avvolgi un filo attorno al dito','y.1p':'Prendi un filo sottile e avvolgilo una volta attorno al dito dove porterai l\'anello. Segna con una penna il punto in cui si chiude.','y.2t':'Misura la lunghezza','y.2p':'Stendi il filo su un righello: è la circonferenza in millimetri. Cercala nella colonna Circonferenza della tabella qui sotto e leggi la tua misura.','bs.title':'Best seller','hero.cta3':'Scopri la collezione','car.title':'La collezione','tr.a':'Argento 925','tr.b':'Fatto a mano in Italia','tr.c':'Nickel free · Anallergico','tr.more':'La nostra storia →','ab2.a1':'925 / 1000','ab2.a2':'Sterling silver','ab2.a3':'Bronzo','ab2.n1':'0% nichel','ab2.n2':'Anallergico','ab2.k1':'Labradorite','ab2.k2':'Ametista','ab2.k3':'Quarzo whisky','ab.sub':'Gioielli gotici in argento 925, modellati in 3D e rifiniti a mano in Italia.','t.bands':'Fedi','cats.type':'Per tipo','cats.story':'Per storia','z.pdf':'Scarica la guida stampabile (PDF)','z.pdfnote':'Stampa al 100% · misuratore di cerchi, striscia e tabella','pp.3d':'3D','pp.3dhint':'Modello 3D di prova · Trascina per ruotare','pp.demo':'Esempio dimostrativo · Trascina per ruotare','cats.title':'Esplora','e2.h2':'Un segno<br>che dura<br>nel tempo.','z.t4':'Misura USA','pp.360':'360°','pp.photos':'Foto','pp.drag':'Trascina per ruotare','ab.more':'Leggi la storia →','ab2.h':'Fatto a mano.<br>Pensato per restare.','nav.catalog':'[Catalogo]','ft.title':'In evidenza','vf.all':'Vedi tutto il catalogo →','vf.bar':'[Vedi tutto il catalogo]','c.more':'Scopri come funziona →','pop.tag':'[Newsletter]','pop.h':'Ogni anello nasce<br>per qualcuno.','pop.p':'Lascia la tua email: ti raccontiamo come lavoriamo in bottega e ti avvisiamo quando nasce un pezzo nuovo.','pop.ph':'La tua email','pop.btn':'Iscriviti','pop.no':'No, grazie','pop.ok':'Benvenuto nella bottega. Controlla la tua email.','pop.close':'Chiudi','pop.c1':'Voglio ricevere email di Argento Nero. Puoi disiscriverti quando vuoi.','pop.c2':'Voglio ricevere anche su WhatsApp aggiornamenti sul mio ordine e novità.','pop.legal':'Leggi la <a href="https://www.argentonero.shop/privacy-policy" target="_blank" rel="noopener">Privacy Policy</a> e la <a href="https://www.argentonero.shop/about-1" target="_blank" rel="noopener">Cookie Policy</a>.','pop.tel':'Numero WhatsApp',
    'pp.rel':'Potrebbe piacerti','pp.size':'Misura anello (IT)','pp.size.ph':'es. 18','pp.care':'Cura del gioiello','pp.care.t':'Evita profumi e acqua salata, asciuga con un panno morbido e conserva il gioiello nel suo packaging. L\'argento anticato non va lucidato con prodotti abrasivi.',
    'pp.ship':'Spedizione e taglie','pp.ship.t':'Spediamo in Italia e nel mondo, in packaging firmato Argento Nero. Ogni anello si realizza nella tua misura senza costi extra.','pp.notfound':'Prodotto non trovato.','pp.back':'← Torna al catalogo',
    'cnt.one':'1 creazione','cnt.n':' creazioni',
    'cu.tag':'[Raccontaci l\'idea]','cu.h':'Il tuo gioiello comincia qui','cu.p':'Compila e ti apriamo WhatsApp con il messaggio già pronto.',
    'cu.type':'Che cosa vuoi creare?','cu.o1':'Anello','cu.o2':'Fede','cu.o3':'Collana o catena','cu.o4':'Altro','cu.metal':'Materiale','cu.m1':'Argento 925','cu.m2':'Bronzo',
    'cu.size':'Misura','cu.sizehelp':'Non la sai? Guida alle taglie →','cu.stone':'Pietra o dettagli','cu.stone.ph':'es. labradorite, incisione, teschio…','cu.idea':'La tua idea','cu.idea.ph':'Simboli, pietre, materiale, riferimenti…','cu.send':'Invia su WhatsApp',
    'wa.generic':'Ciao Argento Nero, vorrei qualche informazione.','wa.custom':'Ciao Argento Nero, vorrei realizzare un gioiello su misura.',
    'z.table':'Tabella completa',
    'ab2.p3':'Il nostro stile unisce l\'iconografia gotica all\'energia rock, con una regola: semplicità e immediatezza. Niente fronzoli, solo segni che si riconoscono al primo sguardo.',
    'ab2.proc':'Dal disegno al dito','ab2.s1t':'Disegno','ab2.s1p':'Ogni gioiello nasce da uno schizzo: un simbolo, una forma, un\'idea tua o nostra.',
    'ab2.s2t':'Modello 3D','ab2.s2p':'Il disegno viene modellato al computer in 3D, con tutti i dettagli del rilievo.',
    'ab2.s3t':'Fusione','ab2.s3p':'Il modello prende forma in argento 925, in Italia, con metalli nickel free.',
    'ab2.s4t':'Finitura a mano','ab2.s4p':'Rifinitura, anticatura e montaggio delle pietre, fino all\'ultimo dettaglio.',
    'ab2.mat':'Materiali','ab2.m1t':'Argento 925','ab2.m1p':'Sterling silver: 92,5% argento puro. Alcuni modelli anche in bronzo.',
    'ab2.m2t':'Nickel free','ab2.m2p':'Tutte le creazioni sono anallergiche e consegnate nel packaging firmato Argento Nero.',
    'ab2.m3t':'Pietre naturali','ab2.m3p':'Labradorite, ametista, quarzo whisky: ogni pietra ha venature e riflessi unici.',
    'mq':['Argento 925','Fatto a mano in Italia','Nickel free','Finitura anticata','Pietre naturali','Su misura'],
    'faq':[
      ['Di che materiale sono i gioielli Argento Nero?','Tutti i gioielli sono in argento 925 (sterling silver), alcuni modelli anche in bronzo. Sono realizzati con metalli nickel free, quindi anallergici.'],
      ['I gioielli sono fatti a mano e dove?','Sì. Ogni pezzo è realizzato in Italia con tecniche artigianali, modellato e rifinito a mano.'],
      ['Come trovo la mia taglia?','Usa la guida alle taglie in questa pagina. Realizziamo ogni anello nella misura che vuoi, senza costi extra: indicala nell\'ordine o scrivici su WhatsApp.'],
      ['Realizzate gioielli su misura?','Sì. Ci racconti l\'idea, disegniamo il progetto insieme e lo realizziamo in argento 925, anche con pietre e incisioni. Scrivici su WhatsApp per un preventivo.'],
      ['Le pietre sono naturali?','Sì, labradorite, ametista e quarzo whisky sono naturali: ogni pietra ha venature e riflessi unici, quindi ogni pezzo è leggermente diverso.'],
      ['Cosa significa finitura anticata?','È un trattamento che scurisce le zone in profondità del rilievo, lasciando lucido l\'argento nelle parti in vista. Fa risaltare i dettagli e dà l\'aspetto di un gioiello antico. Su alcuni modelli è disponibile anche lucido.'],
      ['Come si pulisce e si conserva l\'argento?','Evita profumi e acqua salata, asciuga con un panno morbido e conserva il gioiello nel suo packaging. L\'argento anticato non va lucidato con prodotti abrasivi.'],
      ['Spedite all\'estero e come arriva il pacco?','Sì, spediamo in Italia e nel mondo. Ogni ordine arriva nel packaging firmato Argento Nero.']
    ]
  },
  en:{
    'nav.moto':'[Moto]','nav.account':'[Account]','ft.ship':'Shipping','ft.ck':'Manage cookies','pg.tag':'[Perfume]','pg.lead':'The perfume that always follows you.','pg.p1':'Oniricum Recuper is sold with its rhodium-plated bronze perfume holder, which is also a keyring with a small 925 silver skull.','pg.p2':'The 2 ml size is perfect to carry everywhere. When the perfume runs out, the vial is replaced and the holder is reused.','pg.f1t':'2 ml perfume','pg.f1p':'Spray format, perfect to carry everywhere.','pg.f2t':'Perfume holder and keyring','pg.f2p':'Rhodium-plated bronze, with a 925 silver charm.','pg.f3t':'Reusable and refillable','pg.f3p':'You only replace the vial: the holder stays yours.','pg.nt':'The notes','pg.n1':'Top notes','pg.n2':'Heart notes','pg.n3':'Base notes','pg.geranio':'Geranium','pg.cipresso':'Cypress','pg.benzoino':'Benzoin','pg.betulla':'Birch','pg.incenso':'Incense','pg.cuoio':'Leather','pg.oud':'Oud','pg.ambra':'Amber','wa.pf':'Hi, I would like info about the Oniricum Recuper perfume.','ct2.gm':'Also made for Gas Monkey Garage · DMAX','mv.h2':'Custom fuel<br>cap covers','pf.tag':'[Perfume]','pf.h':'Oniricum<br>Recuper','pf.p':'Geranium, benzoin, leather, oud and amber.','pf.cta':'Discover the perfume','mv.tag':'[Custom · Motorcycles]','mv.h':'Custom fuel cap covers<br>for your Harley','mv.p':'Designed with you, in 3D, made by hand.','mv.cta':'See the work','ct2.bp2':'We also make belt buckles to your design.','ct2.wk':'Our work','ct2.wkp':'Every fuel cap cover is a one-off, designed around the idea of whoever fits it.','ct2.gt':'Collaborations','ct2.gh':'Gas Monkey Garage','ct2.gp':'We have worked with Gas Monkey Garage, the American customizer featured on DMAX. The project started with us: entirely Italian, designed in 3D, handmade and protected by copyright. It is the same work we do for you: a one-off piece for your bike that nobody else has.','ct2.bt':'Not only fuel cap covers','ct2.bh':'Belt buckles, your design','ct2.bp':'The same method applies to belt buckles and other motorcycle accessories: tell us what you want to create.','ct2.tag':'[Custom · Motorcycles]','ct2.title':'Your fuel cap cover,<br>designed from scratch.','ct2.sub':'A truly unique customization for your Harley Davidson.','ct2.cta':'Write to us on WhatsApp','ct2.see':'How it works ↓','ct2.how':'How it works','ct2.s1t':'You tell us the idea','ct2.s1p':'Show us or describe your idea.','ct2.s2t':'We look at the options','ct2.s2p':'We work out together what is feasible to get what you want.','ct2.s3t':'3D project','ct2.s3p':'We develop the project and show you your creation directly in 3D.','ct2.s4t':'Adjustments','ct2.s4p':'We discuss changes and details until the result is perfect for you.','ct2.s5t':'Made by hand','ct2.s5p':'After your final approval we make the cap cover with craft methods.','ct2.gal':'From drawing to piece','ct2.g1':'[The drawing]','ct2.g2':'[The 3D model]','ct2.g3':'[The finished piece]','ct2.g4':'[Two finishes compared]','ct2.i1t':'For whom','ct2.i1p':'For the fuel tank of your Harley Davidson.','ct2.i2t':'Price and timing','ct2.i2p':'They depend on the project: we give them to you with the quote, before starting.','ct2.i3t':'How to order','ct2.i3p':'Write to us on WhatsApp: we reply within 48 hours.','ct2.end':'Got an idea<br>for your tank?','wa.ct2':'Hi Argento Nero, I would like a custom fuel cap cover for my Harley Davidson.','tk7.t':'<span>Custom fuel cap cover</span><i>✦</i><span>3D project</span><i>✦</i><span>Handmade in Italy</span><i>✦</i><span>Harley Davidson</span><i>✦</i><span>Custom fuel cap cover</span><i>✦</i><span>3D project</span><i>✦</i><span>Handmade in Italy</span><i>✦</i><span>Harley Davidson</span><i>✦</i>','nav.rings':'[Rings]','nav.objects':'[Objects]','f.objects':'Objects','cat.obj':'Object','price.tbd':'Coming soon','price.quote':'On request','ob.tag':'[Not only jewelry]','ob.all':'[See the objects]','ob.h':'For home and for you','ob.p':'The Oniricum Recuper perfume and other Argento Nero objects: to bring the same mark into everyday life.','nav.bracelets':'[Bracelets]','nav.all':'[Whole catalogue]','nav.bands':'[Bands]','nav.necklaces':'[Necklaces]','nav.custom':'[Custom]','nav.sizes':'[Sizes]','nav.video':'[Video]','nav.cart':'Cart',
    'hero.tag':'[925 Silver · Handmade in Italy]',
    'hero.sub':'Rings, bands and necklaces in 925 silver. Modelled in 3D and finished by hand in Italy, with natural stones and an antique finish. Gothic, rock, never ordinary.',
    'hero.cta1':'Explore the collection','hero.cta2':'Create your piece',
    'cat.title':'Catalog','cat.sub':'Twelve creations in 925 silver, all nickel free and delivered in signature Argento Nero packaging.',
    'f.all':'All','f.rings':'Rings','f.bands':'Bands','f.necklaces':'Necklaces',
    't.all':'All stories','t.stones':'Natural stones','t.sacred':'Sacred & myth','t.rock':'Rock & biker','t.daily':'Everyday',
    'st.tag':'[Manifesto]','st.title':'Every ring<br>is a sign.',
    'st.text':'Argento Nero was born where gothic iconography meets the energy of rock. Every piece is shaped and finished by hand in Italy, in antique 925 silver: metal that tells a story, stones with unique veining, no mass production.',
    's1.tag':'[01 · Natural stones]','s1.title':'Labradorite, amethyst, whisky quartz','s1.text':'Every stone has its own reflections and veining: no two rings are alike. Openwork settings, intertwined branches, raised scrolls.',
    's2.tag':'[02 · Sacred & myth]','s2.title':'Sorrow, eternity, creation','s2.text':'Holy Tear, Ouroboros, Creation of Adam: jewelry that carries an ancient symbol on your finger, sculpted in silver with great precision.',
    's3.tag':'[03 · Rock & biker]','s3.title':'Mean looks, smell of gasoline','s3.text':'Heavy chains, skulls, flames in relief. Weighty pieces made to be worn every day and to last a lifetime.',
    's.cta':'See the selection →',
    'c.tag':'[Custom projects]','c.how':'[How it works]','tk2.t':'<span>925 silver</span><i>✦</i><span>Handmade in Italy</span><i>✦</i><span>Nickel free</span><i>✦</i><span>Unique pieces, never mass-made</span><i>✦</i><span>925 silver</span><i>✦</i><span>Handmade in Italy</span><i>✦</i><span>Nickel free</span><i>✦</i><span>Unique pieces, never mass-made</span><i>✦</i>','tk.t':'<span>Custom design</span><i>✦</i><span>925 silver</span><i>✦</i><span>Handmade in Italy</span><i>✦</i><span>Stones and engravings of your choice</span><i>✦</i><span>In your size</span><i>✦</i><span>One piece only: yours</span><i>✦</i><span>Reply with a proposal and quote</span><i>✦</i><span>Custom design</span><i>✦</i><span>925 silver</span><i>✦</i><span>Handmade in Italy</span><i>✦</i><span>Stones and engravings of your choice</span><i>✦</i><span>In your size</span><i>✦</i><span>One piece only: yours</span><i>✦</i><span>Reply with a proposal and quote</span><i>✦</i>','c.tag2':'Custom projects','hero.scroll':'Scroll ↓','ph.t':'Designed in 3D, finished by hand: <br>for those who never go unnoticed.','c.sub':'A one-of-a-kind jewel, designed with you and handmade in Italy.','c.title':'Your piece,<br>designed from scratch.',
    'c.text':'Got an idea, a symbol, a sketch? We turn it into a unique 925 silver jewel, with stones and engraving of your choice. Message us on WhatsApp: we reply with a proposal and a quote.',
    'cup.cta':'Customize your jewel','c.s1':'You tell us the idea or send a reference','c.s2':'We design and approve the project together','c.s3':'We handcraft it in Italy and ship it','c.cta':'Message us on WhatsApp',
    'z.title':'Size guide','z.sub':'We make every ring in your size at no extra cost. Here\'s how to find it in two minutes.',
    'z.a.t':'Measure a ring that fits','z.a.p':'Take a ring you already wear on the same hand and finger. Measure the INNER diameter of the ring, the space where the finger goes, not the outside.',
    'z.b.t':'Or use a string','z.b.p':'Wrap a string around your finger, mark where it closes and measure the length: that is the circumference.',
    'z.c.t':'Compare with the chart','z.c.p':'Find your size below and add it to your order or send it on WhatsApp. If unsure, we\'ll help.',
    'z.t1':'IT size','z.t2':'Diameter (mm)','z.t3':'Circumference (mm)',
    'v.title':'Video','v.sub':'The workshop, the gestures, the details. Reels coming soon.',
    'ft.contact':'[Contact]','ft.shop':'[Shop]','ft.help':'[Help]','ft.brand':'[The brand]','ft.where':'[Workshop]','ft.addr':'Via XXV Aprile, 90A, 52048 Monte San Savino AR, Italy','nav.faq':'[FAQ]','ft.info':'[Info]','ft.promise':'[Our promise]','ft.promise.t':'925 silver, nickel free, hypoallergenic. Handmade in Italy. Signature Argento Nero packaging.',
    'p.add':'Add to cart','p.ask':'Ask on WhatsApp','p.note':'[Any size on request · Worldwide shipping]',
    'p.mat':'Material','p.fin':'Finish','p.stone':'Stone','p.size':'Top width','p.made':'Made',
    'p.matv':'925 silver','p.finv':'Antique','p.madev':'Handmade in Italy, nickel free',
    'cat.ring':'Ring','cat.band':'Band','cat.neck':'Necklace','empty':'No pieces in this selection.',
    'hero.l':'[925 Silver]','hero.r':'[Handmade in Italy]','hero.scroll':'Scroll ↓',
    'hero.sub':'Rings, bands and necklaces modelled in 3D and finished by hand in Italy, with natural stones and an antique finish. Gothic, rock, never ordinary.',
    'vw.list':'Index','vw.grid':'Gallery','rl.title':'Reliquary',
    's1.tag':'[Natural stones]','s2.tag':'[Sacred & myth]','s3.tag':'[Rock & biker]',
    's1.text':'Every stone has its own reflections and veining: no two rings are alike.',
    's2.text':'Holy Tear, Ouroboros, Creation of Adam: ancient symbols sculpted in silver.',
    's3.text':'Heavy chains, skulls, flames in relief. Pieces made to last a lifetime.',
    's4.tag':'[Everyday]','s4.title':'Bands and details you never take off','s4.text':'Slim bands and necklaces, durable and hypoallergenic, made to wear every day.',
    'st.full':'Every ring is a sign. Argento Nero was born where gothic iconography meets the energy of rock. Every piece is shaped by hand in Italy, in antique 925 silver. Metal that tells a story, stones with unique veining, no mass production.',
    'seal':'Message us on WhatsApp · Message us on WhatsApp · ',
    'z.d':'2. Put your ring on the screen and measure the INSIDE','z.dhelp':'Place your ring on the screen and move the slider until the circle matches the INSIDE of the ring (the hole), not the outer edge.','z.cal':'1. Calibrate your screen with a 2 euro coin','z.next':'Done, continue','z.redo':'Recalibrate screen','z.calp':'One time only: it makes the measuring circle exact on your screen. Place a 2 euro coin on the circle and move the slider until the edge of the coin matches the edge of the circle.','z.res':'Italian size','z.circ':'Circumference mm',
    'z.a.p':'Take a ring you already wear on the same hand and finger. Measure the INNER diameter of the ring, the space where the finger goes, not the outside. Then move the slider.',
    'z.b.p':'Wrap a string around your finger, mark where it closes and measure the length: that is the circumference. Divide it by 3.14 to get the diameter.',
    'z.c.t':'Tell us your size','z.c.p':'Add it to your order or message us on WhatsApp. We make every size at no extra cost.',
    'hero.cta1':'Discover Argento Nero ↓',
    'e1.h1':'The world fades.<br>Silver stays.','e1.wide':'<span>Silver</span><span>is</span><span>Character</span>',
    'e1.p1':'Argento Nero was born where gothic iconography meets the energy of rock. Every piece is shaped and finished by hand in Italy, in antique 925 silver: metal that tells a story, stones with unique veining, no mass production.',
    'e1.p2':'Massive rings, slim bands, heavy chains. All creations are nickel free, hence hypoallergenic, and arrive in signature Argento Nero packaging. Every ring is made in your size at no extra cost.',
    'e1.h2':'The world fades.<br>Silver stays.',
    'e2.tag':'[Handmade in Italy]','e2.h':'Every piece<br>is made<br>by hand.',
    'ab.title':'About us',
    'ab.p1':'Argento Nero is a 925 silver jewelry brand born from a love of gothic, rock and Italian craftsmanship. Every creation starts as a drawing, is modelled in 3D, then made in metal and finished by hand down to the last detail.',
    'ab.p2':'We use only nickel-free metals and natural stones such as labradorite, amethyst and whisky quartz. Got an idea? We turn it into a unique piece: message us and we design your jewel together.',
    'ab.cta':'Create your piece →',
    'nav.about':'[About]','tk4.t':'<span>Rings and necklaces</span><i>✦</i><span>925 silver</span><i>✦</i><span>Nickel free</span><i>✦</i><span>Signature Argento Nero packaging</span><i>✦</i><span>Rings and necklaces</span><i>✦</i><span>925 silver</span><i>✦</i><span>Nickel free</span><i>✦</i><span>Signature Argento Nero packaging</span><i>✦</i>','fq.sub':'Materials, sizes, shipping and silver care: answers to the most frequent questions.','tk5.t':'<span>Materials</span><i>✦</i><span>Sizes</span><i>✦</i><span>Shipping</span><i>✦</i><span>Silver care</span><i>✦</i><span>Materials</span><i>✦</i><span>Sizes</span><i>✦</i><span>Shipping</span><i>✦</i><span>Silver care</span><i>✦</i>','tk6.t':'<span>WhatsApp</span><i>✦</i><span>Email</span><i>✦</i><span>Custom projects</span><i>✦</i><span>WhatsApp</span><i>✦</i><span>Email</span><i>✦</i><span>Custom projects</span><i>✦</i><span>WhatsApp</span><i>✦</i><span>Email</span><i>✦</i><span>Custom projects</span><i>✦</i>','cup.h':'Thinking of a piece<br>that doesn\'t exist yet?','z.hsub':'Find the right size for your ring, from home.','tk3.t':'<span>Measure a ring</span><i>✦</i><span>Or use a string</span><i>✦</i><span>Download the guide and print it</span><i>✦</i><span>Every size on request, at no extra cost</span><i>✦</i><span>Measure a ring</span><i>✦</i><span>Or use a string</span><i>✦</i><span>Download the guide and print it</span><i>✦</i><span>Every size on request, at no extra cost</span><i>✦</i>','c.wa':'Message us on WhatsApp →','ft.returns':'Returns and refunds','ct.fb.t':'Follow us on Facebook','dz.1':'Modelled in 3D, finished by hand','dz.2':'92.5% pure silver','dz.3':'Oxidised recesses for depth','dz.4':'Nickel free, hypoallergenic','ft.news':'Join the Argento Nero world: news, new pieces and previews straight to your inbox.','ft.ph':'Sign up','ft.store':'Come and visit us','ft.vat':'to be added','ve.1':'Discover','ve.2':'the collection','ve.3':'Handmade in Italy','ve.4':'925 silver','ve.5':'Nickel free','ve.new':'New collection','st.1':'Silver','st.2':'Nickel','st.3':'Handmade','nav.contact':'[Contact]','ct.title':'Contact','ct.sub':'Write to us for information, a size or a custom project: we reply within 48 hours.','ct.wa.l':'[WhatsApp]','ct.wa.t':'Message us on WhatsApp','ct.ig.t':'Follow us on Instagram','ct.cu.l':'[Custom]','ct.cu.t':'Tell us about your project','ct.where.l':'[Workshop]','ct.map':'Open the map →','sp.1':'925 silver','sp.2':'0% nickel','sp.3':'Natural stone','sp.4':'Handmade','sp.5':'Antique finish','dt.tag':'[Every piece]','dt.hint':'Drag to rotate','dt.t':'Real silver, made by hand','z.h1':'With a ring','z.h2':'Or: with a string','y.1t':'Wrap a string around your finger','y.1p':'Take a thin string and wrap it once around the finger where you will wear the ring. Mark with a pen where it closes.','y.2t':'Measure the length','y.2p':'Lay the string on a ruler: that is the circumference in millimeters. Find it in the Circumference column of the chart below and read your size.','bs.title':'Best sellers','hero.cta3':'Explore the collection','car.title':'The collection','tr.a':'925 silver','tr.b':'Handmade in Italy','tr.c':'Nickel free · Hypoallergenic','tr.more':'Our story →','ab2.a1':'925 / 1000','ab2.a2':'Sterling silver','ab2.a3':'Bronze','ab2.n1':'0% nickel','ab2.n2':'Hypoallergenic','ab2.k1':'Labradorite','ab2.k2':'Amethyst','ab2.k3':'Whisky quartz','ab.sub':'Gothic 925 silver jewelry, modelled in 3D and finished by hand in Italy.','t.bands':'Bands','cats.type':'By type','cats.story':'By story','z.pdf':'Download the printable guide (PDF)','z.pdfnote':'Print at 100% · circle gauge, strip and chart','pp.3d':'3D','pp.3dhint':'3D test model · Drag to rotate','pp.demo':'Demo example · Drag to rotate','cats.title':'Explore','e2.h2':'A mark<br>that lasts<br>over time.','z.t4':'US size','pp.360':'360°','pp.photos':'Photos','pp.drag':'Drag to rotate','ab.more':'Read our story →','ab2.h':'Handmade.<br>Made to last.','nav.catalog':'[Catalog]','ft.title':'Featured','vf.all':'View the full catalog →','vf.bar':'[View the full catalog]','c.more':'See how it works →','pop.tag':'[Newsletter]','pop.h':'Every ring is born<br>for someone.','pop.p':'Leave your email: we will tell you how we work in the workshop and let you know when a new piece is born.','pop.ph':'Your email','pop.btn':'Sign up','pop.no':'No, thanks','pop.ok':'Welcome to the workshop. Check your inbox.','pop.close':'Close','pop.c1':'I want to receive emails from Argento Nero. You can unsubscribe anytime.','pop.c2':'I also want updates about my order and news on WhatsApp.','pop.legal':'Read the <a href="https://www.argentonero.shop/privacy-policy" target="_blank" rel="noopener">Privacy Policy</a> and the <a href="https://www.argentonero.shop/about-1" target="_blank" rel="noopener">Cookie Policy</a>.','pop.tel':'WhatsApp number',
    'pp.rel':'You may also like','pp.size':'Ring size (IT)','pp.size.ph':'e.g. 18','pp.care':'Jewelry care','pp.care.t':'Avoid perfume and salt water, dry with a soft cloth and store the jewel in its packaging. Antique silver should not be polished with abrasive products.',
    'pp.ship':'Shipping and sizes','pp.ship.t':'We ship in Italy and worldwide, in signature Argento Nero packaging. Every ring is made in your size at no extra cost.','pp.notfound':'Product not found.','pp.back':'← Back to catalog',
    'cnt.one':'1 creation','cnt.n':' creations',
    'cu.tag':'[Tell us your idea]','cu.h':'Your jewel starts here','cu.p':'Fill it in and we open WhatsApp with your message ready.',
    'cu.type':'What do you want to create?','cu.o1':'Ring','cu.o2':'Band','cu.o3':'Necklace or chain','cu.o4':'Other','cu.metal':'Material','cu.m1':'925 silver','cu.m2':'Bronze',
    'cu.size':'Size','cu.sizehelp':'Not sure? Size guide →','cu.stone':'Stone or details','cu.stone.ph':'e.g. labradorite, engraving, skull…','cu.idea':'Your idea','cu.idea.ph':'Symbols, stones, metal, references…','cu.send':'Send on WhatsApp',
    'wa.generic':'Hi Argento Nero, I would like some information.','wa.custom':'Hi Argento Nero, I would like a custom piece.',
    'z.table':'Full chart',
    'ab2.p3':'Our style blends gothic iconography with rock energy, with one rule: simplicity and immediacy. No frills, just signs you recognise at first glance.',
    'ab2.proc':'From drawing to finger','ab2.s1t':'Drawing','ab2.s1p':'Every jewel starts as a sketch: a symbol, a shape, an idea of yours or ours.',
    'ab2.s2t':'3D model','ab2.s2p':'The drawing is modelled on the computer in 3D, with every detail of the relief.',
    'ab2.s3t':'Casting','ab2.s3p':'The model takes shape in 925 silver, in Italy, using nickel-free metals.',
    'ab2.s4t':'Hand finishing','ab2.s4p':'Finishing, antiquing and stone setting, down to the last detail.',
    'ab2.mat':'Materials','ab2.m1t':'925 silver','ab2.m1p':'Sterling silver: 92.5% pure silver. Some models also in bronze.',
    'ab2.m2t':'Nickel free','ab2.m2p':'All creations are hypoallergenic and delivered in signature Argento Nero packaging.',
    'ab2.m3t':'Natural stones','ab2.m3p':'Labradorite, amethyst, whisky quartz: every stone has unique veining and reflections.',
    'mq':['925 Silver','Handmade in Italy','Nickel free','Antique finish','Natural stones','Custom made'],
    'faq':[
      ['What are Argento Nero jewels made of?','All jewelry is 925 sterling silver, some models also in bronze. They are made with nickel-free metals, so they are hypoallergenic.'],
      ['Is the jewelry handmade, and where?','Yes. Every piece is made in Italy with artisan techniques, shaped and finished by hand.'],
      ['How do I find my ring size?','Use the size guide on this page. We make every ring in the size you want at no extra cost: add it to your order or message us on WhatsApp.'],
      ['Do you make custom jewelry?','Yes. Tell us your idea, we design the project together and make it in 925 silver, with stones and engraving if you like. Message us on WhatsApp for a quote.'],
      ['Are the stones natural?','Yes, labradorite, amethyst and whisky quartz are natural: each stone has unique veining and reflections, so every piece is slightly different.'],
      ['What does antique finish mean?','A treatment that darkens the deep areas of the relief while the raised parts stay bright. It brings out the details and gives an aged look. Some models are also available polished.'],
      ['How do I clean and store silver?','Avoid perfume and salt water, dry with a soft cloth and store the jewel in its packaging. Antique silver should not be polished with abrasive products.'],
      ['Do you ship abroad, and how does it arrive?','Yes, we ship in Italy and worldwide. Every order arrives in signature Argento Nero packaging.']
    ]
  }
};

/* tedesco: dizionario e testi dei prodotti da js/de.js */
if (window.DE) {
  T.de = window.DE.t;
  PRODUCTS.forEach(p => { const d = window.DE.p[p.id]; if (!d || p.name.de) return;
    p.name.de = d.name; p.stone.de = d.stone; p.desc.de = d.desc;
    if (d.size) { if (typeof p.size === 'object') p.size.de = d.size; } });
} else { T.de = T.en; }

const page = document.body.dataset.page;
let lang = 'it', fCat = 'tutti', fTheme = 'tutti', cart = 0;
try { lang = localStorage.getItem('an-lang') || 'it'; if (!['it', 'en', 'de'].includes(lang)) lang = 'it'; cart = window.ANCart ? window.ANCart.count() : 0; } catch (e) {}
const qs = new URLSearchParams(location.search);
fCat = qs.get('cat') || 'tutti'; fTheme = qs.get('t') || 'tutti';
if (fCat === 'fedi') { fCat = 'anelli'; fTheme = 'fedi'; }
if (fTheme === 'quotidiano') fTheme = 'tutti';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const on = (s, ev, fn) => { const el = $(s); if (el) el.addEventListener(ev, fn); };
const LOC = {it:'it-IT', en:'en-US', de:'de-DE'}, DEC = lang => lang === 'en' ? '.' : ',';
const pick = (o, it, en, de) => ({it, en, de})[lang];
const tr = k => { const v = T[lang][k]; return v != null ? v : T.en[k]; };
const catLabel = c => ({anelli:'cat.ring', fedi:'cat.band', collane:'cat.neck', oggetti:'cat.obj'}[c]);
const label = p => p.theme.includes('fedi') ? 'cat.band' : catLabel(p.cat);
const eur = (n, p) => n ? '€ ' + n.toLocaleString(LOC[lang]) : tr(p && p.custom ? 'price.quote' : 'price.tbd');
const txt = v => typeof v === 'string' ? v : (v[lang] != null ? v[lang] : v.en);
const img = (p, i) => (p.photos && p.photos[i]) ? p.photos[i] + '?v=' + ((window.CATALOG && window.CATALOG.updated) || 4) : p.cat === 'oggetti' ? (p.soon ? 'assets/products-cut/oggetti/placeholder.svg' : `assets/products-cut/${p.folder}/${i + 1}.${p.ext[i]}?v=4`) : `assets/products-cut/${p.folder}/${i + 1}.png?v=2`;
const refreshCart = () => { cart = window.ANCart ? window.ANCart.count() : 0; const n = $('#cartN'); if (n) n.textContent = cart; const b = $('#cartBtn'); if (b) b.classList.toggle('has', cart > 0); };
const addToCart = (id, size) => { if (window.ANCart) window.ANCart.add(id, size); refreshCart(); };
const waLink = msg => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;

/* scheda breve (catalogo, in evidenza, correlati) */
const card = p => `
  <a class="row${p.cat === 'collane' ? ' hang' : ''}" href="${p.custom ? p.id + '.html' : 'prodotto.html?p=' + p.id}" aria-label="${txt(p.name)}">
    <span class="n">[${tr(label(p))}]</span>
    <img class="th" src="${img(p, 0)}" alt="${txt(p.name)}${p.cat === 'oggetti' ? '' : ', argento 925'}" loading="lazy">
    <span class="nm">${txt(p.name)}</span>
    <span class="pr">${eur(p.price, p)}</span>
  </a>`;

function applyI18n() {
  document.documentElement.lang = lang;
  $$('[data-i18n]').forEach(e => { let v = tr(e.dataset.i18n); if (typeof v === 'string') { if (e.closest('.footer, .site-header, .mobile-menu')) v = v.replace(/^\[|\]$/g, ''); e.textContent = v; } });
  $$('[data-i18n-html]').forEach(e => { e.innerHTML = tr(e.dataset.i18nHtml); });
  $$('[data-i18n-ph]').forEach(e => { e.placeholder = tr(e.dataset.i18nPh) || ''; });
  $$('[data-i18n-aria]').forEach(e => { e.setAttribute('aria-label', tr(e.dataset.i18nAria) || ''); });
  $$('.sealText').forEach(e => { e.textContent = pick(0, 'Scrivici su WhatsApp · Scrivici su WhatsApp · ', 'Message us on WhatsApp · Message us on WhatsApp · ', 'Schreib uns auf WhatsApp · Schreib uns auf WhatsApp · '); });
  $$('[data-wa]').forEach(a => { a.href = waLink(tr(a.dataset.wa)); });
  $$('[data-count]').forEach(e => { e.textContent = '(' + PRODUCTS.filter(p => p.cat === e.dataset.count).length + ')'; });
  $$('[data-pdf]').forEach(a => { a.href = `assets/downloads/guida-taglie-argento-nero-${lang}.pdf`; });
  $('#cartN').textContent = cart; $('#cartBtn').classList.toggle('has', cart > 0);
  $$('.langsw button, .ft-lang button').forEach(b => { const on = b.dataset.lang === lang; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
  if ($('#list')) renderList();
  if ($('#featured')) renderFeatured();
  if ($('#carousel')) renderCarousel();
  if ($('#objGrid')) $('#objGrid').innerHTML = PRODUCTS.filter(p => p.cat === 'oggetti').map(card).join('');
  if ($('#pp')) renderProduct();
  if ($('#faqList')) renderFaq();
  if ($('#cartPage') && window.renderCart) window.renderCart();
  if ($('#sizeRows')) renderSizes();
  if ($('#dia')) sizeUpdate();
}

/* catalogo */
function renderList() {
  const items = PRODUCTS.filter(p => p.cat !== 'oggetti' && (fCat === 'tutti' || p.cat === fCat) && (fTheme === 'tutti' || p.theme.includes(fTheme)));
  $('#list').innerHTML = items.length ? items.map(card).join('') : `<p class="empty">${tr('empty')}</p>`;
  $$('#tabs button').forEach(b => b.classList.toggle('on', b.dataset.f === fCat));
  $$('#chips button').forEach(b => b.classList.toggle('on', b.dataset.t === fTheme));
  const c = $('#count'); if (c) c.textContent = items.length === 1 ? tr('cnt.one') : items.length + tr('cnt.n');
}
function setFilter(cat, theme) {
  if (cat) fCat = cat; if (theme) fTheme = theme;
  renderList();
}

/* fila di pezzi che scorre (home proposta) */
function renderCarousel() {
  const ids = ['uroboro', 'creazione-adamo', 'santa-lacrima', 'maglia-marina', 'piccola-pallinata'];
  $('#carousel').innerHTML = ids.map(id => { const p = PRODUCTS.find(x => x.id === id); return `
    <a class="cc" href="prodotto.html?p=${p.id}" aria-label="${txt(p.name)}">
      <img src="${img(p, 0)}" alt="${txt(p.name)}, argento 925" loading="lazy" draggable="false">
      <span class="nm">${txt(p.name)}</span><span class="pr">${eur(p.price, p)}</span>
    </a>`; }).join('');
  carButtons();
}
/* frecce solo se c'è davvero qualcosa da scorrere */
function carButtons() {
  const c = $('#carousel'), b = $('.bs .car-btns');
  if (c && b) b.style.visibility = c.scrollWidth > c.clientWidth + 2 ? '' : 'hidden';
}
addEventListener('resize', carButtons);
on('#carPrev', 'click', () => $('#carousel').scrollBy({left: -$('#carousel').clientWidth * .7, behavior: 'smooth'}));
on('#carNext', 'click', () => $('#carousel').scrollBy({left: $('#carousel').clientWidth * .7, behavior: 'smooth'}));

/* in evidenza (home) */
function renderFeatured() {
  const ids = ['notte-velata', 'occhio-serpente', 'uroboro', 'grande-gemma'];
  $('#featured').innerHTML = ids.map(id => card(PRODUCTS.find(p => p.id === id))).join('');
}

/* giri 360°: assets/360/manifest.json -> { "anello-uroboro": {"frames": 36, "ext": "webp"} } */
const spinReady = fetch('assets/360/manifest.json', {cache: 'no-store'}).then(r => r.ok ? r.json() : {}).catch(() => ({}));

function setupSpin(p, manifest) {
  const m = manifest[p.folder];
  const gal = $('.pp-gal'), main = $('#ppMain');
  if (!m || !gal || !main || $('.spin-btn', gal)) return;
  const N = m.frames, src = i => `assets/360/${p.folder}/${String(i).padStart(2, '0')}.${m.ext}`;
  const btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'spin-btn mono'; btn.textContent = tr('pp.360');
  const hint = document.createElement('span');
  hint.className = 'spin-hint mono'; hint.textContent = m.demo ? tr('pp.demo') : tr('pp.drag'); hint.hidden = true;
  gal.append(btn, hint);
  let frames = null, idx = 0, timer = null, on = false, startX = 0, startIdx = 0, drag = false;
  const show = i => { idx = ((i % N) + N) % N; main.src = frames ? frames[idx].src : src(idx); };
  const stopAuto = () => { clearInterval(timer); timer = null; };
  const enter = () => {
    on = true; btn.textContent = tr('pp.photos'); hint.hidden = false; gal.classList.add('is-spin');
    if (!frames) frames = Array.from({length: N}, (_, i) => { const im = new Image(); im.src = src(i); return im; });
    show(0);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) timer = setInterval(() => show(idx + 1), 110);
  };
  const leave = () => {
    on = false; stopAuto(); btn.textContent = tr('pp.360'); hint.hidden = true; gal.classList.remove('is-spin');
    main.src = img(p, 0);
  };
  btn.addEventListener('click', () => on ? leave() : enter());
  main.addEventListener('pointerdown', e => { if (!on) return; stopAuto(); drag = true; startX = e.clientX; startIdx = idx; main.setPointerCapture(e.pointerId); });
  main.addEventListener('pointermove', e => { if (!drag) return; show(startIdx - Math.round((e.clientX - startX) / (main.clientWidth / N * 1.6))); });
  const end = () => { drag = false; };
  main.addEventListener('pointerup', end); main.addEventListener('pointercancel', end);
  addEventListener('keydown', e => { if (!on) return; if (e.key === 'ArrowLeft') { stopAuto(); show(idx - 1); } if (e.key === 'ArrowRight') { stopAuto(); show(idx + 1); } });
}

/* modello 3D (three.js): assets/3d/manifest.json -> { "<cartella-prodotto>": {"glb": "assets/3d/x.glb"} } */
const model3d = fetch('assets/3d/manifest.json', {cache: 'no-store'}).then(r => r.ok ? r.json() : {}).catch(() => ({}));
function setup3D(p, manifest) {
  const m = manifest[p.folder], gal = $('.pp-gal'), main = $('#ppMain');
  if (!m || !gal || !main || $('.btn3d', gal)) return;
  const btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'spin-btn btn3d mono'; btn.textContent = tr('pp.3d');
  btn.style.right = $('.spin-btn', gal) ? '88px' : '12px';
  const hint = document.createElement('span');
  hint.className = 'spin-hint mono'; hint.textContent = tr('pp.3dhint'); hint.hidden = true;
  gal.append(btn, hint);
  let box = null, inst = null;
  const off = () => { if (inst) inst.destroy(); if (box) box.remove(); inst = box = null; main.style.visibility = ''; hint.hidden = true; btn.textContent = tr('pp.3d'); gal.classList.remove('is-3d'); };
  btn.addEventListener('click', async () => {
    if (box) return off();
    box = document.createElement('div'); box.className = 'three-box';
    gal.insertBefore(box, main.nextSibling);
    main.style.visibility = 'hidden'; hint.hidden = false; btn.textContent = tr('pp.photos'); gal.classList.add('is-3d');
    const v = await import('./viewer3d.js');
    if (box) inst = v.mount(box, m.glb);
  });
}

/* scheda prodotto */
function renderProduct() {
  if (qs.get('p') === 'profumo') { location.replace('profumo.html'); return; }
  const p = PRODUCTS.find(x => x.id === qs.get('p'));
  if (!p) { $('#pp').innerHTML = `<p class="empty">${tr('pp.notfound')} <a class="link" href="catalogo.html">${tr('pp.back')}</a></p>`; return; }
  const n = String(PRODUCTS.indexOf(p) + 1).padStart(2, '0');
  document.title = `${txt(p.name)} | Argento Nero`;
  $('#crumbName').textContent = txt(p.name);
  $('#pp').innerHTML = `
    <div class="pp-gal${p.cat === 'collane' ? ' hang' : ''}">
      <img id="ppMain" src="${img(p, 0)}" alt="${txt(p.name)}${p.cat === 'oggetti' ? '' : ', argento 925'}">
      <div class="pp-thumbs">${p.ext.map((_, i) => `<img src="${img(p, i)}" class="${i ? '' : 'on'}" alt="" data-i="${i}">`).join('')}</div>
    </div>
    <div class="pp-info">
      <p class="mono">N°${n} · [${tr(label(p))}]</p>
      <h1 class="d-title pp-name">${txt(p.name)}</h1>
      <p class="pp-price">${eur(p.price, p)}</p>
      ${p.cat !== 'collane' && p.cat !== 'oggetti' ? (p.sizes && p.sizes.length ? `<label class="pp-sz"><span class="mono">${tr('pp.size')}</span><select id="ppSize"><option value="">${pick(0, 'Scegli la misura', 'Choose your size', 'Größe wählen')}</option>${p.sizes.map(s => `<option>${s}</option>`).join('')}</select></label>` : `<label class="pp-sz"><span class="mono">${tr('pp.size')}</span><input id="ppSize" type="text" placeholder="${tr('pp.size.ph')}"></label>`) : ''}
      ${p.stock === 0 ? `<p class="pp-stock out mono">${pick(0, 'Esaurito', 'Sold out', 'Ausverkauft')}</p>` : (p.stock > 0 && p.stock <= 3 ? `<p class="pp-stock mono">${pick(0, 'Ultimi ' + p.stock + ' pezzi', 'Only ' + p.stock + ' left', 'Nur noch ' + p.stock)}</p>` : '')}
      ${p.lead && txt(p.lead) ? `<p class="pp-lead mono">${txt(p.lead)}</p>` : ''}
      ${p.custom ? '' : `<button class="btn" id="ppAdd"${p.stock === 0 ? ' disabled' : ''}>${p.stock === 0 ? pick(0, 'Esaurito', 'Sold out', 'Ausverkauft') : tr('p.add')}</button>`}
      <a class="btn${p.custom ? '' : ' ghost'}" id="ppWa" target="_blank" rel="noopener" href="#">${tr('p.ask')}</a>
      <p class="pp-desc">${txt(p.desc)}</p>
      <dl class="specs"${p.cat === 'oggetti' ? ' hidden' : ''}>
        <dt>${tr('p.mat')}</dt><dd>${tr('p.matv')}</dd>
        <dt>${tr('p.fin')}</dt><dd>${tr('p.finv')}</dd>
        <dt>${tr('p.stone')}</dt><dd>${txt(p.stone)}</dd>
        <dt>${tr('p.size')}</dt><dd>${txt(p.size)}</dd>
        <dt>${tr('p.made')}</dt><dd>${tr('p.madev')}</dd>
      </dl>
      <div class="acc">
        <div class="qa"><button>${tr('pp.care')}</button><p class="a">${tr('pp.care.t')}</p></div>
        <div class="qa"><button>${tr('pp.ship')}</button><p class="a">${tr('pp.ship.t')}</p></div>
      </div>
      <p class="note mono">${tr('p.note')}</p>
    </div>`;
  $$('.pp-thumbs img').forEach(t => t.addEventListener('click', () => { $('#ppMain').src = img(p, +t.dataset.i); $('#ppMain').classList.toggle('worn', p.ext[+t.dataset.i] === 'jpg'); $$('.pp-thumbs img').forEach(x => x.classList.remove('on')); t.classList.add('on'); }));
  const old = $('.buybar'); if (old) old.remove();
  const bar = document.createElement('div'); bar.className = 'buybar';
  bar.innerHTML = `<div><span class="mono">${txt(p.name)}</span><b>${eur(p.price, p)}</b></div><button class="btn" type="button">${tr(p.custom ? 'p.ask' : 'p.add')}</button>`;
  document.body.appendChild(bar);
  $('.btn', bar).addEventListener('click', () => (p.custom ? $('#ppWa') : $('#ppAdd')).click());
  spinReady.then(m => setupSpin(p, m));
  model3d.then(m => setup3D(p, m));
  if ($('#ppAdd')) $('#ppAdd').addEventListener('click', () => {
    const szEl = $('#ppSize'), sz = szEl ? szEl.value.trim() : '';
    if (szEl && !sz) { szEl.classList.add('need'); szEl.focus(); if (szEl.tagName === 'INPUT') szEl.placeholder = pick(0, 'Scrivi la misura (es. 18)', 'Enter your size (e.g. 18)', 'Größe eingeben (z. B. 18)'); return; }
    if (szEl) szEl.classList.remove('need');
    addToCart(p.id, sz); const b = $('#ppAdd'), t = b.textContent; b.textContent = '✓'; setTimeout(() => { b.textContent = t; }, 1400);
  });
  $('#ppWa').addEventListener('click', () => {
    const sz = $('#ppSize') && $('#ppSize').value.trim();
    $('#ppWa').href = waLink(pick(0, 'Ciao, vorrei info su: ', 'Hi, I would like info about: ', 'Hallo, ich hätte gern Infos zu: ') + txt(p.name) + (sz ? pick(0, ` (misura ${sz})`, ` (size ${sz})`, ` (Größe ${sz})`) : ''));
  });
  $('#ppWa').href = waLink(pick(0, 'Ciao, vorrei info su: ', 'Hi, I would like info about: ', 'Hallo, ich hätte gern Infos zu: ') + txt(p.name));
  $$('.acc .qa button').forEach(b => b.addEventListener('click', () => b.parentElement.classList.toggle('on')));
  const rel = PRODUCTS.filter(x => x.id !== p.id && x.cat !== 'oggetti').sort((a, b) => (b.cat === p.cat) - (a.cat === p.cat)).slice(0, 4);
  $('#related').innerHTML = rel.map(card).join('');
}

/* FAQ */
function renderFaq() {
  const f = tr('faq');
  $('#faqList').innerHTML = f.map(([q, a]) => `<div class="qa"><button>${q}</button><p class="a">${a}</p></div>`).join('');
  $$('#faqList .qa button').forEach(b => b.addEventListener('click', () => b.parentElement.classList.toggle('on')));
  $('#ld-faq').textContent = JSON.stringify({'@context':'https://schema.org','@type':'FAQPage',inLanguage:lang,mainEntity:f.map(([q, a]) => ({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))});
}

/* taglie: tabella e strumento (taglia IT = circonferenza mm - 40) */
function renderSizes() {
  let r = '';
  for (let n = 8; n <= 30; n++) {
    const c = 40 + n, d = c / Math.PI, us = Math.round(((d - 11.63) / 0.8128) * 2) / 2;
    r += `<tr data-it="${n}"><td class="it">${n}</td><td>${d.toFixed(1).replace('.', DEC(lang))}</td><td>${c}</td><td>${String(us).replace('.', DEC(lang))}</td></tr>`;
  }
  $('#sizeRows').innerHTML = r;
}
let pxmm = (matchMedia('(pointer:coarse)').matches && innerWidth < 800) ? 6.1 : 3.78;
let calDone = false;
try { const s = parseFloat(localStorage.getItem('an-pxmm')); if (s > 2 && s < 10) { pxmm = s; calDone = true; } } catch (e) {}
{ const t = $('#szTool'); if (t) t.dataset.step = calDone ? '2' : '1'; }
function calUpdate() {
  const bar = $('#calBar'); if (bar) bar.style.width = bar.style.height = (25.75 * pxmm) + 'px';
  const r = $('#calRange'); if (r) r.value = pxmm;
}
on('#calRange', 'input', e => { pxmm = parseFloat(e.target.value); try { localStorage.setItem('an-pxmm', pxmm); } catch (er) {} calUpdate(); sizeUpdate(); });
on('#calNext', 'click', () => { try { localStorage.setItem('an-pxmm', pxmm); } catch (er) {} $('#szTool').dataset.step = '2'; sizeUpdate(); });
on('#calRedo', 'click', () => { $('#szTool').dataset.step = '1'; calUpdate(); });
function sizeUpdate() {
  calUpdate();
  const d = parseFloat($('#dia').value), c = d * Math.PI;
  const f = (n, k = 1) => n.toLocaleString(LOC[lang], {minimumFractionDigits: k, maximumFractionDigits: k});
  $('#outIT').textContent = Math.round(c - 40);
  $('#outD').textContent = f(d); $('#outC').textContent = f(c);
  const px = d * pxmm;
  $('#ringCircle').style.width = $('#ringCircle').style.height = px + 'px';
  const wrap = $('.table-wrap'), rows = $$('#sizeRows tr');
  if (wrap && rows.length) {
    const n = Math.round(c - 40);
    rows.forEach(tr => tr.classList.toggle('now', +tr.dataset.it === n));
    const row = rows.find(tr => +tr.dataset.it === n);
    if (row) wrap.scrollTop = row.offsetTop - wrap.clientHeight / 2 + row.offsetHeight / 2;
  }
}

/* su misura: modulo -> WhatsApp */
on('#cuForm', 'submit', e => {
  e.preventDefault();
  const sel = id => { const s = $(id); return s.options[s.selectedIndex].textContent; };
  const L = pick(0, ['Ciao Argento Nero, vorrei un gioiello su misura.', 'Tipo', 'Misura', 'Idea'], ['Hi Argento Nero, I would like a custom jewel.', 'Type', 'Size', 'Idea'], ['Hallo Argento Nero, ich hätte gern ein individuelles Schmuckstück.', 'Art', 'Größe', 'Idee']);
  const lines = [L[0], `${L[1]}: ${sel('#cuType')}`];
  if ($('#cuSize').value.trim()) lines.push(`${L[2]}: ${$('#cuSize').value.trim()}`);
  if ($('#cuIdea').value.trim()) lines.push(`${L[3]}: ${$('#cuIdea').value.trim()}`);
  window.open(waLink(lines.join('\n')), '_blank', 'noopener');
});

/* comparsa */
let io;
function observe() {
  io = io || new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold: .1});
  $$('.rv:not(.in)').forEach(e => io.observe(e));
}

/* eventi comuni */
$$('.langsw button, .ft-lang button').forEach(b => b.addEventListener('click', () => { lang = b.dataset.lang; try { localStorage.setItem('an-lang', lang); } catch (e) {} applyI18n(); }));
on('#tabs', 'click', e => { const b = e.target.closest('button'); if (b) setFilter(b.dataset.f); });
on('#chips', 'click', e => { const b = e.target.closest('button'); if (b) setFilter(null, b.dataset.t); });
on('#cartBtn', 'click', () => { location.href = 'carrello.html'; })
function closeMenu() { $('#mobileMenu').classList.remove('on'); $('#burger').classList.remove('on'); document.documentElement.classList.remove('menu-open'); }
on('#burger', 'click', () => { const o = $('#mobileMenu').classList.toggle('on'); $('#burger').classList.toggle('on', o); document.documentElement.classList.toggle('menu-open', o); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
on('.mm-toggle', 'click', e => { const g = $('#mmCat'); const o = g.classList.toggle('open'); e.currentTarget.setAttribute('aria-expanded', o); });
$$('#mobileMenu a').forEach(a => a.addEventListener('click', closeMenu));
on('#dia', 'input', sizeUpdate);

/* parallax banner (home) */
const bgImg = $('[data-parallax]');
if (bgImg) addEventListener('scroll', () => {
  const r = bgImg.parentElement.getBoundingClientRect();
  if (innerWidth > 760 && r.bottom > 0 && r.top < innerHeight) bgImg.style.transform = `translateY(${-r.top * .08}px) scale(1.02)`;
}, {passive: true});

/* ramo di spine: sfondo trasparente, cresce seguendo i rami, poi respira (canvas) */
const thornBox = $('#thorn');
if (thornBox) {
  const cv = $('canvas', thornBox), ctx = cv.getContext('2d', {willReadFrequently: true});
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const load = u => new Promise((ok, ko) => { const i = new Image(); i.onload = () => ok(i); i.onerror = ko; i.src = u; });
  let src, tm, order, starts, disp, W, H, raf = 0, shown = 0;
  Promise.all([load('assets/reference/spine-cut-v.png'), load('assets/reference/spine-time-v.png')]).then(([a, b]) => {
    W = cv.width = a.width; H = cv.height = a.height;
    const grab = im => { const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d', {willReadFrequently: true}); x.drawImage(im, 0, 0); return x.getImageData(0, 0, W, H); };
    src = grab(a); tm = grab(b).data;
    // ordina i pixel per tempo di comparsa (counting sort a 256 livelli)
    const cnt = new Uint32Array(257);
    for (let i = 0; i < W * H; i++) if (src.data[i * 4 + 3] > 2) cnt[tm[i * 4] + 1]++;
    for (let k = 1; k < 257; k++) cnt[k] += cnt[k - 1];
    starts = cnt.slice(); order = new Uint32Array(cnt[256]);
    const pos = cnt.slice();
    for (let i = 0; i < W * H; i++) if (src.data[i * 4 + 3] > 2) order[pos[tm[i * 4]]++] = i;
    disp = ctx.createImageData(W, H);
    thornIO.observe(thornBox);
  });
  const reveal = T => {                       // mostra tutti i pixel con tempo <= T
    for (let k = shown; k <= T && k < 256; k++) {
      for (let n = starts[k]; n < starts[k + 1]; n++) {
        const p = order[n] * 4, d = disp.data, s = src.data;
        d[p] = s[p]; d[p + 1] = s[p + 1]; d[p + 2] = s[p + 2]; d[p + 3] = s[p + 3];
      }
    }
    shown = Math.max(shown, T + 1);
    ctx.putImageData(disp, 0, 0);
  };
  const grow = () => {
    cancelAnimationFrame(raf);
    if (still) { reveal(255); thornBox.classList.add('grown'); return; }
    const t0 = performance.now(), dur = 2600;
    const step = now => {
      const t = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - t, 2.4);
      reveal(Math.floor(e * 255));
      if (t < 1) raf = requestAnimationFrame(step); else thornBox.classList.add('grown');
    };
    raf = requestAnimationFrame(step);
  };
  const reset = () => { cancelAnimationFrame(raf); thornBox.classList.remove('grown'); shown = 0; if (disp) { disp.data.fill(0); ctx.putImageData(disp, 0, 0); } };
  var thornIO = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? grow() : reset()), {threshold: .3});
}

/* testo che riempie la larghezza (wordmark) */
function fit() {
  $$('[data-fit]').forEach(el => {
    const par = el.parentElement, cs = getComputedStyle(par);
    const W = el.hasAttribute('data-fit-self') ? el.clientWidth : par.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    const mobile = innerWidth <= 760;
    el.style.fontSize = '100px';
    const kids = [...el.children]; kids.forEach(x => x.style.display = 'inline-block');
    const ws = kids.map(x => x.getBoundingClientRect().width);
    kids.forEach(x => x.style.display = '');
    const w = mobile ? Math.max(...ws) : ws.reduce((t, x) => t + x, 0) + 24;
    el.style.fontSize = (100 * W / w * .99) + 'px';
  });
}
addEventListener('resize', fit);
if (document.fonts) document.fonts.ready.then(fit);

$$('.qa, .sz-how li, .steps li, .reel, .stairs li, .mat').forEach(e => e.classList.add('rv'));
applyI18n(); observe(); fit();


/* schermata di caricamento: nome che si riempie d'argento + spine + contatore, poi il sipario si apre */
(function () {
  const pl = $('#preloader'), root = document.documentElement;
  if (!pl || root.classList.contains('no-pre')) return;
  const seed = $('.pl-seed', pl), cnt = $('.pl-cnt', pl), barf = $('.pl-linefill', pl), thorn = $('.pl-thorn', pl);
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const MIN = still ? 300 : 2300, MAX = 5200, t0 = performance.now();
  const above = [...document.images].filter(i => i.loading !== 'lazy' && !pl.contains(i));
  let fontsOk = !document.fonts, pageOk = document.readyState === 'complete', shown = 0, closed = false;
  if (document.fonts) document.fonts.ready.then(() => { fontsOk = true; });
  addEventListener('load', () => { pageOk = true; });
  setTimeout(() => { pageOk = true; }, 3400);          // se qualche risorsa esterna è lenta non restiamo bloccati
  const real = () => {
    const imgs = above.length ? above.filter(i => i.complete).length / above.length : 1;
    return (fontsOk ? 25 : 0) + imgs * 55 + (pageOk ? 20 : 0);
  };
  const close = () => {
    if (closed) return; closed = true;
    try { sessionStorage.setItem('an-pre', '1'); } catch (e) {}
    pl.classList.add('out'); root.classList.remove('loading');
    setTimeout(() => { pl.classList.add('gone'); pl.remove(); }, 1300);
  };
  (function frame(now) {
    const el = now - t0, target = Math.min(real(), (el / MIN) * 100);
    shown += (target - shown) * 0.12;
    const p = Math.min(100, shown);
    if (seed) seed.style.clipPath = `inset(${(100 - p).toFixed(1)}% 0 0 0)`;
    if (barf) barf.style.transform = `scaleX(${(p / 100).toFixed(3)})`;
    if (thorn) thorn.style.setProperty('--p', (p / 100).toFixed(3));
    if (cnt) cnt.textContent = String(Math.round(p)).padStart(3, '0');
    if ((real() >= 99.5 && el >= MIN && shown > 98) || el > MAX) {
      if (seed) seed.style.clipPath = 'inset(0% 0 0 0)'; if (barf) barf.style.transform = 'scaleX(1)'; if (thorn) thorn.style.setProperty('--p', 1); if (cnt) cnt.textContent = '100';
      setTimeout(close, 450); return;
    }
    requestAnimationFrame(frame);
  })(t0);
})();


/* Best seller: trascinabile anche col mouse (oltre a frecce, dito e trackpad) */
(function () {
  const car = $('#carousel'); if (!car) return;
  let down = false, sx = 0, sl = 0, moved = 0;
  car.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; moved = 0; sx = e.clientX; sl = car.scrollLeft; car.classList.add('drag'); });
  addEventListener('pointermove', e => { if (!down) return; moved = Math.abs(e.clientX - sx); car.scrollLeft = sl - (e.clientX - sx); });
  addEventListener('pointerup', () => { down = false; car.classList.remove('drag'); });
  car.addEventListener('click', e => { if (moved > 6) e.preventDefault(); }, true);
  car.addEventListener('dragstart', e => e.preventDefault());
})();


/* sezione dettaglio: scorrendo, la camera zooma su parti dell'anello e escono le note */
(() => {
  const sec = $('.dtz'); if (!sec) return;
  if (sec.classList.contains('calm')) { new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { sec.classList.add('in'); o.disconnect(); } }), {threshold: .35}).observe(sec); return; }
  const cam = $('.dtz-cam'), stage = $('.dtz-stage'), chips = $$('.dtz-c');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* tappe: p = avanzamento 0..1, s = zoom, fx/fy = punto messo al centro (0..1 dell'immagine), k = nota visibile */
  const K = [
    {p: 0.00, s: 1.0, fx: .5, fy: .5, k: 0},
    {p: 0.14, s: 1.0, fx: .5, fy: .5, k: 0},
    {p: 0.30, s: 2.3, fx: .54, fy: .5, k: 1},
    {p: 0.44, s: 2.3, fx: .54, fy: .5, k: 1},
    {p: 0.56, s: 2.2, fx: .52, fy: .30, k: 2},
    {p: 0.68, s: 2.2, fx: .52, fy: .30, k: 2},
    {p: 0.80, s: 2.3, fx: .42, fy: .52, k: 3},
    {p: 0.88, s: 2.3, fx: .42, fy: .52, k: 3},
    {p: 0.95, s: 1.0, fx: .5, fy: .5, k: 4},
    {p: 1.00, s: 1.0, fx: .5, fy: .5, k: 4}
  ];
  const ease = t => t * t * (3 - 2 * t);
  const frame = p => {
    let i = 0; while (i < K.length - 2 && p > K[i + 1].p) i++;
    const a = K[i], b = K[i + 1], t = ease(Math.max(0, Math.min(1, (p - a.p) / (b.p - a.p))));
    const L = (x, y) => x + (y - x) * t;
    return {s: L(a.s, b.s), fx: L(a.fx, b.fx), fy: L(a.fy, b.fy), k: t > .5 ? b.k : a.k};
  };
  const apply = p => {
    const S = (stage.clientWidth ? Math.min(stage.clientWidth, stage.clientHeight) : 600) * 0.44;
    const f = frame(p);
    const tx = S / 2 - f.fx * S * f.s, ty = S / 2 - f.fy * S * f.s;
    cam.style.width = cam.style.height = S + 'px';
    cam.style.left = (stage.clientWidth - S) / 2 + 'px'; cam.style.top = (stage.clientHeight - S) / 2 + 'px';
    cam.style.transform = `translate(${tx}px, ${ty}px) scale(${f.s})`;
    const half = 0.139, W = stage.clientWidth;
    stage.style.setProperty('--lx', (W / 2 + (0.5 - half - f.fx) * S * f.s) + 'px');
    stage.style.setProperty('--rx', (W / 2 + (0.5 + half - f.fx) * S * f.s) + 'px');
    const phone = matchMedia('(max-width:760px)').matches;
    chips.forEach(c => c.classList.toggle('on', phone ? +c.dataset.k === (f.k || 0) : (f.k === 4 || +c.dataset.k === f.k)));
  };
  if (reduce) { sec.classList.add('still'); chips.forEach(c => c.classList.add('on')); apply(1); return; }
  const update = () => {
    const pin = $('.dtz-pin'), r = sec.getBoundingClientRect(), total = sec.offsetHeight - pin.offsetHeight;
    const top = parseFloat(getComputedStyle(pin).top) || 0;
    apply(Math.max(0, Math.min(1, (top - r.top) / Math.max(1, total))));
  };
  addEventListener('scroll', update, {passive: true}); addEventListener('resize', update); update();
})();


/* proposta D: mini schede dei best seller nella hero */
(() => {
  $$('.vD-tile').forEach(t => {
    const p = PRODUCTS.find(x => x.id === t.dataset.pid); if (!p) return;
    t.href = 'prodotto.html?p=' + p.id; $('img', t).src = img(p, 0);
    $('.nm', t).textContent = txt(p.name); $('.pr', t).textContent = eur(p.price);
  });
})();


/* se la dichiarazione è nascosta (telefono), il pulsante della hero porta ai Best seller */
(() => {
  const e = $('#dichiarazione'), btn = $('.vE-side .btn'); if (!e || !btn) return;
  const fix = () => { btn.setAttribute('href', getComputedStyle(e).display === 'none' ? '#bestseller' : '#dichiarazione'); };
  fix(); addEventListener('resize', fix);
})();


/* anello 3D: fermo al centro, ruota su se stesso mentre scendi */
(function () {
  const sec = $('#ring3d'), box = $('#r3'); if (!sec || !box) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const angle = () => {
    const r = sec.getBoundingClientRect(), span = r.height - innerHeight;
    const p = Math.min(1, Math.max(0, -r.top / Math.max(1, span)));
    return still ? 0.5 : p * Math.PI * 3;          // un giro e mezzo da inizio a fine sezione
  };
  let inst = null, loading = false;
  new IntersectionObserver(es => {
    es.forEach(async e => {
      if (e.isIntersecting && !inst && !loading) {
        loading = true;
        try { const v = await import('./viewer3d.js'); inst = v.mountScroll(box, 'assets/3d/pallinata.glb', angle); } catch (er) { sec.hidden = true; }
        loading = false;
      }
    });
  }, { rootMargin: '600px 0px' }).observe(sec);
})();


/* pop-up di benvenuto (solo home): dopo il caricamento, una volta ogni 14 giorni; ?popup=1 per rivederlo */
(function () {
  const pop = $('#popup'); if (!pop) return;
  const KEY = 'an-pop', DAYS = 14, force = /[?&]popup=1/.test(location.search);
  let seen = 0; try { seen = +localStorage.getItem(KEY) || 0; } catch (e) {}
  if (!force && seen && Date.now() - seen < DAYS * 864e5) return;
  const form = $('form', pop), input = $('input', pop), root = document.documentElement;
  let last = null;
  const remember = () => { try { localStorage.setItem(KEY, String(Date.now())); } catch (e) {} };
  const close = () => {
    pop.classList.remove('open'); root.classList.remove('pop-on'); remember();
    setTimeout(() => { pop.hidden = true; if (last && last.focus) last.focus(); }, 400);
  };
  const open = () => {
    last = document.activeElement; pop.hidden = false;
    requestAnimationFrame(() => requestAnimationFrame(() => { pop.classList.add('open'); root.classList.add('pop-on'); setTimeout(() => input && input.focus({ preventScroll: true }), 450); }));
  };
  $$('[data-pop-close]', pop).forEach(b => b.addEventListener('click', close));
  addEventListener('keydown', e => { if (e.key === 'Escape' && pop.classList.contains('open')) close(); });
  const wa = $('.pop-wa', pop), tel = $('.pop-tel', pop);
  wa.addEventListener('change', () => { tel.hidden = !wa.checked; tel.required = wa.checked; if (wa.checked) tel.focus(); });
  form.addEventListener('submit', e => { e.preventDefault(); const bad = $$('input', form).find(x => !x.hidden && !x.checkValidity()); if (bad) { bad.reportValidity(); return; } pop.classList.add('done'); remember(); setTimeout(close, 2600); });
  const wait = () => { if ($('#preloader') || root.classList.contains('loading')) return setTimeout(wait, 300); setTimeout(open, force ? 400 : 2500); };
  wait();
})();

(function(){var r=document.getElementById('ctpRail');if(!r)return;var d=false,x=0,s=0;r.addEventListener('mousedown',function(e){d=true;x=e.pageX;s=r.scrollLeft;r.classList.add('drag')});window.addEventListener('mouseup',function(){d=false;r.classList.remove('drag')});window.addEventListener('mousemove',function(e){if(d){r.scrollLeft=s-(e.pageX-x)}})})();

(function(){var a=document.getElementById('ctpAnim');if(!a)return;var im=a.querySelectorAll('.ctp-stage img'),bt=a.querySelectorAll('.ctp-steps button'),i=0,t=null,vis=false;
function go(n){i=n;im.forEach(function(e,k){e.classList.toggle('on',k===n)});bt.forEach(function(e,k){e.classList.toggle('on',k===n)})}
function play(){stop();if(window.matchMedia('(prefers-reduced-motion:reduce)').matches)return;t=setInterval(function(){go((i+1)%im.length)},2600)}
function stop(){clearInterval(t);t=null}
bt.forEach(function(b){b.addEventListener('click',function(){go(+b.dataset.s);if(vis)play()})});
new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis){go(0);play()}else stop()},{threshold:.5}).observe(a)})();

(function(){var m=document.getElementById('duoMid');if(!m)return;var im=m.querySelectorAll('img'),i=0,t=null;
var it=m.querySelectorAll('.duo2-it');
function go(n){i=n;im.forEach(function(e,k){e.classList.toggle('on',k===n)});m.href=im[n].dataset.href;it.forEach(function(e,k){e.classList.remove('act');if(k===n){void e.offsetWidth;e.classList.add('act')}})}
it.forEach(function(e,k){e.addEventListener('click',function(ev){ev.preventDefault();ev.stopPropagation();go(k);play()})});
function stop(){clearInterval(t);t=null}
function play(){stop();if(window.matchMedia('(prefers-reduced-motion:reduce)').matches)return;t=setInterval(function(){go((i+1)%im.length)},3600)}
go(0);new IntersectionObserver(function(e){if(e[0].isIntersecting)play();else stop()},{threshold:.3}).observe(m)})();

/* pagina profumo: aggiungi al carrello */
{ const b = document.getElementById('pfAdd'); if (b) b.addEventListener('click', () => { addToCart('profumo', ''); const t = b.textContent; b.textContent = '✓'; setTimeout(() => { b.textContent = t; }, 1400); }); }
