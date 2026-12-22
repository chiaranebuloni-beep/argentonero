/* Pagina carrello: elenco, spedizione, pagamento */
(() => {
  const L = {
    it: {h:'Carrello', empty:'Il carrello è vuoto.', shop:'Vai al catalogo', size:'Misura', sub:'Subtotale', ship:'Spedizione', free:'Gratuita', tot:'Totale', dest:'Spedisci in',
      it:'Italia', world:'Resto del mondo', rm:'Togli', terms:'Ho letto le condizioni di spedizione e resi e l\'informativa privacy.', pay:'Paga in sicurezza', paying:'Un attimo…',
      note:'Pagamento sicuro con Stripe: carta, Apple Pay, Google Pay.', tl:'Spedizioni e resi', need:'Per procedere accetta le condizioni.', err:'Qualcosa non ha funzionato. Riprova.', gift:'Mancano', toFree:'per la spedizione gratuita'},
    en: {h:'Cart', empty:'Your cart is empty.', shop:'Go to the catalog', size:'Size', sub:'Subtotal', ship:'Shipping', free:'Free', tot:'Total', dest:'Ship to',
      it:'Italy', world:'Rest of the world', rm:'Remove', terms:'I have read the shipping and returns terms and the privacy notice.', pay:'Pay securely', paying:'One moment…',
      note:'Secure payment with Stripe: card, Apple Pay, Google Pay.', tl:'Shipping and returns', need:'Please accept the terms to continue.', err:'Something went wrong. Please try again.', gift:'Add', toFree:'more for free shipping'},
    de: {h:'Warenkorb', empty:'Dein Warenkorb ist leer.', shop:'Zum Katalog', size:'Größe', sub:'Zwischensumme', ship:'Versand', free:'Kostenlos', tot:'Gesamt', dest:'Versand nach',
      it:'Italien', world:'Rest der Welt', rm:'Entfernen', terms:'Ich habe die Versand- und Rückgabebedingungen und die Datenschutzerklärung gelesen.', pay:'Sicher bezahlen', paying:'Einen Moment…',
      note:'Sichere Zahlung mit Stripe: Karte, Apple Pay, Google Pay.', tl:'Versand und Rückgabe', need:'Bitte akzeptiere die Bedingungen.', err:'Etwas ist schiefgelaufen. Bitte erneut versuchen.', gift:'Noch', toFree:'bis zum kostenlosen Versand'}
  };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const money = n => '€ ' + Number(n).toLocaleString(LOC[lang], {minimumFractionDigits: n % 1 ? 2 : 0});
  const X = {
    it: {code: 'Codice sconto o buono regalo', apply: 'Applica', off: 'Sconto', rm: 'Rimuovi'},
    en: {code: 'Discount code or gift card', apply: 'Apply', off: 'Discount', rm: 'Remove'},
    de: {code: 'Rabattcode oder Gutschein', apply: 'Anwenden', off: 'Rabatt', rm: 'Entfernen'}
  };
  let CFG = {rates: [{id: 0, name: '', zone: 'IT', price: 6.5, free_from: 100, delivery: ''}, {id: 0, name: '', zone: 'WORLD', price: 12, free_from: 0, delivery: ''}]}, RATE = 0, CODE = {code: '', discount: 0, msg: ''}, checked = '';
  const post = (u, b) => fetch(u, {method: 'POST', headers: {'Content-Type': 'application/json', 'X-AN': '1'}, body: JSON.stringify(b)}).then(async r => { const j = await r.json().catch(() => ({})); if (!r.ok) throw new Error(j.error || 'Errore'); return j; });
  fetch('/api/shop-config').then(r => r.ok ? r.json() : null).then(c => { if (c) { CFG = c; if (document.getElementById('cartPage') && window.renderCart) renderCart(); } }).catch(() => {});
  window.renderCart = function () {
    const D = L[lang], root = document.getElementById('cartPage');
    let country = 'IT'; try { country = localStorage.getItem('an-country') || 'IT'; } catch (e) {}
    const rows = ANCart.get().map((it, idx) => ({it, idx, p: PRODUCTS.find(x => x.id === it.id)})).filter(r => r.p);
    if (!rows.length) { root.innerHTML = `<h1 class="acc-h">${D.h}</h1><p class="acc-none">${D.empty}</p><p style="margin-top:18px"><a class="btn" href="catalogo.html">${D.shop}</a></p>`; return; }
    const sub = rows.reduce((n, r) => n + r.it.qty * r.p.price, 0);
    const XX = X[lang] || X.it, off = Math.min(CODE.discount || 0, sub), net = sub - off;
    const zr = CFG.rates.filter(r => r.zone === (country === 'IT' ? 'IT' : 'WORLD')), rate = zr.find(r => r.id === RATE) || zr[0] || {price: 0, free_from: 0, id: 0}, FF = rate.free_from || 0;
    const ship = FF > 0 && net >= FF ? 0 : rate.price;
    const key = CODE.code + '|' + JSON.stringify(ANCart.get());
    if (CODE.code && checked !== key) { checked = key; post('/api/checkout/code', {code: CODE.code, items: ANCart.get()}).then(r => { CODE.discount = r.discount; renderCart(); }).catch(e => { CODE = {code: '', discount: 0, msg: e.message}; renderCart(); }); }
    root.innerHTML = `<h1 class="acc-h">${D.h}</h1>
      <div class="ct-list">${rows.map(r => `<div class="ct-row"><img src="${img(r.p, 0)}" alt=""><div class="ct-i"><b>${esc(txt(r.p.name))}</b>${r.it.size ? `<span class="acc-m">${D.size}: ${esc(r.it.size)}</span>` : ''}
        <div class="ct-q"><button type="button" data-q="${r.idx}" data-d="-1" aria-label="-">−</button><span>${r.it.qty}</span><button type="button" data-q="${r.idx}" data-d="1" aria-label="+">+</button><button type="button" class="acc-link ct-rm" data-rm="${r.idx}">${D.rm}</button></div></div>
        <b class="ct-p">${money(r.it.qty * r.p.price)}</b></div>`).join('')}</div>
      <label class="acc-f" style="max-width:320px;margin:22px 0"><span>${D.dest}</span><select id="ctC"><option value="IT" ${country === 'IT' ? 'selected' : ''}>${D.it}</option><option value="WORLD" ${country !== 'IT' ? 'selected' : ''}>${D.world}</option></select></label>
      ${zr.length > 1 ? `<div class="ct-rates">${zr.map(r => `<label><input type="radio" name="rt" value="${r.id}" ${r.id === rate.id ? 'checked' : ''}><span>${esc(r.name)}${r.delivery ? ' · ' + esc(r.delivery) : ''}</span><b>${r.price ? money(r.price) : D.free}</b></label>`).join('')}</div>` : (rate.delivery ? `<p class="acc-m">${esc(rate.delivery)}</p>` : '')}
      <div class="ct-sum"><p><span>${D.sub}</span><b>${money(sub)}</b></p><p><span>${rate.name ? esc(rate.name) : D.ship}</span><b>${ship ? money(ship) : D.free}</b></p>
        ${off ? `<p><span>${XX.off} (${esc(CODE.code)})</span><b>− ${money(off)}</b></p>` : ''}
        ${FF > 0 && net < FF ? `<p class="acc-m">${D.gift} ${money(FF - net)} ${D.toFree}</p>` : ''}
        <p class="ct-t"><span>${D.tot}</span><b>${money(net + ship)}</b></p></div>
      <div class="ct-code"><input id="ctCode" type="text" placeholder="${XX.code}" value="${esc(CODE.code)}" autocomplete="off"><button type="button" class="btn ghost" id="ctApply">${CODE.code ? XX.rm : XX.apply}</button></div><p class="acc-err" id="ctCE">${esc(CODE.msg || '')}</p>
      <label class="acc-c" style="margin:18px 0 8px"><input type="checkbox" id="ctT"><span>${D.terms} <a href="spedizioni-resi.html" target="_blank">${D.tl}</a></span></label>
      <p class="acc-err" id="ctE" role="alert"></p>
      <button class="btn" id="ctPay" type="button">${D.pay}</button><p class="acc-m" style="margin-top:12px">${D.note}</p>`;
    root.querySelectorAll('[data-q]').forEach(b => b.onclick = () => { const i = +b.dataset.q; ANCart.qty(i, ANCart.get()[i].qty + +b.dataset.d); refreshCart(); renderCart(); });
    root.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { ANCart.remove(+b.dataset.rm); refreshCart(); renderCart(); });
    root.querySelector('#ctApply').onclick = async () => {
      if (CODE.code) { CODE = {code: '', discount: 0, msg: ''}; checked = ''; renderCart(); return; }
      const v = root.querySelector('#ctCode').value.trim(); if (!v) return;
      try { const r = await post('/api/checkout/code', {code: v, items: ANCart.get()}); CODE = {code: r.code, discount: r.discount, msg: ''}; checked = r.code + '|' + JSON.stringify(ANCart.get()); }
      catch (e) { CODE = {code: '', discount: 0, msg: e.message}; }
      renderCart();
    };
    root.querySelectorAll('[name=rt]').forEach(i => i.onchange = () => { RATE = +i.value; renderCart(); });
    root.querySelector('#ctC').onchange = e => { try { localStorage.setItem('an-country', e.target.value); } catch (er) {} renderCart(); };
    root.querySelector('#ctPay').onclick = async () => {
      const err = root.querySelector('#ctE'); err.textContent = '';
      if (!root.querySelector('#ctT').checked) { err.textContent = D.need; return; }
      const btn = root.querySelector('#ctPay'); btn.disabled = true; btn.textContent = D.paying;
      try {
        const r = await fetch('/api/checkout', {method: 'POST', headers: {'Content-Type': 'application/json', 'X-AN': '1'}, body: JSON.stringify({items: ANCart.get(), country, lang, code: CODE.code, rate: rate.id})});
        const j = await r.json().catch(() => ({})); if (!r.ok || !j.url) throw new Error(j.error || D.err);
        location.href = j.url;
      } catch (e) { err.textContent = e.message; btn.disabled = false; btn.textContent = D.pay; }
    };
  };
})();
