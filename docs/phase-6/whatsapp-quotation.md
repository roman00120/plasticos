# Integración de WhatsApp para Cotización Múltiple
## Plásticos JalMex — Fase 6

---

## 1. Generación Dinámica del Mensaje Consolidado

A diferencia de las consultas individuales de la Fase 4, la Fase 6 consolida todos los envases seleccionados en un único mensaje estructurado.

Implementado en `App\Services\WhatsAppService::messageForMultiProductQuote()`:

### Formato Generado:

```text
Hola, equipo de Plásticos JalMex.

Me gustaría solicitar una cotización de los siguientes productos:

1. Botella PET 250 ml Boca R-28
   SKU: BOT-250-R28
   Cantidad: 10 piezas

2. Tarro cosmético 60 g Boca R-70
   SKU: TAR-060-R70
   Cantidad: 5 piezas

3. Tapa inviolable R-28
   SKU: TAP-028
   Cantidad: 30 piezas

Total de productos diferentes: 3
Total de piezas solicitadas: 45

Quedo atento a su cotización.
¡Gracias!
```

---

## 2. Construcción de la URL Directa (`wa.me`)

- Esquema oficial: `https://wa.me/{NUMERO}?text={MENSAJE_CODIFICADO}`
- Codificación:
  - En PHP: `rawurlencode($message)` (convierte saltos de línea a `%0A` y acentos a UTF-8 porcientos).
  - En JavaScript: `encodeURIComponent(message)`.
- Atributos del Enlace:
  - `target="_blank"`
  - `rel="noopener noreferrer"`

---

## 3. Comportamiento del Carrito tras Abrir WhatsApp

- **No se borra automáticamente:** El visitante debe poder revisar el mensaje y regresar al sitio si desea consultar otros modelos o agregar más piezas.
- **Acción explícita:** El carrito solo se vacía si el visitante presiona el botón *Vaciar lista* en el sitio web con confirmación previa.
