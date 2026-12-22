/* Pannello Argento Nero: accesso, elenco prodotti, scheda prodotto */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const main = $('#adMain');
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const CATS = {anelli: 'Anelli', collane: 'Collane', bracciali: 'Bracciali', oggetti: 'Oggetti'};
  const THEMES = {pietre: 'Pietre naturali', sacro: 'Sacro e mito', rock: 'Rock e biker', fedi: 'Fedi'};
  const LANGS = [['it', 'Italiano'], ['en', 'English'], ['de', 'Deutsch']];
  let products = [], me = null;

  const toast = (m, bad) => { const t = $('#adToast'); t.textContent = m; t.classList.toggle('bad', !!bad); t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 3200); };
  async function api(path, method = 'GET', body) {
    const r = await fetch('/api/admin/' + path, {method, headers: {'Content-Type': 'application/json', 'X-AN': '1'}, body: body ? JSON.stringify(body) : undefined, credentials: 'same-origin'});
    const j = await r.json().catch(() => ({}));
    if (r.status === 401 && path !== 'login' && path !== 'me') { me = null; loginView(); throw new Error('Sessione scaduta'); }
    if (!r.ok) throw new Error(j.error || 'Errore');
    return j;
  }
  const slug = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 50);
  const tri = (v) => (v && typeof v === 'object') ? v : {it: v || '', en: v || '', de: v || ''};

  /* ---------- login ---------- */
  function loginView() {
    $('#adNav').hidden = true; $('#adWho').hidden = true; $('#adSearch').hidden = true;
    main.innerHTML = `<form class="ad-login" id="lf" autocomplete="on">
      <h1>Accedi</h1><p class="sub">Area riservata. Possono entrare solo i due amministratori.</p>
      <label class="f"><span>Utente</span><input type="text" name="email" autocomplete="username" autocapitalize="none" required></label>
      <label class="f"><span>Password</span><input type="password" name="password" autocomplete="current-password" required></label>
      <p class="err" id="le"></p><button class="btn" type="submit">Entra</button></form>`;
    $('#lf').addEventListener('submit', async e => {
      e.preventDefault(); const f = new FormData(e.target); $('#le').textContent = '';
      try { const j = await api('login', 'POST', {email: f.get('email'), password: f.get('password')}); me = j.email; route(); }
      catch (er) { $('#le').textContent = er.message; }
    });
  }

  /* ---------- elenco ---------- */
  let pFilter = 'tutti', pQuery = '';
  async function listView() {
    main.innerHTML = '<p class="help">Carico…</p>';
    products = await api('products');
    const svg = d => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
    const FIL = [['tutti', 'Tutti i prodotti', () => true], ...Object.entries(CATS).map(([k, n]) => [k, n, p => p.cat === k]), ['visibili', 'In vendita', p => p.visible], ['nascosti', 'Nascosti', p => !p.visible]];
    const cur = () => FIL.find(f => f[0] === pFilter) || FIL[0];
    const catName = p => [CATS[p.cat] || p.cat, ...(p.theme || []).map(t => THEMES[t]).filter(Boolean)].join(', ');
    const draw = () => {
      const rows = products.filter(cur()[2]).filter(p => !pQuery || (p.name.it + ' ' + p.id).toLowerCase().includes(pQuery));
      $('#pcount').textContent = '(' + rows.length + ')';
      $('#rows').innerHTML = rows.map(p => `<tr data-id="${esc(p.id)}"><td class="c"><input type="checkbox" data-sel="${esc(p.id)}" aria-label="Seleziona"></td>
        <td class="im"><img src="${esc(p.photos[0] || 'assets/brand/logo.png')}" alt=""></td>
        <td><b>${esc(p.name.it)}</b><br><span class="m">${esc(p.id)} · ${p.photos.length} foto</span></td>
        <td>${p.custom ? 'Su preventivo' : 'Fisico'}</td>
        <td>${p.custom || !p.price ? '<span class="m">—</span>' : '€ ' + Number(p.price).toLocaleString('it-IT', {minimumFractionDigits: 2})}</td>
        <td class="hide-m">${esc(catName(p))}</td>
        <td>${p.stock == null ? '<span class="m">Non conteggiate</span>' : p.stock === 0 ? '<span class="pill todo">Esaurito</span>' : p.stock + ' pezzi'}</td>
        <td><span class="pill ${p.visible ? 'ok' : 'off'}">${p.visible ? 'In vendita' : 'Nascosto'}</span></td>
        <td class="ac"><a class="ic" target="_blank" rel="noopener" href="${p.custom ? esc(p.id) + '.html' : 'prodotto.html?p=' + esc(p.id)}" title="Vedi nel sito">${svg('<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>')}</a>
          <span class="mn"><button class="ic" type="button" data-menu="${esc(p.id)}" title="Altro">${svg('<circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/>')}</button>
          <div class="mnl" hidden><a href="#/prodotti/${esc(p.id)}">Modifica</a><button type="button" data-tg="${esc(p.id)}">${p.visible ? 'Nascondi dal sito' : 'Mostra nel sito'}</button></div></span></td></tr>`).join('') || '<tr><td colspan="9" class="help" style="padding:24px">Nessun prodotto.</td></tr>';
      bulk();
    };
    const bulk = () => { const n = main.querySelectorAll('[data-sel]:checked').length; $('#bulk').hidden = !n; $('#bn').textContent = n + (n === 1 ? ' selezionato' : ' selezionati'); };
    main.innerHTML = `<div class="ad-bar" style="justify-content:space-between"><h1 style="margin:0">Prodotti</h1><a class="btn" href="#/prodotti/nuovo">+ Nuovo prodotto</a></div>
      <div class="ov-card tbl-card pt">
        <div class="pt-bar"><label class="pt-f"><select id="pf">${FIL.map(f => `<option value="${f[0]}" ${f[0] === pFilter ? 'selected' : ''}>${f[1]}</option>`).join('')}</select><span id="pcount"></span></label>
          <span class="sp"></span><label class="pt-s">${svg('<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>')}<input type="text" id="q" placeholder="Cerca…" value="${esc(pQuery)}"></label></div>
        <div class="pt-bulk" id="bulk" hidden><b id="bn"></b><button class="btn ghost" data-bulk="hide" type="button">Nascondi dal sito</button><button class="btn ghost" data-bulk="show" type="button">Mostra nel sito</button></div>
        <table class="ov-tbl big pt-t"><thead><tr><th class="c"><input type="checkbox" id="all" aria-label="Seleziona tutti"></th><th></th><th>Nome</th><th>Tipo</th><th>Prezzo</th><th class="hide-m">Categorie</th><th>Scorte</th><th>Stato</th><th></th></tr></thead><tbody id="rows"></tbody></table></div>`;
    draw();
    $('#pf').onchange = e => { pFilter = e.target.value; draw(); };
    $('#q').oninput = e => { pQuery = e.target.value.trim().toLowerCase(); draw(); };
    $('#all').onchange = e => { main.querySelectorAll('[data-sel]').forEach(c => { c.checked = e.target.checked; }); bulk(); };
    main.addEventListener('click', async e => {
      if (!$('#rows')) return;
      const t = e.target;
      if (t.closest('[data-sel]')) { bulk(); return; }
      const mb = t.closest('[data-menu]');
      if (mb) { const m = mb.nextElementSibling, open = m.hidden; document.querySelectorAll('.mnl').forEach(x => x.hidden = true); m.hidden = !open; return; }
      const tg = t.closest('[data-tg]');
      if (tg) { await setVis([tg.dataset.tg], products.find(p => p.id === tg.dataset.tg).visible ? false : true); return; }
      const bk = t.closest('[data-bulk]');
      if (bk) { await setVis([...main.querySelectorAll('[data-sel]:checked')].map(c => c.dataset.sel), bk.dataset.bulk === 'show'); return; }
      document.querySelectorAll('.mnl').forEach(x => x.hidden = true);
      const tr = t.closest('tr[data-id]'); if (tr && !t.closest('a,button,input,.mn')) location.hash = '#/prodotti/' + tr.dataset.id;
    });
    async function setVis(ids, vis) {
      try { for (const id of ids) { const p = products.find(x => x.id === id); await api('products', 'POST', {...p, visible: vis}); } toast(vis ? 'Ora in vendita' : 'Nascosto dal sito'); listView(); } catch (er) { toast(er.message, true); }
    }
  }

  /* ---------- scheda prodotto ---------- */
  async function editView(id) {
    if (!products.length) products = await api('products');
    const isNew = id === 'nuovo';
    const src = isNew ? {id: '', cat: 'anelli', theme: [], price: 0, custom: false, badge: '', photos: [], name: {}, stone: {}, size: '', desc: {}, visible: true, stock: null, sizes: [], lead: {}} : products.find(p => p.id === id);
    if (!src) { main.innerHTML = '<p>Prodotto non trovato.</p><a class="btn ghost" href="#/prodotti">Torna ai prodotti</a>'; return; }
    const P = JSON.parse(JSON.stringify(src)); P.size = tri(P.size);
    let lang = 'it';
    const fieldsFor = l => `<div data-l="${l}" ${l === lang ? '' : 'hidden'}>
      <label class="f"><span>Nome (${l})</span><input type="text" data-k="name" value="${esc(P.name[l])}"></label>
      <label class="f" style="margin-top:12px"><span>Pietra (${l})</span><input type="text" data-k="stone" value="${esc((P.stone || {})[l])}"></label>
      <label class="f" style="margin-top:12px"><span>Misura base / dettaglio (${l})</span><input type="text" data-k="size" value="${esc(P.size[l])}"></label>
      <label class="f" style="margin-top:12px"><span>Descrizione (${l})</span><textarea data-k="desc">${esc(P.desc[l])}</textarea></label></div>`;
    main.innerHTML = `<a class="back mono" href="#/prodotti">← Prodotti</a><h1>${isNew ? 'Nuovo prodotto' : esc(P.name.it)}</h1>
    <div class="ad-form"><div style="display:flex;flex-direction:column;gap:18px">
      <div class="ad-card"><h2>Testi</h2>
        <div class="tabs" id="tb">${LANGS.map(([l, n]) => `<button type="button" data-l="${l}" class="${l === lang ? 'on' : ''}">${n}</button>`).join('')}</div>
        <div id="lf">${LANGS.map(([l]) => fieldsFor(l)).join('')}</div>
        <p class="help">Se lasci vuoto inglese o tedesco, il sito usa l'italiano.</p></div>
      <div class="ad-card"><h2>Foto</h2><div class="ph" id="ph"></div>
        <label class="btn ghost" style="cursor:pointer;width:max-content">+ Aggiungi foto<input type="file" id="up" accept="image/jpeg,image/png,image/webp" multiple hidden></label>
        <p class="help">La prima è quella che si vede nel catalogo. JPG, PNG o WebP, massimo 8 MB. Le foto vanno caricate già scontornate o su fondo scuro: il ritaglio automatico non è ancora nel pannello.</p></div>
    </div><div style="display:flex;flex-direction:column;gap:18px">
      <div class="ad-card"><h2>Dati</h2>
        <label class="f"><span>Codice (nell'indirizzo del prodotto)</span><input type="text" id="pid" value="${esc(P.id)}" ${isNew ? '' : 'readonly'} placeholder="es. anello-luna"></label>
        <label class="f"><span>Categoria</span><select id="cat">${Object.entries(CATS).map(([k, v]) => `<option value="${k}" ${P.cat === k ? 'selected' : ''}>${v}</option>`).join('')}</select></label>
        <div><span class="mono" style="color:var(--mute);font-size:11px">Filtri (storie)</span><div class="chk" style="margin-top:8px">${Object.entries(THEMES).map(([k, v]) => `<label><input type="checkbox" data-th="${k}" ${P.theme.includes(k) ? 'checked' : ''}>${v}</label>`).join('')}</div></div>
        <div class="two"><label class="f"><span>Prezzo (€)</span><input type="number" id="price" min="0" step="1" value="${esc(P.price)}"></label>
        <label class="f"><span>Etichetta (facoltativa)</span><input type="text" id="badge" value="${esc(P.badge)}" placeholder="es. Novità"></label></div>
        <div class="chk"><label><input type="checkbox" id="custom" ${P.custom ? 'checked' : ''}>Su preventivo (senza prezzo)</label></div></div>
      <div class="ad-card"><h2>Scorte e misure</h2>
        <label class="f"><span>Pezzi disponibili</span><input type="number" id="stock" min="0" step="1" value="${P.stock == null ? '' : esc(P.stock)}" placeholder="Vuoto = non conteggiare"></label>
        <p class="help">Scrivi 0 per segnare "Esaurito". Scende da sola a ogni ordine pagato.</p>
        <label class="f"><span>Misure tra cui scegliere (separate da virgola)</span><input type="text" id="sizes" value="${esc((P.sizes || []).join(', '))}" placeholder="es. 10, 11, 12"></label>
        <button class="btn ghost" id="fillSz" type="button" style="width:max-content">Misure anelli 8–34</button>
        <p class="help">Se la lasci vuota il cliente scrive la misura a mano.</p>
        <div class="two"><label class="f"><span>Tempo di lavorazione (IT)</span><input type="text" id="leadit" value="${esc((P.lead || {}).it || '')}" placeholder="es. Spedito in 3-5 giorni"></label>
        <label class="f"><span>(EN)</span><input type="text" id="leaden" value="${esc((P.lead || {}).en || '')}"></label></div>
        <label class="f"><span>(DE)</span><input type="text" id="leadde" value="${esc((P.lead || {}).de || '')}"></label></div>
      <div class="ad-card"><h2>Visibilità</h2><div class="chk"><label><input type="checkbox" id="vis" ${P.visible ? 'checked' : ''}>In vendita (visibile nel sito)</label></div>
        <p class="help">Se lo togli, il prodotto resta qui ma sparisce dal sito.</p>
        ${isNew ? '' : `<a class="btn ghost" target="_blank" rel="noopener" href="${P.custom ? esc(P.id) + '.html' : 'prodotto.html?p=' + esc(P.id)}">Vedi nel sito ↗</a>`}</div>
    </div></div>
    <div class="ad-actions"><button class="btn" id="save" type="button">Salva</button>${isNew ? '' : '<button class="btn danger" id="del" type="button">Elimina</button>'}<a class="btn ghost" href="#/prodotti">Annulla</a></div>`;

    const drawPh = () => {
      $('#ph').innerHTML = P.photos.map((u, i) => `<div class="it"><span class="n">${i + 1}</span><img src="${esc(u)}?r=${Date.now() % 100000}" alt=""><div class="ct"><button type="button" data-a="l" data-i="${i}" title="Sposta prima">←</button><button type="button" data-a="r" data-i="${i}" title="Sposta dopo">→</button><button type="button" data-a="x" data-i="${i}" title="Togli">✕</button></div></div>`).join('') || '<p class="help">Nessuna foto.</p>';
    };
    drawPh();
    $('#ph').addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return; const i = +b.dataset.i;
      if (b.dataset.a === 'x') P.photos.splice(i, 1);
      if (b.dataset.a === 'l' && i > 0) [P.photos[i - 1], P.photos[i]] = [P.photos[i], P.photos[i - 1]];
      if (b.dataset.a === 'r' && i < P.photos.length - 1) [P.photos[i + 1], P.photos[i]] = [P.photos[i], P.photos[i + 1]];
      drawPh();
    });
    $('#tb').addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return; lang = b.dataset.l;
      $('#tb').querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
      $('#lf').querySelectorAll('[data-l]').forEach(x => x.hidden = x.dataset.l !== lang);
    });
    if (isNew) $('#lf [data-l="it"] [data-k="name"]').addEventListener('input', e => { if (!$('#pid').dataset.t) $('#pid').value = slug(e.target.value); });
    if (isNew) $('#pid').addEventListener('input', e => { e.target.dataset.t = 1; });

    $('#fillSz').onclick = () => { $('#sizes').value = Array.from({length: 27}, (_, i) => i + 8).join(', '); };
    const val = () => {
      const o = {id: $('#pid').value.trim(), cat: $('#cat').value, price: $('#price').value, badge: $('#badge').value, custom: $('#custom').checked, visible: $('#vis').checked,
        theme: [...main.querySelectorAll('[data-th]')].filter(x => x.checked).map(x => x.dataset.th), photos: P.photos, name: {}, stone: {}, size: {}, desc: {}, stock: $('#stock').value, sizes: $('#sizes').value, lead: {it: $('#leadit').value, en: $('#leaden').value, de: $('#leadde').value}};
      LANGS.forEach(([l]) => main.querySelectorAll(`#lf [data-l="${l}"] [data-k]`).forEach(x => { o[x.dataset.k][l] = x.value; }));
      return o;
    };
    $('#up').addEventListener('change', async e => {
      const id = $('#pid').value.trim(); if (!id) return toast('Scrivi prima il nome o il codice del prodotto', true);
      for (const f of e.target.files) {
        try {
          const data = await new Promise((ok, ko) => { const r = new FileReader(); r.onload = () => ok(r.result.split(',')[1]); r.onerror = ko; r.readAsDataURL(f); });
          const j = await api('upload', 'POST', {id, data}); P.photos.push(j.url); drawPh();
        } catch (er) { toast(f.name + ': ' + er.message, true); }
      }
      e.target.value = '';
    });
    $('#save').addEventListener('click', async () => {
      const b = $('#save'); b.disabled = true;
      try { const v = val(); await api('products', 'POST', v); products = []; toast('Salvato. Il sito è aggiornato.'); if (isNew) location.hash = '#/prodotti/' + v.id; else editView(id); }
      catch (er) { toast(er.message, true); } finally { b.disabled = false; }
    });
    if ($('#del')) $('#del').addEventListener('click', async () => {
      if (!confirm(`Eliminare "${P.name.it}" per sempre? Se vuoi solo toglierlo dal sito, togli la spunta "In vendita".`)) return;
      try { await api('products/' + P.id, 'DELETE'); products = []; toast('Prodotto eliminato.'); location.hash = '#/prodotti'; } catch (er) { toast(er.message, true); }
    });
  }


  /* ---------- ordini ---------- */
  const ST = {non_pagato: 'Non pagato (carrello abbandonato)', ricevuto: 'Ricevuto', in_preparazione: 'In preparazione', spedito: 'Spedito', consegnato: 'Consegnato', annullato: 'Annullato', rimborsato: 'Rimborsato'};
  const CAR = {brt: 'BRT', gls: 'GLS', poste: 'Poste Italiane', dhl: 'DHL', ups: 'UPS', sda: 'SDA', altro: 'Altro (link a mano)'};
  const fdate = t => new Date(t * 1000).toLocaleString('it-IT', {dateStyle: 'short', timeStyle: 'short'});
  let ordFilter = 'tutti';
  async function ordersAdmin(oid) {
    main.innerHTML = '<p class="help">Carico…</p>';
    const [orders, customers, rets] = await Promise.all([api('orders'), api('customers'), api('returns')]);
    const prods = products.length ? products : (products = await api('products'));
    const cnt = f => orders.filter(f).length;
    const FIL = [['tutti', 'Tutti', () => true], ['spedire', 'Da spedire', o => ['ricevuto', 'in_preparazione'].includes(o.status)], ['spediti', 'Spediti', o => o.status === 'spedito'],
                 ['consegnati', 'Consegnati', o => o.status === 'consegnato'], ['nonpagati', 'Non pagati', o => o.status === 'non_pagato']];
    const cur = FIL.find(f => f[0] === ordFilter) || FIL[0];
    const carSel = (v, id) => `<select data-f="carrier" ${id || ''}><option value="">Scegli il corriere</option>${Object.entries(CAR).map(([k, n]) => `<option value="${k}" ${v === k ? 'selected' : ''}>${n}</option>`).join('')}</select>`;
    const stSel = v => `<select data-f="status">${Object.entries(ST).map(([k, n]) => `<option value="${k}" ${v === k ? 'selected' : ''}>${n}</option>`).join('')}</select>`;
    const card = o => {
      const p = PAY(o), e = EVA[o.status] || [o.status, 'off'], ad = o.address;
      const addr = ad ? [ad.line1, ad.line2, [ad.postal_code, ad.city].filter(Boolean).join(' '), ad.state, ad.country].filter(Boolean).join(', ') : '';
      let act = '';
      if (['ricevuto', 'in_preparazione'].includes(o.status)) act = `<div class="od-act todo"><b>Da spedire</b><div class="two">${carSel(o.carrier)}<input type="text" data-f="tracking" placeholder="Codice di tracking" value="${esc(o.tracking)}"></div>
        <div class="od-btns"><button class="btn go" data-do="ship" type="button">Segna come spedito</button>${o.status === 'ricevuto' ? '<button class="btn ghost" data-do="prep" type="button">In preparazione</button>' : ''}</div></div>`;
      else if (o.status === 'spedito') act = `<div class="od-act ship"><b>Spedito con ${esc((CAR[o.carrier] || o.carrier || '').toUpperCase())} · ${esc(o.tracking)}</b>
        <div class="od-btns">${o.tracking_url ? `<a class="btn ghost" href="${esc(o.tracking_url)}" target="_blank" rel="noopener noreferrer">Controlla il tracking ↗</a>` : ''}<button class="btn go" data-do="deliver" type="button">Segna come consegnato</button></div></div>`;
      else if (o.status === 'non_pagato') act = '<div class="od-act off"><b>Il cliente non ha completato il pagamento.</b></div>';
      else if (o.status === 'consegnato') act = `<div class="od-act done"><b>Consegnato</b>${o.tracking_url ? ` · <a href="${esc(o.tracking_url)}" target="_blank" rel="noopener noreferrer">tracking ↗</a>` : ''}</div>`;
      return `<article class="od st-${esc(o.status)}" data-id="${o.id}">
        <header><b class="od-n">${esc(o.number)}</b><span class="pill ${p[1]}">${p[0]}</span><span class="pill ${e[1]}">${e[0]}</span><span class="od-d">${fdate(o.created)}</span><b class="od-t">${eur(o.total)}</b></header>
        <div class="od-who"><b>${esc(o.name || 'Cliente non ancora identificato')}</b>${o.email ? ' · ' + esc(o.email) : ''}${ad && ad.phone ? ' · ' + esc(ad.phone) : ''}</div>
        ${addr ? `<div class="od-addr">Spedire a: ${esc(addr)}</div>` : ''}
        <ul class="od-items">${o.items.map(i => `<li><span>${esc(i.name)}</span><b>× ${esc(i.qty)}</b></li>`).join('')}<li class="sh"><span>Spedizione</span><b>${o.shipping ? eur(o.shipping) : 'Gratuita'}</b></li>${o.discount ? `<li class="sh"><span>Sconto ${esc(o.code)}</span><b>− ${eur(o.discount)}</b></li>` : ''}</ul>
        ${act}
        ${rets.filter(r => r.order_id === o.id).map(r => `<div class="od-act ${r.status === 'richiesto' ? 'todo' : 'off'}"><b>Richiesta di reso: ${esc(r.status)}</b><p style="margin:6px 0">${esc(r.reason || 'Nessun motivo scritto')}</p>
          ${r.status === 'richiesto' ? `<div class="od-btns"><button class="btn go" data-ret="${r.id}" data-st="approvato" type="button">Approva</button><button class="btn ghost" data-ret="${r.id}" data-st="rifiutato" type="button">Rifiuta</button></div>` : (r.status === 'approvato' ? `<div class="od-btns"><button class="btn ghost" data-ret="${r.id}" data-st="concluso" type="button">Reso ricevuto (concludi)</button></div>` : '')}</div>`).join('')}
        ${o.status !== 'non_pagato' && o.status !== 'rimborsato' && o.status !== 'annullato' ? `<details class="od-edit"><summary>Rimborsa</summary><div class="two"><label class="f"><span>Importo (€) · rimasto ${eur(o.total - (o.refunded || 0))}</span><input type="number" step="0.01" min="0" data-f="ramt" value="${(o.total - (o.refunded || 0)).toFixed(2)}"></label>
          <label class="chk"><input type="checkbox" data-f="rstock" checked> Rimetti il pezzo a magazzino (solo se rimborso totale)</label></div><button class="btn danger" data-do="refund" type="button" style="width:max-content">Rimborsa il cliente</button><p class="help">Il denaro torna sulla carta del cliente tramite Stripe. Non si può annullare.</p></details>` : ''}
        ${o.refunded ? `<div class="od-act off"><b>Rimborsato finora: ${eur(o.refunded)}</b></div>` : ''}
        <details class="od-edit"><summary>Modifica a mano</summary><div class="two">${stSel(o.status)}${carSel(o.carrier)}</div>
          <div class="two"><label class="f"><span>Codice di tracking</span><input type="text" data-f="tracking" value="${esc(o.tracking)}"></label>
          <label class="f"><span>Link (solo se corriere "Altro")</span><input type="text" data-f="tracking_url" value="${o.carrier === 'altro' ? esc(o.tracking_url) : ''}" placeholder="https://…"></label></div>
          <button class="btn ghost" data-do="save" type="button" style="width:max-content">Salva modifiche</button></details></article>`;
    };
    if (oid) {
      const o = orders.find(x => x.id == oid);
      main.innerHTML = o ? `<a class="back" href="#/ordini">← Ordini</a><h1>Ordine ${esc(o.number)}</h1>${card(o)}` : '<a class="back" href="#/ordini">← Ordini</a><p>Ordine non trovato.</p>';
      wireDo(); return;
    }
    const row = o => { const p = PAY(o), e = EVA[o.status] || [o.status, 'off'];
      return `<tr data-go="#/ordini/${o.id}"><td><a href="#/ordini/${o.id}">${esc(o.number)}</a></td><td>${esc(o.name || o.email || '—')}</td><td class="hide-m">${fdate(o.created)}</td><td><span class="pill ${p[1]}">${p[0]}</span></td><td><span class="pill ${e[1]}">${e[0]}</span></td><td>${eur(o.total)}</td></tr>`; };
    main.innerHTML = `<h1>Ordini</h1>
      <div class="od-fil">${FIL.map(f => `<button type="button" data-fil="${f[0]}" class="${f[0] === cur[0] ? 'on' : ''}">${f[1]} <span>${cnt(f[2])}</span></button>`).join('')}</div>
      <details class="od-new"><summary class="btn ghost">+ Nuovo ordine a mano</summary>
        <p class="help" style="margin:10px 0">Per provare o per un ordine preso via WhatsApp. Il cliente deve avere già un account sul sito (ora ${customers.filter(c => c.account).length}).</p>
        <div class="two"><label class="f"><span>Cliente</span><select id="nc">${customers.filter(c => c.account).map(c => `<option value="${esc(c.email)}">${esc(c.name ? c.name + ' · ' : '')}${esc(c.email)}</option>`).join('') || '<option value="">Nessun cliente registrato</option>'}</select></label>
        <label class="f"><span>Prodotto</span><select id="np">${prods.filter(p => !p.custom).map(p => `<option value="${esc(p.id)}">${esc(p.name.it)} (€ ${esc(p.price)})</option>`).join('')}</select></label></div>
        <button class="btn" id="nadd" type="button" style="width:max-content;margin-top:12px">Crea ordine</button></details>
      <div class="ov-card tbl-card">${orders.filter(cur[2]).length ? `<table class="ov-tbl big"><thead><tr><th>Ordine</th><th>Cliente</th><th class="hide-m">Data</th><th>Pagamento</th><th>Evasione</th><th>Totale</th></tr></thead><tbody>${orders.filter(cur[2]).map(row).join('')}</tbody></table>` : '<p class="help" style="padding:10px">Nessun ordine in questa lista.</p>'}</div>`;
    main.querySelectorAll('[data-go]').forEach(r => r.onclick = e => { if (!e.target.closest('a')) location.hash = r.dataset.go; });
    main.querySelectorAll('[data-fil]').forEach(b => b.onclick = () => { ordFilter = b.dataset.fil; ordersAdmin(); });
    $('#nadd').onclick = async () => {
      const p = products.find(x => x.id === $('#np').value);
      try { await api('orders', 'POST', {email: $('#nc').value, status: 'ricevuto', items: [{name: p.name.it, qty: 1, price: p.price}]}); toast('Ordine creato'); ordersAdmin(); } catch (er) { toast(er.message, true); }
    };
    function wireDo() { main.querySelectorAll('[data-do]').forEach(b => b.onclick = async () => {
      const card = b.closest('[data-id]'), o = orders.find(x => x.id == card.dataset.id), act = b.dataset.do;
      const g = k => { const el = card.querySelector(`.od-act [data-f="${k}"]`) || card.querySelector(`[data-f="${k}"]`); return el ? el.value : ''; };
      let body;
      if (act === 'ship') { if (!g('carrier')) return toast('Scegli il corriere', true); if (!g('tracking').trim()) return toast('Scrivi il codice di tracking', true); body = {status: 'spedito', carrier: g('carrier'), tracking: g('tracking')}; }
      else if (act === 'prep') body = {status: 'in_preparazione', carrier: o.carrier, tracking: o.tracking};
      else if (act === 'deliver') body = {status: 'consegnato', carrier: o.carrier, tracking: o.tracking, tracking_url: o.carrier === 'altro' ? o.tracking_url : ''};
      else if (act === 'refund') {
        const amt = card.querySelector('[data-f="ramt"]').value; if (!confirm('Rimborsare ' + amt + ' € a ' + (o.name || o.email || 'questo cliente') + '? Non si può annullare.')) return;
        try { await api('refund', 'POST', {id: o.id, amount: amt, restock: card.querySelector('[data-f="rstock"]').checked}); toast('Rimborso effettuato'); route(); } catch (er) { toast(er.message, true); } return;
      }
      else { const ed = card.querySelector('.od-edit'), f = k => ed.querySelector(`[data-f="${k}"]`).value; body = {status: f('status'), carrier: f('carrier'), tracking: f('tracking'), tracking_url: f('tracking_url')}; }
      try { await api('orders', 'POST', {id: o.id, ...body}); toast('Ordine aggiornato'); route(); } catch (er) { toast(er.message, true); }
    }); }
    wireDo();
  }
  document.addEventListener('click', async e => {
    const b = e.target.closest('[data-ret]'); if (!b) return;
    try { await api('returns', 'POST', {id: +b.dataset.ret, status: b.dataset.st}); toast('Reso aggiornato'); route(); } catch (er) { toast(er.message, true); }
  });

  /* ---------- clienti e statistiche ---------- */
  const eur = n => '€ ' + Number(n || 0).toLocaleString('it-IT', {maximumFractionDigits: 2});
  let cFil = 'tutti', cQ = '';
  async function customersView() {
    const cs = await api('customers');
    const FIL = [['tutti', 'Tutti', () => true], ['ordini', 'Con ordini', c => c.orders > 0], ['senza', 'Senza ordini', c => !c.orders], ['mkt', 'Con consenso marketing', c => c.marketing], ['nomkt', 'Senza consenso marketing', c => !c.marketing]];
    const D = t => new Date(t * 1000);
    const dShort = t => t ? D(t).toLocaleDateString('it-IT') : '—';
    const dLong = t => { const s = D(t).toLocaleString('it-IT', {weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit'}); return s.charAt(0).toUpperCase() + s.slice(1).replace(' alle ore', '').replace(',', ''); };
    const mk = v => `<span class="mk ${v ? 'y' : 'n'}">${v ? '✓' : '✕'}</span>`;
    const list = () => cs.filter((FIL.find(f => f[0] === cFil) || FIL[0])[2]).filter(c => !cQ || (c.name + ' ' + c.email).toLowerCase().includes(cQ));
    const draw = () => {
      const r = list(); $('#cn').textContent = r.length + (r.length === 1 ? ' cliente' : ' clienti');
      $('#crows').innerHTML = r.map(c => `<tr><td><b>${esc(c.name || '—')}</b><br><span class="m">${esc(c.email)}</span></td><td><span class="tp">${c.type}</span></td><td>${c.orders}</td><td>${eur(c.spent)}</td><td>${dShort(c.last)}</td><td>${mk(c.marketing)}</td><td class="hide-m">${dLong(c.created)}</td></tr>`).join('') || '<tr><td colspan="7" class="help" style="padding:24px">Nessun cliente.</td></tr>';
    };
    main.innerHTML = `<div class="ad-bar" style="justify-content:space-between"><h1 style="margin:0">Clienti</h1><button class="btn ghost" id="cexp" type="button">⭳ Esportare</button></div>
      <div class="ov-card tbl-card pt"><div class="pt-bar"><label class="pt-s" style="flex:1;max-width:520px"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg><input type="text" id="cq" placeholder="Scrivi per cercare" value="${esc(cQ)}"><kbd class="kb">/</kbd></label>
        <span class="sp"></span><label class="pt-f"><select id="cf">${FIL.map(f => `<option value="${f[0]}" ${f[0] === cFil ? 'selected' : ''}>Filtri: ${f[1]}</option>`).join('')}</select></label></div>
        <table class="ov-tbl big pt-t"><thead><tr><th>Cliente</th><th>Tipo</th><th>Ordini</th><th>Totale speso</th><th>Ultimo ordine</th><th>Consenso marketing</th><th class="hide-m">Cliente dal</th></tr></thead><tbody id="crows"></tbody></table>
        <div class="pt-foot" id="cn"></div></div>`;
    draw();
    $('#cq').oninput = e => { cQ = e.target.value.trim().toLowerCase(); draw(); };
    $('#cf').onchange = e => { cFil = e.target.value; draw(); };
    $('#cexp').onclick = () => {
      const q = v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
      const csv = ['Nome,Email,Ordini,Totale speso,Ultimo ordine,Consenso marketing,Cliente dal', ...list().map(c => [c.name, c.email, c.orders, c.spent, dShort(c.last), c.marketing ? 'sì' : 'no', dShort(c.created)].map(q).join(','))].join('\n');
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + csv], {type: 'text/csv'})); a.download = 'clienti-argento-nero.csv'; a.click();
    };
  }
  async function statsView() {
    const s = await api('stats');
    const tile = (l, v) => `<div class="ad-card"><h2>${l}</h2><b style="font-size:30px">${v}</b></div>`;
    main.innerHTML = `<h1>Statistiche</h1><p class="help">Ultimi ${s.days} giorni (esclusi gli ordini annullati).</p>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:14px;margin:14px 0 26px">${tile('Ordini', s.orders)}${tile('Incasso', eur(s.revenue))}${tile('Da spedire', s.to_ship)}${tile('Clienti', s.customers)}</div>
      <div class="two" style="gap:24px"><div class="ad-card"><h2>Articoli più venduti</h2>${s.best.map(b => `<div style="display:flex;justify-content:space-between;gap:10px"><span>${esc(b.name)} <span class="m">× ${b.qty}</span></span><b>${eur(b.sum)}</b></div>`).join('') || '<p class="help">Nessun dato.</p>'}</div>
      <div class="ad-card"><h2>Clienti che spendono di più</h2>${s.top.map(b => `<div style="display:flex;justify-content:space-between;gap:10px"><span>${esc(b.name)} <span class="m">${b.orders} ord.</span></span><b>${eur(b.sum)}</b></div>`).join('') || '<p class="help">Nessun dato.</p>'}</div></div>`;
  }


  /* ---------- panoramica ---------- */
  const PAY = o => o.status === 'non_pagato' ? ['Non pagato', 'off'] : o.status === 'annullato' ? ['Annullato', 'off'] : o.status === 'rimborsato' ? ['Rimborsato', 'off'] : (o.refunded > 0 ? ['Rimborso parziale', 'todo'] : ['Pagato', 'ok']);
  const EVA = {non_pagato: ['—', 'off'], ricevuto: ['Da evadere', 'todo'], in_preparazione: ['In preparazione', 'todo'], spedito: ['Spedito', 'ship'], consegnato: ['Consegnato', 'done'], annullato: ['Annullato', 'off'], rimborsato: ['Rimborsato', 'off']};
  async function overview() {
    main.innerHTML = '<p class="help">Carico…</p>';
    const [orders, cs, prods, rets] = await Promise.all([api('orders'), api('customers'), api('products'), api('returns')]);
    const paid = orders.filter(o => !['non_pagato', 'annullato', 'rimborsato'].includes(o.status));
    const m0 = new Date(); m0.setDate(1); m0.setHours(0, 0, 0, 0);
    const month = paid.filter(o => o.created * 1000 >= m0.getTime()).reduce((n, o) => n + o.total, 0);
    const toShip = orders.filter(o => ['ricevuto', 'in_preparazione'].includes(o.status)).length;
    const abandoned = orders.filter(o => o.status === 'non_pagato').length;
    const hidden = prods.filter(p => !p.visible).length;
    const row = (n, t, href, hot) => `<a href="${href}"><span class="n ${hot && n ? 'hot' : ''}">${n}</span><span>${t}</span><span class="go">›</span></a>`;
    main.innerHTML = `<h1>Panoramica</h1><div class="ov">
      <div class="ov-card ov-todo"><h2>Da gestire</h2>${row(toShip, 'ordini da spedire', '#/ordini', 1)}${row(abandoned, 'carrelli non pagati', '#/ordini')}${row(rets.filter(r => r.status === 'richiesto').length, 'richieste di reso', '#/ordini', 1)}${row(prods.filter(p => p.stock === 0).length, 'prodotti esauriti', '#/prodotti')}${row(hidden, 'prodotti nascosti dal sito', '#/prodotti')}</div>
      <div class="ov-card"><div class="ov-head"><h2>Ultimi ordini</h2><a href="#/ordini">Vedi tutti</a></div>
        ${orders.length ? `<table class="ov-tbl"><thead><tr><th>Ordine</th><th class="hide-m">Cliente</th><th>Pagamento</th><th>Evasione</th><th>Totale</th></tr></thead><tbody>${orders.slice(0, 5).map(o => {
          const p = PAY(o), e = EVA[o.status] || [o.status, 'off'];
          return `<tr><td><a href="#/ordini/${o.id}">${esc(o.number)}</a></td><td class="hide-m">${esc(o.name || o.email || '—')}</td><td><span class="pill ${p[1]}">${p[0]}</span></td><td><span class="pill ${e[1]}">${e[0]}</span></td><td>${eur(o.total)}</td></tr>`; }).join('')}</tbody></table>` : '<p class="help">Ancora nessun ordine.</p>'}</div></div>
      <div class="kpis"><div class="kpi"><b>${eur(month)}</b><span>Incassato questo mese</span></div><div class="kpi"><b>${orders.filter(o => o.status === 'spedito').length}</b><span>Spedizioni in viaggio</span></div>
        <div class="kpi"><b>${new Set([...cs.map(c => c.email), ...paid.map(o => o.email)]).size}</b><span>Clienti</span></div><div class="kpi"><b>${prods.filter(p => p.visible).length}</b><span>Prodotti in vendita</span></div></div>`;
  }

  /* ---------- codici sconto e impostazioni ---------- */
  async function codesView() {
    const cs = await api('codes');
    const KIND = {percent: 'Sconto %', fixed: 'Sconto in €', gift: 'Buono regalo'};
    const val = c => c.kind === 'percent' ? c.value + '%' : eur(c.value);
    main.innerHTML = `<div class="ad-bar" style="justify-content:space-between"><h1 style="margin:0">Codici sconto</h1><button class="btn" id="cnew" type="button">+ Nuovo codice</button></div>
      <div class="ov-card tbl-card pt"><table class="ov-tbl big pt-t"><thead><tr><th>Codice</th><th>Tipo</th><th>Valore</th><th>Usi</th><th>Residuo</th><th>Scade</th><th></th></tr></thead><tbody>
      ${cs.map(c => `<tr><td><b>${esc(c.code)}</b>${c.note ? '<br><span class="m">' + esc(c.note) + '</span>' : ''}</td><td>${KIND[c.kind]}</td><td>${val(c)}</td><td>${c.uses}${c.max_uses ? ' / ' + c.max_uses : ''}</td><td>${c.kind === 'gift' ? eur(c.balance) : '—'}</td><td>${c.expires ? new Date(c.expires * 1000).toLocaleDateString('it-IT') : '—'}</td><td><button class="btn ghost" data-delc="${esc(c.code)}" type="button">Elimina</button></td></tr>`).join('') || '<tr><td colspan="7" class="help" style="padding:24px">Nessun codice.</td></tr>'}
      </tbody></table></div>
      <div class="ad-card" id="cform" style="margin-top:18px;max-width:760px" hidden><h2>Nuovo codice</h2>
        <div class="two"><label class="f"><span>Codice (lettere e numeri)</span><input type="text" id="cc" placeholder="es. NATALE10"></label>
        <label class="f"><span>Tipo</span><select id="ck"><option value="percent">Sconto in percentuale</option><option value="fixed">Sconto in euro</option><option value="gift">Buono regalo (credito)</option></select></label></div>
        <div class="two"><label class="f"><span>Valore (% oppure €)</span><input type="number" id="cv" min="1" step="1"></label>
        <label class="f"><span>Ordine minimo (€, facoltativo)</span><input type="number" id="cm" min="0" step="1"></label></div>
        <div class="two"><label class="f"><span>Usi massimi (vuoto = illimitati)</span><input type="number" id="cu" min="1" step="1"></label>
        <label class="f"><span>Scade il (facoltativo)</span><input type="date" id="ce"></label></div>
        <label class="f"><span>Nota per te</span><input type="text" id="cn" placeholder="es. regalo a Maria"></label>
        <div class="ad-actions"><button class="btn" id="cadd" type="button">Crea codice</button><button class="btn ghost" id="ccancel" type="button">Annulla</button></div>
        <p class="help">Il buono regalo si consuma da solo: se vale 50 € e il cliente spende 30 €, restano 20 €.</p></div>`;
    main.querySelectorAll('[data-delc]').forEach(b => b.onclick = async () => { if (!confirm('Eliminare il codice ' + b.dataset.delc + '?')) return; try { await api('codes/' + encodeURIComponent(b.dataset.delc), 'DELETE'); codesView(); } catch (er) { toast(er.message, true); } });
    $('#cnew').onclick = () => { $('#cform').hidden = false; $('#cc').focus(); $('#cform').scrollIntoView({behavior: 'smooth'}); };
    $('#ccancel').onclick = () => { $('#cform').hidden = true; };
    $('#cadd').onclick = async () => { try { await api('codes', 'POST', {code: $('#cc').value, kind: $('#ck').value, value: $('#cv').value, min_order: $('#cm').value, max_uses: $('#cu').value, expires: $('#ce').value, note: $('#cn').value}); toast('Codice creato'); codesView(); } catch (er) { toast(er.message, true); } };
  }
  async function linksView() {
    const ls = await api('paylinks');
    main.innerHTML = `<h1>Link di pagamento</h1>
      <p class="help" style="font-size:16px;max-width:680px">Per i pezzi su misura: concordi il prezzo con il cliente su WhatsApp, crei qui il link e glielo mandi. Lui paga con carta e l'ordine compare tra gli Ordini.</p>
      <div class="ad-card" style="max-width:680px;margin-bottom:18px"><h2>Nuovo link</h2>
        <label class="f"><span>Cosa sta pagando il cliente</span><input type="text" id="ld" placeholder="es. Copri tappo su misura per Harley"></label>
        <div class="two"><label class="f"><span>Importo (€)</span><input type="number" id="la" min="1" step="1"></label>
        <label class="f"><span>Spedizione (€, 0 = gratuita)</span><input type="number" id="ls" min="0" step="0.5" value="0"></label></div>
        <label class="f"><span>Email del cliente (facoltativa)</span><input type="text" id="le"></label>
        <button class="btn" id="lnew" type="button" style="width:max-content">Crea link</button>
        <div id="lout" style="margin-top:14px" hidden><p class="help">Link pronto: copialo e mandalo al cliente.</p><div class="two"><input type="text" id="lurl" readonly><button class="btn ghost" id="lcopy" type="button">Copia</button></div></div></div>
      <div class="ov-card tbl-card pt"><table class="ov-tbl big pt-t"><thead><tr><th>Descrizione</th><th>Importo</th><th>Stato</th><th class="hide-m">Creato</th><th></th></tr></thead><tbody>
      ${ls.filter(l => l.active).map(l => `<tr><td><b>${esc(l.description)}</b>${l.email ? '<br><span class="m">' + esc(l.email) + '</span>' : ''}</td><td>${eur(l.amount + l.ship)}</td><td><span class="pill ${l.paid ? 'ok' : 'todo'}">${l.paid ? 'Pagato' : 'Da pagare'}</span></td><td class="hide-m">${fdate(l.created)}</td>
        <td>${l.paid ? (l.order_id ? `<a class="btn ghost" href="#/ordini/${l.order_id}">Vedi ordine</a>` : '') : `<button class="btn ghost" data-cp="${esc(l.token)}" type="button">Copia link</button> <button class="btn ghost" data-del="${esc(l.token)}" type="button">Elimina</button>`}</td></tr>`).join('') || '<tr><td colspan="5" class="help" style="padding:24px">Nessun link.</td></tr>'}</tbody></table></div>`;
    const copy = async t => { try { await navigator.clipboard.writeText(t); toast('Link copiato'); } catch (e) { prompt('Copia il link:', t); } };
    $('#lnew').onclick = async () => { try { const r = await api('paylinks', 'POST', {description: $('#ld').value, amount: $('#la').value, ship: $('#ls').value, email: $('#le').value}); $('#lout').hidden = false; $('#lurl').value = r.url; $('#lcopy').onclick = () => copy(r.url); copy(r.url); } catch (er) { toast(er.message, true); } };
    main.querySelectorAll('[data-cp]').forEach(b => b.onclick = () => copy(location.origin + '/pagamento.html?l=' + b.dataset.cp));
    main.querySelectorAll('[data-del]').forEach(b => b.onclick = async () => { if (!confirm('Eliminare questo link?')) return; await api('paylinks/' + b.dataset.del, 'DELETE'); linksView(); });
  }
  async function ratesView() {
    const rs = await api('rates');
    const ZN = {IT: 'Italia', WORLD: 'Estero'};
    main.innerHTML = `<div class="ad-bar" style="justify-content:space-between"><h1 style="margin:0">Spedizioni</h1><button class="btn" id="rnew" type="button">+ Nuova tariffa</button></div>
      <div class="ov-card tbl-card pt"><table class="ov-tbl big pt-t"><thead><tr><th>Nome mostrato al cliente</th><th>Paesi</th><th>Prezzo</th><th>Gratis da</th><th class="hide-m">Tempi di consegna</th><th>Attiva</th><th></th></tr></thead><tbody>
      ${rs.map(r => `<tr><td><b>${esc(r.name)}</b></td><td>${ZN[r.zone]}</td><td>${r.price ? eur(r.price) : 'Gratis'}</td><td>${r.free_from ? eur(r.free_from) : '—'}</td><td class="hide-m">${esc(r.delivery || '—')}</td><td><span class="mk ${r.active ? 'y' : 'n'}">${r.active ? '✓' : '✕'}</span></td><td><button class="btn ghost" data-ed="${r.id}" type="button">Modifica</button></td></tr>`).join('') || '<tr><td colspan="7" class="help" style="padding:24px">Nessuna tariffa: i clienti non potranno ordinare.</td></tr>'}</tbody></table>
        <div class="pt-foot">${rs.length} tariffe di spedizione</div></div>
      <div class="ad-card" id="rform" style="margin-top:18px;max-width:720px" hidden><h2 id="rtitle">Nuova tariffa</h2>
        <label class="f"><span>Nome mostrato al cliente</span><input type="text" id="rn" placeholder="es. Spedizione standard"></label>
        <div class="two"><label class="f"><span>Paesi</span><select id="rz"><option value="IT">Italia</option><option value="WORLD">Estero</option></select></label>
        <label class="f"><span>Prezzo (€, 0 = gratis)</span><input type="number" id="rp" min="0" step="0.5"></label></div>
        <div class="two"><label class="f"><span>Gratis da (€, vuoto = mai)</span><input type="number" id="rf" min="0" step="1"></label>
        <label class="f"><span>Tempi di consegna</span><input type="text" id="rd" placeholder="es. 24/48 ore"></label></div>
        <div class="chk"><label><input type="checkbox" id="ra" checked>Attiva</label></div>
        <div class="ad-actions"><button class="btn" id="rsave" type="button">Salva</button><button class="btn danger" id="rdel" type="button" hidden>Elimina</button><button class="btn ghost" id="rcancel" type="button">Annulla</button></div>
        <p class="help">Se per un paese ci sono più tariffe attive, il cliente sceglie nel carrello. Il testo della pagina "Spedizioni e resi" resta da aggiornare a mano.</p></div>`;
    let cur = null;
    const open = r => { cur = r; $('#rform').hidden = false; $('#rtitle').textContent = r ? 'Modifica tariffa' : 'Nuova tariffa'; $('#rn').value = r ? r.name : ''; $('#rz').value = r ? r.zone : 'IT'; $('#rp').value = r ? r.price : ''; $('#rf').value = r && r.free_from ? r.free_from : ''; $('#rd').value = r ? r.delivery || '' : ''; $('#ra').checked = r ? !!r.active : true; $('#rdel').hidden = !r; $('#rform').scrollIntoView({behavior: 'smooth'}); };
    $('#rnew').onclick = () => open(null);
    $('#rcancel').onclick = () => { $('#rform').hidden = true; };
    main.querySelectorAll('[data-ed]').forEach(b => b.onclick = () => open(rs.find(x => x.id == b.dataset.ed)));
    $('#rsave').onclick = async () => { try { await api('rates', 'POST', {id: cur && cur.id, position: cur ? cur.position : 0, name: $('#rn').value, zone: $('#rz').value, price: $('#rp').value, free_from: $('#rf').value, delivery: $('#rd').value, active: $('#ra').checked}); toast('Salvato'); ratesView(); } catch (er) { toast(er.message, true); } };
    $('#rdel').onclick = async () => { if (!confirm('Eliminare questa tariffa?')) return; try { await api('rates/' + cur.id, 'DELETE'); ratesView(); } catch (er) { toast(er.message, true); } };
  }

  /* ---------- instradamento ---------- */
  async function route() {
    if (!me) { try { me = (await api('me')).email; } catch (e) { return loginView(); } }
    $('#adNav').hidden = false; $('#adWho').hidden = false; $('#adSearch').hidden = false; $('#adEmail').textContent = me;
    $('#adName').textContent = me.split('@')[0]; $('#adAv').textContent = me[0].toUpperCase();
    const h = (location.hash || '#/panoramica').replace('#/', '').split('/');
    document.querySelectorAll('#adNav a').forEach(a => a.classList.toggle('on', a.dataset.r === h[0]));
    const TT = {panoramica: 'Panoramica', ordini: 'Ordini', prodotti: 'Prodotti', clienti: 'Clienti', statistiche: 'Statistiche', codici: 'Codici sconto', link: 'Link di pagamento', spedizioni: 'Spedizioni'};
    $('#adCrumb').textContent = TT[h[0]] || 'Panoramica';
    try { if (h[0] === 'panoramica' || !h[0]) await overview(); else if (h[0] === 'ordini') await ordersAdmin(h[1]); else if (h[0] === 'clienti') await customersView(); else if (h[0] === 'statistiche') await statsView(); else if (h[0] === 'codici') await codesView(); else if (h[0] === 'link') await linksView(); else if (h[0] === 'spedizioni') await ratesView(); else if (h[0] === 'prodotti' && h[1]) await editView(decodeURIComponent(h[1])); else await listView(); }
    catch (e) { if (me) toast(e.message, true); }
  }
  /* menu a scomparsa + ricerca */
  $('#adTg').addEventListener('click', () => document.body.classList.toggle('side-off'));
  const q = $('#adQ'), res = $('#adRes'); let idx = null, sel = -1;
  const SECT = [['Panoramica', '#/panoramica'], ['Ordini', '#/ordini'], ['Prodotti', '#/prodotti'], ['Nuovo prodotto', '#/prodotti/nuovo'], ['Clienti', '#/clienti'], ['Statistiche', '#/statistiche'], ['Codici sconto', '#/codici'], ['Link di pagamento', '#/link'], ['Spedizioni', '#/spedizioni']];
  async function loadIdx() {
    if (idx) return idx; idx = [...SECT.map(([t, h]) => ({t, h, s: 'Sezione'}))];
    try { (await api('products')).forEach(p => idx.push({t: p.name.it, h: '#/prodotti/' + p.id, s: 'Prodotto', k: p.id})); } catch (e) {}
    try { (await api('orders')).forEach(o => idx.push({t: o.number, h: '#/ordini', s: 'Ordine', k: (o.email || '') + ' ' + (o.name || '')})); } catch (e) {}
    return idx;
  }
  async function doSearch() {
    const v = q.value.trim().toLowerCase(); if (!v) { res.hidden = true; return; }
    const r = (await loadIdx()).filter(x => (x.t + ' ' + (x.k || '')).toLowerCase().includes(v)).slice(0, 8); sel = -1;
    res.innerHTML = r.length ? r.map(x => `<a href="${esc(x.h)}"><span>${esc(x.t)}</span><small>${x.s}</small></a>`).join('') : '<div class="none">Nessun risultato</div>'; res.hidden = false;
  }
  q.addEventListener('input', doSearch); q.addEventListener('focus', () => { idx = null; });
  q.addEventListener('keydown', e => {
    const items = [...res.querySelectorAll('a')];
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % (items.length || 1); items.forEach((a, i) => a.classList.toggle('sel', i === sel)); }
    if (e.key === 'Enter' && items.length) { e.preventDefault(); (items[sel < 0 ? 0 : sel]).click(); }
    if (e.key === 'Escape') { q.value = ''; res.hidden = true; q.blur(); }
  });
  res.addEventListener('click', () => { q.value = ''; res.hidden = true; });
  document.addEventListener('click', e => { if (!e.target.closest('#adSearch')) res.hidden = true; });
  document.addEventListener('keydown', e => { const cq = document.getElementById('cq'); if (cq && e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); cq.focus(); } });
  document.addEventListener('keydown', e => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); q.focus(); q.select(); } });
  $('#adWho').addEventListener('click', e => { if (!e.target.closest('#adOut')) $('#adWho').classList.toggle('open'); });
  $('#adOut').addEventListener('click', async () => { try { await api('logout', 'POST'); } catch (e) {} me = null; products = []; location.hash = ''; loginView(); });
  addEventListener('hashchange', route);
  route();
})();
