# Guía de Puesta en Marcha y Configuración Comercial — Plásticos JalMex

## 1. Configuración del Número Comercial Definitivo

Por directiva del proyecto, **no se deben utilizar números ficticios en producción**. El número telefónico definitivo de WhatsApp deberá ser proporcionado y configurado directamente por el propietario de Plásticos JalMex.

### Pasos para Configurar el Número en Producción:
1. Iniciar sesión en el panel administrativo:
   ```
   https://plasticosjalmex.com/admin/login
   ```
2. Navegar a la sección **Configuración** (`/admin/settings`).
3. En el bloque **Canal Comercial de WhatsApp**:
   - En **Código de País**, ingresar `52` (para México).
   - En **Número Telefónico Comercial**, ingresar el número de 10 dígitos asignado a la empresa (ej. `33XXXXXXXX`).
   - La caja de vista previa confirmará el estado: *"Formato Válido (+5233XXXXXXXX)"*.
4. Pulsar el botón **"Probar"** para verificar que WhatsApp Web o la app móvil se abran correctamente con un mensaje de prueba.
5. Hacer clic en **"Guardar Configuraciones Comerciales"**.
6. De inmediato, todos los botones del sitio público (Hero, catálogo, fichas técnicas y botón flotante) comenzarán a derivar las consultas al número configurado.

---

## 2. Comportamiento en Ausencia de Número Válido

Si el sistema se despliega antes de que el propietario capture su número:
- Los botones de WhatsApp detectan la ausencia de un número válido mediante `validateWhatsAppNumber()`.
- El **botón flotante** se oculta automáticamente para no confundir al visitante.
- Las **tarjetas del catálogo** y la **ficha de producto** muestran el botón telefónico alternativo con la línea fija de ventas (`phone_office`), o una etiqueta inactiva *"WhatsApp Próximamente"*.
- **No se generan enlaces rotos ni se inventa información.**

---

## 3. Despliegue en Hosting Compartido

1. Compilar los activos de React con Vite:
   ```bash
   npm run build
   ```
2. Subir los archivos modificados al servidor compartido.
3. Optimizar caché de configuración y rutas en el servidor:
   ```bash
   php artisan config:cache
   php artisan route:cache
   php artisan view:cache
   ```
4. Probar desde un dispositivo móvil con WhatsApp instalado pulsando el botón de cotización en cualquier producto.
