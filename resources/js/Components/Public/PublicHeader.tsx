import React, { useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { PageProps } from '@/types';
import {
    Truck,
    ShieldCheck,
    Headphones,
    MessageCircle,
    Search,
    Menu,
    X,
    ChevronDown,
    ClipboardList,
} from 'lucide-react';
import { generateWhatsAppUrl, buildGeneralInquiryMessage } from '@/utils/whatsapp';
import { useQuoteCart } from '@/hooks/useQuoteCart';

interface PublicHeaderProps {
    categories?: { id: number; name: string; slug: string }[];
}

export default function PublicHeader({ categories = [] }: PublicHeaderProps) {
    const { company_settings, nav_categories = [] } = usePage<PageProps>().props;
    const [searchQuery, setSearchQuery] = useState('');
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [categoriesDropdownOpen, setCategoriesDropdownOpen] = useState(false);
    const [moreDropdownOpen, setMoreDropdownOpen] = useState(false);
    const { totalItems } = useQuoteCart();

    const effectiveCategories = categories.length > 0 ? categories : nav_categories;
    const primarySlugs = new Set([
        'botellas',
        'tapas',
        'bombas',
        'tarros-cosmeticos',
        'pistolas-atomizadoras',
        'goteros',
        'pastilleros',
    ]);
    const extraNavCategories = effectiveCategories.filter((cat) => !primarySlugs.has(cat.slug));

    const whatsappUrl = generateWhatsAppUrl(
        company_settings.whatsapp_number,
        buildGeneralInquiryMessage()
    );

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            window.location.href = `/catalogo?search=${encodeURIComponent(searchQuery.trim())}`;
        }
    };

    return (
        <header className="w-full bg-white border-b border-slate-200 sticky top-0 z-40 shadow-xs">
            {/* 1. Barra Superior Informativa (Verde Corporativo #0D7A3E) */}
            <div className="bg-[#0D7A3E] text-white text-[11px] sm:text-xs py-2 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    <div className="hidden lg:flex items-center gap-5 text-white/95">
                        <span className="flex items-center gap-1.5 font-medium">
                            <Truck className="w-3.5 h-3.5 stroke-[2]" />
                            <span>Envíos a toda la República Mexicana</span>
                        </span>
                        <span className="text-white/40">|</span>
                        <span className="flex items-center gap-1.5 font-medium">
                            <ShieldCheck className="w-3.5 h-3.5 stroke-[2]" />
                            <span>Calidad y seguridad en cada envase</span>
                        </span>
                        <span className="text-white/40">|</span>
                        <span className="flex items-center gap-1.5 font-medium">
                            <Headphones className="w-3.5 h-3.5 stroke-[2]" />
                            <span>Atención comercial personalizada</span>
                        </span>
                    </div>

                    <div className="flex items-center justify-between w-full lg:w-auto gap-4 ml-auto">
                        <a
                            href={whatsappUrl || 'https://wa.me/523300000000'}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1.5 text-white hover:text-emerald-200 transition-colors font-medium ml-auto"
                        >
                            <MessageCircle className="w-3.5 h-3.5 fill-white stroke-none" />
                            <span>Contáctanos por WhatsApp</span>
                        </a>
                    </div>
                </div>
            </div>

            {/* 2. Barra Principal (Logo, Buscador, Accesos Rápidos) */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
                <div className="flex items-center justify-between gap-4 md:gap-6">
                    {/* Botón Menú Móvil */}
                    <button
                        type="button"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="md:hidden p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                        aria-label="Abrir menú"
                    >
                        {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>

                    {/* Logotipo Oficial Plásticos JalMex con Emblema Dual Rojo/Verde */}
                    <Link href="/" className="flex items-center gap-3 shrink-0 group">
                        <div className="relative w-10 h-10 shrink-0">
                            <svg className="w-full h-full drop-shadow-xs" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path
                                    d="M32 16 C14 16 4 34 4 52 C4 72 22 84 42 66 L56 50 C66 40 70 30 60 20 C52 12 42 16 32 16 Z"
                                    fill="#D32F2F"
                                />
                                <path
                                    d="M68 84 C86 84 96 66 96 48 C96 28 78 16 58 34 L44 50 C34 60 30 70 40 80 C48 88 58 84 68 84 Z"
                                    fill="#0D7A3E"
                                />
                                <circle cx="34" cy="46" r="7" fill="#FFFFFF" />
                                <circle cx="66" cy="54" r="7" fill="#FFFFFF" />
                            </svg>
                        </div>
                        <div className="flex flex-col">
                            <div className="font-extrabold text-xl sm:text-2xl tracking-tight leading-none text-slate-900">
                                <span>Plásticos</span>
                                <span className="text-[#0D7A3E]">JalMex</span>
                            </div>
                            <span className="text-[9px] font-bold text-slate-500 tracking-wider uppercase mt-1">
                                ENVASES PARA LA VIDA DIARIA
                            </span>
                        </div>
                    </Link>

                    {/* Buscador Central (Estilo Mockup Oficial) */}
                    <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-xl lg:max-w-2xl relative">
                        <div className="relative w-full flex items-center">
                            <div className="absolute left-3.5 text-slate-400 pointer-events-none">
                                <Search className="w-4 h-4" />
                            </div>
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Buscar envases, tapas, bombas..."
                                className="w-full pl-10 pr-12 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-hidden focus:border-[#0D7A3E] focus:ring-1 focus:ring-[#0D7A3E] transition-colors"
                            />
                            <button
                                type="submit"
                                className="absolute right-1 top-1 bottom-1 px-4 bg-[#D32F2F] hover:bg-red-700 text-white rounded-md flex items-center justify-center transition-colors"
                                aria-label="Buscar"
                            >
                                <Search className="w-4 h-4" />
                            </button>
                        </div>
                    </form>

                    {/* Accesos Rápidos */}
                    <div className="flex items-center gap-3 sm:gap-5 shrink-0">
                        {/* Acceso a Mi Cotización Múltiple (Fase 6) */}
                        <Link
                            href="/cotizacion"
                            className="flex items-center gap-2 p-1.5 rounded-lg text-slate-700 hover:text-[#0D7A3E] hover:bg-slate-50 transition-colors text-left relative group"
                            title="Ver mi lista de cotización"
                        >
                            <div className="relative">
                                <ClipboardList className="w-5 h-5 text-slate-700 group-hover:text-[#0D7A3E] transition-colors" />
                                {totalItems > 0 && (
                                    <span className="absolute -top-1.5 -right-2 bg-[#D32F2F] text-white text-[10px] font-black min-w-4 h-4 px-1 rounded-full flex items-center justify-center shadow-xs">
                                        {totalItems}
                                    </span>
                                )}
                            </div>
                            <div className="hidden sm:flex flex-col leading-tight">
                                <span className="text-[11px] text-slate-500">Mi cotización</span>
                                <span className="text-xs font-bold text-slate-900 group-hover:text-[#0D7A3E] transition-colors">
                                    {totalItems > 0 ? `(${totalItems}) ${totalItems === 1 ? 'producto' : 'productos'}` : '0 productos'}
                                </span>
                            </div>
                        </Link>

                        {/* Cotizaciones directas por WhatsApp */}
                        <a
                            href={whatsappUrl || 'https://wa.me/523300000000'}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 p-1 text-slate-700 hover:text-[#0D7A3E] transition-colors text-left"
                            title="Cotizaciones y dudas directas por WhatsApp"
                        >
                            <div className="relative">
                                <MessageCircle className="w-5 h-5 text-[#0D7A3E]" />
                                <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[#25D366] animate-pulse"></span>
                            </div>
                            <div className="hidden sm:flex flex-col leading-tight">
                                <span className="text-[11px] text-slate-500">Atención WhatsApp</span>
                                <span className="text-xs font-bold text-[#0D7A3E]">Cotizar ahora</span>
                            </div>
                        </a>
                    </div>
                </div>

                {/* Buscador Móvil */}
                <form onSubmit={handleSearch} className="md:hidden mt-3 relative">
                    <div className="relative w-full flex items-center">
                        <div className="absolute left-3 text-slate-400 pointer-events-none">
                            <Search className="w-4 h-4" />
                        </div>
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Buscar envases, tapas..."
                            className="w-full pl-9 pr-11 py-2 rounded-lg border border-slate-300 text-xs focus:outline-hidden focus:border-[#0D7A3E]"
                        />
                        <button
                            type="submit"
                            className="absolute right-1 top-1 bottom-1 px-3 bg-[#D32F2F] text-white rounded-md flex items-center justify-center"
                            aria-label="Buscar"
                        >
                            <Search className="w-4 h-4" />
                        </button>
                    </div>
                </form>
            </div>

            {/* 3. Barra de Navegación Horizontal (Fiel al Mockup Oficial) */}
            <div className="hidden md:block bg-white border-t border-slate-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between text-xs font-semibold py-1.5">
                        <div className="flex items-center gap-2 lg:gap-3">
                            {/* Botón Rojo "Todas las categorías" */}
                            <div className="relative">
                                <button
                                    type="button"
                                    onClick={() => setCategoriesDropdownOpen(!categoriesDropdownOpen)}
                                    className="flex items-center gap-2 px-3.5 py-2 bg-[#D32F2F] hover:bg-red-700 text-white rounded-md transition-colors font-bold shadow-xs"
                                >
                                    <Menu className="w-4 h-4 stroke-[2.5]" />
                                    <span>Todas las categorías</span>
                                    <ChevronDown className="w-3.5 h-3.5" />
                                </button>

                                {/* Menú Desplegable */}
                                {categoriesDropdownOpen && (
                                    <div
                                        className="absolute top-full left-0 w-72 bg-white rounded-b-xl shadow-xl border border-slate-200 py-2 z-50 divide-y divide-slate-100"
                                        onMouseLeave={() => setCategoriesDropdownOpen(false)}
                                    >
                                        <div className="py-1 max-h-[65vh] overflow-y-auto">
                                            {effectiveCategories.map((cat) => (
                                                <Link
                                                    key={cat.id}
                                                    href={`/categorias/${cat.slug}`}
                                                    onClick={() => setCategoriesDropdownOpen(false)}
                                                    className="flex items-center justify-between px-4 py-2 text-slate-700 hover:bg-emerald-50 hover:text-[#0D7A3E] transition-colors"
                                                >
                                                    <span>{cat.name}</span>
                                                    <ChevronDown className="w-3 h-3 -rotate-90 text-slate-400" />
                                                </Link>
                                            ))}
                                        </div>
                                        <div className="p-2">
                                            <Link
                                                href="/catalogo"
                                                onClick={() => setCategoriesDropdownOpen(false)}
                                                className="block text-center py-1.5 text-xs font-bold text-[#0D7A3E] hover:underline"
                                            >
                                                Ver todo el catálogo →
                                            </Link>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Enlaces de categorías principales con flechita según mockup */}
                            <Link
                                href="/categorias/botellas"
                                className="flex items-center gap-1 px-2 py-2 text-slate-800 hover:text-[#0D7A3E] rounded transition-colors"
                            >
                                <span>Botellas</span>
                                <ChevronDown className="w-3 h-3 text-slate-400" />
                            </Link>

                            <Link
                                href="/categorias/tapas"
                                className="flex items-center gap-1 px-2 py-2 text-slate-800 hover:text-[#0D7A3E] rounded transition-colors"
                            >
                                <span>Tapas</span>
                                <ChevronDown className="w-3 h-3 text-slate-400" />
                            </Link>

                            <Link
                                href="/categorias/bombas"
                                className="flex items-center gap-1 px-2 py-2 text-slate-800 hover:text-[#0D7A3E] rounded transition-colors"
                            >
                                <span>Bombas</span>
                                <ChevronDown className="w-3 h-3 text-slate-400" />
                            </Link>

                            <Link
                                href="/categorias/tarros-cosmeticos"
                                className="flex items-center gap-1 px-2 py-2 text-slate-800 hover:text-[#0D7A3E] rounded transition-colors"
                            >
                                <span>Tarros</span>
                                <ChevronDown className="w-3 h-3 text-slate-400" />
                            </Link>

                            <Link
                                href="/categorias/pistolas-atomizadoras"
                                className="flex items-center gap-1 px-2 py-2 text-slate-800 hover:text-[#0D7A3E] rounded transition-colors"
                            >
                                <span>Pistolas</span>
                                <ChevronDown className="w-3 h-3 text-slate-400" />
                            </Link>

                            <Link
                                href="/categorias/goteros"
                                className="px-2 py-2 text-slate-800 hover:text-[#0D7A3E] rounded transition-colors"
                            >
                                Goteros
                            </Link>

                            <Link
                                href="/categorias/pastilleros"
                                className="px-2 py-2 text-slate-800 hover:text-[#0D7A3E] rounded transition-colors"
                            >
                                Pastilleros
                            </Link>

                            <div className="relative">
                                <button
                                    type="button"
                                    onClick={() => setMoreDropdownOpen(!moreDropdownOpen)}
                                    className="flex items-center gap-1 px-2 py-2 text-slate-800 hover:text-[#0D7A3E] rounded transition-colors"
                                >
                                    <span>Más</span>
                                    <ChevronDown className="w-3 h-3 text-slate-400" />
                                </button>
                                {moreDropdownOpen && extraNavCategories.length > 0 && (
                                    <div
                                        className="absolute top-full left-0 w-60 bg-white rounded-xl shadow-xl border border-slate-200 py-2 z-50 divide-y divide-slate-100"
                                        onMouseLeave={() => setMoreDropdownOpen(false)}
                                    >
                                        <div className="py-1 max-h-80 overflow-y-auto">
                                            {extraNavCategories.map((cat) => (
                                                <Link
                                                    key={cat.id}
                                                    href={`/categorias/${cat.slug}`}
                                                    onClick={() => setMoreDropdownOpen(false)}
                                                    className="flex items-center justify-between px-4 py-2 text-slate-700 hover:bg-emerald-50 hover:text-[#0D7A3E] transition-colors"
                                                >
                                                    <span>{cat.name}</span>
                                                    <ChevronDown className="w-3 h-3 -rotate-90 text-slate-400" />
                                                </Link>
                                            ))}
                                        </div>
                                        <div className="p-2">
                                            <Link
                                                href="/catalogo"
                                                onClick={() => setMoreDropdownOpen(false)}
                                                className="block text-center py-1.5 text-xs font-bold text-[#0D7A3E] hover:underline"
                                            >
                                                Ver todo el catálogo →
                                            </Link>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Enlaces Nosotros y Contacto en el extremo derecho */}
                        <div className="flex items-center gap-3 shrink-0">
                            <Link
                                href="/nosotros"
                                className="px-2 py-2 text-slate-800 hover:text-[#0D7A3E] transition-colors"
                            >
                                Nosotros
                            </Link>
                            <Link
                                href="/contacto"
                                className="px-2 py-2 text-slate-800 hover:text-[#0D7A3E] transition-colors"
                            >
                                Contacto
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* 4. Menú Desplegable Móvil */}
            {mobileMenuOpen && (
                <div className="md:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-3 shadow-lg">
                    <div className="font-bold text-xs uppercase tracking-wider text-slate-400 mb-2">
                        Categorías Principales
                    </div>
                    <div className="grid grid-cols-2 gap-2 max-h-60 overflow-y-auto pr-1">
                        {effectiveCategories.map((cat) => (
                            <Link
                                key={cat.id}
                                href={`/categorias/${cat.slug}`}
                                onClick={() => setMobileMenuOpen(false)}
                                className="p-2 rounded-lg bg-slate-50 text-xs font-semibold text-slate-700 hover:bg-emerald-50 hover:text-jalmex-700 transition-colors truncate"
                            >
                                {cat.name}
                            </Link>
                        ))}
                    </div>
                    <div className="border-t border-slate-100 pt-3 flex flex-col gap-2 text-sm font-semibold">
                        <Link
                            href="/cotizacion"
                            onClick={() => setMobileMenuOpen(false)}
                            className="flex items-center justify-between p-2 rounded-xl bg-emerald-50 text-[#0D7A3E] font-bold"
                        >
                            <span className="flex items-center gap-2">
                                <ClipboardList className="w-4 h-4" />
                                <span>Mi Cotización</span>
                            </span>
                            <span className="bg-[#D32F2F] text-white text-xs px-2 py-0.5 rounded-full">
                                {totalItems}
                            </span>
                        </Link>
                        <Link
                            href="/catalogo"
                            onClick={() => setMobileMenuOpen(false)}
                            className="text-jalmex-700 py-1.5"
                        >
                            Catálogo Completo
                        </Link>
                        <Link
                            href="/nosotros"
                            onClick={() => setMobileMenuOpen(false)}
                            className="text-slate-700 py-1.5"
                        >
                            Nosotros
                        </Link>
                        <Link
                            href="/contacto"
                            onClick={() => setMobileMenuOpen(false)}
                            className="text-slate-700 py-1.5"
                        >
                            Contacto y Cotizaciones
                        </Link>
                    </div>
                </div>
            )}
        </header>
    );
}
