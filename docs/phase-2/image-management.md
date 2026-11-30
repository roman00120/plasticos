# Gestión y Optimización de Imágenes — Plásticos JalMex

## 1. Arquitectura de Almacenamiento Local

Para garantizar total compatibilidad con hosting compartido tradicional y eliminar cualquier costo recurrente de servicios cloud externos (como AWS S3 o Cloudinary), todas las fotografías y activos multimedia se administran localmente a través del disco `public` de **Laravel Storage**:

- **Ruta de Almacenamiento Físico:** `storage/app/public/products/` y `storage/app/public/categories/`.
- **Ruta Pública Accesible:** `public/storage/products/` y `public/storage/categories/` (habilitada mediante el enlace simbólico `php artisan storage:link`).

---

## 2. Servicio de Optimización (`ImageOptimizationService.php`)

Para optimizar los tiempos de carga en navegadores de escritorio y dispositivos móviles, se diseñó e implementó la clase `ImageOptimizationService`:

```mermaid
flowchart TD
    A[Archivo Subido por Usuario: JPG/PNG/WebP] --> B{¿Extensión PHP GD disponible y soporta WebP?}
    B -- Sí --> C[Carga imagen en memoria con GD]
    C --> D{¿Ancho > 1200px o Alto > 1200px?}
    D -- Sí --> E[Redimensiona manteniendo relación de aspecto]
    D -- No --> F[Conserva resolución original]
    E --> G[Codifica a formato WebP con calidad 85%]
    F --> G
    G --> H[Guarda en public/storage/{directorio}/{hash}.webp]
    B -- No GD --> I[Guarda archivo original de forma segura con extensión validada]
```

### Código Clave del Servicio:
```php
// app/Services/ImageOptimizationService.php
public static function store(UploadedFile $file, string $directory = 'products', int $maxWidth = 1200, int $maxHeight = 1200, int $quality = 85): string
{
    $filename = Str::random(40);
    $path = "{$directory}/{$filename}.webp";

    if (extension_loaded('gd') && function_exists('imagewebp')) {
        // Redimensionamiento proporcional y compresión WebP
        imagewebp($destImage, Storage::disk('public')->path($path), $quality);
        return $path;
    }

    // Respaldo de seguridad en caso de ausencia de GD
    return $file->store($directory, 'public');
}
```

---

## 3. Galería de Imágenes y Foto Principal

Cada producto soporta una galería de hasta 10 fotografías con los siguientes comportamientos:
1. **Designación de Foto Principal:**
   - La primera imagen subida se marca automáticamente como `is_primary = true`.
   - Desde la pantalla de edición, el administrador puede pulsar el icono de **Estrella** en cualquier fotografía para convertirla instantáneamente en la carátula principal del producto.
2. **Limpieza Automatizada de Disco:**
   - Al eliminar una foto individual desde el panel, el archivo físico `.webp` correspondiente es eliminado del disco de inmediato mediante `ImageOptimizationService::delete()`.
   - Al eliminar un producto completo, todas las fotografías físicas asociadas a su galería son eliminadas del almacenamiento para evitar el consumo innecesario de espacio en el hosting compartido.
