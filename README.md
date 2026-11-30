# Plásticos JalMex — Catálogo Digital y Plataforma Web

> Plataforma web corporativa, catálogo digital de envases plásticos, carrito de cotización directa por WhatsApp y panel administrativo con control de acceso basado en roles (RBAC).

---

## 🛠️ Stack Tecnológico

- **Backend:** Laravel 11 (PHP 8.2+)
- **Frontend:** React 18, TypeScript, Inertia.js
- **Estilos & UI:** Tailwind CSS 3.4, Lucide React, Skeleton Screens (Shimmer effect)
- **Base de Datos:** MySQL / SQLite
- **Autenticación & RBAC:** Laravel Breeze adaptado con roles (`super_admin`, `admin`, `editor`), permisos granulares y registro público deshabilitado
- **Integraciones:** WhatsApp Direct Links (`https://wa.me/...`) sin dependencias de API externa

---

## ✨ Funcionalidades Principales

### 🌐 Sitio Público
- **Página de Inicio:** Banner rotativo interactivo con diseño corporativo fiel al mockup oficial, navegación por familias de envases, franja de propuesta de valor y destacados.
- **Catálogo Digital:** Filtros dinámicos por categorías, búsqueda en tiempo real, ordenamiento, vista de lista/cuadrícula y paginación.
- **Ficha Técnica de Envase:** Galería de imágenes, especificaciones técnicas (capacidad, material, cuello/rosca, colores disponibles), estado de disponibilidad y botón de cotización directa a WhatsApp.
- **Carrito de Cotización Múltiple:** Selección de múltiples envases, ajuste de cantidades, validación automática contra el inventario y envío de un solo mensaje de WhatsApp preformateado al departamento de compras.
- **Páginas Institucionales y Legales:** Nosotros, Contacto, Aviso de Privacidad, Términos y Condiciones, Política de Cookies y Política de Cotizaciones.
- **Skeleton Loading:** Estructuras visuales de carga temporales con efecto shimmer en tarjetas, cuadrículas, filtros y detalles de productos.

### 🔐 Panel Administrativo (`/admin`)
- **Dashboard:** Métricas en tiempo real de productos publicados, borradores, categorías activas y accesos directos.
- **Gestión de Productos:** Alta, edición, cambio de estado (activo/borrador), asignación de atributos y galería de fotos.
- **Gestión de Categorías:** Familias y subfamilias con slugs automáticos e imágenes.
- **Configuración Comercial:** Edición directa del número de WhatsApp general, WhatsApp de compras, correos de contacto y plantillas de cotización.
- **Páginas Legales:** Editor de textos legales con opción de restablecer plantillas estándar.
- **Control de Acceso (RBAC):** Superadministrador, Administrador y Editor con permisos granulares.
- **Registro de Auditoría:** Log inmutable de acciones críticas realizadas por los usuarios.

---

## 🚀 Instalación y Desarrollo Local

### 1. Clonar el repositorio
```bash
git clone https://github.com/roman00120/plasticos.git
cd plasticos
```

### 2. Instalar dependencias
```bash
# Dependencias PHP
composer install

# Dependencias JavaScript / React
npm install
```

### 3. Configurar entorno
```bash
cp .env.example .env
php artisan key:generate
```

### 4. Base de datos y datos de prueba
```bash
# Ejecutar migraciones con seeders iniciales (roles, permisos, categorías y productos)
php artisan migrate --seed
```

### 5. Crear enlace simbólico de almacenamiento
```bash
php artisan storage:link
```

### 6. Ejecutar servidores locales
```bash
# Terminal 1: Servidor de desarrollo backend
php artisan serve

# Terminal 2: Servidor Vite frontend
npm run dev
```

El sitio estará disponible en `http://127.0.0.1:8000`.

---

## 🔑 Credenciales Iniciales de Administrador

- **URL de acceso:** `http://127.0.0.1:8000/admin/login`
- **Correo Electrónico:** `admin@plasticosjalmex.com`
- **Contraseña:** `Admin123*`

---

## 🧪 Pruebas Automatizadas

El proyecto cuenta con un suite completo de pruebas unitarias y de integración (86 pruebas, 459 aserciones):

```bash
php artisan test
```

---

## 📦 Despliegue en Producción (Hostinger / cPanel / Plesk)

Para consultar la guía paso a paso de publicación en hosting compartido, revisa el archivo [`INSTRUCCIONES_HPANEL.md`](INSTRUCCIONES_HPANEL.md) y el respaldo SQL en `database/database_backup_mysql.sql`.

---

## 📄 Licencia

Este proyecto ha sido desarrollado exclusivamente para **Plásticos JalMex**. Todos los derechos reservados.
