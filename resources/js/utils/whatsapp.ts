/**
 * Utilidad Centralizada y Segura para la Generación de Enlaces Directos de WhatsApp
 * Plásticos JalMex — Fase 4
 */

export interface WhatsAppValidationResult {
    isValid: boolean;
    cleanNumber: string;
    errorMessage?: string;
}

/**
 * Limpia y valida el número de WhatsApp comercial.
 * Formato esperado para México: 52 seguido de 10 dígitos (12 dígitos en total).
 * Acepta números ingresados con o sin lada internacional (+52, 52, o 10 dígitos directos).
 */
export function validateWhatsAppNumber(phone?: string | null, defaultCountryCode: string = '52'): WhatsAppValidationResult {
    if (!phone || typeof phone !== 'string') {
        return {
            isValid: false,
            cleanNumber: '',
            errorMessage: 'Número comercial no configurado',
        };
    }

    // Eliminar cualquier caracter no numérico (+, espacios, guiones, paréntesis)
    let digits = phone.replace(/[^0-9]/g, '');

    if (!digits) {
        return {
            isValid: false,
            cleanNumber: '',
            errorMessage: 'El número no contiene dígitos válidos',
        };
    }

    // Si tiene 10 dígitos (número local celular o fijo en México), anteponer lada 52
    if (digits.length === 10) {
        digits = `${defaultCountryCode}${digits}`;
    }

    // Un número internacional válido tiene entre 10 y 15 dígitos según estándar E.164
    // Para México específicamente: 52 + 10 dígitos = 12 dígitos
    if (digits.length < 10 || digits.length > 15) {
        return {
            isValid: false,
            cleanNumber: digits,
            errorMessage: 'Longitud de número telefónico no válida (debe contener entre 10 y 15 dígitos)',
        };
    }

    return {
        isValid: true,
        cleanNumber: digits,
    };
}

/**
 * 5.1 Plantilla: Consulta desde una tarjeta de producto
 */
export function buildProductCardMessage(productName: string, sku: string): string {
    return `Hola, buen día. Me interesa obtener información sobre el siguiente producto:\n\nProducto: ${productName}\nCódigo: ${sku}\n\n¿Podrían proporcionarme más información?`;
}

/**
 * 5.2 Plantilla: Consulta desde la ficha del producto
 */
export function buildProductDetailMessage(productName: string, sku: string): string {
    return `Hola, buen día. Estoy interesado en este producto de Plásticos JalMex:\n\nProducto: ${productName}\nCódigo: ${sku}\n\nMe gustaría conocer sus características y opciones de cotización.`;
}

/**
 * 5.3 Plantilla: Consulta general (Header, Footer, Botón flotante)
 */
export function buildGeneralInquiryMessage(): string {
    return `Hola, buen día. Me gustaría obtener información sobre los productos y servicios de Plásticos JalMex.\n\n¿Podrían ayudarme?`;
}

/**
 * 5.4 Plantilla: Solicitud de cotización (Formulario de contacto o selección múltiple)
 */
export function buildQuoteRequestMessage(itemsDescription: string): string {
    return `Hola, buen día. Me gustaría solicitar información y una cotización sobre los siguientes productos:\n\n${itemsDescription}\n\nQuedo atento a su respuesta.`;
}

/**
 * Genera el enlace directo wa.me seguro con mensaje codificado.
 * Devuelve null si el número no es válido, evitando generar enlaces rotos.
 */
export function generateWhatsAppUrl(
    phoneNumber?: string | null,
    message?: string,
    defaultCountryCode: string = '52'
): string | null {
    const validation = validateWhatsAppNumber(phoneNumber, defaultCountryCode);

    if (!validation.isValid) {
        return null;
    }

    const textToEncode = message || buildGeneralInquiryMessage();
    const encodedText = encodeURIComponent(textToEncode);

    return `https://wa.me/${validation.cleanNumber}?text=${encodedText}`;
}
