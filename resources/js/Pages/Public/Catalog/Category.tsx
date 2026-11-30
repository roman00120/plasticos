import React from 'react';
import { router, Link, usePage } from '@inertiajs/react';
import { Category, Product, PaginatedData, PageProps, SEOData } from '@/types';
import PublicLayout from '@/Layouts/PublicLayout';
import Breadcrumbs from '@/Components/Public/Breadcrumbs';
import ProductGrid from '@/Components/Public/ProductGrid';
import Pagination from '@/Components/Public/Pagination';
import { ArrowLeft, ArrowUpDown, Layers } from 'lucide-react';
import { useInertiaLoading } from '@/hooks/useInertiaLoading';

interface CategoryPageProps {
    category: Category;
    subcategories: Category[];
    products: PaginatedData<Product>;
    currentSubcategory?: string;
    sort?: string;
    seo: SEOData;
}

export default function CategoryPage({
    category,
    subcategories = [],
    products,
    currentSubcategory = '',
    sort = 'order',
    seo,
}: CategoryPageProps) {
    const { company_settings } = usePage<PageProps>().props;
    const isNavigating = useInertiaLoading();

    const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        router.get(`/categorias/${category.slug}`, {
            subcategory: currentSubcategory,
            sort: e.target.value,
        }, { preserveState: true });
    };

    const breadcrumbs = [
        { label: 'Catálogo', url: '/catalogo' },
        { label: category.name },
    ];

    return (
        <PublicLayout seo={seo}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                <Breadcrumbs items={breadcrumbs} className="mb-2" />

                {/* Banner de Cabecera de Categoría */}
                <div className="bg-gradient-to-r from-slate-50 via-emerald-50/30 to-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 mb-8 relative overflow-hidden">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <div className="max-w-2xl">
                            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-jalmex-700 bg-emerald-100/70 px-2.5 py-1 rounded-full mb-3">
                                <Layers className="w-3.5 h-3.5" />
                                <span>Familia de Productos</span>
                            </div>
                            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                                {category.name}
                            </h1>
                            {category.description && (
                                <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                                    {category.description}
                                </p>
                            )}
                        </div>

                        <Link
                            href="/catalogo"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-jalmex-700 bg-white px-3.5 py-2 rounded-xl border border-slate-200 shadow-xs transition-colors shrink-0"
                        >
                            <ArrowLeft className="w-3.5 h-3.5" />
                            <span>Volver al Catálogo</span>
                        </Link>
                    </div>

                    {/* Píldoras de Subcategorías */}
                    {subcategories.length > 0 && (
                        <div className="flex items-center flex-wrap gap-2 mt-6 pt-5 border-t border-slate-200/70">
                            <span className="text-xs font-bold text-slate-400 mr-1">Subfamilias:</span>
                            <Link
                                href={`/categorias/${category.slug}`}
                                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                                    !currentSubcategory
                                        ? 'bg-jalmex-700 text-white shadow-xs'
                                        : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                                }`}
                            >
                                Todas
                            </Link>
                            {subcategories.map((sub) => {
                                const isSelected = currentSubcategory === sub.slug;
                                return (
                                    <Link
                                        key={sub.id}
                                        href={`/categorias/${category.slug}?subcategory=${sub.slug}`}
                                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                                            isSelected
                                                ? 'bg-jalmex-700 text-white shadow-xs'
                                                : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                                        }`}
                                    >
                                        {sub.name}
                                    </Link>
                                );
                            })}
                        </div>
                    )}
                </div>

                {/* Barra de Filtros / Conteo y Orden */}
                <div className="flex items-center justify-between pb-6 mb-6 border-b border-slate-200 text-xs">
                    <span className="text-slate-500 font-medium">
                        {products.total} {products.total === 1 ? 'modelo encontrado' : 'modelos encontrados'} en esta categoría
                    </span>

                    <div className="flex items-center gap-2">
                        <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
                        <select
                            value={sort}
                            onChange={handleSortChange}
                            aria-label="Ordenar productos"
                            className="text-xs font-semibold rounded-xl border border-slate-200 bg-white py-1.5 pl-2.5 pr-7 text-slate-700 focus:border-jalmex-700"
                        >
                            <option value="order">Orden predeterminado</option>
                            <option value="name_asc">Nombre: A - Z</option>
                            <option value="name_desc">Nombre: Z - A</option>
                        </select>
                    </div>
                </div>

                {/* Grilla de Productos */}
                <ProductGrid
                    products={products.data}
                    whatsappNumber={company_settings.whatsapp_number}
                    isLoading={isNavigating}
                    skeletonCount={products.data?.length > 0 ? products.data.length : 6}
                    emptyTitle={`Aún no hay productos en ${category.name}`}
                    emptyMessage="Estamos cargando nuevas referencias técnicas para esta familia de envases."
                />

                {/* Paginación */}
                <div className="mt-10 pt-6 border-t border-slate-100">
                    <Pagination links={products.links} />
                </div>
            </div>
        </PublicLayout>
    );
}
