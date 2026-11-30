import React from 'react';
import { Link, usePage } from '@inertiajs/react';
import { PageProps } from '@/types';
import {
    Phone,
    Mail,
    MapPin,
    Clock,
    MessageCircle,
    ShieldAlert,
    Lock,
} from 'lucide-react';
import { generateWhatsAppUrl, buildGeneralInquiryMessage } from '@/utils/whatsapp';

export default function PublicFooter() {
    const { company_settings } = usePage<PageProps>().props;
    const whatsappUrl = generateWhatsAppUrl(
        company_settings.whatsapp_number,
        buildGeneralInquiryMessage()
    );

    return (
        <footer className="bg-slate-900 text-slate-300 pt-14 pb-8 border-t-4 border-jalmex-700">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 pb-12 border-b border-slate-800">
                    {/* Columna 1: Identidad Corporativa */}
                    <div className="flex flex-col items-start space-y-4 sm:col-span-2 md:col-span-1 lg:col-span-1">
                        <Link href="/" className="flex items-center gap-2.5 group">
                            <div className="relative w-9 h-9 shrink-0">
                                <svg className="w-full h-full drop-shadow-xs" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path
                                        d="M32 16 C14 16 4 34 4 52 C4 72 22 84 42 66 L56 50 C66 40 70 30 60 20 C52 12 42 16 32 16 Z"
                                        fill="#D32F2F"
                                    />
                                    <path
                                        d="M68 84 C86 84 96 66 96 48 C96 28 78 16 58 34 L44 50 C34 60 30 70 40 80 C48 88 58 84 68 84 Z"
                                        fill="#10B981"
                                    />
                                    <circle cx="34" cy="46" r="7" fill="#FFFFFF" />
                                    <circle cx="66" cy="54" r="7" fill="#FFFFFF" />
                                </svg>
                            </div>
                            <div className="flex flex-col">
                                <span className="font-extrabold text-xl tracking-tight text-white leading-none">
                                    Plásticos<span className="text-emerald-400">JalMex</span>
                                </span>
                                <span className="text-[10px] font-bold text-slate-400 tracking-wider uppercase mt-0.5">
                                    Envases para la vida diaria
                                </span>
                            </div>
                        </Link>

                        <p className="text-xs text-slate-400 leading-relaxed">
                            Comercializadora y distribuidora de envases plásticos de alta calidad. Especialistas en soluciones para laboratorios, cosmética, alimentos y química industrial en México.
                        </p>

                        {whatsappUrl && (
                            <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#25D366] text-white font-bold text-xs hover:bg-[#20ba5a] transition-all shadow-sm"
                            >
                                <MessageCircle className="w-4 h-4 fill-white" />
                                <span>Atención Directa WhatsApp</span>
                            </a>
                        )}
                    </div>

                    {/* Columna 2: Navegación del Catálogo */}
                    <div className="flex flex-col space-y-3">
                        <h4 className="text-sm font-bold text-white uppercase tracking-wider">
                            Catálogo Digital
                        </h4>
                        <ul className="space-y-2 text-xs">
                            <li>
                                <Link href="/catalogo" className="hover:text-emerald-400 transition-colors">
                                    Todos los Productos
                                </Link>
                            </li>
                            <li>
                                <Link href="/categorias/botellas" className="hover:text-emerald-400 transition-colors">
                                    Botellas PET y PEAD
                                </Link>
                            </li>
                            <li>
                                <Link href="/categorias/tapas" className="hover:text-emerald-400 transition-colors">
                                    Tapas y Liners
                                </Link>
                            </li>
                            <li>
                                <Link href="/categorias/bombas" className="hover:text-emerald-400 transition-colors">
                                    Bombas Dosificadoras
                                </Link>
                            </li>
                            <li>
                                <Link href="/categorias/tarros-cosmeticos" className="hover:text-emerald-400 transition-colors">
                                    Tarros Cosméticos
                                </Link>
                            </li>
                            <li>
                                <Link href="/categorias/goteros" className="hover:text-emerald-400 transition-colors">
                                    Frascos y Goteros
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Columna 3: Información y Empresa */}
                    <div className="flex flex-col space-y-3">
                        <h4 className="text-sm font-bold text-white uppercase tracking-wider">
                            Empresa
                        </h4>
                        <ul className="space-y-2 text-xs">
                            <li>
                                <Link href="/nosotros" className="hover:text-emerald-400 transition-colors">
                                    Quiénes Somos
                                </Link>
                            </li>
                            <li>
                                <Link href="/contacto" className="hover:text-emerald-400 transition-colors">
                                    Contacto y Cotizaciones
                                </Link>
                            </li>
                            <li>
                                <Link href="/admin/login" className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors">
                                    <Lock className="w-3 h-3" />
                                    <span>Acceso Administrativo</span>
                                </Link>
                            </li>
                        </ul>

                        <div className="pt-3">
                            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                                Horario de Atención
                            </span>
                            <div className="flex items-start gap-1.5 text-xs text-slate-400">
                                <Clock className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                                <span>Lunes a Viernes: 8:30 am - 6:30 pm<br />Sábados: 9:00 am - 1:00 pm</span>
                            </div>
                        </div>
                    </div>

                    {/* Columna 4: Información Legal (Fase 7) */}
                    <div className="flex flex-col space-y-3">
                        <h4 className="text-sm font-bold text-white uppercase tracking-wider">
                            Información Legal
                        </h4>
                        <ul className="space-y-2 text-xs">
                            <li>
                                <Link href="/aviso-de-privacidad" className="hover:text-emerald-400 transition-colors">
                                    Aviso de Privacidad
                                </Link>
                            </li>
                            <li>
                                <Link href="/terminos-y-condiciones" className="hover:text-emerald-400 transition-colors">
                                    Términos y Condiciones
                                </Link>
                            </li>
                            <li>
                                <Link href="/politica-de-cookies" className="hover:text-emerald-400 transition-colors">
                                    Política de Cookies
                                </Link>
                            </li>
                            <li>
                                <Link href="/politica-de-cotizaciones" className="hover:text-emerald-400 transition-colors">
                                    Política de Cotizaciones
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Columna 5: Contacto Directo */}
                    <div className="flex flex-col space-y-3">
                        <h4 className="text-sm font-bold text-white uppercase tracking-wider">
                            Contacto Comercial
                        </h4>
                        <ul className="space-y-3 text-xs">
                            {company_settings.phone_office && (
                                <li className="flex items-start gap-2.5">
                                    <Phone className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                                    <span>Tel: {company_settings.phone_office}</span>
                                </li>
                            )}
                            <li className="flex items-start gap-2.5">
                                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                                <span>WhatsApp: {company_settings.whatsapp_number}</span>
                            </li>
                            {company_settings.email_contact && (
                                <li className="flex items-start gap-2.5">
                                    <Mail className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                                    <span>{company_settings.email_contact}</span>
                                </li>
                            )}
                            <li className="flex items-start gap-2.5">
                                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                                <span>Av. del Plástico #1234, Guadalajara, Jalisco, México</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Aviso Comercial Obligatorio (No es Ecommerce) */}
                <div className="py-6 border-b border-slate-800 text-[11px] text-slate-500 leading-relaxed flex items-start sm:items-center gap-3">
                    <ShieldAlert className="w-5 h-5 text-amber-500/80 shrink-0 mt-0.5 sm:mt-0" />
                    <span>
                        <strong>Aviso Comercial:</strong> Este sitio web es exclusivamente un catálogo digital informativo para ventas de mayoreo y medio mayoreo. No procesamos pagos en línea, carritos de compra ni transacciones bancarias. Todas las solicitudes, cotizaciones de precios, mínimos de compra y pedidos se atienden de manera personalizada mediante nuestro equipo de ventas a través de WhatsApp o llamada telefónica.
                    </span>
                </div>

                {/* Pie de Página de Derechos y Accesos Legales Rápidos */}
                <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-3">
                    <span>
                        © {new Date().getFullYear()} Plásticos JalMex. Todos los derechos reservados.
                    </span>
                    <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] text-slate-500">
                        <Link href="/aviso-de-privacidad" className="hover:text-slate-300 transition-colors">
                            Aviso de Privacidad
                        </Link>
                        <span>•</span>
                        <Link href="/terminos-y-condiciones" className="hover:text-slate-300 transition-colors">
                            Términos y Condiciones
                        </Link>
                        <span>•</span>
                        <Link href="/politica-de-cookies" className="hover:text-slate-300 transition-colors">
                            Cookies
                        </Link>
                        <span>•</span>
                        <Link href="/politica-de-cotizaciones" className="hover:text-slate-300 transition-colors">
                            Política de Cotizaciones
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
