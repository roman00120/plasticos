# Carrito de Cotización: Componentes y Experiencia UX/UI
## Plásticos JalMex — Fase 6

---

## 1. Componentes Involucrados

### 1.1 Encabezado Público (`PublicHeader.tsx`)
- **Ubicación:** Barra principal a la derecha, junto al acceso de WhatsApp.
- **Icono:** `ClipboardList` de Lucide React con badge numérico destacado en rojo (`#D32F2F`) cuando `totalItems > 0`.
- **Texto:** `Mi cotización (X productos)` en pantallas de escritorio, y en versión móvil dentro del menú lateral desplegable.
- **Reactividad Inmediata:** Escucha los eventos `jalmex:cart:updated` y `storage`, actualizando el número sin requerir recargar la página.

### 1.2 Tarjetas de Producto (`ProductCard.tsx`)
- **Botón "Agregar a cotización":**
  - Si el producto no está en la cotización: muestra `+ Agregar a cotización`.
  - Al hacer clic: agrega 1 pieza y muestra confirmación visual durante 2 segundos (`✓ ¡Agregado (+1)!`).
  - Si ya está en la cotización: muestra un indicador de estado `✓ En cotización (X) +`, permitiendo sumar más piezas rápidamente.
- **Botón "Cotizar directo":**
  - Mantiene el botón rojo original para consultas directas inmediatas de un solo envase.

### 1.3 Ficha Técnica de Producto (`Products/Show.tsx`)
- **Selector Numérico:** Permite ingresar la cantidad exacta o usar controles `-` / `+`.
- **Botón Prominente:** `Agregar a mi cotización (+N)`, permitiendo agregar volúmenes específicos (ej. 50 o 100 piezas) directamente desde la ficha detallada.

---

## 2. Página del Carrito de Cotización (`/cotizacion`)

- **Ruta:** `/cotizacion`
- **Controlador:** `App\Http\Controllers\Public\QuoteCartController`
- **Componente:** `resources/js/Pages/Public/QuoteCart.tsx`

### 2.1 Estado Vacío (0 Productos)
- Icono amigable de portapapeles.
- Título: *Aún no tienes productos en tu cotización*.
- Mensaje explicativo sobre la venta por mayoreo y medio mayoreo.
- Botón *Explorar catálogo digital* que redirige a `/catalogo`.

### 2.2 Listado de Envases
- Imagen nítida del producto con fallback inteligente a `/images/products/{SKU}.jpg`.
- Nombre del envase (enlazado a su ficha técnica).
- Código SKU y badges de material (`PET`, `PP`, etc.) y tipo de boca (`R-38`, `28/410`).
- Controles de cantidad:
  - Disminuir (`-`), con desactivación si la cantidad es 1.
  - Campo numérico editable (valida enteros positivos entre 1 y 99,999).
  - Aumentar (`+`).
- Botón de eliminación individual con icono de papelera.

### 2.3 Resumen Comercial
- Contador de modelos diferentes (`totalItems`).
- Contador de piezas totales solicitadas (`totalPieces`).
- Botón principal de WhatsApp verde (`#25D366`) con texto: *Cotizar por WhatsApp*.
- Opción colapsable para previsualizar el mensaje exacto que se enviará.
- Modal de confirmación para *Vaciar lista*.
