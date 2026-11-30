# Módulo y Vistas de Categorías (`/categorias/{slug}`) — Plásticos JalMex

## 1. Vistas Públicas de Categorías

La ruta `/categorias/{slug}` (`resources/js/Pages/Public/Catalog/Category.tsx`) agrupa todos los envases pertenecientes a una familia específica del catálogo, incluyendo sus subcategorías.

---

## 2. Características de la Vista de Categoría

1. **Banner Descriptivo de Familia:**
   - Nombre oficial de la categoría.
   - Párrafo explicativo de aplicaciones recomendadas (ej. para cosmética, farmacia, bebidas).
   - Botón directo para volver al catálogo general.
2. **Píldoras de Subfamilias:**
   - Si la categoría cuenta con subcategorías activas en el panel administrativo (ej. *Botellas PET Cristal*, *Botellas PEAD Industriales*), se despliegan como botones de filtro rápido en la cabecera.
   - Permite al usuario conmutar entre ver todos los envases de la familia o aislar una subfamilia particular.
3. **Manejo de Estados Vacíos:**
   - Si una categoría recién creada aún no contiene modelos publicados, la pantalla muestra una ilustración amigable informando que el equipo técnico está cargando nuevas fichas.
4. **Protección de Categorías Inactivas:**
   - Las categorías con `is_active = false` devuelven un error **HTTP 404**, impidiendo el acceso a familias descontinuadas o privadas.
