import React, { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { ActivityLog } from '@/types';
import { History, Search, Filter, Clock, ShieldCheck, User as UserIcon } from 'lucide-react';

interface Props {
    logs: {
        data: ActivityLog[];
        links: { url: string | null; label: string; active: boolean }[];
        total: number;
    };
    users: { id: number; name: string }[];
    modules: string[];
    filters: {
        user_id?: string;
        module?: string;
        action?: string;
        search?: string;
    };
}

export default function Index({ logs, users, modules, filters }: Props) {
    const [userId, setUserId] = useState(filters.user_id || '');
    const [module, setModule] = useState(filters.module || '');
    const [action, setAction] = useState(filters.action || '');
    const [search, setSearch] = useState(filters.search || '');

    const handleFilter = (e?: React.FormEvent) => {
        if (e) e.preventDefault();
        router.get(
            route('admin.activity.index'),
            { user_id: userId, module, action, search },
            { preserveState: true, replace: true }
        );
    };

    const handleReset = () => {
        setUserId('');
        setModule('');
        setAction('');
        setSearch('');
        router.get(route('admin.activity.index'));
    };

    const getActionBadge = (act: string) => {
        switch (act) {
            case 'created':
                return 'bg-emerald-50 text-emerald-700 border-emerald-200';
            case 'updated':
                return 'bg-blue-50 text-blue-700 border-blue-200';
            case 'deleted':
                return 'bg-red-50 text-red-700 border-red-200';
            case 'published':
                return 'bg-purple-50 text-purple-700 border-purple-200';
            case 'login':
                return 'bg-amber-50 text-amber-700 border-amber-200';
            case 'logout':
                return 'bg-slate-100 text-slate-700 border-slate-200';
            default:
                return 'bg-slate-50 text-slate-700 border-slate-200';
        }
    };

    return (
        <AdminLayout
            header={
                <div>
                    <h1 className="text-lg font-black text-slate-900 font-heading">Historial de Auditoría</h1>
                    <p className="text-xs text-slate-500">Trazabilidad inmutable de actividades administrativas</p>
                </div>
            }
        >
            <Head title="Auditoría — Plásticos JalMex" />

            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <p className="text-xs text-slate-600 font-medium">
                        Registro de quién, cuándo y qué acción se realizó sobre el catálogo.
                    </p>
                    <span className="text-xs font-bold text-slate-700">
                        {logs.total} eventos registrados
                    </span>
                </div>

                {/* Filters */}
                <form
                    onSubmit={handleFilter}
                    className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs"
                >
                    <div className="relative">
                        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Buscar elemento o IP..."
                            className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-jalmex-700"
                        />
                    </div>

                    <div>
                        <select
                            value={userId}
                            onChange={(e) => setUserId(e.target.value)}
                            className="w-full py-2 px-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-jalmex-700"
                        >
                            <option value="">Todos los Usuarios</option>
                            {users.map((u) => (
                                <option key={u.id} value={u.id}>
                                    {u.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <select
                            value={module}
                            onChange={(e) => setModule(e.target.value)}
                            className="w-full py-2 px-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-jalmex-700"
                        >
                            <option value="">Todos los Módulos</option>
                            {modules.map((m) => (
                                <option key={m} value={m}>
                                    {m.toUpperCase()}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="flex items-center gap-2">
                        <select
                            value={action}
                            onChange={(e) => setAction(e.target.value)}
                            className="flex-1 py-2 px-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-jalmex-700"
                        >
                            <option value="">Todas las Acciones</option>
                            <option value="created">Creación</option>
                            <option value="updated">Edición</option>
                            <option value="deleted">Eliminación</option>
                            <option value="published">Publicación</option>
                            <option value="login">Inicio de Sesión</option>
                            <option value="logout">Cierre de Sesión</option>
                        </select>
                        <button
                            type="submit"
                            className="px-3.5 py-2 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition"
                        >
                            <Filter className="w-4 h-4" />
                        </button>
                        {(search || userId || module || action) && (
                            <button
                                type="button"
                                onClick={handleReset}
                                className="px-2.5 py-2 text-slate-500 hover:text-slate-800 text-[11px]"
                            >
                                Limpiar
                            </button>
                        )}
                    </div>
                </form>

                {/* Table */}
                <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden text-xs">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-slate-600">
                            <thead className="bg-slate-50 text-[10px] uppercase font-bold text-slate-500 border-b border-slate-200">
                                <tr>
                                    <th className="p-4">Usuario</th>
                                    <th className="p-4">Acción</th>
                                    <th className="p-4">Módulo</th>
                                    <th className="p-4">Elemento Afectado</th>
                                    <th className="p-4">Dirección IP</th>
                                    <th className="p-4">Fecha y Hora</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 font-medium">
                                {logs.data.length === 0 ? (
                                    <tr>
                                        <td colSpan={6} className="p-8 text-center text-slate-400">
                                            Sin registros que coincidan con los filtros.
                                        </td>
                                    </tr>
                                ) : (
                                    logs.data.map((log) => (
                                        <tr key={log.id} className="hover:bg-slate-50/80 transition">
                                            <td className="p-4 font-bold text-slate-900">
                                                <div className="flex items-center gap-2">
                                                    <UserIcon className="w-3.5 h-3.5 text-slate-400" />
                                                    <span>{log.user_name}</span>
                                                </div>
                                            </td>
                                            <td className="p-4">
                                                <span
                                                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${getActionBadge(
                                                        log.action
                                                    )}`}
                                                >
                                                    {log.action}
                                                </span>
                                            </td>
                                            <td className="p-4 font-mono font-semibold text-slate-700 uppercase text-[10px]">
                                                {log.module}
                                            </td>
                                            <td className="p-4 text-slate-800 max-w-sm truncate">
                                                {log.subject_label || `ID #${log.subject_id || '—'}`}
                                            </td>
                                            <td className="p-4 font-mono text-[11px] text-slate-400">
                                                {log.ip_address || '—'}
                                            </td>
                                            <td className="p-4 text-slate-500 text-[11px]">
                                                {new Date(log.created_at).toLocaleString()}
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>

                    {logs.links.length > 3 && (
                        <div className="p-4 border-t border-slate-100 flex items-center justify-center gap-1">
                            {logs.links.map((link, i) => (
                                <Link
                                    key={i}
                                    href={link.url || '#'}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                                        link.active
                                            ? 'bg-jalmex-700 text-white'
                                            : link.url
                                            ? 'text-slate-600 hover:bg-slate-100'
                                            : 'text-slate-300 pointer-events-none'
                                    }`}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </AdminLayout>
    );
}
