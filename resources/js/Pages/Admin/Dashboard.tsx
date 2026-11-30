import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Product, ActivityLog } from '@/types';
import {
    Package,
    FolderTree,
    Users,
    MessageCircle,
    PlusCircle,
    ArrowUpRight,
    CheckCircle2,
    Clock,
    History,
} from 'lucide-react';

interface Props {
    metrics: {
        total_products: number;
        published_products: number;
        draft_products: number;
        total_categories: number;
        total_users: number;
        whatsapp_number: string;
    };
    recent_products: Product[];
    recent_activities: ActivityLog[];
}

export default function Dashboard({ metrics, recent_products, recent_activities }: Props) {
    return (
        <AdminLayout
            header={
                <div>
                    <h1 className="text-lg font-black text-slate-900 font-heading">Dashboard</h1>
                    <p className="text-xs text-slate-500">Resumen operativo del catálogo digital</p>
                </div>
            }
        >
            <Head title="Dashboard — Plásticos JalMex" />

            <div className="space-y-8">
                {/* 1. Quick Stats Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {/* Card 1: Total Productos */}
                    <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-sm relative overflow-hidden">
                        <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                                Total Envases
                            </span>
                            <div className="w-10 h-10 rounded-2xl bg-jalmex-50 text-jalmex-700 flex items-center justify-center">
                                <Package className="w-5 h-5" />
                            </div>
                        </div>
                        <div className="text-3xl font-black text-slate-900 font-heading mt-2">
                            {metrics.total_products}
                        </div>
                        <div className="mt-2 flex items-center gap-2 text-[11px]">
                            <span className="text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded-md">
                                {metrics.published_products} Publicados
                            </span>
                            <span className="text-slate-500">
                                • {metrics.draft_products} Borrador
                            </span>
                        </div>
                    </div>

                    {/* Card 2: Categorías */}
                    <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-sm">
                        <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                                Categorías
                            </span>
                            <div className="w-10 h-10 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center">
                                <FolderTree className="w-5 h-5" />
                            </div>
                        </div>
                        <div className="text-3xl font-black text-slate-900 font-heading mt-2">
                            {metrics.total_categories}
                        </div>
                        <p className="text-[11px] text-slate-500 mt-2">
                            Familias de envases y tapas
                        </p>
                    </div>

                    {/* Card 3: Usuarios */}
                    <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-sm">
                        <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                                Administradores
                            </span>
                            <div className="w-10 h-10 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center">
                                <Users className="w-5 h-5" />
                            </div>
                        </div>
                        <div className="text-3xl font-black text-slate-900 font-heading mt-2">
                            {metrics.total_users}
                        </div>
                        <p className="text-[11px] text-slate-500 mt-2">
                            Cuentas con acceso administrativo
                        </p>
                    </div>

                    {/* Card 4: WhatsApp */}
                    <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-sm">
                        <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                                WhatsApp Ventas
                            </span>
                            <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-wa flex items-center justify-center">
                                <MessageCircle className="w-5 h-5" />
                            </div>
                        </div>
                        <div className="text-sm font-extrabold text-slate-900 mt-3 font-mono truncate">
                            {metrics.whatsapp_number}
                        </div>
                        <p className="text-[11px] text-emerald-600 font-semibold mt-2 flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Canal comercial activo
                        </p>
                    </div>
                </div>

                {/* 2. Quick Actions */}
                <div className="bg-gradient-to-r from-jalmex-700 to-jalmex-900 rounded-3xl p-6 text-white shadow-lg flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h2 className="text-lg font-black font-heading">Gestión Rápida del Catálogo</h2>
                        <p className="text-xs text-emerald-100 mt-1">
                            Administre fácilmente los envases, familias y número de atención comercial.
                        </p>
                    </div>
                    <div className="flex items-center gap-3 flex-wrap">
                        <Link
                            href={route('admin.products.create')}
                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-jalmex-800 font-extrabold text-xs shadow hover:bg-slate-100 transition"
                        >
                            <PlusCircle className="w-4 h-4 text-jalmex-700" />
                            <span>Nuevo Producto</span>
                        </Link>
                        <Link
                            href={route('admin.categories.index')}
                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 text-white font-bold text-xs border border-white/20 hover:bg-white/20 transition"
                        >
                            <FolderTree className="w-4 h-4" />
                            <span>Categorías</span>
                        </Link>
                    </div>
                </div>

                {/* 3. Main Data Grids: Recent Products & Recent Activities */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Recent Products (8/12) */}
                    <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
                        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
                            <div>
                                <h3 className="font-bold text-sm text-slate-900 font-heading">
                                    Últimos Productos Registrados
                                </h3>
                                <p className="text-[11px] text-slate-500">Envases incorporados al catálogo</p>
                            </div>
                            <Link
                                href={route('admin.products.index')}
                                className="text-xs font-bold text-jalmex-700 hover:text-jalmex-800 flex items-center gap-1"
                            >
                                <span>Ver todos</span>
                                <ArrowUpRight className="w-3.5 h-3.5" />
                            </Link>
                        </div>

                        {recent_products.length === 0 ? (
                            <div className="p-8 text-center text-xs text-slate-400">
                                Aún no hay productos registrados en el catálogo.
                            </div>
                        ) : (
                            <div className="divide-y divide-slate-100 text-xs">
                                {recent_products.map((product) => (
                                    <div
                                        key={product.id}
                                        className="p-4 flex items-center justify-between hover:bg-slate-50/80 transition"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="w-11 h-11 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center overflow-hidden flex-shrink-0">
                                                {product.primary_image ? (
                                                    <img
                                                        src={product.primary_image.url}
                                                        alt={product.name}
                                                        className="w-full h-full object-cover"
                                                    />
                                                ) : (
                                                    <Package className="w-5 h-5 text-slate-400" />
                                                )}
                                            </div>
                                            <div>
                                                <div className="font-bold text-slate-900">{product.name}</div>
                                                <div className="text-[10px] text-slate-500 font-mono mt-0.5">
                                                    SKU: {product.sku} • {product.category?.name || 'Sin categoría'}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-3">
                                            <span
                                                className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                                    product.is_active
                                                        ? 'bg-emerald-50 text-emerald-700'
                                                        : 'bg-amber-50 text-amber-700'
                                                }`}
                                            >
                                                {product.is_active ? 'Publicado' : 'Borrador'}
                                            </span>
                                            <Link
                                                href={route('admin.products.edit', product.id)}
                                                className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 text-xs font-semibold"
                                            >
                                                Editar
                                            </Link>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Recent Activities (5/12) */}
                    <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
                        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
                            <div>
                                <h3 className="font-bold text-sm text-slate-900 font-heading">
                                    Auditoría de Actividad
                                </h3>
                                <p className="text-[11px] text-slate-500">Últimas acciones del personal</p>
                            </div>
                            <Link
                                href={route('admin.activity.index')}
                                className="text-xs font-bold text-jalmex-700 hover:text-jalmex-800 flex items-center gap-1"
                            >
                                <History className="w-3.5 h-3.5" />
                                <span>Bitácora</span>
                            </Link>
                        </div>

                        {recent_activities.length === 0 ? (
                            <div className="p-8 text-center text-xs text-slate-400">
                                Sin registros de auditoría recientes.
                            </div>
                        ) : (
                            <div className="divide-y divide-slate-100 text-xs">
                                {recent_activities.map((act) => (
                                    <div key={act.id} className="p-3.5 space-y-1">
                                        <div className="flex items-center justify-between">
                                            <span className="font-bold text-slate-800 text-[11px]">
                                                {act.user_name}
                                            </span>
                                            <span className="text-[10px] text-slate-400 flex items-center gap-1">
                                                <Clock className="w-3 h-3" />
                                                {new Date(act.created_at).toLocaleTimeString([], {
                                                    hour: '2-digit',
                                                    minute: '2-digit',
                                                })}
                                            </span>
                                        </div>
                                        <p className="text-[11px] text-slate-600">
                                            <span className="font-semibold uppercase tracking-wider text-[10px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 mr-1.5">
                                                {act.module}
                                            </span>
                                            {act.subject_label || act.action}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
