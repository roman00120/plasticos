# Especificación de Diseño UX/UI y Sistema Visual
## Proyecto: Catálogo Digital Plásticos JalMex
**Fase:** Fase 1 — Análisis, Arquitectura y Diseño UX/UI  
**Versión:** 1.0  
**Fecha:** Noviembre 2026

---

## 1. Fundamentos de la Identidad Visual

La experiencia visual de **Plásticos JalMex** proyecta solidez industrial, limpieza, confianza comercial y máxima legibilidad técnica. El diseño está concebido para compradores industriales, emprendedores de cosmética/alimentos, farmacias, comercializadoras y público general que busca envases plásticos de alta calidad.

```
┌────────────────────────────────────────────────────────────────────────┐
│                      SISTEMA DE COLOR JALMEX                           │
├─────────────────┬──────────────────┬─────────────────┬─────────────────┤
│ VERDE PRIMARIO  │  ROJO DISTINTIVO │  VERDE WHATSAPP │ BLANCO & NEUTRO │
│ #0D7A3E         │  #D32F2F         │  #25D366        │ #FFFFFF / Slate │
│ JalMex Forest   │  JalMex Accent   │  Acción Directa │ Canvas Limpio   │
└─────────────────┴──────────────────┴─────────────────┴─────────────────┘
```

### 1.1. Paleta de Colores Oficial

| Token de Color | Valor Hex | Rol en la Interfaz | Ejemplo de Uso |
|---|---|---|---|
| `jalmex-green-900` | `#063D1F` | Verde ultra oscuro | Textos de alto contraste sobre verde, footer institucional. |
| `jalmex-green-700` | `#0D7A3E` | **Verde Institucional Principal** | Barra de navegación, encabezados, títulos H1/H2, botones principales. |
| `jalmex-green-600` | `#138E4A` | Verde interactivo | Estados `:hover` de botones institucionales. |
| `jalmex-green-100` | `#E3F5EB` | Verde tonal claro | Fondos de etiquetas de categorías, badges de material. |
| `jalmex-green-50`  | `#F2FBF6` | Tinte de fondo suave | Fondos alternos en tablas de especificaciones técnicas. |
| `jalmex-red-700`   | `#B71C1C` | Rojo corporativo oscuro | Estados `:hover` en elementos de acento rojo. |
| `jalmex-red-600`   | `#D32F2F` | **Rojo Acento JalMex** | Insignias de "Destacado", cintillos promocionales, ofertas por volumen. |
| `jalmex-red-50`    | `#FEECEE` | Fondo rojo claro | Etiquetas de alerta, badges de novedad o atención. |
| `whatsapp-green`   | `#25D366` | **Verde WhatsApp Oficial** | Botón flotante persistente, botón "Cotizar por WhatsApp". |
| `whatsapp-dark`    | `#1EBE5D` | Hover WhatsApp | Estado `:hover` del botón de contacto directo. |
| `surface-white`    | `#FFFFFF` | Blanco puro | Fondo principal de página y tarjetas de producto. |
| `surface-slate-50` | `#F8FAFC` | Fondo neutro suave | Secciones de ventajas comerciales y fondo del panel admin. |
| `border-slate-200` | `#E2E8F0` | Borde neutro sutil | Separadores de cuadrícula, marcos de tarjetas y tablas. |
| `text-slate-900`   | `#0F172A` | Texto principal oscuro | Títulos de producto, descripciones y precios (omitidos). |
| `text-slate-600`   | `#475569` | Texto secundario | Especificaciones técnicas, SKU y textos de apoyo. |

### 1.2. Tipografía y Jerarquía
- **Familia Tipográfica:** `Plus Jakarta Sans` (secundaria: `Inter`, respaldo del sistema: `system-ui, -apple-system, sans-serif`).
- **Características:** Geométrica, moderna, excelente legibilidad en pantallas móviles y con números tabulares perfectos para códigos SKU y dimensiones milimétricas.

```
Display Large: 36px / 44px (Bold 700)      -> Titular Hero Banner
Heading 1:     28px / 36px (Bold 700)      -> Título de Ficha de Producto
Heading 2:     22px / 28px (SemiBold 600)  -> Títulos de Secciones (Destacados)
Heading 3:     18px / 24px (SemiBold 600)  -> Título en Tarjeta de Producto
Body Regular:  15px / 22px (Regular 400)   -> Descripciones y Párrafos
Badge / Tech:  12px / 16px (Medium 500)    -> SKU, Materiales y Medidas
```

---

## 2. Mapa de Navegación y Flujo de Usuario

```mermaid
graph TD
    subgraph "Navegación Pública"
        Home["1.0 Portada (Home)"]
        Catalog["2.0 Catálogo General (/catalogo)"]
        CategoryView["2.1 Vista por Categoría (/catalogo/categoria/:slug)"]
        ProductView["3.0 Ficha Técnica de Producto (/producto/:slug)"]
        AboutView["4.0 Nosotros e Instalaciones (/nosotros)"]
        ContactView["5.0 Contacto y Ubicación (/contacto)"]
        WhatsAppOut["WhatsApp Comercial (wa.me)"]
    end

    subgraph "Panel de Administración (/admin)"
        Login["A.1 Inicio de Sesión (/admin/login)"]
        Dashboard["A.2 Dashboard Métricas (/admin/dashboard)"]
        AdminProds["A.3 Lista de Productos (/admin/productos)"]
        AdminProdNew["A.3.1 Crear Producto (/admin/productos/crear)"]
        AdminProdEdit["A.3.2 Editar / Fotos (/admin/productos/:id/editar)"]
        AdminCats["A.4 Categorías (/admin/categorias)"]
        AdminSettings["A.5 Configuración WhatsApp (/admin/configuracion)"]
    end

    Home -->|Explorar todo| Catalog
    Home -->|Clic en Categoría Destacada| CategoryView
    Home -->|Clic en Producto Destacado| ProductView
    Home -->|Menú| AboutView & ContactView
    Catalog -->|Filtrar categoría| CategoryView
    Catalog -->|Clic en Tarjeta| ProductView
    CategoryView -->|Clic en Tarjeta| ProductView
    
    Home -.->|Clic en WhatsApp Flotante| WhatsAppOut
    ProductView ==>|Cotizar este Producto (con SKU)| WhatsAppOut
    ContactView -.->|Enviar Mensaje| WhatsAppOut

    Login -->|Credenciales Válidas| Dashboard
    Dashboard --> AdminProds & AdminCats & AdminSettings
    AdminProds --> AdminProdNew & AdminProdEdit
```

---

## 3. Inventario de Pantallas y Wireframes Conceptuales

### 3.1. Pantallas Públicas

#### P-01: Portada Principal (`/`)
1. **Barra Superior (TopBar):**
   - Franja verde `jalmex-green-700` con texto blanco.
   - Datos a la izquierda: Teléfono de conmutador `(33) 3812-3456`, Envíos a todo México, Horario de Atención.
   - Enlace a la derecha: Botón directo rápido "Atención Inmediata por WhatsApp".
2. **Cabecera Principal (Header):**
   - Logotipo oficial de **Plásticos JalMex** (isotipo con silueta de envase/gota y tipografía verde y roja).
   - Buscador central prominente con placeholder: *"Buscar por nombre, tipo de envase o código SKU..."*.
   - Botón CTA de cabecera: *"Catálogo Completo"*.
3. **Barra de Categorías Rápidas:**
   - Menú horizontal con scroll en móviles: Envases Industriales, Botellas PET, Envases Cosméticos, Tapas y Dosificadores, Tarros, Cubetas y Galones.
4. **Hero Banner:**
   - Fotografía de alta calidad con variedad de envases ordenados por colores y tamaños.
   - Titular: **"Fabricación y Distribución de Envases Plásticos para la Industria y el Comercio"**.
   - Subtítulo: *"Soluciones integrales en PET, PEAD y Polipropileno. Surtimos desde bultos hasta pedidos mayoristas con entrega en todo México."*
   - Botones dobles: `[ Ver Catálogo de Productos ]` (Verde JalMex) y `[ Asesoría Comercial por WhatsApp ]` (Verde WhatsApp).
5. **Sección de Categorías Destacadas (Grid 3 o 4 columnas):**
   - Tarjetas fotográficas con efecto zoom suave al hover y conteo de modelos.
6. **Sección de Productos Destacados (Grid 4 columnas en Desktop, 2 en Móvil):**
   - Tarjetas de producto completas con SKU, material y botón directo a WhatsApp.
7. **Sección de Ventajas Competitivas (4 Columnas):**
   - *Calidad Certificada* (Grado alimenticio y farmacéutico).
   - *Variedad de Moldes y Rosca* (R-24, R-28, R-38, tapas inviolables y atomizadores).
   - *Venta por Mayoreo y Menudeo* (Atención personalizada a grandes plantas y negocios).
   - *Cobertura Nacional* (Embarcamos a cualquier estado de la República Mexicana).
8. **Pie de Página (Footer):**
   - Fondo oscuro neutro con logotipo, mapa del sitio, dirección física en Guadalajara/Jalisco, horarios, teléfonos y créditos.

---

#### P-02: Catálogo General con Filtros (`/catalogo`)
- **Layout en 2 columnas en Desktop (1 columna en Móvil):**
  - **Sidebar de Filtros (Izquierda, 25% ancho):**
    - Filtro por Categorías con radio buttons o pills.
    - Filtro por Material (PET, PEAD / Polietileno de Alta Densidad, PP / Polipropileno, PVC).
    - Botón para limpiar filtros aplicados.
  - **Área de Resultados (Derecha, 75% ancho):**
    - Barra de estado: Mostrando `X` productos disponibles, ordenados por: Más recientes, Nombre A-Z, Destacados.
    - Grid responsivo de tarjetas (3 columnas en Desktop, 2 en Tablet, 2 en Móvil).
    - Paginación amigable.

---

#### P-03: Ficha Detallada de Producto (`/producto/{slug}`)
- **Columna Izquierda (Galería Fotográfica):**
  - Contenedor cuadrado (1:1) con fondo blanco neutro y borde fino.
  - Imagen principal en alta resolución con zoom al pasar el cursor (o modal lightbox en móvil).
  - Tira de miniaturas debajo (thumbnails) con borde verde en la foto activa.
- **Columna Derecha (Información Técnica y Comercial):**
  - Badge de Categoría + Código SKU destacado (`SKU: JAL-PET-500-BOS`).
  - Título H1: Nombre comercial completo del producto.
  - Resumen breve del envase.
  - **Tabla de Especificaciones Técnicas (Atributos):**
    - Capacidad Nominal: `500 ml (16.9 oz)`
    - Rosca / Boca: `Corona R-28/410`
    - Material Principal: `PET Cristal (Tereftalato de polietileno)`
    - Colores Disponibles: `Cristal / Ámbar / Blanco / Personalizado`
    - Altura con corona: `198 mm`
    - Diámetro de base: `64 mm`
    - Peso aproximado: `32 gramos`
  - **Caja de Acción de WhatsApp Destacada (Call-to-Action Box):**
    - Fondo verde muy suave (`jalmex-green-50`) con borde verde institucional.
    - Mensaje orientativo: *"Para cotizaciones por mayoreo, mínimos de compra y compatibilidad de tapas, contáctanos directamente con un asesor."*
    - **Botón Gigante de WhatsApp:**
      - Texto: `[ Cotizar este Producto por WhatsApp ]`
      - Al hacer clic abre WhatsApp con el SKU y nombre ya integrados.
  - **Productos Relacionados:** Tira inferior con 4 envases similares o complementarios (ej. tapas compatibles).

---

### 3.2. Pantallas del Panel Administrativo

#### A-01: Inicio de Sesión (`/admin/login`)
- Tarjeta central centrada con fondo gris claro neutro.
- Logotipo de Plásticos JalMex con insignia "Panel Administrativo".
- Campos: Correo electrónico, Contraseña, Casilla "Mantener sesión iniciada".
- Botón: "Acceder al Panel" en verde institucional.
- Alertas de error con rate limiting.

#### A-02: Dashboard (`/admin/dashboard`)
- 4 Tarjetas de Métricas (Stats):
  - Total de Productos Activos.
  - Total de Categorías Registradas.
  - Productos Destacados en Portada.
  - Estado del Número de WhatsApp Comercial.
- Tabla de Últimos Productos Editados con enlaces rápidos de modificación.

#### A-03: Módulo de Gestión de Productos (`/admin/productos`)
- **Listado:**
  - Buscador interno de productos por SKU o nombre.
  - Filtro por categoría y por estado (Activo / Pausado).
  - Botón verde `+ Nuevo Producto`.
  - Columnas: Miniatura, SKU, Nombre, Categoría, Destacado (Toggle Switch), Estado (Activo/Pausado), Acciones (Editar, Galería, Eliminar).
- **Formulario de Creación / Edición (`/admin/productos/crear`):**
  - Pestaña 1: Información Básica (Nombre, SKU, Categoría, Descripción corta y extendida, Switch Destacado, Switch Activo).
  - Pestaña 2: Especificaciones Técnicas (Generador dinámico de filas: Nombre del atributo y Valor, ej. "Capacidad: 1 L", "Boca: 28mm").
  - Pestaña 3: Galería de Fotos (Zona de arrastrar y soltar `dropzone`, selector de imagen principal, preview con opción de reordenar o borrar).

#### A-04: Módulo de Categorías (`/admin/categorias`)
- Listado con conteo de productos vinculados por categoría.
- Formulario modal o vista independiente para alta/edición de categoría (Nombre, Slug, Descripción, Imagen de portada y Orden).

#### A-05: Configuración Comercial y WhatsApp (`/admin/configuracion`)
- Formulario estructurado para editar:
  - **Número de WhatsApp de Ventas:** Campo de teléfono con selector de código de país (`+52`).
  - **Plantilla de Mensaje:** Editor de plantilla con placeholders disponibles (`{producto_nombre}`, `{producto_sku}`, `{producto_url}`).
  - **Datos Generales:** Teléfono de oficina, correo de atención, dirección física de la bodega y horarios comerciales.

---

## 4. Diseño del Componente Central: Tarjeta de Producto (ProductCard)

```
┌────────────────────────────────────────────────────────┐
│ [ Categoría: Botellas PET ]      [ Destacado: JalMex ] │
├────────────────────────────────────────────────────────┤
│                                                        │
│                    [ FOTOGRAFÍA ]                      │
│                  Fotografía Cuadrada                   │
│                    Fondo Blanco                        │
│                                                        │
├────────────────────────────────────────────────────────┤
│ SKU: JAL-PET-500                                       │
│ BOTELLA BOSTON 500 ML                                  │
│ Rosca: 28/410 • Material: PET                          │
├────────────────────────────────────────────────────────┤
│ [ 💬 Cotizar por WhatsApp ]                            │
│ [ 📄 Ver Ficha Técnica     ]                            │
└────────────────────────────────────────────────────────┘
```

> [!IMPORTANT]
> **Cumplimiento estricto de reglas comerciales:**
> - Ninguna vista o tarjeta incluirá `$ 0.00`, `$ Consultar`, `Precio: ND`, `En stock: 50 piezas` o `Agregar al carrito`.
> - La tarjeta destaca la información técnica requerida para que el prospecto valide rápidamente la compatibilidad física de su envase y envíe la consulta a ventas en un solo clic.
