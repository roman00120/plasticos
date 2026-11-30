import React from 'react';
import SkeletonBase from './SkeletonBase';

export interface QuoteCartSkeletonProps {
    className?: string;
}

/**
 * Skeleton para la página de cotización (`/cotizacion`) mientras se sincronizan
 * y validan los productos seleccionados con el backend.
 */
export default function QuoteCartSkeleton({ className = '' }: QuoteCartSkeletonProps) {
    return (
        <div
            role="status"
            aria-busy="true"
            aria-label="Validando productos de la cotización"
            className={`w-full ${className}`}
        >
            <span className="sr-only">Validando existencias y catálogo de cotización...</span>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Columna Izquierda: Lista de Productos en Cotización (8 columnas) */}
                <div className="lg:col-span-8 space-y-4">
                    {Array.from({ length: 3 }).map((_, idx) => (
                        <div
                            key={idx}
                            className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                        >
                            <div className="flex items-center gap-4 flex-1">
                                {/* Miniatura */}
                                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-slate-50 border border-slate-200 p-1 shrink-0">
                                    <SkeletonBase className="w-full h-full" rounded="rounded-lg" />
                                </div>
                                {/* Información */}
                                <div className="space-y-2 flex-1">
                                    <SkeletonBase className="w-3/4 h-4" rounded="rounded" />
                                    <SkeletonBase className="w-24 h-3" rounded="rounded-sm" />
                                    <SkeletonBase className="w-16 h-3" rounded="rounded-sm" />
                                </div>
                            </div>

                            {/* Controles de Cantidad y Eliminar */}
                            <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
                                <SkeletonBase className="w-32 h-10" rounded="rounded-xl" />
                                <SkeletonBase className="w-8 h-8" rounded="rounded-lg" />
                            </div>
                        </div>
                    ))}
                </div>

                {/* Columna Derecha: Resumen Comercial (4 columnas) */}
                <div className="lg:col-span-4 bg-white rounded-3xl border border-slate-200 p-6 space-y-5">
                    <SkeletonBase className="w-36 h-5" rounded="rounded" />
                    <div className="space-y-3 py-3 border-y border-slate-100">
                        <div className="flex justify-between">
                            <SkeletonBase className="w-28 h-3.5" rounded="rounded-sm" />
                            <SkeletonBase className="w-12 h-3.5" rounded="rounded-sm" />
                        </div>
                        <div className="flex justify-between">
                            <SkeletonBase className="w-24 h-3.5" rounded="rounded-sm" />
                            <SkeletonBase className="w-16 h-3.5" rounded="rounded-sm" />
                        </div>
                    </div>
                    {/* Botón WhatsApp */}
                    <SkeletonBase className="w-full h-14" rounded="rounded-2xl" />
                    {/* Caja de Aviso */}
                    <SkeletonBase className="w-full h-20" rounded="rounded-xl" />
                </div>
            </div>
        </div>
    );
}
