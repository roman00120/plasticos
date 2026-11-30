# Estructura del Proyecto y Organización de Código
## Proyecto: Catálogo Digital Plásticos JalMex
**Fase:** Fase 1 — Análisis, Arquitectura, Diseño UX/UI y Planificación Técnica  
**Versión:** 2.0 (Actualizada con RBAC, Auditoría y Subcategorías)  
**Fecha:** Noviembre 2026

---

## 1. Visión General del Repositorio

El proyecto se organiza bajo la arquitectura **Laravel 11+** con integración monolítica de **Inertia.js**, **React 18+**, **TypeScript** y **Tailwind CSS**.

Toda la aplicación reside en un único repositorio git, eliminando la duplicación de infraestructuras y asegurando tipado estricto entre backend y frontend.

---

## 2. Árbol de Directorios del Proyecto

```
plasticos/
├── app/
│   ├── Http/
│   │   ├── Controllers/
│   │   │   ├── Admin/
│   │   │   │   ├── ActivityLogController.php      # Consulta de auditoría (Superadmin)
│   │   │   │   ├── CategoryController.php         # CRUD Categorías y Subcategorías
│   │   │   │   ├── DashboardController.php        # Estadísticas del catálogo
│   │   │   │   ├── ProductController.php          # CRUD Envases plásticos
│   │   │   │   ├── ProductImageController.php     # Galería, fotos y orden
│   │   │   │   ├── RoleController.php             # Roles y permisos RBAC
│   │   │   │   ├── SettingsController.php         # Teléfono WhatsApp y datos
│   │   │   │   └── UserController.php             # Usuarios administrativos
│   │   │   ├── Auth/
│   │   │   │   └── AuthenticatedSessionController.php # Login / Logout / Rate limiting
│   │   │   └── Public/
│   │   │       ├── CatalogController.php          # Vistas públicas y filtros
│   │   │       ├── HomeController.php             # Portada (réplica de imagen)
│   │   │       └── PageController.php             # Nosotros y Contacto
│   │   ├── Middleware/
│   │   │   ├── HandleInertiaRequests.php          # Inyección de props compartidas
│   │   │   └── CheckRolePermission.php           # Verificación de permisos RBAC
│   │   └── Requests/
│   │       ├── Admin/
│   │       │   ├── CategoryRequest.php
│   │       │   ├── ProductRequest.php
│   │       │   ├── RoleRequest.php
│   │       │   ├── SettingsRequest.php
│   │       │   └── UserRequest.php
│   │       └── Auth/
│   │           └── LoginRequest.php
│   ├── Models/
│   │   ├── ActivityLog.php
│   │   ├── Category.php
│   │   ├── Permission.php
│   │   ├── Product.php
│   │   ├── ProductAttribute.php
│   │   ├── ProductImage.php
│   │   ├── Role.php
│   │   ├── Setting.php
│   │   └── User.php
│   ├── Policies/
│   │   ├── CategoryPolicy.php
│   │   ├── ProductPolicy.php
│   │   ├── SettingPolicy.php
│   │   └── UserPolicy.php
│   └── Services/
│       ├── ActivityLogger.php                     # Servicio inmutable de auditoría
│       ├── ImageOptimizationService.php           # Conversión y compresión WebP
│       └── WhatsAppUrlBuilder.php                 # Constructor de URLs wa.me
│
├── bootstrap/
│   └── app.php
│
├── config/
│   ├── app.php
│   ├── database.php
│   ├── filesystems.php
│   ├── inertia.php
│   └── jalmex.php
│
├── database/
│   ├── migrations/
│   │   ├── 2026_11_29_000001_create_roles_table.php
│   │   ├── 2026_11_29_000002_create_permissions_table.php
│   │   ├── 2026_11_29_000003_create_role_permissions_table.php
│   │   ├── 2026_11_29_000004_create_users_table.php
│   │   ├── 2026_11_29_000005_create_activity_logs_table.php
│   │   ├── 2026_11_29_000006_create_categories_table.php
│   │   ├── 2026_11_29_000007_create_products_table.php
│   │   ├── 2026_11_29_000008_create_product_images_table.php
│   │   ├── 2026_11_29_000009_create_product_attributes_table.php
│   │   └── 2026_11_29_000010_create_settings_table.php
│   └── seeders/
│       ├── DatabaseSeeder.php
│       ├── RolePermissionSeeder.php
│       ├── SuperAdminSeeder.php
│       ├── CategorySeeder.php                     # 10 categorías de referencia
│       ├── ProductSeeder.php                      # 6 productos destacados
│       └── SettingSeeder.php                      # WhatsApp inicial
│
├── docs/
│   └── phase-1/
│       ├── architecture.md
│       ├── database-design.md
│       ├── deployment.md
│       ├── navigation-map.md
│       ├── project-roadmap.md
│       ├── project-structure.md
│       ├── prototype.html
│       ├── requirements.md
│       ├── roles-permissions.md
│       ├── ux-ui.md
│       └── visual-reference.md
│
├── public/
│   ├── .htaccess
│   ├── favicon.ico
│   ├── index.php
│   ├── robots.txt
│   ├── build/                                    # Compilado por Vite (npm run build)
│   │   ├── assets/
│   │   └── manifest.json
│   └── storage -> ../storage/app/public          # Enlace simbólico de imágenes
│
├── resources/
│   ├── css/
│   │   └── app.css                               # Tailwind CSS (@tailwind base, etc.)
│   ├── js/
│   │   ├── app.tsx                               # Entrada de Inertia + React
│   │   ├── Components/
│   │   │   ├── Admin/
│   │   │   │   ├── ActivityLogTable.tsx
│   │   │   │   ├── AdminNavbar.tsx
│   │   │   │   ├── AdminSidebar.tsx
│   │   │   │   ├── ConfirmModal.tsx
│   │   │   │   ├── ImageGalleryManager.tsx
│   │   │   │   └── StatsCard.tsx
│   │   │   ├── Common/
│   │   │   │   ├── Badge.tsx
│   │   │   │   ├── Button.tsx
│   │   │   │   ├── Modal.tsx
│   │   │   │   ├── Pagination.tsx
│   │   │   │   └── TextInput.tsx
│   │   │   └── Public/
│   │   │       ├── BenefitsBar.tsx               # 4 beneficios con iconos verdes
│   │   │       ├── CategoryPills.tsx             # 10 pastillas con miniatura
│   │   │       ├── FloatingWhatsAppButton.tsx
│   │   │       ├── Footer.tsx
│   │   │       ├── Header.tsx                    # Logo + Buscador con botón rojo
│   │   │       ├── HeroBanner.tsx                # Banner idéntico a referencia
│   │   │       ├── NavigationBar.tsx             # Botón rojo categorías + enlaces
│   │   │       ├── ProductCard.tsx               # Tarjeta con botón WhatsApp (sin precio)
│   │   │       └── TopBar.tsx                    # Franja verde oscura superior
│   │   ├── Layouts/
│   │   │   ├── AdminLayout.tsx
│   │   │   ├── AuthLayout.tsx
│   │   │   └── PublicLayout.tsx
│   │   ├── Pages/
│   │   │   ├── Admin/
│   │   │   │   ├── Activity/
│   │   │   │   │   └── Index.tsx
│   │   │   │   ├── Categories/
│   │   │   │   │   ├── Create.tsx
│   │   │   │   │   ├── Edit.tsx
│   │   │   │   │   └── Index.tsx
│   │   │   │   ├── Dashboard.tsx
│   │   │   │   ├── Products/
│   │   │   │   │   ├── Create.tsx
│   │   │   │   │   ├── Edit.tsx
│   │   │   │   │   └── Index.tsx
│   │   │   │   ├── Roles/
│   │   │   │   │   └── Index.tsx
│   │   │   │   ├── Settings/
│   │   │   │   │   └── Edit.tsx
│   │   │   │   └── Users/
│   │   │   │       ├── Create.tsx
│   │   │   │       ├── Edit.tsx
│   │   │   │       └── Index.tsx
│   │   │   ├── Auth/
│   │   │   │   └── Login.tsx
│   │   │   └── Public/
│   │   │       ├── About.tsx
│   │   │       ├── Catalog.tsx
│   │   │       ├── Contact.tsx
│   │   │       ├── Home.tsx
│   │   │       └── ProductDetail.tsx
│   │   ├── types/
│   │   │   ├── index.d.ts
│   │   │   ├── models.ts
│   │   │   └── props.ts
│   │   └── utils/
│   │       └── whatsapp.ts
│   └── views/
│       └── app.blade.php
│
├── routes/
│   ├── console.php
│   └── web.php
│
├── storage/
│   ├── app/
│   │   └── public/
│   │       ├── categories/
│   │       └── products/
│   ├── framework/
│   └── logs/
│
├── .env.example
├── .gitignore
├── composer.json
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

---

## 3. Interfaces de Tipado TypeScript Clave (`resources/js/types/models.ts`)

```typescript
export interface Role {
  id: number;
  name: string;
  slug: 'super_admin' | 'admin' | 'editor';
  description?: string;
}

export interface Permission {
  id: number;
  name: string;
  slug: string;
  module: string;
}

export interface User {
  id: number;
  role_id: number;
  name: string;
  email: string;
  is_active: boolean;
  last_login_at?: string;
  role?: Role;
}

export interface ActivityLog {
  id: number;
  user_name: string;
  action: string;
  module: string;
  subject_label?: string;
  ip_address?: string;
  created_at: string;
}

export interface Category {
  id: number;
  parent_id?: number | null;
  name: string;
  slug: string;
  description?: string;
  image_path?: string;
  is_active: boolean;
  is_featured: boolean;
  order: number;
  children?: Category[];
  products_count?: number;
}

export interface ProductAttribute {
  id: number;
  product_id: number;
  name: string;
  value: string;
  order: number;
}

export interface ProductImage {
  id: number;
  product_id: number;
  image_path: string;
  url: string;
  alt_text?: string;
  is_primary: boolean;
  order: number;
}

export interface Product {
  id: number;
  category_id: number;
  subcategory_id?: number | null;
  sku: string;
  name: string;
  slug: string;
  short_description?: string;
  description?: string;
  material_type?: string;
  capacity_volume?: string;
  neck_finish?: string;
  is_featured: boolean;
  is_active: boolean;
  order: number;
  category?: Category;
  subcategory?: Category;
  images: ProductImage[];
  primary_image?: ProductImage;
  attributes: ProductAttribute[];
  whatsapp_inquiry_url: string;
}
```
