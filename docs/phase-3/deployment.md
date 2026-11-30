# Guía de Despliegue del Sitio Público — Plásticos JalMex

## 1. Preparación de Producción en Entorno Local

Antes de transferir cambios al servidor de hosting compartido, compila la suite de activos públicos y administrativos con Vite:

```bash
npm run build
```

Esto generará los chunks actualizados en `public/build/` y el manifiesto `manifest.json`.

---

## 2. Comandos de Activación en el Servidor (Hosting Compartido)

Una vez subidos los archivos al servidor vía SSH o Administrador de Archivos de cPanel:

### Paso 1: Ejecutar Semillas de Productos de Línea
Para poblar el catálogo público con los modelos de envases estándar:

```bash
php artisan db:seed --class=ProductSeeder --force
```

### Paso 2: Verificar Enlace Simbólico de Almacenamiento
Asegurarse de que el symlink hacia `storage/app/public` esté operativo para servir las fotos de productos:

```bash
php artisan storage:link
```

### Paso 3: Optimizar Caché de Producción
Acelera las respuestas de Laravel en hosting compartido pre-compilando rutas, vistas y configuraciones:

```bash
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

---

## 3. Lista de Verificación en Producción

1. Ingresar a la raíz del dominio `https://plasticosjalmex.com/`.
2. Comprobar que el banner principal y los 10 accesos a categorías carguen con diseño fluido.
3. Ingresar a `/catalogo` y probar el buscador por texto y el selector de ordenamiento.
4. Ingresar a una categoría (`/categorias/botellas`) y probar el filtrado de subcategorías.
5. Abrir una ficha de producto (`/producto/...`) y verificar que al pulsar *"Cotizar por WhatsApp"* se abra el chat con el SKU y nombre prellenados.
6. Probar la navegación desde un teléfono móvil para validar la adaptabilidad de las tarjetas y el botón flotante de WhatsApp.
7. Comprobar que `https://plasticosjalmex.com/sitemap.xml` y `https://plasticosjalmex.com/robots.txt` respondan correctamente.
8. Ingresar a `https://plasticosjalmex.com/admin/login` para corroborar que el panel administrativo de la Fase 2 continúe operando con normalidad.
