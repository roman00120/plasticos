import React from 'react';
import ProductCardSkeleton from './ProductCardSkeleton';

export interface ProductGridSkeletonProps {
    count?: number;
    className?: string;
}

/**
 * Cuadrícula de Skeleton para listados de productos y resultados de búsqueda.
 */
export default function ProductGridSkeleton({
    count = 6,
    className = 'grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5',
}: ProductGridSkeletonProps) {
    return (
        <div
            role="status"
            aria-busy="true"
            aria-label="Cargando productos del catálogo"
            className={className}
        >
            <span className="sr-only">Cargando envases plásticos del catálogo...</span>
            {Array.from({ length: count }).map((_, idx) => (
                <ProductCardSkeleton key={idx} />
            ))}
        </div>
    );
}
