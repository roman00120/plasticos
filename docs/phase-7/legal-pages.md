# Arquitectura y Diseño de Páginas Legales — Plásticos JalMex
## Fase 7 — Páginas Institucionales y Enlaces en el Footer

---

## 1. Propósito y Alcance

La **Fase 7** dota al catálogo digital de Plásticos JalMex de un marco normativo, formal e institucional que otorga certidumbre jurídica, confianza comercial y cumplimiento de la legislación mexicana vigente, en particular la **Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP)**.

Se han implementado cuatro páginas institucionales fundamentales:
1. **Aviso de Privacidad** (`/aviso-de-privacidad`)
2. **Términos y Condiciones** (`/terminos-y-condiciones`)
3. **Política de Cookies y Almacenamiento Local** (`/politica-de-cookies`)
4. **Política y Proceso de Cotizaciones** (`/politica-de-cotizaciones`)

---

## 2. Principios de Diseño Normativo

1. **Catálogo Digital Informativo (No es Tienda en Línea):**
   - El sitio web **no realiza cobros, pagos con tarjeta ni transacciones bancarias**.
   - No se publican precios fijos; las cotizaciones se convienen de forma personalizada.
   - Las solicitudes por WhatsApp y el carrito de cotización son herramientas consultivas preliminares sin obligación de compra.

2. **Cero Datos Ficticios / Marcadores Técnicos Explícitos:**
   - La información mercantil y fiscal que aún requiere validación formal por la representación legal de Plásticos JalMex (Razón Social formal, RFC, Domicilio Fiscal formal) se encuentra señalizada mediante corchetes identificables (ej. `[RFC Pendiente de Validación Jurídica]`).
   - Se advierte visiblemente en las páginas que se trata de un borrador institucional sujeto a ratificación documental antes de su publicación en producción.

3. **Separación de Responsabilidades:**
   - **Backend (`LegalPageController` + `LegalContentService`):** Provee el contenido institucional estándar, resuelve variables dinámicas (`company_settings`) y prioriza textos personalizados configurados en base de datos.
   - **Frontend (`LegalPageTemplate.tsx` + Páginas React):** Renderizado responsive con Tailwind CSS, tipografía Plus Jakarta Sans, navegación lateral contextual entre documentos y soporte accesible para móviles y escritorio.
   - **Base de Datos (`settings`):** Permite a los usuarios con permisos administrativos actualizar los textos y datos fiscales sin tocar el código fuente.

---

## 3. Matriz de Rutas y Componentes

| Ruta | Nombre de Ruta | Controlador | Componente Inertia | Propósito |
| :--- | :--- | :--- | :--- | :--- |
| `/aviso-de-privacidad` | `legal.privacy` | `LegalPageController@privacyNotice` | `Public/Legal/PrivacyNotice` | Cumplimiento integral LFPDPPP y derechos ARCO. |
| `/terminos-y-condiciones` | `legal.terms` | `LegalPageController@termsConditions` | `Public/Legal/TermsConditions` | Condiciones de uso y naturaleza no transaccional. |
| `/politica-de-cookies` | `legal.cookies` | `LegalPageController@cookiePolicy` | `Public/Legal/CookiePolicy` | Cookies esenciales (`XSRF-TOKEN`, sesión) y `localStorage`. |
| `/politica-de-cotizaciones` | `legal.quotation` | `LegalPageController@quotationPolicy` | `Public/Legal/QuotationPolicy` | Guía y condiciones del flujo de cotización WhatsApp. |

---

## 4. Estándar Visual y Accesibilidad

- **Colores:** Verde oficial `#0D7A3E`, Rojo `#D32F2F`, Pizarras Slate y acentos esmeralda.
- **Tipografía:** Plus Jakarta Sans con alturas de línea `leading-relaxed` para lectura prolongada.
- **Jerarquía:** Encabezados semánticos (`h1`, `h2`, `h3`, `h4`), tablas comparativas legibles y cuadros de aviso destacados.
- **Responsive:** Sin desplazamiento horizontal en pantallas pequeñas; la barra lateral se ubica de forma natural debajo del contenido en móviles.
