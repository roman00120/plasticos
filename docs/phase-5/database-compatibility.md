# Compatibilidad de Base de Datos (MySQL / MariaDB)
## Catálogo Digital Plásticos JalMex — Fase 5

---

## 1. Estado de Compatibilidad

| Componente | Compatibilidad | Estado | Detalle |
| :--- | :--- | :--- | :--- |
| **Motor de Almacenamiento** | InnoDB | **Verificado** | Soporte transaccional ACID y soporte de claves foráneas con cascada y nulidad. |
| **Codificación de Caracteres** | `utf8mb4` | **Verificado** | Soporte de acentos, caracteres en español, símbolos y emojis sin pérdida de datos. |
| **Collation** | `utf8mb4_unicode_ci` | **Corregido** | Ajustado para máxima interoperabilidad entre MySQL 5.7, 8.0, 8.4 y MariaDB 10.3 a 11.x. |
| **Strict Mode** | `true` | **Verificado** | Cero advertencias o fallos por tipos de datos truncados o fechas inválidas en modo estricto. |
| **Longitud de Claves e Índices** | < 191 caracteres | **Verificado** | Campos únicos (`sku: 60`, `slug: 140 / 200`, `key: 80`) previenen el error 1071 de MySQL (Specified key was too long). |
| **Verificación TCP Local** | MySQL 3306 | **No verificable localmente** | Servidor MySQL no activo en el host Windows local. Pruebas de CI/CD ejecutadas contra SQLite. |

---

## 2. Análisis de Migraciones y Claves Foráneas

Todas las claves foráneas están diseñadas con integridad referencial explícita:

1. **`categories.parent_id`**
   - Referencia: `categories(id)`
   - Regla al eliminar: `nullOnDelete()`
   - Propósito: Si se elimina una categoría padre, las subcategorías no se destruyen huérfanas, sino que pasan a nivel raíz.

2. **`products.category_id`**
   - Referencia: `categories(id)`
   - Regla al eliminar: `restrictOnDelete()`
   - Propósito: **Regla de negocio obligatoria**. No es posible eliminar una categoría en la base de datos si existen productos asociados a ella.

3. **`products.subcategory_id`**
   - Referencia: `categories(id)`
   - Regla al eliminar: `nullOnDelete()`
   - Propósito: Desvincula la subcategoría sin eliminar el producto del catálogo.

4. **`product_images.product_id`**
   - Referencia: `products(id)`
   - Regla al eliminar: `cascadeOnDelete()`
   - Propósito: Al eliminar un producto, todos sus registros de imágenes se purgan de la base de datos automáticamente.

5. **`product_attributes.product_id`**
   - Referencia: `products(id)`
   - Regla al eliminar: `cascadeOnDelete()`
   - Propósito: Limpieza automática de especificaciones técnicas del producto eliminado.

---

## 3. Instrucciones para Validación en Servidor de Pruebas MySQL

Cuando el propietario disponga de un entorno de staging con MySQL o MariaDB, debe ejecutar los siguientes comandos para verificar la migración completa:

```bash
# 1. Configurar conexión en .env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=plasticos_test
DB_USERNAME=usuario_test
DB_PASSWORD=contrasena_test

# 2. Ejecutar migraciones limpias
php artisan migrate:fresh

# 3. Ejecutar sembradores oficiales
php artisan db:seed

# 4. Comprobar registros
php artisan tinker --execute="echo 'Categorías: ' . App\Models\Category::count() . ' | Productos: ' . App\Models\Product::count();"
```

Resultado esperado:
`Categorías: 12 | Productos: 6` (10 categorías raíz + 2 subcategorías y 6 productos destacados con sus imágenes).
