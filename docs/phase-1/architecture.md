# Especificación de Arquitectura Técnica
## Proyecto: Catálogo Digital Plásticos JalMex
**Fase:** Fase 1 — Análisis, Arquitectura y Diseño UX/UI  
**Versión:** 1.0  
**Fecha:** Noviembre 2026

---

## 1. Visión General de la Arquitectura

Para cumplir con las restricciones del proyecto y garantizar una experiencia de usuario de vanguardia compatible con **hosting compartido convencional**, se selecciona el patrón **Monolito Híbrido Moderno (Modern Monolith)** basado en **Laravel + Inertia.js + React + TypeScript + Tailwind CSS**.

Esta arquitectura combina lo mejor de dos mundos:
1. **La solidez, seguridad y simplicidad de despliegue de Laravel** en el backend (routing unificado, ORM Eloquent, autenticación por sesión segura, almacenamiento local de archivos y migraciones).
2. **La interactividad y fluidez de una Single Page Application (SPA)** con React y TypeScript en el frontend, sin la complejidad de gestionar dos servidores independientes, ni la sobrecarga de autenticación por tokens JWT o configuraciones complejas de CORS.

```mermaid
graph TD
    subgraph "Cliente (Navegador Web)"
        User[Usuario / Prospecto / Administrador]
        ReactApp["Frontend React 18+ (TypeScript + Tailwind CSS)"]
        InertiaClient["Adaptador Cliente Inertia.js"]
        WAButton["Enlace WhatsApp (wa.me API)"]
    end

    subgraph "Infraestructura Hosting Compartido"
        WebServer["Servidor Web Apache / LiteSpeed (.htaccess)"]
        PublicDir["Directorio Público: /public (index.php, CSS/JS Vite, Storage Symlink)"]
        
        subgraph "Backend Laravel"
            Router["Laravel Routing (web.php)"]
            AuthMid["Middlewares (CSRF, Session, Authenticated)"]
            
            subgraph "Controladores"
                PubCtrl["Public\\CatalogController"]
                HomeCtrl["Public\\HomeController"]
                AdminProdCtrl["Admin\\ProductController"]
                AdminCatCtrl["Admin\\CategoryController"]
                AdminSetCtrl["Admin\\SettingsController"]
                AuthCtrl["Auth\\AuthenticatedSessionController"]
            end
            
            Eloquent["Eloquent ORM (Modelos: Product, Category, Setting)"]
            StorageService["Local Disk Storage (/storage/app/public)"]
        end

        subgraph "Persistencia"
            MySQL[("Base de Datos MySQL / MariaDB")]
            FileSystem["Sistema de Archivos Local (/storage/app/public/products)"]
        end
    end

    User -->|Navega / Consulta| ReactApp
    ReactApp <-->|Protocolo Inertia (JSON Props / XHR)| InertiaClient
    InertiaClient <-->|HTTPS| WebServer
    WebServer --> PublicDir
    PublicDir --> Router
    Router --> AuthMid
    AuthMid --> PubCtrl & HomeCtrl & AdminProdCtrl & AdminCatCtrl & AdminSetCtrl & AuthCtrl
    PubCtrl & HomeCtrl & AdminProdCtrl & AdminCatCtrl & AdminSetCtrl --> Eloquent
    AdminProdCtrl --> StorageService
    StorageService --> FileSystem
    Eloquent <--> MySQL
    ReactApp -->|Clic en Cotizar| WAButton
    WAButton -.->|Redirección Externa| WhatsAppApp["Servidores WhatsApp / App Móvil"]
```

---

## 2. Decisiones Técnicas y Justificación para Hosting Compartido

| Decisión Arquitectónica | Elección | Justificación Técnica & Operativa |
|---|---|---|
| **Arquitectura de Enlace** | **Inertia.js** | Elimina la necesidad de construir una API REST/GraphQL paralela con gestión de tokens y CORS. Laravel envía directamente las propiedades (props) a los componentes de página de React. No requiere servidor Node.js en producción. |
| **Monolito Unificado** | **Laravel + React en un solo repositorio** | Los archivos compilados de React (`dist/assets`) se generan con `npm run build` y se ubican en la carpeta `public/build` de Laravel. El hosting solo sirve Laravel mediante Apache/PHP. |
| **Lenguaje Frontend** | **TypeScript** | Proporciona tipado estático estricto para modelos comerciales (`Product`, `Category`, `Attribute`, `Setting`), reduciendo a cero los errores en tiempo de ejecución de claves no definidas. |
| **Estilos y Maquetación** | **Tailwind CSS** | Purga clases no utilizadas al compilar, produciendo una hoja de estilo ultraligera (~15-25 KB gzipped), ideal para optimizar el First Contentful Paint (FCP) en conexiones móviles de hosting compartido. |
| **Base de Datos** | **MySQL 5.7+ / MariaDB 10.3+** | Motor estándar disponible en el 100% de los paneles de hosting compartido (cPanel, Plesk, DirectAdmin). Totalmente compatible con migraciones de Laravel y gestionable vía phpMyAdmin. |
| **Almacenamiento de Imágenes** | **Driver Local (`public`) con Enlace Simbólico** | Evita costos recurrentes de buckets S3 o CDNs de terceros. Laravel guarda las fotos en `storage/app/public/products/` y se exponen públicamente a través de `public/storage`. |
| **Manejo de Imágenes** | **Intervention Image / GD PHP** | Se aprovecha la extensión nativa `gd` o `imagick` de PHP para generar miniaturas y optimizaciones WebP al momento de la carga sin recurrir a software externo. |
| **Sesiones y Caché** | **Drivers `file` o `database`** | Se descarta Redis obligatorio, ya que los planes compartidos rara vez disponen de sockets Redis persistentes sin costo extra. Laravel maneja sesiones y caché de manera eficiente con archivos locales o tablas MySQL. |

---

## 3. Separación de Responsabilidades en la Aplicación

```
┌─────────────────────────────────────────────────────────────┐
│                       CAPA DE VISTA                         │
│   React 18 Pages & Components (resources/js/Pages)           │
│   • Public: Home, Catalog, ProductDetail, Contact           │
│   • Admin: Dashboard, Products, Categories, Settings        │
└──────────────────────────────▲──────────────────────────────┘
                               │ JSON Props vía Inertia
┌──────────────────────────────▼──────────────────────────────┐
│                    CAPA DE CONTROLADORES                    │
│   app/Http/Controllers                                      │
│   • Orquestan la petición, autorizan y retornan:            │
│     Inertia::render('Catalogo/Detalle', ['producto' => $dto])│
└──────────────────────────────▲──────────────────────────────┘
                               │ Valida
┌──────────────────────────────▼──────────────────────────────┐
│                  CAPA DE VALIDACIÓN (REQUESTS)              │
│   app/Http/Requests                                         │
│   • ProductStoreRequest, ProductUpdateRequest, etc.         │
│   • Reglas estrictas de validación, sanitización y uploads  │
└──────────────────────────────▲──────────────────────────────┘
                               │ Consulta / Persiste
┌──────────────────────────────▼──────────────────────────────┐
│                  CAPA DE DOMINIO Y MODELOS                  │
│   app/Models                                                │
│   • Product, Category, ProductImage, ProductAttribute, etc. │
│   • Scopes: scopePublished(), scopeFeatured()                │
│   • Casts, Accessors y Generación de WhatsApp Link          │
└──────────────────────────────▲──────────────────────────────┘
                               │
┌──────────────────────────────▼──────────────────────────────┐
│                    CAPA DE PERSISTENCIA                     │
│   MySQL (Eloquent ORM) + Local Storage (Storage::disk)      │
└─────────────────────────────────────────────────────────────┘
```

### 3.1. Controladores (Controllers)
- **Delgados y especializados (Skinny Controllers):** Su única función es recibir la petición, delegar la validación al Form Request correspondiente, invocar las consultas Eloquent y retornar una respuesta `Inertia::render()`.
- **Estructura separada por dominios:**
  - `App\Http\Controllers\Public\`: Controladores para la navegación libre de los clientes.
  - `App\Http\Controllers\Admin\`: Controladores protegidos para la administración del catálogo.
  - `App\Http\Controllers\Auth\`: Controladores de inicio/cierre de sesión.

### 3.2. Form Requests (Validaciones desacopladas)
- Cada mutación administrativa (crear categoría, editar producto, cambiar ajustes) cuenta con su propia clase `FormRequest` en `app/Http/Requests/Admin/`.
- Garantiza que ninguna lógica de validación contamine los controladores ni permita inserciones no saneadas.

### 3.3. Modelos y Relaciones Eloquent
- Uso de **Slugs Automáticos:** Los modelos `Category` y `Product` generan sus slugs mediante un observer o evento `saving` para asegurar URLs amigables limpias sin requerir librerías pesadas.
- **Scopes Reutilizables:**
  - `Product::published()`: Filtra únicamente artículos visibles al público (`is_active = true`).
  - `Product::featured()`: Filtra artículos destacados para la home (`is_featured = true`).
- **Accesor para WhatsApp:** El modelo `Product` cuenta con un método o atributo calculado (`getWhatsappUrlAttribute()`) que genera la URL codificada con el teléfono dinámico registrado en los `Settings`.

---

## 4. Estrategia de Enrutamiento

### 4.1. Rutas Públicas (`routes/web.php`)
| Verbo | Ruta | Controlador y Método | Propósito |
|---|---|---|---|
| `GET` | `/` | `Public\HomeController@index` | Portada comercial con banners, categorías y productos destacados. |
| `GET` | `/catalogo` | `Public\CatalogController@index` | Catálogo general con buscador y filtros combinados. |
| `GET` | `/catalogo/categoria/{slug}` | `Public\CatalogController@byCategory` | Catálogo filtrado por una categoría específica. |
| `GET` | `/producto/{slug}` | `Public\CatalogController@show` | Ficha técnica completa de un producto con su galería. |
| `GET` | `/nosotros` | `Public\PageController@about` | Información de Plásticos JalMex, trayectoria y valores. |
| `GET` | `/contacto` | `Public\PageController@contact` | Datos de ubicación, teléfonos, mapa y enlaces. |

### 4.2. Rutas Administrativas (`routes/admin.php` o prefijo en `routes/web.php`)
Todas las rutas de administración están agrupadas bajo el prefijo `/admin`, protegidas por el middleware `auth` y verificación de rol administrador.

| Verbo | Ruta | Controlador y Método | Propósito |
|---|---|---|---|
| `GET` | `/admin/login` | `Auth\AuthenticatedSessionController@create` | Formulario de autenticación administrativa. |
| `POST` | `/admin/login` | `Auth\AuthenticatedSessionController@store` | Procesar inicio de sesión y emisión de cookie de sesión. |
| `POST` | `/admin/logout` | `Auth\AuthenticatedSessionController@destroy` | Cierre de sesión y revocación de credenciales. |
| `GET` | `/admin/dashboard` | `Admin\DashboardController@index` | Métricas y resumen del catálogo. |
| `RESOURCE` | `/admin/categorias` | `Admin\CategoryController` | CRUD completo de categorías (index, create, store, edit, update, destroy). |
| `RESOURCE` | `/admin/productos` | `Admin\ProductController` | CRUD completo de productos (index, create, store, edit, update, destroy). |
| `POST` | `/admin/productos/{id}/imagenes` | `Admin\ProductImageController@store` | Carga de nuevas imágenes a la galería del producto. |
| `DELETE` | `/admin/imagenes/{id}` | `Admin\ProductImageController@destroy` | Eliminación de imagen individual de galería. |
| `PUT` | `/admin/imagenes/{id}/principal` | `Admin\ProductImageController@setPrimary` | Marcar fotografía como portada principal del producto. |
| `GET` | `/admin/configuracion` | `Admin\SettingsController@edit` | Formulario de datos comerciales y número de WhatsApp. |
| `PUT` | `/admin/configuracion` | `Admin\SettingsController@update` | Guardar cambios de configuración global. |

---

## 5. Estrategia de Autenticación y Seguridad

1. **Autenticación por Sesión Stateful (Laravel Session Cookie):**
   - No se emplean tokens en `localStorage` (evitando riesgos de robo de token por XSS).
   - Se utiliza la cookie de sesión nativa de Laravel con banderas `HttpOnly`, `SameSite=Lax` y `Secure` (en entornos HTTPS).
2. **Protección Anti-Fuerza Bruta (Rate Limiting):**
   - Límite de 5 intentos fallidos por minuto en `/admin/login` antes de bloquear temporalmente la IP mediante el componente `RateLimiter` de Laravel.
3. **Manejo de Errores e Inertia:**
   - Errores de validación devueltos de forma transparente a través de los props de Inertia (`errors`), mostrándose de inmediato en el formulario de React sin recargar la página.

---

## 6. Configuración de Variables de Entorno Clave (`.env`)

```ini
APP_NAME="Plásticos JalMex"
APP_ENV=production
APP_KEY=base64:...
APP_DEBUG=false
APP_URL=https://www.plasticosjalmex.com

# Almacenamiento local compatible con cPanel
FILESYSTEM_DISK=public

# Conexión a Base de Datos MySQL
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=jalmex_catalogo
DB_USERNAME=jalmex_user
DB_PASSWORD=secret_db_password

# Caché y Sesiones basadas en archivos locales (Sin Redis obligatorio)
BROADCAST_CONNECTION=log
CACHE_STORE=file
QUEUE_CONNECTION=sync
SESSION_DRIVER=file
SESSION_LIFETIME=120

# Configuración por defecto de WhatsApp Comercial
WHATSAPP_PHONE=523312345678
WHATSAPP_DEFAULT_MESSAGE="Hola Plásticos JalMex, me comunico desde su catálogo digital para solicitar información."
```
