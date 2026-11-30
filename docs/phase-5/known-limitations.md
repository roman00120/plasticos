# Limitaciones Conocidas y Alcance Técnico
## Catálogo Digital Plásticos JalMex — Fase 5

---

## 1. Limitaciones del Entorno Local de Pruebas

1. **Servidor MySQL/MariaDB Local Inactivo:**
   - En la máquina Windows local donde se desarrolló el proyecto, no se encuentra activo un servicio MySQL/MariaDB en el puerto 3306.
   - Las pruebas automatizadas se ejecutaron exitosamente contra el motor SQLite en memoria.
   - **Mitigación:** Todas las migraciones fueron auditadas campo por campo para garantizar estricta compatibilidad con las especificaciones de MySQL 8.0 y MariaDB (InnoDB, `utf8mb4_unicode_ci`, longitudes de índices < 191 caracteres, claves foráneas con tipos coincidentes). Se redactó la guía de verificación en `database-compatibility.md` para su comprobación en el servidor de pruebas.

2. **Repositorio Git no Inicializado:**
   - La carpeta raíz del proyecto no cuenta con el subdirectorio `.git/`.
   - **Mitigación:** Se preservó intacto el árbol de archivos y se documentaron todos los archivos agregados y modificados en el informe final. El propietario puede inicializar el repositorio con `git init` cuando lo requiera.

---

## 2. Decisiones de Dependencias Frontend (NPM)

1. **Vulnerabilidad Moderada en Servidor de Desarrollo Vite (`esbuild`):**
   - El reporte de `npm audit` señala una vulnerabilidad en versiones antiguas de `esbuild` incluidas por `vite@5.4.21`.
   - Para resolverlo automáticamente, npm sugiere actualizar forzosamente a `vite@8.4.0`.
   - **Evaluación de Riesgo:** Vite versión 8 contiene breaking changes importantes que desestabilizan la integración con `@inertiajs/react` y `laravel-vite-plugin`.
   - **Control Compensatorio:** Dicha vulnerabilidad afecta **únicamente** cuando se corre el servidor de desarrollo local (`npm run dev`) mediante solicitudes web cross-origin al puerto 5173. **En producción no se ejecuta el servidor Vite**, sino que Apache sirve exclusivamente los archivos estáticos HTML/JS/CSS precompilados de `public/build/`. Por lo tanto, el riesgo en producción es **CERO** y se priorizó la estabilidad de la aplicación.

---

## 3. Limitaciones Funcionales por Diseño (Reglas Comerciales Intencionales)

Las siguientes características **NO** son limitaciones no resueltas, sino **reglas comerciales estrictas** del modelo de negocio de Plásticos JalMex:

- **Sin Carrito de Compras ni Checkout:** No existe funcionalidad de agregar productos a un pedido acumulativo ni pasarela de pagos.
- **Sin Precios Públicos:** Los precios se cotizan de forma personalizada vía WhatsApp según el volumen solicitado (medio mayoreo o mayoreo).
- **Sin Existencias Públicas:** El catálogo no muestra cantidades de stock para evitar comprometer acuerdos comerciales en bodega.
- **WhatsApp Directo:** La comunicación no utiliza bots automáticos de Meta ni APIs empresariales de pago; enlaza directamente a la aplicación nativa de WhatsApp del cliente y vendedor mediante el protocolo universal `wa.me`.
