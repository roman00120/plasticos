# Sistema de Usuarios, Roles, Permisos y Auditoría (RBAC)
## Proyecto: Catálogo Digital Plásticos JalMex
**Fase:** Fase 1 — Análisis, Arquitectura, Diseño UX/UI y Planificación Técnica  
**Versión:** 1.0  
**Fecha:** Noviembre 2026

---

## 1. Visión General del Control de Acceso

El panel administrativo de **Plásticos JalMex** (`/admin`) está protegido por un sistema de **Control de Acceso Basado en Roles (RBAC - Role-Based Access Control)** implementado de manera nativa en Laravel mediante **Policies**, **Gates** y una estructura relacional en base de datos (`users`, `roles`, `permissions`, `role_permissions`).

### Principios Fundamentales:
1. **Acceso Privado Exclusivo:** No existen registros de usuarios públicos. Toda cuenta administrativa es dada de alta directamente por un usuario con privilegios de Superadministrador.
2. **Protección Vital Inviolable:** El sistema cuenta con una salvaguarda a nivel de base de datos y Policy que **impide desactivar o eliminar al último Superadministrador activo**.
3. **Auditoría Inmutable:** Cada mutación administrativa (crear, modificar o eliminar productos, categorías, imágenes, usuarios y configuraciones) genera un registro inmutable en la tabla `activity_logs`.
4. **Protección de Datos Sensibles:** La auditoría excluye de forma estricta contraseñas, tokens de sesión o secretos en los registros de cambios.

---

## 2. Catálogo de Roles Iniciales

```mermaid
graph TD
    SuperAdmin["Superadministrador (Propietario / TI)"]
    Admin["Administrador (Gerencia Comercial / Catálogo)"]
    Editor["Editor (Asistente de Catálogo / Almacén)"]

    SuperAdmin -->|Herencia Completa| Admin
    Admin -->|Herencia Operativa| Editor

    subgraph "Capacidades Exclusivas Superadministrador"
        S1["Gestión de Usuarios Administrativos"]
        S2["Asignación de Roles y Permisos"]
        S3["Configuración Crítica de Negocio (WhatsApp, Teléfonos)"]
        S4["Consulta de Historial de Auditoría (Activity Logs)"]
    end

    subgraph "Capacidades Compartidas Admin y Superadmin"
        A1["Gestión Total de Productos y Categorías"]
        A2["Aprobación y Publicación de Borradores"]
        A3["Eliminación de Fotografías y Registros"]
    end

    subgraph "Capacidades Compartidas con Editor"
        E1["Creación y Edición de Productos"]
        E2["Carga de Fotografías y Atributos Técnicos"]
        E3["Consulta de Categorías"]
    end

    SuperAdmin -.-> S1 & S2 & S3 & S4
    Admin -.-> A1 & A2 & A3
    Editor -.-> E1 & E2 & E3
```

### 2.1. Superadministrador (`super_admin`)
- **Perfil:** Propietario de Plásticos JalMex y responsables de infraestructura tecnológica.
- **Alcance:** Acceso irrestricto al sistema.
- **Facultades exclusivas:**
  - Crear, suspender, reactivar y modificar contraseñas de otros usuarios.
  - Administrar roles y matriz de permisos.
  - Modificar los parámetros globales del negocio (número de WhatsApp de ventas, correos y teléfonos).
  - Consultar el historial completo de auditoría del sistema.

### 2.2. Administrador (`admin`)
- **Perfil:** Gerente de ventas, coordinador de catálogo y encargados de operaciones.
- **Alcance:** Gestión operativa completa del catálogo de envases y categorías.
- **Facultades:**
  - Crear, editar, pausar, publicar y eliminar productos.
  - Crear, editar y organizar categorías y subcategorías.
  - Cargar, ordenar y eliminar fotografías de la galería.
  - Acceso al dashboard con estadísticas generales.
- **Restricciones:** No puede administrar usuarios, no puede modificar roles ni alterar datos de configuración crítica ni consultar auditoría.

### 2.3. Editor (`editor`)
- **Perfil:** Auxiliares de captura, practicantes o personal de fotografía y almacén.
- **Alcance:** Captura y actualización de fichas técnicas.
- **Facultades:**
  - Crear nuevos productos (inicialmente en estado *Borrador*).
  - Actualizar descripciones, medidas técnicas y códigos SKU.
  - Subir fotografías a los productos existentes.
  - Consultar categorías existentes.
- **Restricciones:** No puede eliminar productos ni categorías, no puede modificar usuarios, roles, configuraciones ni publicar directamente sin supervisión.

---

## 3. Matriz de Permisos Detallada por Módulo

| Módulo del Sistema | Permiso Técnico | Superadministrador | Administrador | Editor |
|---|---|:---:|:---:|:---:|
| **Dashboard** | `dashboard.view` | ✅ | ✅ | ✅ |
| **Productos** | `products.view` | ✅ | ✅ | ✅ |
| | `products.create` | ✅ | ✅ | ✅ |
| | `products.edit` | ✅ | ✅ | ✅ |
| | `products.publish` | ✅ | ✅ | ❌ |
| | `products.delete` | ✅ | ✅ | ❌ |
| **Galería de Fotos** | `images.upload` | ✅ | ✅ | ✅ |
| | `images.reorder` | ✅ | ✅ | ✅ |
| | `images.delete` | ✅ | ✅ | ❌ |
| **Categorías** | `categories.view` | ✅ | ✅ | ✅ |
| | `categories.create` | ✅ | ✅ | ❌ |
| | `categories.edit` | ✅ | ✅ | ❌ |
| | `categories.delete` | ✅ | ✅ | ❌ |
| **Subcategorías** | `subcategories.manage` | ✅ | ✅ | ❌ |
| **Usuarios** | `users.view` | ✅ | ❌ | ❌ |
| | `users.create` | ✅ | ❌ | ❌ |
| | `users.edit` | ✅ | ❌ | ❌ |
| | `users.toggle-status`| ✅ | ❌ | ❌ |
| | `users.delete` | ✅ | ❌ | ❌ |
| **Roles y Permisos**| `roles.view` | ✅ | ❌ | ❌ |
| | `roles.manage` | ✅ | ❌ | ❌ |
| **Configuración** | `settings.view` | ✅ | ❌ | ❌ |
| | `settings.edit` | ✅ | ❌ | ❌ |
| **Auditoría** | `activity.view` | ✅ | ❌ | ❌ |

---

## 4. Salvaguardas de Seguridad Críticas

### 4.1. Regla Inviolable: Protección del Último Superadministrador
Para evitar que el sistema quede huérfano de administración:
1. **A nivel de Controlador y Request:** Antes de procesar una solicitud de baja, desactivación o cambio de rol de un usuario con rol `super_admin`, se ejecuta la verificación:
   ```php
   $activeSuperAdmins = User::whereHas('role', fn($q) => $q->where('slug', 'super_admin'))
       ->where('is_active', true)
       ->count();

   if ($activeSuperAdmins <= 1 && $targetUser->isSuperAdmin()) {
       throw ValidationException::withMessages([
           'error' => 'Operación denegada: No es posible desactivar o eliminar al único Superadministrador activo.'
       ]);
   }
   ```
2. **Auto-eliminación Bloqueada:** Ningún usuario autenticado puede eliminarse a sí mismo desde la interfaz.

---

## 5. Módulo de Auditoría (Activity Logs)

Todas las acciones de mutación administrativa se registran automáticamente mediante un servicio desacoplado (`ActivityLogger`).

### 5.1. Estructura de Registro en Base de Datos
- **`user_id`:** ID del usuario que realizó la acción.
- **`user_name`:** Nombre legible al momento de la acción (por si el usuario fuese eliminado en el futuro).
- **`action`:** Verbo de la acción (`created`, `updated`, `deleted`, `published`, `unpublished`, `login_success`, `login_failed`).
- **`module`:** Módulo afectado (`products`, `categories`, `images`, `users`, `settings`).
- **`subject_id`:** ID del registro afectado.
- **`subject_label`:** Nombre comercial o SKU del elemento (ej: `Botella PET 120 ml [BOT-120-R38]`).
- **`ip_address`:** Dirección IP de origen.
- **`user_agent`:** Navegador o dispositivo utilizado.
- **`created_at`:** Marca de tiempo exacta del suceso.

### 5.2. Política de Privacidad y Secretos
El servicio `ActivityLogger` implementa un filtro estricto de saneamiento (*payload filtering*). **Jamás** se registran en los campos de auditoría:
- Contraseñas en texto plano o hashes (`password`).
- Tokens de recordación (`remember_token`).
- Tokens CSRF o claves de sesión.
