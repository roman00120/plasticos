# Documento de Requerimientos del Sistema (SRS)
## Proyecto: Catálogo Digital Plásticos JalMex
**Fase:** Fase 1 — Análisis, Arquitectura y Diseño UX/UI  
**Versión:** 1.0  
**Fecha:** Noviembre 2026  
**Rol:** Arquitectura de Software & Diseño UX/UI

---

## 1. Introducción y Propósito

El presente documento define formalmente los requerimientos funcionales y no funcionales para el desarrollo del **Catálogo Digital de Plásticos JalMex**, empresa especializada en la distribución y comercialización de envases, contenedores y artículos de plástico de grado alimentario, farmacéutico, industrial y comercial.

El catálogo digital fungirá como el principal escaparate comercial de la empresa en internet. Su propósito central es **presentar la gama completa de productos con alto detalle técnico y visual para incentivar la prospección comercial directa vía WhatsApp**, optimizando la captura de prospectos calificados (B2B y B2C) sin intermediar transacciones monetarias en línea.

---

## 2. Reglas de Negocio Estrictas (Business Constraints)

Para garantizar la alineación comercial y operativa de Plásticos JalMex, el sistema se regirá bajo las siguientes directrices obligatorias:

1. **Catálogo Informativo, No Transaccional (No E-Commerce):**
   - **RN-01 (Sin Precios Públicos):** Bajo ninguna circunstancia el frontend mostrará precios de venta, costos por millar o cotizaciones automáticas. Las cotizaciones se gestionan de manera personalizada según volumen, material y destino vía WhatsApp.
   - **RN-02 (Sin Stock ni Disponibilidad Pública):** No se expondrán existencias en almacén ni etiquetas de "Agotado / Disponible".
   - **RN-03 (Prohibición de Carrito y Checkout):** El sistema no contará con cesta de compras, pasarela de cobro, checkout, creación de cuentas para compradores, órdenes de compra ni integración de paqueterías.
2. **Generación de Prospectos vía WhatsApp:**
   - **RN-04 (Llamado a la Acción Predeterminado):** Cada producto incluirá un botón principal de "Cotizar por WhatsApp" o "Consultar por WhatsApp".
   - **RN-05 (Mensaje Parametrizado):** El enlace detonado al presionar WhatsApp generará automáticamente un mensaje con formato predeterminado, incluyendo el **Nombre del Producto**, su **Código Único (SKU/Ref)** y el enlace directo a la ficha técnica para trazabilidad inmediata por parte del asesor de ventas.
3. **Gestión Autónoma:**
   - **RN-06 (Control Total por el Administrador):** El propietario o encargado dispondrá de un panel administrativo protegido para crear, modificar, pausar productos y cambiar el número de atención de WhatsApp sin requerir asistencia técnica externa.

---

## 3. Delimitación del Alcance (Scope)

### 3.1. Dentro del Alcance (In Scope)
- Catálogo público responsivo (móvil, tablet y escritorio).
- Buscador reactivo de productos por nombre, código o características.
- Filtro y navegación por categorías y subcategorías.
- Ficha detallada de producto con galería de fotos, descripción, ficha técnica (capacidad, boca/rosca, material, color, medidas) y botón de consulta a WhatsApp.
- Botón de consulta general y flotante para WhatsApp en todo el sitio.
- Compartir producto en redes/WhatsApp con metadata OpenGraph (tarjeta con vista previa de imagen y título al pegar enlace en WhatsApp).
- Panel de administración seguro con login, dashboard de métricas básicas (totales de catálogo), gestión CRUD de categorías, gestión CRUD de productos con carga múltiple de imágenes y configuración de parámetros globales (teléfono WhatsApp, horarios, teléfono fijo, correos).
- Compatibilidad nativa para hosting compartido basado en cPanel/Plesk/Apache/PHP/MySQL.

### 3.2. Fuera del Alcance (Out of Scope - Excluido Explícitamente)
- Carrito de compras, sistema de pedidos y checkout.
- Pasarelas de pago (Stripe, PayPal, MercadoPago, etc.).
- Cálculo automatizado de envíos y rastreo de paqueterías.
- Registro o perfiles de clientes públicos.
- Cotizadores automáticos con algoritmos de descuento por volumen en frontend.
- Microservicios, contenedores Docker en producción o bases de datos no relacionales.

---

## 4. Requerimientos Funcionales (RF)

### 4.1. Módulo Público (Catálogo y Prospección)

| ID | Requerimiento | Descripción | Prioridad |
|---|---|---|---|
| **RF-01** | **Página de Inicio Comercial** | La página principal debe mostrar: Topbar con datos de contacto, Header con logo y buscador, Banner promocional (Hero) con propuesta de valor, accesos rápidos a Categorías Principales, Carrusel/Grid de Productos Destacados, sección de Ventajas Competitivas (mayoreo, calidad, cobertura nacional) e información corporativa con llamada a la acción. | Alta |
| **RF-02** | **Buscador en Tiempo Real** | Barra de búsqueda persistente que permita localizar productos al escribir términos coincidentes en el nombre, código (SKU) o descripción. | Alta |
| **RF-03** | **Exploración por Categorías** | Navegación intuitiva por categorías (ej. Envases Industriales, Botellas Cosméticas, Tapas y Dosificadores, Cubetas, Galones). Al seleccionar una categoría, se filtran los productos dinámicamente. | Alta |
| **RF-04** | **Listado de Catálogo (Grid)** | Vista en cuadrícula de productos con fotografía principal, nombre comercial, código de producto, categoría asociada y botón directo "Consultar WhatsApp". | Alta |
| **RF-05** | **Filtros Adicionales de Catálogo** | Capacidad de filtrar la vista de catálogo por categoría, material (PET, PEAD/HDPE, PP, etc.) o presentación, además de ordenar alfabéticamente o por destacados. | Media |
| **RF-06** | **Ficha Detallada de Producto** | Vista dedicada con URL amigable (`/producto/{slug}`) que despliegue: nombre completo, código, descripción comercial, tabla de especificaciones técnicas (capacidad, material, color, corona/rosca, altura, diámetro, peso aproximado), galería de imágenes en alta resolución con zoom o visualizador, y botón principal de contacto. | Alta |
| **RF-07** | **Galería de Imágenes del Producto** | Selector interactivo de miniaturas que actualice la imagen principal en pantalla, con soporte táctil (swipe) para dispositivos móviles. | Alta |
| **RF-08** | **Generador de Enlace WhatsApp para Producto** | Al hacer clic en "Cotizar por WhatsApp", abrirá la app nativa o WhatsApp Web hacia el número comercial configurado con el texto prellenado:  <br>`"Hola Plásticos JalMex, me interesa cotizar el producto: {Nombre_Producto} (Código: {Código_SKU}). Enlace: {URL_Producto}"` | Crítica |
| **RF-09** | **Botón Flotante Global de WhatsApp** | Icono fijo accesible en la esquina inferior derecha de todas las pantallas para consultas generales rápidas:  <br>`"Hola Plásticos JalMex, me gustaría recibir asesoría sobre su catálogo de envases y plásticos."` | Alta |
| **RF-10** | **Productos Relacionados** | En la ficha técnica, mostrar una tira con 3 a 4 productos de la misma categoría para fomentar la retención y exploración. | Media |
| **RF-11** | **Optimización OpenGraph (Social Sharing)** | Generación dinámica de etiquetas `<meta property="og:...">` para que, cuando el usuario o asesor comparta el link del producto por WhatsApp o redes, se renderice la imagen oficial, título y resumen del envase. | Alta |
| **RF-12** | **Página de Contacto y Ubicación** | Sección informativa con formulario de contacto por correo (opcional), mapa interactivo o estático de ubicación física, horarios de atención, teléfonos fijos y WhatsApp corporativo. | Media |

---

### 4.2. Módulo de Administración (Backoffice)

| ID | Requerimiento | Descripción | Prioridad |
|---|---|---|---|
| **RF-13** | **Autenticación Administrativa Segura** | Acceso exclusivo para administradores mediante correo y contraseña, con protección contra fuerza bruta (rate limiting), hashing Bcrypt/Argon2 y expiración de sesiones. | Crítica |
| **RF-14** | **Dashboard de Control** | Panel de inicio con métricas de síntesis: total de productos activos, total de categorías creadas, productos destacados y accesos directos de creación. | Media |
| **RF-15** | **Gestión de Categorías (CRUD)** | Crear, listar, editar y deshabilitar categorías con: Nombre, Slug automático, Descripción opcional, Imagen representativa y Orden de visualización. | Alta |
| **RF-16** | **Gestión de Productos (CRUD)** | Crear, listar, editar y eliminar/pausar productos con los campos: Nombre, Código único (SKU), Categoría, Descripción comercial, Indicador de producto destacado (booleano), Estado (Publicado/Borrador) y Orden. | Crítica |
| **RF-17** | **Gestión de Atributos Técnicos** | Capacidad de asignar atributos pares clave-valor a cada producto (ej. Capacidad: 1 Litro; Boca: R-28/410; Material: Polietileno de Alta Densidad PEAD; Color: Blanco / Natural; Altura: 245 mm). | Alta |
| **RF-18** | **Gestión de Galería Fotográfica** | Carga múltiple de fotografías por producto, designación de imagen de portada (thumbnail principal), eliminación de fotos individuales y ordenamiento de visualización. Conversión/optimización en servidor para rendimiento web. | Alta |
| **RF-19** | **Configuración Global del Negocio (Settings)** | Formulario administrativo para definir y actualizar: Número telefónico de WhatsApp receptor, Prefijo internacional, Mensaje plantilla de WhatsApp, Teléfono de oficina, Correo electrónico de contacto, Dirección física y Enlaces a redes sociales. | Alta |
| **RF-20** | **Cierre de Sesión Seguro** | Invalidación de sesión y regeneración de token CSRF al salir del panel. | Alta |

---

## 5. Requerimientos No Funcionales (RNF)

### 5.1. Rendimiento y Eficiencia
- **RNF-01 (Velocidad de Carga):** Tiempo de respuesta inicial (TTFB) menor a 600 ms en hosting compartido. Primer despliegue de contenido (FCP) menor a 1.5 segundos.
- **RNF-02 (Optimización de Assets):** El bundle JavaScript y CSS compilado por Vite debe estar minificado y dividido en chunks para evitar bloqueos del hilo principal.
- **RNF-03 (Imágenes Ligeras):** Almacenamiento y procesamiento de imágenes con redimensionamiento para catálogo (versiones optimizadas en WebP/JPEG) evitando descargas de archivos pesados que saturen el ancho de banda del hosting.

### 5.2. Compatibilidad con Infraestructura de Hosting Compartido
- **RNF-04 (Compatibilidad PHP/MySQL):** El sistema debe ejecutarse sobre PHP 8.2+ estándar y MySQL 5.7+ / MariaDB 10.3+, sin requerir extensiones exóticas o librerías no disponibles en cPanel.
- **RNF-05 (Cero Dependencia de Daemons Node.js):** El entorno de producción no ejecutará un servidor Node.js en vivo. Los componentes React e Inertia se compilarán en tiempo de desarrollo o pre-despliegue (`npm run build`) para generar activos estáticos consumidos por Laravel.
- **RNF-06 (Almacenamiento Local de Archivos):** Uso del driver de almacenamiento local `public_disk` de Laravel mediante el enlace simbólico `storage` estándar, sin obligar al cliente a contratar AWS S3 u otros almacenamientos de pago mensual.

### 5.3. Usabilidad, Accesibilidad y Diseño (UX/UI)
- **RNF-07 (Responsividad Total):** Experiencia fluida e interactiva en teléfonos inteligentes (360px+), tablets (768px+) y monitores de alta resolución (1920px+).
- **RNF-08 (Paleta de Marca e Identidad):** Uso estricto de la identidad de Plásticos JalMex: verde corporativo industrial como color primario, acentos en rojo para llamados de atención clave, sobre fondos predominantemente blancos y neutros limpios.
- **RNF-09 (Accesibilidad WCAG 2.1 Nivel AA):** Contrastes legibles en textos sobre fondos de color, tipografía sans-serif de alta legibilidad (ej. Inter / Plus Jakarta Sans) y estados focales evidentes.

### 5.4. Seguridad
- **RNF-10 (Protección CSRF y XSS):** Todas las solicitudes de mutación en Laravel e Inertia estarán protegidas contra CSRF mediante tokens automáticos y sanitización de salida contra XSS.
- **RNF-11 (Seguridad en Subida de Archivos):** Validación estricta de extensiones MIME (`image/jpeg`, `image/png`, `image/webp`), peso máximo por imagen (ej. 4 MB) y eliminación de metadatos EXIF.
- **RNF-12 (Control de Acceso Basado en Roles):** Middleware de Laravel que restrinja todas las rutas `/admin/*` únicamente a usuarios autenticados con rol administrativo.

---

## 6. Criterios de Aceptación de Requerimientos

1. El catálogo no presenta en ninguna vista precios, botones de compra o carritos.
2. Cada ficha de producto permite enviar un mensaje de WhatsApp directo con el SKU y nombre inyectados.
3. El administrador puede dar de alta un producto nuevo con fotografía y atributos en menos de 2 minutos.
4. El sistema se ejecuta íntegramente como una aplicación unificada en un solo dominio o subdominio sobre hosting compartido estándar.
