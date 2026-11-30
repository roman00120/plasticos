import React from 'react';

export interface SkeletonBaseProps {
    className?: string;
    width?: string | number;
    height?: string | number;
    rounded?: string;
    style?: React.CSSProperties;
    children?: React.ReactNode;
}

/**
 * Componente base de Skeleton con efecto Shimmer acelerado por hardware.
 * Aplica estilos suaves de gris (slate-200), respeta prefers-reduced-motion
 * y proporciona semántica accesible (aria-hidden).
 */
export default function SkeletonBase({
    className = '',
    width,
    height,
    rounded = 'rounded-xl',
    style = {},
    children,
}: SkeletonBaseProps) {
    const inlineStyle: React.CSSProperties = {
        ...style,
        ...(width !== undefined ? { width: typeof width === 'number' ? `${width}px` : width } : {}),
        ...(height !== undefined ? { height: typeof height === 'number' ? `${height}px` : height } : {}),
    };

    return (
        <div
            aria-hidden="true"
            className={`skeleton-shimmer select-none ${rounded} ${className}`}
            style={inlineStyle}
        >
            {children}
        </div>
    );
}
