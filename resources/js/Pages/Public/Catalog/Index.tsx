import React from 'react';
import { router, usePage } from '@inertiajs/react';
import { Category, Product, PaginatedData, PageProps, SEOData } from '@/types';
import PublicLayout from '@/Layouts/PublicLayout';
import Breadcrumbs from '@/Components/Public/Breadcrumbs';
import CatalogFilters from '@/Components/Public/CatalogFilters';
import CatalogSearch from '@/Components/Public/CatalogSearch';
import ProductGrid from '@/Components/Public/ProductGrid';
import Pagination from '@/Components/Public/Pagination';
import { ArrowUpDown, Layers, SlidersHorizontal } from 'lucide-react';
import { useInertiaLoading } from '@/hooks/useInertiaLoading';

interface CatalogIndexProps {
    products: PaginatedData<Product>;
    categories: Category[];
    materials: string[];
    filters: {
        search?: string;
        category?: string;
        subcategory?: string;
        material?: string;
        sort?: string;
    };
    seo: SEOData;
}

export default function CatalogIndex({
    products,
    categories,
    materials,
    filters,
    seo,
}: CatalogIndexProps) {
    const { company_settings } = usePage<PageProps>().props;
    const [mobileFiltersOpen, setMobileFiltersOpen] = React.useState(false);
    const isNavigating = useInertiaLoading();

    const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        router.get('/catalogo', {
            ...filters,
            sort: e.target.value,
        }, { preserveState: true });
    };

    const breadcrumbs = [
        { label: 'Catálogo de Productos' },
    ];

    return (
        <PublicLayout seo={seo} categories={categories}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                {/* Migas de Pan */}
                <Breadcrumbs items={breadcrumbs} className="mb-2" />

                {/* Encabezado del Catálogo */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200">
                    <div>
                        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                            Catálogo de Envases Plásticos
                        </h1>
                        <p className="text-xs sm:text-sm text-slate-500 mt-1">
                            Mostrando {products.total} {products.total === 1 ? 'modelo disponible' : 'modelos disponibles'} para mayoreo y cotización
                        </p>
                    </div>

                    {/* Barra de Búsqueda y Orden en Cabecera */}
                    <div className="flex items-center gap-3 w-full md:w-auto">
                        <CatalogSearch
                            initialValue={filters.search}
                            className="max-w-xs"
                        />

                        {/* Botón Filtros Móvil */}
                        <button
                            type="button"
                            onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
                            className="md:hidden inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 shrink-0"
                        >
                            <SlidersHorizontal className="w-4 h-4 text-jalmex-700" />
                            <span>Filtros</span>
                        </button>

                        {/* Selector de Orden */}
                        <div className="hidden sm:flex items-center gap-2 shrink-0">
                            <ArrowUpDown className="w-4 h-4 text-slate-400" />
                            <select
                                value={filters.sort || 'order'}
                                onChange={handleSortChange}
                                className="text-xs font-semibold rounded-xl border border-slate-200 bg-white py-2 pl-3 pr-8 text-slate-700 focus:border-jalmex-700 focus:outline-hidden"
                            >
                                <option value="order">Orden predeterminado</option>
                                <option value="name_asc">Nombre: A - Z</option>
                                <option value="name_desc">Nombre: Z - A</option>
                                <option value="recent">Más recientes</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Contenido Principal con Sidebar de Filtros */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-8">
                    {/* Sidebar de Filtros en Escritorio */}
                    <div className={`md:col-span-3 ${mobileFiltersOpen ? 'block' : 'hidden md:block'}`}>
                        <CatalogFilters
                            categories={categories}
                            materials={materials}
                            selectedCategory={filters.category}
                            selectedSubcategory={filters.subcategory}
                            selectedMaterial={filters.material}
                            searchQuery={filters.search}
                        />
                    </div>

                    {/* Grilla de Productos y Paginación */}
                    <div className="md:col-span-9 flex flex-col">
                        <ProductGrid
                            products={products.data}
                            whatsappNumber={company_settings.whatsapp_number}
                            isLoading={isNavigating}
                            skeletonCount={products.data?.length > 0 ? products.data.length : 12}
                            emptyTitle="No se encontraron envases con esos criterios"
                            emptyMessage="Prueba cambiando los filtros de categoría o el término de búsqueda ingresado."
                        />

                        {/* Paginación */}
                        <div className="mt-10 pt-6 border-t border-slate-100">
                            <Pagination links={products.links} />
                        </div>
                    </div>
                </div>
            </div>
        </PublicLayout>
    );
}
