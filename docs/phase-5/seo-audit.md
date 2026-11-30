# Auditoría de SEO y Metadatos
## Catálogo Digital Plásticos JalMex — Fase 5

---

## 1. Verificación de Metadatos y Estructura Semántica

### 1.1 Títulos y Descripciones Dinámicas
- **Página de Inicio (`/`):**
  - `<title>`: `Plásticos JalMex — Envases plásticos para la vida diaria`
  - Meta Description: `Soluciones integrales de empaque y envases plásticos para las industrias farmacéutica, cosmética, alimentaria y química en México. Cotiza directo por WhatsApp.`
- **Catálogo General (`/catalogo`):**
  - `<title>`: `Catálogo de Envases Plásticos — Plásticos JalMex`
  - Meta Description: `Explore nuestro catálogo de botellas, tapas, bombas dosificadoras, atomizadores, tarros cosméticos y goteros. Cotizaciones directas.`
- **Fichas de Categorías (`/categorias/{slug}`):**
  - `<title>`: `{Nombre Categoría} — Envases Plásticos JalMex`
  - Meta Description: Dinámica basada en la descripción oficial de la categoría.
- **Fichas de Productos (`/producto/{slug}`):**
  - `<title>`: `{Nombre Producto} (Cód. {SKU}) — Plásticos JalMex`
  - Meta Description: `Ficha técnica de {Nombre}. Material: {Material}, Boca: {Boca}. Consulta cotización y existencias por WhatsApp con Plásticos JalMex.`

---

## 2. Archivo `robots.txt`

Implementado de forma dinámica en `App\Http\Controllers\Public\SitemapController::robots()`:

```text
User-agent: *
Disallow: /admin/
Disallow: /admin
Disallow: /login
Disallow: /register
Disallow: /forgot-password
Disallow: /reset-password

Sitemap: https://plasticosjalmex.com/sitemap.xml
```

**Resultado verificado:**
- Bloquea completamente la indexación del panel administrativo y de las pantallas de autenticación.
- Facilita el descubrimiento del sitemap oficial para Googlebot, Bingbot y otros rastreadores.

---

## 3. Mapa del Sitio XML (`sitemap.xml`)

Implementado de forma dinámica en `App\Http\Controllers\Public\SitemapController::sitemap()`:

**Reglas de Inclusión Estrictas:**
- **Páginas Estáticas:**
  - `/` (Prioridad: 1.0, Cambio: daily)
  - `/catalogo` (Prioridad: 0.9, Cambio: daily)
  - `/nosotros` (Prioridad: 0.5, Cambio: monthly)
  - `/contacto` (Prioridad: 0.6, Cambio: monthly)
- **Categorías Públicas:**
  - Únicamente categorías con `is_active = true` (Prioridad: 0.8).
- **Productos Públicos:**
  - Únicamente productos con `is_active = true` (Publicados). **Los productos en borrador están estrictamente excluidos** (Prioridad: 0.7).

---

## 4. Reglas Comerciales en SEO y Datos Estructurados

- **Cero Precios Públicos:** No se incluyen microformatos ni JSON-LD de tipo `Offer` con precio ni moneda (`price`, `priceCurrency`), respetando rigurosamente la regla comercial de cotización privada.
- **Cero Disponibilidad Numérica:** No se expone `itemAvailability` numérico.
- **Open Graph y Twitter Cards:**
  - `og:type = website`
  - `og:site_name = Plásticos JalMex`
  - `og:image = URL de la imagen principal del envase`
