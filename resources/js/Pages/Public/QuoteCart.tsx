import React, { useEffect, useState, useMemo } from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import { PageProps, QuoteCartProduct, SEOData } from '@/types';
import PublicLayout from '@/Layouts/PublicLayout';
import { useQuoteCart } from '@/hooks/useQuoteCart';
import {
    ClipboardList,
    Trash2,
    Plus,
    Minus,
    MessageCircle,
    ArrowRight,
    ShoppingBag,
    ShieldCheck,
    Truck,
    AlertCircle,
    CheckCircle2,
    RefreshCw,
} from 'lucide-react';
import axios from 'axios';
import { QuoteCartSkeleton, ProgressiveImage } from '@/Components/Public/Skeleton';

interface QuoteCartPageProps {
    seo?: SEOData;
    purchases_phone?: string;
    purchases_clean_phone?: string | null;
    is_configured?: boolean;
}

export default function QuoteCart({
    seo,
    purchases_phone,
    purchases_clean_phone,
    is_configured,
}: QuoteCartPageProps) {
    const { company_settings } = usePage<PageProps>().props;
    const {
        items,
        updateQuantity,
        incrementQuantity,
        decrementQuantity,
        removeItem,
        clearCart,
        totalItems,
        totalPieces,
    } = useQuoteCart();

    const [verifiedProducts, setVerifiedProducts] = useState<QuoteCartProduct[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [confirmClearOpen, setConfirmClearOpen] = useState<boolean>(false);
    const [serverWhatsappUrl, setServerWhatsappUrl] = useState<string | null>(null);
    const [rawServerMessage, setRawServerMessage] = useState<string>('');

    // Sincronizar y validar con el servidor
    useEffect(() => {
        let isMounted = true;

        if (items.length === 0) {
            setVerifiedProducts([]);
            setServerWhatsappUrl(null);
            setLoading(false);
            return;
        }

        setLoading(true);

        axios
            .post('/cotizacion/validate', { items })
            .then((response) => {
                if (!isMounted) return;
                const data = response.data;
                setVerifiedProducts(data.products || []);
                setServerWhatsappUrl(data.whatsapp_url || null);
                setRawServerMessage(data.message || '');

                // Si algún producto ya no existe en la BD o pasó a borrador, limpiar de localStorage
                const validIds = new Set((data.products || []).map((p: any) => p.id));
                const filtered = items.filter((it) => validIds.has(it.productId));
                if (filtered.length !== items.length) {
                    // Hay productos obsoletos removidos por el servidor
                    // useQuoteCart sincronizará automáticamente si guardamos
                    window.localStorage.setItem(
                        'jalmex_quote_cart_v1',
                        JSON.stringify({ items: filtered })
                    );
                }
            })
            .catch((err) => {
                console.error('Error al validar productos de la cotización:', err);
            })
            .finally(() => {
                if (isMounted) setLoading(false);
            });

        return () => {
            isMounted = false;
        };
    }, [items]);

    // Combinar los datos de verifiedProducts con las cantidades actuales
    const productsWithQuantities = useMemo(() => {
        return verifiedProducts.map((p) => {
            const found = items.find((i) => i.productId === p.id);
            return {
                ...p,
                quantity: found ? found.quantity : p.quantity,
            };
        });
    }, [verifiedProducts, items]);

    const activePhone =
        purchases_phone || company_settings.whatsapp_purchases_number || company_settings.whatsapp_number;
    const activeIsConfigured =
        is_configured ?? (company_settings.whatsapp_purchases_is_configured || company_settings.whatsapp_is_configured);

    const handleClearConfirmed = () => {
        clearCart();
        setConfirmClearOpen(false);
        setVerifiedProducts([]);
        setServerWhatsappUrl(null);
    };

    return (
        <PublicLayout seo={seo}>
            <Head title="Mi Cotización — Plásticos JalMex" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
                {/* Encabezado de la Página */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-8 border-b border-slate-200 gap-4">
                    <div>
                        <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">
                            <ClipboardList className="w-4 h-4 text-[#0D7A3E]" />
                            <span>Solicitud Comercial</span>
                        </div>
                        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                            Mi Lista de Cotización
                        </h1>
                        <p className="text-xs sm:text-sm text-slate-600 mt-1">
                            Revisa tu selección de envases y solicita precios por volumen en un solo mensaje de WhatsApp.
                        </p>
                    </div>

                    {totalItems > 0 && (
                        <div className="flex items-center gap-3">
                            <button
                                type="button"
                                onClick={() => setConfirmClearOpen(true)}
                                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors border border-transparent hover:border-red-200"
                            >
                                <Trash2 className="w-3.5 h-3.5" />
                                <span>Vaciar lista</span>
                            </button>
                            <Link
                                href="/catalogo"
                                className="inline-flex items-center gap-1.5 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-lg transition-colors"
                            >
                                <ShoppingBag className="w-3.5 h-3.5" />
                                <span>Agregar más envases</span>
                            </Link>
                        </div>
                    )}
                </div>

                {/* Modal / Confirmación de Vaciar Carrito */}
                {confirmClearOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
                        <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 text-center">
                            <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto mb-4">
                                <Trash2 className="w-6 h-6" />
                            </div>
                            <h3 className="text-base font-black text-slate-900 mb-2">
                                ¿Vaciar tu lista de cotización?
                            </h3>
                            <p className="text-xs text-slate-600 mb-6 leading-relaxed">
                                Se eliminarán los <strong>{totalItems} productos</strong> seleccionados ({totalPieces} piezas en total). Esta acción no se puede deshacer.
                            </p>
                            <div className="flex items-center justify-center gap-3">
                                <button
                                    type="button"
                                    onClick={() => setConfirmClearOpen(false)}
                                    className="px-4 py-2 rounded-xl border border-slate-200 font-bold text-xs text-slate-700 hover:bg-slate-100 transition-colors"
                                >
                                    Cancelar
                                </button>
                                <button
                                    type="button"
                                    onClick={handleClearConfirmed}
                                    className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-xs transition-colors"
                                >
                                    Sí, vaciar lista
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Contenido Principal: Estado Vacío vs Skeleton vs Listado */}
                {totalItems === 0 ? (
                    /* Estado Vacío Atractivo */
                    <div className="py-16 sm:py-24 px-4 bg-slate-50/70 rounded-3xl border border-dashed border-slate-300 text-center max-w-2xl mx-auto my-8">
                        <div className="w-20 h-20 rounded-2xl bg-white shadow-xs border border-slate-200 text-slate-400 flex items-center justify-center mx-auto mb-5">
                            <ClipboardList className="w-10 h-10 stroke-[1.4]" />
                        </div>
                        <h2 className="text-xl font-black text-slate-900 mb-2">
                            Aún no tienes productos en tu cotización
                        </h2>
                        <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto mb-8 leading-relaxed">
                            Explora nuestro catálogo para agregar botellas, tapas, bombas dosificadoras, goteros o tarros cosméticos con sus cantidades estimadas.
                        </p>
                        <Link
                            href="/catalogo"
                            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#0D7A3E] hover:bg-emerald-800 text-white font-bold text-xs sm:text-sm shadow-md transition-colors"
                        >
                            <span>Explorar catálogo digital</span>
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                ) : loading ? (
                    /* Skeleton Screen Shimmer mientras valida productos con el servidor */
                    <QuoteCartSkeleton />
                ) : (
                    /* Cuadrícula de 2 Columnas: Lista de Productos + Resumen Comercial */
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        {/* Columna Izquierda: Elementos del Carrito (8 columnas) */}
                        <div className="lg:col-span-8 space-y-4">
                            {productsWithQuantities.map((product) => (
                                    <div
                                        key={product.id}
                                        className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-4 sm:gap-6 shadow-xs hover:border-slate-300 transition-all"
                                    >
                                        {/* Fotografía del Producto */}
                                        <Link
                                            href={`/producto/${product.slug}`}
                                            className="w-20 h-20 sm:w-24 sm:h-24 shrink-0 bg-slate-50 rounded-xl flex items-center justify-center p-2 border border-slate-100 hover:scale-102 transition-transform"
                                        >
                                            <ProgressiveImage
                                                src={product.image_url || `/images/products/${product.sku}.jpg`}
                                                alt={product.name}
                                                fallbackSrc={`/images/products/${product.sku}.jpg`}
                                                containerClassName="w-full h-full"
                                                skeletonRounded="rounded-lg"
                                                className="max-h-full max-w-full object-contain"
                                                loading="lazy"
                                            />
                                        </Link>

                                        {/* Información y Especificaciones */}
                                        <div className="flex-1 text-center sm:text-left min-w-0">
                                            <Link
                                                href={`/producto/${product.slug}`}
                                                className="font-bold text-sm sm:text-base text-slate-900 hover:text-[#0D7A3E] transition-colors line-clamp-2 block"
                                            >
                                                {product.name}
                                            </Link>
                                            <p className="text-xs text-slate-500 font-mono mt-0.5 font-medium">
                                                Cód. {product.sku}
                                            </p>

                                            <div className="flex items-center justify-center sm:justify-start gap-1.5 mt-2 flex-wrap">
                                                {product.material_type && (
                                                    <span className="text-[10px] font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
                                                        {product.material_type}
                                                    </span>
                                                )}
                                                {product.neck_finish && (
                                                    <span className="text-[10px] font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded">
                                                        Boca {product.neck_finish}
                                                    </span>
                                                )}
                                                {product.capacity_volume && (
                                                    <span className="text-[10px] font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
                                                        {product.capacity_volume}
                                                    </span>
                                                )}
                                            </div>
                                        </div>

                                        {/* Controles de Cantidad */}
                                        <div className="flex items-center gap-3 shrink-0">
                                            <div className="flex items-center border border-slate-300 rounded-xl bg-white overflow-hidden shadow-2xs">
                                                <button
                                                    type="button"
                                                    onClick={() => decrementQuantity(product.id)}
                                                    disabled={product.quantity <= 1}
                                                    className="p-2 sm:p-2.5 text-slate-600 hover:bg-slate-100 disabled:opacity-30 disabled:hover:bg-white transition-colors"
                                                    aria-label="Disminuir cantidad"
                                                >
                                                    <Minus className="w-3.5 h-3.5" />
                                                </button>
                                                <input
                                                    type="number"
                                                    min="1"
                                                    max="99999"
                                                    value={product.quantity}
                                                    onChange={(e) => {
                                                        const val = Math.max(
                                                            1,
                                                            Math.min(
                                                                Math.floor(Number(e.target.value) || 1),
                                                                99999
                                                            )
                                                        );
                                                        updateQuantity(product.id, val);
                                                    }}
                                                    className="w-16 sm:w-20 py-1.5 text-center font-bold text-xs sm:text-sm border-0 focus:ring-0 text-slate-900 font-mono"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => incrementQuantity(product.id)}
                                                    className="p-2 sm:p-2.5 text-slate-600 hover:bg-slate-100 transition-colors"
                                                    aria-label="Aumentar cantidad"
                                                >
                                                    <Plus className="w-3.5 h-3.5" />
                                                </button>
                                            </div>

                                            {/* Botón Eliminar */}
                                            <button
                                                type="button"
                                                onClick={() => removeItem(product.id)}
                                                className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                                                title="Eliminar de mi cotización"
                                                aria-label="Eliminar producto"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                        </div>

                        {/* Columna Derecha: Resumen de Selección y WhatsApp (4 columnas) */}
                        <div className="lg:col-span-4 sticky top-24">
                            <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-6">
                                <div className="border-b border-slate-100 pb-4">
                                    <h2 className="text-base font-black text-slate-900 tracking-tight">
                                        Resumen de Selección
                                    </h2>
                                    <p className="text-[11px] text-slate-500 mt-0.5">
                                        Se enviará el detalle completo al WhatsApp de cotizaciones
                                    </p>
                                </div>

                                {/* Contadores Oficiales (Sin Precios Públicos) */}
                                <div className="space-y-3 text-xs">
                                    <div className="flex items-center justify-between text-slate-600">
                                        <span>Productos diferentes:</span>
                                        <span className="font-bold text-slate-900 text-sm">
                                            {totalItems} {totalItems === 1 ? 'modelo' : 'modelos'}
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between text-slate-600">
                                        <span>Total de piezas solicitadas:</span>
                                        <span className="font-black text-[#0D7A3E] text-base">
                                            {totalPieces.toLocaleString()} piezas
                                        </span>
                                    </div>
                                    <div className="p-3 rounded-xl bg-slate-50 text-[11px] text-slate-500 leading-relaxed border border-slate-100">
                                        💡 <strong>Venta por mayoreo y medio mayoreo:</strong> Nuestro equipo comercial calculará los mejores precios por escala de volumen al recibir tu solicitud.
                                    </div>
                                </div>

                                {/* Botón Principal: Cotizar por WhatsApp */}
                                {activeIsConfigured && serverWhatsappUrl ? (
                                    <a
                                        href={serverWhatsappUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-full py-4 px-4 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-sm tracking-wide flex items-center justify-center gap-2.5 shadow-md hover:shadow-lg transition-all"
                                    >
                                        <MessageCircle className="w-5 h-5 fill-white stroke-none" />
                                        <span>Cotizar por WhatsApp</span>
                                    </a>
                                ) : (
                                    <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs">
                                        <div className="flex items-start gap-2">
                                            <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                                            <div>
                                                <p className="font-bold">Canal de Compras en configuración</p>
                                                <p className="text-[11px] mt-0.5">
                                                    El número de WhatsApp de compras aún no ha sido configurado. Puedes comunicarte directamente al teléfono de oficina {company_settings.phone_office || ''}.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Vista Previa del Mensaje que se enviará */}
                                {rawServerMessage && (
                                    <div className="pt-4 border-t border-slate-100">
                                        <details className="text-[11px] text-slate-500 group">
                                            <summary className="font-bold cursor-pointer hover:text-slate-800 select-none flex items-center justify-between">
                                                <span>Ver mensaje preparado</span>
                                                <span className="text-[10px] text-slate-400 group-open:rotate-180 transition-transform">▼</span>
                                            </summary>
                                            <pre className="mt-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 text-[10px] font-mono whitespace-pre-wrap max-h-48 overflow-y-auto leading-relaxed">
                                                {rawServerMessage}
                                            </pre>
                                        </details>
                                    </div>
                                )}

                                {/* Beneficios de Cotizar */}
                                <div className="space-y-2 pt-2 border-t border-slate-100 text-[11px] text-slate-500">
                                    <div className="flex items-center gap-2">
                                        <ShieldCheck className="w-3.5 h-3.5 text-[#0D7A3E]" />
                                        <span>Respuesta técnica y comercial en minutos</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Truck className="w-3.5 h-3.5 text-[#0D7A3E]" />
                                        <span>Envíos a toda la República Mexicana</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </PublicLayout>
    );
}
