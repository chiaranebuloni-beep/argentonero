// Estrae i prodotti attuali (js/main.js + traduzioni js/de.js) e li salva in backend/seed-products.json
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..', '..');
const s = fs.readFileSync(path.join(root, 'js/main.js'), 'utf8');
const a = s.indexOf('const PRODUCTS = ['), b = s.indexOf('\n];', a) + 3;
const P = (slug, n) => `assets/products/${slug}/${n}`;
const PRODUCTS = eval('(' + s.slice(a + 'const PRODUCTS = '.length, b - 1) + ')');
global.window = {}; eval(fs.readFileSync(path.join(root, 'js/de.js'), 'utf8'));
const out = PRODUCTS.map((p, i) => {
  const d = (window.DE.p || {})[p.id] || {};
  const photos = p.ext.map((e, k) => p.cat === 'oggetti'
    ? `assets/products-cut/${p.folder}/${k + 1}.${e}` : `assets/products-cut/${p.folder}/${k + 1}.png`);
  const size = typeof p.size === 'string' ? p.size : { ...p.size, de: d.size || p.size.en };
  return {
    id: p.id, cat: p.cat, theme: p.theme, price: p.price, custom: !!p.custom, badge: p.badge || '',
    folder: p.folder, photos,
    name: { ...p.name, de: d.name || p.name.en },
    stone: { ...p.stone, de: d.stone || p.stone.en },
    size, desc: { ...p.desc, de: d.desc || p.desc.en },
  };
});
fs.mkdirSync(path.join(root, 'data'), { recursive: true });
fs.writeFileSync(path.join(root, 'backend/seed-products.json'), JSON.stringify(out, null, 1));
console.log(out.length, 'prodotti');
