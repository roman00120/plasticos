# Estructura del Sitio Público y Navegación — Plásticos JalMex

## 1. Identidad Visual y Reproducción de la Referencia

La interfaz del sitio público reproduce fielmente la distribución, proporciones y jerarquía visual de la imagen de referencia oficial:
- **Verde Institucional JalMex:** `#0D7A3E` (barra superior, acentos primarios, llamadas a la acción).
- **Rojo Corporativo:** `#D32F2F` (botón de búsqueda, botón "Todas las categorías", llamadas destacadas).
- **Verde WhatsApp:** `#25D366` (botones de cotización y chat directo).
- **Tipografía:** *Plus Jakarta Sans* con respaldo en *Inter*, proporcionando alta legibilidad en pantallas retina y móviles.

---

## 2. Anatomía de la Página Principal (`/`)

1. **Barra Superior Informativa:**
   - Envíos a toda la República Mexicana (icono de camión).
   - Calidad y seguridad en cada envase (icono de escudo certificado).
   - Atención comercial personalizada (icono de soporte).
   - Enlace directo a WhatsApp con el número configurado dinámicamente desde el panel administrativo.
2. **Encabezado Corporativo (`PublicHeader.tsx`):**
   - Logotipo oficial de Plásticos JalMex con isotipo estilizado "PJ".
   - Buscador central de envases con botón de búsqueda rojo.
   - Enlace telefónico a ventas y acceso al panel administrativo (`/admin/login`).
   - Barra horizontal de categorías: botón "Todas las categorías" con menú desplegable, enlaces directos a las familias más populares, y enlaces a "Nosotros" y "Contacto".
3. **Banner Principal Hero (`HeroBanner.tsx`):**
   - Título de impacto: *"Envases plásticos para la vida diaria"*.
   - Mensaje de mercado: Venta de mayoreo y medio mayoreo para farmacéutica, cosmética y alimentos.
   - Botón rojo *"Ver Catálogo Completo"* y botón verde *"Solicitar Cotización"*.
   - Representación gráfica de envases plásticos multicategoría.
4. **Carrusel / Grilla de Categorías:**
   - Despliegue de las 10 categorías principales con iconos, nombre y contador de modelos disponibles.
5. **Barra de Beneficios Comerciales:**
   - *Amplio catálogo:* Más de 1,000 modelos disponibles.
   - *Disponibilidad y surtido:* Para pequeños y grandes volúmenes.
   - *Envíos nacionales:* Cobertura a todo México.
   - *Asesoría especializada:* Soporte en selección de roscas y envases.
6. **Sección de Productos Destacados:**
   - Cuadrícula con los envases prioritarios de línea, con fotos, códigos SKU, terminación de cuello y botón directo de cotización por WhatsApp.
7. **Llamado a la Acción (CTA) Comercial:**
   - Bloque contrastante con botón prominente para iniciar chat de WhatsApp con un asesor.
8. **Pie de Página Institucional (`PublicFooter.tsx`):**
   - Datos corporativos, enlaces de navegación, horarios de atención, teléfonos y el aviso comercial obligatorio de catálogo informativo (cero transacciones financieras en línea).
