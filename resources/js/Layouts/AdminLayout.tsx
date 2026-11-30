import React, { useState, PropsWithChildren, ReactNode } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { PageProps } from '@/types';
import {
    LayoutDashboard,
    Package,
    FolderTree,
    Users,
    ShieldCheck,
    Settings,
    History,
    LogOut,
    Menu,
    X,
    ExternalLink,
    CheckCircle2,
    AlertCircle,
    User as UserIcon,
} from 'lucide-react';

interface Props {
    header?: ReactNode;
}

export default function AdminLayout({ header, children }: PropsWithChildren<Props>) {
    const { auth, flash, company_settings } = usePage<PageProps>().props;
    const user = auth.user;
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const hasPermission = (permission: string) => {
        if (!user) return false;
        if (user.role?.slug === 'super_admin') return true;
        return user.permissions?.includes('*') || user.permissions?.includes(permission);
    };

    const navigation = [
        {
            name: 'Dashboard',
            href: route('admin.dashboard'),
            icon: LayoutDashboard,
            current: route().current('admin.dashboard'),
            show: true,
        },
        {
            name: 'Productos',
            href: route('admin.products.index'),
            icon: Package,
            current: route().current('admin.products.*'),
            show: hasPermission('products.view'),
        },
        {
            name: 'Categorías',
            href: route('admin.categories.index'),
            icon: FolderTree,
            current: route().current('admin.categories.*'),
            show: hasPermission('categories.view'),
        },
        {
            name: 'Usuarios',
            href: route('admin.users.index'),
            icon: Users,
            current: route().current('admin.users.*'),
            show: hasPermission('users.view'),
        },
        {
            name: 'Roles y Permisos',
            href: route('admin.roles.index'),
            icon: ShieldCheck,
            current: route().current('admin.roles.*'),
            show: hasPermission('roles.view'),
        },
        {
            name: 'Configuración',
            href: route('admin.settings.index'),
            icon: Settings,
            current: route().current('admin.settings.*'),
            show: hasPermission('settings.view'),
        },
        {
            name: 'Auditoría',
            href: route('admin.activity.index'),
            icon: History,
            current: route().current('admin.activity.*'),
            show: hasPermission('activity.view'),
        },
    ];

    return (
        <div className="min-h-screen bg-slate-100 flex flex-col font-sans">
            {/* Mobile Sidebar Overlay */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-sm lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Sidebar Desktop & Mobile */}
            <aside
                className={`fixed top-0 bottom-0 left-0 z-50 w-64 bg-slate-900 text-white flex flex-col transition-transform duration-300 ease-in-out lg:translate-x-0 ${
                    sidebarOpen ? 'translate-x-0' : '-translate-x-full'
                }`}
            >
                {/* Brand Header */}
                <div className="h-16 px-6 bg-slate-950 flex items-center justify-between border-b border-slate-800">
                    <div className="flex items-center gap-2.5">
                        <div className="flex items-center -space-x-1.5">
                            <span className="w-6 h-6 rounded-full bg-accent-600 block shadow-sm" />
                            <span className="w-6 h-6 rounded-full bg-jalmex-700 block shadow-sm" />
                        </div>
                        <div>
                            <span className="font-heading font-black text-lg tracking-tight leading-none block">
                                Plásticos<span className="text-jalmex-500">JalMex</span>
                            </span>
                            <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">
                                Panel Administrativo
                            </span>
                        </div>
                    </div>
                    <button
                        className="p-1 rounded-lg text-slate-400 hover:text-white lg:hidden"
                        onClick={() => setSidebarOpen(false)}
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* User Info Capsule */}
                <div className="p-4 border-b border-slate-800 bg-slate-900/50">
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-jalmex-700 flex items-center justify-center text-white font-bold text-sm shadow">
                            <UserIcon className="w-5 h-5" />
                        </div>
                        <div className="overflow-hidden">
                            <div className="font-bold text-xs text-white truncate">{user?.name}</div>
                            <div className="inline-block px-1.5 py-0.5 rounded text-[10px] font-semibold bg-emerald-900/60 text-emerald-300 mt-0.5">
                                {user?.role?.name || 'Administrador'}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Nav Links */}
                <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
                    {navigation
                        .filter((item) => item.show)
                        .map((item) => {
                            const Icon = item.icon;
                            return (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition ${
                                        item.current
                                            ? 'bg-jalmex-700 text-white shadow-md'
                                            : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                                    }`}
                                >
                                    <Icon className="w-4 h-4 flex-shrink-0" />
                                    <span>{item.name}</span>
                                </Link>
                            );
                        })}
                </nav>

                {/* Footer Sidebar */}
                <div className="p-3 border-t border-slate-800 bg-slate-950/60 space-y-2">
                    <a
                        href="/docs/phase-1/prototype.html"
                        target="_blank"
                        className="flex items-center justify-between px-3 py-2 rounded-lg text-[11px] text-slate-400 hover:text-white hover:bg-slate-800 transition"
                    >
                        <span className="flex items-center gap-2">
                            <ExternalLink className="w-3.5 h-3.5" />
                            Ver Catálogo Prototipo
                        </span>
                        <span className="text-[10px] bg-slate-800 px-1.5 py-0.5 rounded text-slate-300">HTML</span>
                    </a>
                    <Link
                        href={route('logout')}
                        method="post"
                        as="button"
                        className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-[11px] font-bold text-accent-100 bg-accent-600/20 hover:bg-accent-600 hover:text-white transition"
                    >
                        <LogOut className="w-3.5 h-3.5" />
                        <span>Cerrar Sesión</span>
                    </Link>
                </div>
            </aside>

            {/* Main Content Area */}
            <div className="lg:pl-64 flex flex-col flex-1">
                {/* Topbar Navbar */}
                <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-8 flex items-center justify-between sticky top-0 z-30 shadow-sm">
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => setSidebarOpen(true)}
                            className="p-2 rounded-xl text-slate-600 hover:bg-slate-100 lg:hidden"
                        >
                            <Menu className="w-5 h-5" />
                        </button>
                        {header && <div>{header}</div>}
                    </div>

                    <div className="flex items-center gap-3">
                        <span className="hidden sm:inline-flex items-center gap-1.5 text-xs text-slate-500 font-medium bg-slate-50 px-3 py-1.5 rounded-full border border-slate-200">
                            <span className="w-2 h-2 rounded-full bg-emerald-500" />
                            WhatsApp Comercial: <strong className="text-slate-800">{company_settings?.whatsapp_number}</strong>
                        </span>
                    </div>
                </header>

                {/* Flash Messages */}
                {flash.success && (
                    <div className="max-w-7xl mx-auto w-full px-4 sm:px-8 pt-4">
                        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2 shadow-sm animate-in fade-in duration-200">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                            <span>{flash.success}</span>
                        </div>
                    </div>
                )}

                {flash.error && (
                    <div className="max-w-7xl mx-auto w-full px-4 sm:px-8 pt-4">
                        <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-xs font-semibold flex items-center gap-2 shadow-sm animate-in fade-in duration-200">
                            <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0" />
                            <span>{flash.error}</span>
                        </div>
                    </div>
                )}

                {/* Page Content */}
                <main className="p-4 sm:p-8 flex-1">{children}</main>
            </div>
        </div>
    );
}
