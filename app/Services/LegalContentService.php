<?php

namespace App\Services;

use App\Models\Setting;

class LegalContentService
{
    /**
     * Retorna los datos institucionales del responsable legal con marcadores claros.
     */
    public static function getLegalCompanyInfo(): array
    {
        return [
            'business_name' => Setting::get('legal_business_name', '[Razón Social / Persona Física Responsable de Plásticos JalMex]'),
            'trade_name' => Setting::get('company_name', 'Plásticos JalMex'),
            'rfc' => Setting::get('legal_rfc', '[RFC Pendiente de Validación Jurídica]'),
            'address' => Setting::get('legal_domicilio', Setting::get('address', '[Domicilio Fiscal Pendiente de Validación Jurídica, Guadalajara, Jalisco, México]')),
            'privacy_email' => Setting::get('legal_email_privacy', 'privacidad@plasticosjalmex.com'),
            'contact_email' => Setting::get('email_contact', 'ventas@plasticosjalmex.com'),
            'phone_office' => Setting::get('phone_office', '(33) 3812-3456'),
            'whatsapp_number' => Setting::get('whatsapp_number', '+52 33 1234 5678'),
            'last_updated' => Setting::get('legal_last_updated', '29 de Noviembre de 2026'),
            'is_draft' => true, // Indicador de borrador sujeto a datos formales de la empresa
        ];
    }

    /**
     * Retorna el contenido del Aviso de Privacidad.
     */
    public static function getPrivacyNotice(): string
    {
        $custom = Setting::get('legal_privacy_notice');
        if (!empty($custom)) {
            return $custom;
        }

        $info = self::getLegalCompanyInfo();

        return <<<MARKDOWN
### 1. Identidad y Domicilio del Responsable
**{$info['trade_name']}** (en lo sucesivo identificado provisionalmente bajo el marcador fiscal **{$info['business_name']}**, con RFC provisional **{$info['rfc']}** y domicilio fiscal en **{$info['address']}**), en estricto cumplimiento de la **Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP)**, su Reglamento y los Lineamientos del Aviso de Privacidad vigentes en los Estados Unidos Mexicanos, hace de su conocimiento el presente Aviso de Privacidad Integral.

> **Nota institucional:** La presente versión constituye un borrador formal aplicable al catálogo digital. Los datos fiscales entre corchetes corresponden a marcadores de referencia que deberán ser ratificados y validados documentalmente por la representación legal de la empresa antes de su publicación definitiva.

---

### 2. Datos Personales que se Recaban
{$info['trade_name']} opera exclusivamente como un catálogo digital informativo de envases plásticos y no requiere la creación obligatoria de cuentas ni contraseñas por parte de los visitantes públicos. Únicamente se recaban los datos personales que el propio titular decide proporcionar de manera libre, voluntaria e informada a través de nuestros canales de contacto (WhatsApp comercial, llamadas telefónicas o correo electrónico):

1. **Datos de identificación:** Nombre completo o nombre del representante o contacto comercial.
2. **Datos de contacto comercial y laboral:** Número de teléfono móvil (para comunicación por WhatsApp), correo electrónico y nombre de la empresa, negocio o industria a la que pertenece.
3. **Datos de ubicación y logística de cotización:** Código postal o ciudad/estado de destino (únicamente con el fin de estimar opciones de flete o envío consolidado).
4. **Datos sobre requerimientos de producto:** Especificaciones técnicas, volúmenes de compra estimados, periodicidad de consumo y tipos de tapas, botellas, bombas o envases plásticos de interés.

> **Importante:** {$info['trade_name']} **NO recaba ni solicita datos personales sensibles** (tales como origen racial, estado de salud presente o futuro, información genética, creencias religiosas, filosóficas o morales, afiliación sindical, opiniones políticas o preferencia sexual). Tampoco se recaban datos bancarios ni de tarjetas de crédito/débito a través del sitio web, ya que el catálogo digital no procesa pagos en línea.

---

### 3. Finalidades del Tratamiento de los Datos Personales

#### A. Finalidades Primarias (necesarias para la atención solicitada):
Los datos personales recabados serán tratados estrictamente para las siguientes finalidades primarias indispensables:
- Atender, procesar y responder a sus solicitudes de cotización de envases plásticos y accesorios.
- Brindar asesoría técnica comercial especializada sobre compatibilidad de materiales (PET, PEAD, polipropileno, etc.), dimensiones, tipos de rosca y volumen.
- Confirmar existencias, tiempos de entrega, mínimos de compra (MOQ) y escalas de precios por mayoreo o medio mayoreo.
- Dar seguimiento directo y personalizado a la cotización vía WhatsApp, correo electrónico o llamada telefónica.
- Coordinar la entrega o envío de muestras físicas cuando el cliente así lo requiera formalmente.

#### B. Finalidades Secundarias (no indispensables):
- {$info['trade_name']} **NO utiliza sus datos personales para finalidades secundarias ni mercadotecnia masiva no solicitada (spam)**.
- No enviamos boletines publicitarios automáticos ni comercializamos bases de datos. En caso de que en el futuro se pretendan implementar finalidades secundarias de prospección comercial, se solicitará previamente su consentimiento expreso mediante los mecanismos legales correspondientes.

---

### 4. Transferencias de Datos Personales
Sus datos personales **NO serán vendidos, arrendados, cedidos ni transferidos a terceras empresas o personas ajenas a {$info['trade_name']}**, excepto en los siguientes supuestos estrictamente contemplados por el artículo 37 de la LFPDPPP:
- Cuando la transferencia sea legalmente exigida por mandato expreso de una autoridad judicial o administrativa mexicana competente.
- A empresas transportistas o de paquetería consolidada, limitándose exclusivamente a los datos indispensables para coordinar la cotización o envío de muestras o pedidos acordados directamente con el cliente.

---

### 5. Medios y Procedimiento para Ejercer los Derechos ARCO
Usted tiene derecho a conocer qué datos personales tenemos de usted, para qué los utilizamos y las condiciones del uso que les damos (**Acceso**). Asimismo, es su derecho solicitar la corrección de su información personal en caso de que esté desactualizada, sea inexacta o incompleta (**Rectificación**); que la eliminemos de nuestros registros o bases de datos cuando considere que la misma no está siendo utilizada conforme a los principios, deberes y obligaciones previstos en la ley (**Cancelación**); así como oponerse al uso de sus datos personales para fines específicos (**Oposición**). Estos derechos se conocen como **Derechos ARCO**.

Para el ejercicio de cualquiera de los derechos ARCO, el titular o su representante legal debidamente acreditado deberá enviar una solicitud por escrito al siguiente correo electrónico:

- **Correo electrónico de privacidad:** `{$info['privacy_email']}` o a `{$info['contact_email']}`
- **Asunto del correo:** "Solicitud de Derechos ARCO — [Nombre del Titular]"

La solicitud deberá contener:
1. Nombre completo del titular y medio de contacto para comunicarle la respuesta (correo electrónico).
2. Documento oficial vigente que acredite la identidad del titular (o poder notarial si actúa a través de representante).
3. Descripción clara y precisa de los datos personales respecto de los que se busca ejercer alguno de los derechos ARCO.
4. Cualquier elemento o documento que facilite la localización de los datos personales en nuestros registros.

El responsable comunicará la determinación adoptada en un plazo máximo de **20 (veinte) días hábiles**, contados desde la fecha en que se recibió la solicitud, y de resultar procedente, se hará efectiva dentro de los **15 (quince) días hábiles** siguientes a la fecha en que se comunique la respuesta.

---

### 6. Procedimiento para Revocar el Consentimiento
Usted puede revocar en cualquier momento el consentimiento que, en su caso, nos haya otorgado para el tratamiento de sus datos personales. Sin embargo, es importante considerar que no en todos los casos podremos atender su solicitud o concluir el uso de forma inmediata, debido a obligaciones legales subsistentes.

Para revocar su consentimiento, deberá presentar su solicitud siguiendo el mismo procedimiento y requisitos indicados en el apartado anterior para el ejercicio de derechos ARCO.

---

### 7. Limitación del Uso o Divulgación de Datos Personales
Con el fin de que usted pueda limitar el uso y divulgación de su información personal, le informamos que puede inscribirse en el Registro Público para Evitar Publicidad (REPEP) de la Procuraduría Federal del Consumidor (PROFECO), en caso de no desear recibir comunicaciones publicitarias. Adicionalmente, {$info['trade_name']} no realiza campañas de difusión masiva automatizada.

---

### 8. Cambios y Modificaciones al Aviso de Privacidad
El presente Aviso de Privacidad puede sufrir modificaciones, cambios o actualizaciones derivadas de nuevos requerimientos legales, de nuestras propias necesidades operativas por los productos que comercializamos, o por cambios en nuestro modelo de atención.

Cualquier modificación será notificada y puesta a disposición del público a través de esta misma página web (`/aviso-de-privacidad`), señalando en el encabezado la fecha de la última actualización. Le recomendamos visitar periódicamente esta sección.

---

### 9. Responsable de Privacidad y Medios de Contacto
Si tiene cualquier duda sobre el tratamiento de sus datos personales, puede comunicarse con nosotros:
- **Área responsable:** Departamento de Atención Comercial y Privacidad de Datos.
- **Correo electrónico:** `{$info['privacy_email']}`
- **Teléfono:** `{$info['phone_office']}`
- **Domicilio:** {$info['address']}
MARKDOWN;
    }

    /**
     * Retorna el contenido de Términos y Condiciones.
     */
    public static function getTermsAndConditions(): string
    {
        $custom = Setting::get('legal_terms_conditions');
        if (!empty($custom)) {
            return $custom;
        }

        $info = self::getLegalCompanyInfo();

        return <<<MARKDOWN
### 1. Aceptación de los Términos
El acceso, navegación y uso del sitio web y catálogo digital de **{$info['trade_name']}** atribuye la condición de usuario e implica la aceptación plena, voluntaria y sin reservas de todos y cada uno de los términos y condiciones aquí estipulados. Si el usuario no está de acuerdo con alguno de ellos, deberá abstenerse de utilizar este sitio.

---

### 2. Uso del Sitio Web
Este sitio web ha sido diseñado para proporcionar información comercial a personas físicas y morales interesadas en el suministro de envases y recipientes plásticos al mayoreo y medio mayoreo en México. El usuario se compromete a hacer un uso lícito, diligente y de buena fe de los contenidos, herramientas de búsqueda y cotización que ofrece el portal.

---

### 3. Naturaleza Exclusiva de Catálogo Digital (No es Tienda en Línea)
Queda expresamente manifestado y convenido que:
- **{$info['trade_name']} es un catálogo digital informativo.**
- **El sitio web NO es una tienda en línea (e-commerce transaccional).**
- **El sitio web NO realiza cobros en línea, transacciones bancarias, domiciliación ni procesamiento de tarjetas de crédito o débito.**
- En ningún apartado del sitio se solicitarán datos financieros ni contraseñas de cuentas bancarias.

---

### 4. Información de Productos y Precios Públicos
- **Sin precios públicos fijos:** El catálogo digital **no publica precios de venta al público en general**. Los precios de los envases plásticos, tapas y bombas dosificadoras están sujetos a escalas por volumen, costos de materias primas (resinas plásticas), tipos de empaque y condiciones de entrega.
- **Disponibilidad:** La presencia de un producto en el catálogo digital refleja la oferta comercial general de {$info['trade_name']}, pero no garantiza disponibilidad inmediata de inventario. La existencia real en bodega y tiempos de producción deberán ser corroborados directamente por el equipo de ventas.

---

### 5. Imágenes y Características Ilustrativas
- Las fotografías, modelos tridimensionales, gráficos y fichas técnicas presentadas en el sitio web tienen carácter **estrictamente ilustrativo y de referencia visual**.
- Los tonos de color, transparencia, brillo, textura y dimensiones pueden exhibir ligeras variaciones respecto al producto físico final debido a tolerancias industriales del proceso de inyección/soplado, lotes de resina, o calibración de monitores y dispositivos móviles.
- Se recomienda a los clientes solicitar muestras físicas de los envases antes de compras de alto volumen o formulaciones químicas especiales para verificar compatibilidad hermética y química con su producto.

---

### 6. Solicitudes de Cotización y Carrito de Cotización
- La funcionalidad denominada **«Mi cotización»** o carrito de cotización es una herramienta tecnológica para compilar una lista preliminar de envases de interés y facilitar su consulta consolidada.
- **Agregar productos al carrito de cotización NO constituye una compra, apartado, reservación de inventario ni orden vinculante.**
- El usuario puede modificar cantidades, agregar o eliminar productos en cualquier momento de manera local en su dispositivo sin costo ni compromiso alguno.

---

### 7. Comunicación Comercial por WhatsApp
- El envío de una solicitud de cotización mediante enlaces directos a WhatsApp (`wa.me`) consiste en la apertura de un canal de comunicación voluntario entre el usuario y el departamento de ventas o compras de {$info['trade_name']}.
- **La generación o envío del mensaje predeterminado por WhatsApp NO representa una confirmación de pedido, factura ni compromiso de entrega.**
- Toda cotización formal, condiciones de pago, tiempo de despacho, flete y orden de compra formal será convenida y ratificada de mutuo acuerdo entre el personal comercial de {$info['trade_name']} y el cliente fuera del entorno de esta plataforma web.

---

### 8. Propiedad Intelectual e Industrial
Todos los contenidos que integran este sitio web, incluyendo de forma enunciativa pero no limitativa: signos distintivos, marcas registradas o en trámite, logotipo de {$info['trade_name']}, lemas comerciales, textos, descripciones técnicas, diseño gráfico, código fuente e interfaz de usuario, son propiedad exclusiva de {$info['trade_name']} o de sus respectivos licenciantes, encontrándose protegidos por la Ley Federal del Derecho de Autor y la Ley Federal de Protección a la Propiedad Industrial de México.
Queda estrictamente prohibida su copia, distribución, reproducción parcial o total, ingeniería inversa o aprovechamiento comercial no autorizado.

---

### 9. Uso Permitido y Conductas Prohibidas
Queda expresamente prohibido a los usuarios:
1. Realizar ataques de denegación de servicio (DoS/DDoS), inyecciones de código malicioso o vulnerar la seguridad del servidor.
2. Utilizar robots, spiders, scrapers o herramientas automatizadas para la extracción masiva de datos o imágenes con fines de competencia desleal.
3. Hacerse pasar por personal o representante comercial oficial de {$info['trade_name']}.
4. Utilizar la marca o logotipo de la empresa para promover productos ajenos.

---

### 10. Limitación de Responsabilidad
{$info['trade_name']} no se hace responsable por:
- Interrupciones temporales, fallas en el servicio de alojamiento (hosting), mantenimiento o incompatibilidad con navegadores específicos.
- Fallas, caídas o bloqueos atribuibles a la plataforma de mensajería externa WhatsApp (Meta Platforms, Inc.).
- Errores u omisiones tipográficas involuntarias en especificaciones técnicas de los envases, las cuales serán aclaradas por escrito en la cotización formal emitida por el asesor.

---

### 11. Modificaciones a los Términos y Condiciones
{$info['trade_name']} se reserva el derecho de actualizar, modificar o reemplazar cualquiera de estos términos y condiciones en cualquier momento sin previo aviso, entrando en vigor a partir de su publicación en el sitio web.

---

### 12. Legislación Aplicable y Jurisdicción
Para la interpretación, cumplimiento y ejecución de los presentes términos y condiciones, las partes se someten expresamente a las leyes federales aplicables de los Estados Unidos Mexicanos y a la jurisdicción de los tribunales competentes de la ciudad de **Guadalajara, Jalisco**, renunciando a cualquier otro fuero que por razón de sus domicilios presentes o futuros pudiera corresponderles.
MARKDOWN;
    }

    /**
     * Retorna el contenido de la Política de Cookies.
     */
    public static function getCookiePolicy(): string
    {
        $custom = Setting::get('legal_cookie_policy');
        if (!empty($custom)) {
            return $custom;
        }

        $info = self::getLegalCompanyInfo();

        return <<<MARKDOWN
### 1. ¿Qué son las Cookies?
Las cookies son pequeños archivos de texto que los sitios web almacenan en el navegador de su computadora, tableta o teléfono inteligente cuando usted los visita. Tienen como finalidad permitir que el sitio web funcione de manera segura, recuerde información básica sobre su sesión y mejore su experiencia de navegación.

---

### 2. ¿Para qué se utilizan las Cookies en este sitio?
En **{$info['trade_name']}**, el uso de cookies se rige por principios de transparencia, proporcionalidad y mínima recolección.
Nuestro sitio web **NO contiene herramientas de publicidad invasiva, NO utiliza redes de rastreo cruzado ni vende perfiles de navegación a terceros**.

---

### 3. Cookies y Tecnologías Utilizadas en Plásticos JalMex

Tras la inspección técnica de nuestra plataforma web, informamos a los usuarios que únicamente se emplean las siguientes tecnologías:

#### A. Cookies Técnicas y de Seguridad Estrictamente Necesarias
Estas cookies son indispensables para la navegación y el funcionamiento seguro de la plataforma. Sin ellas, el sitio web no puede operar de forma segura:

| Nombre de la Cookie | Proveedor / Origen | Propósito y Función | Tipo y Duración |
| :--- | :--- | :--- | :--- |
| **`XSRF-TOKEN`** | Servidor propio (`plasticosjalmex.com`) | Cookie de seguridad criptográfica diseñada para mitigar y prevenir ataques de falsificación de peticiones en sitios cruzados (*Cross-Site Request Forgery* o CSRF) en formularios web. | Técnica / Esencial. Expira al finalizar la sesión del navegador. |
| **`plasticos_jalmex_session`** *(o `laravel_session`)* | Servidor propio (`plasticosjalmex.com`) | Identificador de sesión encriptado para mantener el estado temporal seguro de la navegación y el acceso administrativo autorizado. | Técnica / Esencial. Expira habitualmente tras 120 minutos de inactividad o al cerrar el navegador. |

> **Declaración de cookies de terceros:** El sitio web de {$info['trade_name']} **NO instala cookies de terceros ni servicios de analítica invasiva o perfiles publicitarios (tales como Facebook Pixel, Google Ads o cookies de retargeting)**. Los enlaces que dirigen hacia WhatsApp (`wa.me`) son hipervínculos externos directos que abren la aplicación en una pestaña independiente bajo los propios términos y políticas de Meta Platforms.

---

### 4. Almacenamiento Local del Navegador (`localStorage`)
A diferencia de las cookies, el almacenamiento local (*localStorage*) es una tecnología del navegador que permite almacenar datos de forma persistente en su propio dispositivo sin transmitirlos automáticamente al servidor en cada petición HTTP, lo que ahorra ancho de banda y protege su privacidad.

- **Identificador utilizado:** `jalmex_quote_cart_v1`
- **Finalidad:** Conservar la lista de productos y cantidades que usted decide agregar a su lista preliminar de cotización mientras explora nuestro catálogo digital.
- **Datos almacenados:** Exclusivamente el identificador numérico de producto y la cantidad deseada (por ejemplo: `[{"productId": 1, "quantity": 100}]`). No contiene datos personales ni bancarios.
- **Permanencia:** Los datos permanecen únicamente en la memoria local de su navegador hasta que usted decida pulsar el botón «Vaciar cotización» en la página `/cotizacion`, o limpie la memoria caché de su navegador.

---

### 5. Cómo Administrar, Desactivar o Eliminar Cookies
Usted puede restringir, bloquear o borrar las cookies de este sitio web o de cualquier otra página a través de las opciones de configuración de su navegador de Internet. Cada navegador tiene un procedimiento diferente:

- **Google Chrome:** Menú > Configuración > Privacidad y seguridad > Cookies y otros datos de sitios.
- **Mozilla Firefox:** Menú > Ajustes > Privacidad y seguridad > Cookies y datos del sitio.
- **Microsoft Edge:** Menú > Configuración > Cookies y permisos del sitio > Administrar y eliminar cookies.
- **Apple Safari (macOS / iOS):** Preferencias / Ajustes > Safari > Privacidad > Bloquear todas las cookies.

> **Tome en cuenta:** Si desactiva o bloquea las cookies técnicas necesarias (`XSRF-TOKEN`), es posible que algunas funciones de seguridad de los formularios del sitio web no respondan adecuadamente.

---

### 6. Actualizaciones a esta Política de Cookies
{$info['trade_name']} podrá modificar esta Política de Cookies en función de exigencias legislativas, técnicas o de nuevas funcionalidades incorporadas al sitio. Cualquier cambio sustancial será publicado en esta misma sección indicando la fecha de última actualización.
MARKDOWN;
    }

    /**
     * Retorna el contenido de la Política de Cotizaciones.
     */
    public static function getQuotationPolicy(): string
    {
        $custom = Setting::get('legal_quotation_policy');
        if (!empty($custom)) {
            return $custom;
        }

        $info = self::getLegalCompanyInfo();

        return <<<MARKDOWN
### 1. Filosofía Comercial de Plásticos JalMex
En **{$info['trade_name']}** nos especializamos en la comercialización y distribución de envases plásticos, botellas, tapas, tarros y bombas dosificadoras para sectores industriales, farmacéuticos, cosméticos, alimentarios y de limpieza.
Nuestro modelo de atención es **consultivo y personalizado**: entendemos que cada cliente maneja formulaciones, requerimientos de hermeticidad, volúmenes de consumo y escalas de compra distintas. Por tal motivo, no comercializamos mediante una tienda en línea automática, sino mediante un **proceso de cotización directa y asesoría ejecutiva**.

---

### 2. Paso a Paso del Proceso de Cotización

```
[1. Explorar Catálogo] ➔ [2. Agregar a Cotización] ➔ [3. Revisar en /cotizacion] ➔ [4. Enviar a WhatsApp] ➔ [5. Atención Comercial Personalizada]
```

#### Paso 1: Exploración del Catálogo Digital
El visitante puede navegar por familias de productos (Botellas PET y PEAD, Tapas, Bombas atomizadoras, Tarros cosméticos, Goteros, etc.), consultar sus capacidades (mililitros / onzas), tipo de rosca (ej. 28/410, 24/410, R-38), materiales y colores disponibles.

#### Paso 2: Selección y Cantidades
En cada tarjeta de producto o en su ficha individual detallada, el usuario encontrará el botón **«Agregar a cotización»**, permitiéndole seleccionar la cantidad aproximada requerida (desde piezas de muestra hasta millares).

#### Paso 3: Revisión en la Página «Mi Cotización» (`/cotizacion`)
Al ingresar a la sección de cotización, el cliente podrá:
- Visualizar el resumen consolidado de los modelos elegidos con su código (SKU), nombre e imagen de referencia.
- Modificar libremente las cantidades requeridas con los botones `+` y `-`.
- Eliminar artículos que ya no desee consultar o vaciar la lista por completo.
- Observar el total de piezas y modelos diferentes solicitados (sin costos ni precios finales fijados).

#### Paso 4: Preparación del Mensaje y Conexión con WhatsApp
- Al hacer clic en el botón verde **«Solicitar Cotización por WhatsApp»**, el sistema valida automáticamente la disponibilidad de los productos seleccionados y redacta un mensaje formal estructurado con el desglose exacto de su lista.
- La plataforma abrirá una ventana o aplicación oficial de WhatsApp con el número del **Departamento de Compras y Cotizaciones** (`{$info['whatsapp_number']}`).

---

### 3. Aspectos Clave sobre el Envío por WhatsApp
- **El mensaje se prepara en el navegador del usuario:** El sitio web genera el texto estructurado, pero **no envía mensajes automáticos sin su intervención**.
- **El usuario debe presionar "Enviar" manualmente:** Abrir WhatsApp no equivale a enviar la solicitud; el cliente tiene en todo momento la libertad de revisar el mensaje, agregar notas adicionales sobre su código postal o dudas técnicas, y pulsar voluntariamente el botón de envío en su WhatsApp.
- **Sin obligación de compra:** Preparar una cotización, consultar productos o enviar un mensaje por WhatsApp **NO genera ninguna obligación legal, compromiso de pago ni contrato vinculante de compra** para el cliente ni para {$info['trade_name']}.

---

### 4. Revisión y Respuesta por el Equipo Comercial
Una vez que el mensaje es recibido en nuestro WhatsApp de compras:
1. Un ejecutivo de ventas asignado revisará la solicitud en horario laboral.
2. Se verificarán existencias físicas en almacén, tiempos de surtido y si el producto requiere producción especial por color o acabado.
3. Se aplicará la escala de precios correspondiente al volumen solicitado (menudeo, medio mayoreo o mayoreo por pallet/tarima).
4. Se informará sobre el Mínimo de Compra (MOQ) aplicable al tipo de envase y opciones de recolección local o flete foráneo a su ciudad.
5. El cliente recibirá una **cotización formal detallada en archivo PDF o mensaje oficial** con vigencia de precios especificada.

---

### 5. Vigencia de Precios y Condiciones Comerciales
- Debido a las fluctuaciones en los costos de las resinas plásticas vírgenes y los tipos de cambio de materias primas internacionales, los precios informados en las cotizaciones emitidas por nuestro equipo tendrán la vigencia temporal expresada en el documento formal respectivo.
- {$info['trade_name']} no asegura precios ni existencias hasta que la orden de compra y el anticipo o pago acordado entre las partes haya sido formalizado y confirmado por nuestro departamento administrativo.
MARKDOWN;
    }
}
