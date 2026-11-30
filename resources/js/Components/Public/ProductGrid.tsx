import React from 'react';
import { Product } from '@/types';
import ProductCard from './ProductCard';
import { PackageSearch } from 'lucide-react';
import { Link } from '@inertiajs/react';
import { ProductGridSkeleton } from './Skeleton';

interface ProductGridProps {
    products: Product[];
    whatsappNumber: string;
    emptyTitle?: string;
    emptyMessage?: string;
    className?: string;
    isLoading?: boolean;
    skeletonCount?: number;
}

export default function ProductGrid({
    products,
    whatsappNumber,
    emptyTitle = 'No se encontraron envases',
    emptyMessage = 'No hay productos que coincidan con los criterios de búsqueda o filtros seleccionados.',
    className = '',
    isLoading = false,
    skeletonCount = 6,
}: ProductGridProps) {
    const gridClasses = className || 'grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5';

    if (isLoading) {
        return <ProductGridSkeleton count={skeletonCount} className={gridClasses} />;
    }

    if (!products || products.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-16 px-4 bg-white rounded-2xl border border-dashed border-slate-300 text-center">
                <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 mb-4">
                    <PackageSearch className="w-8 h-8" />
                </div>
                <h3 className="text-base font-bold text-slate-800 mb-1">{emptyTitle}</h3>
                <p className="text-xs text-slate-500 max-w-md mb-6">{emptyMessage}</p>
                <Link
                    href="/catalogo"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-jalmex-700 text-white font-semibold text-xs hover:bg-jalmex-800 transition-colors shadow-sm"
                >
                    Ver Todo el Catálogo
                </Link>
            </div>
        );
    }

    return (
        <div className={gridClasses}>
            {products.map((product) => (
                <ProductCard
                    key={product.id}
                    product={product}
                    whatsappNumber={whatsappNumber}
                />
            ))}
        </div>
    );
}
