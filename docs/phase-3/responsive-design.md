# Diseño Adaptativo y Mobile-First — Plásticos JalMex

## 1. Estrategia Mobile-First

Más del 70% de las consultas comerciales y contactos por WhatsApp se originan desde teléfonos móviles. Por ello, la arquitectura visual del sitio público fue diseñada bajo una filosofía estrictamente **Mobile-First**:

---

## 2. Puntos de Quiebre (Breakpoints) y Adaptabilidad

El sitio utiliza los breakpoints estandarizados de Tailwind CSS:
- **Móvil (< 640px):**
  - Encabezado simplificado con botón hamburguesa accesible con el pulgar.
  - Buscador integrado y visible en la cabecera.
  - Tarjetas de producto en columna individual o doble columna compacta con espaciado optimizado.
  - Botón flotante de WhatsApp en la esquina inferior derecha con llamada de atención visual permanente.
  - Filtros de catálogo accesibles mediante botón deslizante.
- **Tablet (640px - 1024px):**
  - Cuadrículas a 2 y 3 columnas para productos.
  - Barra de beneficios comerciales en dos filas de 2 elementos.
  - Ficha de producto en disposición vertical fluida.
- **Escritorio (> 1024px):**
  - Barra superior de tres mensajes corporativos desplegada.
  - Barra de categorías horizontal completa con dropdown.
  - Sidebar izquierdo persistente para filtrado de catálogo.
  - Cuadrículas de 4 columnas para productos y 10 columnas para el carrusel de categorías principales.
  - Ficha de producto dividida en 2 columnas maestras (Galería 50% / Datos y CTA 50%).

---

## 3. Prevención de Desbordamiento Horizontal

- Todos los contenedores maestros implementan `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`.
- Se aplicó `overflow-x-hidden` en elementos con gradientes decorativos y fondos complejos.
- Los textos largos en nombres de categoría o rutas emplean `truncate` y `line-clamp-2` para mantener la estética uniforme sin deformar las tarjetas.
