# Arquitectura del Sistema de Cotización Múltiple
## Plásticos JalMex — Fase 6

---

## 1. Visión General y Filosofía de Diseño

El sistema de **Carrito de Cotización Múltiple** fue diseñado para permitir a los visitantes seleccionar múltiples modelos de envases plásticos, especificar las cantidades requeridas y generar una única solicitud formal enviada directamente al WhatsApp del departamento de compras de Plásticos JalMex.

### Reglas Comerciales Obligatorias Respetadas
- **Catálogo Digital, NO Tienda en Línea:**
  - Sin precios públicos.
  - Sin inventarios o stock visible.
  - Sin pasarelas de pago ni checkout transaccional.
  - Sin órdenes de compra automáticas ni facturación en línea.
- **WhatsApp Directo (Cero APIs de Terceros):**
  - No depende de WhatsApp Business API, Cloud API, SDK de Meta, webhooks, bots ni suscripciones de pago.
  - Utiliza el protocolo universal estándar de enlaces directos: `https://wa.me/NUMERO?text=MENSAJE`.

---

## 2. Diagrama de Flujo y Arquitectura

```mermaid
flowchart TD
    A["Visitante en Catálogo / Ficha"] -->|"Clic 'Agregar a cotización'"| B["Hook useQuoteCart()"]
    B -->|"Persistencia local"| C["localStorage (jalmex_quote_cart_v1)"]
    B -->|"Evento jalmex:cart:updated"| D["PublicHeader (Badge 'Mi cotización (X)')"]
    
    A2["Navegación a /cotizacion"] --> E["QuoteCartController@index"]
    E --> F["Página React QuoteCart.tsx"]
    
    F -->|"POST /cotizacion/validate con { items }"| G["QuoteCartController@validateItems"]
    G -->|"Consulta Product::published()"| H[("Base de Datos MySQL")]
    H -->|"Filtra borradores e inactivos"| G
    G -->|"Consulta Setting de Compras"| I["WhatsAppService::messageForMultiProductQuote"]
    G -->|"JSON: Productos vigentes + URL wa.me"| F
    
    F -->|"Clic 'Cotizar por WhatsApp'"| J["Abre WhatsApp nativo con mensaje consolidado"]
```

---

## 3. Desacoplamiento entre Cliente y Servidor (Principio de Verdad en Backend)

1. **El cliente almacena únicamente IDs y cantidades:**
   `localStorage` almacena estrictamente:
   ```json
   {
     "items": [
       { "productId": 1, "quantity": 10 },
       { "productId": 3, "quantity": 50 }
     ]
   }
   ```
   **No se guardan nombres, SKUs ni precios en localStorage**. Esto previene la manipulación de datos desde la consola del navegador.

2. **El backend valida la vigencia en tiempo real:**
   Al abrir `/cotizacion`, el servidor recibe la lista de IDs solicitados y ejecuta:
   `Product::published()->with(['primaryImage', 'category'])->whereIn('id', $ids)->get()`.
   Si un producto fue puesto en borrador (`is_active = false`) o eliminado por el administrador, el backend lo excluye automáticamente de la cotización y el frontend lo purga de `localStorage`.
