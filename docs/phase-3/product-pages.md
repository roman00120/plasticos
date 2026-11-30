# Ficha Individual de Producto (`/producto/{slug}`) — Plásticos JalMex

## 1. Alcance de la Ficha Técnica

La pantalla `/producto/{slug}` (`resources/js/Pages/Public/Products/Show.tsx`) proporciona toda la información técnica indispensable para que formuladores, químicos, compradores industriales y emprendedores evalúen la viabilidad del envase para su proyecto.

---

## 2. Componentes de la Ficha Técnica

### 2.1. Galería Fotográfica (`ProductGallery.tsx`)
- Marco fotográfico amplio con visor de zoom.
- Tira inferior de miniaturas interactivas para alternar entre diferentes ángulos del envase, contratapa, dosificador y fondo.
- Respaldo elegante con icono SVG en caso de que el modelo aún no tenga fotografías cargadas.

### 2.2. Panel de Cotización por WhatsApp
- **Botón Prominente WhatsApp:** Invoca `WhatsAppButton.tsx` con el mensaje estructurado:
  ```
  Hola Plásticos JalMex, me interesa cotizar el siguiente producto:
  • Producto: Botella PET 250 ml Boca R-28
  • Código: BOT-250-R28
  • Ficha Técnica: https://plasticosjalmex.com/producto/botella-pet-250-ml-boca-r-28

  ¿Podrían proporcionarme precios de mayoreo y mínimos de compra?
  ```
- **Botón Telefónico Secundario:** Enlace directo `tel:` a las oficinas de ventas.
- **Avisos de Garantía:** Resina virgen certificada y compatibilidad de tapas.

### 2.3. Tabla de Especificaciones Técnicas (`ProductAttributes.tsx`)
Muestra de forma clara los atributos fijos y variables del envase:
- Código / SKU
- Material principal (ej. PET grado farmacéutico / alimentario)
- Capacidad nominal (ej. 120 ml / 4 oz)
- Rosca / Terminación de cuello (ej. R-38, 28/410)
- Gramaje de la preforma (ej. 18 g)
- Colores de línea disponibles
- Tipo de cierre o liner compatible

### 2.4. Envases Relacionados
Muestra automáticamente hasta 4 modelos adicionales pertenecientes a la misma categoría o subcategoría para brindar alternativas inmediatas al comprador.

---

## 3. Seguridad y Protección contra Borradores

Para salvaguardar la confidencialidad de nuevos lanzamientos o productos en preparación:
- El controlador `PublicProductController` aplica el scope `published()`:
  ```php
  $product = Product::published()->where('slug', $slug)->firstOrFail();
  ```
- Si un usuario no autorizado intenta consultar la URL de un envase en borrador (`is_active = false`), el servidor responde con un código **HTTP 404 (Not Found)**.
