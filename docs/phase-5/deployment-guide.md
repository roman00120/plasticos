# Guía Paso a Paso de Despliegue en Producción
## Catálogo Digital Plásticos JalMex — Fase 5

---

> [!IMPORTANT]
> **REGLA DE SEGURIDAD OBLIGATORIA:**  
> Esta guía describe el procedimiento que deberá ejecutar el propietario o su administrador de sistemas cuando autoricen la publicación definitiva.  
> **El asistente NO se conectará ni publicará nada en el hosting.**

---

## 1. Preparación Local Previa a la Subida

Antes de subir los archivos al servidor de hosting compartido, ejecuta en tu máquina local:

```bash
# 1. Instalar dependencias de producción de PHP (sin herramientas de desarrollo)
composer install --no-dev --optimize-autoloader

# 2. Compilar los assets frontend en modo producción con Vite
npm run build

# 3. Comprobar que la carpeta public/build/ contenga los archivos manifest.json, css y js
```

---

## 2. Preparación del Hosting en cPanel o Plesk

1. **Crear Base de Datos MySQL:**
   - En cPanel, ir a **Bases de datos MySQL**.
   - Crear una base de datos nueva: ej. `jalmex_catalog`.
   - Crear un usuario de base de datos con contraseña fuerte: ej. `jalmex_dbuser`.
   - Asociar el usuario a la base de datos y otorgar **TODOS LOS PRIVILEGIOS**.

2. **Configurar Dominio y Raíz Web:**
   - Si tienes cPanel con permisos para editar la raíz de documentos (Document Root), apunta el dominio `plasticosjalmex.com` al directorio:  
     `/home/usuario/plasticos/public`
   - Si el hosting te obliga a usar la carpeta fija `public_html`, utiliza la **Estructura Segura de Dos Carpetas**:
     - Coloca el proyecto Laravel en `/home/usuario/plasticos`.
     - Mueve o enlaza el contenido de `/home/usuario/plasticos/public/*` dentro de `/home/usuario/public_html/`.

---

## 3. Subida de Archivos al Servidor

Sube los archivos mediante SFTP o el Administrador de Archivos de cPanel en un archivo `.zip`:

**Carpetas y Archivos que DEBEN subirse:**
- `app/`
- `bootstrap/`
- `config/`
- `database/`
- `public/` (incluyendo `public/build/` y `public/images/`)
- `resources/views/`
- `routes/`
- `storage/`
- `vendor/`
- `artisan`
- `composer.json`

**Carpetas y Archivos que NO deben subirse:**
- `node_modules/` (innecesario en el servidor, pesa cientos de megabytes)
- `.env` local (se creará uno nuevo específico para el servidor)
- `.git/` (si existe)
- `tests/` (no se ejecutan en producción)

---

## 4. Configuración del Archivo `.env` en el Servidor

Crea el archivo `.env` en la raíz del proyecto (`/home/usuario/plasticos/.env`) basándote en la plantilla de `docs/phase-5/production-configuration.md`:

```dotenv
APP_NAME="Plásticos JalMex"
APP_ENV=production
APP_KEY=
APP_DEBUG=false
APP_URL=https://plasticosjalmex.com

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=jalmex_catalog
DB_USERNAME=jalmex_dbuser
DB_PASSWORD=ContraseñaFuerteCreadaEnCpanel

SESSION_DRIVER=database
SESSION_SECURE_COOKIE=true
SESSION_HTTP_ONLY=true
SESSION_SAME_SITE=lax
```

---

## 5. Inicialización de la Aplicación (Vía SSH o Terminal cPanel)

Ejecuta en la raíz de la aplicación:

```bash
# 1. Generar la clave criptográfica única de la aplicación
php artisan key:generate

# 2. Ejecutar las migraciones de base de datos
php artisan migrate --force

# 3. Sembrar los datos oficiales (Roles, Permisos, 10 Categorías, 6 Productos y Ajustes)
php artisan db:seed --force

# 4. Crear el enlace simbólico de almacenamiento público
php artisan storage:link

# 5. Compilar cachés de alto rendimiento
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

---

## 6. Configuración de Permisos de Archivos (Linux)

Asegúrate de que el servidor web Apache pueda escribir en las carpetas necesarias:

```bash
chmod -R 755 /home/usuario/plasticos/storage
chmod -R 755 /home/usuario/plasticos/bootstrap/cache
```

---

## 7. Configuración del Certificado SSL (HTTPS)

1. En cPanel, ir a **SSL/TLS Status** o **Let's Encrypt SSL**.
2. Emitir e instalar un certificado SSL gratuito para el dominio (`plasticosjalmex.com` y `www.plasticosjalmex.com`).
3. Activar **Force HTTPS Redirect** en cPanel para que todas las peticiones HTTP se redirijan automáticamente a HTTPS.

---

## 8. Verificación Post-Instalación

1. Abrir `https://plasticosjalmex.com` en el navegador.
2. Comprobar que el Hero Banner muestre la imagen oficial de los envases.
3. Comprobar que las 10 categorías muestren sus imágenes oficiales.
4. Comprobar que los 6 productos destacados muestren sus fotos y el botón rojo `Consultar por WhatsApp`.
5. Probar el botón de WhatsApp desde un teléfono móvil para verificar que abra la conversación con el número comercial configurado.
6. Entrar a `https://plasticosjalmex.com/admin/login` e iniciar sesión con la cuenta de Superadministrador para validar el acceso al panel.
