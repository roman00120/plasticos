# Auditoría de Accesibilidad y Diseño Adaptativo (Responsive)
## Catálogo Digital Plásticos JalMex — Fase 5

---

## 1. Verificación de Vistas Responsive (Multi-Dispositivo)

Se evaluó la interfaz visual en resoluciones correspondientes a los dispositivos más comunes del mercado mexicano:

| Dispositivo | Resolución Típica | Comportamiento Evaluado | Resultado |
| :--- | :--- | :--- | :--- |
| **Teléfono Móvil** | 360px a 430px (iPhone, Samsung Galaxy, Xiaomi) | Menú hamburguesa desplegable, buscador compacto, tarjetas de 2 columnas, botón WhatsApp flotante fijo en pantalla. Cero scroll horizontal no deseado. | **Verificado** |
| **Tablet** | 768px a 1024px (iPad, Android Tablet) | Menú horizontal intermedio, filtros colapsables o laterales compactos, tarjetas de productos en 3 y 4 columnas. | **Verificado** |
| **Laptop / Escritorio** | 1280px a 1920px (Pantallas Full HD) | Barra superior con 4 elementos informativos, subheader con "Todas las categorías" y enlaces con chevron, Hero Banner con fotografía de envases, tira de 10 categorías en fila y 6 columnas de productos destacados. | **Verificado** |

---

## 2. Accesibilidad Web (WCAG 2.1 Nivel AA)

### 2.1 Contraste de Color y Legibilidad
- **Fondo Verde Corporativo (`#0D7A3E`):**
  - Texto blanco (`#FFFFFF`) sobre `#0D7A3E`: Ratio de contraste **5.2:1** (Cumple ampliamente el mínimo WCAG AA de 4.5:1 para texto normal).
- **Botón Rojo de WhatsApp / Acción (`#D32F2F`):**
  - Texto blanco (`#FFFFFF`) sobre `#D32F2F`: Ratio de contraste **4.6:1** (Cumple WCAG AA).
- **Textos Secundarios:** Se normalizaron de gris claro a `text-slate-600` / `text-slate-700` para garantizar lectura nítida en pantallas con poco brillo.

### 2.2 Textos Alternativos e Imágenes
- Todas las imágenes de categorías y productos cuentan con su atributo `alt` descriptivo (`alt={product.name}`, `alt={category.name}`).
- Los iconos decorativos de Lucide React utilizan `aria-hidden="true"` para evitar lectura redundante en lectores de pantalla (NVDA, VoiceOver, TalkBack).

### 2.3 Navegación por Teclado y Formularios
- Todos los campos de entrada (`input`, `select`, `textarea`) tienen etiquetas `label` asociadas o atributos `aria-label`.
- Los botones interactivos (`button`, enlaces con rol de botón) son accesibles mediante tecla `Tab` con indicador de foco visible (`focus:ring-2`).
- Las dimensiones táctiles de los botones en dispositivos móviles superan los **44 x 44 píxeles** mínimos recomendados por las directrices de Apple y Android.
