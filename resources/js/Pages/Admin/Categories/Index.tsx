import React, { useState, FormEventHandler } from 'react';
import { Head, useForm, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Category } from '@/types';
import {
    Plus,
    FolderTree,
    Edit2,
    Trash2,
    Check,
    X,
    Eye,
    EyeOff,
    UploadCloud,
    Folder,
    CornerDownRight,
} from 'lucide-react';

interface Props {
    categories: Category[];
    all_categories: { id: number; name: string; parent_id: number | null }[];
}

export default function Index({ categories, all_categories }: Props) {
    const [modalOpen, setModalOpen] = useState(false);
    const [editingCategory, setEditingCategory] = useState<Category | null>(null);
    const [deleteModalCat, setDeleteModalCat] = useState<Category | null>(null);

    const { data, setData, post, processing, errors, reset } = useForm({
        _method: 'POST',
        id: null as number | null,
        name: '',
        slug: '',
        parent_id: '' as string,
        description: '',
        is_active: true,
        is_featured: false,
        order: 0,
        image: null as File | null,
    });

    const openCreateModal = (parentId: string = '') => {
        setEditingCategory(null);
        reset();
        setData({
            _method: 'POST',
            id: null,
            name: '',
            slug: '',
            parent_id: parentId,
            description: '',
            is_active: true,
            is_featured: false,
            order: 0,
            image: null,
        });
        setModalOpen(true);
    };

    const openEditModal = (cat: Category) => {
        setEditingCategory(cat);
        setData({
            _method: 'PUT',
            id: cat.id,
            name: cat.name,
            slug: cat.slug,
            parent_id: cat.parent_id ? cat.parent_id.toString() : '',
            description: cat.description || '',
            is_active: Boolean(cat.is_active),
            is_featured: Boolean(cat.is_featured),
            order: cat.order,
            image: null,
        });
        setModalOpen(true);
    };

    const submitCategory: FormEventHandler = (e) => {
        e.preventDefault();
        if (editingCategory) {
            post(route('admin.categories.update', editingCategory.id), {
                onSuccess: () => setModalOpen(false),
            });
        } else {
            post(route('admin.categories.store'), {
                onSuccess: () => setModalOpen(false),
            });
        }
    };

    const confirmDelete = () => {
        if (!deleteModalCat) return;
        router.delete(route('admin.categories.destroy', deleteModalCat.id), {
            onSuccess: () => setDeleteModalCat(null),
        });
    };

    return (
        <AdminLayout
            header={
                <div>
                    <h1 className="text-lg font-black text-slate-900 font-heading">Categorías y Subcategorías</h1>
                    <p className="text-xs text-slate-500">Organización y familias del catálogo</p>
                </div>
            }
        >
            <Head title="Categorías — Plásticos JalMex" />

            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <p className="text-xs text-slate-600 font-medium">
                        Administre las líneas principales y subfamilias de envases.
                    </p>
                    <button
                        onClick={() => openCreateModal('')}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-jalmex-700 hover:bg-jalmex-800 text-white font-extrabold text-xs shadow-md transition"
                    >
                        <Plus className="w-4 h-4" />
                        <span>Nueva Categoría</span>
                    </button>
                </div>

                {/* Categories List in Tree View */}
                <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden text-xs">
                    <div className="divide-y divide-slate-100">
                        {categories.length === 0 ? (
                            <div className="p-8 text-center text-slate-400">No hay categorías registradas.</div>
                        ) : (
                            categories.map((rootCat) => (
                                <div key={rootCat.id} className="p-4 space-y-3">
                                    {/* Root Category Row */}
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-xl bg-jalmex-50 text-jalmex-700 flex items-center justify-center font-bold">
                                                <Folder className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <div className="font-extrabold text-slate-900 text-sm flex items-center gap-2">
                                                    <span>{rootCat.name}</span>
                                                    {rootCat.is_featured && (
                                                        <span className="px-1.5 py-0.5 rounded bg-amber-50 text-amber-700 text-[10px] font-bold border border-amber-200">
                                                            ★ Portada
                                                        </span>
                                                    )}
                                                </div>
                                                <div className="text-[11px] text-slate-500 font-mono">
                                                    /{rootCat.slug} • {rootCat.products_count || 0} envases asociados
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-2">
                                            <span
                                                className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                                    rootCat.is_active
                                                        ? 'bg-emerald-50 text-emerald-700'
                                                        : 'bg-slate-100 text-slate-500'
                                                }`}
                                            >
                                                {rootCat.is_active ? 'Activa' : 'Pausada'}
                                            </span>

                                            <button
                                                onClick={() => openCreateModal(rootCat.id.toString())}
                                                className="px-2 py-1 rounded-lg bg-slate-50 hover:bg-slate-100 text-jalmex-700 text-[11px] font-bold transition"
                                                title="Agregar subcategoría hija"
                                            >
                                                + Subcategoría
                                            </button>

                                            <button
                                                onClick={() => openEditModal(rootCat)}
                                                className="p-1.5 rounded-lg text-slate-500 hover:text-jalmex-700 hover:bg-slate-100"
                                                title="Editar categoría"
                                            >
                                                <Edit2 className="w-4 h-4" />
                                            </button>

                                            <button
                                                onClick={() => setDeleteModalCat(rootCat)}
                                                className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50"
                                                title="Eliminar categoría"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>

                                    {/* Subcategories (Children) */}
                                    {rootCat.children && rootCat.children.length > 0 && (
                                        <div className="pl-6 sm:pl-10 space-y-2 border-l-2 border-slate-100 ml-5 my-2">
                                            {rootCat.children.map((sub) => (
                                                <div
                                                    key={sub.id}
                                                    className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50/70 border border-slate-100"
                                                >
                                                    <div className="flex items-center gap-2">
                                                        <CornerDownRight className="w-3.5 h-3.5 text-slate-400" />
                                                        <span className="font-bold text-slate-800">{sub.name}</span>
                                                        <span className="text-[10px] text-slate-400 font-mono">
                                                            ({sub.slug})
                                                        </span>
                                                        <span className="text-[10px] bg-white px-2 py-0.5 rounded border border-slate-200 text-slate-600 font-semibold">
                                                            {sub.products_count || 0} productos
                                                        </span>
                                                    </div>

                                                    <div className="flex items-center gap-1.5">
                                                        <button
                                                            onClick={() => openEditModal(sub)}
                                                            className="p-1 text-slate-400 hover:text-jalmex-700"
                                                        >
                                                            <Edit2 className="w-3.5 h-3.5" />
                                                        </button>
                                                        <button
                                                            onClick={() => setDeleteModalCat(sub)}
                                                            className="p-1 text-slate-400 hover:text-red-600"
                                                        >
                                                            <Trash2 className="w-3.5 h-3.5" />
                                                        </button>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>

            {/* Modal Crear / Editar Categoría */}
            {modalOpen && (
                <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
                    <div className="bg-white rounded-3xl max-w-lg w-full p-6 space-y-5 shadow-2xl animate-in zoom-in duration-150">
                        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                            <h3 className="font-bold text-base text-slate-900 font-heading">
                                {editingCategory ? `Editar Categoría: ${editingCategory.name}` : 'Nueva Categoría'}
                            </h3>
                            <button
                                onClick={() => setModalOpen(false)}
                                className="p-1 text-slate-400 hover:text-slate-600"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <form onSubmit={submitCategory} className="space-y-4 text-xs">
                            <div>
                                <label className="block font-bold text-slate-700 mb-1">Nombre *</label>
                                <input
                                    type="text"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    placeholder="Ej: Botellas PET"
                                    className="w-full py-2.5 px-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-jalmex-700 font-semibold"
                                    required
                                />
                                {errors.name && <p className="text-red-600 text-[11px] mt-1">{errors.name}</p>}
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="block font-bold text-slate-700 mb-1">Slug (URL)</label>
                                    <input
                                        type="text"
                                        value={data.slug}
                                        onChange={(e) => setData('slug', e.target.value)}
                                        placeholder="Auto-generado si se omite"
                                        className="w-full py-2.5 px-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-jalmex-700 font-mono"
                                    />
                                </div>
                                <div>
                                    <label className="block font-bold text-slate-700 mb-1">Categoría Padre</label>
                                    <select
                                        value={data.parent_id}
                                        onChange={(e) => setData('parent_id', e.target.value)}
                                        className="w-full py-2.5 px-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-jalmex-700 font-medium"
                                    >
                                        <option value="">Ninguna (Categoría Principal)</option>
                                        {all_categories
                                            .filter((c) => !editingCategory || c.id !== editingCategory.id)
                                            .map((c) => (
                                                <option key={c.id} value={c.id}>
                                                    {c.name}
                                                </option>
                                            ))}
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block font-bold text-slate-700 mb-1">Descripción</label>
                                <textarea
                                    value={data.description}
                                    onChange={(e) => setData('description', e.target.value)}
                                    rows={2}
                                    className="w-full py-2 px-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-jalmex-700"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="block font-bold text-slate-700 mb-1">Orden de Secuencia</label>
                                    <input
                                        type="number"
                                        value={data.order}
                                        onChange={(e) => setData('order', parseInt(e.target.value) || 0)}
                                        className="w-full py-2 px-3 rounded-xl border border-slate-200 text-xs"
                                    />
                                </div>
                                <div>
                                    <label className="block font-bold text-slate-700 mb-1">Fotografía / Icono</label>
                                    <input
                                        type="file"
                                        accept="image/jpeg,image/png,image/webp"
                                        onChange={(e) => setData('image', e.target.files ? e.target.files[0] : null)}
                                        className="w-full text-[11px] text-slate-500 file:py-1 file:px-2 file:rounded-lg file:border-0 file:bg-slate-100"
                                    />
                                </div>
                            </div>

                            <div className="flex items-center gap-6 pt-2">
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={data.is_active}
                                        onChange={(e) => setData('is_active', e.target.checked)}
                                        className="rounded text-jalmex-700"
                                    />
                                    <span className="font-bold text-slate-700">Activa en catálogo</span>
                                </label>
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={data.is_featured}
                                        onChange={(e) => setData('is_featured', e.target.checked)}
                                        className="rounded text-amber-600"
                                    />
                                    <span className="font-bold text-slate-700">Destacar en pastillas</span>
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
                                    {processing ? 'Guardando...' : 'Guardar Categoría'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Modal Confirm Delete */}
            {deleteModalCat && (
                <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
                    <div className="bg-white rounded-3xl max-w-sm w-full p-6 space-y-4 shadow-2xl animate-in zoom-in duration-150">
                        <div className="w-12 h-12 rounded-2xl bg-red-100 text-red-600 flex items-center justify-center mx-auto">
                            <Trash2 className="w-6 h-6" />
                        </div>
                        <div className="text-center space-y-1">
                            <h3 className="font-bold text-base text-slate-900 font-heading">¿Eliminar Categoría?</h3>
                            <p className="text-xs text-slate-500">
                                Se eliminará la categoría{' '}
                                <strong className="text-slate-800">{deleteModalCat.name}</strong>.
                                Solo procederá si no tiene productos ni subcategorías activas.
                            </p>
                        </div>
                        <div className="flex items-center gap-2 pt-2">
                            <button
                                onClick={() => setDeleteModalCat(null)}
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
