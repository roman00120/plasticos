import React from 'react';
import SkeletonBase from './SkeletonBase';

export interface HeroSkeletonProps {
    className?: string;
}

/**
 * Skeleton que reproduce la estructura y proporciones del Hero Banner principal.
 */
export default function HeroSkeleton({ className = '' }: HeroSkeletonProps) {
    return (
        <div
            aria-hidden="true"
            className={`w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 ${className}`}
        >
            <div className="relative rounded-3xl bg-slate-100 border border-slate-200 overflow-hidden p-6 sm:p-10 md:p-12 min-h-[300px] sm:min-h-[360px] md:min-h-[400px] flex flex-col justify-center">
                <div className="max-w-xl space-y-4">
                    {/* Badge */}
                    <SkeletonBase className="w-40 h-6" rounded="rounded-full" />
                    {/* Título Principal */}
                    <div className="space-y-2">
                        <SkeletonBase className="w-full sm:w-4/5 h-8 sm:h-10" rounded="rounded-xl" />
                        <SkeletonBase className="w-3/4 sm:w-2/3 h-8 sm:h-10" rounded="rounded-xl" />
                    </div>
                    {/* Subtítulo */}
                    <SkeletonBase className="w-full sm:w-5/6 h-4" rounded="rounded-md" />
                    {/* Botones de Acción */}
                    <div className="flex items-center gap-3 pt-3">
                        <SkeletonBase className="w-36 h-11" rounded="rounded-xl" />
                        <SkeletonBase className="w-40 h-11" rounded="rounded-xl" />
                    </div>
                </div>
            </div>
        </div>
    );
}
