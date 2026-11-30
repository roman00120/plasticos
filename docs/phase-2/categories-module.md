# Módulo de Categorías y Subcategorías — Plásticos JalMex

## 1. Estructura Jerárquica y Relacional

El módulo de categorías administra la taxonomía del catálogo digital. Emplea un patrón de **auto-referencia relacional** en una sola tabla (`categories` con columna `parent_id`), lo cual simplifica enormemente la base de datos y mantiene alta eficiencia en hosting compartido:

```mermaid
erDiagram
    CATEGORIES ||--o{ CATEGORIES : "parent_id (subcategoría)"
    CATEGORIES ||--o{ PRODUCTS : "category_id"
    CATEGORIES ||--o{ PRODUCTS : "subcategory_id"
```

- Si `parent_id == null`: Representa una **Familia Principal** (ej. *Botellas*, *Tapas*, *Bombas*, *Tarros cosméticos*).
- Si `parent_id != null`: Representa una **Subcategoría** (ej. *Botellas Cosméticas*, *Tapas de Seguridad*, *Bombas Dosificadoras*).

---

## 2. Categorías Oficiales Sembradas

De acuerdo con la imagen de referencia visual oficial del proyecto, el seeder `CategorySeeder` inicializó las siguientes familias con sus iconos y orden de visualización:

1. **Botellas** (`botellas`)
2. **Tapas** (`tapas`)
3. **Bombas** (`bombas`)
4. **Tarros cosméticos** (`tarros-cosmeticos`)
5. **Pistolas atomizadoras** (`pistolas-atomizadoras`)
6. **Airless** (`airless`)
7. **Pastilleros** (`pastilleros`)
8. **Goteros** (`goteros`)
9. **Vitroleros** (`vitroleros`)
10. **Bolsas** (`bolsas`)

---

## 3. Características de la Interfaz Administrativa (`Index.tsx`)

1. **Visualización en Árbol Plegable:**
   - La pantalla muestra las familias principales con una tarjeta contenedora y sus respectivas subcategorías anidadas con sangría visual.
   - Cada nodo muestra la cantidad de productos asociados, su estado (Activa / Inactiva) y su miniatura gráfica.
2. **Modal Rápido de Gestión:**
   - Permite crear una nueva categoría o subcategoría con un selector de categoría padre dinámico.
   - Permite subir o actualizar la imagen representativa de la categoría.
   - Control de orden numérico (`sort_order`) para definir la precedencia en la barra de navegación del sitio público.
3. **Protección de Integridad Referencial:**
   - Si una categoría o sus subcategorías contienen productos vinculados, el sistema **bloquea la eliminación** y devuelve un mensaje de error explicativo:
     > *"No se puede eliminar la categoría 'X' porque contiene productos asociados. Reasigna o elimina los productos primero."*
   - Si la categoría tiene subcategorías, no se puede eliminar sin gestionar previamente las subfamilias hijas.
