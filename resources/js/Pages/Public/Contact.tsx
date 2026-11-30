import React, { useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { PageProps, SEOData } from '@/types';
import PublicLayout from '@/Layouts/PublicLayout';
import Breadcrumbs from '@/Components/Public/Breadcrumbs';
import {
    Phone,
    Mail,
    MapPin,
    Clock,
    MessageCircle,
    Send,
    ShieldCheck,
    CheckCircle2,
} from 'lucide-react';
import { generateWhatsAppUrl, buildQuoteRequestMessage } from '@/utils/whatsapp';

interface ContactProps {
    contact: {
        company_name: string;
        slogan: string;
        description: string;
        whatsapp_number: string;
        phone_office: string;
        email_contact: string;
        address: string;
        business_hours: string;
        whatsapp_direct_url: string;
    };
    seo: SEOData;
}

export default function Contact({ contact, seo }: ContactProps) {
    const [name, setName] = useState('');
    const [company, setCompany] = useState('');
    const [interest, setInterest] = useState('');
    const [notes, setNotes] = useState('');
    const [privacyAccepted, setPrivacyAccepted] = useState(false);

    const handleWhatsAppSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!privacyAccepted) {
            alert('Por favor acepte el Aviso de Privacidad para continuar.');
            return;
        }
        const productDetails = `• Envase / Familia de interés: ${interest || 'Modelos varios del catálogo'}\n`
            + (name ? `• Solicitante: ${name}\n` : '')
            + (company ? `• Empresa: ${company}\n` : '')
            + (notes ? `• Volumen estimado / Detalles: ${notes}\n` : '');

        const message = buildQuoteRequestMessage(productDetails);
        const url = generateWhatsAppUrl(contact.whatsapp_number, message);

        if (url) {
            window.open(url, '_blank', 'noopener,noreferrer');
        }
    };

    const breadcrumbs = [
        { label: 'Contacto y Cotizaciones' },
    ];

    return (
        <PublicLayout seo={seo}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                <Breadcrumbs items={breadcrumbs} className="mb-2" />

                {/* Encabezado */}
                <div className="text-center max-w-2xl mx-auto mb-12">
                    <span className="text-xs font-bold text-jalmex-700 bg-emerald-50 px-3 py-1 rounded-full uppercase tracking-wider">
                        Atención a Clientes y Mayoreo
                    </span>
                    <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-3">
                        Contáctanos para Cotizaciones
                    </h1>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                        Estamos listos para asesorarte en la selección y proveeduría de envases plásticos para tu negocio. Comunícate por cualquiera de nuestros canales oficiales.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-16">
                    {/* Columna Izquierda: Tarjetas de Información */}
                    <div className="lg:col-span-5 space-y-4">
                        {/* Tarjeta WhatsApp */}
                        <div className="bg-emerald-50/70 border border-emerald-200/80 rounded-2xl p-5 shadow-xs">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-xl bg-[#25D366] text-white flex items-center justify-center shrink-0 shadow-sm">
                                    <MessageCircle className="w-6 h-6 fill-white" />
                                </div>
                                <div className="flex-1">
                                    <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider">
                                        WhatsApp Comercial
                                    </span>
                                    <h3 className="text-base font-extrabold text-slate-900 mt-0.5">
                                        {contact.whatsapp_number}
                                    </h3>
                                    <p className="text-xs text-slate-600 mt-1 mb-3">
                                        Canal principal para envío de fichas, muestras y cotizaciones inmediatas.
                                    </p>
                                    <a
                                        href={contact.whatsapp_direct_url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 hover:text-emerald-800 underline"
                                    >
                                        <span>Abrir chat de WhatsApp →</span>
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* Tarjeta Teléfono */}
                        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-xl bg-slate-100 text-jalmex-700 flex items-center justify-center shrink-0">
                                    <Phone className="w-6 h-6" />
                                </div>
                                <div>
                                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                                        Teléfono de Oficina
                                    </span>
                                    <h3 className="text-base font-bold text-slate-900 mt-0.5">
                                        {contact.phone_office}
                                    </h3>
                                    <p className="text-xs text-slate-500 mt-1">
                                        Línea directa para pedidos y atención ejecutiva.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Tarjeta Correo */}
                        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-xl bg-slate-100 text-jalmex-700 flex items-center justify-center shrink-0">
                                    <Mail className="w-6 h-6" />
                                </div>
                                <div>
                                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                                        Correo Electrónico
                                    </span>
                                    <h3 className="text-base font-bold text-slate-900 mt-0.5 break-all">
                                        {contact.email_contact}
                                    </h3>
                                    <p className="text-xs text-slate-500 mt-1">
                                        Para licitaciones, solicitudes de catálogos y facturación administrativa.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Tarjeta Dirección y Horarios */}
                        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-3">
                            <div className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 text-jalmex-700 shrink-0 mt-0.5" />
                                <div>
                                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                                        Dirección Corporativa
                                    </span>
                                    <p className="text-xs text-slate-700 font-medium mt-0.5">
                                        {contact.address}
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3 pt-3 border-t border-slate-100">
                                <Clock className="w-5 h-5 text-jalmex-700 shrink-0 mt-0.5" />
                                <div>
                                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                                        Horario Comercial
                                    </span>
                                    <p className="text-xs text-slate-700 font-medium mt-0.5">
                                        {contact.business_hours}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Columna Derecha: Formulario de Redacción Rápida para WhatsApp */}
                    <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs">
                        <div className="flex items-center gap-2 mb-2">
                            <MessageCircle className="w-5 h-5 text-[#25D366]" />
                            <h2 className="text-lg font-bold text-slate-900">
                                Preparar Solicitud de Cotización
                            </h2>
                        </div>
                        <p className="text-xs text-slate-500 mb-6">
                            Llena este formulario preliminar para redactar automáticamente tu mensaje formal hacia nuestro WhatsApp comercial con un solo clic.
                        </p>

                        <form onSubmit={handleWhatsAppSubmit} className="space-y-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-slate-700 mb-1">
                                        Nombre Completo *
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder="Ej. Ing. Carlos Medina"
                                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:border-jalmex-700 focus:outline-hidden"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-slate-700 mb-1">
                                        Empresa o Negocio
                                    </label>
                                    <input
                                        type="text"
                                        value={company}
                                        onChange={(e) => setCompany(e.target.value)}
                                        placeholder="Ej. Laboratorios Jalisco"
                                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:border-jalmex-700 focus:outline-hidden"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1">
                                    Tipo de Envase o Producto de Interés *
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={interest}
                                    onChange={(e) => setInterest(e.target.value)}
                                    placeholder="Ej. Botella PET 250 ml con Bomba Dosificadora 28/410"
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:border-jalmex-700 focus:outline-hidden"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1">
                                    Volumen Estimado y Detalles
                                </label>
                                <textarea
                                    rows={4}
                                    value={notes}
                                    onChange={(e) => setNotes(e.target.value)}
                                    placeholder="Indica la cantidad requerida (ej. 2,000 pzas mensuales), color preferido, líquido a envasar y tu código postal de envío..."
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:border-jalmex-700 focus:outline-hidden resize-none"
                                />
                            </div>

                            {/* Casilla de Aceptación del Aviso de Privacidad (Fase 7 - LFPDPPP) */}
                            <div className="pt-1">
                                <label className="flex items-start gap-2.5 cursor-pointer select-none">
                                    <input
                                        type="checkbox"
                                        required
                                        checked={privacyAccepted}
                                        onChange={(e) => setPrivacyAccepted(e.target.checked)}
                                        className="mt-0.5 w-4 h-4 rounded border-slate-300 text-[#0D7A3E] focus:ring-[#0D7A3E]"
                                    />
                                    <span className="text-xs text-slate-600 leading-snug">
                                        He leído y acepto el{' '}
                                        <Link
                                            href="/aviso-de-privacidad"
                                            target="_blank"
                                            className="text-[#0D7A3E] font-bold underline hover:text-emerald-800"
                                        >
                                            Aviso de Privacidad
                                        </Link>
                                        , autorizando el tratamiento de mis datos de contacto exclusivamente para la atención y seguimiento de esta solicitud de cotización.
                                    </span>
                                </label>
                            </div>

                            <button
                                type="submit"
                                className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold text-sm tracking-wide shadow-md transition-all active:scale-98"
                            >
                                <Send className="w-4 h-4 fill-white" />
                                <span>Enviar Cotización a WhatsApp</span>
                            </button>

                            <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400 pt-2">
                                <ShieldCheck className="w-3.5 h-3.5 text-jalmex-700" />
                                <span>No enviamos spam. Tus datos se utilizan únicamente para responder a tu cotización.</span>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </PublicLayout>
    );
}
