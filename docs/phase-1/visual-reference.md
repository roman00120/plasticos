# Análisis Técnico y Deconstrucción de la Imagen de Referencia Oficial
## Proyecto: Catálogo Digital Plásticos JalMex
**Fase:** Fase 1 — Análisis, Arquitectura, Diseño UX/UI y Planificación Técnica  
**Archivo de Referencia:** `media_1795997094405_3b972453.jpg`  
**Fecha:** Noviembre 2026

---

## 1. Propósito del Análisis

El presente documento establece el análisis sistemático y la deconstrucción visual de la imagen de referencia oficial proporcionada por **Plásticos JalMex**.

Su objetivo es fijar las proporciones, paleta cromática exacta, tipografía, distribución espacial y componentes visuales para garantizar que el desarrollo en la **Fase 3** replique fielmente la estética comercial corporativa, aplicando rigurosamente las **adaptaciones comerciales obligatorias** (eliminación de e-commerce transaccional y canalización a WhatsApp).

---

## 2. Anatomía Estructural de la Imagen de Referencia

La interfaz de referencia se organiza en 7 bloques visuales verticales jerarquizados:

```
┌────────────────────────────────────────────────────────────────────────┐
│ 1. BARRA SUPERIOR INFORMATIVA (Verde Oscuro Institucional)             │
│    [Envios]         [Calidad]         [Atención]         [WhatsApp]    │
├────────────────────────────────────────────────────────────────────────┤
│ 2. ENCABEZADO PRINCIPAL (Fondo Blanco)                                │
│    [Logo PlásticosJalMex]   [Buscador con Botón Rojo]   [Acceso Directo]│
├────────────────────────────────────────────────────────────────────────┤
│ 3. MENÚ DE NAVEGACIÓN Y CATEGORÍAS (Barra Horizontal)                 │
│    [🔴 Todas las categorías ⌵]  Botellas ⌵  Tapas ⌵  Bombas ⌵ ...     │
├────────────────────────────────────────────────────────────────────────┤
│ 4. HERO BANNER PRINCIPAL (Fondo Blanco / Fotografía de Envases)        │
│    "Envases plásticos para la vida diaria"                             │
│    [Botón Rojo Consulta]  [Botón Verde Cotizar]  |  [Fotografía Envases]│
│    ○ ● ○ ○ (Puntos de carrusel)                                       │
├────────────────────────────────────────────────────────────────────────┤
│ 5. CARRUSEL / TIRA DE CATEGORÍAS EN PASTILLAS (Pills con Miniatura)   │
│    [Botellas] [Tapas] [Bombas] [Tarros] [Pistolas] [Airless] [Goteros]...│
├────────────────────────────────────────────────────────────────────────┤
│ 6. FRANJA DE BENEFICIOS COMERCIALES (4 Columnas con Iconos Verdes)    │
│    [Catálogo 1,000+]  [Disponibilidad]  [Envíos Nal.]  [Asesoría]     │
├────────────────────────────────────────────────────────────────────────┤
│ 7. SECCIÓN "PRODUCTOS DESTACADOS" (Cuadrícula 6 Columnas Desktop)     │
│    Título H2 + Enlace "Ver todo el catálogo →"                         │
│    [Tarjeta 1] [Tarjeta 2] [Tarjeta 3] [Tarjeta 4] [Tarjeta 5] [Tarjeta 6]│
└────────────────────────────────────────────────────────────────────────┘
```

---

## 3. Deconstrucción de Componentes y Especificación Exacta

### Bloque 1: Barra Superior Informativa (Topbar)
- **Fondo:** Verde oscuro bosque (`#0D7A3E` / `#0B6A36`).
- **Texto e Iconografía:** Blanco (`#FFFFFF`), fuente de 12 px (interlineado 16 px), peso medium (500).
- **Separadores:** Líneas verticales delgadas (`opacity: 0.35`).
- **Elementos identificados:**
  1. *Icono Camión de Carga:* "Envíos a toda la República Mexicana"
  2. *Icono Escudo con Check:* "Calidad y seguridad en cada envase"
  3. *Icono Auriculares / Soporte:* "Atención comercial personalizada"
  4. *Icono WhatsApp:* "Contáctanos por WhatsApp" (enlace directo `wa.me`).

### Bloque 2: Encabezado Principal (Header)
- **Fondo:** Blanco puro (`#FFFFFF`), altura aproximada de 80 px.
- **Logotipo:**
  - Emblema gráfico: Isotipo de dos gotas/lazos entrelazados en Rojo (`#D32F2F`) y Verde (`#0D7A3E`).
  - Tipografía de marca: "Plásticos" en color grafito oscuro (`#1E293B`) y "JalMex" en Verde (`#0D7A3E`), estilo sans-serif bold.
  - Slogan inferior: "ENVASES PARA LA VIDA DIARIA" (mayúsculas, tracking amplio, color gris medio `#64748B`).
- **Buscador Central:**
  - Ancho fluido (aprox. 520 px a 600 px en desktop).
  - Borde redondeado completo (`rounded-full` o radio 28 px) con borde fino `#CBD5E1`.
  - Placeholder: *"Buscar envases, tapas, bombas..."* con icono de lupa a la izquierda.
  - Botón de disparo: Cuadrado con esquinas suaves en color Rojo JalMex (`#D32F2F`) y lupa blanca en el extremo derecho.
- **Área de Utilidades en la Referencia y Adaptación:**
  - *Original:* "Mi cuenta / Iniciar sesión", "Favoritos", "Carrito con importe $525.00 MXN".
  - *Adaptación Obligatoria:* **ELIMINAR** Carrito, Favoritos y registro de compradores. Mantener un botón de llamada a la acción comercial: `[ Cotización Inmediata ]` o botón directo de WhatsApp y enlace discreto de contacto.

### Bloque 3: Menú de Navegación por Familias
- **Fondo:** Blanco con borde inferior sutil (`#F1F5F9`).
- **Botón Destacado de Menú:**
  - Color de fondo: Rojo JalMex (`#D32F2F`), esquinas redondeadas (`rounded-lg`), texto blanco bold: `☰ Todas las categorías ⌵`.
- **Enlaces Horizontales:**
  - Tipografía sans-serif con peso semibold (`#1E293B`), hover verde (`#0D7A3E`).
  - Menús desplegables indicados por chevrons (`⌵`): `Botellas ⌵`, `Tapas ⌵`, `Bombas ⌵`, `Tarros ⌵`, `Pistolas ⌵`, `Goteros`, `Pastilleros`, `Más ⌵`.
- **Enlaces Institucionales (Extremo Derecho):**
  - `Nosotros` y `Contacto`.

### Bloque 4: Hero Banner Principal
- **Contenedor:** Fondo blanco puro, con sombra sutil (`shadow-sm`) y bordes suaves (`rounded-2xl`).
- **Columna de Contenido (Izquierda, 55%):**
  - Título H1: **"Envases plásticos para la vida diaria"** (tipografía display negra, interlineado compacto).
  - Bajada comercial: *"Soluciones de empaque para las industrias farmacéutica, cosmética, alimentaria, de limpieza y más."* (color gris `#475569`, 16 px).
  - Acciones principales:
    - *Botón Rojo:* Sustituir "Comprar ahora" por **"Consultar por WhatsApp"** (o "Ver Catálogo Completo").
    - *Botón Contorno Verde:* **"Solicitar cotización"** (borde y texto `#0D7A3E`, fondo transparente o verde suave).
- **Columna de Fotografía (Derecha, 45%):**
  - Bodegón fotográfico nítido con envases ordenados:
    1. Botella cilíndrica PET cristal.
    2. Tarro verde esmeralda con tapa blanca estriada.
    3. Envase locionero blanco con bomba dosificadora.
    4. Frasco cilíndrico rojo brillante.
    5. Gotero cristalino con pipeta negra.
    6. Tarro cosmético blanco mate.
    7. Atomizador industrial azul con pistola spray.
  - Acento gráfico: Curva decorativa roja en la esquina inferior derecha.
- **Paginación de Carrusel:**
  - 4 puntos centrados debajo del banner: 1 activo en rojo (`#D32F2F`) y 3 inactivos en gris claro (`#CBD5E1`).

### Bloque 5: Carrusel de Categorías en Pastillas (Pills)
- Fila horizontal de 10 pastillas rectangulares redondeadas (`rounded-xl`):
  1. `Botellas` (Estado Activo: fondo verde pastel `#E3F5EB`, borde verde `#0D7A3E`, texto verde negrita).
  2. `Tapas`
  3. `Bombas`
  4. `Tarros cosméticos`
  5. `Pistolas atomizadoras`
  6. `Airless`
  7. `Pastilleros`
  8. `Goteros`
  9. `Vitroleros`
  10. `Bolsas`
- Cada pastilla contiene la miniatura fotográfica del producto sobre fondo neutro y la etiqueta debajo.

### Bloque 6: Franja de Beneficios Comerciales
- Cuadrícula de 4 columnas sobre fondo blanco con bordes tenues:
  - **Beneficio 1:** `[Icono Medalla / Escarapela Verde]` **Amplio catálogo** — Más de 1,000 productos.
  - **Beneficio 2:** `[Icono Caja / Paquete Verde]` **Disponibilidad y surtido** — Para pequeños y grandes volúmenes.
  - **Beneficio 3:** `[Icono Camión Verde]` **Envíos nacionales** — Llegamos a todo México.
  - **Beneficio 4:** `[Icono Auriculares Verde]` **Asesoría especializada** — Te ayudamos a elegir el envase ideal.

### Bloque 7: Sección de "Productos Destacados"
- **Cabecera de Sección:**
  - Título H2: **"Productos destacados"** (bold, 24 px).
  - Enlace lateral: **"Ver todo el catálogo →"** en verde institucional con flecha.
- **Cuadrícula de Tarjetas (6 Columnas en Desktop):**
  - *Producto 1:* Botella PET 120 ml Boca R-38 (Cód. BOT-120-R38) — Imagen de tarro/botella verde.
  - *Producto 2:* Botella PET 250 ml Boca R-28 (Cód. BOT-250-R28) — Imagen de botella PET cristalina.
  - *Producto 3:* Tarro cosmético 60 g Boca R-70 (Cód. TAR-060-R70) — Tarro blanco cosmético.
  - *Producto 4:* Gotero ámbar 30 ml Boca R-18 (Cód. GOT-030-R18) — Frasco gotero ámbar.
  - *Producto 5:* Bomba dosificadora 28/410 (Cód. BOM-28410) — Dosificador blanco para lociones.
  - *Producto 6:* Pistola atomizadora 28/410 (Cód. PIS-28410) — Gatillo spray blanco y rojo.

---

## 4. Matriz de Adaptaciones Obligatorias (Reglas de Negocio)

Para respetar la directriz de que **el proyecto NO es una tienda en línea**, se implementan las siguientes sustituciones exactas:

| Elemento en la Imagen Original | Clasificación | Acción Obligatoria | Solución Implementada en Plásticos JalMex |
|---|---|---|---|
| **Icono de Carrito con total `$525.00 MXN`** | E-commerce | **ELIMINAR** | Se elimina del header. En su lugar se coloca el botón `WhatsApp Directo` o `Cotizar`. |
| **Icono de Corazón (Favoritos) en Header y Tarjetas** | E-commerce | **ELIMINAR** | No habrá listas de deseos ni estado de favoritos sin autenticación pública. |
| **Enlace "Mi cuenta / Iniciar sesión" público** | E-commerce | **ELIMINAR** | No existen cuentas para clientes. El acceso de login se traslada a `/admin/login` para administradores. |
| **Precios públicos (`$12.90 MXN + IVA`, etc.)** | Transaccional | **ELIMINAR** | Queda estrictamente prohibido mostrar precios. Las cotizaciones son personalizadas vía WhatsApp. |
| **Indicador "En stock"** | Inventario | **ELIMINAR** | No se muestran existencias en almacén para no condicionar el volumen comercial. |
| **Selector numérico de compra `[- 1 +]`** | E-commerce | **ELIMINAR** | Se elimina el stepper de cantidades de todas las tarjetas de producto. |
| **Botón Rojo "Agregar al carrito"** | E-commerce | **SUSTITUIR** | Se sustituye por el botón prominente: **`[💬 Consultar por WhatsApp]`** o **`[Ver Ficha Técnica]`**. |
| **Botón "Comprar ahora" en Hero Banner** | E-commerce | **SUSTITUIR** | Se sustituye por **`[Ver Catálogo Completo]`** o **`[Atención por WhatsApp]`**. |

---

## 5. Diseño Adaptativo y Responsive (Mobile First)

Para mantener la fidelidad de la imagen en dispositivos móviles:
1. **Topbar móvil:** Los 4 beneficios se condensan en un carrusel de texto automático continuo (*ticker*) o se priorizan: "Envíos a todo México" y "WhatsApp Ventas".
2. **Encabezado móvil:** Logotipo simplificado con isotipo JalMex, botón de menú hamburguesa a la izquierda y botón de WhatsApp a la derecha. El buscador se expande justo debajo a ancho completo.
3. **Pastillas de categorías:** Scroll horizontal fluido táctil (*touch scroll*) con barra oculta.
4. **Beneficios comerciales:** Se muestran en cuadrícula de 2x2 en tablets y apilados en 1 columna en teléfonos celulares.
5. **Cuadrícula de productos:** 6 columnas en desktop (>= 1280px), 3 columnas en laptops (1024px), 2 columnas en tablets y celulares grandes (640px) y 1 columna amplia en pantallas pequeñas (360px-480px).
