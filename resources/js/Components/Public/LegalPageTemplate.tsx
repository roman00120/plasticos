import React from 'react';
import { Link } from '@inertiajs/react';
import { SEOData } from '@/types';
import PublicLayout from '@/Layouts/PublicLayout';
import Breadcrumbs from '@/Components/Public/Breadcrumbs';
import {
    ShieldCheck,
    FileText,
    Cookie,
    ClipboardList,
    AlertCircle,
    Phone,
    Mail,
    MapPin,
    MessageCircle,
    ExternalLink,
    ChevronRight,
} from 'lucide-react';

interface LegalPageTemplateProps {
    title: string;
    subtitle: string;
    content: string;
    companyInfo: {
        business_name: string;
        trade_name: string;
        rfc: string;
        address: string;
        privacy_email: string;
        contact_email: string;
        phone_office: string;
        whatsapp_number: string;
        last_updated: string;
        is_draft?: boolean;
    };
    seo: SEOData;
    activeSlug: 'aviso-de-privacidad' | 'terminos-y-condiciones' | 'politica-de-cookies' | 'politica-de-cotizaciones';
}

const LEGAL_LINKS = [
    {
        slug: 'aviso-de-privacidad',
        href: '/aviso-de-privacidad',
        title: 'Aviso de Privacidad',
        desc: 'Protección de datos conforme a la LFPDPPP',
        icon: ShieldCheck,
    },
    {
        slug: 'terminos-y-condiciones',
        href: '/terminos-y-condiciones',
        title: 'Términos y Condiciones',
        desc: 'Uso del catálogo informativo y cotizaciones',
        icon: FileText,
    },
    {
        slug: 'politica-de-cookies',
        href: '/politica-de-cookies',
        title: 'Política de Cookies',
        desc: 'Cookies técnicas esenciales y localStorage',
        icon: Cookie,
    },
    {
        slug: 'politica-de-cotizaciones',
        href: '/politica-de-cotizaciones',
        title: 'Política de Cotizaciones',
        desc: 'Proceso y condiciones de cotización por WhatsApp',
        icon: ClipboardList,
    },
];

export default function LegalPageTemplate({
    title,
    subtitle,
    content,
    companyInfo,
    seo,
    activeSlug,
}: LegalPageTemplateProps) {
    const breadcrumbs = [
        { label: 'Información Legal', href: '/aviso-de-privacidad' },
        { label: title },
    ];

    // Parser ligero para renderizar Markdown estructurado con diseño nativo Tailwind
    const renderMarkdownContent = (raw: string) => {
        const lines = raw.split('\n');
        const elements: React.ReactNode[] = [];
        let inTable = false;
        let tableHeader: string[] = [];
        let tableRows: string[][] = [];

        const flushTable = (keyIndex: number) => {
            if (inTable && tableHeader.length > 0) {
                elements.push(
                    <div key={`table-${keyIndex}`} className="my-6 overflow-x-auto rounded-xl border border-slate-200 shadow-xs">
                        <table className="w-full text-left text-xs text-slate-700">
                            <thead className="bg-slate-100/80 text-[11px] font-bold uppercase tracking-wider text-slate-800 border-b border-slate-200">
                                <tr>
                                    {tableHeader.map((th, thIdx) => (
                                        <th key={thIdx} className="px-4 py-3">
                                            {th.trim()}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 bg-white">
                                {tableRows.map((row, rowIdx) => (
                                    <tr key={rowIdx} className="hover:bg-slate-50/70 transition-colors">
                                        {row.map((cell, cellIdx) => (
                                            <td key={cellIdx} className="px-4 py-3 align-top leading-relaxed">
                                                {formatInline(cell.trim())}
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                );
                inTable = false;
                tableHeader = [];
                tableRows = [];
            }
        };

        const formatInline = (text: string): React.ReactNode => {
            // Reemplazo simple de negritas `**texto**` y código ``code``
            const parts = text.split(/(\*\*.*?\*\*|`.*?`)/g);
            return parts.map((part, pIdx) => {
                if (part.startsWith('**') && part.endsWith('**')) {
                    return <strong key={pIdx} className="font-bold text-slate-900">{part.slice(2, -2)}</strong>;
                }
                if (part.startsWith('`') && part.endsWith('`')) {
                    return <code key={pIdx} className="px-1.5 py-0.5 rounded bg-slate-100 font-mono text-[11px] text-emerald-800">{part.slice(1, -1)}</code>;
                }
                return part;
            });
        };

        for (let i = 0; i < lines.length; i++) {
            const line = lines[i];
            const trimmed = line.trim();

            // Detección de tablas markdown (| col | col |)
            if (trimmed.startsWith('|') && trimmed.endsWith('|')) {
                const cols = trimmed
                    .split('|')
                    .slice(1, -1);

                // Comprobar si es línea divisoria | :--- | :--- |
                if (cols.every((c) => /^[\s:-]+$/.test(c))) {
                    continue;
                }

                if (!inTable) {
                    inTable = true;
                    tableHeader = cols;
                } else {
                    tableRows.push(cols);
                }
                continue;
            } else if (inTable) {
                flushTable(i);
            }

            if (!trimmed) {
                continue;
            }

            if (trimmed.startsWith('### ')) {
                elements.push(
                    <h3
                        key={i}
                        className="text-lg sm:text-xl font-bold text-slate-900 mt-8 mb-3 pb-2 border-b border-slate-100 flex items-center gap-2"
                    >
                        <span className="w-2 h-2 rounded-full bg-[#0D7A3E] inline-block shrink-0"></span>
                        <span>{trimmed.replace('### ', '')}</span>
                    </h3>
                );
            } else if (trimmed.startsWith('#### ')) {
                elements.push(
                    <h4
                        key={i}
                        className="text-sm sm:text-base font-bold text-slate-800 mt-5 mb-2"
                    >
                        {trimmed.replace('#### ', '')}
                    </h4>
                );
            } else if (trimmed.startsWith('> ')) {
                elements.push(
                    <div
                        key={i}
                        className="my-4 p-4 rounded-xl bg-amber-50/80 border-l-4 border-amber-500 text-xs text-amber-900 leading-relaxed flex items-start gap-3"
                    >
                        <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <div>{formatInline(trimmed.replace('> ', ''))}</div>
                    </div>
                );
            } else if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
                elements.push(
                    <li key={i} className="text-xs sm:text-sm text-slate-700 leading-relaxed pl-1">
                        {formatInline(trimmed.replace(/^[-*]\s+/, ''))}
                    </li>
                );
            } else if (/^\d+\.\s+/.test(trimmed)) {
                elements.push(
                    <li key={i} className="text-xs sm:text-sm text-slate-700 leading-relaxed pl-1 list-decimal ml-4">
                        {formatInline(trimmed.replace(/^\d+\.\s+/, ''))}
                    </li>
                );
            } else if (trimmed === '---') {
                elements.push(<hr key={i} className="my-6 border-slate-200" />);
            } else {
                elements.push(
                    <p key={i} className="text-xs sm:text-sm text-slate-700 leading-relaxed my-2.5">
                        {formatInline(trimmed)}
                    </p>
                );
            }
        }

        if (inTable) {
            flushTable(lines.length);
        }

        return elements;
    };

    return (
        <PublicLayout seo={seo}>
            <div className="bg-slate-50 border-b border-slate-200 py-6">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <Breadcrumbs items={breadcrumbs} className="mb-3" />
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                            <div className="flex items-center gap-2 mb-2">
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-[#0D7A3E]">
                                    <ShieldCheck className="w-3.5 h-3.5" />
                                    <span>Marco Normativo Institucional</span>
                                </span>
                                <span className="text-[11px] text-slate-500 font-medium">
                                    Última actualización: {companyInfo.last_updated}
                                </span>
                            </div>
                            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
                                {title}
                            </h1>
                            <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-3xl leading-relaxed">
                                {subtitle}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
                    {/* Contenido Principal del Documento Legal */}
                    <main className="lg:col-span-8 bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-10 shadow-xs">
                        {/* Aviso de Marcadores Pendientes de Validación Formal */}
                        <div className="mb-8 p-4 rounded-xl bg-amber-50/90 border border-amber-200 text-amber-900 text-xs leading-relaxed flex items-start gap-3">
                            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                            <div>
                                <strong className="font-bold block text-amber-950 mb-0.5">
                                    Documento en Borrador Institucional para el Catálogo Digital
                                </strong>
                                <span>
                                    Los textos legales reflejan la legislación mexicana vigente y el modelo comercial de Plásticos JalMex. Los datos fiscales entre corchetes (ej. razón social, RFC y domicilio fiscal) son marcadores técnicos que deberán ser confirmados con la documentación mercantil definitiva de la empresa antes de su elevación a producción.
                                </span>
                            </div>
                        </div>

                        {/* Render del Contenido */}
                        <div className="space-y-1">
                            {renderMarkdownContent(content)}
                        </div>

                        {/* Pie del Documento */}
                        <div className="mt-10 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-3">
                            <span>
                                Documento oficial para el portal de {companyInfo.trade_name}.
                            </span>
                            <div className="flex items-center gap-2">
                                <a
                                    href={`mailto:${companyInfo.privacy_email}`}
                                    className="text-[#0D7A3E] font-semibold hover:underline inline-flex items-center gap-1"
                                >
                                    <Mail className="w-3.5 h-3.5" />
                                    <span>Contacto de Privacidad</span>
                                </a>
                            </div>
                        </div>
                    </main>

                    {/* Barra Lateral: Navegación entre Documentos y Contacto */}
                    <aside className="lg:col-span-4 space-y-6">
                        {/* Índice de Documentos Legales */}
                        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
                            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">
                                Secciones Legales del Sitio
                            </h3>
                            <nav className="space-y-2">
                                {LEGAL_LINKS.map((item) => {
                                    const Icon = item.icon;
                                    const isActive = item.slug === activeSlug;
                                    return (
                                        <Link
                                            key={item.slug}
                                            href={item.href}
                                            className={`flex items-start gap-3 p-3 rounded-xl transition-all ${
                                                isActive
                                                    ? 'bg-emerald-50/90 border border-emerald-200 text-[#0D7A3E] font-bold shadow-xs'
                                                    : 'hover:bg-slate-50 text-slate-700 font-medium'
                                            }`}
                                        >
                                            <div
                                                className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                                                    isActive
                                                        ? 'bg-[#0D7A3E] text-white shadow-xs'
                                                        : 'bg-slate-100 text-slate-500'
                                                }`}
                                            >
                                                <Icon className="w-4 h-4" />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="text-xs sm:text-sm leading-tight flex items-center justify-between">
                                                    <span>{item.title}</span>
                                                    {isActive && <ChevronRight className="w-3.5 h-3.5 text-[#0D7A3E]" />}
                                                </div>
                                                <p className="text-[11px] text-slate-500 mt-0.5 truncate font-normal">
                                                    {item.desc}
                                                </p>
                                            </div>
                                        </Link>
                                    );
                                })}
                            </nav>
                        </div>

                        {/* Tarjeta de Contacto Directo */}
                        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
                            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                                Responsable de Cumplimiento
                            </h3>
                            <p className="text-xs text-slate-600 leading-relaxed">
                                Para dudas sobre el tratamiento de datos personales, ejercicio de derechos ARCO o aclaraciones sobre el catálogo:
                            </p>

                            <div className="space-y-3 text-xs text-slate-700">
                                <div className="flex items-start gap-2.5">
                                    <Mail className="w-4 h-4 text-[#0D7A3E] shrink-0 mt-0.5" />
                                    <div>
                                        <span className="font-bold block text-slate-900">Correo de Privacidad:</span>
                                        <a href={`mailto:${companyInfo.privacy_email}`} className="text-slate-600 hover:text-[#0D7A3E] underline break-all">
                                            {companyInfo.privacy_email}
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-2.5">
                                    <Phone className="w-4 h-4 text-[#0D7A3E] shrink-0 mt-0.5" />
                                    <div>
                                        <span className="font-bold block text-slate-900">Teléfono Corporativo:</span>
                                        <span className="text-slate-600">{companyInfo.phone_office}</span>
                                    </div>
                                </div>

                                <div className="flex items-start gap-2.5">
                                    <MapPin className="w-4 h-4 text-[#0D7A3E] shrink-0 mt-0.5" />
                                    <div>
                                        <span className="font-bold block text-slate-900">Domicilio de Atención:</span>
                                        <span className="text-slate-600 leading-relaxed">{companyInfo.address}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-2 border-t border-slate-100">
                                <Link
                                    href="/contacto"
                                    className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors"
                                >
                                    <span>Ir a Formulario de Contacto</span>
                                    <ExternalLink className="w-3.5 h-3.5" />
                                </Link>
                            </div>
                        </div>

                        {/* Recordatorio de Naturaleza Informativa */}
                        <div className="p-4 rounded-xl bg-emerald-50/60 border border-emerald-100 text-[11px] text-emerald-950 leading-relaxed">
                            <strong className="block font-bold text-[#0D7A3E] mb-1">
                                Catálogo Digital No Transaccional
                            </strong>
                            <span>
                                Recuerde que Plásticos JalMex no procesa pagos en línea. Todas las transacciones se convienen de forma personalizada mediante cotizaciones con nuestro equipo de ventas.
                            </span>
                        </div>
                    </aside>
                </div>
            </div>
        </PublicLayout>
    );
}
