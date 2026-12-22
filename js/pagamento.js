/* Pagina del link di pagamento (per i pezzi su misura) */
(() => {
  let lang = 'it'; try { lang = localStorage.getItem('an-lang') || 'it'; } catch (e) {}
  const T = {
    it: {h: 'Il tuo pagamento', ship: 'Spedizione', tot: 'Totale', pay: 'Paga in sicurezza', paid: 'Questo link è già stato pagato. Grazie!', bad: 'Link non valido o scaduto. Scrivici su WhatsApp.', free: 'Gratuita', note: 'Pagamento sicuro con Stripe: carta, Apple Pay, Google Pay.', wait: 'Un attimo…'},
    en: {h: 'Your payment', ship: 'Shipping', tot: 'Total', pay: 'Pay securely', paid: 'This link has already been paid. Thank you!', bad: 'Invalid or expired link. Write to us on WhatsApp.', free: 'Free', note: 'Secure payment with Stripe: card, Apple Pay, Google Pay.', wait: 'One moment…'},
    de: {h: 'Deine Zahlung', ship: 'Versand', tot: 'Gesamt', pay: 'Sicher bezahlen', paid: 'Dieser Link wurde bereits bezahlt. Danke!', bad: 'Ungültiger oder abgelaufener Link. Schreib uns auf WhatsApp.', free: 'Kostenlos', note: 'Sichere Zahlung mit Stripe: Karte, Apple Pay, Google Pay.', wait: 'Einen Moment…'}
  }[lang] || null;
  const D = T || {}, root = document.getElementById('payPage'), tok = new URLSearchParams(location.search).get('l') || '';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  const money = n => '€ ' + Number(n).toLocaleString(lang === 'de' ? 'de-DE' : lang === 'en' ? 'en-GB' : 'it-IT', {minimumFractionDigits: n % 1 ? 2 : 0});
  const post = (u, b) => fetch(u, {method: 'POST', headers: {'Content-Type': 'application/json', 'X-AN': '1'}, body: JSON.stringify(b)}).then(async r => { const j = await r.json().catch(() => ({})); if (!r.ok) throw new Error(j.error || D.bad); return j; });
  fetch('/api/paylink?l=' + encodeURIComponent(tok)).then(async r => { const j = await r.json().catch(() => ({})); if (!r.ok) throw new Error(j.error || D.bad); return j; }).then(L => {
    if (L.paid) { root.innerHTML = `<h1 class="acc-h">${D.h}</h1><p class="acc-none">${D.paid}</p>`; return; }
    root.innerHTML = `<h1 class="acc-h">${D.h}</h1><div class="ct-sum" style="max-width:480px"><p><b>${esc(L.description)}</b><b>${money(L.amount)}</b></p><p><span>${D.ship}</span><b>${L.ship ? money(L.ship) : D.free}</b></p>
      <p class="ct-t"><span>${D.tot}</span><b>${money(L.total)}</b></p></div><p class="acc-err" id="pE" role="alert"></p><button class="btn" id="pPay" type="button" style="margin-top:14px">${D.pay}</button><p class="acc-m" style="margin-top:12px">${D.note}</p>`;
    document.getElementById('pPay').onclick = async e => { const b = e.target; b.disabled = true; b.textContent = D.wait; try { const j = await post('/api/paylink/pay', {l: tok, lang}); location.href = j.url; } catch (er) { document.getElementById('pE').textContent = er.message; b.disabled = false; b.textContent = D.pay; } };
  }).catch(e => { root.innerHTML = `<h1 class="acc-h">${D.h}</h1><p class="acc-none">${esc(e.message)}</p>`; });
})();
