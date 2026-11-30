# Compatibilidad con Hosting Compartido (cPanel / Plesk)
## Catálogo Digital Plásticos JalMex — Fase 5

---

## 1. Requisitos Técnicos del Hosting

El proyecto fue diseñado específicamente para funcionar sin problemas en planes de **hosting compartido estándar** (como Hostinger, SiteGround, Bluehost, GoDaddy, Neubox, Webempresa, etc.) sin requerir VPS ni servidores dedicados.

### 1.1 Requisitos Obligatorios
- **PHP:** Versión 8.2 o superior (PHP 8.2 o PHP 8.3 recomendado).
- **Servidor Web:** Apache 2.4 con módulos activos:
  - `mod_rewrite` (imprescindible para URLs amigables de Laravel).
  - `mod_headers` (para cabeceras de seguridad y caché).
  - `mod_expires` (para compresión y caché de imágenes).
- **Base de Datos:** MySQL 5.7 / 8.0+ o MariaDB 10.3+.
- **Extensiones PHP Requeridas por Laravel:**
  - `pdo_mysql`
  - `mbstring`
  - `openssl`
  - `tokenizer`
  - `xml` / `ctype`
  - `fileinfo` (obligatorio para validación MIME de imágenes)
  - `curl`
  - `session`
  - `bcmath`
- **Extensión PHP Recomendada:**
  - `gd` con soporte WebP (o `imagick`) para compresión de fotografías de envases.

### 1.2 Restricciones Técnicas Superadas (Cero Dependencias Pesadas)
- **NO requiere Node.js en el servidor:** El frontend React + TypeScript se compila localmente antes del despliegue (`npm run build`). Los archivos resultantes son HTML, JS y CSS puros.
- **NO requiere Redis:** Las sesiones y cachés están configuradas para funcionar mediante `database` o `file`.
- **NO requiere Supervisor ni Workers persistentes:** La cola de tareas está configurada como `QUEUE_CONNECTION=sync`.
- **NO requiere Docker:** Arquitectura monolítica estándar compatible con cualquier directorio raíz de cPanel (`public_html`).

---

## 2. Estrategias de Estructura de Directorios en Hosting Compartido

### Opción A (Recomendada): Directorio Raíz Fuera de `public_html`
Para mayor seguridad, los archivos de Laravel se colocan en la raíz del usuario y únicamente la carpeta `public` se vincula a `public_html`.

```text
/home/usuario/
├── plasticos/               <-- Código fuente protegido fuera de la web
│   ├── app/
│   ├── bootstrap/
│   ├── config/
│   ├── database/
│   ├── storage/
│   ├── vendor/
│   ├── .env                <-- Inaccesible desde el navegador
│   └── artisan
└── public_html/             <-- Contenido de la carpeta /public de Laravel
    ├── build/              <-- Assets compilados de Vite
    ├── images/             <-- Fotografías oficiales de productos
    ├── storage/            <-- Enlace simbólico hacia /home/usuario/plasticos/storage/app/public/
    ├── .htaccess           <-- Reglas de Apache y cabeceras
    ├── favicon.ico
    └── index.php           <-- Ajustado para apuntar a ../plasticos/vendor/autoload.php
```

### Opción B: Todo el proyecto dentro de un subdominio o carpeta dedicada
Si cPanel permite configurar la raíz de documentos (Document Root) del dominio principal o subdominio:
- Apuntar el **Document Root** directamente a: `/home/usuario/plasticos/public`.

---

## 3. Manejo del Enlace Simbólico de Almacenamiento (`public/storage`)

En hosting compartido, a veces el acceso SSH está restringido o deshabilitado, impidiendo ejecutar `php artisan storage:link`.

### Solución 1 (Vía SSH):
```bash
php artisan storage:link
```

### Solución 2 (Vía cPanel Terminal / Cron Job):
Crear un Cron Job temporal de un solo disparo:
```bash
ln -s /home/usuario/plasticos/storage/app/public /home/usuario/public_html/storage
```

### Solución 3 (Vía Script PHP de Activación):
Si no hay SSH, crear un archivo temporal `public_html/crear_enlace.php`:
```php
<?php
symlink(__DIR__.'/../storage/app/public', __DIR__.'/storage');
echo is_link(__DIR__.'/storage') ? 'Enlace creado con éxito.' : 'Error al crear enlace.';
```
*(Eliminar el script inmediatamente después de ejecutarlo en el navegador).*
