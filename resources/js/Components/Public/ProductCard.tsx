import React, { useState } from 'react';
import { Link } from '@inertiajs/react';
import { Product } from '@/types';
import { Heart, MessageCircle, Plus, Check } from 'lucide-react';
import { generateWhatsAppUrl, buildProductDetailMessage } from '@/utils/whatsapp';
import { useQuoteCart } from '@/hooks/useQuoteCart';
import { ProgressiveImage } from '@/Components/Public/Skeleton';

interface ProductCardProps {
    product: Product;
    whatsappNumber: string;
    className?: string;
}

export default function ProductCard({ product, whatsappNumber, className = '' }: ProductCardProps) {
    const { addItem, isInCart, getItemQuantity } = useQuoteCart();
    const [addedFeedback, setAddedFeedback] = useState(false);

    // Priorizar la imagen real almacenada en /storage/ para evitar 404s innecesarios
    const primaryStorageUrl = product.primary_image
        ? `/storage/${product.primary_image.image_path}`
        : null;
    const legacyImageUrl = `/images/products/${product.sku}.jpg`;
    const imageUrl = primaryStorageUrl || legacyImageUrl;
    const fallbackUrl = primaryStorageUrl ? legacyImageUrl : undefined;

    // Enlace directo a WhatsApp con plantilla de consulta de producto
    const inquiryMessage = buildProductDetailMessage(product.name, product.sku);
    const whatsappUrl = generateWhatsAppUrl(whatsappNumber, inquiryMessage);

    const inCart = isInCart(product.id);
    const qtyInCart = getItemQuantity(product.id);

    const handleAddToCart = () => {
        addItem(product.id, 1);
        setAddedFeedback(true);
        setTimeout(() => setAddedFeedback(false), 2000);
    };

    return (
        <div
            className={`group bg-white rounded-xl border border-slate-200 p-3 sm:p-3.5 flex flex-col justify-between hover:shadow-md transition-all duration-200 relative ${className}`}
        >
            {/* Icono de Favorito Superior Derecho (Fiel a la Referencia Visual) */}
            <button
                type="button"
                className="absolute top-3 right-3 p-1 rounded-full text-slate-300 hover:text-red-500 hover:bg-slate-50 transition-colors z-10"
                aria-label="Agregar a favoritos"
            >
                <Heart className="w-4 h-4 stroke-[1.8]" />
            </button>

            {/* Contenedor de Fotografía Centrada */}
            <Link
                href={`/producto/${product.slug}`}
                className="w-full aspect-square flex items-center justify-center p-3 mb-2 bg-transparent group-hover:scale-102 transition-transform duration-200"
                title={`Ver detalles de ${product.name}`}
            >
                <ProgressiveImage
                    src={imageUrl}
                    alt={product.name}
                    loading="lazy"
                    fallbackSrc={fallbackUrl}
                    containerClassName="w-full h-full"
                    skeletonRounded="rounded-xl"
                    className="object-contain max-h-36 sm:max-h-40 max-w-full drop-shadow-xs"
                />
            </Link>

            {/* Información del Producto */}
            <div className="flex flex-col flex-1 justify-between">
                <div>
                    {/* Título de 2 líneas */}
                    <Link
                        href={`/producto/${product.slug}`}
                        className="font-bold text-slate-900 text-xs sm:text-[13px] leading-snug line-clamp-2 hover:text-[#0D7A3E] transition-colors block"
                    >
                        {product.name}
                    </Link>

                    {/* Código SKU */}
                    <p className="text-[11px] text-slate-500 mt-0.5 font-medium">
                        Cód. {product.sku}
                    </p>

                    {/* Especificaciones técnicas discretas */}
                    <div className="mt-2 flex items-center gap-1.5 flex-wrap">
                        {product.material_type && (
                            <span className="text-[10px] font-semibold text-slate-600 bg-slate-100 px-1.5 py-0.5 rounded">
                                {product.material_type}
                            </span>
                        )}
                        {product.neck_finish && (
                            <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
                                {product.neck_finish}
                            </span>
                        )}
                    </div>
                </div>

                {/* Acciones de Cotización (Individual y Múltiple) */}
                <div className="mt-3.5 space-y-1.5">
                    {/* Botón: Agregar a cotización múltiple */}
                    <button
                        type="button"
                        onClick={handleAddToCart}
                        className={`w-full py-2 px-2 rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 transition-all duration-200 border ${
                            addedFeedback
                                ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                                : inCart
                                ? 'bg-emerald-50 text-[#0D7A3E] border-emerald-300 hover:bg-emerald-100'
                                : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100 hover:border-slate-300'
                        }`}
                        title={inCart ? `Ya tienes ${qtyInCart} en tu cotización. Clic para sumar 1.` : 'Agregar a mi cotización'}
                    >
                        {addedFeedback ? (
                            <>
                                <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                                <span>¡Agregado (+1)!</span>
                            </>
                        ) : inCart ? (
                            <>
                                <Check className="w-3.5 h-3.5 stroke-[2.5] text-[#0D7A3E]" />
                                <span>En cotización ({qtyInCart}) +</span>
                            </>
                        ) : (
                            <>
                                <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                                <span>Agregar a cotización</span>
                            </>
                        )}
                    </button>

                    {/* Botón Rojo Corporativo: 'Consultar por WhatsApp' directo */}
                    <a
                        href={whatsappUrl || 'https://wa.me/523300000000'}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-2 px-2 bg-[#D32F2F] hover:bg-red-700 active:bg-red-800 text-white rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 shadow-xs transition-colors"
                        title="Cotización directa e inmediata de este envase"
                    >
                        <MessageCircle className="w-3.5 h-3.5 fill-white stroke-none shrink-0" />
                        <span className="truncate">Cotizar directo</span>
                    </a>
                </div>
            </div>
        </div>
    );
}
