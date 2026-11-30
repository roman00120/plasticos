import React from 'react';
import SkeletonBase from './SkeletonBase';

export interface ProductGallerySkeletonProps {
    className?: string;
}

/**
 * Skeleton que reproduce la galería de fotografías de un envase plástico:
 * Fotografía principal en grande y tira de miniaturas.
 */
export default function ProductGallerySkeleton({ className = '' }: ProductGallerySkeletonProps) {
    return (
        <div aria-hidden="true" className={`flex flex-col gap-4 ${className}`}>
            {/* Fotografía Principal */}
            <div className="relative aspect-square w-full bg-slate-50 border border-slate-200/90 rounded-3xl p-6 sm:p-10 flex items-center justify-center">
                <SkeletonBase className="w-full h-full" rounded="rounded-2xl" />
            </div>

            {/* Tira de Miniaturas */}
            <div className="flex items-center gap-3 overflow-hidden pb-2">
                {Array.from({ length: 4 }).map((_, idx) => (
                    <div
                        key={idx}
                        className="w-20 h-20 rounded-xl bg-slate-50 border border-slate-200 p-1.5 shrink-0"
                    >
                        <SkeletonBase className="w-full h-full" rounded="rounded-lg" />
                    </div>
                ))}
            </div>
        </div>
    );
}
