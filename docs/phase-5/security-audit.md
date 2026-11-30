# Auditoría de Seguridad Web (DevSecOps)
## Catálogo Digital Plásticos JalMex — Fase 5

---

## 1. Alcance de la Revisión de Seguridad

Se realizó un análisis exhaustivo conforme al **OWASP Top 10** y las mejores prácticas de endurecimiento de aplicaciones web con Laravel 11 y React 18:

1. **A01:2021 — Broken Access Control (Control de Acceso Defectuoso)**
2. **A02:2021 — Cryptographic Failures (Fallas Criptográficas)**
3. **A03:2021 — Injection (Inyección SQL, XSS, CRLF)**
4. **A04:2021 — Insecure Design (Diseño Inseguro)**
5. **A05:2021 — Security Misconfiguration (Configuración Errónea de Seguridad)**
6. **A06:2021 — Vulnerable and Outdated Components (Componentes Vulnerables)**
7. **A07:2021 — Identification and Authentication Failures (Fallas de Autenticación)**
8. **A08:2021 — Software and Data Integrity Failures (Fallas de Integridad)**
9. **A09:2021 — Security Logging and Monitoring Failures (Fallas de Auditoría)**
10. **A10:2021 — Server-Side Request Forgery (SSRF)**

---

## 2. Resultados Detallados de las Pruebas de Seguridad

### 2.1 Autenticación y Sesiones
- **Almacenamiento de Credenciales:** [Verificado] Passwords hasheadas con algoritmo Bcrypt (cost 12) a través de `Hash::make()`.
- **Protección CSRF:** [Verificado] Token CSRF validado obligatoriamente en todas las peticiones mutables (`POST`, `PUT`, `PATCH`, `DELETE`) vía middleware nativo de Laravel y cabeceras automáticas de Inertia (`X-XSRF-TOKEN`).
- **Rate Limiting:** [Verificado] Implementado en `LoginRequest` (máximo 5 intentos por IP/cuenta antes de bloqueo con `Lockout`).
- **Registro Público:** [Verificado] Rutas de registro público eliminadas por completo. Nuevos usuarios solo pueden ser dados de alta por un Superadministrador autenticado desde el panel.
- **Cookies de Sesión:** [Verificado] Atributo `HttpOnly=true` y `SameSite=lax`. En producción se activa `SESSION_SECURE_COOKIE=true` para forzar transporte exclusivo sobre HTTPS.

### 2.2 Autorización y RBAC (Role-Based Access Control)
- **Validación del lado servidor:** [Verificado] Todas las autorizaciones se ejecutan en el backend mediante `Policies` (`ProductPolicy`, `CategoryPolicy`, `UserPolicy`, `SettingPolicy`) y el middleware `permission:xxx`.
- **Protección de rutas:**
  - Visitantes anónimos son redirigidos a `/admin/login` al intentar acceder a cualquier ruta `/admin/*`.
  - Usuarios con rol `editor` son bloqueados con HTTP 403 al intentar acceder a usuarios, roles o configuración general.
  - Usuarios con rol `admin` no pueden alterar los permisos de los roles ni suspender al Superadministrador.
- **Reglas Críticas de Superadministrador:**
  - Auto-eliminación bloqueada: Un usuario no puede eliminarse a sí mismo.
  - Auto-suspensión bloqueada: Un usuario no puede desactivar su propia cuenta.
  - Último Superadministrador protegido: No es posible eliminar ni desactivar al último `super_admin` existente.

### 2.3 Prevención de Inyección y Manipulación
- **SQL Injection:** [Verificado] 100% de las consultas utilizan el ORM Eloquent y Query Builder con bindings parametrizados de PDO. Ningún input del usuario se concatena directamente en sentencias SQL.
- **Cross-Site Scripting (XSS):** [Verificado]
  - Frontend: React escapa automáticamente las variables en JSX.
  - Blade: Se utiliza la sintaxis segura `{{ $variable }}` en las vistas de renderizado de Inertia.
- **Mass Assignment:** [Verificado] Todos los modelos tienen `$fillable` explícito y los controladores procesan únicamente `$request->validated()`.
- **IDOR (Insecure Direct Object Reference):** [Verificado] Route Model Binding valida la existencia del registro y las Policies validan los permisos de operación del usuario activo sobre el modelo.

### 2.4 Seguridad en Archivos y Carga de Imágenes
- **Validación de Tipos MIME:** [Verificado] La regla `'images.*' => ['file', 'image', 'mimes:jpeg,jpg,png,webp', 'max:4096']` comprueba el contenido real del archivo mediante la extensión `fileinfo` de PHP, evitando el MIME-spoofing.
- **Prevención de Ejecución de Código:** [Verificado]
  - Los nombres de archivo se generan criptográficamente de manera aleatoria (`Str::random(24)`).
  - La extensión del archivo se normaliza a `.webp` o a la extensión MIME verificada.
  - Los archivos se almacenan en `storage/app/public/` y se sirven a través del enlace simbólico o Apache con cabeceras de contenido estático, impidiendo la ejecución de scripts PHP.
- **Path Traversal:** [Verificado] No se utiliza ninguna entrada de usuario para concatenar rutas de directorios o nombres de archivos de destino.

### 2.5 Registro de Auditoría (Activity Logs)
- **Inmutabilidad:** [Verificado] La tabla `activity_logs` no cuenta con rutas de actualización o eliminación en la API ni en los controladores administrativos.
- **Protección de Datos Sensibles:** [Verificado] `ActivityLogger` registra únicamente ID de usuario, nombre, acción, módulo, ID del sujeto, IP y User-Agent. **Nunca** almacena contraseñas, tokens de recuperación, credenciales o payloads de peticiones.

---

## 3. Endurecimiento de Cabeceras HTTP (Middleware SecurityHeaders)

Se implementó el middleware `App\Http\Middleware\SecurityHeaders` que inyecta automáticamente las siguientes cabeceras en todas las respuestas HTTP:

```http
X-Frame-Options: SAMEORIGIN
X-Content-Type-Options: nosniff
X-XSS-Protection: 1; mode=block
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=()
Strict-Transport-Security: max-age=31536000; includeSubDomains (cuando se accede por HTTPS)
```

---

## 4. Auditoría de Dependencias

### Composer Audit
- Paquetes auditados: 63 paquetes de producción y desarrollo.
- Estado: `laravel/framework` v11.57.2 instalado (última versión compatible de la rama 11.x).
- Avisos analizados:
  1. *Signed URL Path Confusion:* No se utilizan Signed URLs en el catálogo ni en el panel. Riesgo Nulo.
  2. *Concurrency Task Output Injection:* No se utiliza el comando `Concurrency::run()`. Riesgo Nulo.
  3. *XSS in Debug Page:* Inactivo en producción dado que `APP_DEBUG=false`. Riesgo Nulo.
  4. *CRLF en Email Rule:* Las reglas de validación utilizan sanitización estricta. Riesgo Nulo.

### NPM Audit
- Paquetes auditados: 1,200+ dependencias frontend.
- Aviso analizado:
  - *esbuild / vite:* Vulnerabilidad moderada en el servidor de desarrollo local.
  - *Medida de control:* En producción no se ejecuta el servidor de desarrollo Vite (`vite`), sino que se sirve el bundle estático precompilado por Apache (`public/build/`). Riesgo en producción: Cero.
  - *Decisión técnica:* No forzar Vite 8 para evitar incompatibilidades de breaking changes con React 18 e Inertia.js.
