# Persistencia en localStorage y Hook useQuoteCart
## Plásticos JalMex — Fase 6

---

## 1. Estructura de Datos en Almacenamiento Local

- **Clave:** `jalmex_quote_cart_v1`
- **Mecanismo:** `window.localStorage`

```json
{
  "items": [
    {
      "productId": 1,
      "quantity": 10
    },
    {
      "productId": 3,
      "quantity": 25
    }
  ]
}
```

### Principios de Seguridad y Eficiencia
1. **Minimización de Datos:** No se guardan nombres, precios, inventarios ni datos personales.
2. **Inmunidad ante Inyecciones:** Incluso si un usuario altera el contenido de `localStorage`, el endpoint `/cotizacion/validate` del backend sanitiza y valida cada ID contra los registros publicados en base de datos.
3. **Manejo de Errores y Datos Corruptos:**
   - La función `readStorage()` captura excepciones de `JSON.parse`.
   - Si la estructura es inválida o contiene valores no numéricos, se resetea a un arreglo vacío sin interrumpir la ejecución de React.

---

## 2. API del Hook `useQuoteCart()`

El hook se ubica en [useQuoteCart.ts](file:///c:/Users/Roman/Desktop/plasticos/resources/js/hooks/useQuoteCart.ts):

| Propiedad / Método | Tipo | Descripción |
| :--- | :--- | :--- |
| `items` | `QuoteCartItem[]` | Arreglo de elementos en la cotización. |
| `totalItems` | `number` | Cantidad de productos únicos en la cotización. |
| `totalPieces` | `number` | Suma total de todas las piezas requeridas. |
| `addItem(productId, qty)` | `(id: number, qty?: number) => { success, isNew }` | Agrega un producto o incrementa su cantidad. |
| `updateQuantity(productId, qty)` | `(id: number, qty: number) => void` | Establece la cantidad exacta (1 a 99,999). |
| `incrementQuantity(productId)` | `(id: number) => void` | Suma 1 a la cantidad del producto. |
| `decrementQuantity(productId)` | `(id: number) => void` | Resta 1 (mínimo 1). |
| `removeItem(productId)` | `(id: number) => void` | Elimina el producto de la lista. |
| `clearCart()` | `() => void` | Vacía todos los elementos de la cotización. |
| `isInCart(productId)` | `(id: number) => boolean` | Retorna si el producto ya está en la lista. |
| `getItemQuantity(productId)` | `(id: number) => number` | Retorna la cantidad seleccionada de un producto. |

---

## 3. Sincronización en Tiempo Real

El hook despacha un evento nativo en la ventana:
```javascript
window.dispatchEvent(new CustomEvent('jalmex:cart:updated', { detail: { items } }));
```
Además, escucha el evento nativo del navegador `storage`, lo que permite que si el usuario tiene el catálogo abierto en dos pestañas diferentes, ambas pestañas mantengan el contador sincronizado en tiempo real.
