import React, { useState } from 'react';
import SkeletonBase from './SkeletonBase';
import { Package } from 'lucide-react';

export interface ProgressiveImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
    fallbackSrc?: string;
    containerClassName?: string;
    skeletonRounded?: string;
    showFallbackIconOnError?: boolean;
}

/**
 * Imagen con carga progresiva y Skeleton Shimmer integrado.
 * Muestra una silueta Shimmer suave mientras se descarga la fotografía
 * y realiza una transición fluida al cargarse, eliminando saltos visuales (CLS).
 */
export default function ProgressiveImage({
    src,
    alt = '',
    className = '',
    containerClassName = '',
    skeletonRounded = 'rounded-xl',
    fallbackSrc,
    showFallbackIconOnError = true,
    onError,
    onLoad,
    ...rest
}: ProgressiveImageProps) {
    const [isLoaded, setIsLoaded] = useState<boolean>(false);
    const [hasError, setHasError] = useState<boolean>(false);

    const handleLoad = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
        setIsLoaded(true);
        if (onLoad) {
            onLoad(e);
        }
    };

    const handleError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
        if (fallbackSrc && e.currentTarget.src !== fallbackSrc) {
            e.currentTarget.src = fallbackSrc;
        } else {
            setHasError(true);
            setIsLoaded(true); // Desactivar skeleton para mostrar el estado de error o fallback
        }
        if (onError) {
            onError(e);
        }
    };

    return (
        <div className={`relative flex items-center justify-center overflow-hidden ${containerClassName}`}>
            {/* Skeleton Shimmer mientras la imagen descarga */}
            {!isLoaded && (
                <SkeletonBase
                    className="absolute inset-0 w-full h-full z-10"
                    rounded={skeletonRounded}
                />
            )}

            {/* Estado de Error Graceful */}
            {hasError && showFallbackIconOnError ? (
                <div className="flex flex-col items-center justify-center text-slate-300 w-full h-full p-2">
                    <Package className="w-8 h-8 stroke-[1.4] text-slate-300" />
                    <span className="text-[10px] text-slate-400 mt-1">Sin fotografía</span>
                </div>
            ) : (
                <img
                    src={src}
                    alt={alt}
                    onLoad={handleLoad}
                    onError={handleError}
                    className={`transition-opacity duration-300 ease-out ${
                        isLoaded ? 'opacity-100' : 'opacity-0'
                    } ${className}`}
                    {...rest}
                />
            )}
        </div>
    );
}
