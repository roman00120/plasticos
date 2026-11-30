# Procedimiento de Respaldos y Recuperación ante Desastres
## Catálogo Digital Plásticos JalMex — Fase 5

---

## 1. Política de Respaldos para el Propietario

Para proteger el catálogo contra fallos de hardware en el hosting, errores operativos o ataques externos, se recomienda mantener tres tipos de copias de seguridad periódicas:

| Elemento | Contenido Crítico | Frecuencia Sugerida |
| :--- | :--- | :--- |
| **Base de Datos** | Tablas de productos, categorías, imágenes, usuarios, configuraciones comerciales y auditoría. | **Diaria o Semanal** (o tras cada actualización masiva de productos). |
| **Archivos de Medios** | Directorio `storage/app/public/` (fotografías subidas de envases). | **Semanal o Mensual** (tras subir nuevos lotes de fotos). |
| **Código y Configuración** | Archivo `.env`, código fuente de Laravel, plantillas y compilación de Vite. | **Tras cada versión / cambio de código**. |

---

## 2. Procedimientos de Respaldo (Scripts y Comandos)

### 2.1 Respaldo de Base de Datos MySQL / MariaDB

#### Vía Terminal SSH (mysqldump):
```bash
# Exportar base de datos completa con compresión gzip
mysqldump -u usuario_cpanel -p --single-transaction --quick --default-character-set=utf8mb4 nombre_bd | gzip > backup_bd_$(date +%Y%m%d_%H%M%S).sql.gz
```

#### Vía cPanel:
1. Iniciar sesión en cPanel.
2. Ir a **Archivos > Copias de seguridad (Backup)** o **phpMyAdmin**.
3. En phpMyAdmin, seleccionar la base de datos de Plásticos JalMex.
4. Hacer clic en la pestaña **Exportar**, seleccionar método **Rápido** y formato **SQL**.
5. Guardar el archivo `.sql` en una ubicación segura fuera del servidor.

---

### 2.2 Respaldo de Archivos Multimedia (Fotografías de Envases)

#### Vía Terminal SSH (tar):
```bash
# Comprimir la carpeta de almacenamiento de imágenes
tar -czvf backup_images_$(date +%Y%m%d).tar.gz storage/app/public/
```

#### Vía Administrador de Archivos de cPanel:
1. Navegar hasta `plasticos/storage/app/public/`.
2. Seleccionar las carpetas `products` y `categories`.
3. Hacer clic en **Comprimir (Compress)** y elegir formato `ZIP`.
4. Descargar el archivo `.zip` resultante a la computadora local.

---

## 3. Procedimiento de Restauración ante Desastres (Disaster Recovery)

En caso de requerir restaurar el sistema en un nuevo hosting o recuperar el catálogo tras un incidente:

### Paso 1: Restaurar la Base de Datos
```bash
# Descomprimir e importar dump de MySQL
gunzip < backup_bd_20261129.sql.gz | mysql -u usuario_cpanel -p nombre_bd
```
*(O utilizar la función "Importar" en phpMyAdmin).*

### Paso 2: Restaurar Imágenes
```bash
tar -xzvf backup_images_20261129.tar.gz -C storage/app/public/
```
*(O descomprimir el archivo `.zip` en `storage/app/public/`).*

### Paso 3: Regenerar Enlace Simbólico y Cachés
```bash
php artisan storage:link
php artisan config:clear
php artisan cache:clear
php artisan route:clear
php artisan view:clear

php artisan config:cache
php artisan route:cache
php artisan view:cache
```

### Paso 4: Comprobación de Integridad
Verificar que la página principal cargue los productos y que las imágenes se visualicen correctamente sin errores 404.
