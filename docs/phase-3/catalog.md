# Catálogo General de Productos (`/catalogo`) — Plásticos JalMex

## 1. Funcionamiento del Catálogo

La vista `/catalogo` (`resources/js/Pages/Public/Catalog/Index.tsx`) es el motor de exploración principal de Plásticos JalMex. Permite a los clientes filtrar, buscar y ordenar el inventario completo de envases de forma interactiva.

---

## 2. Sistema de Búsqueda y Filtros

```mermaid
flowchart LR
    URL[URL con Parámetros GET] --> Controller[PublicCatalogController]
    Controller --> FilterCat{¿Filtro de Categoría?}
    Controller --> FilterSub{¿Filtro de Subcategoría?}
    Controller --> FilterMat{¿Filtro de Material?}
    Controller --> FilterSearch{¿Búsqueda de Texto?}
    FilterCat --> Eloquent[Eloquent: published + eager loading]
    FilterSub --> Eloquent
    FilterMat --> Eloquent
    FilterSearch --> Eloquent
    Eloquent --> Paginate[Paginador: 12 por página]
    Paginate --> View[React: Catalog/Index.tsx]
```

### 2.1. Búsqueda por Texto (`search`)
- Busca coincidencias en:
  - Nombre del envase (`name`)
  - Código único (`sku`)
  - Descripción corta (`short_description`)
  - Descripción técnica completa (`description`)
- El input cuenta con botón de limpieza rápida (`X`) y conservación del estado entre peticiones Inertia.

### 2.2. Filtro por Categorías y Subcategorías Anidadas
- Lista las familias de envases activas con conteo de modelos.
- Al seleccionar una categoría, se expanden automáticamente sus subcategorías asociadas (ej. *Botellas* -> *Botellas PET Cristal*, *Botellas PEAD Industriales*).

### 2.3. Filtro por Tipo de Material
- Generado dinámicamente a partir de los materiales existentes en base de datos (PET, PEAD, Polipropileno PP, Vidrio).

### 2.4. Ordenamiento
- **Orden predeterminado:** Prioridad comercial asignada en el panel administrativo.
- **Nombre A - Z:** Orden alfabético ascendente.
- **Nombre Z - A:** Orden alfabético descendente.
- **Más recientes:** Los últimos modelos dados de alta en el catálogo.

---

## 3. Tarjeta de Producto en Catálogo (`ProductCard.tsx`)

Cada producto se renderiza con:
1. **Fotografía Principal:** Visualizada en contenedor cuadrado (`aspect-square`) con zoom sutil al pasar el cursor.
2. **Nombre y Categoría:** Con tipografía destacada.
3. **Código SKU:** Identificador único para pedidos.
4. **Etiquetas Técnicas:** Material, calibre de cuello/rosca (ej. `28/410`), capacidad (ej. `250 ml`).
5. **Botones de Acción:**
   - *Ver Ficha:* Navega a la vista de detalle individual.
   - *Cotizar:* Abre WhatsApp con el mensaje preformateado.
