# Hoja de Ruta Oficial del Proyecto (5 Fases)
## Proyecto: Catálogo Digital Plásticos JalMex
**Fase:** Fase 1 — Análisis, Arquitectura, Diseño UX/UI y Planificación Técnica  
**Versión:** 1.0  
**Fecha:** Noviembre 2026

---

## 1. Visión General del Plan de Trabajo

El desarrollo del **Catálogo Digital de Plásticos JalMex** se estructura en un ciclo de vida estrictamente secuencial de **cinco fases**, diseñado para garantizar la estabilidad técnica, la fidelidad visual a la imagen corporativa oficial y la compatibilidad con hosting compartido convencional.

```
┌────────────────────────────────────────────────────────────────────────┐
│                      HOJA DE RUTA EN 5 FASES                           │
├──────────────┬──────────────┬──────────────┬─────────────┬─────────────┤
│    FASE 1    │    FASE 2    │    FASE 3    │   FASE 4    │   FASE 5    │
│  Análisis,   │  Desarrollo  │  Desarrollo  │ Integración │  Pruebas &  │
│ Arquitectura │  del Panel   │ del Catálogo │  WhatsApp   │ Despliegue  │
│  & Diseño    │    /admin    │   Público    │   Directo   │ en Hosting  │
├──────────────┼──────────────┼──────────────┼─────────────┼─────────────┤
│ [EN PROCESO] │  [BLOQUEADA] │  [BLOQUEADA] │ [BLOQUEADA] │ [BLOQUEADA] │
└──────────────┴──────────────┴──────────────┴─────────────┴─────────────┘
```

> [!IMPORTANT]
> **Regla de Ejecución Inviolable:**
> Ninguna fase posterior puede iniciarse sin la aprobación formal y expresa del propietario al finalizar la fase previa.

---

## 2. Desglose Detallado de Fases

### FASE 1 — Análisis, Arquitectura y Diseño UX/UI (Fase Actual)
- **Objetivo:** Establecer los cimientos técnicos, conceptuales, de base de datos y de diseño visual sin implementar código de producción final.
- **Entregables:**
  - Especificación de requerimientos (`requirements.md`).
  - Arquitectura técnica monolítica y desacoplamiento (`architecture.md`).
  - Estructura de proyecto y tipos TypeScript (`project-structure.md`).
  - Modelo entidad-relación relacional normalizado (`database-design.md`).
  - Guía integral de despliegue en hosting compartido (`deployment.md`).
  - Sistema de diseño y especificación UX/UI (`ux-ui.md`).
  - Análisis detallado de la imagen de referencia oficial (`visual-reference.md`).
  - Sistema de roles, permisos y auditoría RBAC (`roles-permissions.md`).
  - Mapa de navegación e inventario de pantallas (`navigation-map.md`).
  - Prototipo interactivo navegable (`prototype.html`).
- **Criterio de Cierre:** Documentación técnica completa y aprobación expresa del cliente para arrancar la Fase 2.

---

### FASE 2 — Desarrollo del Panel Administrativo (`/admin`)
- **Objetivo:** Construir el motor de gestión de catálogo, usuarios y configuraciones para que el propietario tenga control total de su negocio.
- **Alcance Técnico:**
  - Inicialización formal del proyecto Laravel con Inertia.js, React, TypeScript y Tailwind CSS.
  - Implementación de migraciones de base de datos y seeders iniciales.
  - Módulo de autenticación segura (`/admin/login`) con control contra ataques de fuerza bruta.
  - Layout administrativo independiente (`AdminLayout.tsx`) con menú lateral responsivo.
  - Módulo de Usuarios (`/admin/users`), Roles y Permisos con salvaguarda del último Superadministrador.
  - CRUD de Categorías y Subcategorías (`/admin/categories`).
  - CRUD de Productos (`/admin/products`) con tabla de especificaciones técnicas dinámicas.
  - Sistema de subida, compresión WebP, reordenamiento y eliminación de imágenes de galería.
  - Módulo de Configuración Comercial (`/admin/settings`) para el número de WhatsApp comercial.
  - Módulo de Auditoría (`/admin/activity`) con registro de actividad administrativa.
- **Criterio de Cierre:** El propietario puede iniciar sesión, registrar categorías, subir envases con fotos y cambiar el número de WhatsApp desde la interfaz.

---

### FASE 3 — Desarrollo del Catálogo Público
- **Objetivo:** Implementar la experiencia visual para los clientes de Plásticos JalMex reproduciendo fielmente la imagen de referencia oficial con sus adaptaciones comerciales obligatorias.
- **Alcance Técnico:**
  - Maquetación de la Portada Principal (`/`) con Topbar verde, Header con buscador, Menú desplegable "Todas las categorías ⌵", Hero Banner y franja de beneficios comerciales.
  - Implementación de la tira de 10 pastillas de categorías con miniaturas fotográficas y scroll táctil.
  - Grid de Productos Destacados adaptados: eliminación de precios, stock, carrito y favoritos; sustitución por llamada a la acción hacia WhatsApp.
  - Catálogo General (`/catalogo`) con barra lateral de filtros (categorías, subcategorías, material PET/PEAD/PP) y paginación rápida.
  - Ficha Individual de Envase (`/producto/{slug}`) con galería fotográfica interactiva, tabla de atributos técnicos y productos relacionados.
  - Secciones institucionales: *Quiénes Somos* (`/nosotros`) y *Contacto* (`/contacto`).
  - Optimización responsiva para computadoras, tablets y teléfonos celulares.
- **Criterio de Cierre:** El catálogo público es idéntico a la imagen corporativa oficial y navegable en cualquier pantalla sin rastros de funciones de carrito o precios.

---

### FASE 4 — Integración de WhatsApp
- **Objetivo:** Materializar el canal comercial directo de prospección y ventas mediante enlaces parametrizados `wa.me`.
- **Alcance Técnico:**
  - Conexión del número comercial configurado en la base de datos hacia las vistas de catálogo.
  - Constructor de URLs seguras `https://wa.me/{numero}?text={mensaje}` con codificación UTF-8.
  - Generación de mensajes automáticos contextualizados:
    - En ficha de producto: inclusión del **Nombre del Producto**, su **Código SKU único** y el enlace web directo a la ficha técnica.
    - En botón flotante: mensaje de consulta comercial general.
    - En banners y beneficios: mensajes de asesoría en compras mayoristas.
  - Verificación de apertura fluida tanto en WhatsApp Web (escritorio) como en la app nativa (iOS y Android).
- **Criterio de Cierre:** Al hacer clic en cualquier botón de producto se abre WhatsApp con los datos técnicos del envase listos para ser enviados al asesor de ventas.

---

### FASE 5 — Pruebas, Optimización y Despliegue en Hosting Compartido
- **Objetivo:** Asegurar la calidad, rendimiento, seguridad y publicación definitiva del catálogo en el servidor de producción.
- **Alcance Técnico:**
  - Pruebas exhaustivas de permisos y barreras de seguridad (verificación de middleware `auth` en `/admin`).
  - Verificación de subida de imágenes y permisos de escritura en `storage/app/public`.
  - Pruebas de compatibilidad móvil (*cross-device*) y de renderizado en navegadores (Chrome, Safari, Firefox, Edge).
  - Compilación final de producción con Vite (`npm run build`).
  - Ejecución de migraciones y seeders en la base de datos MySQL de producción en cPanel/Plesk.
  - Configuración del enlace simbólico `storage:link` y verificación del archivo `.env` de producción (`APP_DEBUG=false`).
  - Activación y forzado de certificado SSL / HTTPS en `.htaccess`.
  - Entrega de manual de uso operativo para el propietario.
- **Criterio de Cierre:** El catálogo digital opera en vivo bajo el dominio oficial de Plásticos JalMex en hosting compartido convencional.
