import React from 'react';
import SkeletonBase from './SkeletonBase';
import TextSkeleton from './TextSkeleton';
import ProductGallerySkeleton from './ProductGallerySkeleton';

export interface ProductDetailSkeletonProps {
    className?: string;
}

/**
 * Skeleton que reproduce la vista detallada de un envase plástico (`/producto/{slug}`).
 */
export default function ProductDetailSkeleton({ className = '' }: ProductDetailSkeletonProps) {
    return (
        <div
            role="status"
            aria-busy="true"
            aria-label="Cargando especificaciones del envase"
            className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 ${className}`}
        >
            <span className="sr-only">Cargando ficha técnica del envase plástico...</span>

            {/* Migas de Pan Skeleton */}
            <div className="flex items-center gap-2 mb-4">
                <SkeletonBase className="w-16 h-3" rounded="rounded-sm" />
                <span className="text-slate-300">/</span>
                <SkeletonBase className="w-24 h-3" rounded="rounded-sm" />
                <span className="text-slate-300">/</span>
                <SkeletonBase className="w-32 h-3" rounded="rounded-sm" />
            </div>

            {/* Ficha Principal de 2 Columnas */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 py-4">
                {/* Columna Izquierda: Galería */}
                <div className="lg:col-span-6">
                    <ProductGallerySkeleton />
                </div>

                {/* Columna Derecha: Información y Acciones */}
                <div className="lg:col-span-6 flex flex-col items-start space-y-4">
                    {/* Categoría y SKU */}
                    <div className="flex items-center gap-2">
                        <SkeletonBase className="w-24 h-4" rounded="rounded" />
                        <span className="text-slate-300">•</span>
                        <SkeletonBase className="w-28 h-5" rounded="rounded-md" />
                    </div>

                    {/* Título */}
                    <div className="w-full space-y-2">
                        <SkeletonBase className="w-4/5 h-7 sm:h-8" rounded="rounded-lg" />
                        <SkeletonBase className="w-2/3 h-7 sm:h-8" rounded="rounded-lg" />
                    </div>

                    {/* Píldoras Rápidas */}
                    <div className="flex items-center gap-2 flex-wrap pt-1">
                        <SkeletonBase className="w-24 h-7" rounded="rounded-lg" />
                        <SkeletonBase className="w-28 h-7" rounded="rounded-lg" />
                        <SkeletonBase className="w-20 h-7" rounded="rounded-lg" />
                    </div>

                    {/* Descripción */}
                    <div className="w-full pt-2">
                        <TextSkeleton lines={3} lineHeight="h-3.5" lastLineWidth="55%" />
                    </div>

                    {/* Tabla de Atributos Técnicos */}
                    <div className="w-full rounded-2xl border border-slate-200 p-4 space-y-3 bg-white">
                        <SkeletonBase className="w-36 h-4 mb-2" rounded="rounded" />
                        <div className="grid grid-cols-2 gap-2.5">
                            {Array.from({ length: 6 }).map((_, idx) => (
                                <div key={idx} className="flex justify-between p-2 rounded-lg bg-slate-50">
                                    <SkeletonBase className="w-16 h-3" rounded="rounded-sm" />
                                    <SkeletonBase className="w-20 h-3" rounded="rounded-sm" />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Selector de Cantidades y Botones de Cotización */}
                    <div className="w-full pt-2 space-y-3">
                        <div className="flex items-center gap-3">
                            <SkeletonBase className="w-32 h-12" rounded="rounded-xl" />
                            <SkeletonBase className="flex-1 h-12" rounded="rounded-xl" />
                        </div>
                        <SkeletonBase className="w-full h-12" rounded="rounded-xl" />
                    </div>
                </div>
            </div>
        </div>
    );
}
