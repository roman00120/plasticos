# Configuración Administrativa de WhatsApp (`/admin/settings`) — Plásticos JalMex

## 1. Módulo Administrativo de Configuración

Para garantizar que el propietario y personal autorizado puedan cambiar el número receptor o adaptar los textos de cotización en cualquier momento sin necesidad de editar código fuente, se amplió la vista administrativa `/admin/settings` ([`Index.tsx`](file:///c:/Users/Roman/Desktop/plasticos/resources/js/Pages/Admin/Settings/Index.tsx)).

---

## 2. Parámetros Comerciales Gestionados en la Tabla `settings`

| Clave en Base de Datos | Tipo | Propósito | Valor Predeterminado |
|---|---|---|---|
| `whatsapp_number` | string | Número telefónico receptor oficial | Configurado por el propietario |
| `whatsapp_country_code` | string | Clave telefónica internacional | `52` (México) |
| `whatsapp_default_message` | text | Plantilla de consulta general | Texto oficial Plantilla 5.3 |
| `whatsapp_product_card_template` | text | Plantilla para tarjetas de catálogo | Texto oficial Plantilla 5.1 |
| `whatsapp_product_detail_template` | text | Plantilla para ficha técnica | Texto oficial Plantilla 5.2 |
| `phone_office` | string | Línea fija de atención telefónica | `(33) 3812-3456` |
| `email_contact` | string | Correo electrónico de ventas | `ventas@plasticosjalmex.com` |

---

## 3. Funcionalidades en la Interfaz de Usuario

1. **Validador Interactivo en Tiempo Real:**
   Conforme el usuario teclea en el campo de número, la interfaz muestra una insignia visual:
   - Verde: *Formato Válido (+5233...)*
   - Amarillo: *Número Inválido o Pendiente de Configurar*
2. **Caja de Vista Previa Dinámica del Enlace:**
   Muestra la URL completa `https://wa.me/...` que se generará en el sitio público, acompañada de un botón *"Probar"* que permite verificar la conexión con WhatsApp en una nueva pestaña antes de guardar cambios.
3. **Editores de Plantillas de Mensaje:**
   Permite personalizar la redacción de las plantillas manteniendo las variables `{NOMBRE_PRODUCTO}` y `{SKU}`.

---

## 4. Validaciones en el Servidor (`SettingRequest.php`)

El formulario aplica validaciones estrictas del lado del backend:
- `settings.whatsapp_number`:
  - Se valida que, tras extraer caracteres especiales, la cadena contenga entre 10 y 15 dígitos numéricos.
  - Si un usuario ingresa un valor no válido (ej. letras o números truncados), Laravel rechaza la petición con el error:
    > *"El número de WhatsApp comercial debe contener entre 10 y 15 dígitos numéricos."*
- **Protección de Permisos (RBAC):**
  - La ruta `PUT /admin/settings` requiere autorización mediante `SettingPolicy`.
  - Usuarios con rol `editor` u otros roles sin el permiso `settings.update` son bloqueados con código **403 Forbidden**.
