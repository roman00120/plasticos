# Panel Administrativo (`/admin`) — Plásticos JalMex

## 1. Descripción General del Panel

El panel administrativo es el centro de control de **Plásticos JalMex**. Su diseño sigue estrictamente los principios de usabilidad y paleta cromática corporativa definidos en la Fase 1:
- **Verde Institucional JalMex:** `#0D7A3E` (elementos de navegación activa, botones primarios).
- **Rojo Acento:** `#D32F2F` (acciones de confirmación crítica, alertas).
- **Gris Neutro Profesional:** Fondos limpios `#F8FAFC` y bordes sutiles para maximizar la legibilidad y rapidez de uso.
- **Iconografía:** Sistema unificado y liviano provisto por `lucide-react`.

---

## 2. Layout Administrativo (`AdminLayout.tsx`)

El layout maestro administra la estructura de interfaz para todas las pantallas del panel:

1. **Barra Lateral (Sidebar):**
   - Logotipo de la empresa con subtítulo "Panel de Control".
   - Menú de navegación principal con resaltado de sección activa (`isActive`).
   - Insignias de roles con colores distintivos (`Superadmin`, `Administrador`, `Editor`).
   - Botón directo para "Ver Sitio Público" en nueva pestaña.
   - Plegable en dispositivos móviles con drawer deslizable e indicador táctil.
2. **Barra Superior (Navbar):**
   - Botón hamburguesa móvil.
   - Enlace rápido a contacto y soporte.
   - Perfil de usuario autenticado con dropdown: nombre, correo, rol actual y opción de "Cerrar Sesión".
3. **Contenedor de Notificaciones Flash:**
   - Mensajes flotantes de éxito (verde) y error (rojo) generados por el backend con botón de cierre manual y temporizador de visualización.

---

## 3. Detalle de Pantallas y Flujos de Trabajo

### 3.1. Dashboard Principal (`/admin/dashboard`)
Proporciona una vista rápida de la salud del catálogo mediante:
- **Tarjetas de Estadísticas:**
  - Total de Envases en Catálogo (con indicador de activos vs borradores).
  - Categorías y Familias activas.
  - Visitas y consultas potenciales por WhatsApp.
  - Usuarios Administrativos registrados en el sistema.
- **Acciones Rápidas:** Botones directos con un clic para "Nuevo Producto", "Nueva Categoría", "Ajustes de WhatsApp".
- **Últimos Productos Agregados:** Tabla con miniatura, nombre, SKU y estado.
- **Feed de Actividad Reciente:** Resumen cronológico de los últimos cambios realizados por los administradores.

### 3.2. Gestión de Productos (`/admin/products`)
- **Filtros Avanzados:** Búsqueda por texto (nombre, SKU), filtrado por categoría y filtrado por estado (Publicado / Borrador).
- **Listado y Acciones:**
  - Tabla con vista previa de imagen principal.
  - Interruptor (*Toggle switch*) para publicar/despublicar al instante sin recarga.
  - Indicador de producto "Destacado" para la página principal.
  - Acciones: Editar, Eliminar (con modal de confirmación).
- **Formulario de Creación / Edición:**
  - Nombre del producto, SKU único, selector de categoría padre y subcategoría dependiente.
  - Descripción corta y descripción técnica detallada.
  - **Especificaciones Técnicas Rápidas:** Tipo de material (PET, PEAD, PP, etc.), capacidad / volumen nominal, tipo de corona / rosca.
  - **Atributos Dinámicos Ilimitados:** Permite agregar pares Nombre-Valor (ej. "Altura: 145 mm", "Diámetro: 55 mm", "Color estándar: Cristal / Ámbar").
  - **Uploader de Fotografías:** Soporte de arrastrar y soltar múltiple.

### 3.3. Galería de Imágenes de Producto (`/admin/images`)
- Ubicada dentro de la pantalla de edición de cada producto.
- Permite subir fotos adicionales en cualquier momento.
- Muestra una cuadrícula de imágenes existentes con:
  - Botón de **Estrella (Principal)**: Asigna la foto como carátula del producto.
  - Botón de **Eliminar (Papelera)**: Borra la imagen del servidor y de la base de datos de forma inmediata.

### 3.4. Categorías y Subcategorías (`/admin/categories`)
- Visualización en **Árbol Jerárquico**: Muestra las categorías principales con sus subfamilias anidadas.
- Modal interactivo para Crear y Editar sin abandonar la página.
- Subida de imagen representativa de categoría.
- Campo de orden numérico para definir la prioridad en el menú público.
- **Protección Referencial:** Bloqueo automático de eliminación si la categoría contiene productos asociados.

### 3.5. Usuarios y Accesos (`/admin/users`)
- Tabla completa de usuarios con estado (Activo / Suspendido) y fecha de último ingreso.
- Modal de Creación y Edición de credenciales.
- Botón de alternancia de estado para suspender accesos inmediatamente.
- **Regla de Protección de Integridad:** Se prohíbe eliminar o suspender la propia cuenta en sesión o al último Superadministrador.

### 3.6. Roles y Permisos (`/admin/roles`)
- Selector de los 3 roles del sistema: `Superadministrador`, `Administrador` y `Editor`.
- Matriz categorizada por módulos con switches para activar/desactivar permisos individuales.
- Indicador visual permanente de que el Superadministrador posee acceso irrestricto por diseño.

### 3.7. Configuración Comercial y WhatsApp (`/admin/settings`)
- Número de WhatsApp oficial para recibir consultas (con formato internacional, ej. `+52 33 1234 5678`).
- Plantilla de mensaje predeterminado: Soporta variables automáticas como `{product_name}`, `{sku}` y `{url}`.
- Teléfono de oficina, correo de atención y dirección física.

### 3.8. Historial de Auditoría (`/admin/activity`)
- Bitácora inmutable de eventos con identificación del usuario responsable, dirección IP y navegador.
- Filtros por: Usuario ejecutor, Módulo afectado (`products`, `categories`, `users`, `settings`), Acción (`created`, `updated`, `deleted`) y Fechas.
