# Políticas de Seguridad e Integridad — Plásticos JalMex

## 1. Principios de Seguridad Implementados

El panel administrativo de Plásticos JalMex ha sido blindado siguiendo las recomendaciones de seguridad **OWASP Top 10** y las mejores prácticas del ecosistema Laravel:

---

## 2. Medidas de Seguridad Clave

### 2.1. Mitigación de Cross-Site Scripting (XSS)
- Todo el renderizado de datos dinámicos en el frontend se realiza a través de **React 18** y **TypeScript**, el cual escapa automáticamente cualquier cadena inyectada en el JSX.
- No se utiliza `dangerouslySetInnerHTML` en ningún componente del panel administrativo.

### 2.2. Protección contra Cross-Site Request Forgery (CSRF)
- Todas las peticiones mutables (`POST`, `PUT`, `PATCH`, `DELETE`) están protegidas por el middleware `VerifyCsrfToken`.
- Axios e Inertia envían automáticamente la cabecera `X-XSRF-TOKEN` extraída de una cookie cifrada con la directiva `SameSite=Lax`.

### 2.3. Autenticación y Prevención de Fuerza Bruta
- **Rate Limiting:** Máximo 5 intentos de login por minuto antes de un bloqueo temporal obligatorio de 60 segundos por IP/Email.
- **Session Fixation Prevention:** Regeneración del ID de sesión (`$request->session()->regenerate()`) inmediatamente después del inicio de sesión exitoso.
- **Cookies HTTP-Only y Seguras:** Previene que scripts maliciosos puedan acceder a la cookie de sesión del usuario.
- **Desactivación de Auto-Registro:** No existe interfaz pública para registrar usuarios.

### 2.4. Autorización y Control de Acceso Estricto (Backend First)
- Las políticas de autorización no dependen del frontend. Aunque un usuario malintencionado intente forzar peticiones HTTP hacia endpoints protegidos (ej. `/admin/users`, `/admin/settings`), los Form Requests, el middleware `permission` y las Policies de Laravel evalúan los permisos en el servidor y responden con un código **403 Forbidden**.

### 2.5. Bitácora de Auditoría Inmutable (`activity_logs`)
- Cada evento relevante es registrado en la tabla `activity_logs` mediante la clase `ActivityLogger`:
  - Quién ejecutó la acción (`user_id`, `user_name`).
  - Acción realizada (`created`, `updated`, `deleted`, `login`).
  - Módulo y entidad afectada (`products`, `categories`, `users`, `settings`, `images`).
  - Dirección IP del cliente y navegador (`User-Agent`).
  - Fecha y hora exacta del evento.

### 2.6. Salvaguarda del Último Superadministrador
- Se previene programáticamente la auto-eliminación, auto-suspensión o la desactivación del único Superadministrador restante, garantizando que el sistema nunca quede inaccesible.
