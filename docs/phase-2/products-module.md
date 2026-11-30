# Módulo de Productos y Atributos Técnicos — Plásticos JalMex

## 1. Modelo de Datos y Estructura

El módulo de productos es el núcleo del catálogo digital. Está estructurado a través de tres modelos Eloquent interconectados:
- **`Product`**: Contiene la información general del envase, código SKU, slug amigable y flags de estado.
- **`ProductImage`**: Almacena las rutas de las fotos de la galería y la indicación de cuál es la imagen principal (`is_primary`).
- **`ProductAttribute`**: Permite definir especificaciones técnicas dinámicas mediante pares clave-valor (ej. Material, Rosca, Capacidad, Color).

---

## 2. Reglas Comerciales de Catálogo Informativo (Cero E-Commerce)

El módulo se apega estrictamente a las especificaciones comerciales de Plásticos JalMex:

```mermaid
classDiagram
    class Product {
        +int id
        +int category_id
        +int subcategory_id
        +string sku
        +string name
        +string slug
        +string short_description
        +text description
        +string material_type
        +string capacity_volume
        +string neck_finish
        +bool is_featured
        +bool is_active
        +int order
    }
    class ProductImage {
        +int id
        +int product_id
        +string image_path
        +bool is_primary
        +int sort_order
    }
    class ProductAttribute {
        +int id
        +int product_id
        +string name
        +string value
        +int sort_order
    }
    Product "1" *-- "many" ProductImage
    Product "1" *-- "many" ProductAttribute
```

### Características Notables:
- **Ausencia de Precios:** No existen campos monetarios. La cotización se realiza exclusivamente de forma personalizada a través del contacto comercial.
- **Ausencia de Stock:** La disponibilidad de producto se consulta con el asesor comercial según el volumen requerido por el cliente.
- **SKU Único Obligatorio:** Todo envase cuenta con un código único (ej. `BOT-250-BOS`, `TAR-060-R70`, `GOT-030-R18`) indexado para búsquedas instantáneas y rastreo comercial.
- **Enlace Reactivo de Consulta por WhatsApp:**
  El modelo `Product` implementa un accessor dinámico `$product->whatsapp_inquiry_url` que ensambla el enlace de consulta formal:
  ```php
  // Formato generado automáticamente
  https://wa.me/523312345678?text=Hola%20Pl%C3%A1sticos%20JalMex%2C%20me%20interesa%20cotizar%20el%20producto%3A%20Botella%20PET%20250%20ml%20(C%C3%B3d.%20BOT-250-R28).%20%C2%BFMe%20pueden%20brindar%20m%C3%A1s%20informaci%C3%B3n%3F
  ```

---

## 3. Funcionalidades del Módulo Administrativo

### 3.1. Listado y Filtros (`Index.tsx`)
- Paginación del lado del servidor (15 elementos por página).
- Búsqueda en vivo por texto en `name` o `sku`.
- Filtro por Categoría principal.
- Filtro por Estado: Publicado (Activo) o Borrador (Inactivo).
- **Publicación Inmediata con un Clic:** El switch activa la ruta `PATCH /admin/products/{id}/toggle-publish` mediante Inertia, actualizando el estado sin perder la posición ni recargar la página.

### 3.2. Formulario de Alta y Edición (`Create.tsx` / `Edit.tsx`)
- **Datos Generales:** Nombre comercial del envase, código SKU, slug (generado automáticamente si se deja en blanco).
- **Categorización:** Selector de categoría padre con filtrado automático de sus subcategorías asociadas.
- **Descripciones:** Descripción corta (para tarjetas de catálogo) y descripción detallada (para la ficha técnica individual).
- **Especificaciones Fijas:**
  - Material (ej. PET, Polietileno de Alta Densidad PEAD, Polipropileno PP, Vidrio).
  - Capacidad / Volumen (ej. 30 ml, 60 ml, 120 ml, 250 ml, 1 Litro).
  - Terminado de cuello / Rosca (ej. R-18, R-20, R-24, R-28/410, R-70).
- **Atributos Dinámicos Flexibles:** Interfaz para agregar, editar y eliminar filas de características técnicas adicionales (ej. "Tipo de cierre", "Colores disponibles", "Forma de la base").
- **Carga de Galería Fotográfica:** Carga simultánea de hasta 10 imágenes (JPG, PNG, WebP) con optimización automática.

### 3.3. Eliminación Segura
- Modal de confirmación que previene eliminaciones involuntarias.
- Al eliminar un producto, sus imágenes físicas almacenadas en disco son purgadas automáticamente mediante el servicio de almacenamiento.
