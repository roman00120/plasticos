# Diseño de Base de Datos y Modelo Entidad-Relación Completo
## Proyecto: Catálogo Digital Plásticos JalMex
**Fase:** Fase 1 — Análisis, Arquitectura, Diseño UX/UI y Planificación Técnica  
**Versión:** 2.0 (Actualizada con RBAC y Auditoría)  
**Fecha:** Noviembre 2026

---

## 1. Visión General del Modelo de Datos

El modelo de datos para el **Catálogo Digital de Plásticos JalMex** ha sido diseñado bajo una estricta filosofía relacional, normalizada (3FN) y optimizada para lectura rápida en motores **MySQL 5.7+ / MariaDB 10.3+**.

### Principios del Esquema:
1. **Separación de Contextos:** Gestión administrativa (usuarios, roles, permisos y bitácora de auditoría) completamente desacoplada del catálogo comercial (categorías, subcategorías, productos, imágenes y especificaciones).
2. **Jerarquía de Familias (Subcategorías):** La tabla `categories` cuenta con una clave foránea autorreferencial `parent_id`, permitiendo clasificar productos tanto en categorías de primer nivel (ej. *Botellas*) como en subcategorías (ej. *Botellas PET Cosméticas* o *Botellas PEAD Industriales*).
3. **Auditoría Inmutable:** La tabla `activity_logs` preserva la trazabilidad de qué usuario creó, editó o eliminó cada elemento del catálogo.
4. **Cero Tablas Transaccionales:** No existen tablas de carritos, pedidos, facturas, clientes públicos ni inventarios numéricos en almacén.

---

## 2. Diagrama Entidad-Relación (ERD Completo)

```mermaid
erDiagram
    ROLES ||--o{ USERS : "asigna a (1:N)"
    ROLES ||--o{ ROLE_PERMISSIONS : "posee (1:N)"
    PERMISSIONS ||--o{ ROLE_PERMISSIONS : "asociado a (1:N)"
    USERS ||--o{ ACTIVITY_LOGS : "genera (1:N)"

    CATEGORIES ||--o{ CATEGORIES : "subcategorías (parent_id)"
    CATEGORIES ||--o{ PRODUCTS : "clasifica por categoría (1:N)"
    CATEGORIES ||--o{ PRODUCTS : "clasifica por subcategoría (1:N)"
    
    PRODUCTS ||--o{ PRODUCT_IMAGES : "contiene fotos (1:N)"
    PRODUCTS ||--o{ PRODUCT_ATTRIBUTES : "especifica atributos (1:N)"

    ROLES {
        bigint id PK
        string name "Ej: Superadministrador"
        string slug UK "Ej: super_admin"
        string description "nullable"
        timestamp created_at
        timestamp updated_at
    }

    PERMISSIONS {
        bigint id PK
        string name "Ej: Crear Productos"
        string slug UK "Ej: products.create"
        string module "products, users, settings"
        string description "nullable"
        timestamp created_at
        timestamp updated_at
    }

    ROLE_PERMISSIONS {
        bigint role_id PK, FK
        bigint permission_id PK, FK
    }

    USERS {
        bigint id PK
        bigint role_id FK
        string name
        string email UK
        timestamp email_verified_at "nullable"
        string password
        boolean is_active
        timestamp last_login_at "nullable"
        string remember_token "nullable"
        timestamp created_at
        timestamp updated_at
    }

    ACTIVITY_LOGS {
        bigint id PK
        bigint user_id FK "nullable"
        string user_name
        string action "created, updated, deleted"
        string module "products, categories, settings"
        bigint subject_id "nullable"
        string subject_label "nullable"
        string ip_address "nullable"
        text user_agent "nullable"
        timestamp created_at
    }

    CATEGORIES {
        bigint id PK
        bigint parent_id FK "nullable (subcategoría)"
        string name
        string slug UK
        text description "nullable"
        string image_path "nullable"
        boolean is_active
        boolean is_featured
        integer order
        timestamp created_at
        timestamp updated_at
    }

    PRODUCTS {
        bigint id PK
        bigint category_id FK
        bigint subcategory_id FK "nullable"
        string sku UK "Código único (ej: BOT-120-R38)"
        string name
        string slug UK
        string short_description "nullable"
        text description "nullable"
        string material_type "nullable (PET, PEAD, etc)"
        string capacity_volume "nullable (120 ml, 20 L)"
        string neck_finish "nullable (R-38, R-28/410)"
        boolean is_featured
        boolean is_active
        integer order
        timestamp created_at
        timestamp updated_at
    }

    PRODUCT_IMAGES {
        bigint id PK
        bigint product_id FK
        string image_path
        string alt_text "nullable"
        boolean is_primary
        integer order
        timestamp created_at
        timestamp updated_at
    }

    PRODUCT_ATTRIBUTES {
        bigint id PK
        bigint product_id FK
        string name "Rosca / Gramaje / Color"
        string value "R-38 / 32g / Cristal"
        integer order
        timestamp created_at
        timestamp updated_at
    }

    SETTINGS {
        bigint id PK
        string key UK "Ej: whatsapp_number"
        text value
        string group "whatsapp, contact, general"
        string type "string, text, boolean"
        timestamp created_at
        timestamp updated_at
    }
```

---

## 3. Diccionario Detallado de Tablas

### 3.1. Tabla: `roles`
Define los perfiles de usuario autorizados en el panel administrativo.

| Columna | Tipo | Nulo | Default | Descripción |
|---|---|---|---|---|
| `id` | `BIGINT UNSIGNED` | No | Auto-inc | Identificador único del rol (PK). |
| `name` | `VARCHAR(60)` | No | — | Nombre legible (ej: *Superadministrador*, *Administrador*, *Editor*). |
| `slug` | `VARCHAR(60)` | No | — | Identificador alfanumérico único (`super_admin`, `admin`, `editor`). |
| `description` | `VARCHAR(255)` | Sí | `NULL` | Alcance y facultades del rol. |
| `created_at` | `TIMESTAMP` | Sí | `NULL` | Fecha de creación. |
| `updated_at` | `TIMESTAMP` | Sí | `NULL` | Fecha de modificación. |

---

### 3.2. Tabla: `permissions`
Catálogo granular de facultades del sistema.

| Columna | Tipo | Nulo | Default | Descripción |
|---|---|---|---|---|
| `id` | `BIGINT UNSIGNED` | No | Auto-inc | Identificador único del permiso (PK). |
| `name` | `VARCHAR(80)` | No | — | Nombre descriptivo (ej: *Crear Productos*). |
| `slug` | `VARCHAR(80)` | No | — | Identificador único (ej: `products.create`, `users.view`). |
| `module` | `VARCHAR(40)` | No | — | Módulo del sistema (`products`, `categories`, `users`, `settings`). |
| `description` | `VARCHAR(255)` | Sí | `NULL` | Detalle de la acción. |
| `created_at` | `TIMESTAMP` | Sí | `NULL` | Fecha de creación. |
| `updated_at` | `TIMESTAMP` | Sí | `NULL` | Fecha de modificación. |

---

### 3.3. Tabla: `role_permissions`
Tabla pivote para relacionar roles y permisos (Muchos a Muchos).

| Columna | Tipo | Nulo | Default | Descripción |
|---|---|---|---|---|
| `role_id` | `BIGINT UNSIGNED` | No | — | FK hacia `roles.id` (ON DELETE CASCADE). |
| `permission_id` | `BIGINT UNSIGNED` | No | — | FK hacia `permissions.id` (ON DELETE CASCADE). |

**Índices:**
- `PRIMARY KEY (role_id, permission_id)`

---

### 3.4. Tabla: `users`
Cuentas de acceso al panel administrativo de Plásticos JalMex.

| Columna | Tipo | Nulo | Default | Descripción |
|---|---|---|---|---|
| `id` | `BIGINT UNSIGNED` | No | Auto-inc | Identificador único de usuario (PK). |
| `role_id` | `BIGINT UNSIGNED` | No | — | Rol asignado (FK hacia `roles.id` ON DELETE RESTRICT). |
| `name` | `VARCHAR(100)` | No | — | Nombre completo del operador. |
| `email` | `VARCHAR(150)` | No | — | Correo electrónico de inicio de sesión (UNIQUE). |
| `email_verified_at` | `TIMESTAMP` | Sí | `NULL` | Verificación (opcional). |
| `password` | `VARCHAR(255)` | No | — | Contraseña cifrada mediante Bcrypt/Argon2. |
| `is_active` | `BOOLEAN` | No | `TRUE` | Estado de la cuenta (permite suspender accesos). |
| `last_login_at` | `TIMESTAMP` | Sí | `NULL` | Marca de tiempo del último inicio de sesión exitoso. |
| `remember_token` | `VARCHAR(100)` | Sí | `NULL` | Token de sesión persistente. |
| `created_at` | `TIMESTAMP` | Sí | `NULL` | Fecha de alta. |
| `updated_at` | `TIMESTAMP` | Sí | `NULL` | Fecha de modificación. |

**Índices:**
- `PRIMARY KEY (id)`
- `UNIQUE KEY users_email_unique (email)`
- `KEY users_role_id_foreign (role_id)`

---

### 3.5. Tabla: `activity_logs`
Historial de auditoría inmutable de operaciones administrativas.

| Columna | Tipo | Nulo | Default | Descripción |
|---|---|---|---|---|
| `id` | `BIGINT UNSIGNED` | No | Auto-inc | Identificador de auditoría (PK). |
| `user_id` | `BIGINT UNSIGNED` | Sí | `NULL` | Usuario que operó (FK a `users.id` ON DELETE SET NULL). |
| `user_name` | `VARCHAR(100)` | No | — | Nombre registrado al momento de la acción. |
| `action` | `VARCHAR(40)` | No | — | Acción (`created`, `updated`, `deleted`, `published`, etc.). |
| `module` | `VARCHAR(40)` | No | — | Módulo afectado (`products`, `categories`, `users`, `settings`). |
| `subject_id` | `BIGINT UNSIGNED` | Sí | `NULL` | ID del registro modificado. |
| `subject_label` | `VARCHAR(200)` | Sí | `NULL` | Nombre o código identificador (ej: *BOT-120-R38*). |
| `ip_address` | `VARCHAR(45)` | Sí | `NULL` | Dirección IP de conexión (IPv4 o IPv6). |
| `user_agent` | `TEXT` | Sí | `NULL` | Navegador y sistema operativo del cliente. |
| `created_at` | `TIMESTAMP` | No | `CURRENT_TIMESTAMP` | Momento exacto del registro. |

---

### 3.6. Tabla: `categories`
Familias de productos y subfamilias (jerarquía autorreferencial).

| Columna | Tipo | Nulo | Default | Descripción |
|---|---|---|---|---|
| `id` | `BIGINT UNSIGNED` | No | Auto-inc | Identificador de categoría (PK). |
| `parent_id` | `BIGINT UNSIGNED` | Sí | `NULL` | FK autorreferencial (`categories.id`). Nulo = Categoría Principal; Con valor = Subcategoría. |
| `name` | `VARCHAR(120)` | No | — | Nombre visible (ej: *Botellas*, *Tapas*, *Goteros*). |
| `slug` | `VARCHAR(140)` | No | — | Slug amigable para URL (UNIQUE). |
| `description` | `TEXT` | Sí | `NULL` | Breve texto descriptivo. |
| `image_path` | `VARCHAR(255)` | Sí | `NULL` | Icono o fotografía representativa para las pastillas. |
| `is_active` | `BOOLEAN` | No | `TRUE` | Publicado en catálogo público. |
| `is_featured` | `BOOLEAN` | No | `FALSE` | Mostrar en pastillas destacadas de la portada. |
| `order` | `INT UNSIGNED` | No | `0` | Secuencia de visualización. |
| `created_at` | `TIMESTAMP` | Sí | `NULL` | Fecha de alta. |
| `updated_at` | `TIMESTAMP` | Sí | `NULL` | Fecha de modificación. |

---

### 3.7. Tabla: `products`
Catálogo de envases plásticos sin campos comerciales transaccionales.

| Columna | Tipo | Nulo | Default | Descripción |
|---|---|---|---|---|
| `id` | `BIGINT UNSIGNED` | No | Auto-inc | Identificador único de producto (PK). |
| `category_id` | `BIGINT UNSIGNED` | No | — | Categoría principal (FK -> `categories.id`). |
| `subcategory_id`| `BIGINT UNSIGNED` | Sí | `NULL` | Subcategoría opcional (FK -> `categories.id`). |
| `sku` | `VARCHAR(60)` | No | — | Código único de almacén (UNIQUE, ej: `BOT-120-R38`). |
| `name` | `VARCHAR(180)` | No | — | Nombre comercial (ej: *Botella PET 120 ml Boca R-38*). |
| `slug` | `VARCHAR(200)` | No | — | Slug amigable para URL de ficha técnica (UNIQUE). |
| `short_description`| `VARCHAR(300)`| Sí | `NULL` | Resumen breve para tarjetas y metadata. |
| `description` | `TEXT` | Sí | `NULL` | Usos recomendados y compatibilidad química. |
| `material_type`| `VARCHAR(60)` | Sí | `NULL` | Resina base (`PET`, `PEAD`, `PP`, etc.). |
| `capacity_volume`| `VARCHAR(60)`| Sí | `NULL` | Capacidad nominal (`120 ml`, `250 ml`, `20 L`). |
| `neck_finish` | `VARCHAR(60)` | Sí | `NULL` | Rosca o boca compatible (`R-38`, `R-28/410`). |
| `is_featured` | `BOOLEAN` | No | `FALSE` | Si aparece en los 6 productos destacados del Home. |
| `is_active` | `BOOLEAN` | No | `TRUE` | Estado de publicación (Borrador = `FALSE`). |
| `order` | `INT UNSIGNED` | No | `0` | Orden de aparición. |
| `created_at` | `TIMESTAMP` | Sí | `NULL` | Fecha de creación. |
| `updated_at` | `TIMESTAMP` | Sí | `NULL` | Fecha de actualización. |

**Índices Clave:**
- `PRIMARY KEY (id)`
- `UNIQUE KEY products_sku_unique (sku)`
- `UNIQUE KEY products_slug_unique (slug)`
- `KEY products_category_id_foreign (category_id)`
- `KEY products_subcategory_id_foreign (subcategory_id)`
- `KEY products_catalog_status_index (is_active, is_featured, order)`
- `FULLTEXT KEY products_search_idx (name, sku, description)`

---

### 3.8. Tabla: `product_images`
Fotografías de cada envase.

| Columna | Tipo | Nulo | Default | Descripción |
|---|---|---|---|---|
| `id` | `BIGINT UNSIGNED` | No | Auto-inc | Identificador de foto (PK). |
| `product_id` | `BIGINT UNSIGNED` | No | — | FK -> `products.id` (ON DELETE CASCADE). |
| `image_path` | `VARCHAR(255)` | No | — | Ruta relativa en `storage/app/public/products/...`. |
| `alt_text` | `VARCHAR(180)` | Sí | `NULL` | Texto alternativo para SEO y accesibilidad. |
| `is_primary` | `BOOLEAN` | No | `FALSE` | Bandera de imagen de portada (tarjetas del Home). |
| `order` | `INT UNSIGNED` | No | `0` | Orden en la galería interactiva. |
| `created_at` | `TIMESTAMP` | Sí | `NULL` | Fecha de carga. |
| `updated_at` | `TIMESTAMP` | Sí | `NULL` | Fecha de actualización. |

---

### 3.9. Tabla: `product_attributes`
Especificaciones técnicas pares clave-valor ilimitadas por producto.

| Columna | Tipo | Nulo | Default | Descripción |
|---|---|---|---|---|
| `id` | `BIGINT UNSIGNED` | No | Auto-inc | Identificador del atributo (PK). |
| `product_id` | `BIGINT UNSIGNED` | No | — | FK -> `products.id` (ON DELETE CASCADE). |
| `name` | `VARCHAR(80)` | No | — | Parámetro técnico (*Gramaje*, *Color*, *Altura*, *Diámetro*). |
| `value` | `VARCHAR(255)` | No | — | Valor medible (*32 gramos*, *Verde Esmeralda*, *125 mm*). |
| `order` | `INT UNSIGNED` | No | `0` | Posición en la tabla técnica de la ficha. |
| `created_at` | `TIMESTAMP` | Sí | `NULL` | Fecha de creación. |
| `updated_at` | `TIMESTAMP` | Sí | `NULL` | Fecha de actualización. |

---

### 3.10. Tabla: `settings`
Variables comerciales centralizadas de Plásticos JalMex.

| Columna | Tipo | Nulo | Default | Descripción |
|---|---|---|---|---|
| `id` | `BIGINT UNSIGNED` | No | Auto-inc | Identificador (PK). |
| `key` | `VARCHAR(80)` | No | — | Clave única de configuración (UNIQUE, ej: `whatsapp_number`). |
| `value` | `TEXT` | Sí | `NULL` | Valor persistido en base de datos. |
| `group` | `VARCHAR(40)` | No | `'general'` | Agrupador de formulario (`whatsapp`, `contact`, `general`). |
| `type` | `VARCHAR(30)` | No | `'string'` | Tipo de dato (`string`, `text`, `boolean`, `number`). |
| `created_at` | `TIMESTAMP` | Sí | `NULL` | Fecha de creación. |
| `updated_at` | `TIMESTAMP` | Sí | `NULL` | Fecha de modificación. |
