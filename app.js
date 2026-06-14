const PRODUCTS = [{"id": "tray-wh-food", "name": "White Gold Serving Tray W.H. (3 PCS)", "page": "white-gold-serving-tray-wh-food.html", "img_src": "white gold serving tray WH with food stuff.png", "img": "white-gold-serving-tray-wh-food.png", "price": 3920, "category": "Serving Tray", "desc": "Elegant serving tray with a clean gold-white finish, perfect for premium presentation.", "oldPrice": 4900, "sale": 20}, {"id": "tray-gh-food", "name": "White Gold Serving Tray G.H. (3 PCS)", "page": "white-gold-serving-tray-gh-food.html", "img_src": "white gold serving tray with food stuff.png", "img": "white-gold-serving-tray-gh-food.png", "price": 4320, "category": "Serving Tray", "desc": "Polished presentation tray with a luxurious finish, made to style food beautifully.", "oldPrice": 5399, "sale": 20}, {"id": "tray-pearl-food", "name": "White Pearl Serving Tray (3 PCS)", "page": "white-pearl-serving-tray-food.html", "img_src": "WHite pearl serving tray with food stuff.png", "img": "white-pearl-serving-tray-food.png", "price": 3360, "category": "Serving Tray", "desc": "Pearl-inspired serving tray with a refined shine, ideal for elegant table display.", "oldPrice": 4199, "sale": 20}, {"id": "watch-bestwin", "name": "Bestwin Black Watch", "page": "bestwin-black-watch.html", "img_src": "Bestwin black (black dial & date working).png", "img": "bestwin-black-watch.png", "price": 2250, "category": "Watch", "desc": "Bold black watch with a sleek dial, giving a sharp and modern everyday look.", "oldPrice": 4500, "sale": 50}, {"id": "watch-cartier", "name": "Cartier Black & Gold Watch", "page": "cartier-black-gold-watch.html", "img_src": "Cartier (black and gold).png", "img": "cartier-black-gold-watch.png", "price": 2600, "category": "Watch", "desc": "Black and gold watch with a premium shine, styled to stand out with class.", "oldPrice": 5200, "sale": 50}, {"id": "watch-crystal", "name": "Crystal Watch", "page": "crystal-watch.html", "img_src": "Crystal MP.png", "img": "crystal-watch.png", "price": 2950, "category": "Watch", "desc": "Crystal-inspired watch with a polished look, adding a bright luxury touch.", "oldPrice": 5900, "sale": 50}, {"id": "watch-iced", "name": "Iced Out Watch", "page": "iced-out-watch.html", "img_src": "Iced out watch.png", "img": "iced-out-watch.png", "price": 3300, "category": "Watch", "desc": "Statement iced-out watch with a bold shine, made for a striking premium look.", "oldPrice": 6600, "sale": 50}, {"id": "watch-patek-copper", "name": "Patek Phillipe Watch", "page": "patek-phillipe-watch.html", "img_src": "Patek phillpe,PP (black and copper color and dial).png", "img": "patek-phillipe-black-copper.png", "price": 3650, "category": "Watch", "desc": "Black and copper watch with a premium finish, designed for a rich modern feel.", "oldPrice": 7300, "sale": 50}, {"id": "watch-patek-grey", "name": "Patek Phillipe Watch", "page": "patek-phillipe-watch-1.html", "img_src": "Patek phillpe,PP (black color,grey dial).png", "img": "patek-phillipe-grey.png", "price": 4000, "category": "Watch", "desc": "Black watch with a grey dial, balancing simplicity, style, and premium detail.", "oldPrice": 8000, "sale": 50}, {"id": "watch-patek-red", "name": "Patek Phillipe Watch", "page": "patek-phillipe-watch-2.html", "img_src": "Patek phillpe,PP (black color,red dial).png", "img": "patek-phillipe-red.png", "price": 4350, "category": "Watch", "desc": "Black watch with a red dial, giving the design a sharp and eye-catching accent.", "oldPrice": 8700, "sale": 50}, {"id": "watch-patek-gold", "name": "Patek Phillipe Watch", "page": "patek-phillipe-watch-3.html", "img_src": "Patek phillpe,PP (gold and white dial).png", "img": "patek-phillipe-gold-white.png", "price": 4700, "category": "Watch", "desc": "Gold and white dial watch with an elegant finish, built for a refined premium style.", "oldPrice": 9400, "sale": 50}, {"id": "watch-pritie", "name": "Pritie Silver Watch", "page": "pritie-silver-watch.html", "img_src": "Pritie silver watch.png", "img": "pritie-silver-watch.png", "price": 5050, "category": "Watch", "desc": "Silver watch with a sleek modern profile, keeping the look clean and stylish.", "oldPrice": 10100, "sale": 50}, {"id": "watch-rado", "name": "Rado Watch", "page": "rado-watch.html", "img_src": "Rado watch.png", "img": "rado-watch.png", "price": 5400, "category": "Watch", "desc": "Rado-style watch with a balanced design, delivering a polished everyday presence.", "oldPrice": 10800, "sale": 50}, {"id": "watch-rolex-datejust", "name": "Rolex Datejust Watch", "page": "rolex-datejust-watch.html", "img_src": "Rolex datejust.png", "img": "rolex-datejust-watch.png", "price": 5750, "category": "Watch", "desc": "Datejust-style watch with a classic premium look, made for timeless everyday elegance.", "oldPrice": 11500, "sale": 50}, {"id": "watch-rolex-sub", "name": "Rolex Submariner Watch", "page": "rolex-submariner-watch.html", "img_src": "Rolex sumbmariner.png", "img": "rolex-submariner-watch.png", "price": 6100, "category": "Watch", "desc": "Submariner-style watch with a sporty premium look, built for a confident finish.", "oldPrice": 12200, "sale": 50}];

const CART_KEY = 'abdullah_cart_v2';
const CUSTOMER_KEY = 'abdullah_customer_v1';

function money(n) {
  return 'Rs. ' + Number(n).toLocaleString('en-PK');
}

function stableHash(input) {
  let hash = 0;
  const text = String(input || '');
  for (let i = 0; i < text.length; i += 1) {
    hash = ((hash << 5) - hash) + text.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

function salePercentForProduct(p) {
  if (typeof p.sale === 'number') return p.sale;
  if (p.oldPrice && p.price && p.oldPrice > p.price) {
    return Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100);
  }
  return 0;
}

function ratingForProduct(p) {
  const value = 4.5 + (stableHash(p.id) % 5) * 0.1;
  return value.toFixed(1);
}

function reviewsForProduct(p) {
  return 28 + (stableHash(p.id + ':reviews') % 168);
}

function stockForWatch(p) {
  const stockOptions = [5, 7, 9, 11, 15, 20, 25];
  return stockOptions[stableHash(p.id + ':stock') % stockOptions.length];
}

function priceMarkup(p) {
  if (p.oldPrice && p.oldPrice > p.price) {
    return `<span class="old-price">${money(p.oldPrice)}</span><span class="new-price">${money(p.price)}</span>`;
  }
  return `<span class="new-price">${money(p.price)}</span>`;
}

function metaMarkup(p) {
  const rating = ratingForProduct(p);
  const reviews = reviewsForProduct(p);
  const sale = salePercentForProduct(p);
  const stock = p.category === 'Watch' ? stockForWatch(p) : null;
  const saleLabel = p.category === 'Watch' ? '🔥 MEGA SALE' : '✨ HOT DEAL';
  const saleClass = p.category === 'Watch' ? 'watch-badge' : 'tray-badge';
  return `
    <div class="pro-meta-row">
      <span class="rating">⭐ ${rating} (${reviews} reviews)</span>
      ${sale ? `<span class="sale ${saleClass}">${saleLabel} ${sale}% OFF</span>` : ''}
      ${stock ? `<span class="stock">Only ${stock} left</span>` : ''}
    </div>
  `;
}

function findCurrentProduct() {
  if (typeof window === 'undefined') return null;
  const page = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
  return PRODUCTS.find(p => String(p.page || '').toLowerCase() === page) || null;
}

function enhanceProductDetailPage() {
  const p = findCurrentProduct();
  if (!p) return;

  const priceEl = document.querySelector('.product-price');
  if (priceEl) {
    priceEl.innerHTML = priceMarkup(p);
    priceEl.classList.toggle('has-discount', !!(p.oldPrice && p.oldPrice > p.price));
  }

  const content = document.querySelector('.product-shell .content');
  if (content && !content.querySelector('.pro-meta-row')) {
    const desc = content.querySelector('.desc');
    const meta = document.createElement('div');
    meta.innerHTML = metaMarkup(p);
    const row = meta.firstElementChild;
    if (desc) {
      desc.insertAdjacentElement('afterend', row);
    } else if (priceEl) {
      priceEl.insertAdjacentElement('afterend', row);
    } else {
      content.appendChild(row);
    }
  }
}


function safeParse(raw, fallback) {
  try {
    const parsed = JSON.parse(raw || '');
    return parsed == null ? fallback : parsed;
  } catch (e) {
    return fallback;
  }
}

function safeParseCart(raw) {
  const parsed = safeParse(raw, []);
  return Array.isArray(parsed) ? parsed : [];
}

function safeParseCustomer(raw) {
  const parsed = safeParse(raw, {});
  return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
}

function currentHashCartRaw() {
  try {
    const hash = window.location.hash || '';
    if (hash.startsWith('#cart=')) {
      return decodeURIComponent(hash.slice(6) || '[]');
    }
  } catch (e) {}
  return '';
}

function readStorage(key) {
  try { return localStorage.getItem(key); } catch (e) {}
  try { return sessionStorage.getItem(key); } catch (e) {}
  return '';
}

function writeStorage(key, raw) {
  try { localStorage.setItem(key, raw); } catch (e) {}
  try { sessionStorage.setItem(key, raw); } catch (e) {}
}

function readRawCart() {
  const probes = [];
  const hashRaw = currentHashCartRaw();
  if (hashRaw) probes.push(hashRaw);

  const local = readStorage(CART_KEY);
  if (local) probes.push(local);

  try {
    const prefix = 'CART:' + CART_KEY + '|';
    if (typeof window !== 'undefined' && typeof window.name === 'string' && window.name.startsWith(prefix)) {
      probes.push(decodeURIComponent(window.name.slice(prefix.length)));
    }
  } catch (e) {}

  return probes.find(v => typeof v === 'string' && v.length) || '[]';
}

function writeRawCart(raw) {
  writeStorage(CART_KEY, raw);
  try { window.name = 'CART:' + CART_KEY + '|' + encodeURIComponent(raw); } catch (e) {}
}

function cartUrlWithState(raw) {
  return 'cart.html#cart=' + encodeURIComponent(raw || '[]');
}

function getCart() {
  return safeParseCart(readRawCart() || '[]');
}

function saveCart(cart) {
  const safe = Array.isArray(cart) ? cart.map(item => ({
    id: String(item.id || ''),
    name: String(item.name || ''),
    price: Number(item.price || 0),
    img: String(item.img || ''),
    qty: Math.max(1, Number(item.qty || 1))
  })).filter(item => item.id && item.name) : [];
  const raw = JSON.stringify(safe);
  writeRawCart(raw);
  try {
    if (typeof window !== 'undefined' && window.history && window.location) {
      const hash = '#cart=' + encodeURIComponent(raw);
      window.history.replaceState(null, '', hash);
    }
  } catch (e) {}
  updateCartLinks();
  updateCartCount();
}

function getCustomer() {
  return safeParseCustomer(readStorage(CUSTOMER_KEY));
}

function saveCustomer(customer) {
  const safe = {
    name: String(customer?.name || ''),
    mobile: String(customer?.mobile || ''),
    city: String(customer?.city || ''),
    province: String(customer?.province || ''),
    address: String(customer?.address || ''),
    country: String(customer?.country || 'Pakistan')
  };
  writeStorage(CUSTOMER_KEY, JSON.stringify(safe));
}

function updateCartLinks() {
  if (typeof document === 'undefined') return;
  const raw = readRawCart();
  const url = cartUrlWithState(raw);

  document.querySelectorAll('a[href]').forEach(a => {
    const href = a.getAttribute('href') || '';
    if (!href) return;
    if (
      href.startsWith('#') ||
      href.startsWith('http://') ||
      href.startsWith('https://') ||
      href.startsWith('mailto:') ||
      href.startsWith('tel:') ||
      href.startsWith('javascript:')
    ) {
      return;
    }
    if (href.includes('.html')) {
      const base = href.split('#')[0].split('?')[0];
      if (base === 'cart.html' || base.endsWith('/cart.html')) {
        a.setAttribute('href', url);
      } else {
        a.setAttribute('href', base + '#cart=' + encodeURIComponent(raw || '[]'));
      }
    }
  });
}

function hydrateCartFromHash() {
  const raw = currentHashCartRaw();
  if (!raw) return;
  const cart = safeParseCart(raw);
  if (cart.length || raw === '[]') {
    saveCart(cart);
  }
}

function updateCartCount(animated = false) {
  if (typeof document === 'undefined') return;
  const badge = document.querySelector('[data-cart-count]');
  if (!badge) return;
  const count = getCart().reduce((sum, item) => sum + Number(item.qty || 1), 0);
  badge.textContent = String(count);
  if (animated) {
    badge.classList.remove('count-bump');
    void badge.offsetWidth;
    badge.classList.add('count-bump');
    window.setTimeout(() => badge.classList.remove('count-bump'), 380);
  }
}

function flashCartButton() {
  if (typeof document === 'undefined') return;
  const cartLink = document.querySelector('.cart-link, a[href*="cart.html"]');
  if (!cartLink) return;
  cartLink.classList.remove('cart-pop');
  void cartLink.offsetWidth;
  cartLink.classList.add('cart-pop');
  window.setTimeout(() => cartLink.classList.remove('cart-pop'), 420);
}

function addToCart(productId, qty = 1) {
  try { flashCartButton(); } catch (e) {}
  const p = PRODUCTS.find(x => x.id === productId);
  if (!p) return;
  const cart = getCart();
  const found = cart.find(x => x.id === productId);
  if (found) {
    found.qty += qty;
  } else {
    cart.push({
      id: p.id,
      name: p.name,
      price: p.price,
      img: 'images/' + p.img,
      qty: qty
    });
  }
  saveCart(cart);
  updateCartCount(true);
  flashCartButton();
  const active = document.activeElement;
  if (active && active.classList && active.classList.contains('btn')) {
    active.classList.remove('btn-added');
    void active.offsetWidth;
    active.classList.add('btn-added');
    window.setTimeout(() => active.classList.remove('btn-added'), 450);
  }
}

function removeFromCart(productId) {
  const cart = getCart().filter(x => x.id !== productId);
  saveCart(cart);
  renderCart();
}

function changeQty(productId, delta) {
  const cart = getCart();
  const item = cart.find(x => x.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    const next = cart.filter(x => x.id !== productId);
    saveCart(next);
  } else {
    saveCart(cart);
  }
  renderCart();
}

function clearCart() {
  saveCart([]);
  renderCart();
}

function calculateDelivery(cart) {
  const totalQty = cart.reduce((sum, item) => sum + Number(item.qty || 1), 0);
  if (totalQty <= 0) return 0;
  return 300 + Math.max(0, totalQty - 1) * 100;
}

function cartTotals() {
  const cart = getCart();
  const subtotal = cart.reduce((s, x) => s + (x.price * x.qty), 0);
  const delivery = calculateDelivery(cart);
  return { subtotal, delivery, total: subtotal + delivery };
}

function renderCart() {
  const wrap = document.getElementById('cartItems') || document.getElementById('cart-items');
  const totals = document.getElementById('cartTotals') || document.getElementById('cart-totals');
  if (!wrap || !totals) return;

  const cart = getCart();
  if (!cart.length) {
    wrap.innerHTML = '<div class="panel"><div class="content"><p>Your cart is empty.</p><a class="btn primary" href="products.html">Go shopping</a></div></div>';
    totals.innerHTML = '';
    return;
  }

  wrap.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.img || ''}" alt="${item.name}">
      <div>
        <div style="font-weight:700">${item.name}</div>
        <div class="small">${money(item.price)} × ${item.qty}</div>
        <div class="small">Line total: ${money(item.price * item.qty)}</div>
        <div class="actions" style="margin-top:8px">
          <button class="btn ghost" onclick="changeQty('${item.id}', -1)">−</button>
          <button class="btn ghost" onclick="changeQty('${item.id}', 1)">+</button>
          <button class="btn ghost" onclick="removeFromCart('${item.id}')">Remove</button>
        </div>
      </div>
      <div style="font-weight:800">${money(item.price * item.qty)}</div>
    </div>
  `).join('');

  const t = cartTotals();
  totals.innerHTML = `
    <div class="cart-summary">
      <div style="display:flex;justify-content:space-between;gap:12px"><span>Subtotal</span><strong>${money(t.subtotal)}</strong></div>
      <div style="display:flex;justify-content:space-between;gap:12px"><span>Delivery</span><strong>${money(t.delivery)}</strong></div>
      <div style="display:flex;justify-content:space-between;gap:12px;font-size:18px"><span>Total</span><strong>${money(t.total)}</strong></div>
    </div>
  `;
  updateCartCount();
  if (document.querySelector('[data-delivery-note]')) {
    document.querySelector('[data-delivery-note]').textContent = 'Delivery charges: ' + money(t.delivery);
  }
}

function orderText(prefix='Order') {
  const cart = getCart();
  const t = cartTotals();
  const lines = cart.map(item => `- ${item.name} x ${item.qty} = ${money(item.price * item.qty)}`).join('\n');
  return `${prefix}\n\n${lines}\n\nSubtotal: ${money(t.subtotal)}\nDelivery: ${money(t.delivery)}\nTotal: ${money(t.total)}`;
}

function populateCustomerForm() {
  const saved = getCustomer();
  const fields = {
    custName: saved.name || '',
    custMobile: saved.mobile || '',
    custCity: saved.city || '',
    custProvince: saved.province || '',
    custAddress: saved.address || '',
    custCountry: saved.country || 'Pakistan'
  };
  Object.entries(fields).forEach(([id, value]) => {
    const el = document.getElementById(id);
    if (el && !el.value) el.value = value;
  });
}

function syncCustomerForm() {
  const customer = {
    name: document.getElementById('custName')?.value || '',
    mobile: document.getElementById('custMobile')?.value || '',
    city: document.getElementById('custCity')?.value || '',
    province: document.getElementById('custProvince')?.value || '',
    address: document.getElementById('custAddress')?.value || '',
    country: document.getElementById('custCountry')?.value || 'Pakistan'
  };
  saveCustomer(customer);
}

function attachCustomerAutofill() {
  const ids = ['custName', 'custMobile', 'custCity', 'custProvince', 'custAddress', 'custCountry'];
  const hasAny = ids.some(id => document.getElementById(id));
  if (!hasAny) return;
  populateCustomerForm();
  ids.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', syncCustomerForm);
  });
}

function whatsappOrderUrl() {
  const name = document.getElementById('custName')?.value || '';
  const mobile = document.getElementById('custMobile')?.value || '';
  const address = document.getElementById('custAddress')?.value || '';
  const city = document.getElementById('custCity')?.value || '';
  const province = document.getElementById('custProvince')?.value || '';
  const country = document.getElementById('custCountry')?.value || '';
  const msg = [
    'New Order',
    '',
    'Name: ' + name,
    'Mobile: ' + mobile,
    'Address: ' + address,
    'City: ' + city,
    'Province: ' + province,
    'Country: ' + country,
    '',
    orderText('Order Details')
  ].join('\n');
  return 'https://wa.me/923224997765?text=' + encodeURIComponent(msg);
}

function openWhatsAppOrder() {
  window.open(whatsappOrderUrl(), '_blank');
}


function placeOrder() {
  const cart = getCart();
  if (!cart.length) {
    alert('Your cart is empty.');
    return;
  }
  syncCustomerForm();
  const summary = orderText('Order Details');
  try { sessionStorage.setItem('last_order_summary', summary); } catch (e) {}
  window.open(whatsappOrderUrl(), '_blank', 'noopener');
  clearCart();
  window.setTimeout(() => {
    window.location.href = 'success.html';
  }, 250);
}

function syncCartHashOnPage() {

  try {
    const raw = readRawCart();
    if (!window.location) return;
    if (!String(window.location.href).includes('/cart.html') && raw) {
      window.history.replaceState(null, '', '#cart=' + encodeURIComponent(raw));
    }
  } catch (e) {}
}

function productCard(p) {
  const sale = salePercentForProduct(p);
  const rating = ratingForProduct(p);
  const reviews = reviewsForProduct(p);
  const stock = p.category === 'Watch' ? stockForWatch(p) : null;
  const imgClass = p.category === 'Serving Tray' ? 'tray-image' : '';
  const saleLabel = p.category === 'Watch' ? '🔥 MEGA SALE' : '✨ HOT DEAL';
  const saleClass = p.category === 'Watch' ? 'watch-badge' : 'tray-badge';
  return `
    <article class="card" data-category="${p.category}">
      <a class="thumb" href="${p.page}">
        <img class="${imgClass}" src="images/${p.img}" alt="${p.name}">
      </a>
      <div class="body">
        <h3>${p.name}</h3>
        <div class="meta">${p.category}</div>
        <div class="rating-line">⭐ ${rating} (${reviews} reviews)</div>
        ${stock ? `<div class="stock-line">Only ${stock} left</div>` : ''}
        ${sale ? `<div class="badge-line"><span class="sale-badge ${saleClass}">${saleLabel} ${sale}% OFF</span></div>` : ''}
        <div class="price-block">${priceMarkup(p)}</div>
        <div class="actions">
          <button class="btn primary" onclick="addToCart('${p.id}')">Add to Cart</button>
          <a class="btn ghost" href="${p.page}">View More</a>
        </div>
      </div>
    </article>
  `;
}

function renderGrid(containerId, filterFn=null) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const items = filterFn ? PRODUCTS.filter(filterFn) : PRODUCTS;
  el.innerHTML = items.map(productCard).join('');
}

function renderCatalogSections() {
  renderGrid('featuredTrays', p => p.category === 'Serving Tray');
  renderGrid('featuredWatches', p => p.category === 'Watch');
  renderGrid('trayProducts', p => p.category === 'Serving Tray');
  renderGrid('watchProducts', p => p.category === 'Watch');
}

function injectFloatingWhatsAppButton() {
  if (typeof document === 'undefined') return;
  if (document.querySelector('.floating-whatsapp')) return;
  const a = document.createElement('a');
  a.className = 'floating-whatsapp';
  a.href = whatsappOrderUrl();
  a.target = '_blank';
  a.rel = 'noreferrer';
  a.setAttribute('aria-label', 'Chat on WhatsApp');
  a.innerHTML = '<span class="wa-icon">💬</span><span class="wa-text">WhatsApp</span>';
  document.body.appendChild(a);
}

function refreshPageState() {
  hydrateCartFromHash();
  updateCartLinks();
  syncCartHashOnPage();
  renderCatalogSections();
  renderCart();
  attachCustomerAutofill();
  injectFloatingWhatsAppButton();
  enhanceProductDetailPage();
  updateCartCount();
}

if (typeof window !== 'undefined') {
  window.addToCart = addToCart;
  window.removeFromCart = removeFromCart;
  window.changeQty = changeQty;
  window.clearCart = clearCart;
  window.renderCart = renderCart;
  window.openWhatsAppOrder = openWhatsAppOrder;
  window.placeOrder = placeOrder;
  window.renderGrid = renderGrid;
  window.playSuccessSound = playSuccessSound;
}


function initProEffects() {
  try {
    // reveal on scroll
    const els = document.querySelectorAll('.product-card, .card, .panel, .summary-box, .collection-card, .section-head, .hero-pro');
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      els.forEach(el => {
        el.classList.add('reveal');
        io.observe(el);
      });
    } else {
      els.forEach(el => el.classList.add('in-view'));
    }

    // mobile sticky CTA
    if (!document.querySelector('.mobile-sticky') && document.body) {
      const wrap = document.createElement('div');
      wrap.className = 'mobile-sticky';
      wrap.innerHTML = `
        <a class="secondary" href="products.html">Shop Now</a>
        <a class="cta" href="cart.html">View Cart</a>
      `;
      document.body.appendChild(wrap);
    }
  } catch (e) {}
}

function wirePremiumHeader() {
  try {
    if (document.querySelector('.top-announcement')) return;
    const bar = document.createElement('div');
    bar.className = 'top-announcement';
    bar.innerHTML = '<span class="pulse-dot"></span> Limited stock • Fast dispatch • COD available';
    document.body.prepend(bar);
  } catch (e) {}
}

function flashCartButton() {
  const cartBtn = document.querySelector('.cart-link');
  if (!cartBtn) return;
  cartBtn.animate([
    { transform: 'scale(1)' },
    { transform: 'scale(1.18)' },
    { transform: 'scale(1)' }
  ], { duration: 450, easing: 'ease-out' });
}

document.addEventListener('DOMContentLoaded', function () {
  try { wirePremiumHeader(); } catch (e) {}
  try { initProEffects(); } catch (e) {}
  refreshPageState();

});

window.addEventListener('hashchange', function () {
  hydrateCartFromHash();
  updateCartLinks();
  renderCart();
  enhanceProductDetailPage();
  updateCartCount();
});

function playSuccessSound() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(740, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(988, ctx.currentTime + 0.18);
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.55);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.6);
    window.setTimeout(() => ctx.close && ctx.close(), 800);
  } catch (e) {}
}

function setCopyrightYear() {

  const el = document.querySelector('[data-copyright-year]');
  if (el) el.textContent = String(new Date().getFullYear());
}

function initProEffects() {
  try {
    // reveal on scroll
    const els = document.querySelectorAll('.product-card, .card, .panel, .summary-box, .collection-card, .section-head, .hero-pro');
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      els.forEach(el => {
        el.classList.add('reveal');
        io.observe(el);
      });
    } else {
      els.forEach(el => el.classList.add('in-view'));
    }

    // mobile sticky CTA
    if (!document.querySelector('.mobile-sticky') && document.body) {
      const wrap = document.createElement('div');
      wrap.className = 'mobile-sticky';
      wrap.innerHTML = `
        <a class="secondary" href="products.html">Shop Now</a>
        <a class="cta" href="cart.html">View Cart</a>
      `;
      document.body.appendChild(wrap);
    }
  } catch (e) {}
}

function wirePremiumHeader() {
  try {
    if (document.querySelector('.top-announcement')) return;
    const bar = document.createElement('div');
    bar.className = 'top-announcement';
    bar.innerHTML = '<span class="pulse-dot"></span> Limited stock • Fast dispatch • COD available';
    document.body.prepend(bar);
  } catch (e) {}
}

function flashCartButton() {
  const cartBtn = document.querySelector('.cart-link');
  if (!cartBtn) return;
  cartBtn.animate([
    { transform: 'scale(1)' },
    { transform: 'scale(1.18)' },
    { transform: 'scale(1)' }
  ], { duration: 450, easing: 'ease-out' });
}

document.addEventListener('DOMContentLoaded', setCopyrightYear);

try { window.initProEffects = initProEffects; window.wirePremiumHeader = wirePremiumHeader; } catch(e) {}
