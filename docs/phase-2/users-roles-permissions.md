# Control de Acceso Basado en Roles (RBAC) — Plásticos JalMex

## 1. Modelo de Autorización

El sistema implementa un modelo **RBAC (Role-Based Access Control)** nativo y robusto integrado con Laravel Gates, Policies y Middleware, respaldado por las tablas relacionales:
- `roles`
- `permissions`
- `role_permissions`
- `users` (con llave foránea `role_id`)

---

## 2. Jerarquía de Roles

El sistema cuenta con tres roles preconfigurados y protegidos:

| Rol | Slug | Propósito | Nivel de Privilegios |
|---|---|---|---|
| **Superadministrador** | `super_admin` | Propietario de Plásticos JalMex y administradores técnicos principales. | Acceso irrestricto absoluto a todos los módulos y configuraciones. Bypasea chequeos mediante `Gate::before`. |
| **Administrador** | `admin` | Gerente de operaciones o encargado comercial del catálogo. | Gestión total del catálogo (productos, categorías, imágenes, dashboard). No puede gestionar usuarios, roles ni configuraciones de la empresa. |
| **Editor** | `editor` | Personal de captura y actualización de datos técnicos de envases. | Creación y edición de fichas de productos y subida de fotos. No puede eliminar registros ni modificar categorías ni usuarios. |

---

## 3. Matriz Completa de Permisos (22 Permisos Granulares)

```mermaid
classDiagram
    class User {
        +int id
        +string name
        +string email
        +int role_id
        +bool is_active
        +bool isSuperAdmin()
        +bool hasPermission(string slug)
    }
    class Role {
        +int id
        +string name
        +string slug
    }
    class Permission {
        +int id
        +string name
        +string slug
        +string module
    }
    User --> Role : belongsTo
    Role o-- Permission : belongsToMany (role_permissions)
```

| Módulo | Slug del Permiso | Nombre Descriptivo | Superadmin | Admin | Editor |
|---|---|---|:---:|:---:|:---:|
| **Dashboard** | `dashboard.view` | Ver Dashboard y Estadísticas | ✅ | ✅ | ❌ |
| **Productos** | `products.view` | Ver Catálogo de Productos | ✅ | ✅ | ✅ |
| | `products.create` | Crear Nuevos Productos | ✅ | ✅ | ✅ |
| | `products.update` | Editar Especificaciones de Productos | ✅ | ✅ | ✅ |
| | `products.delete` | Eliminar Envases del Catálogo | ✅ | ✅ | ❌ |
| | `products.publish` | Alternar Estado Publicado/Borrador | ✅ | ✅ | ❌ |
| **Imágenes** | `images.upload` | Subir Fotografías a la Galería | ✅ | ✅ | ✅ |
| | `images.delete` | Eliminar Fotos de Productos | ✅ | ✅ | ❌ |
| **Categorías** | `categories.view` | Ver Familias y Categorías | ✅ | ✅ | ❌ |
| | `categories.create` | Crear Nuevas Categorías | ✅ | ✅ | ❌ |
| | `categories.update` | Editar Nombres y Slugs de Categorías | ✅ | ✅ | ❌ |
| | `categories.delete` | Eliminar Categorías Vacías | ✅ | ✅ | ❌ |
| **Usuarios** | `users.view` | Consultar Listado de Usuarios | ✅ | ❌ | ❌ |
| | `users.create` | Crear Nuevas Cuentas de Acceso | ✅ | ❌ | ❌ |
| | `users.update` | Modificar Datos y Contraseñas | ✅ | ❌ | ❌ |
| | `users.deactivate` | Activar / Suspender Cuentas | ✅ | ❌ | ❌ |
| | `users.delete` | Eliminar Usuarios | ✅ | ❌ | ❌ |
| **Roles** | `roles.view` | Ver Roles y Permisos | ✅ | ❌ | ❌ |
| | `roles.manage` | Asignar Permisos a Roles | ✅ | ❌ | ❌ |
| **Configuración** | `settings.view` | Ver Configuración Comercial | ✅ | ❌ | ❌ |
| | `settings.update` | Actualizar WhatsApp y Datos de Contacto | ✅ | ❌ | ❌ |
| **Auditoría** | `activity.view` | Consultar Registro de Actividad | ✅ | ❌ | ❌ |

---

## 4. Salvaguardas Críticas de Seguridad

Para garantizar que el sistema nunca quede inaccesible o huérfano, el backend implementa protecciones inviolables a nivel de controlador y políticas:

1. **Protección contra Auto-Eliminación:**
   Un usuario autenticado no puede eliminarse a sí mismo (`$user->id === auth()->id()`).
2. **Protección contra Auto-Suspensión:**
   Un usuario no puede suspender su propia cuenta mientras se encuentra en sesión.
3. **Protección del Último Superadministrador Activo:**
   El sistema realiza un recuento de superadministradores activos antes de cualquier intento de eliminación o suspensión. Si sólo existe un Superadministrador activo, la operación es rechazada con un mensaje de alerta:
   > *"No es posible eliminar ni suspender al único Super Administrador del sistema."*
4. **Protección del Rol Superadministrador:**
   En la interfaz de gestión de roles (`/admin/roles`), los permisos del rol `super_admin` están bloqueados contra edición para evitar una revocación accidental de privilegios raíz.
