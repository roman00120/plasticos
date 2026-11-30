import React from 'react';
import { router, Link } from '@inertiajs/react';
import { Category } from '@/types';
import { Filter, RotateCcw, ChevronRight, Layers } from 'lucide-react';

interface CatalogFiltersProps {
    categories: Category[];
    materials: string[];
    selectedCategory?: string;
    selectedSubcategory?: string;
    selectedMaterial?: string;
    searchQuery?: string;
    className?: string;
}

export default function CatalogFilters({
    categories,
    materials,
    selectedCategory = '',
    selectedSubcategory = '',
    selectedMaterial = '',
    searchQuery = '',
    className = '',
}: CatalogFiltersProps) {
    const handleCategoryClick = (categorySlug: string) => {
        router.get('/catalogo', {
            search: searchQuery,
            category: selectedCategory === categorySlug ? '' : categorySlug,
            subcategory: '',
            material: selectedMaterial,
        }, { preserveState: true });
    };

    const handleSubcategoryClick = (subSlug: string, parentSlug: string) => {
        router.get('/catalogo', {
            search: searchQuery,
            category: parentSlug,
            subcategory: selectedSubcategory === subSlug ? '' : subSlug,
            material: selectedMaterial,
        }, { preserveState: true });
    };

    const handleMaterialClick = (mat: string) => {
        router.get('/catalogo', {
            search: searchQuery,
            category: selectedCategory,
            subcategory: selectedSubcategory,
            material: selectedMaterial === mat ? '' : mat,
        }, { preserveState: true });
    };

    const hasActiveFilters = Boolean(selectedCategory || selectedSubcategory || selectedMaterial || searchQuery);

    return (
        <aside className={`bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs ${className}`}>
            {/* Encabezado del filtro */}
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
                <div className="flex items-center gap-2 text-slate-800 font-bold text-sm">
                    <Filter className="w-4 h-4 text-jalmex-700" />
                    <span>Filtros de Catálogo</span>
                </div>
                {hasActiveFilters && (
                    <Link
                        href="/catalogo"
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-accent-600 hover:text-accent-700 transition-colors"
                        title="Limpiar todos los filtros"
                    >
                        <RotateCcw className="w-3 h-3" />
                        <span>Limpiar</span>
                    </Link>
                )}
            </div>

            {/* Filtro por Categorías */}
            <div className="mb-6">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                    Familias de Envases
                </h4>
                <div className="space-y-1">
                    {categories.map((cat) => {
                        const isCatSelected = selectedCategory === cat.slug;
                        return (
                            <div key={cat.id} className="flex flex-col">
                                <button
                                    type="button"
                                    onClick={() => handleCategoryClick(cat.slug)}
                                    className={`flex items-center justify-between w-full px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                                        isCatSelected
                                            ? 'bg-emerald-50 text-jalmex-700 font-bold'
                                            : 'text-slate-700 hover:bg-slate-50'
                                    }`}
                                >
                                    <div className="flex items-center gap-2 truncate">
                                        <Layers className={`w-3.5 h-3.5 shrink-0 ${isCatSelected ? 'text-jalmex-700' : 'text-slate-400'}`} />
                                        <span className="truncate">{cat.name}</span>
                                    </div>
                                    {typeof cat.products_count === 'number' && (
                                        <span className="text-[10px] text-slate-400 px-1.5 py-0.5 rounded-full bg-slate-100 shrink-0">
                                            {cat.products_count}
                                        </span>
                                    )}
                                </button>

                                {/* Subcategorías anidadas */}
                                {isCatSelected && cat.children && cat.children.length > 0 && (
                                    <div className="pl-6 pr-2 py-1 space-y-1 border-l-2 border-emerald-200 ml-4 my-1">
                                        {cat.children.map((sub) => {
                                            const isSubSelected = selectedSubcategory === sub.slug;
                                            return (
                                                <button
                                                    key={sub.id}
                                                    type="button"
                                                    onClick={() => handleSubcategoryClick(sub.slug, cat.slug)}
                                                    className={`flex items-center justify-between w-full px-2.5 py-1.5 rounded-lg text-[11px] font-medium transition-colors ${
                                                        isSubSelected
                                                            ? 'bg-emerald-100/70 text-jalmex-800 font-bold'
                                                            : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100/60'
                                                    }`}
                                                >
                                                    <span className="truncate">{sub.name}</span>
                                                    <ChevronRight className="w-3 h-3 text-slate-400 shrink-0" />
                                                </button>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Filtro por Material */}
            {materials && materials.length > 0 && (
                <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                        Material
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                        {materials.map((mat, i) => {
                            const isMatSelected = selectedMaterial === mat;
                            return (
                                <button
                                    key={i}
                                    type="button"
                                    onClick={() => handleMaterialClick(mat)}
                                    className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors ${
                                        isMatSelected
                                            ? 'bg-jalmex-700 text-white border-jalmex-700 shadow-xs'
                                            : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                                    }`}
                                >
                                    {mat}
                                </button>
                            );
                        })}
                    </div>
                </div>
            )}
        </aside>
    );
}
