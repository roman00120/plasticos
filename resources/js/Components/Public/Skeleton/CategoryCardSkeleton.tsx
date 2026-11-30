import React from 'react';
import SkeletonBase from './SkeletonBase';

export interface CategoryCardSkeletonProps {
    className?: string;
}

/**
 * Skeleton que reproduce las dimensiones de una tarjeta de categoría
 * de la tira principal de Plásticos JalMex.
 */
export default function CategoryCardSkeleton({ className = '' }: CategoryCardSkeletonProps) {
    return (
        <div
            aria-hidden="true"
            className={`flex flex-col items-center justify-between p-2.5 sm:p-3 rounded-xl border border-slate-200 bg-white text-center ${className}`}
        >
            {/* Marcador de Fotografía de Categoría */}
            <div className="w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center p-1 mb-1.5">
                <SkeletonBase className="w-full h-full" rounded="rounded-lg" />
            </div>

            {/* Marcador de Nombre de la Categoría */}
            <SkeletonBase className="w-14 sm:w-16 h-3 mt-1" rounded="rounded-sm" />
        </div>
    );
}
