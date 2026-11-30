import React from 'react';
import SkeletonBase from './SkeletonBase';
import TextSkeleton from './TextSkeleton';

export interface ProductCardSkeletonProps {
    className?: string;
}

/**
 * Skeleton que reproduce fielmente las dimensiones, bordes y padding
 * de una tarjeta de producto de Plásticos JalMex.
 */
export default function ProductCardSkeleton({ className = '' }: ProductCardSkeletonProps) {
    return (
        <div
            aria-hidden="true"
            className={`bg-white rounded-xl border border-slate-200 p-3 sm:p-3.5 flex flex-col justify-between relative ${className}`}
        >
            {/* Marcador de Favorito Superior Derecho */}
            <div className="absolute top-3 right-3 z-10">
                <SkeletonBase className="w-5 h-5" rounded="rounded-full" />
            </div>

            {/* Marcador de Fotografía Cuadrada Centrada */}
            <div className="w-full aspect-square flex items-center justify-center p-3 mb-2">
                <SkeletonBase className="w-full h-full max-h-36 sm:max-h-40" rounded="rounded-xl" />
            </div>

            {/* Contenido Textual y Especificaciones */}
            <div className="flex flex-col flex-1 justify-between">
                <div>
                    {/* Título de 2 líneas */}
                    <TextSkeleton lines={2} lineHeight="h-3.5" lastLineWidth="65%" spacing="space-y-1.5" />

                    {/* Código SKU */}
                    <div className="mt-2.5">
                        <SkeletonBase className="w-20 h-3" rounded="rounded-sm" />
                    </div>

                    {/* Píldoras de Especificaciones Técnicas */}
                    <div className="mt-3 flex items-center gap-1.5">
                        <SkeletonBase className="w-12 h-4" rounded="rounded" />
                        <SkeletonBase className="w-14 h-4" rounded="rounded" />
                    </div>
                </div>

                {/* Marcador de Botones de Acción Comercial */}
                <div className="mt-4 space-y-1.5">
                    {/* Botón Agregar a Cotización */}
                    <SkeletonBase className="w-full h-8" rounded="rounded-lg" />
                    {/* Botón Consulta WhatsApp */}
                    <SkeletonBase className="w-full h-8" rounded="rounded-lg" />
                </div>
            </div>
        </div>
    );
}
