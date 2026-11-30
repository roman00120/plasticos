import React, { useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { Product, PageProps, SEOData } from '@/types';
import PublicLayout from '@/Layouts/PublicLayout';
import Breadcrumbs from '@/Components/Public/Breadcrumbs';
import ProductGallery from '@/Components/Public/ProductGallery';
import ProductAttributes from '@/Components/Public/ProductAttributes';
import ProductGrid from '@/Components/Public/ProductGrid';
import WhatsAppButton from '@/Components/Public/WhatsAppButton';
import {
    Phone,
    ShieldCheck,
    Truck,
    HelpCircle,
    ArrowLeft,
    FileText,
    CheckCircle,
    Plus,
    Minus,
    Check,
    ClipboardList,
} from 'lucide-react';
import { useQuoteCart } from '@/hooks/useQuoteCart';

interface ProductShowProps {
    product: Product;
    relatedProducts: Product[];
    seo: SEOData;
}

export default function ProductShow({ product, relatedProducts = [], seo }: ProductShowProps) {
    const { company_settings } = usePage<PageProps>().props;
    const { addItem, isInCart, getItemQuantity } = useQuoteCart();
    const [detailQty, setDetailQty] = useState<number>(1);
    const [addedFeedback, setAddedFeedback] = useState<boolean>(false);

    const inCart = isInCart(product.id);
    const qtyInCart = getItemQuantity(product.id);

    const handleAddToQuote = () => {
        addItem(product.id, detailQty);
        setAddedFeedback(true);
        setTimeout(() => setAddedFeedback(false), 2500);
    };

    const breadcrumbs = [
        { label: 'Catálogo', url: '/catalogo' },
        ...(product.category
            ? [{ label: product.category.name, url: `/categorias/${product.category.slug}` }]
            : []),
        { label: product.name },
    ];

    return (
        <PublicLayout seo={seo}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                {/* Migas de Pan y Enlace de Retorno */}
                <div className="flex items-center justify-between gap-4 mb-2">
                    <Breadcrumbs items={breadcrumbs} />
                    <Link
                        href="/catalogo"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-jalmex-700 transition-colors"
                    >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">Volver al catálogo</span>
                    </Link>
                </div>

                {/* Sección Principal de Ficha de Producto */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 py-6">
                    {/* Columna Izquierda: Galería de Fotos */}
                    <div className="lg:col-span-6">
                        <ProductGallery
                            images={product.images}
                            productName={product.name}
                        />
                    </div>

                    {/* Columna Derecha: Información y Contacto Comercial */}
                    <div className="lg:col-span-6 flex flex-col items-start">
                        {/* Categoría y SKU */}
                        <div className="flex items-center gap-2 mb-2">
                            {product.category && (
                                <Link
                                    href={`/categorias/${product.category.slug}`}
                                    className="text-xs font-bold text-jalmex-700 uppercase tracking-wider hover:underline"
                                >
                                    {product.category.name}
                                </Link>
                            )}
                            <span className="text-slate-300">•</span>
                            <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200">
                                Cód. {product.sku}
                            </span>
                        </div>

                        {/* Nombre del Envase */}
                        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-snug mb-3">
                            {product.name}
                        </h1>

                        {/* Píldoras de Especificaciones Rápidas */}
                        <div className="flex flex-wrap gap-2 mb-4 text-xs font-semibold text-slate-700">
                            {product.material_type && (
                                <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-emerald-50 text-jalmex-800 border border-emerald-200/80">
                                    Material: {product.material_type}
                                </span>
                            )}
                            {product.capacity_volume && (
                                <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 border border-slate-200">
                                    Capacidad: {product.capacity_volume}
                                </span>
                            )}
                            {product.neck_finish && (
                                <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 border border-slate-200">
                                    Rosca: {product.neck_finish}
                                </span>
                            )}
                        </div>

                        {/* Descripción Breve */}
                        {product.short_description && (
                            <p className="text-sm text-slate-600 leading-relaxed mb-6">
                                {product.short_description}
                            </p>
                        )}

                        {/* Caja Principal de Cotización Comercial (WhatsApp First) */}
                        <div className="w-full bg-slate-50 border border-slate-200/90 rounded-2xl p-5 sm:p-6 mb-6 shadow-xs">
                            <div className="flex items-center justify-between mb-3">
                                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                                    Cotización Directa
                                </span>
                                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-100/70 px-2 py-0.5 rounded-full">
                                    <CheckCircle className="w-3 h-3" />
                                    Atención Inmediata
                                </span>
                            </div>

                            {/* Selector de Cantidad y Carrito de Cotización (Fase 6) */}
                            <div className="bg-white p-3.5 rounded-xl border border-slate-200 mb-4">
                                <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                                    <div className="flex items-center gap-3 w-full sm:w-auto">
                                        <span className="text-xs font-bold text-slate-700 whitespace-nowrap">
                                            Cantidad deseada:
                                        </span>
                                        <div className="flex items-center border border-slate-300 rounded-lg overflow-hidden bg-white">
                                            <button
                                                type="button"
                                                onClick={() => setDetailQty((prev) => Math.max(1, prev - 1))}
                                                className="p-2 text-slate-600 hover:bg-slate-100 transition-colors"
                                                aria-label="Disminuir cantidad"
                                            >
                                                <Minus className="w-3.5 h-3.5" />
                                            </button>
                                            <input
                                                type="number"
                                                min="1"
                                                max="99999"
                                                value={detailQty}
                                                onChange={(e) => setDetailQty(Math.max(1, Math.min(Math.floor(Number(e.target.value) || 1), 99999)))}
                                                className="w-16 py-1 text-center font-bold text-xs border-0 focus:ring-0 text-slate-900"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setDetailQty((prev) => Math.min(99999, prev + 1))}
                                                className="p-2 text-slate-600 hover:bg-slate-100 transition-colors"
                                                aria-label="Aumentar cantidad"
                                            >
                                                <Plus className="w-3.5 h-3.5" />
                                            </button>
                                        </div>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={handleAddToQuote}
                                        className={`w-full sm:w-auto flex-1 py-2.5 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all ${
                                            addedFeedback
                                                ? 'bg-emerald-600 text-white shadow-xs'
                                                : inCart
                                                ? 'bg-emerald-50 text-[#0D7A3E] border border-emerald-300 hover:bg-emerald-100'
                                                : 'bg-[#0D7A3E] hover:bg-emerald-800 text-white shadow-xs'
                                        }`}
                                    >
                                        {addedFeedback ? (
                                            <>
                                                <Check className="w-4 h-4 stroke-[2.5]" />
                                                <span>¡Agregado (+{detailQty})!</span>
                                            </>
                                        ) : inCart ? (
                                            <>
                                                <ClipboardList className="w-4 h-4 text-[#0D7A3E]" />
                                                <span>En cotización ({qtyInCart}) — Agregar +{detailQty}</span>
                                            </>
                                        ) : (
                                            <>
                                                <Plus className="w-4 h-4" />
                                                <span>Agregar a mi cotización</span>
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>

                            <p className="text-xs text-slate-600 mb-3 leading-relaxed">
                                O si lo prefieres, inicia una consulta directa e inmediata por WhatsApp:
                            </p>

                            <div className="flex flex-col sm:flex-row gap-3">
                                <WhatsAppButton
                                    phoneNumber={company_settings.whatsapp_number}
                                    productName={product.name}
                                    productSku={product.sku}
                                    context="detail"
                                    label="Consultar por WhatsApp"
                                    className="w-full sm:flex-1 py-3.5"
                                    alternativePhone={company_settings.phone_office}
                                />

                                {company_settings.phone_office && (
                                    <a
                                        href={`tel:${company_settings.phone_office.replace(/[^0-9]/g, '')}`}
                                        className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl border-2 border-slate-300 text-slate-700 hover:bg-slate-100 font-semibold text-xs tracking-wide transition-colors shrink-0"
                                    >
                                        <Phone className="w-4 h-4 text-slate-600" />
                                        <span>Llamar a Ventas</span>
                                    </a>
                                )}
                            </div>

                            <div className="flex items-center gap-2 mt-4 pt-4 border-t border-slate-200/60 text-[11px] text-slate-500">
                                <Truck className="w-3.5 h-3.5 text-jalmex-700" />
                                <span>Embarcamos a toda la República Mexicana por paquetería de tu elección.</span>
                            </div>
                        </div>

                        {/* Garantías y Beneficios Rápidos */}
                        <div className="grid grid-cols-2 gap-3 w-full text-xs text-slate-600">
                            <div className="flex items-start gap-2 p-2.5 rounded-xl bg-white border border-slate-100 shadow-xs">
                                <ShieldCheck className="w-4 h-4 text-jalmex-700 shrink-0 mt-0.5" />
                                <span>Resina virgen y certificada</span>
                            </div>
                            <div className="flex items-start gap-2 p-2.5 rounded-xl bg-white border border-slate-100 shadow-xs">
                                <HelpCircle className="w-4 h-4 text-jalmex-700 shrink-0 mt-0.5" />
                                <span>Asesoría en tapas y liners</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sección de Especificaciones Técnicas y Descripción Detallada */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-10 pt-8 border-t border-slate-200">
                    <div className="lg:col-span-7">
                        <div className="flex items-center gap-2 mb-4">
                            <FileText className="w-5 h-5 text-jalmex-700" />
                            <h2 className="text-lg font-bold text-slate-900">
                                Descripción y Usos Recomendados
                            </h2>
                        </div>
                        <div className="prose prose-sm text-slate-600 max-w-none leading-relaxed space-y-3">
                            <p>{product.description || product.short_description || 'Envase plástico de alta calidad fabricado bajo estándares industriales.'}</p>
                            <p className="text-xs text-slate-500 italic">
                                * Se recomienda al cliente realizar pruebas de compatibilidad química y de caída con su producto final previo a producciones a gran escala.
                            </p>
                        </div>
                    </div>

                    <div className="lg:col-span-5">
                        <ProductAttributes
                            attributes={product.attributes}
                            materialType={product.material_type}
                            capacityVolume={product.capacity_volume}
                            neckFinish={product.neck_finish}
                            sku={product.sku}
                        />
                    </div>
                </div>

                {/* Productos Relacionados */}
                {relatedProducts.length > 0 && (
                    <div className="mt-14 pt-10 border-t border-slate-200">
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">
                                    Envases Relacionados
                                </h3>
                                <p className="text-xs text-slate-500 mt-0.5">
                                    Otras opciones en la categoría {product.category?.name}
                                </p>
                            </div>
                            {product.category && (
                                <Link
                                    href={`/categorias/${product.category.slug}`}
                                    className="text-xs font-bold text-jalmex-700 hover:underline"
                                >
                                    Ver todos en {product.category.name} →
                                </Link>
                            )}
                        </div>

                        <ProductGrid
                            products={relatedProducts}
                            whatsappNumber={company_settings.whatsapp_number}
                        />
                    </div>
                )}
            </div>
        </PublicLayout>
    );
}
