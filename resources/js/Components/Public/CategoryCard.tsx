import React from 'react';
import { Link } from '@inertiajs/react';
import { Category } from '@/types';
import { Layers } from 'lucide-react';
import { ProgressiveImage } from '@/Components/Public/Skeleton';

interface CategoryCardProps {
    category: Category;
    isActive?: boolean;
    className?: string;
}

export default function CategoryCard({ category, isActive = false, className = '' }: CategoryCardProps) {
    // Priorizar la imagen oficial almacenada en /storage/categories/ y fallback a /images/categories/
    const storageUrl = category.image_path ? `/storage/${category.image_path}` : null;
    const legacyUrl = `/images/categories/${category.slug}.jpg`;
    const imageUrl = storageUrl || legacyUrl;
    const fallbackUrl = storageUrl ? legacyUrl : undefined;

    return (
        <Link
            href={`/categorias/${category.slug}`}
            className={`group flex flex-col items-center justify-between p-2.5 sm:p-3 rounded-xl border transition-all duration-200 text-center select-none ${
                isActive
                    ? 'bg-[#EAF7EE] border-[#A3D9B5] text-[#0D7A3E] shadow-xs'
                    : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-sm text-slate-800'
            } ${className}`}
        >
            {/* Contenedor de Fotografía de Categoría */}
            <div className="w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center p-1 mb-1.5 transition-transform duration-200 group-hover:scale-105">
                <ProgressiveImage
                    src={imageUrl}
                    alt={category.name}
                    loading="lazy"
                    fallbackSrc={fallbackUrl}
                    containerClassName="w-full h-full"
                    skeletonRounded="rounded-lg"
                    className="object-contain max-h-full max-w-full drop-shadow-xs"
                />
            </div>

            {/* Nombre de la Categoría */}
            <span
                className={`font-bold text-[11px] sm:text-xs leading-tight line-clamp-2 transition-colors ${
                    isActive ? 'text-[#0D7A3E]' : 'text-slate-800 group-hover:text-[#0D7A3E]'
                }`}
            >
                {category.name}
            </span>
        </Link>
    );
}
