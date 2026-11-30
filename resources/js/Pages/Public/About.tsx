import React from 'react';
import { Link } from '@inertiajs/react';
import { SEOData } from '@/types';
import PublicLayout from '@/Layouts/PublicLayout';
import Breadcrumbs from '@/Components/Public/Breadcrumbs';
import {
    Award,
    ShieldCheck,
    Truck,
    PackageCheck,
    CheckCircle2,
    Users,
    Target,
    Compass,
    ArrowRight,
} from 'lucide-react';

interface AboutProps {
    seo: SEOData;
}

export default function About({ seo }: AboutProps) {
    const breadcrumbs = [
        { label: 'Quiénes Somos' },
    ];

    return (
        <PublicLayout seo={seo}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                <Breadcrumbs items={breadcrumbs} className="mb-2" />

                {/* Banner Principal de Nosotros */}
                <div className="bg-gradient-to-br from-slate-50 via-emerald-50/30 to-white rounded-3xl border border-slate-200/90 p-8 sm:p-12 mb-12 text-center max-w-4xl mx-auto">
                    <span className="text-xs font-bold text-jalmex-700 bg-emerald-100/70 px-3 py-1 rounded-full uppercase tracking-wider">
                        Plásticos JalMex
                    </span>
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mt-4 mb-4">
                        Envases plásticos diseñados para <br className="hidden sm:inline" />
                        <span className="text-jalmex-700">potenciar tu producto</span>
                    </h1>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
                        Somos una empresa mexicana especializada en la distribución y comercialización de envases y sistemas de dosificación plásticos de alta calidad para la industria farmacéutica, cosmética, alimentaria y química.
                    </p>
                </div>

                {/* Historia y Compromiso */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center mb-16">
                    <div className="space-y-4">
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                            Nuestra Trayectoria
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                            Garantía de Calidad en Cada Envase
                        </h2>
                        <p className="text-sm text-slate-600 leading-relaxed">
                            En Plásticos JalMex entendemos que el envase es la primera impresión y la principal barrera de protección de tus fórmulas. Por ello, seleccionamos resinas de primera calidad que cumplen con normas estrictas de inocuidad, resistencia mecánica y compatibilidad química.
                        </p>
                        <p className="text-sm text-slate-600 leading-relaxed">
                            Contamos con un catálogo diverso que incluye botellas PET transparentes, tarros cosméticos de doble pared, frascos con filtro UV para sustancias fotosensibles, y una amplia gama de bombas dosificadoras y tapas inviolables.
                        </p>

                        <div className="pt-2">
                            <Link
                                href="/catalogo"
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-jalmex-700 hover:bg-jalmex-800 text-white font-semibold text-xs shadow-sm transition-colors"
                            >
                                <span>Explorar nuestro catálogo</span>
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>

                    <div className="bg-slate-50 border border-slate-200/90 rounded-3xl p-8 space-y-6">
                        <div className="flex items-start gap-4">
                            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-jalmex-700 flex items-center justify-center shrink-0">
                                <Target className="w-5 h-5" />
                            </div>
                            <div>
                                <h3 className="font-bold text-slate-900 text-sm">Nuestra Misión</h3>
                                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                                    Proveer soluciones de empaque funcional, estético y confiable que aseguren el éxito comercial de nuestros clientes mediante un trato cercano y entregas oportunas.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-jalmex-700 flex items-center justify-center shrink-0">
                                <Compass className="w-5 h-5" />
                            </div>
                            <div>
                                <h3 className="font-bold text-slate-900 text-sm">Nuestra Visión</h3>
                                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                                    Ser el aliado estratégico de referencia nacional para emprendedores, laboratorios y empresas medianas y grandes que requieren empaques plásticos de excelencia.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Valores y Pilares de Servicio */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                    <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs">
                        <Award className="w-8 h-8 text-jalmex-700 mb-3" />
                        <h4 className="font-bold text-slate-900 text-sm mb-1">Resinas Certificadas</h4>
                        <p className="text-xs text-slate-500">Material virgen apto para grado alimenticio, farmacéutico y cosmético.</p>
                    </div>

                    <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs">
                        <PackageCheck className="w-8 h-8 text-jalmex-700 mb-3" />
                        <h4 className="font-bold text-slate-900 text-sm mb-1">Surtido Continuo</h4>
                        <p className="text-xs text-slate-500">Inventario constante para que tus líneas de producción nunca se detengan.</p>
                    </div>

                    <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs">
                        <Truck className="w-8 h-8 text-jalmex-700 mb-3" />
                        <h4 className="font-bold text-slate-900 text-sm mb-1">Cobertura Nacional</h4>
                        <p className="text-xs text-slate-500">Empacado profesional y envíos a cualquier estado de la República Mexicana.</p>
                    </div>

                    <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs">
                        <Users className="w-8 h-8 text-jalmex-700 mb-3" />
                        <h4 className="font-bold text-slate-900 text-sm mb-1">Asesoría Humana</h4>
                        <p className="text-xs text-slate-500">Te asesoramos paso a paso con las roscas, cuellos y compatibilidad de tapas.</p>
                    </div>
                </div>
            </div>
        </PublicLayout>
    );
}
