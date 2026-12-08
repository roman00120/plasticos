import React, { useState } from 'react';
import { ProductImage } from '@/types';
import { Package, ZoomIn } from 'lucide-react';
import { ProgressiveImage } from '@/Components/Public/Skeleton';

interface ProductGalleryProps {
    images?: ProductImage[];
    productName: string;
    className?: string;
}

export default function ProductGallery({ images = [], productName, className = '' }: ProductGalleryProps) {
    const [selectedIndex, setSelectedIndex] = useState<number>(0);

    const activeImage = images.length > 0 ? images[selectedIndex] : null;
    const activeUrl = activeImage ? `/storage/${activeImage.image_path}?v=20261208` : null;

    return (
        <div className={`flex flex-col gap-4 ${className}`}>
            {/* Imagen Principal en Grande */}
            <div className="relative aspect-square w-full max-h-[480px] bg-white border border-slate-200/90 rounded-3xl p-4 sm:p-6 flex items-center justify-center overflow-hidden shadow-xs">
                {activeUrl ? (
                    <ProgressiveImage
                        src={activeUrl}
                        alt={`${productName} - Vista ${selectedIndex + 1}`}
                        containerClassName="w-full h-full"
                        skeletonRounded="rounded-2xl"
                        className="w-full h-full object-contain transition-transform duration-300 hover:scale-105"
                    />
                ) : (
                    <div className="flex flex-col items-center justify-center text-slate-300">
                        <Package className="w-20 h-20 stroke-[1.2]" />
                        <span className="text-xs font-medium text-slate-400 mt-2">Fotografía no disponible</span>
                    </div>
                )}

                {activeUrl && (
                    <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-xs p-1.5 rounded-lg text-slate-500 shadow-xs pointer-events-none">
                        <ZoomIn className="w-4 h-4" />
                    </div>
                )}
            </div>

            {/* Miniaturas de Galería */}
            {images.length > 1 && (
                <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-thin">
                    {images.map((img, idx) => {
                        const isSelected = idx === selectedIndex;
                        const thumbUrl = `/storage/${img.image_path}?v=20261208`;
                        return (
                            <button
                                key={img.id || idx}
                                type="button"
                                onClick={() => setSelectedIndex(idx)}
                                className={`relative w-20 h-20 rounded-xl bg-slate-50 border-2 overflow-hidden shrink-0 p-1.5 transition-all ${
                                    isSelected
                                        ? 'border-jalmex-700 shadow-sm scale-102 ring-2 ring-emerald-500/20'
                                        : 'border-slate-200 hover:border-slate-300 opacity-70 hover:opacity-100'
                                }`}
                                title={`Ver fotografía ${idx + 1}`}
                            >
                                <ProgressiveImage
                                    src={thumbUrl}
                                    alt={`${productName} miniatura ${idx + 1}`}
                                    containerClassName="w-full h-full"
                                    skeletonRounded="rounded-md"
                                    className="object-contain w-full h-full"
                                />
                            </button>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
