# Guía de Despliegue en Hosting Compartido — Plásticos JalMex

## 1. Requisitos del Servidor en Hosting Compartido

El proyecto está diseñado para funcionar en cualquier proveedor de hosting compartido convencional (cPanel, Plesk, Hostinger, Siteground, Neubox, etc.) que cuente con:
- **PHP:** Versión 8.2 o 8.3.
- **Extensiones de PHP requeridas:** `pdo_mysql`, `gd`, `fileinfo`, `mbstring`, `openssl`, `tokenizer`, `xml`, `ctype`, `curl`.
- **Base de Datos:** MySQL 5.7+ o MariaDB 10.3+ con phpMyAdmin.
- **Acceso:** Terminal SSH o Administrador de Archivos de cPanel con capacidad de ejecutar comandos Composer y Artisan.
- **Configuración de Document Root:** Apuntando a la carpeta `/public` del proyecto.

---

## 2. Proceso de Compilación de Producción (Frontend)

En el entorno local de desarrollo, compila los activos estáticos de React, TypeScript y Tailwind CSS antes de subir el proyecto:

```bash
npm run build
```

Esto generará el directorio optimizado `public/build/` con el manifiesto `manifest.json`, los scripts minificados y las hojas de estilo compiladas. **No se requiere Node.js en el servidor de producción.**

---

## 3. Pasos de Instalación en el Servidor de Producción

### Paso 1: Subir Archivos al Servidor
Subir todo el código fuente al directorio raíz del hosting (ejemplo: `/home/usuario/plasticos/`), asegurándose de que la carpeta raíz pública de Apache/Nginx (`public_html` o `www`) sea un enlace simbólico a `/home/usuario/plasticos/public` o que el DocumentRoot apunte directamente a `/home/usuario/plasticos/public`.

### Paso 2: Configurar el Archivo `.env`
Crear el archivo `.env` basado en `.env.example` con los datos de producción:

```ini
APP_NAME="Plásticos JalMex"
APP_ENV=production
APP_KEY=base64:... (generada con php artisan key:generate)
APP_DEBUG=false
APP_URL=https://plasticosjalmex.com

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=nombre_base_datos
DB_USERNAME=usuario_base_datos
DB_PASSWORD=contrasena_segura

SESSION_DRIVER=database
CACHE_STORE=file
QUEUE_CONNECTION=sync
FILESYSTEM_DISK=public
```

### Paso 3: Instalar Dependencias de Backend
Ejecutar Composer en modo de optimización para producción:

```bash
composer install --no-dev --optimize-autoloader
```

### Paso 4: Ejecutar Migraciones y Semillas Iniciales
Crear la estructura de tablas y cargar roles, permisos, categorías y configuraciones:

```bash
php artisan migrate --force
php artisan db:seed --force
```

### Paso 5: Crear el Superadministrador Maestro
Generar el usuario con acceso total al panel:

```bash
php artisan jalmex:superadmin
```
*(Opcionalmente especificar parámetros: `php artisan jalmex:superadmin --name="Director General" --email="admin@plasticosjalmex.com" --password="PasswordSegura2026!"`)*

### Paso 6: Crear el Enlace Simbólico de Almacenamiento
Para que las imágenes subidas a `storage/app/public` sean servidas públicamente:

```bash
php artisan storage:link
```
*(Si el hosting compartido no permite symlinks vía SSH, se puede habilitar una ruta alternativa en `routes/web.php` o crear un archivo PHP temporal que ejecute `symlink('../storage/app/public', 'storage');`)*.

### Paso 7: Optimizar Caché de Laravel
Para máximo rendimiento en el servidor compartido:

```bash
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

---

## 4. Verificación Post-Despliegue

1. Ingresar a `https://plasticosjalmex.com/admin/login`.
2. Iniciar sesión con las credenciales del Superadministrador.
3. Verificar que el Dashboard muestre las 10 categorías sembradas.
4. Crear un producto de prueba y adjuntar una imagen.
5. Probar el cambio de estado (Publicado/Borrador).
6. Verificar que el enlace de WhatsApp contenga el número y mensaje de prueba configurados.
