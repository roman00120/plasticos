# Catálogo de Plantillas de Mensajes Comerciales — Plásticos JalMex

## 1. Estructura de Mensajes Oficiales

Para optimizar la interacción comercial y permitir que el equipo de ventas identifique al instante qué envase desea el cliente, se implementaron las 4 plantillas comerciales exactas requeridas:

---

### Plantilla 5.1: Consulta desde una Tarjeta de Producto (`context="card"`)

Utilizada al hacer clic en el botón *"Cotizar"* de cualquier tarjeta dentro de la página principal o del catálogo general:

```
Hola, buen día. Me interesa obtener información sobre el siguiente producto:

Producto: {NOMBRE_PRODUCTO}
Código: {SKU}

¿Podrían proporcionarme más información?
```

*Ejemplo de mensaje resultante:*
> Hola, buen día. Me interesa obtener información sobre el siguiente producto:
> 
> Producto: Botella PET 250 ml Boca R-28  
> Código: BOT-250-R28  
> 
> ¿Podrían proporcionarme más información?

---

### Plantilla 5.2: Consulta desde la Ficha de Producto (`context="detail"`)

Utilizada en el botón principal de la página individual del envase (`/producto/{slug}`):

```
Hola, buen día. Estoy interesado en este producto de Plásticos JalMex:

Producto: {NOMBRE_PRODUCTO}
Código: {SKU}

Me gustaría conocer sus características y opciones de cotización.
```

*Ejemplo de mensaje resultante:*
> Hola, buen día. Estoy interesado en este producto de Plásticos JalMex:
> 
> Producto: Tarro cosmético 60 g Boca R-70  
> Código: TAR-060-R70  
> 
> Me gustaría conocer sus características y opciones de cotización.

---

### Plantilla 5.3: Consulta General (`context="general"`)

Utilizada en la barra superior del encabezado, el pie de página institucional y el botón flotante de WhatsApp:

```
Hola, buen día. Me gustaría obtener información sobre los productos y servicios de Plásticos JalMex.

¿Podrían ayudarme?
```

---

### Plantilla 5.4: Solicitud de Cotización Múltiple (`context="quote"`)

Utilizada en el formulario de la página de contacto (`/contacto`):

```
Hola, buen día. Me gustaría solicitar información y una cotización sobre los siguientes productos:

{PRODUCTOS_CONSULTADOS}

Quedo atento a su respuesta.
```

*Ejemplo de mensaje resultante:*
> Hola, buen día. Me gustaría solicitar información y una cotización sobre los siguientes productos:
> 
> • Envase / Familia de interés: Botellas PET 500 ml con atomizador  
> • Solicitante: Ing. Roberto Sánchez  
> • Empresa: Químicos de Occidente  
> • Volumen estimado / Detalles: 3,000 unidades mensuales en color ámbar  
> 
> Quedo atento a su respuesta.

---

## 2. Reglas de Sustitución y Codificación

1. **Variables Dinámicas:** `{NOMBRE_PRODUCTO}` y `{SKU}` se inyectan automáticamente desde las propiedades del modelo `Product`.
2. **Preservación de Saltos de Línea:** Las secuencias de escape `\n\n` se transforman en `%0A%0A` mediante `encodeURIComponent()` (en JavaScript) y `rawurlencode()` (en PHP), garantizando que WhatsApp conserve la separación de párrafos en el mensaje.
3. **Acentos y Símbolos:** Los caracteres en español (`á`, `é`, `í`, `ó`, `ú`, `ñ`, `¿?`, `•`) se codifican en formato UTF-8 URL por ciento (`%C3%AD`, `%C3%B1`, etc.) evitando caracteres extraños o truncamiento de texto.
