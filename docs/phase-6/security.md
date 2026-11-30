# Auditoría de Seguridad de la Fase 6
## Plásticos JalMex — Fase 6

---

## 1. Vectores de Ataque Analizados y Mitigados

### 1.1 Manipulación de Datos en el Cliente (Client-Side Tampering)
- **Riesgo:** Un atacante altera `localStorage` inyectando nombres de productos ficticios, precios o SKUs inexistentes.
- **Defensa:** El endpoint backend `POST /cotizacion/validate` ignora cualquier texto o metadato proveniente del cliente. Toma únicamente `productId` y realiza una consulta contra la base de datos MySQL con `Product::published()`. Si el ID no existe o no está publicado, se descarta.

### 1.2 Exposición de Productos en Borrador o Inactivos
- **Riesgo:** Un usuario intenta cotizar productos descontinuados o borradores internos adivinando sus IDs.
- **Defensa:** El scope `published()` restringe la consulta estrictamente a `is_active = true`. Productos en borrador devuelven null y son purgados de la cotización.

### 1.3 Validación de Cantidades (Data Clamping)
- **Riesgo:** Envío de cantidades negativas, cero, decimales o números infinitos para desbordar memoria.
- **Defensa:**
  - En backend: Validación de Form Request `['items.*.quantity' => ['required', 'integer', 'min:1', 'max:99999']]`.
  - En frontend: Sanitización con `Math.max(1, Math.min(Math.floor(val), 99999))`.

### 1.4 Inyección de Saltos de Línea y Encabezados (CRLF / URL Injection)
- **Riesgo:** Introducción de caracteres maliciosos en los parámetros de la URL de WhatsApp.
- **Defensa:** Toda la cadena del mensaje es codificada con `rawurlencode` en PHP y `encodeURIComponent` en JavaScript, convirtiendo saltos de línea a `%0A` sin posibilidad de romper el protocolo `https://wa.me/`.

### 1.5 Control de Acceso en Ajustes de WhatsApp
- **Riesgo:** Usuarios con rol `editor` o `admin` intentan cambiar el número de compras a un número personal fraudulento.
- **Defensa:** Gated por la Policy `SettingPolicy` y middleware `permission:settings.update`.
