import React, { FormEventHandler } from 'react';
import { Head, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import {
    Settings as SettingsIcon,
    MessageCircle,
    Building2,
    Phone,
    Mail,
    MapPin,
    Clock,
    Save,
    CheckCircle2,
    AlertCircle,
    ExternalLink,
    ShieldCheck,
    FileText,
    Cookie,
    ClipboardList,
} from 'lucide-react';
import { validateWhatsAppNumber, generateWhatsAppUrl } from '@/utils/whatsapp';

interface Props {
    settings: Record<string, string>;
}

export default function Index({ settings }: Props) {
    const { data, setData, put, processing, errors } = useForm({
        settings: {
            company_name: settings.company_name || 'Plásticos JalMex',
            company_slogan: settings.company_slogan || 'Envases para la vida diaria',
            company_description: settings.company_description || '',
            whatsapp_number: settings.whatsapp_number || '',
            whatsapp_purchases_number: settings.whatsapp_purchases_number || '',
            whatsapp_country_code: settings.whatsapp_country_code || '52',
            whatsapp_default_message: settings.whatsapp_default_message || 'Hola, buen día. Me gustaría obtener información sobre los productos y servicios de Plásticos JalMex.\n\n¿Podrían ayudarme?',
            whatsapp_product_card_template: settings.whatsapp_product_card_template || 'Hola, buen día. Me interesa obtener información sobre el siguiente producto:\n\nProducto: {NOMBRE_PRODUCTO}\nCódigo: {SKU}\n\n¿Podrían proporcionarme más información?',
            whatsapp_product_detail_template: settings.whatsapp_product_detail_template || 'Hola, buen día. Estoy interesado en este producto de Plásticos JalMex:\n\nProducto: {NOMBRE_PRODUCTO}\nCódigo: {SKU}\n\nMe gustaría conocer sus características y opciones de cotización.',
            whatsapp_multi_quote_template: settings.whatsapp_multi_quote_template || "Hola, equipo de Plásticos JalMex.\n\nMe gustaría solicitar una cotización de los siguientes productos:\n\n{PRODUCT_LIST}\n\nTotal de productos diferentes: {TOTAL_PRODUCTS}\nTotal de piezas solicitadas: {TOTAL_PIECES}\n\nQuedo atento a su cotización.\n¡Gracias!",
            phone_office: settings.phone_office || '(33) 3812-3456',
            email_contact: settings.email_contact || 'ventas@plasticosjalmex.com',
            address: settings.address || '',
            business_hours: settings.business_hours || 'Lunes a Viernes 8:30 a 18:30 | Sábados 9:00 a 13:00',
            // Textos y Datos Legales Institucionales (Fase 7)
            legal_business_name: settings.legal_business_name || '[Razón Social / Persona Física Responsable de Plásticos JalMex]',
            legal_rfc: settings.legal_rfc || '[RFC Pendiente de Validación Jurídica]',
            legal_domicilio: settings.legal_domicilio || '[Domicilio Fiscal Pendiente de Validación Jurídica, Guadalajara, Jalisco, México]',
            legal_email_privacy: settings.legal_email_privacy || 'privacidad@plasticosjalmex.com',
            legal_last_updated: settings.legal_last_updated || '29 de Noviembre de 2026',
            legal_privacy_notice: settings.legal_privacy_notice || '',
            legal_terms_conditions: settings.legal_terms_conditions || '',
            legal_cookie_policy: settings.legal_cookie_policy || '',
            legal_quotation_policy: settings.legal_quotation_policy || '',
        },
    });

    const handleChange = (field: string, value: string) => {
        setData('settings', {
            ...data.settings,
            [field]: value,
        });
    };

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        put(route('admin.settings.update'));
    };

    // Validación interactiva del número de WhatsApp comercial
    const validation = validateWhatsAppNumber(
        data.settings.whatsapp_number,
        data.settings.whatsapp_country_code || '52'
    );

    // Validación interactiva del número de WhatsApp de compras/cotizaciones
    const purchasesValidation = validateWhatsAppNumber(
        data.settings.whatsapp_purchases_number,
        data.settings.whatsapp_country_code || '52'
    );

    const sampleUrl = generateWhatsAppUrl(
        data.settings.whatsapp_number,
        'Mensaje de prueba desde el catálogo digital',
        data.settings.whatsapp_country_code || '52'
    );

    const samplePurchasesUrl = generateWhatsAppUrl(
        data.settings.whatsapp_purchases_number,
        'Mensaje de prueba para departamento de compras',
        data.settings.whatsapp_country_code || '52'
    );

    return (
        <AdminLayout
            header={
                <div>
                    <h1 className="text-lg font-black text-slate-900 font-heading">Configuración General</h1>
                    <p className="text-xs text-slate-500">Parámetros comerciales y canal de WhatsApp</p>
                </div>
            }
        >
            <Head title="Configuración — Plásticos JalMex" />

            <form onSubmit={submit} className="max-w-4xl mx-auto space-y-6 text-xs">
                {/* 1. Canal WhatsApp Comercial */}
                <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
                    <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-wa flex items-center justify-center font-bold">
                                <MessageCircle className="w-5 h-5" />
                            </div>
                            <div>
                                <h2 className="font-bold text-sm text-slate-900 font-heading">
                                    Canal Comercial de WhatsApp (Enlaces wa.me)
                                </h2>
                                <p className="text-[11px] text-slate-500">
                                    Número oficial receptor de todas las cotizaciones del catálogo
                                </p>
                            </div>
                        </div>

                        {validation.isValid ? (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                                <CheckCircle2 className="w-3 h-3" />
                                Formato Válido (+{validation.cleanNumber})
                            </span>
                        ) : (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800">
                                <AlertCircle className="w-3 h-3" />
                                {data.settings.whatsapp_number ? 'Número Inválido' : 'Pendiente de Configurar'}
                            </span>
                        )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                        <div className="sm:col-span-3">
                            <label className="block font-bold text-slate-700 mb-1">
                                Código de País
                            </label>
                            <input
                                type="text"
                                value={data.settings.whatsapp_country_code}
                                onChange={(e) => handleChange('whatsapp_country_code', e.target.value)}
                                placeholder="52"
                                className="w-full py-2.5 px-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-jalmex-700 font-mono text-center font-bold"
                            />
                            <p className="text-[10px] text-slate-400 mt-1">52 para México.</p>
                        </div>

                        <div className="sm:col-span-9">
                            <label className="block font-bold text-slate-700 mb-1">
                                Número Telefónico Comercial *
                            </label>
                            <input
                                type="text"
                                value={data.settings.whatsapp_number}
                                onChange={(e) => handleChange('whatsapp_number', e.target.value)}
                                placeholder="Ej. 3333333333 (10 dígitos) o 523333333333"
                                className="w-full py-2.5 px-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-jalmex-700 font-mono font-bold"
                                required
                            />
                            <p className="text-[10px] text-slate-400 mt-1">
                                Se limpiará automáticamente para formar la URL directa <code className="text-jalmex-700">https://wa.me/{validation.cleanNumber || 'NUMERO'}</code>.
                            </p>
                        </div>

                        {/* Vista Previa del Enlace Generado */}
                        {sampleUrl && (
                            <div className="sm:col-span-12 p-3 bg-emerald-50/70 border border-emerald-200 rounded-xl flex items-center justify-between gap-2">
                                <div className="truncate text-[11px] text-emerald-900">
                                    <span className="font-bold">Enlace generado: </span>
                                    <span className="font-mono">{sampleUrl}</span>
                                </div>
                                <a
                                    href={sampleUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 hover:underline shrink-0"
                                >
                                    <span>Probar</span>
                                    <ExternalLink className="w-3 h-3" />
                                </a>
                            </div>
                        )}

                        <div className="sm:col-span-12">
                            <label className="block font-bold text-slate-700 mb-1">
                                Plantilla: Consulta General (Header, Footer, Flotante)
                            </label>
                            <textarea
                                value={data.settings.whatsapp_default_message}
                                onChange={(e) => handleChange('whatsapp_default_message', e.target.value)}
                                rows={2}
                                className="w-full py-2 px-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-jalmex-700 font-sans"
                            />
                        </div>

                        <div className="sm:col-span-6">
                            <label className="block font-bold text-slate-700 mb-1">
                                Plantilla: Consulta desde Tarjeta de Catálogo
                            </label>
                            <textarea
                                value={data.settings.whatsapp_product_card_template}
                                onChange={(e) => handleChange('whatsapp_product_card_template', e.target.value)}
                                rows={4}
                                className="w-full py-2 px-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-jalmex-700 font-mono text-[11px]"
                            />
                            <p className="text-[10px] text-slate-400 mt-1">Variables disponibles: <code className="text-jalmex-700">{`{NOMBRE_PRODUCTO}`}</code>, <code className="text-jalmex-700">{`{SKU}`}</code>.</p>
                        </div>

                        <div className="sm:col-span-6">
                            <label className="block font-bold text-slate-700 mb-1">
                                Plantilla: Consulta desde Ficha de Producto
                            </label>
                            <textarea
                                value={data.settings.whatsapp_product_detail_template}
                                onChange={(e) => handleChange('whatsapp_product_detail_template', e.target.value)}
                                rows={4}
                                className="w-full py-2 px-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-jalmex-700 font-mono text-[11px]"
                            />
                            <p className="text-[10px] text-slate-400 mt-1">Variables disponibles: <code className="text-jalmex-700">{`{NOMBRE_PRODUCTO}`}</code>, <code className="text-jalmex-700">{`{SKU}`}</code>.</p>
                        </div>

                        {/* Canal Exclusivo para Departamento de Compras / Cotizaciones Múltiples (Fase 6) */}
                        <div className="sm:col-span-12 pt-4 border-t border-slate-100">
                            <div className="flex items-center justify-between mb-3">
                                <div>
                                    <h3 className="font-bold text-xs text-slate-900 font-heading">
                                        WhatsApp Exclusivo de Compras / Cotización Múltiple
                                    </h3>
                                    <p className="text-[10px] text-slate-400">
                                        Número independiente que recibirá las solicitudes del carrito de cotización
                                    </p>
                                </div>
                                {purchasesValidation.isValid ? (
                                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                                        <CheckCircle2 className="w-3 h-3" />
                                        Válido (+{purchasesValidation.cleanNumber})
                                    </span>
                                ) : (
                                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800">
                                        <AlertCircle className="w-3 h-3" />
                                        {data.settings.whatsapp_purchases_number ? 'Número Inválido' : 'Pendiente de Configurar'}
                                    </span>
                                )}
                            </div>

                            <label className="block font-bold text-slate-700 mb-1">
                                Número Telefónico de Compras
                            </label>
                            <input
                                type="text"
                                value={data.settings.whatsapp_purchases_number}
                                onChange={(e) => handleChange('whatsapp_purchases_number', e.target.value)}
                                placeholder="Ej. 3387654321 (10 dígitos)"
                                className="w-full py-2.5 px-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-jalmex-700 font-mono font-bold"
                            />
                            <p className="text-[10px] text-slate-400 mt-1">
                                Si se deja vacío, el sistema advertirá amigablemente al visitante que el canal de cotizaciones múltiples está en configuración.
                            </p>

                            {samplePurchasesUrl && (
                                <div className="mt-2 p-2.5 bg-emerald-50/70 border border-emerald-200 rounded-xl flex items-center justify-between gap-2">
                                    <div className="truncate text-[10px] text-emerald-900">
                                        <span className="font-bold">Enlace de compras: </span>
                                        <span className="font-mono">{samplePurchasesUrl}</span>
                                    </div>
                                    <a
                                        href={samplePurchasesUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 hover:underline shrink-0"
                                    >
                                        <span>Probar</span>
                                        <ExternalLink className="w-2.5 h-2.5" />
                                    </a>
                                </div>
                            )}

                            <div className="mt-3">
                                <label className="block font-bold text-slate-700 mb-1">
                                    Plantilla: Solicitud de Cotización Múltiple (Carrito)
                                </label>
                                <textarea
                                    value={data.settings.whatsapp_multi_quote_template}
                                    onChange={(e) => handleChange('whatsapp_multi_quote_template', e.target.value)}
                                    rows={6}
                                    className="w-full py-2 px-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-jalmex-700 font-mono text-[11px]"
                                />
                                <p className="text-[10px] text-slate-400 mt-1">
                                    Variables dinámicas: <code className="text-jalmex-700">{`{PRODUCT_LIST}`}</code>, <code className="text-jalmex-700">{`{TOTAL_PRODUCTS}`}</code>, <code className="text-jalmex-700">{`{TOTAL_PIECES}`}</code>.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 2. Datos Corporativos */}
                <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
                    <div className="border-b border-slate-100 pb-3 flex items-center gap-2">
                        <Building2 className="w-5 h-5 text-jalmex-700" />
                        <div>
                            <h2 className="font-bold text-sm text-slate-900 font-heading">
                                Datos Generales de la Empresa
                            </h2>
                            <p className="text-[11px] text-slate-500">
                                Información pública visible en cabecera y pie de página
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block font-bold text-slate-700 mb-1">Nombre Comercial</label>
                            <input
                                type="text"
                                value={data.settings.company_name}
                                onChange={(e) => handleChange('company_name', e.target.value)}
                                className="w-full py-2.5 px-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-jalmex-700 font-bold"
                                required
                            />
                        </div>

                        <div>
                            <label className="block font-bold text-slate-700 mb-1">Eslogan Corporativo</label>
                            <input
                                type="text"
                                value={data.settings.company_slogan}
                                onChange={(e) => handleChange('company_slogan', e.target.value)}
                                className="w-full py-2.5 px-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-jalmex-700"
                            />
                        </div>

                        <div>
                            <label className="block font-bold text-slate-700 mb-1">Teléfono Fijo de Oficina</label>
                            <input
                                type="text"
                                value={data.settings.phone_office}
                                onChange={(e) => handleChange('phone_office', e.target.value)}
                                placeholder="(33) 3812-3456"
                                className="w-full py-2.5 px-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-jalmex-700 font-mono"
                            />
                        </div>

                        <div>
                            <label className="block font-bold text-slate-700 mb-1">Correo de Ventas y Atención</label>
                            <input
                                type="email"
                                value={data.settings.email_contact}
                                onChange={(e) => handleChange('email_contact', e.target.value)}
                                placeholder="ventas@plasticosjalmex.com"
                                className="w-full py-2.5 px-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-jalmex-700"
                            />
                        </div>

                        <div>
                            <label className="block font-bold text-slate-700 mb-1">Dirección Corporativa</label>
                            <input
                                type="text"
                                value={data.settings.address}
                                onChange={(e) => handleChange('address', e.target.value)}
                                placeholder="Av. del Plástico #1234, Guadalajara, Jalisco, México"
                                className="w-full py-2.5 px-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-jalmex-700"
                            />
                        </div>

                        <div>
                            <label className="block font-bold text-slate-700 mb-1">Horario Comercial de Atención</label>
                            <input
                                type="text"
                                value={data.settings.business_hours}
                                onChange={(e) => handleChange('business_hours', e.target.value)}
                                placeholder="Lunes a Viernes 8:30 a 18:30"
                                className="w-full py-2.5 px-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-jalmex-700"
                            />
                        </div>

                        <div className="sm:col-span-2">
                            <label className="block font-bold text-slate-700 mb-1">Descripción de la Empresa</label>
                            <textarea
                                value={data.settings.company_description}
                                onChange={(e) => handleChange('company_description', e.target.value)}
                                rows={2}
                                className="w-full py-2 px-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-jalmex-700"
                            />
                        </div>
                    </div>
                </div>

                {/* 4. Textos y Datos Legales Institucionales (Fase 7) */}
                <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-xs space-y-6">
                    <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-[#0D7A3E] flex items-center justify-center font-bold">
                                <ShieldCheck className="w-5 h-5" />
                            </div>
                            <div>
                                <h2 className="font-bold text-sm text-slate-900 font-heading">
                                    Textos y Páginas Legales Institucionales (Fase 7)
                                </h2>
                                <p className="text-[11px] text-slate-500">
                                    Administración de datos del responsable y contenido de las cuatro páginas normativas
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Aviso de Borradores y Validación */}
                    <div className="p-3.5 rounded-xl bg-amber-50/80 border border-amber-200 text-amber-900 text-xs flex items-start gap-2.5">
                        <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <div>
                            <strong>Control de Versiones y Datos Jurídicos:</strong> Los campos a continuación permiten actualizar los datos mercantiles y reemplazar los borradores por los textos aprobados por su asesoría legal. Si deja vacíos los textos personalizados, el sistema utilizará automáticamente la versión estándar optimizada para Plásticos JalMex.
                        </div>
                    </div>

                    {/* Datos del Responsable Legal */}
                    <div className="space-y-3">
                        <h3 className="font-bold text-xs text-slate-800 uppercase tracking-wider">
                            Datos del Responsable Legal (LFPDPPP)
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="block font-bold text-slate-700 mb-1">
                                    Razón Social / Nombre Comercial Legal
                                </label>
                                <input
                                    type="text"
                                    value={data.settings.legal_business_name}
                                    onChange={(e) => handleChange('legal_business_name', e.target.value)}
                                    placeholder="[Razón Social / Persona Física Responsable]"
                                    className="w-full py-2.5 px-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-[#0D7A3E]"
                                />
                            </div>

                            <div>
                                <label className="block font-bold text-slate-700 mb-1">
                                    RFC de la Empresa
                                </label>
                                <input
                                    type="text"
                                    value={data.settings.legal_rfc}
                                    onChange={(e) => handleChange('legal_rfc', e.target.value)}
                                    placeholder="[RFC Pendiente de Validación]"
                                    className="w-full py-2.5 px-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-[#0D7A3E]"
                                />
                            </div>

                            <div>
                                <label className="block font-bold text-slate-700 mb-1">
                                    Correo para Derechos ARCO y Privacidad
                                </label>
                                <input
                                    type="email"
                                    value={data.settings.legal_email_privacy}
                                    onChange={(e) => handleChange('legal_email_privacy', e.target.value)}
                                    placeholder="privacidad@plasticosjalmex.com"
                                    className="w-full py-2.5 px-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-[#0D7A3E]"
                                />
                            </div>

                            <div>
                                <label className="block font-bold text-slate-700 mb-1">
                                    Fecha de Última Modificación
                                </label>
                                <input
                                    type="text"
                                    value={data.settings.legal_last_updated}
                                    onChange={(e) => handleChange('legal_last_updated', e.target.value)}
                                    placeholder="29 de Noviembre de 2026"
                                    className="w-full py-2.5 px-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-[#0D7A3E]"
                                />
                            </div>

                            <div className="sm:col-span-2">
                                <label className="block font-bold text-slate-700 mb-1">
                                    Domicilio Fiscal / Legal Completo
                                </label>
                                <input
                                    type="text"
                                    value={data.settings.legal_domicilio}
                                    onChange={(e) => handleChange('legal_domicilio', e.target.value)}
                                    placeholder="[Domicilio Fiscal Pendiente de Validación Jurídica, Guadalajara, Jalisco, México]"
                                    className="w-full py-2.5 px-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-[#0D7A3E]"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Editores de Contenido para las 4 Páginas Legales */}
                    <div className="space-y-5 pt-4 border-t border-slate-100">
                        <h3 className="font-bold text-xs text-slate-800 uppercase tracking-wider">
                            Personalización de Textos de Páginas Legales (Markdown/Texto)
                        </h3>

                        {/* 1. Aviso de Privacidad */}
                        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                            <div className="flex items-center justify-between">
                                <label className="font-bold text-slate-800 flex items-center gap-1.5">
                                    <ShieldCheck className="w-4 h-4 text-[#0D7A3E]" />
                                    <span>Contenido: Aviso de Privacidad</span>
                                </label>
                                <a
                                    href="/aviso-de-privacidad"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-[11px] text-[#0D7A3E] font-bold hover:underline inline-flex items-center gap-1"
                                >
                                    <span>Ver página en vivo</span>
                                    <ExternalLink className="w-3 h-3" />
                                </a>
                            </div>
                            <textarea
                                value={data.settings.legal_privacy_notice}
                                onChange={(e) => handleChange('legal_privacy_notice', e.target.value)}
                                rows={6}
                                placeholder="Deje en blanco para utilizar la plantilla legal predeterminada conforme a la LFPDPPP..."
                                className="w-full py-2 px-3 rounded-xl border border-slate-200 text-xs font-mono focus:ring-2 focus:ring-[#0D7A3E]"
                            />
                        </div>

                        {/* 2. Términos y Condiciones */}
                        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                            <div className="flex items-center justify-between">
                                <label className="font-bold text-slate-800 flex items-center gap-1.5">
                                    <FileText className="w-4 h-4 text-[#0D7A3E]" />
                                    <span>Contenido: Términos y Condiciones</span>
                                </label>
                                <a
                                    href="/terminos-y-condiciones"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-[11px] text-[#0D7A3E] font-bold hover:underline inline-flex items-center gap-1"
                                >
                                    <span>Ver página en vivo</span>
                                    <ExternalLink className="w-3 h-3" />
                                </a>
                            </div>
                            <textarea
                                value={data.settings.legal_terms_conditions}
                                onChange={(e) => handleChange('legal_terms_conditions', e.target.value)}
                                rows={6}
                                placeholder="Deje en blanco para utilizar la plantilla legal predeterminada para catálogo digital..."
                                className="w-full py-2 px-3 rounded-xl border border-slate-200 text-xs font-mono focus:ring-2 focus:ring-[#0D7A3E]"
                            />
                        </div>

                        {/* 3. Política de Cookies */}
                        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                            <div className="flex items-center justify-between">
                                <label className="font-bold text-slate-800 flex items-center gap-1.5">
                                    <Cookie className="w-4 h-4 text-[#0D7A3E]" />
                                    <span>Contenido: Política de Cookies</span>
                                </label>
                                <a
                                    href="/politica-de-cookies"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-[11px] text-[#0D7A3E] font-bold hover:underline inline-flex items-center gap-1"
                                >
                                    <span>Ver página en vivo</span>
                                    <ExternalLink className="w-3 h-3" />
                                </a>
                            </div>
                            <textarea
                                value={data.settings.legal_cookie_policy}
                                onChange={(e) => handleChange('legal_cookie_policy', e.target.value)}
                                rows={6}
                                placeholder="Deje en blanco para utilizar la plantilla técnica que describe cookies técnicas esenciales y localStorage..."
                                className="w-full py-2 px-3 rounded-xl border border-slate-200 text-xs font-mono focus:ring-2 focus:ring-[#0D7A3E]"
                            />
                        </div>

                        {/* 4. Política de Cotizaciones */}
                        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                            <div className="flex items-center justify-between">
                                <label className="font-bold text-slate-800 flex items-center gap-1.5">
                                    <ClipboardList className="w-4 h-4 text-[#0D7A3E]" />
                                    <span>Contenido: Política de Cotizaciones</span>
                                </label>
                                <a
                                    href="/politica-de-cotizaciones"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-[11px] text-[#0D7A3E] font-bold hover:underline inline-flex items-center gap-1"
                                >
                                    <span>Ver página en vivo</span>
                                    <ExternalLink className="w-3 h-3" />
                                </a>
                            </div>
                            <textarea
                                value={data.settings.legal_quotation_policy}
                                onChange={(e) => handleChange('legal_quotation_policy', e.target.value)}
                                rows={6}
                                placeholder="Deje en blanco para utilizar la plantilla explicativa del proceso de cotización por WhatsApp..."
                                className="w-full py-2 px-3 rounded-xl border border-slate-200 text-xs font-mono focus:ring-2 focus:ring-[#0D7A3E]"
                            />
                        </div>
                    </div>
                </div>

                {/* Botón de Guardado */}
                <div className="flex justify-end pt-2">
                    <button
                        type="submit"
                        disabled={processing}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-jalmex-700 text-white font-bold hover:bg-jalmex-800 transition-colors shadow-sm cursor-pointer disabled:opacity-50"
                    >
                        <Save className="w-4 h-4" />
                        <span>{processing ? 'Guardando...' : 'Guardar Configuraciones Comerciales y Legales'}</span>
                    </button>
                </div>
            </form>
        </AdminLayout>
    );
}
