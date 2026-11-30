# Especificación Técnica de Enlaces Directos wa.me — Plásticos JalMex

## 1. Protocolo Universal `wa.me`

La integración utiliza el estándar universal provisto por WhatsApp:
```
https://wa.me/<NUMEROTELEFONO>?text=<MENSAJE_CODIFICADO>
```

### Atributos de Seguridad en Enlaces:
- `target="_blank"`: Asegura que el catálogo digital permanezca abierto en la pestaña de origen mientras WhatsApp se ejecuta en una ventana o pestaña independiente.
- `rel="noopener noreferrer"`: Previene vulnerabilidades de *Tabnabbing* y evita que la ventana hija tenga acceso al objeto `window.opener` de la aplicación.

---

## 2. Algoritmo de Saneamiento y Validación de Números

Tanto en frontend ([`whatsapp.ts`](file:///c:/Users/Roman/Desktop/plasticos/resources/js/utils/whatsapp.ts)) como en backend ([`WhatsAppService.php`](file:///c:/Users/Roman/Desktop/plasticos/app/Services/WhatsAppService.php)), los números son procesados con la siguiente lógica estricta:

1. **Extracción de Dígitos:** Se eliminan caracteres cosméticos (`+`, espacios, guiones `-`, paréntesis `()`).
2. **Normalización para México (E.164):**
   - Si el administrador ingresa un número local de 10 dígitos (ej. `3312345678`), el sistema antepone automáticamente el código internacional de país `52` -> `523312345678`.
   - Si el número ya cuenta con lada internacional `52` (12 dígitos), se conserva intacto.
3. **Validación de Longitud:**
   - Longitud válida: entre 10 y 15 dígitos numéricos.
   - Si el campo está vacío, contiene caracteres alfabéticos o tiene menos de 10 dígitos, la validación falla y **no se genera ningún enlace roto ni se inventa un número ficticio**.

---

## 3. Compatibilidad Multiplataforma Garantizada

El protocolo `https://wa.me/` redirige nativamente según el dispositivo del visitante:
- **Dispositivos Móviles (Android / iOS):** Abre automáticamente la app nativa de WhatsApp o WhatsApp Business instalada en el teléfono.
- **Computadoras de Escritorio / Laptops:**
  - Si el usuario tiene la aplicación de escritorio instalada (Windows / macOS), el sistema operativo ofrece abrirla directamente.
  - En caso contrario, abre WhatsApp Web en el navegador.
- **Acción Manual del Visitante:** La plataforma solo abre la ventana con el texto prellenado; el visitante es quien decide pulsar el botón de enviar en WhatsApp, respetando la privacidad del usuario y las políticas antispam.
