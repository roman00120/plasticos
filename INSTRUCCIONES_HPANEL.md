# GUÍA DE PUBLICACIÓN EN HOSTINGER (hPanel) — PLÁSTICOS JALMEX

Este paquete de despliegue en la carpeta `publish/` está **100% preparado y optimizado** para ser copiado y pegado directamente en el hosting compartido de **Hostinger con hPanel**.

> **No requiere SSH, Node.js ni Composer en el servidor**:
> - Las dependencias de PHP (`vendor/`) ya están completamente instaladas y optimizadas.
> - Los assets de React, TypeScript, CSS e Inertia (`public_html/build/`) ya están compilados para producción.
> - La base de datos MySQL (`database_backup_mysql.sql`) ya contiene todas las tablas, roles, permisos, categorías, productos y configuraciones listas para importar.
> - Las imágenes del catálogo ya están ubicadas físicamente en `public_html/storage/` para garantizar visibilidad sin necesidad de enlaces simbólicos (`symlink`).

---

## 📁 Estructura del Paquete `publish/`

```text
publish/
├── database_backup_mysql.sql           <-- Base de datos completa para importar en phpMyAdmin
├── .env.production                     <-- Plantilla de configuración de producción
├── INSTRUCCIONES_HPANEL.md              <-- Esta guía paso a paso
│
├── public_html/                        <-- Contenido para la carpeta pública de Hostinger
│   ├── build/                          <-- JS y CSS compilados de producción (Vite + React)
│   ├── images/                         <-- Logotipo e imágenes estáticas
│   ├── storage/                        <-- Fotografías de productos y categorías (físicas)
│   ├── .htaccess                       <-- Reglas Apache/LiteSpeed, caché y seguridad
│   ├── favicon.ico                     <-- Icono del sitio
│   ├── index.php                       <-- Punto de entrada con autodetección de rutas
│   └── robots.txt                      <-- Reglas para motores de búsqueda
│
├── laravel_core/                       <-- Núcleo del sistema (Backend seguro de Laravel)
│   ├── app/                            <-- Controladores, Modelos, Servicios
│   ├── bootstrap/                      <-- Arranque y caché de Laravel
│   ├── config/                         <-- Configuraciones del sistema
│   ├── database/                       <-- Migraciones y seeders de respaldo
│   ├── resources/                      <-- Vistas y plantillas
│   ├── routes/                         <-- Rutas web y de administración
│   ├── storage/                        <-- Logs, sesiones y caché
│   ├── vendor/                         <-- Dependencias de PHP (Laravel 11, etc.)
│   ├── .env.production                 <-- Archivo para renombrar a .env
│   ├── artisan                         <-- CLI de Laravel
│   ├── composer.json                   <-- Manifiesto de paquetes
│   └── composer.lock                   <-- Bloqueo de versiones
│
└── OPCION_TODO_DENTRO_DE_PUBLIC_HTML/   <-- Método alternativo si no tienes acceso fuera de public_html
    ├── .htaccess                       <-- Redireccionador a public_html/
    └── LEEME.txt                       <-- Instrucciones de la opción alternativa
```

---

## 🚀 PASO A PASO PARA SUBIR A HOSTINGER

### PASO 1: Crear la Base de Datos MySQL en hPanel
1. Inicia sesión en tu cuenta de **Hostinger** y accede al **hPanel** de tu dominio.
2. En el menú lateral o buscador, ve a **Bases de datos** -> **Gestión de Bases de Datos**.
3. En la sección **Crear una nueva base de datos MySQL y usuario**:
   - **Nombre de la base de datos:** Escribe un nombre (por ejemplo `jalmex_db`). Hostinger le agregará un prefijo automático, quedando algo como: `u123456789_jalmex_db`.
   - **Nombre de usuario:** Escribe un usuario (por ejemplo `jalmex_user`). Hostinger le agregará el prefijo: `u123456789_jalmex_user`.
   - **Contraseña:** Genera una contraseña segura y **anótala**.
4. Haz clic en el botón **Crear**.

---

### PASO 2: Importar la Base de Datos en phpMyAdmin
1. En la misma pantalla de Bases de Datos en Hostinger, localiza la base de datos que acabas de crear en la lista inferior.
2. Haz clic en el botón **Ingresar a phpMyAdmin** que aparece a la derecha.
3. Una vez dentro de phpMyAdmin, asegúrate de estar posicionado sobre la base de datos (haz clic en su nombre en la columna izquierda).
4. Haz clic en la pestaña superior **Importar**.
5. En **Seleccionar archivo**, haz clic en *Seleccionar archivo* / *Examinar* y elige el archivo:
   `publish/database_backup_mysql.sql`
6. Deja las opciones por defecto (formato SQL, UTF-8) y ve al final de la página.
7. Haz clic en **Importar** (o **Continuar**).
8. Verás un mensaje verde de confirmación: *"La importación se ejecutó exitosamente (11 tablas creadas y datos insertados)"*.

---

### PASO 3: Subir los Archivos mediante el Administrador de Archivos
*(Este es el método profesional y más seguro, colocando el núcleo del sistema fuera de la raíz web)*.

1. En el **hPanel** de Hostinger, ve a **Archivos** -> **Administrador de Archivos** (haz clic en *Acceder a los archivos de [tudominio.com]*).
2. Verás la carpeta raíz de tu dominio (habitualmente contiene carpetas como `public_html`, `.cagefs`, etc.).
3. **Subir el núcleo seguro (`laravel_core`)**:
   - Estando en la carpeta raíz (al mismo nivel que la carpeta `public_html`, **NO** adentro de ella):
   - Sube la carpeta completa **`laravel_core`** de este paquete (puedes comprimir `laravel_core` en un archivo `.zip`, subirlo y usar la opción *Extraer* del Administrador de Archivos de Hostinger para subirlo en segundos).
4. **Subir los archivos públicos (`public_html`)**:
   - Entra a la carpeta **`public_html`** de tu hosting en Hostinger (si hay un archivo inicial como `default.php`, bórralo o cámbiale el nombre).
   - Sube **TODO el contenido que está DENTRO** de la carpeta `publish/public_html/` de este paquete:
     - `build/` (carpeta completa)
     - `images/` (carpeta completa)
     - `storage/` (carpeta completa)
     - `.htaccess` *(¡Muy importante! En Hostinger asegúrate de tener activada la opción de ver archivos ocultos si no lo ves)*
     - `favicon.ico`
     - `index.php`
     - `robots.txt`

---

### PASO 4: Configurar el archivo `.env`
1. En el Administrador de Archivos de Hostinger, entra a la carpeta **`laravel_core`**.
2. Localiza el archivo **`.env.production`** y renómbralo a **`.env`** (haz clic derecho -> *Renombrar* / *Rename*).
3. Haz doble clic en el archivo `.env` para editarlo con el editor de Hostinger.
4. Modifica las siguientes líneas con los datos reales de tu hosting:

```dotenv
APP_NAME="Plásticos JalMex"
APP_ENV=production
APP_KEY=base64:5H1etekNT+Dp5ElNaIDn5oBRtiPVLUyol9wwMslhUyM=
APP_DEBUG=false
APP_URL=https://tudominio.com

# BASE DE DATOS MYSQL (Datos creados en el PASO 1)
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=u123456789_jalmex_db
DB_USERNAME=u123456789_jalmex_user
DB_PASSWORD=LaContraseñaQueCreasteEnElPaso1
```

5. Haz clic en **Guardar** (Save) y cierra el editor.

---

### PASO 5: Verificar Versión de PHP y Permisos
1. En el hPanel de Hostinger, ve a **Avanzado** -> **Configuración de PHP**.
2. Verifica que tu dominio esté usando **PHP 8.2** o **PHP 8.3** (ambas son 100% compatibles con Laravel 11).
3. Verifica que las extensiones `pdo_mysql`, `mbstring`, `openssl`, `tokenizer`, `xml`, `ctype`, `json`, `bcmath` y `fileinfo` estén activas (en Hostinger vienen activas por defecto).
4. En el Administrador de Archivos, comprueba que las carpetas:
   - `laravel_core/storage/`
   - `laravel_core/bootstrap/cache/`
   tengan permisos de escritura `755` (en Hostinger esto ya viene configurado de forma predeterminada).

---

### PASO 6: ¡Listo! Accede a tu Sistema

Una vez completados los pasos anteriores, abre tu navegador web:

- 🌐 **Sitio Público y Catálogo:**  
  `https://tudominio.com`  
  `https://tudominio.com/catalogo`

- 🛒 **Carrito de Cotización por WhatsApp:**  
  `https://tudominio.com/cotizacion`

- 🔐 **Panel Administrativo (Acceso de Control):**  
  `https://tudominio.com/admin/login`

#### Credenciales del Superadministrador Preconfigurado:
- **Correo Electrónico:** `admin@plasticosjalmex.com`
- **Contraseña Inicial Privada:** `Jalmex@2026#Secure!X9k`

> **Recomendación de seguridad**: Puedes cambiar esta contraseña en cualquier momento desde el módulo **Usuarios** en el panel o ejecutando por SSH en la carpeta del núcleo:  
> `php artisan jalmex:superadmin --name="Director" --email="admin@plasticosjalmex.com" --password="TuNuevaPassword"`

---

## 🛠️ Preguntas Frecuentes y Solución de Problemas

### 1. ¿Qué hago si veo un "Error 500" al entrar al sitio?
- Revisa el archivo `laravel_core/.env` y asegúrate de que el nombre de la base de datos, usuario y contraseña de MySQL sean exactamente los de Hostinger (recuerda que Hostinger agrega un prefijo numérico como `u123456789_`).
- Revisa el log de errores de Laravel en:  
  `laravel_core/storage/logs/laravel.log`.

### 2. ¿Qué pasa si las imágenes de los productos no se ven?
- Este paquete ya incluye la carpeta física `public_html/storage/products` y `public_html/storage/categories` con sus respectivas fotos, por lo que las imágenes cargan de inmediato sin necesidad de crear enlaces simbólicos (`symlink`).

### 3. ¿Cómo cambio el número de WhatsApp comercial?
- Ingresa al panel administrativo en `https://tudominio.com/admin/login`, haz clic en **Configuración**, y podrás cambiar el número telefónico de WhatsApp, horarios de atención, mensaje de bienvenida y correo de contacto sin tocar código.

### 4. ¿Qué hago si mi hosting no me permite subir carpetas fuera de `public_html`?
- Revisa la carpeta `publish/OPCION_TODO_DENTRO_DE_PUBLIC_HTML/` incluida en este paquete. Sigue las instrucciones del archivo `LEEME.txt` para desplegar todo dentro de `public_html` usando el archivo `.htaccess` provisto.
