/* Area cliente: registrazione, accesso, ordini e tracking */
(() => {
  const $ = s => document.querySelector(s);
  let lang = 'it'; try { lang = localStorage.getItem('an-lang') || 'it'; } catch (e) {}
  if (!['it', 'en', 'de'].includes(lang)) lang = 'it';
  const D = {
    it: {tag:'[Account]', login:'Accedi', reg:'Crea account', email:'Email', pw:'Password', name:'Nome', pwHint:'Almeno 8 caratteri', enter:'Entra', create:'Crea il mio account',
      noacc:'Non hai un account?', hasacc:'Hai già un account?', consent:'Accetto che i miei dati siano usati per gestire account e ordini.', mkt:'Voglio ricevere novità e anteprime via email (facoltativo).', hello:'Ciao', out:'Esci',
      orders:'I miei ordini', none:'Non hai ancora ordini. Quando ne farai uno, lo troverai qui con lo stato della spedizione.', order:'Ordine', date:'Data', total:'Totale', track:'Segui la spedizione',
      carrier:'Corriere', code:'Codice di tracking', del:'Elimina il mio account', delAsk:'Eliminare il tuo account? Gli ordini restano archiviati per obblighi di legge.', err:'Qualcosa non ha funzionato. Riprova.',
      ret:'Richiedi un reso', retAsk:'Perché vuoi rendere il prodotto? (facoltativo)', retSent:'Richiesta inviata. Ti scriviamo noi.', retSt:{richiesto:'Reso richiesto', approvato:'Reso approvato: ti scriviamo le istruzioni', rifiutato:'Reso non approvato', concluso:'Reso concluso', rimborsato:'Reso rimborsato'},st:{ricevuto:'Ricevuto', in_preparazione:'In preparazione', spedito:'Spedito', consegnato:'Consegnato', annullato:'Annullato', rimborsato:'Rimborsato'}, qty:'Qtà',
      sub:'Qui trovi i tuoi ordini e puoi seguire la spedizione.'},
    en: {tag:'[Account]', login:'Sign in', reg:'Create account', email:'Email', pw:'Password', name:'Name', pwHint:'At least 8 characters', enter:'Sign in', create:'Create my account',
      noacc:"Don't have an account?", hasacc:'Already have an account?', consent:'I agree that my data is used to manage my account and orders.', mkt:'I would like to receive news and previews by email (optional).', hello:'Hi', out:'Sign out',
      orders:'My orders', none:"You have no orders yet. When you place one, you'll find it here with its shipping status.", order:'Order', date:'Date', total:'Total', track:'Track shipment',
      carrier:'Carrier', code:'Tracking code', del:'Delete my account', delAsk:'Delete your account? Orders stay archived as required by law.', err:'Something went wrong. Please try again.',
      ret:'Request a return', retAsk:'Why do you want to return the item? (optional)', retSent:'Request sent. We will write to you.', retSt:{richiesto:'Return requested', approvato:'Return approved: we will send instructions', rifiutato:'Return not approved', concluso:'Return completed', rimborsato:'Return refunded'},st:{ricevuto:'Received', in_preparazione:'Being prepared', spedito:'Shipped', consegnato:'Delivered', annullato:'Cancelled', rimborsato:'Refunded'}, qty:'Qty',
      sub:'Here you can see your orders and follow your shipment.'},
    de: {tag:'[Konto]', login:'Anmelden', reg:'Konto erstellen', email:'E-Mail', pw:'Passwort', name:'Name', pwHint:'Mindestens 8 Zeichen', enter:'Anmelden', create:'Mein Konto erstellen',
      noacc:'Noch kein Konto?', hasacc:'Schon ein Konto?', consent:'Ich bin einverstanden, dass meine Daten für Konto und Bestellungen verwendet werden.', mkt:'Ich möchte Neuigkeiten und Vorschauen per E-Mail erhalten (optional).', hello:'Hallo', out:'Abmelden',
      orders:'Meine Bestellungen', none:'Du hast noch keine Bestellungen. Sobald du bestellst, findest du sie hier mit dem Versandstatus.', order:'Bestellung', date:'Datum', total:'Summe', track:'Sendung verfolgen',
      carrier:'Versanddienst', code:'Sendungsnummer', del:'Mein Konto löschen', delAsk:'Konto löschen? Bestellungen bleiben aus gesetzlichen Gründen archiviert.', err:'Etwas ist schiefgelaufen. Bitte erneut versuchen.',
      ret:'Rückgabe anfragen', retAsk:'Warum möchtest du den Artikel zurückgeben? (optional)', retSent:'Anfrage gesendet. Wir melden uns bei dir.', retSt:{richiesto:'Rückgabe angefragt', approvato:'Rückgabe genehmigt: wir senden Anweisungen', rifiutato:'Rückgabe nicht genehmigt', concluso:'Rückgabe abgeschlossen', rimborsato:'Rückgabe erstattet'},st:{ricevuto:'Eingegangen', in_preparazione:'In Vorbereitung', spedito:'Versendet', consegnato:'Zugestellt', annullato:'Storniert', rimborsato:'Erstattet'}, qty:'Menge',
      sub:'Hier siehst du deine Bestellungen und kannst die Sendung verfolgen.'}
  }[lang];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const root = $('#acc');
  const LOC = {it:'it-IT', en:'en-US', de:'de-DE'}[lang];
  async function api(path, method = 'GET', body) {
    const r = await fetch('/api/account/' + path, {method, headers: {'Content-Type': 'application/json', 'X-AN': '1'}, body: body ? JSON.stringify(body) : undefined, credentials: 'same-origin'});
    const j = await r.json().catch(() => ({}));
    if (!r.ok) { const e = new Error(j.error || D.err); e.status = r.status; throw e; }
    return j;
  }
  function authView(mode) {
    const reg = mode === 'reg';
    root.innerHTML = `<form class="acc-form" id="af" autocomplete="on"><h2 class="acc-h">${reg ? D.reg : D.login}</h2>
      ${reg ? `<label class="acc-f"><span>${D.name}</span><input type="text" name="name" autocomplete="name"></label>` : ''}
      <label class="acc-f"><span>${D.email}</span><input type="email" name="email" autocomplete="username" required></label>
      <label class="acc-f"><span>${D.pw}</span><input type="password" name="password" autocomplete="${reg ? 'new-password' : 'current-password'}" minlength="${reg ? 8 : 1}" required>${reg ? `<small>${D.pwHint}</small>` : ''}</label>
      ${reg ? `<label class="acc-c"><input type="checkbox" name="consent" required><span>${D.consent}</span></label><label class="acc-c"><input type="checkbox" name="marketing"><span>${D.mkt}</span></label>` : ''}
      <p class="acc-err" id="ae" role="alert"></p><button class="btn" type="submit">${reg ? D.create : D.enter}</button>
      <p class="acc-sw">${reg ? D.hasacc : D.noacc} <button type="button" id="asw">${reg ? D.login : D.reg}</button></p></form>`;
    $('#asw').onclick = () => authView(reg ? 'login' : 'reg');
    $('#af').addEventListener('submit', async e => {
      e.preventDefault(); const f = new FormData(e.target); $('#ae').textContent = '';
      try { await api(reg ? 'register' : 'login', 'POST', {name: f.get('name'), email: f.get('email'), password: f.get('password'), consent: !!f.get('consent'), marketing: !!f.get('marketing')}); start(); }
      catch (er) { $('#ae').textContent = er.message; }
    });
  }
  const money = n => '€ ' + Number(n).toLocaleString(LOC, {minimumFractionDigits: n % 1 ? 2 : 0});
  async function ordersView(me) {
    const orders = await api('orders'), rets = await api('returns');
    root.innerHTML = `<div class="acc-top"><p class="acc-hi">${D.hello}${me.name ? ', ' + esc(me.name) : ''} <span>${esc(me.email)}</span></p><button class="acc-link" id="ao" type="button">${D.out}</button></div>
      <h2 class="acc-h">${D.orders}</h2>
      ${orders.length ? orders.map(o => `<article class="acc-o"><header><b>${esc(o.number)}</b><span class="acc-st st-${esc(o.status)}">${esc(D.st[o.status] || o.status)}</span></header>
        <p class="acc-m">${D.date}: ${new Date(o.created * 1000).toLocaleDateString(LOC)} · ${D.total}: ${money(o.total)}</p>
        <ul>${o.items.map(i => `<li>${esc(i.name)} <span>× ${esc(i.qty)}</span></li>`).join('')}</ul>
        ${o.tracking ? `<p class="acc-m">${D.carrier}: ${esc((o.carrier || '').toUpperCase())} · ${D.code}: <b>${esc(o.tracking)}</b></p>` : ''}
        ${o.tracking_url ? `<a class="btn" href="${esc(o.tracking_url)}" target="_blank" rel="noopener noreferrer">${D.track} ↗</a>` : ''}
        ${(() => { const r = rets.find(x => x.order_id === o.id); return r ? `<p class="acc-m"><b>${esc(D.retSt[r.status] || r.status)}</b></p>` : (['spedito', 'consegnato'].includes(o.status) ? `<button type="button" class="acc-link" data-ret="${o.id}">${D.ret}</button>` : ''); })()}</article>`).join('') : `<p class="acc-none">${D.none}</p>`}
      <p class="acc-sw"><button type="button" id="ad" class="acc-link">${D.del}</button></p>`;
    root.querySelectorAll('[data-ret]').forEach(b => b.onclick = async () => {
      const why = prompt(D.retAsk); if (why === null) return;
      try { await api('return', 'POST', {order: +b.dataset.ret, reason: why}); alert(D.retSent); ordersView(me); } catch (e) { alert(e.message); }
    });
    $('#ao').onclick = async () => { try { await api('logout', 'POST'); } catch (e) {} authView('login'); };
    $('#ad').onclick = async () => { if (confirm(D.delAsk)) { try { await api('delete', 'POST'); } catch (e) {} authView('login'); } };
  }
  async function start() {
    try { const me = await api('me'); await ordersView(me); } catch (e) { authView('login'); }
  }
  start();
})();
