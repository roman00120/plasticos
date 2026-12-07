import React from 'react';
import { Link, usePage } from '@inertiajs/react';
import { Category, Product, PageProps, SEOData } from '@/types';
import PublicLayout from '@/Layouts/PublicLayout';
import HeroBanner from '@/Components/Public/HeroBanner';
import CategoryCard from '@/Components/Public/CategoryCard';
import ProductGrid from '@/Components/Public/ProductGrid';
import { useInertiaLoading } from '@/hooks/useInertiaLoading';
import {
    Award,
    Package,
    Truck,
    Headphones,
    ArrowRight,
} from 'lucide-react';

interface HomeProps {
    categories: Category[];
    featuredProducts: Product[];
    seo: SEOData;
}

export default function Home({ categories, featuredProducts, seo }: HomeProps) {
    const { company_settings } = usePage<PageProps>().props;
    const isNavigating = useInertiaLoading();
    const [showAllCategories, setShowAllCategories] = React.useState(false);

    // Mostrar las 10 categorías principales del mockup, con opción a expandir las 20 familias completas
    const displayCategories = showAllCategories ? categories : categories.slice(0, 10);
    const extraCount = Math.max(0, categories.length - 10);

    return (
        <PublicLayout seo={seo} categories={categories}>
            {/* 1. Banner Principal Hero (Fotografía Real y Botones Fieles) */}
            <HeroBanner whatsappNumber={company_settings.whatsapp_number} />

            {/* 2. Tira de Categorías (10 principales según Mockup Oficial + expansión opcional) */}
            <section className="py-6 sm:py-8 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-2 sm:gap-2.5">
                        {displayCategories.map((category, index) => (
                            <CategoryCard
                                key={category.id}
                                category={category}
                                isActive={index === 0} // Botellas activa con fondo verde según mockup
                            />
                        ))}
                    </div>
                    {extraCount > 0 && (
                        <div className="mt-4 flex justify-center">
                            <button
                                type="button"
                                onClick={() => setShowAllCategories(!showAllCategories)}
                                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold text-[#0D7A3E] bg-emerald-50 hover:bg-emerald-100 border border-emerald-200/80 transition-colors"
                            >
                                <span>
                                    {showAllCategories
                                        ? 'Mostrar menos familias'
                                        : `Ver las ${categories.length} familias de envases (+${extraCount} más)`}
                                </span>
                            </button>
                        </div>
                    )}
                </div>
            </section>

            {/* 3. Barra de 4 Beneficios Comerciales con Iconos de Trazo Verde */}
            <section className="py-5 bg-white border-y border-slate-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                        {/* Beneficio 1 */}
                        <div className="flex items-center gap-3">
                            <div className="text-[#0D7A3E] shrink-0">
                                <Award className="w-8 h-8 stroke-[1.6]" />
                            </div>
                            <div className="flex flex-col leading-tight">
                                <span className="font-extrabold text-xs sm:text-sm text-slate-900">
                                    Amplio catálogo
                                </span>
                                <span className="text-[11px] text-slate-500 mt-0.5">
                                    Más de 1,000 productos
                                </span>
                            </div>
                        </div>

                        {/* Beneficio 2 */}
                        <div className="flex items-center gap-3">
                            <div className="text-[#0D7A3E] shrink-0">
                                <Package className="w-8 h-8 stroke-[1.6]" />
                            </div>
                            <div className="flex flex-col leading-tight">
                                <span className="font-extrabold text-xs sm:text-sm text-slate-900">
                                    Disponibilidad y surtido
                                </span>
                                <span className="text-[11px] text-slate-500 mt-0.5">
                                    Para pequeños y grandes volúmenes
                                </span>
                            </div>
                        </div>

                        {/* Beneficio 3 */}
                        <div className="flex items-center gap-3">
                            <div className="text-[#0D7A3E] shrink-0">
                                <Truck className="w-8 h-8 stroke-[1.6]" />
                            </div>
                            <div className="flex flex-col leading-tight">
                                <span className="font-extrabold text-xs sm:text-sm text-slate-900">
                                    Envíos nacionales
                                </span>
                                <span className="text-[11px] text-slate-500 mt-0.5">
                                    Llegamos a todo México
                                </span>
                            </div>
                        </div>

                        {/* Beneficio 4 */}
                        <div className="flex items-center gap-3">
                            <div className="text-[#0D7A3E] shrink-0">
                                <Headphones className="w-8 h-8 stroke-[1.6]" />
                            </div>
                            <div className="flex flex-col leading-tight">
                                <span className="font-extrabold text-xs sm:text-sm text-slate-900">
                                    Asesoría especializada
                                </span>
                                <span className="text-[11px] text-slate-500 mt-0.5">
                                    Te ayudamos a elegir el envase ideal
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 4. Sección de Productos Destacados (Fiel al Mockup Oficial con 6 columnas) */}
            <section className="py-8 sm:py-10 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                            Productos destacados
                        </h2>
                        <Link
                            href="/catalogo"
                            className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#0D7A3E] hover:underline"
                        >
                            <span>Ver todo el catálogo</span>
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>

                    <ProductGrid
                        products={featuredProducts}
                        whatsappNumber={company_settings.whatsapp_number}
                        isLoading={isNavigating}
                        skeletonCount={featuredProducts?.length || 6}
                        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5"
                        emptyTitle="Próximamente más productos destacados"
                        emptyMessage="Estamos actualizando el catálogo con nuevos modelos de envases plásticos."
                    />
                </div>
            </section>
        </PublicLayout>
    );
}
