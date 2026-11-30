# Sistema de Autenticación y Seguridad de Acceso — Plásticos JalMex

## 1. Alcance y Arquitectura de Autenticación

El sistema de autenticación de **Plásticos JalMex** ha sido implementado utilizando **Laravel Breeze** adaptado para Inertia.js con React y TypeScript, con personalizaciones específicas para un entorno corporativo privado:

- **Ruta de Acceso:** `https://dominio.com/admin/login` (con alias `login`).
- **Autenticación por Sesión Basada en Cookies HTTP-Only:** No expone tokens JWT en LocalStorage, protegiendo al sistema contra vulnerabilidades XSS.
- **Protección CSRF:** Cada petición Inertia o Axios viaja con el token `X-XSRF-TOKEN` cifrado generado por Laravel.

---

## 2. Política de Cuentas y Desactivación del Auto-Registro Público

En estricto cumplimiento con los requisitos de seguridad:
- **Auto-registro público deshabilitado:** Las rutas `/register` responden con código de estado HTTP 404 (Not Found). Ningún visitante externo puede crear cuentas en el sistema.
- **Aprovisionamiento Exclusivo por Administradores:** Las cuentas son dadas de alta exclusivamente por usuarios con rol `Superadministrador` o `Administrador` desde el panel de control (`/admin/users`).
- **Comando de Emergencia por Consola:** Creación de cuenta maestra mediante Artisan:
  ```bash
  php artisan jalmex:superadmin
  ```

---

## 3. Flujo de Inicio de Sesión y Verificaciones

El proceso de autenticación en `AuthenticatedSessionController.php` aplica la siguiente lógica secuencial:

```mermaid
flowchart TD
    A[Usuario ingresa correo y contraseña] --> B{Validación de credenciales}
    B -- Incorrectas --> C[Registra intento fallido y bloquea tras 5 intentos]
    B -- Correctas --> D{¿Usuario is_active == true?}
    D -- Inactivo / Suspendido --> E[Cierra sesión de inmediato, devuelve error de cuenta suspendida]
    D -- Activo --> F[Regenera ID de sesión contra Session Fixation]
    F --> G[Actualiza last_login_at en base de datos]
    G --> H[Registra evento en activity_logs: login]
    H --> I[Redirige a /admin/dashboard con Inertia]
```

### Código Clave de Verificación:
```php
// app/Http/Controllers/Auth/AuthenticatedSessionController.php
$request->authenticate();

if (!$request->user()->is_active) {
    Auth::guard('web')->logout();
    $request->session()->invalidate();
    $request->session()->regenerateToken();

    throw ValidationException::withMessages([
        'email' => 'Su cuenta se encuentra inactiva o suspendida. Contacte al administrador.',
    ]);
}

$request->user()->update(['last_login_at' => now()]);
ActivityLogger::log('login', 'auth', $request->user()->id, "Inicio de sesión: {$request->user()->email}");
```

---

## 4. Medidas de Mitigación contra Ataques de Fuerza Bruta

1. **Rate Limiting con Throttling:**
   - La clase `LoginRequest` utiliza `RateLimiter::hit($this->throttleKey())`.
   - Si se detectan más de **5 intentos fallidos consecutivos** para una combinación de correo y dirección IP, el sistema bloquea los intentos de autenticación durante **60 segundos**, arrojando el mensaje:
     > *"Demasiados intentos de acceso. Por favor intente nuevamente en X segundos."*
2. **Hash Criptográfico de Contraseñas:**
   - Algoritmo estándar `Bcrypt` con coste dinámico administrado por `Hash::make()`.
   - Las contraseñas nunca se almacenan ni se transmiten en texto plano.
3. **Cierre de Sesión Seguro (`/logout`):**
   - Invalida la sesión activa del servidor.
   - Regenera el token CSRF para prevenir reutilización de tokens.
   - Registra el evento de cierre en la bitácora de auditoría.
