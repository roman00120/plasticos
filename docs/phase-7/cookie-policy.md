# Política de Cookies y Almacenamiento Local — Plásticos JalMex
## Fase 7 — Transparencia Técnica y Privacidad

---

## 1. Auditoría Técnica de Cookies del Proyecto

Con base en la inspección del código fuente y la arquitectura de la aplicación (Laravel 11 + Inertia.js + React 18):

1. **Cookies Técnicas Estrictamente Necesarias:**
   - `XSRF-TOKEN`: Cookie de seguridad criptográfica generada por Laravel para mitigar ataques *Cross-Site Request Forgery* en formularios. Esencial / Expira al cerrar sesión.
   - `plasticos_jalmex_session` *(o `laravel_session`)*: Identificador cifrado de sesión para mantener el estado seguro de la navegación y la autenticación administrativa. Esencial / Expira tras 120 minutos de inactividad o cierre de navegador.
2. **Cero Cookies de Terceros y Rastreo:**
   - El proyecto **NO utiliza Google Analytics, Facebook Pixel, cookies publicitarias, redes de retargeting ni herramientas de analítica invasiva**.
   - Los enlaces a WhatsApp son hipervínculos externos directos (`wa.me`) que se abren en pestañas independientes, sin cargar scripts de seguimiento de Meta en nuestro servidor.
3. **Almacenamiento Local (`localStorage`):**
   - Clave: `jalmex_quote_cart_v1`.
   - Propósito: Almacenar en el navegador del usuario la lista de productos y cantidades seleccionadas para cotización (`[{ productId, quantity }]`).
   - Diferencia fundamental con cookies: No se transmite automáticamente en cada petición HTTP, no contiene datos personales ni bancarios, y reside exclusivamente en la memoria del dispositivo del cliente hasta que este decide vaciar su cotización o limpiar el almacenamiento de su navegador.

---

## 2. Instrucciones para la Administración en Navegadores

La política detalla a los usuarios los pasos exactos para gestionar o eliminar cookies en:
- Google Chrome
- Mozilla Firefox
- Microsoft Edge
- Apple Safari (macOS / iOS)

---

## 3. Justificación de la Ausencia de Banner Invasivo

Dado que el catálogo digital **únicamente utiliza cookies técnicas estrictamente necesarias** (exceptuadas por los marcos normativos internacionales y la legislación mexicana al ser indispensables para la seguridad del servicio), no se implementa un banner de consentimiento ficticio o decorativo que entorpezca la experiencia de navegación del usuario.
