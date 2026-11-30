# Fase 2: Implementación del Panel Administrativo — Plásticos JalMex

## 1. Resumen Ejecutivo de la Fase

La **Fase 2** ha materializado la arquitectura técnica, modelo relacional, lineamientos de seguridad RBAC y diseño visual definidos en la Fase 1 en un sistema de backoffice completamente funcional, robusto y listo para producción.

El sistema administrativo (`/admin`) permite que el propietario y personal autorizado de **Plásticos JalMex** gestionen de manera autónoma el catálogo digital de envases, categorías, imágenes, usuarios y configuraciones comerciales, sin requerir conocimientos técnicos ni edición de código fuente.

---

## 2. Cumplimiento Estricto de Reglas Comerciales

El backend y frontend han sido codificados bajo la premisa irrestricta de **Catálogo Digital Informativo y de Consulta Comercial por WhatsApp**, excluyendo cualquier componente transaccional:

- ❌ **Sin Precios:** No existen columnas de precios (`price`, `cost`, `pvp`) en la base de datos ni campos en formularios.
- ❌ **Sin Existencias/Inventarios:** No existen campos de stock (`stock`, `quantity`) ni alertas de inventario.
- ❌ **Sin Carrito ni Checkout:** No existen sesiones de compra, pasarelas de pago, ni generación de órdenes de pedido.
- ❌ **Sin Facturación ni Envíos:** No existen módulos de paqueterías ni emisión fiscal.
- ✅ **Contacto Comercial WhatsApp:** Cada producto genera de manera reactiva su enlace directo `https://wa.me/{numero}?text={mensaje}` prellenado con el nombre y SKU del envase.

---

## 3. Arquitectura del Sistema Implementado

El sistema funciona como un monolito moderno unificado mediante **Laravel 11**, **Inertia.js v1** y **React 18** con **TypeScript**:

```mermaid
graph TD
    Browser[Navegador Web / Admin] -->|Petición HTTPS| WebServer[Apache / Nginx cPanel]
    WebServer -->|Laravel Router| WebMiddleware[Auth / Permission / Inertia]
    WebMiddleware -->|Controller| Eloquent[Modelos Eloquent ORM]
    Eloquent -->|MySQL / MariaDB| DB[(Base de Datos JalMex)]
    Controller -->|Inertia Response| ReactUI[React 18 + TSX + Tailwind CSS]
    ReactUI -->|Vite Compiled Assets| Browser
    Controller -->|Storage| LocalDisk[public/storage/products, categories]
    Controller -->|Audit Log| ActivityLogger[activity_logs]
```

### Características de la Arquitectura:
1. **Un solo servidor y despliegue:** No requiere mantener procesos de Node.js en ejecución ni servidores backend/frontend independientes.
2. **SPA Fluida con SEO Ready:** Inertia.js proporciona navegación instantánea sin recargas de página completas.
3. **Optimización Gráfica:** Procesamiento automático a formato WebP moderno con preservación de aspectos y almacenamiento en disco local seguro.
4. **Auditoría Inmutable:** Cada creación, actualización o eliminación en productos, categorías, imágenes, roles y usuarios queda registrada en `activity_logs`.

---

## 4. Módulos Desarrollados en el Backoffice

| Módulo | Ruta Backend | Componente React | Responsabilidad |
|---|---|---|---|
| **Autenticación** | `/admin/login`, `/logout` | `Auth/Login.tsx` | Acceso seguro con Rate Limiting y verificación de usuario activo. |
| **Dashboard** | `/admin/dashboard` | `Admin/Dashboard.tsx` | Métricas clave: envases, categorías, usuarios y feed de actividad reciente. |
| **Productos** | `/admin/products` | `Admin/Products/Index.tsx`, `Create.tsx`, `Edit.tsx` | CRUD completo, SKU único, atributos técnicos dinámicos y alternancia borrador/publicado. |
| **Galería de Imágenes** | `/admin/images` | `Admin/Products/Edit.tsx` | Carga múltiple, selección de foto principal con estrella y eliminación con borrado en disco. |
| **Categorías** | `/admin/categories` | `Admin/Categories/Index.tsx` | Árbol jerárquico visual (categorías y subcategorías), orden y prevención de borrado con productos. |
| **Usuarios** | `/admin/users` | `Admin/Users/Index.tsx` | Gestión de cuentas con asignación de roles, activación/suspensión y protección del último Superadmin. |
| **Roles y Permisos** | `/admin/roles` | `Admin/Roles/Index.tsx` | Matriz interactiva de permisos clasificados por módulo para Superadmin, Admin y Editor. |
| **Configuración** | `/admin/settings` | `Admin/Settings/Index.tsx` | Parámetros de contacto comercial: teléfono, correo y plantilla de mensaje de WhatsApp. |
| **Historial de Actividad**| `/admin/activity` | `Admin/Activity/Index.tsx` | Registro de auditoría con filtros por usuario, módulo, acción y rango de fechas. |

---

## 5. Compatibilidad con Hosting Compartido

La totalidad del código fuente ha sido diseñada y verificada para su correcto funcionamiento en servidores compartidos estándar (cPanel, Plesk, CloudLinux):
- Compatible con PHP 8.2 y PHP 8.3 con extensiones nativas `pdo_mysql`, `gd`, `fileinfo`, `mbstring`.
- Sin dependencias de Redis (utiliza drivers `file` o `database` para sesiones y caché).
- Assets compilados estáticamente en `/public/build` mediante Vite.
- Acceso a archivos mediante enlace simbólico estándar `public/storage`.
