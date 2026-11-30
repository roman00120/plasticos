# Auditoría de Rendimiento y Optimización
## Catálogo Digital Plásticos JalMex — Fase 5

---

## 1. Rendimiento del Backend (PHP / Laravel 11)

### 1.1 Prevención de Consultas N+1 y Eager Loading
- **Página de Inicio (`HomeController`):**
  - Carga de productos destacados mediante `with(['primaryImage', 'category'])`.
  - Conteo de productos por categoría mediante `withCount(['products' => fn($q) => $q->published()])`.
  - Número total de queries en carga inicial: **3 queries** (1 para categorías, 1 para productos destacados, 1 para imágenes principales).
- **Catálogo Digital (`PublicCatalogController`):**
  - Eager loading explícito de `primaryImage`, `category` y `subcategory`.
  - Paginación obligatoria a 12 elementos por página (`paginate(12)`).
  - Cero consultas en bucle durante la iteración en las tarjetas de React.

### 1.2 Índices de Base de Datos para Consultas Frecuentes
- `categories`:
  - `INDEX (is_active, order)`: Optimiza el menú superior y la tira horizontal de 10 categorías.
  - `INDEX (parent_id)`: Optimiza la búsqueda de subcategorías.
- `products`:
  - `INDEX (is_active, is_featured, order)`: Optimiza la sección de productos destacados.
  - `INDEX (category_id)`: Acelera el filtrado por familia.
  - `INDEX (subcategory_id)`: Acelera el filtrado por subcategoría.
  - `UNIQUE (sku)` y `UNIQUE (slug)`: Consultas indexadas instantáneas O(1).
- `product_images`:
  - `INDEX (product_id, is_primary)`: Acceso instantáneo a la fotografía de portada.
  - `INDEX (product_id, order)`: Carga ordenada de la galería técnica.

### 1.3 Caché de Configuración para Producción
Durante el despliegue en producción, se deben compilar las cachés de Laravel para suprimir el procesamiento dinámico de archivos en cada petición:
```bash
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

---

## 2. Rendimiento del Frontend (React 18 + Vite)

### 2.1 Compilación y Tamaño de Bundles
- **Resultado de compilación:**
  - Archivo JavaScript principal (`app.js`): ~376 kB (125 kB comprimido con gzip).
  - Archivo de estilos CSS (`app.css`): ~65 kB (11 kB comprimido con gzip).
  - Code Splitting automático por vistas de Inertia (cada página carga únicamente su propio fragmento de 1 a 10 kB).
  - Tiempo de compilación en frío: **34 - 36 segundos**.

### 2.2 Optimización de Assets y Fuentes
- **Lucide React:** Importación granular de iconos individuales (árbol sacudido por esbuild), evitando la inclusión de la librería completa.
- **Tipografías:** Fuentes web estándar y del sistema (`Plus Jakarta Sans`, `Inter`, `system-ui`) para carga inmediata sin bloqueo de renderizado (FOUC).

---

## 3. Optimización de Imágenes y Almacenamiento

### 3.1 Pipeline de Compresión WebP
- Implementado en `ImageOptimizationService.php`.
- Convierte automáticamente archivos JPEG/PNG subidos a formato WebP con calidad 82% cuando la extensión PHP `gd` con soporte WebP está activa.
- Ahorro de ancho de banda promedio: **60% a 75%** comparado con imágenes PNG/JPEG tradicionales.
- Tolerancia a fallos: Si GD no tiene soporte WebP en un hosting compartido austero, el servicio realiza fallback automático almacenando la imagen original sin romper la experiencia del usuario.

### 3.2 Caché de Navegador en Apache (`public/.htaccess`)
Se incorporaron reglas `mod_expires` y `mod_headers` para almacenamiento en caché local de los visitantes:
- Imágenes (`.webp`, `.jpg`, `.png`, `.ico`): Caché de 1 año (`max-age=31536000`).
- Estilos y Scripts (`.css`, `.js`): Caché de 1 mes (`max-age=2592000`).
