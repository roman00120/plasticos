import React from 'react';
import SkeletonBase from './SkeletonBase';

export interface TextSkeletonProps {
    lines?: number;
    className?: string;
    lastLineWidth?: string;
    lineHeight?: string;
    spacing?: string;
}

/**
 * Skeleton para bloques de texto con variación natural en la última línea
 * para simular párrafos y títulos reales.
 */
export default function TextSkeleton({
    lines = 1,
    className = '',
    lastLineWidth = '70%',
    lineHeight = 'h-3.5',
    spacing = 'space-y-2',
}: TextSkeletonProps) {
    if (lines === 1) {
        return (
            <SkeletonBase
                className={`w-full ${lineHeight} ${className}`}
                rounded="rounded-md"
            />
        );
    }

    return (
        <div className={`w-full ${spacing} ${className}`} aria-hidden="true">
            {Array.from({ length: lines }).map((_, index) => {
                const isLast = index === lines - 1;
                return (
                    <SkeletonBase
                        key={index}
                        className={`w-full ${lineHeight}`}
                        style={isLast ? { width: lastLineWidth } : undefined}
                        rounded="rounded-md"
                    />
                );
            })}
        </div>
    );
}
