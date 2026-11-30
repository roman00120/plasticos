import React from 'react';
import { MessageCircle, PhoneCall } from 'lucide-react';
import {
    validateWhatsAppNumber,
    generateWhatsAppUrl,
    buildProductCardMessage,
    buildProductDetailMessage,
    buildGeneralInquiryMessage,
} from '@/utils/whatsapp';

export type WhatsAppButtonContext = 'card' | 'detail' | 'general' | 'quote';

interface WhatsAppButtonProps {
    phoneNumber?: string | null;
    message?: string;
    productName?: string;
    productSku?: string;
    context?: WhatsAppButtonContext;
    label?: string;
    variant?: 'primary' | 'outline' | 'floating' | 'sm';
    alternativePhone?: string | null;
    className?: string;
}

export default function WhatsAppButton({
    phoneNumber,
    message,
    productName,
    productSku,
    context = 'general',
    label,
    variant = 'primary',
    alternativePhone,
    className = '',
}: WhatsAppButtonProps) {
    const validation = validateWhatsAppNumber(phoneNumber);

    // Determinar el mensaje comercial según contexto
    let finalMessage = message;
    if (!finalMessage) {
        if (context === 'card' && productName && productSku) {
            finalMessage = buildProductCardMessage(productName, productSku);
        } else if (context === 'detail' && productName && productSku) {
            finalMessage = buildProductDetailMessage(productName, productSku);
        } else {
            finalMessage = buildGeneralInquiryMessage();
        }
    }

    const whatsappUrl = generateWhatsAppUrl(phoneNumber, finalMessage);

    // Si no hay un número comercial válido configurado:
    if (!validation.isValid || !whatsappUrl) {
        // En variante flotante no se muestra
        if (variant === 'floating') {
            return null;
        }

        // Si existe un teléfono de oficina alternativo, ofrecer llamada
        if (alternativePhone) {
            const cleanAltPhone = alternativePhone.replace(/[^0-9]/g, '');
            return (
                <a
                    href={`tel:${cleanAltPhone}`}
                    className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 text-xs font-semibold hover:bg-slate-100 transition-colors ${className}`}
                    title="WhatsApp no disponible. Contactar por llamada telefónica."
                >
                    <PhoneCall className="w-3.5 h-3.5 text-jalmex-700" />
                    <span>Llamar: {alternativePhone}</span>
                </a>
            );
        }

        // Si no hay teléfono alternativo, renderizar botón inactivo respetuoso
        return (
            <span
                className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 text-slate-400 text-xs font-medium cursor-not-allowed select-none ${className}`}
                title="Número de WhatsApp en proceso de configuración"
            >
                <MessageCircle className="w-3.5 h-3.5 text-slate-400" />
                <span>{label || 'WhatsApp Próximamente'}</span>
            </span>
        );
    }

    // Botón Flotante con efecto visual y texto accesible
    if (variant === 'floating') {
        return (
            <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contactar al equipo comercial de Plásticos JalMex por WhatsApp"
                className={`fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#25D366] text-white px-4 py-3.5 rounded-full shadow-2xl hover:bg-[#20ba5a] hover:scale-105 active:scale-95 transition-all duration-300 group cursor-pointer ${className}`}
            >
                <MessageCircle className="w-6 h-6 fill-white shrink-0" />
                <span className="font-semibold text-sm hidden sm:inline-block pr-1">
                    ¿Cotizaciones? Escríbenos
                </span>
                <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 border-2 border-white"></span>
                </span>
            </a>
        );
    }

    // Variante Outline (Borde verde con hover relleno)
    if (variant === 'outline') {
        return (
            <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border-2 border-[#25D366] text-[#128C7E] font-semibold text-sm hover:bg-[#25D366] hover:text-white transition-colors duration-200 shadow-xs cursor-pointer ${className}`}
            >
                <MessageCircle className="w-4 h-4 fill-current shrink-0" />
                <span>{label || 'Solicitar Cotización'}</span>
            </a>
        );
    }

    // Variante Pequeña (Para tarjetas del catálogo)
    if (variant === 'sm') {
        return (
            <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#25D366] text-white font-semibold text-xs hover:bg-[#20ba5a] active:scale-95 transition-all shadow-xs cursor-pointer ${className}`}
            >
                <MessageCircle className="w-3.5 h-3.5 fill-white shrink-0" />
                <span>{label || 'Cotizar'}</span>
            </a>
        );
    }

    // Variante Primaria por defecto (Botón destacado en ficha de producto)
    return (
        <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#25D366] text-white font-bold text-sm tracking-wide hover:bg-[#20ba5a] active:scale-98 transition-all shadow-md hover:shadow-lg cursor-pointer ${className}`}
        >
            <MessageCircle className="w-5 h-5 fill-white shrink-0" />
            <span>{label || 'Consultar por WhatsApp'}</span>
        </a>
    );
}
