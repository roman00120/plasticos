# Optimización para Motores de Búsqueda (SEO) — Plásticos JalMex

## 1. Arquitectura de SEO Implementada

El sitio público de Plásticos JalMex cuenta con una estrategia de SEO técnico diseñada para posicionar términos clave de la industria (ej. *"botellas PET Guadalajara"*, *"bombas dosificadoras mayoreo México"*, *"tarros cosméticos mayoreo"*, *"goteros ámbar"*):

---

## 2. Metadatos Dinámicos por Página (`<Head>`)

El componente `PublicLayout.tsx` administra las etiquetas del `<head>` de forma dinámica a través de la propiedad tipada `seo`:

- **Título de Página (`<title>`):** Estructurado con el nombre del modelo, código SKU y la marca (ej. `Botella PET 250 ml Boca R-28 (Cód. BOT-250-R28) — Plásticos JalMex`).
- **Meta Descripción (`meta[name="description"]`):** Extraída de la descripción corta del producto o descripción de la categoría, optimizada a menos de 160 caracteres.
- **Canonical URL (`link[rel="canonical"]`):** Evita la penalización por contenido duplicado generado por parámetros de filtrado.
- **Open Graph Protocol (`og:title`, `og:description`, `og:image`):** Permite que al compartir un enlace de producto en WhatsApp o redes sociales, se renderice una vista previa atractiva con la fotografía real del envase y su descripción.
- **Meta Robots:** Configurado en `index, follow` para el catálogo público y excluido para `/admin/`.

---

## 3. Mapa de Sitio XML Dinámico (`/sitemap.xml`)

El endpoint `/sitemap.xml` es generado dinámicamente por `SitemapController`:
- **Páginas Estáticas:** `/`, `/catalogo`, `/nosotros`, `/contacto`.
- **Categorías Dinámicas:** Cada categoría activa con su URL `/categorias/{slug}`, fecha de actualización `lastmod` y prioridad `0.8`.
- **Productos Dinámicos:** Cada envase publicado con su URL `/producto/{slug}`, fecha de última modificación y prioridad `0.9`.

---

## 4. Archivo de Control de Rastreo (`/robots.txt`)

El archivo `/robots.txt` expone las directivas de indexación:
```
User-agent: *
Disallow: /admin/
Disallow: /admin
Allow: /

Sitemap: https://plasticosjalmex.com/sitemap.xml
```
Garantiza que los rastreadores de Google y Bing indexen el catálogo público mientras se les restringe el acceso a la zona privada de gestión.
