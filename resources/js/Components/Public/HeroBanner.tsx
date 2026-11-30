import React from 'react';
import { Link } from '@inertiajs/react';
import { ShoppingBag, FileText } from 'lucide-react';
import { generateWhatsAppUrl, buildGeneralInquiryMessage } from '@/utils/whatsapp';

interface HeroBannerProps {
    whatsappNumber: string;
}

export default function HeroBanner({ whatsappNumber }: HeroBannerProps) {
    const quoteMessage = 'Hola, visité el catálogo de Plásticos JalMex y deseo solicitar una cotización formal.';
    const quoteUrl = generateWhatsAppUrl(whatsappNumber, quoteMessage);

    return (
        <section className="relative bg-gradient-to-r from-slate-50/60 via-white to-slate-50/30 overflow-hidden border-b border-slate-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 lg:py-16">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
                    {/* Columna Izquierda: Mensaje y Acciones */}
                    <div className="lg:col-span-5 flex flex-col items-start text-left z-10">
                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-[1.12] mb-4">
                            Envases plásticos <br />
                            <span className="text-slate-900">para la vida diaria</span>
                        </h1>

                        <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6 max-w-lg">
                            Soluciones de empaque para las industrias farmacéutica, cosmética, alimentaria, de limpieza y más.
                        </p>

                        {/* Botones Fieles al Mockup Oficial */}
                        <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
                            {/* Botón Rojo: En el mockup es 'Comprar ahora', aquí adaptado a Catálogo Comercial sin carrito */}
                            <Link
                                href="/catalogo"
                                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#D32F2F] hover:bg-red-700 text-white font-bold text-sm shadow-xs transition-colors"
                            >
                                <ShoppingBag className="w-4 h-4" />
                                <span>Ver catálogo</span>
                            </Link>

                            {/* Botón Blanco con borde Verde: 'Solicitar cotización' */}
                            <a
                                href={quoteUrl || 'https://wa.me/523300000000'}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-white hover:bg-emerald-50 text-[#0D7A3E] border border-[#0D7A3E] font-bold text-sm transition-colors shadow-xs"
                            >
                                <FileText className="w-4 h-4 text-[#0D7A3E]" />
                                <span>Solicitar cotización</span>
                            </a>
                        </div>
                    </div>

                    {/* Columna Derecha: Fotografía Real del Mockup */}
                    <div className="lg:col-span-7 relative flex items-center justify-center">
                        <div className="relative w-full overflow-hidden flex items-center justify-center">
                            <img
                                src="/images/hero_envases.jpg"
                                alt="Envases plásticos para la vida diaria - Plásticos JalMex"
                                className="w-full max-h-[360px] md:max-h-[420px] object-contain drop-shadow-sm"
                            />
                        </div>
                    </div>
                </div>

                {/* Indicadores de Carrusel (Puntos al centro inferior según mockup) */}
                <div className="flex items-center justify-center gap-2 mt-4 md:mt-6">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#D32F2F]"></span>
                    <span className="w-2 h-2 rounded-full bg-slate-300"></span>
                    <span className="w-2 h-2 rounded-full bg-slate-300"></span>
                    <span className="w-2 h-2 rounded-full bg-slate-300"></span>
                </div>
            </div>
        </section>
    );
}
