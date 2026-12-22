/* Carrello: salvato nel browser (localStorage). I prezzi veri li ricalcola sempre il server. */
(() => {
  const K = 'an-cart2';
  const get = () => { try { const a = JSON.parse(localStorage.getItem(K)); return Array.isArray(a) ? a : []; } catch (e) { return []; } };
  const set = a => { try { localStorage.setItem(K, JSON.stringify(a)); } catch (e) {} };
  window.ANCart = {
    get, count: () => get().reduce((n, i) => n + i.qty, 0),
    add(id, size) { const a = get(), s = size || '', f = a.find(i => i.id === id && i.size === s); if (f) f.qty = Math.min(10, f.qty + 1); else a.push({id, size: s, qty: 1}); set(a); },
    qty(idx, q) { const a = get(); if (!a[idx]) return; if (q <= 0) a.splice(idx, 1); else a[idx].qty = Math.min(10, q); set(a); },
    remove(idx) { const a = get(); a.splice(idx, 1); set(a); },
    clear() { set([]); }
  };
})();
