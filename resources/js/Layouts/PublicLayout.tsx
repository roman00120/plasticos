import React, { ReactNode } from 'react';
import { Head, usePage } from '@inertiajs/react';
import { PageProps, SEOData, Category } from '@/types';
import PublicHeader from '@/Components/Public/PublicHeader';
import PublicFooter from '@/Components/Public/PublicFooter';
import WhatsAppButton from '@/Components/Public/WhatsAppButton';

interface PublicLayoutProps {
    children: ReactNode;
    seo?: SEOData;
    categories?: Category[];
}

export default function PublicLayout({ children, seo, categories = [] }: PublicLayoutProps) {
    const { company_settings, flash } = usePage<PageProps>().props;

    const defaultTitle = 'Plásticos JalMex — Envases plásticos para la vida diaria';
    const defaultDescription = 'Catálogo digital de envases, botellas PET, tapas, bombas dosificadoras y tarros plásticos. Soluciones de empaque para cosmética, farmacia y alimentos en México.';
    const title = seo?.title || defaultTitle;
    const description = seo?.description || defaultDescription;
    const canonical = seo?.canonical || (typeof window !== 'undefined' ? window.location.href : '');
    const ogImage = seo?.image || '/images/og-jalmex.jpg';

    return (
        <div className="min-h-screen flex flex-col bg-white text-slate-800 antialiased font-sans selection:bg-jalmex-700 selection:text-white">
            <Head>
                <title>{title}</title>
                <meta name="description" content={description} />
                <meta property="og:title" content={title} />
                <meta property="og:description" content={description} />
                <meta property="og:type" content="website" />
                {ogImage && <meta property="og:image" content={ogImage} />}
                {canonical && <link rel="canonical" href={canonical} />}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="robots" content="index, follow" />
            </Head>

            {/* Encabezado Corporativo */}
            <PublicHeader categories={categories} />

            {/* Mensajes Flash si aplican */}
            {flash.success && (
                <div className="bg-emerald-600 text-white text-xs font-semibold py-2.5 px-4 text-center">
                    {flash.success}
                </div>
            )}
            {flash.error && (
                <div className="bg-accent-600 text-white text-xs font-semibold py-2.5 px-4 text-center">
                    {flash.error}
                </div>
            )}

            {/* Contenido Principal */}
            <main className="flex-1">
                {children}
            </main>

            {/* Botón Flotante de WhatsApp para Consulta Inmediata */}
            <WhatsAppButton
                phoneNumber={company_settings.whatsapp_number}
                variant="floating"
            />

            {/* Pie de Página Corporativo */}
            <PublicFooter />
        </div>
    );
}
