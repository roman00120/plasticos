import React, { useState, FormEventHandler } from 'react';
import { Head, useForm, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { User, Role } from '@/types';
import {
    Plus,
    Users,
    Edit2,
    Trash2,
    CheckCircle2,
    XCircle,
    Key,
    Shield,
    X,
    UserCheck,
    UserX,
} from 'lucide-react';

interface Props {
    users: {
        data: User[];
        links: { url: string | null; label: string; active: boolean }[];
        total: number;
    };
    roles: Role[];
    filters: {
        search?: string;
        role_id?: string;
    };
}

export default function Index({ users, roles }: Props) {
    const [modalOpen, setModalOpen] = useState(false);
    const [editingUser, setEditingUser] = useState<User | null>(null);
    const [deleteModalUser, setDeleteModalUser] = useState<User | null>(null);

    const { data, setData, post, processing, errors, reset } = useForm({
        _method: 'POST',
        id: null as number | null,
        name: '',
        email: '',
        password: '',
        role_id: '' as string,
        is_active: true,
    });

    const openCreateModal = () => {
        setEditingUser(null);
        reset();
        setData({
            _method: 'POST',
            id: null,
            name: '',
            email: '',
            password: '',
            role_id: roles.length > 0 ? roles[0].id.toString() : '',
            is_active: true,
        });
        setModalOpen(true);
    };

    const openEditModal = (u: User) => {
        setEditingUser(u);
        setData({
            _method: 'PUT',
            id: u.id,
            name: u.name,
            email: u.email,
            password: '',
            role_id: u.role ? u.role.id.toString() : '',
            is_active: Boolean(u.is_active),
        });
        setModalOpen(true);
    };

    const submitUser: FormEventHandler = (e) => {
        e.preventDefault();
        if (editingUser) {
            post(route('admin.users.update', editingUser.id), {
                onSuccess: () => setModalOpen(false),
            });
        } else {
            post(route('admin.users.store'), {
                onSuccess: () => setModalOpen(false),
            });
        }
    };

    const toggleStatus = (userId: number) => {
        router.patch(route('admin.users.toggle-status', userId), {}, { preserveScroll: true });
    };

    const confirmDelete = () => {
        if (!deleteModalUser) return;
        router.delete(route('admin.users.destroy', deleteModalUser.id), {
            onSuccess: () => setDeleteModalUser(null),
        });
    };

    return (
        <AdminLayout
            header={
                <div>
                    <h1 className="text-lg font-black text-slate-900 font-heading">Gestión de Usuarios</h1>
                    <p className="text-xs text-slate-500">Administradores y operadores del catálogo</p>
                </div>
            }
        >
            <Head title="Usuarios — Plásticos JalMex" />

            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <p className="text-xs text-slate-600 font-medium">
                        Control de accesos y asignación de perfiles (RBAC).
                    </p>
                    <button
                        onClick={openCreateModal}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-jalmex-700 hover:bg-jalmex-800 text-white font-extrabold text-xs shadow-md transition"
                    >
                        <Plus className="w-4 h-4" />
                        <span>Nuevo Administrador</span>
                    </button>
                </div>

                {/* Table */}
                <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden text-xs">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-slate-600">
                            <thead className="bg-slate-50 text-[10px] uppercase font-bold text-slate-500 border-b border-slate-200">
                                <tr>
                                    <th className="p-4">Nombre</th>
                                    <th className="p-4">Correo Electrónico</th>
                                    <th className="p-4">Rol Asignado</th>
                                    <th className="p-4 text-center">Estado</th>
                                    <th className="p-4">Último Acceso</th>
                                    <th className="p-4 text-right">Acciones</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 font-medium">
                                {users.data.map((userItem) => (
                                    <tr key={userItem.id} className="hover:bg-slate-50/80 transition">
                                        <td className="p-4 font-bold text-slate-900">
                                            {userItem.name}
                                        </td>
                                        <td className="p-4 text-slate-600 font-mono">
                                            {userItem.email}
                                        </td>
                                        <td className="p-4">
                                            <span
                                                className={`px-2.5 py-1 rounded-lg text-[10px] font-bold ${
                                                    userItem.role?.slug === 'super_admin'
                                                        ? 'bg-purple-100 text-purple-800'
                                                        : userItem.role?.slug === 'admin'
                                                        ? 'bg-blue-100 text-blue-800'
                                                        : 'bg-slate-100 text-slate-700'
                                                }`}
                                            >
                                                {userItem.role?.name || 'Sin rol'}
                                            </span>
                                        </td>
                                        <td className="p-4 text-center">
                                            <button
                                                onClick={() => toggleStatus(userItem.id)}
                                                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold transition ${
                                                    userItem.is_active
                                                        ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                                                        : 'bg-red-50 text-red-700 hover:bg-red-100'
                                                }`}
                                                title="Alternar estado activo/suspendido"
                                            >
                                                {userItem.is_active ? (
                                                    <>
                                                        <UserCheck className="w-3 h-3" /> Activo
                                                    </>
                                                ) : (
                                                    <>
                                                        <UserX className="w-3 h-3" /> Suspendido
                                                    </>
                                                )}
                                            </button>
                                        </td>
                                        <td className="p-4 text-[11px] text-slate-400">
                                            {userItem.last_login_at
                                                ? new Date(userItem.last_login_at).toLocaleString()
                                                : 'Sin accesos registrados'}
                                        </td>
                                        <td className="p-4 text-right space-x-1">
                                            <button
                                                onClick={() => openEditModal(userItem)}
                                                className="p-1.5 rounded-lg text-slate-500 hover:text-jalmex-700 hover:bg-slate-100"
                                                title="Editar usuario o contraseña"
                                            >
                                                <Edit2 className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={() => setDeleteModalUser(userItem)}
                                                className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50"
                                                title="Eliminar usuario"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Modal Crear / Editar Usuario */}
            {modalOpen && (
                <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
                    <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl animate-in zoom-in duration-150">
                        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                            <h3 className="font-bold text-base text-slate-900 font-heading">
                                {editingUser ? `Editar: ${editingUser.name}` : 'Nuevo Usuario Administrador'}
                            </h3>
                            <button
                                onClick={() => setModalOpen(false)}
                                className="p-1 text-slate-400 hover:text-slate-600"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <form onSubmit={submitUser} className="space-y-4 text-xs">
                            <div>
                                <label className="block font-bold text-slate-700 mb-1">Nombre Completo *</label>
                                <input
                                    type="text"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    placeholder="Ej: Lic. Carlos Mendoza"
                                    className="w-full py-2.5 px-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-jalmex-700"
                                    required
                                />
                                {errors.name && <p className="text-red-600 text-[11px] mt-1">{errors.name}</p>}
                            </div>

                            <div>
                                <label className="block font-bold text-slate-700 mb-1">Correo Electrónico *</label>
                                <input
                                    type="email"
                                    value={data.email}
                                    onChange={(e) => setData('email', e.target.value)}
                                    placeholder="usuario@plasticosjalmex.com"
                                    className="w-full py-2.5 px-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-jalmex-700"
                                    required
                                />
                                {errors.email && <p className="text-red-600 text-[11px] mt-1">{errors.email}</p>}
                            </div>

                            <div>
                                <label className="block font-bold text-slate-700 mb-1">
                                    {editingUser ? 'Contraseña (Dejar en blanco para no cambiar)' : 'Contraseña *'}
                                </label>
                                <input
                                    type="password"
                                    value={data.password}
                                    onChange={(e) => setData('password', e.target.value)}
                                    placeholder="Mínimo 8 caracteres"
                                    className="w-full py-2.5 px-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-jalmex-700"
                                    required={!editingUser}
                                />
                                {errors.password && <p className="text-red-600 text-[11px] mt-1">{errors.password}</p>}
                            </div>

                            <div>
                                <label className="block font-bold text-slate-700 mb-1">Rol en el Sistema *</label>
                                <select
                                    value={data.role_id}
                                    onChange={(e) => setData('role_id', e.target.value)}
                                    className="w-full py-2.5 px-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-jalmex-700 font-semibold text-slate-700"
                                    required
                                >
                                    {roles.map((r) => (
                                        <option key={r.id} value={r.id}>
                                            {r.name} — {r.description}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="pt-2">
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={data.is_active}
                                        onChange={(e) => setData('is_active', e.target.checked)}
                                        className="rounded text-jalmex-700"
                                    />
                                    <span className="font-bold text-slate-700">Cuenta activa</span>
                                </label>
                            </div>

                            <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                                <button
                                    type="button"
                                    onClick={() => setModalOpen(false)}
                                    className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-600"
                                >
                                    Cancelar
                                </button>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="px-5 py-2 rounded-xl bg-jalmex-700 hover:bg-jalmex-800 text-white font-bold text-xs shadow-md"
                                >
                                    {processing ? 'Guardando...' : 'Guardar Usuario'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Modal Confirm Delete */}
            {deleteModalUser && (
                <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
                    <div className="bg-white rounded-3xl max-w-sm w-full p-6 space-y-4 shadow-2xl animate-in zoom-in duration-150">
                        <div className="w-12 h-12 rounded-2xl bg-red-100 text-red-600 flex items-center justify-center mx-auto">
                            <Trash2 className="w-6 h-6" />
                        </div>
                        <div className="text-center space-y-1">
                            <h3 className="font-bold text-base text-slate-900 font-heading">¿Eliminar Usuario?</h3>
                            <p className="text-xs text-slate-500">
                                Se eliminará la cuenta de{' '}
                                <strong className="text-slate-800">{deleteModalUser.email}</strong>.
                                El sistema rechazará la acción si se trata del último Superadministrador activo.
                            </p>
                        </div>
                        <div className="flex items-center gap-2 pt-2">
                            <button
                                onClick={() => setDeleteModalUser(null)}
                                className="flex-1 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700"
                            >
                                Cancelar
                            </button>
                            <button
                                onClick={confirmDelete}
                                className="flex-1 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold shadow-md"
                            >
                                Confirmar
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}
