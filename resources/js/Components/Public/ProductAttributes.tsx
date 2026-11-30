import React from 'react';
import { ProductAttribute } from '@/types';
import { CheckCircle2 } from 'lucide-react';

interface ProductAttributesProps {
    attributes?: ProductAttribute[];
    materialType?: string;
    capacityVolume?: string;
    neckFinish?: string;
    sku: string;
    className?: string;
}

export default function ProductAttributes({
    attributes = [],
    materialType,
    capacityVolume,
    neckFinish,
    sku,
    className = '',
}: ProductAttributesProps) {
    // Lista combinada de atributos fijos y dinámicos sin duplicados
    const baseList: { name: string; value: string }[] = [
        { name: 'Código / SKU', value: sku },
    ];

    if (materialType) {
        baseList.push({ name: 'Material principal', value: materialType });
    }
    if (capacityVolume) {
        baseList.push({ name: 'Capacidad nominal', value: capacityVolume });
    }
    if (neckFinish) {
        baseList.push({ name: 'Rosca / Terminación de cuello', value: neckFinish });
    }

    attributes.forEach((attr) => {
        // Evitar duplicar si ya existe
        if (!baseList.some((b) => b.name.toLowerCase() === attr.name.toLowerCase())) {
            baseList.push({ name: attr.name, value: attr.value });
        }
    });

    return (
        <div className={`bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs ${className}`}>
            <div className="bg-slate-50/80 px-5 py-3.5 border-b border-slate-200">
                <h3 className="font-bold text-sm text-slate-800">
                    Especificaciones Técnicas del Envase
                </h3>
            </div>
            <div className="divide-y divide-slate-100">
                {baseList.map((item, index) => (
                    <div
                        key={index}
                        className={`grid grid-cols-1 sm:grid-cols-3 px-5 py-3 text-xs sm:text-sm ${
                            index % 2 === 0 ? 'bg-white' : 'bg-slate-50/40'
                        }`}
                    >
                        <span className="font-semibold text-slate-500 mb-0.5 sm:mb-0">
                            {item.name}
                        </span>
                        <span className="sm:col-span-2 font-medium text-slate-900 flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-jalmex-700 shrink-0" />
                            {item.value}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}
