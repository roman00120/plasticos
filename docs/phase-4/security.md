# Seguridad y Protección en Enlaces de WhatsApp — Plásticos JalMex

## 1. Principios de Seguridad en Canales de WhatsApp

A diferencia de las integraciones complejas basadas en API que almacenan tokens secretos y exponen endpoints de webhook, la arquitectura de **enlaces directos `wa.me`** es intrínsecamente segura y de superficie de ataque mínima. No obstante, se aplicaron rigurosas medidas de protección:

---

## 2. Medidas de Seguridad Específicas

### 2.1. Prevención de Inyección de URLs y Dominios Arbitrarios
- La construcción de los enlaces está restringida por diseño al dominio seguro:
  ```typescript
  `https://wa.me/${cleanNumber}?text=${encodedText}`
  ```
- No se permite que el administrador o un atacante modifique el dominio base para redirigir tráfico a sitios maliciosos o de phishing.

### 2.2. Codificación Estricta contra Inyecciones (XSS y Parámetros)
- Todos los textos generados se procesan a través de `encodeURIComponent()` en TypeScript y `rawurlencode()` en PHP.
- Los caracteres como comillas, etiquetas HTML (`<script>`), ampersands (`&`), signos de interrogación (`?`) o almohadillas (`#`) son codificados como entidades hexadecimales de URL, imposibilitando la alteración de la cadena de consulta (*Query String Injection*).

### 2.3. Blindaje de la Configuración Comercial
- Las operaciones de guardado de los parámetros de WhatsApp están protegidas por el sistema RBAC:
  - Solo usuarios autenticados con permiso explícito `settings.update` (Superadministradores) pueden modificar el número o plantillas.
  - Se verifica el token CSRF en cada solicitud de actualización.
  - Cada modificación genera un registro inmutable en la tabla `activity_logs` indicando el usuario, IP y hora.

### 2.4. Ausencia Total de Credenciales Secretas
- No se almacenan claves de API de Meta, secretos de cliente ni tokens de WhatsApp Business en la base de datos ni en el archivo `.env`. No existe riesgo de fuga de credenciales.
