let DATA = null;

// ─── Bootstrap ───────────────────────────────────────────────────────────────

async function init() {
  try {
    const res = await fetch('data/data.json');
    DATA = await res.json();
  } catch {
    document.getElementById('catalog-content').innerHTML =
      '<div class="empty-state"><p>No se pudieron cargar los productos.</p></div>';
    return;
  }
  window.addEventListener('hashchange', handleRoute);
  handleRoute();
}

// ─── Routing ─────────────────────────────────────────────────────────────────

function handleRoute() {
  const hash = window.location.hash.slice(1);

  if (!hash || hash === 'productos') {
    renderCategories();
    return;
  }

  if (hash.startsWith('cat-')) {
    const catId = hash.slice(4);
    const cat = DATA.categories.find(c => c.id === catId);
    if (!cat) { renderCategories(); return; }
    if (!cat.subcategories) {
      renderProductList(cat, null, null);
    } else {
      renderSubcategories(cat);
    }
    return;
  }

  if (hash.startsWith('sub-')) {
    const subId = hash.slice(4);
    const catId = subId.slice(0, 2);
    const cat = DATA.categories.find(c => c.id === catId);
    const sub = cat?.subcategories?.find(s => s.id === subId);
    if (!sub) { renderCategories(); return; }
    renderSubsubcategories(cat, sub);
    return;
  }

  if (hash.startsWith('subsub-')) {
    const subsubId = hash.slice(7);
    const catId = subsubId.slice(0, 2);
    const subId = subsubId.slice(0, 4);
    const cat = DATA.categories.find(c => c.id === catId);
    const sub = cat?.subcategories?.find(s => s.id === subId);
    const subsub = sub?.subsubcategories?.find(ss => ss.id === subsubId);
    if (!subsub) { renderCategories(); return; }
    renderProductList(cat, sub, subsub);
    return;
  }

  if (hash.startsWith('prod-')) {
    const prodId = hash.slice(5);
    const found = findProduct(prodId);
    if (!found.product) { renderCategories(); return; }
    renderProductDetail(found);
    return;
  }

  renderCategories();
}

// ─── Finders ─────────────────────────────────────────────────────────────────

function findProduct(id) {
  for (const cat of DATA.categories) {
    if (cat.products) {
      const p = cat.products.find(x => x.id === id);
      if (p) return { product: p, cat, sub: null, subsub: null };
    }
    if (cat.subcategories) {
      for (const sub of cat.subcategories) {
        if (sub.subsubcategories) {
          for (const subsub of sub.subsubcategories) {
            const p = subsub.products?.find(x => x.id === id);
            if (p) return { product: p, cat, sub, subsub };
          }
        }
      }
    }
  }
  return { product: null };
}

// ─── Renderers ───────────────────────────────────────────────────────────────

function renderCategories() {
  setBreadcrumb([{ label: 'Todos los productos' }]);
  setHeader('Nuestros Productos', 'Explora toda nuestra colección artesanal.');

  const html = DATA.categories.map(cat => `
    <a href="#cat-${cat.id}" class="card">
      ${cardImage(cat.image, cat.name)}
      <div class="card-body">
        <h3>${cat.name}</h3>
        <p>${cat.description}</p>
        <span class="card-arrow">Explorar →</span>
      </div>
    </a>
  `).join('');

  setContent(`<div class="cards-grid">${html}</div>`);
}

function renderSubcategories(cat) {
  setBreadcrumb([
    { label: 'Productos', href: '#productos' },
    { label: cat.name }
  ]);
  setHeader(cat.name, cat.description);

  const html = cat.subcategories.map(sub => `
    <a href="#sub-${sub.id}" class="card">
      ${cardImage(sub.image, sub.name)}
      <div class="card-body">
        <h3>${sub.name}</h3>
        <p>${sub.description}</p>
        <span class="card-arrow">Ver tamaños →</span>
      </div>
    </a>
  `).join('');

  setContent(`<div class="cards-grid">${html}</div>`);
}

function renderSubsubcategories(cat, sub) {
  setBreadcrumb([
    { label: 'Productos', href: '#productos' },
    { label: cat.name, href: `#cat-${cat.id}` },
    { label: sub.name }
  ]);
  setHeader(`${cat.name} — ${sub.name}`, sub.description);

  const html = sub.subsubcategories.map(ss => `
    <a href="#subsub-${ss.id}" class="card">
      <div class="card-image no-img">
        <span class="img-icon">🏺</span>
      </div>
      <div class="card-body">
        <h3>${ss.name}</h3>
        <p>${ss.description}</p>
        <div class="card-price">${formatPrice(ss.price)}</div>
        <span class="card-arrow">
          ${ss.products?.length ? `${ss.products.length} diseño${ss.products.length > 1 ? 's' : ''}` : 'Próximamente'} →
        </span>
      </div>
    </a>
  `).join('');

  setContent(`<div class="cards-grid">${html}</div>`);
}

function renderProductList(cat, sub, subsub) {
  const products = subsub ? subsub.products : cat.products;
  const title = subsub
    ? `${cat.name} — ${sub.name} ${subsub.name}`
    : cat.name;
  const desc = subsub ? subsub.description : cat.description;

  const crumbs = [{ label: 'Productos', href: '#productos' }];
  if (sub) crumbs.push({ label: cat.name, href: `#cat-${cat.id}` });
  if (subsub) crumbs.push({ label: sub.name, href: `#sub-${sub.id}` });
  crumbs.push({ label: subsub ? subsub.name : cat.name });
  setBreadcrumb(crumbs);
  setHeader(title, desc);

  if (!products || products.length === 0) {
    setContent(`
      <div class="empty-state">
        <div class="empty-icon">🏺</div>
        <h3>Próximamente</h3>
        <p>Estamos preparando nuevos diseños para esta categoría.</p>
      </div>
    `);
    return;
  }

  const html = products.map(prod => `
    <a href="#prod-${prod.id}" class="card">
      ${cardImage(prod.image, prod.name)}
      <div class="card-body">
        <h3>${prod.name}</h3>
        <p>${prod.description}</p>
        <div class="card-price">${formatPrice(prod.price)}</div>
        <span class="card-arrow">Ver detalle →</span>
      </div>
    </a>
  `).join('');

  setContent(`<div class="cards-grid">${html}</div>`);
}

function renderProductDetail({ product, cat, sub, subsub }) {
  const crumbs = [{ label: 'Productos', href: '#productos' }];
  if (cat) crumbs.push({ label: cat.name, href: `#cat-${cat.id}` });
  if (sub) crumbs.push({ label: sub.name, href: `#sub-${sub.id}` });
  if (subsub) crumbs.push({ label: subsub.name, href: `#subsub-${subsub.id}` });
  crumbs.push({ label: product.name });
  setBreadcrumb(crumbs);
  setHeader('', '');

  const pathLabel = [cat?.name, sub?.name, subsub?.name].filter(Boolean).join(' › ');
  const waUrl = whatsAppUrl(product.name);

  setContent(`
    <button class="back-btn" onclick="history.back()">← Volver</button>
    <div class="product-detail">
      <div class="product-detail-image ${product.image ? '' : 'no-img'}">
        ${product.image
          ? `<img src="${product.image}" alt="${product.name}"
                  onerror="this.parentElement.classList.add('no-img'); this.remove()">`
          : '🏺'
        }
      </div>
      <div class="product-detail-info">
        ${pathLabel ? `<p class="category-path">${pathLabel}</p>` : ''}
        <h1>${product.name}</h1>
        <div class="product-detail-price">${formatPrice(product.price)}</div>
        <p class="product-detail-desc">${product.description}</p>
        <div class="product-detail-actions">
          <a href="${waUrl}" target="_blank" rel="noopener" class="btn btn-whatsapp">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Consultar por WhatsApp
          </a>
        </div>
      </div>
    </div>
  `);
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function cardImage(src, alt) {
  if (!src) {
    return `<div class="card-image no-img"><span class="img-icon">🏺</span></div>`;
  }
  return `
    <div class="card-image">
      <img src="${src}" alt="${alt}"
           onerror="this.parentElement.classList.add('no-img'); this.remove()">
    </div>
  `;
}

function formatPrice(n) {
  return '$' + n.toLocaleString('es-CL');
}

function whatsAppUrl(productName) {
  const phone = DATA.config.whatsapp;
  const msg = `Hola! Me interesa el producto ${productName}. ¿Está disponible?`;
  return `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
}

function setBreadcrumb(crumbs) {
  const el = document.getElementById('breadcrumb');
  if (!el) return;
  const parts = [{ label: 'Inicio', href: 'index.html' }, ...crumbs];
  el.innerHTML = parts.map((c, i) => {
    const isLast = i === parts.length - 1;
    const item = isLast
      ? `<span class="current">${c.label}</span>`
      : `<a href="${c.href || '#'}">${c.label}</a>`;
    return i < parts.length - 1 ? item + '<span class="sep">›</span>' : item;
  }).join('');
}

function setHeader(title, subtitle) {
  const el = document.getElementById('catalog-header');
  if (!el) return;
  el.innerHTML = title
    ? `<h1>${title}</h1>${subtitle ? `<p>${subtitle}</p>` : ''}`
    : '';
}

function setContent(html) {
  const el = document.getElementById('catalog-content');
  if (el) el.innerHTML = html;
}

init();
