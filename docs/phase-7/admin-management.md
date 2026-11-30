# Administración de Páginas y Textos Legales — Plásticos JalMex
## Fase 7 — Panel Administrativo, RBAC y Auditoría

---

## 1. Solución Técnica de Administración

Para evitar introducir un CMS externo innecesario o modificar directamente los componentes React cuando la asesoría legal proporcione los textos definitivos, se reutilizó y extendió el subsistema nativo de `Setting` (`settings` table en MySQL).

### Claves Configurables en el Grupo `legal`:
- `legal_business_name`: Razón social o persona física responsable.
- `legal_rfc`: Registro Federal de Contribuyentes oficial.
- `legal_domicilio`: Domicilio fiscal completo.
- `legal_email_privacy`: Correo asignado para la atención de derechos ARCO.
- `legal_last_updated`: Fecha de vigencia / última revisión de los documentos.
- `legal_privacy_notice`: Texto personalizado para el Aviso de Privacidad.
- `legal_terms_conditions`: Texto personalizado para Términos y Condiciones.
- `legal_cookie_policy`: Texto personalizado para Política de Cookies.
- `legal_quotation_policy`: Texto personalizado para Política de Cotizaciones.

---

## 2. Seguridad y Control de Acceso (RBAC)

- La visualización y edición de estas configuraciones en `/admin/settings` está restringida por la política `SettingPolicy` (`$this->authorize('update', Setting::class)`).
- Requiere los permisos `settings.view` y `settings.update`, asignados exclusivamente al rol **Superadministrador**.
- Los usuarios con roles sin privilegios (ej. Editores, Visitantes) son bloqueados con código `403 Forbidden` o redirigidos al login.

---

## 3. Trazabilidad y Registro de Auditoría

Toda modificación realizada sobre los datos fiscales o los textos de las páginas legales genera de forma automática un registro inmutable en la tabla `activity_logs`:

```php
ActivityLogger::log('updated', 'settings', null, 'Configuración comercial, WhatsApp y páginas legales actualizada');
```

El registro almacena:
- `user_id` y `user_name` del administrador autenticado.
- `module`: `settings`.
- `action`: `updated`.
- `ip_address` y `user_agent`.
- Timestamp exacto de la modificación.
