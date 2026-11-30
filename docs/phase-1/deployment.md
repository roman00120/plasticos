# Guía de Despliegue en Hosting Compartido
## Proyecto: Catálogo Digital Plásticos JalMex
**Fase:** Fase 1 — Análisis, Arquitectura y Diseño UX/UI  
**Versión:** 1.0  
**Fecha:** Noviembre 2026

---

## 1. Requisitos Mínimos de Infraestructura

El sistema ha sido concebido para operar con alto rendimiento y cero fricción en proveedores de hosting compartido convencionales (ej. Hostinger, cPanel, SiteGround, Bluehost, GoDaddy, Neubox, etc.).

| Componente | Requisito Mínimo | Notas de Configuración |
|---|---|---|
| **Servidor Web** | Apache 2.4+ / LiteSpeed / Nginx | Con módulo `mod_rewrite` habilitado (estándar). |
| **Versión PHP** | PHP 8.2 o PHP 8.3 | Seleccionable con 1 clic en cPanel (*PHP Version Selector*). |
| **Extensiones PHP** | `pdo_mysql`, `mbstring`, `xml`, `curl`, `fileinfo`, `gd` o `imagick`, `zip`, `bcmath`, `tokenizer` | Habilitadas por defecto en el 99% de los hostings. |
| **Base de Datos** | MySQL 5.7+ o MariaDB 10.3+ | Con cotejo recomendado `utf8mb4_unicode_ci`. |
| **Acceso al Servidor** | SSH (Terminal) o SFTP/FTP + phpMyAdmin | SSH agiliza la ejecución de comandos Artisan. |
| **Directorio Raíz Web** | Capacidad de apuntar el dominio a `/public` | Requisito estándar para aislamiento de seguridad. |

> [!IMPORTANT]
> **Sin Dependencias de Servidores Persistentes:**
> - NO se requiere un servidor Node.js ejecutándose en producción. Los activos de React se compilan en tiempo de pre-despliegue mediante Vite.
> - NO se requiere un servidor Redis ni Memcached.
> - NO se requieren contenedores Docker ni configuraciones de Kubernetes.

---

## 2. Modelos de Estructura de Directorios en Hosting Compartido

En los entornos de hosting compartido existen dos escenarios típicos de configuración según las libertades del panel de control:

### Escenario A: Panel con DocumentRoot Personalizable (Recomendado)
Permite asignar directamente el subdirectorio `/public` como la raíz web del dominio:
```
/home/usuario/
└── plasticos/                   <- Raíz del repositorio Laravel
    ├── app/
    ├── bootstrap/
    ├── config/
    ├── database/
    ├── public/                  <- DOCUMENT ROOT DEL DOMINIO (www.plasticosjalmex.com)
    │   ├── index.php
    │   ├── build/ (CSS/JS compilados)
    │   └── storage -> /home/usuario/plasticos/storage/app/public
    ├── resources/
    ├── routes/
    ├── storage/
    └── .env
```

### Escenario B: Panel con DocumentRoot Rígido (`public_html`)
Si el hosting no permite cambiar la ruta pública del dominio principal y exige que todo resida en `public_html`:
1. El código de la aplicación se ubica en un directorio privado fuera de la web: `/home/usuario/laravel_app/`.
2. El contenido de la carpeta `public/` de Laravel se traslada o enlaza directamente a `/home/usuario/public_html/`.
3. Se actualizan las dos líneas de ruta en `public_html/index.php`:
   ```php
   require __DIR__.'/../laravel_app/vendor/autoload.php';
   $app = require_once __DIR__.'/../laravel_app/bootstrap/app.php';
   ```

---

## 3. Procedimiento Detallado de Despliegue (Paso a Paso)

```mermaid
flowchart LR
    A["1. Compilación Vite (Local/CI)"] --> B["2. Empaquetado / Subida por Git/SFTP"]
    B --> C["3. Base de Datos en cPanel"]
    C --> D["4. Configuración .env"]
    D --> E["5. Composer Install"]
    E --> F["6. Migraciones y Seeders"]
    F --> G["7. Storage Link y Caché"]
    G --> H["8. SSL y Verificación Final"]
```

### Paso 1: Compilación de React y TypeScript con Vite
Dado que el hosting compartido no mantiene Node.js en ejecución, la compilación de activos de frontend se ejecuta antes de la publicación (en la máquina de desarrollo o mediante un pipeline de GitHub Actions):
```bash
# En el entorno local:
npm run build
```
Esto genera la carpeta optimizada `public/build/` con el manifiesto `manifest.json`, los chunks de JavaScript y la hoja de estilo minificada de Tailwind CSS.

---

### Paso 2: Creación de la Base de Datos MySQL
1. Acceder al panel de hosting (cPanel / Plesk).
2. Ir a **Bases de Datos MySQL** (o *MySQL Database Wizard*).
3. Crear una nueva base de datos (ej. `jalmex_catalogo`).
4. Crear un usuario de base de datos con contraseña robusta (ej. `jalmex_dbuser`).
5. Asignar el usuario a la base de datos otorgando **TODOS LOS PRIVILEGIOS**.

---

### Paso 3: Publicación de Archivos al Servidor
Existen dos métodos seguros:
- **Método 1 (SSH / Git - Recomendado):**
  Conectarse por SSH a la cuenta de hosting y clonar el repositorio:
  ```bash
  ssh usuario@tudominio.com
  git clone https://github.com/empresa/plasticos.git /home/usuario/plasticos
  cd /home/usuario/plasticos
  ```
- **Método 2 (SFTP / ZIP):**
  Generar un archivo ZIP del proyecto (excluyendo `node_modules` y `.git`), subirlo mediante el Administrador de Archivos de cPanel y descomprimirlo en el directorio de destino.

---

### Paso 4: Configuración del Archivo de Entorno (`.env`)
En la raíz de la aplicación en el servidor:
```bash
cp .env.example .env
nano .env
```
Configurar las variables de producción:
```ini
APP_NAME="Plásticos JalMex"
APP_ENV=production
APP_KEY=base64:GENERAR_CON_ARTISAN_KEY_GENERATE
APP_DEBUG=false
APP_URL=https://www.plasticosjalmex.com

# Persistencia en MySQL
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=jalmex_catalogo
DB_USERNAME=jalmex_dbuser
DB_PASSWORD="PasswordSeguro2026!#"

# Almacenamiento local
FILESYSTEM_DISK=public

# Sesiones por archivos locales (compatible con cPanel)
SESSION_DRIVER=file
CACHE_STORE=file
QUEUE_CONNECTION=sync

# Parámetros por defecto de WhatsApp comercial
WHATSAPP_PHONE=523312345678
```

---

### Paso 5: Instalación de Dependencias de PHP
En la consola SSH del hosting:
```bash
composer install --no-dev --optimize-autoloader
php artisan key:generate
```

---

### Paso 6: Ejecución de Migraciones y Datos Iniciales
Crea la estructura de tablas y carga las categorías iniciales, datos de prueba y usuario administrador:
```bash
# Ejecutar migraciones de estructura:
php artisan migrate --force

# Cargar usuario administrador inicial y configuración comercial:
php artisan db:seed --force
```

---

### Paso 7: Configuración del Enlace Simbólico de Almacenamiento
Para que las imágenes subidas por el panel de control sean accesibles públicamente:
```bash
php artisan storage:link
```
*Si el hosting restringe la función PHP `symlink` por SSH, se puede crear un script temporal de un solo uso o un enlace relativo en el Administrador de Archivos.*

---

### Paso 8: Optimización de Rendimiento en Producción
Acelera drásticamente los tiempos de respuesta en hosting compartido cacheando las configuraciones y rutas de Laravel:
```bash
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

---

### Paso 9: Activación de Certificado SSL / HTTPS
1. En cPanel, acceder a **SSL/TLS Status** o **Let's Encrypt SSL**.
2. Emitir e instalar el certificado gratuito Let's Encrypt para el dominio principal y el subdominio `www`.
3. Verificar en el archivo `public/.htaccess` que la redirección a HTTPS esté forzada:
   ```apache
   RewriteEngine On
   RewriteCond %{HTTPS} off
   RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
   ```

---

## 4. Permisos de Archivos Recomendados en Hosting Compartido

Para evitar errores `500 Internal Server Error` y garantizar la seguridad:
```bash
find /home/usuario/plasticos -type f -exec chmod 644 {} \;
find /home/usuario/plasticos -type d -exec chmod 755 {} \;
chmod -R 775 storage bootstrap/cache
```

---

## 5. Matriz de Diagnóstico y Solución de Problemas Comunes

| Síntoma | Causa Frecuente | Solución |
|---|---|---|
| **Pantalla en blanco o Error 500** | Permisos insuficientes en `storage/` o `APP_KEY` ausente. | Verificar que `storage/` y `bootstrap/cache/` tengan permisos `775`. Ejecutar `php artisan key:generate`. Revisar `storage/logs/laravel.log`. |
| **Imágenes de productos rotas (404)** | El symlink `public/storage` no está creado o apunta a una ruta absoluta incorrecta. | Eliminar `public/storage` y volver a ejecutar `php artisan storage:link`. |
| **Estilos o scripts no cargan** | `APP_URL` no coincide con el dominio real con HTTPS. | Ajustar `APP_URL=https://tudominio.com` en `.env` y ejecutar `php artisan config:cache`. |
| **Error en migración: "Specified key was too long"** | Versión de MySQL antigua (menor a 5.7.7) sin soporte utf8mb4 amplio. | Agregar en `app/Providers/AppServiceProvider.php`: `\Illuminate\Support\Facades\Schema::defaultStringLength(191);`. |
