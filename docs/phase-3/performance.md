# Optimización de Rendimiento y Carga — Plásticos JalMex

## 1. Objetivos de Rendimiento en Hosting Compartido

En entornos de hosting compartido tradicional donde los recursos de CPU y RAM son compartidos, la optimización de código y la reducción del consumo en base de datos son factores críticos.

---

## 2. Medidas de Optimización en el Backend (Laravel)

1. **Eliminación del Problema N+1 (Eager Loading):**
   Las consultas de productos en `PublicCatalogController` y `PublicCategoryController` cargan de manera anticipada sus relaciones indispensables:
   ```php
   Product::published()->with(['primaryImage', 'category', 'subcategory'])
   ```
   Esto reduce drásticamente el número de consultas SQL por página de más de 30 consultas a tan sólo 2 o 3 consultas optimizadas con índices.
2. **Paginación Inteligente:**
   Se utiliza `paginate(12)->withQueryString()`, evitando cargar cientos de productos a la memoria de PHP.
3. **Optimización de Assets WebP:**
   El servicio `ImageOptimizationService` almacena las imágenes en formato `.webp` con compresión del 85%, reduciendo el peso de cada foto entre un 60% y 80% comparado con archivos PNG o JPG tradicionales sin pérdida perceptible de calidad visual.

---

## 3. Medidas de Optimización en el Frontend (React + Vite)

1. **Code Splitting Automático:**
   Vite divide el código en fragmentos (*chunks*) bajo demanda. Un visitante que ingresa a la página de inicio sólo descarga el JavaScript indispensable para esa vista.
2. **Lazy Loading de Imágenes:**
   Todas las etiquetas `<img>` de las tarjetas de producto y carrusel de categorías incluyen el atributo nativo `loading="lazy"`. Las fotos solo se descargan conforme el usuario se desplaza por la página.
3. **Minificación y Gzip:**
   Los bundles de JavaScript y CSS generados por Vite están minificados y optimizados para compresión Gzip/Brotli por el servidor web Apache o Nginx.
