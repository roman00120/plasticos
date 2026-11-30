# Suite de Pruebas Automatizadas — Plásticos JalMex

## 1. Estrategia de Pruebas

Para asegurar la confiabilidad, estabilidad y prevención de regresiones en el panel administrativo, se implementó una suite completa de pruebas de integración y características (**Feature Tests**) utilizando **PHPUnit 11** sobre Laravel 11.

Las pruebas se ejecutan en un entorno aislado con base de datos SQLite en memoria (`:memory:`), asegurando tiempos de ejecución veloces e independencia de infraestructura externa.

---

## 2. Resumen de Resultados de Ejecución

- **Total de Pruebas:** 46
- **Total de Aserciones:** 163
- **Estado:** 100% Exitosas (46 Passed, 0 Failed, 0 Warnings)
- **Tiempo de Ejecución:** ~15.5 segundos

---

## 3. Cobertura por Suites de Pruebas

```
   PASS  Tests\Unit\ExampleTest
  ✓ that true is true

   PASS  Tests\Feature\AdminAuthTest
  ✓ guest is redirected when accessing admin dashboard
  ✓ active superadmin can login and is redirected to admin dashboard
  ✓ inactive user cannot login
  ✓ user cannot login with invalid password
  ✓ authenticated user can logout

   PASS  Tests\Feature\AdminCategoryTest
  ✓ admin can view category tree
  ✓ admin can create category and subcategory
  ✓ cannot delete category with products

   PASS  Tests\Feature\AdminProductTest
  ✓ admin can view product list
  ✓ admin can create product with attributes
  ✓ rejects duplicate sku
  ✓ admin can toggle product status
  ✓ admin can delete product

   PASS  Tests\Feature\AdminRBACPermissionTest
  ✓ superadmin can access all modules
  ✓ admin can access catalog but cannot access users or settings
  ✓ editor can view and create products but cannot access users or roles

   PASS  Tests\Feature\AdminUserManagementTest
  ✓ superadmin can view users
  ✓ can create new editor user
  ✓ cannot delete self
  ✓ cannot deactivate last super admin
  ✓ editor cannot access user management

   PASS  Tests\Feature\Auth\AuthenticationTest
  ✓ login screen can be rendered
  ✓ users can authenticate using the login screen
  ✓ users can not authenticate with invalid password
  ✓ users can logout

   PASS  Tests\Feature\Auth\EmailVerificationTest
  ✓ email verification screen can be rendered
  ✓ email can be verified
  ✓ email is not verified with invalid hash

   PASS  Tests\Feature\Auth\PasswordConfirmationTest
  ✓ confirm password screen can be rendered
  ✓ password can be confirmed
  ✓ password is not confirmed with invalid password

   PASS  Tests\Feature\Auth\PasswordResetTest
  ✓ reset password link screen can be rendered
  ✓ reset password link can be requested
  ✓ reset password screen can be rendered
  ✓ password can be reset with valid token

   PASS  Tests\Feature\Auth\PasswordUpdateTest
  ✓ password can be updated
  ✓ correct password must be provided to update password

   PASS  Tests\Feature\Auth\RegistrationTest
  ✓ registration screen is disabled
  ✓ public cannot register via post

   PASS  Tests\Feature\ExampleTest
  ✓ the application returns a successful response

   PASS  Tests\Feature\ProfileTest
  ✓ profile page is displayed
  ✓ profile information can be updated
  ✓ email verification status is unchanged when the email address is unchanged
  ✓ user can delete their account
  ✓ correct password must be provided to delete account
```

---

## 4. Instrucciones para Ejecutar las Pruebas

Para correr la suite de pruebas completa en cualquier momento:

```bash
php artisan test
```

Para ejecutar una prueba específica:

```bash
php artisan test tests/Feature/AdminProductTest.php
php artisan test tests/Feature/AdminRBACPermissionTest.php
```
