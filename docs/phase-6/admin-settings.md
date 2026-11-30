# Configuración Administrativa: Canal de Compras
## Plásticos JalMex — Fase 6

---

## 1. Parámetros Nuevos en la Base de Datos (`settings`)

En `/admin/settings`, el Superadministrador dispone de los siguientes campos para el canal de compras:

| Clave | Tipo | Grupo | Propósito |
| :--- | :--- | :--- | :--- |
| `whatsapp_purchases_number` | String | `whatsapp` | Número telefónico exclusivo para recibir cotizaciones del carrito. |
| `whatsapp_multi_quote_template` | Text | `whatsapp` | Plantilla personalizable para el mensaje de cotización múltiple. |

---

## 2. Reglas de Validación y Seguridad

- **Control de Acceso:** Únicamente usuarios con el permiso `settings.update` (Superadministrador) pueden modificar estos parámetros. Los roles `admin` y `editor` reciben HTTP 403 Forbidden.
- **Validación de Número Mexicano (`SettingRequest.php`):**
  - Debe contener entre 10 y 15 dígitos numéricos.
  - Se limpia automáticamente de guiones, espacios y paréntesis.
  - Se antepone el prefijo de país `52` si se ingresan 10 dígitos.

---

## 3. Comportamiento ante Número No Configurado

Si `whatsapp_purchases_number` se encuentra vacío o no configurado:
1. **En el Panel Administrativo:** Se muestra una alerta visual amarilla en el formulario indicando *Pendiente de Configurar*.
2. **En la Página de Cotización (`/cotizacion`):**
   - **No se genera ningún enlace a números ficticios**.
   - Se muestra una tarjeta informativa con icono de advertencia indicando al cliente que el canal de compras está en configuración y se le proporciona la línea de oficina alternativa.
