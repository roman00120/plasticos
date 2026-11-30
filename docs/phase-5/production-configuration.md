# Configuración de Producción
## Catálogo Digital Plásticos JalMex — Fase 5

---

## 1. Plantilla Oficial de Producción (`.env`)

A continuación se detalla la configuración recomendada para el archivo `.env` en el servidor de producción.

> [!CAUTION]
> Nunca modifiques ni sobrescribas el archivo `.env` directamente en producción sin verificar antes que exista un respaldo de la clave `APP_KEY`.

```dotenv
# Configuración Básica de la Aplicación
APP_NAME="Plásticos JalMex"
APP_ENV=production
APP_KEY=base64:GENERA_TU_CLAVE_CON_ARTISAN_KEY_GENERATE
APP_DEBUG=false
APP_TIMEZONE=America/Mexico_City
APP_URL=https://plasticosjalmex.com

# Idioma y Localización
APP_LOCALE=es
APP_FALLBACK_LOCALE=es
APP_FAKER_LOCALE=es_MX

APP_MAINTENANCE_DRIVER=file

# Seguridad de Contraseñas
BCRYPT_ROUNDS=12

# Registro de Errores (Solo errores críticos en producción)
LOG_CHANNEL=stack
LOG_STACK=single
LOG_LEVEL=error

# Conexión MySQL / MariaDB de Producción
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=cpaneluser_plasticos
DB_USERNAME=cpaneluser_dbuser
DB_PASSWORD=ContraseñaMuySeguraYAleatoria123!

# Configuración de Sesiones Seguras
SESSION_DRIVER=database
SESSION_LIFETIME=120
SESSION_ENCRYPT=false
SESSION_PATH=/
SESSION_DOMAIN=null
SESSION_SECURE_COOKIE=true
SESSION_HTTP_ONLY=true
SESSION_SAME_SITE=lax

# Almacenamiento y Colas
BROADCAST_CONNECTION=log
FILESYSTEM_DISK=public
QUEUE_CONNECTION=sync

# Caché en Sistema de Archivos
CACHE_STORE=file
CACHE_PREFIX=jalmex_prod_

# Configuración de Correo SMTP Corporativo
MAIL_MAILER=smtp
MAIL_HOST=mail.plasticosjalmex.com
MAIL_PORT=465
MAIL_USERNAME=contacto@plasticosjalmex.com
MAIL_PASSWORD=ContraseñaDelCorreoAqui
MAIL_ENCRYPTION=ssl
MAIL_FROM_ADDRESS="contacto@plasticosjalmex.com"
MAIL_FROM_NAME="Plásticos JalMex"

# Vite (Compilado en modo producción)
VITE_APP_NAME="${APP_NAME}"
```

---

## 2. Parámetros Críticos de Seguridad Verificados

1. **`APP_DEBUG=false`:**
   - Evita que los visitantes o atacantes vean el stack trace de errores, variables de entorno, rutas internas o credenciales en caso de excepción del sistema.
2. **`APP_ENV=production`:**
   - Desactiva herramientas de diagnóstico locales como Ignition y habilita el modo estricto de producción.
3. **`APP_URL=https://...`:**
   - Garantiza que las URLs canónicas, sitemaps y enlaces compartidos en WhatsApp utilicen el protocolo seguro HTTPS.
4. **`SESSION_SECURE_COOKIE=true`:**
   - Obliga a los navegadores a transmitir las cookies de autenticación exclusivamente a través de canales cifrados HTTPS.
5. **`LOG_LEVEL=error`:**
   - Previene el llenado excesivo de los archivos de log en disco, registrando únicamente eventos críticos o fallos del servidor.
