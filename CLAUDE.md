# CVZ — Hogar Dulce Hogar
## Contexto del Proyecto

Sitio web para emprendimiento artesanal de decoración con técnica decoupage.

- **Marca:** CVZ — Producto Artesanal
- **Slogan:** Hogar Dulce Hogar
- **Rubro:** Decoración artesanal con decoupage (platos, posa vasos, decoración de pared)
- **Instagram:** @CVZ.HogarDulceHogar
- **WhatsApp:** +56937155524
- **Idioma:** Español
- **Estado:** Prototipo — hosting por definir

---

## Stack Técnico

- HTML + CSS + JavaScript vanilla (sin frameworks)
- JSON como fuente de datos de productos (`data/data.json`)
- Sin backend — sitio estático
- Compatible con Netlify, Vercel, GitHub Pages o cPanel

---

## Estructura de Archivos

```
CVZ/
├── index.html          # Home
├── productos.html      # Catálogo de productos
├── css/styles.css      # Estilos globales
├── js/
│   ├── index.js        # Lógica del home
│   └── productos.js    # Lógica del catálogo (routing, navegación jerárquica)
├── data/data.json      # Fuente de datos de productos (IDs jerárquicos)
└── images/             # Imágenes de productos y logo
```

---

## Diseño Visual

- **Estilo:** Hogar, artesanal, elegante
- **Paleta:** Crema (#F5F0E8), rosa pálido (#F0D5C8), verde sage (#A8B89A), dorado (#C9A96E)
- **Tipografía:** Playfair Display (títulos) + Lato (cuerpo)
- **Tono:** Profesional pero cercano, artesanal de calidad

---

## Estructura de Páginas

### Home (index.html)
- Logo CVZ + slogan
- Cards de categorías (renderizadas dinámicamente desde data.json)
- Sección "Quiénes Somos"
- Links a Instagram y WhatsApp

### Productos (productos.html)
- Navegación jerárquica por hash: `#cat-{id}` → `#sub-{id}` → `#subsub-{id}` → `#prod-{id}`
- Breadcrumb dinámico
- Botón WhatsApp con mensaje pre-armado: "Hola! Me interesa el producto [nombre]. ¿Está disponible?"

---

## Sistema de IDs (data.json)

IDs jerárquicos concatenados:
- `01` = Categoría (ej: Platos)
- `0101` = Subcategoría (ej: Platos > Cuadrado)
- `010101` = Sub-subcategoría (ej: Platos > Cuadrado > Pequeño)
- `010101_001` = Producto individual

Para modificar productos: indicar ID + acción (agregar / borrar / reemplazar imagen, nombre, descripción, precio).

---

## Categorías y Precios

### 01 — Platos
| ID | Subcategoría | Tamaño | Precio CLP |
|---|---|---|---|
| 010101 | Cuadrado | Pequeño | $5.000 |
| 010102 | Cuadrado | Mediano | $13.000 |
| 010103 | Cuadrado | Grande | $17.000 |
| 010201 | Redondo | Pequeño | $5.000 |
| 010202 | Redondo | Mediano | $13.000 |
| 010203 | Redondo | Grande | $17.000 |
| 010301 | Rectangular | Pequeño | $5.000 |
| 010302 | Rectangular | Mediano | $13.000 |
| 010303 | Rectangular | Grande | $17.000 |

### 02 — Pared
| ID | Subcategoría | Tamaño | Precio CLP |
|---|---|---|---|
| 020101 | Platos Redondos | Pequeño | $7.000 |
| 020102 | Platos Cuadrados | Pequeño | $7.000 |

### 03 — Posa Vasos
| ID | Descripción | Precio CLP |
|---|---|---|
| 03 | Sin subcategorías | $5.000 |

---

## Imágenes Disponibles

| Archivo | Producto |
|---|---|
| `logo.png` | Logo CVZ |
| `Plato_cuadrado_pequeño_1.png` | Plato cuadrado pequeño — pájaro/magnolia |
| `plato_cuadrado_mediano_1.png` | Plato cuadrado mediano — limones |
| `plato_cuadrado_mediano_2.png` | Plato cuadrado mediano — flores blancas |
| `plato_cuadrado_grande_1.png` | Plato cuadrado grande — azul geométrico |
| `Posa_vasos_vango_1.png` | Posa vasos — Van Gogh |

---

## Flujo de Compra

Usuario navega: Home → Categoría → Subcategoría → Producto → Botón WhatsApp

El botón abre `wa.me/56937155524` con mensaje pre-armado.

## Desarrollo Local

Abrir con Live Server en VS Code (no funciona abriendo index.html directo por restricciones de fetch con file://).
