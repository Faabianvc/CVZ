async function init() {
  try {
    const res = await fetch('data/data.json');
    const data = await res.json();
    renderCategories(data);
  } catch {
    document.getElementById('home-categories').innerHTML =
      '<p style="color:var(--text-light);text-align:center">No se pudieron cargar las colecciones.</p>';
  }
}

function renderCategories(data) {
  const container = document.getElementById('home-categories');
  if (!container) return;

  container.innerHTML = data.categories.map(cat => `
    <a href="productos.html#cat-${cat.id}" class="card">
      <div class="card-image ${cat.image ? '' : 'no-img'}">
        ${cat.image
          ? `<img src="${cat.image}" alt="${cat.name}"
                  onerror="this.parentElement.classList.add('no-img'); this.remove()">`
          : '<span class="img-icon">🏺</span>'
        }
      </div>
      <div class="card-body">
        <h3>${cat.name}</h3>
        <p>${cat.description}</p>
        <span class="card-arrow">Ver colección →</span>
      </div>
    </a>
  `).join('');
}

init();
