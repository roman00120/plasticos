# Mapa de Navegación e Inventario de Pantallas
## Proyecto: Catálogo Digital Plásticos JalMex
**Fase:** Fase 1 — Análisis, Arquitectura, Diseño UX/UI y Planificación Técnica  
**Versión:** 1.0  
**Fecha:** Noviembre 2026

---

## 1. Arquitectura de Información y Navegación

El sistema se divide rigurosamente en dos contextos independientes:
1. **Contexto Público (Catálogo y Prospección):** Accesible libremente por cualquier usuario sin necesidad de crear cuenta ni iniciar sesión.
2. **Contexto Privado (Backoffice Administrativo):** Bajo el prefijo `/admin`, protegido por autenticación estatal de Laravel y validación de roles y permisos.

```mermaid
graph TD
    subgraph "Área Pública (Sin Autenticación)"
        P1["PUB-01: Portada (Home) [/]"]
        P2["PUB-02: Catálogo General [/catalogo]"]
        P3["PUB-03: Por Categoría [/catalogo/categoria/:slug]"]
        P4["PUB-04: Por Subcategoría [/catalogo/:parent/:sub]"]
        P5["PUB-05: Ficha de Producto [/producto/:slug]"]
        P6["PUB-06: Nosotros [/nosotros]"]
        P7["PUB-07: Contacto [/contacto]"]
        WA["Canal Externo: WhatsApp Comercial (wa.me)"]
    end

    subgraph "Área Administrativa (/admin)"
        A1["ADM-01: Login [/admin/login]"]
        A2["ADM-02: Dashboard [/admin/dashboard]"]
        A3["ADM-03: Productos [/admin/products]"]
        A4["ADM-04: Nuevo Producto [/admin/products/create]"]
        A5["ADM-05: Editar Producto & Fotos [/admin/products/:id/edit]"]
        A6["ADM-06: Categorías & Subcategorías [/admin/categories]"]
        A7["ADM-07: Usuarios [/admin/users]"]
        A8["ADM-08: Roles & Permisos [/admin/roles]"]
        A9["ADM-09: Configuración [/admin/settings]"]
        A10["ADM-10: Auditoría [/admin/activity]"]
    end

    P1 --> P2 & P3 & P5 & P6 & P7
    P2 --> P3 & P4 & P5
    P3 --> P4 & P5
    P4 --> P5
    P1 -.->|Botón Flotante / Banner| WA
    P5 ==>|💬 Cotizar por WhatsApp con SKU| WA

    A1 -->|Auth Exitosa| A2
    A2 --> A3 & A6 & A7 & A8 & A9 & A10
    A3 --> A4 & A5
```

---

## 2. Inventario de Pantallas Públicas

| ID | Nombre de Pantalla | Ruta URL | Layout | Descripción y Componentes |
|---|---|---|---|---|
| **PUB-01** | **Portada Principal** | `/` | `PublicLayout` | Réplica fiel de la imagen de referencia: Topbar verde, Header con buscador, Menú desplegable "Todas las categorías ⌵", Hero Banner de envases, Tira de 10 pastillas de categorías, Franja de 4 beneficios comerciales, Cuadrícula de 6 Productos Destacados adaptados para WhatsApp y Footer. |
| **PUB-02** | **Catálogo General** | `/catalogo` | `PublicLayout` | Vista de exploración completa. Barra lateral izquierda con filtros (categorías, subcategorías, material PET/PEAD/PP) y área derecha con cuadrícula responsiva de envases, paginación y ordenamiento. |
| **PUB-03** | **Catálogo por Categoría** | `/catalogo/categoria/{slug}` | `PublicLayout` | Muestra el encabezado descriptivo de la categoría seleccionada (ej. *Garrafas y Galones*) y filtra dinámicamente los productos asociados. |
| **PUB-04** | **Catálogo por Subcategoría** | `/catalogo/categoria/{cat_slug}/{sub_slug}` | `PublicLayout` | Filtro específico de segundo nivel (ej. *Envases Cosméticos > Tarros de Cristal/PET*). |
| **PUB-05** | **Ficha Técnica de Envase** | `/producto/{slug}` | `PublicLayout` | Ficha técnica exhaustiva: Galería interactiva con miniaturas, Nombre comercial, SKU único, tabla de especificaciones técnicas (capacidad, boca/rosca, resina, peso, dimensiones) y Botón gigante de llamada a la acción hacia WhatsApp con mensaje parametrizado. |
| **PUB-06** | **Quiénes Somos** | `/nosotros` | `PublicLayout` | Información corporativa de Plásticos JalMex, experiencia en el sector del plástico, valores y compromiso de calidad. |
| **PUB-07** | **Contacto y Ubicación** | `/contacto` | `PublicLayout` | Conmutador telefónico, WhatsApp, correo de ventas, horarios de planta y mapa de ubicación en Guadalajara, Jalisco. |

---

## 3. Inventario de Pantallas del Panel Administrativo (`/admin`)

| ID | Nombre de Pantalla | Ruta URL | Acceso Mínimo | Componentes Principales |
|---|---|---|:---:|---|
| **ADM-01** | **Inicio de Sesión** | `/admin/login` | Público (Guest) | Formulario centrado con logo de Plásticos JalMex, correo, contraseña, checkbox "Recordarme" y protección contra ataques de fuerza bruta. |
| **ADM-02** | **Dashboard** | `/admin/dashboard` | Editor | Tarjetas de síntesis: Total de productos activos, borradores, total de categorías, teléfono WhatsApp configurado y accesos directos. |
| **ADM-03** | **Lista de Productos** | `/admin/products` | Editor | Tabla interactiva con buscador por nombre/SKU, filtros de categoría y estado (Publicado/Pausado), switches de destacado y acciones de edición. |
| **ADM-04** | **Creación de Producto** | `/admin/products/create` | Editor | Formulario multicapa: Datos básicos (Nombre, SKU, Categoría/Subcategoría), Atributos técnicos pares clave-valor y Carga inicial de fotografías. |
| **ADM-05** | **Edición y Galería** | `/admin/products/{id}/edit` | Editor | Edición de especificaciones, gestor visual de galería fotográfica con arrastrar y soltar (*drag & drop*), asignación de foto de portada y eliminación. |
| **ADM-06** | **Gestión de Categorías** | `/admin/categories` | Administrador | Listado en árbol jerárquico (Categorías padre y Subcategorías), formulario modal para alta/edición, carga de imagen representativa y orden. |
| **ADM-07** | **Gestión de Usuarios** | `/admin/users` | Superadmin | Tabla de cuentas administrativas, creación de nuevos usuarios, edición de roles, reseteo de contraseñas y switch de activación/suspensión. |
| **ADM-08** | **Roles y Permisos** | `/admin/roles` | Superadmin | Matriz visual de permisos por rol, con bloqueo de seguridad para preservar los privilegios del rol `super_admin`. |
| **ADM-09** | **Configuración Comercial** | `/admin/settings` | Superadmin | Editor del número de WhatsApp comercial de ventas, horarios, teléfono corporativo, dirección de bodega y textos predeterminados de cotización. |
| **ADM-10** | **Historial de Auditoría** | `/admin/activity` | Superadmin | Registro inmutable de actividades administrativas con filtros por usuario, fecha, módulo y acción realizada. |

---

## 4. Flujos Clave de Interacción (User Journeys)

### Flujo A: Prospecto Consulta Envase por WhatsApp
1. El usuario ingresa a la Portada (`PUB-01`) o al Catálogo (`PUB-02`).
2. Utiliza el buscador o filtra por la categoría *Botellas PET*.
3. Hace clic en la tarjeta de la *Botella PET 120 ml Boca R-38* (`PUB-05`).
4. Revisa las especificaciones técnicas (material, gramaje, rosca compatible).
5. Presiona el botón verde **"Cotizar por WhatsApp"**.
6. El sistema abre la aplicación nativa de WhatsApp (o WhatsApp Web) con el texto prellenado:
   `"Hola Plásticos JalMex, me interesa cotizar el producto: Botella PET 120 ml Boca R-38 (Código: BOT-120-R38). Enlace: https://... ¿Podrían apoyarme con precios de mayoreo?"`

### Flujo B: Administrador Da de Alta un Nuevo Envase
1. El administrador inicia sesión en `/admin/login` (`ADM-01`).
2. Desde el Dashboard (`ADM-02`), hace clic en `+ Nuevo Producto` (`ADM-04`).
3. Captura el Nombre (*Galón Industrial 4 Litros*), el SKU (*JAL-GAL-4L*), selecciona la categoría *Garrafas y Galones*.
4. Agrega los atributos técnicos (*Capacidad: 1 Galón; Rosca: 38mm; Material: PEAD*).
5. Sube 3 fotografías del envase y marca la frontal como imagen principal.
6. Guarda el producto y lo publica inmediatamente.
7. El servicio `ActivityLogger` registra la creación y el producto queda disponible en el catálogo público en tiempo real.
