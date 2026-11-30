# Migraciones y Esquema de Base de Datos — Plásticos JalMex

## 1. Esquema Relacional de Base de Datos

La base de datos de Plásticos JalMex consta de **10 tablas** optimizadas para motores **MySQL 5.7+ / MariaDB 10.3+** (y SQLite en suites de pruebas automatizadas), con soporte estricto de claves foráneas con cascadas controladas e índices en columnas de búsqueda frecuente:

```mermaid
erDiagram
    ROLES ||--o{ USERS : "role_id"
    ROLES ||--o{ ROLE_PERMISSIONS : "role_id"
    PERMISSIONS ||--o{ ROLE_PERMISSIONS : "permission_id"
    USERS ||--o{ ACTIVITY_LOGS : "user_id"
    CATEGORIES ||--o{ CATEGORIES : "parent_id"
    CATEGORIES ||--o{ PRODUCTS : "category_id"
    CATEGORIES ||--o{ PRODUCTS : "subcategory_id"
    PRODUCTS ||--o{ PRODUCT_IMAGES : "product_id"
    PRODUCTS ||--o{ PRODUCT_ATTRIBUTES : "product_id"
    SETTINGS {
        string key PK
        text value
        string type
        string group
    }
```

---

## 2. Listado Detallado de Migraciones Ejecutadas

| Archivo de Migración | Tabla Afectada | Propósito Principal |
|---|---|---|
| `0001_01_01_000000_create_users_table.php` | `users`, `password_reset_tokens`, `sessions` | Cuentas base de Laravel y gestión de sesiones persistentes. |
| `2026_11_29_000001_create_roles_and_permissions_tables.php` | `roles`, `permissions`, `role_permissions` | Estructura RBAC con catálogo de permisos y tabla pivote. |
| `2026_11_29_000002_add_role_and_status_to_users_table.php` | `users` (alteración) | Incorpora `role_id` (FK a `roles`), flag booleano `is_active` y timestamp `last_login_at`. |
| `2026_11_29_000003_create_activity_logs_table.php` | `activity_logs` | Bitácora inmutable de auditoría para registro de acciones administrativas. |
| `2026_11_29_000004_create_categories_table.php` | `categories` | Familias y subcategorías con auto-referencia `parent_id` e índice `slug`. |
| `2026_11_29_000005_create_products_table.php` | `products` | Catálogo de envases: `sku` único, claves foráneas a categorías, flags de visibilidad. **Cero campos de precio o stock.** |
| `2026_11_29_000006_create_product_images_table.php` | `product_images` | Rutas de fotografías optimizadas, flag `is_primary` y orden de despliegue. |
| `2026_11_29_000007_create_product_attributes_table.php` | `product_attributes` | Características técnicas dinámicas (clave-valor) asociadas a cada envase. |
| `2026_11_29_000008_create_settings_table.php` | `settings` | Almacenamiento tipo clave-valor para parámetros de la empresa y WhatsApp. |

---

## 3. Seeders y Datos Iniciales

Para dejar el catálogo listo para operación inmediata, se diseñaron y ejecutaron los siguientes seeders:

1. **`RolePermissionSeeder`**:
   - Genera los 22 permisos oficiales de la aplicación agrupados por módulo.
   - Crea los tres roles maestros (`super_admin`, `admin`, `editor`).
   - Asocia todos los permisos al rol `super_admin` y asigna los permisos operativos a `admin` y `editor`.
2. **`CategorySeeder`**:
   - Inserta las 10 categorías principales de la referencia visual (Botellas, Tapas, Bombas, Tarros cosméticos, Pistolas atomizadoras, Airless, Pastilleros, Goteros, Vitroleros, Bolsas) con sus respectivas subcategorías.
3. **`SettingSeeder`**:
   - Inicializa el número de WhatsApp oficial, correo de ventas, teléfonos y plantilla de mensaje de cotización.
4. **Comando `php artisan jalmex:superadmin`**:
   - Permite crear o actualizar el usuario Superadministrador principal (`admin@plasticosjalmex.com`) desde la consola sin requerir SQL manual.
