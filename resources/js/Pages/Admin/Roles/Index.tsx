import React, { useState } from 'react';
import { Head, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Role, Permission } from '@/types';
import { ShieldCheck, ShieldAlert, Check, Lock } from 'lucide-react';

interface Props {
    roles: Role[];
    permissions_by_module: Record<string, Permission[]>;
}

export default function Index({ roles, permissions_by_module }: Props) {
    const [selectedRole, setSelectedRole] = useState<Role>(roles[0] || null);
    const [assignedPermissions, setAssignedPermissions] = useState<number[]>(() => {
        return selectedRole?.permissions?.map((p) => p.id) || [];
    });

    const handleSelectRole = (r: Role) => {
        setSelectedRole(r);
        setAssignedPermissions(r.permissions?.map((p) => p.id) || []);
    };

    const togglePermission = (permId: number) => {
        if (selectedRole.slug === 'super_admin') return;

        if (assignedPermissions.includes(permId)) {
            setAssignedPermissions(assignedPermissions.filter((id) => id !== permId));
        } else {
            setAssignedPermissions([...assignedPermissions, permId]);
        }
    };

    const savePermissions = () => {
        if (selectedRole.slug === 'super_admin') return;

        router.put(
            route('admin.roles.permissions', selectedRole.id),
            { permissions: assignedPermissions },
            { preserveScroll: true }
        );
    };

    return (
        <AdminLayout
            header={
                <div>
                    <h1 className="text-lg font-black text-slate-900 font-heading">Roles y Permisos (RBAC)</h1>
                    <p className="text-xs text-slate-500">Matriz de privilegios por perfil de usuario</p>
                </div>
            }
        >
            <Head title="Roles y Permisos — Plásticos JalMex" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-xs">
                {/* Left: Role Selector (4/12) */}
                <div className="lg:col-span-4 space-y-4">
                    <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-sm space-y-3">
                        <h2 className="font-bold text-sm text-slate-900 font-heading">Perfiles del Sistema</h2>
                        <div className="space-y-2">
                            {roles.map((r) => (
                                <button
                                    key={r.id}
                                    onClick={() => handleSelectRole(r)}
                                    className={`w-full text-left p-3.5 rounded-2xl border transition ${
                                        selectedRole.id === r.id
                                            ? 'border-jalmex-700 bg-jalmex-50/60 ring-2 ring-jalmex-200'
                                            : 'border-slate-200 hover:bg-slate-50'
                                    }`}
                                >
                                    <div className="flex items-center justify-between">
                                        <span className="font-extrabold text-slate-900">{r.name}</span>
                                        <span className="text-[10px] font-mono text-slate-400">/{r.slug}</span>
                                    </div>
                                    <p className="text-[11px] text-slate-500 mt-1 leading-snug">{r.description}</p>
                                    <div className="mt-2 text-[10px] text-slate-400 font-semibold">
                                        ● {r.users_count || 0} usuarios con este rol
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>

                    {selectedRole.slug === 'super_admin' ? (
                        <div className="p-4 rounded-2xl bg-purple-50 border border-purple-200 text-purple-900 space-y-1">
                            <span className="font-bold flex items-center gap-1.5 text-xs text-purple-800">
                                <Lock className="w-4 h-4" /> Rol Inmutable
                            </span>
                            <p className="text-[11px] leading-relaxed">
                                El Superadministrador dispone de acceso supremo a todos los módulos. Sus permisos no pueden ser revocados por seguridad.
                            </p>
                        </div>
                    ) : (
                        <button
                            onClick={savePermissions}
                            className="w-full py-3 rounded-2xl bg-jalmex-700 hover:bg-jalmex-800 text-white font-extrabold text-xs shadow-md transition"
                        >
                            Guardar Permisos para {selectedRole.name}
                        </button>
                    )}
                </div>

                {/* Right: Permission Matrix by Module (8/12) */}
                <div className="lg:col-span-8 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-6">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                        <div>
                            <h3 className="font-bold text-sm text-slate-900 font-heading">
                                Matriz de Facultades para: <span className="text-jalmex-700">{selectedRole.name}</span>
                            </h3>
                            <p className="text-[11px] text-slate-500">Marque o desmarque las acciones autorizadas</p>
                        </div>
                        {selectedRole.slug !== 'super_admin' && (
                            <button
                                onClick={savePermissions}
                                className="px-4 py-2 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition"
                            >
                                Aplicar Cambios
                            </button>
                        )}
                    </div>

                    <div className="space-y-6">
                        {Object.entries(permissions_by_module).map(([moduleName, perms]) => (
                            <div key={moduleName} className="space-y-2">
                                <span className="text-[11px] font-black uppercase tracking-wider text-slate-400 block border-b border-slate-100 pb-1">
                                    Módulo: {moduleName}
                                </span>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                    {perms.map((p) => {
                                        const isChecked =
                                            selectedRole.slug === 'super_admin' ||
                                            assignedPermissions.includes(p.id);

                                        return (
                                            <label
                                                key={p.id}
                                                className={`flex items-start gap-2.5 p-2.5 rounded-xl border transition cursor-pointer ${
                                                    isChecked
                                                        ? 'bg-slate-50 border-slate-300'
                                                        : 'border-slate-100 text-slate-400'
                                                }`}
                                            >
                                                <input
                                                    type="checkbox"
                                                    checked={isChecked}
                                                    disabled={selectedRole.slug === 'super_admin'}
                                                    onChange={() => togglePermission(p.id)}
                                                    className="rounded text-jalmex-700 focus:ring-jalmex-700 mt-0.5"
                                                />
                                                <div>
                                                    <span className="font-bold text-slate-800 block text-xs">
                                                        {p.name}
                                                    </span>
                                                    <span className="text-[10px] text-slate-400 font-mono block">
                                                        {p.slug}
                                                    </span>
                                                </div>
                                            </label>
                                        );
                                    })}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
