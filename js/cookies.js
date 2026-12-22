/* Banner cookie: i tecnici sono sempre attivi; statistici/marketing solo dopo "Accetta". */
(function () {
  var K = 'an-ck', lang = 'it';
  try { lang = localStorage.getItem('an-lang') || 'it'; } catch (e) {}
  var X = {
    it: ['Usiamo cookie tecnici per far funzionare il sito. Con il tuo consenso, anche cookie statistici e di marketing.', 'Accetta', 'Rifiuta', 'Leggi la cookie policy'],
    en: ['We use technical cookies to run the site. With your consent, also statistics and marketing cookies.', 'Accept', 'Decline', 'Read the cookie policy'],
    de: ['Wir verwenden technische Cookies für den Betrieb der Seite. Mit Ihrer Einwilligung auch Statistik- und Marketing-Cookies.', 'Akzeptieren', 'Ablehnen', 'Cookie-Richtlinie lesen']
  }[lang] || null;
  if (!X) X = ['', 'Accetta', 'Rifiuta', ''];
  window.ANConsent = function () { try { return localStorage.getItem(K) === 'yes'; } catch (e) { return false; } };
  function show() {
    if (document.getElementById('ckBar')) return;
    var d = document.createElement('div'); d.id = 'ckBar'; d.className = 'ck-bar'; d.setAttribute('role', 'dialog');
    d.innerHTML = '<p>' + X[0] + ' <a href="cookie.html">' + X[3] + '</a></p><div><button type="button" data-v="no">' + X[2] + '</button><button type="button" data-v="yes" class="ck-y">' + X[1] + '</button></div>';
    d.onclick = function (e) { var v = e.target.getAttribute('data-v'); if (!v) return; try { localStorage.setItem(K, v); } catch (er) {} d.remove(); if (v === 'yes') document.dispatchEvent(new Event('an-consent')); };
    document.body.appendChild(d);
  }
  var saved = null; try { saved = localStorage.getItem(K); } catch (e) {}
  if (!saved) show();
  document.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('#ckManage'); if (a) { e.preventDefault(); show(); } });
})();
