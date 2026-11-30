import React, { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Product, Category } from '@/types';
import {
    Plus,
    Search,
    Package,
    Edit2,
    Trash2,
    Eye,
    EyeOff,
    Check,
    X,
    Filter,
} from 'lucide-react';

interface Props {
    products: {
        data: Product[];
        links: { url: string | null; label: string; active: boolean }[];
        total: number;
    };
    categories: Category[];
    filters: {
        search?: string;
        category_id?: string;
        is_active?: string;
    };
}

export default function Index({ products, categories, filters }: Props) {
    const [search, setSearch] = useState(filters.search || '');
    const [categoryId, setCategoryId] = useState(filters.category_id || '');
    const [isActive, setIsActive] = useState(filters.is_active || '');
    const [deleteModalProduct, setDeleteModalProduct] = useState<Product | null>(null);

    const handleFilter = (e?: React.FormEvent) => {
        if (e) e.preventDefault();
        router.get(
            route('admin.products.index'),
            { search, category_id: categoryId, is_active: isActive },
            { preserveState: true, replace: true }
        );
    };

    const handleReset = () => {
        setSearch('');
        setCategoryId('');
        setIsActive('');
        router.get(route('admin.products.index'));
    };

    const confirmDelete = () => {
        if (!deleteModalProduct) return;
        router.delete(route('admin.products.destroy', deleteModalProduct.id), {
            onSuccess: () => setDeleteModalProduct(null),
        });
    };

    return (
        <AdminLayout
            header={
                <div>
                    <h1 className="text-lg font-black text-slate-900 font-heading">Catálogo de Productos</h1>
                    <p className="text-xs text-slate-500">Gestión de envases, códigos SKU y especificaciones</p>
                </div>
            }
        >
            <Head title="Productos — Plásticos JalMex" />

            <div className="space-y-6">
                {/* Top Action Bar */}
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <span className="text-xs font-bold text-slate-700">
                            Total Registrados: {products.total} envases
                        </span>
                    </div>

                    <Link
                        href={route('admin.products.create')}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-jalmex-700 hover:bg-jalmex-800 text-white font-extrabold text-xs shadow-md transition"
                    >
                        <Plus className="w-4 h-4" />
                        <span>Nuevo Producto</span>
                    </Link>
                </div>

                {/* Filters Box */}
                <form
                    onSubmit={handleFilter}
                    className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs"
                >
                    <div className="relative sm:col-span-2">
                        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Buscar por nombre, código SKU o resina..."
                            className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-jalmex-700"
                        />
                    </div>

                    <div>
                        <select
                            value={categoryId}
                            onChange={(e) => setCategoryId(e.target.value)}
                            className="w-full py-2 px-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-jalmex-700 text-slate-700 font-medium"
                        >
                            <option value="">Todas las Categorías</option>
                            {categories.map((cat) => (
                                <option key={cat.id} value={cat.id}>
                                    {cat.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="flex items-center gap-2">
                        <select
                            value={isActive}
                            onChange={(e) => setIsActive(e.target.value)}
                            className="flex-1 py-2 px-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-jalmex-700 text-slate-700 font-medium"
                        >
                            <option value="">Todos los Estados</option>
                            <option value="1">Publicados</option>
                            <option value="0">Borradores</option>
                        </select>
                        <button
                            type="submit"
                            className="px-3.5 py-2 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition"
                            title="Filtrar"
                        >
                            <Filter className="w-4 h-4" />
                        </button>
                        {(search || categoryId || isActive) && (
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

                {/* Table Data */}
                <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden text-xs">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-slate-600">
                            <thead className="bg-slate-50 text-[10px] uppercase font-bold text-slate-500 border-b border-slate-200">
                                <tr>
                                    <th className="p-4">Foto</th>
                                    <th className="p-4">Código SKU</th>
                                    <th className="p-4">Nombre Comercial</th>
                                    <th className="p-4">Categoría</th>
                                    <th className="p-4">Capacidad / Rosca</th>
                                    <th className="p-4 text-center">Destacado</th>
                                    <th className="p-4 text-center">Estado</th>
                                    <th className="p-4 text-right">Acciones</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 font-medium">
                                {products.data.length === 0 ? (
                                    <tr>
                                        <td colSpan={8} className="p-8 text-center text-slate-400">
                                            No se encontraron productos que coincidan con la búsqueda.
                                        </td>
                                    </tr>
                                ) : (
                                    products.data.map((product) => (
                                        <tr key={product.id} className="hover:bg-slate-50/80 transition">
                                            <td className="p-4">
                                                <div className="w-12 h-12 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center overflow-hidden flex-shrink-0">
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
                                            </td>
                                            <td className="p-4 font-mono font-bold text-slate-900">
                                                {product.sku}
                                            </td>
                                            <td className="p-4 font-bold text-slate-900 max-w-xs truncate">
                                                {product.name}
                                            </td>
                                            <td className="p-4 text-slate-600">
                                                <div>{product.category?.name || '—'}</div>
                                                {product.subcategory && (
                                                    <div className="text-[10px] text-slate-400">
                                                        › {product.subcategory.name}
                                                    </div>
                                                )}
                                            </td>
                                            <td className="p-4 text-slate-600">
                                                <div>{product.capacity_volume || '—'}</div>
                                                <div className="text-[10px] text-slate-400">{product.neck_finish || ''}</div>
                                            </td>
                                            <td className="p-4 text-center">
                                                {product.is_featured ? (
                                                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
                                                        ★ Sí
                                                    </span>
                                                ) : (
                                                    <span className="text-slate-300 text-[10px]">—</span>
                                                )}
                                            </td>
                                            <td className="p-4 text-center">
                                                <Link
                                                    href={route('admin.products.toggle-publish', product.id)}
                                                    method="patch"
                                                    as="button"
                                                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold transition ${
                                                        product.is_active
                                                            ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                                                            : 'bg-amber-50 text-amber-700 hover:bg-amber-100'
                                                    }`}
                                                    title="Haz clic para alternar estado"
                                                >
                                                    {product.is_active ? (
                                                        <>
                                                            <Eye className="w-3 h-3" /> Publicado
                                                        </>
                                                    ) : (
                                                        <>
                                                            <EyeOff className="w-3 h-3" /> Borrador
                                                        </>
                                                    )}
                                                </Link>
                                            </td>
                                            <td className="p-4 text-right space-x-1">
                                                <Link
                                                    href={route('admin.products.edit', product.id)}
                                                    className="p-1.5 rounded-lg text-slate-600 hover:text-jalmex-700 hover:bg-slate-100 inline-block transition"
                                                    title="Editar producto y fotos"
                                                >
                                                    <Edit2 className="w-4 h-4" />
                                                </Link>
                                                <button
                                                    onClick={() => setDeleteModalProduct(product)}
                                                    className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 inline-block transition"
                                                    title="Eliminar producto"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    {products.links.length > 3 && (
                        <div className="p-4 border-t border-slate-100 flex items-center justify-center gap-1">
                            {products.links.map((link, i) => (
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

            {/* Modal Confirm Delete */}
            {deleteModalProduct && (
                <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
                    <div className="bg-white rounded-3xl max-w-sm w-full p-6 space-y-4 shadow-2xl animate-in zoom-in duration-150">
                        <div className="w-12 h-12 rounded-2xl bg-red-100 text-red-600 flex items-center justify-center mx-auto">
                            <Trash2 className="w-6 h-6" />
                        </div>
                        <div className="text-center space-y-1">
                            <h3 className="font-bold text-base text-slate-900 font-heading">¿Eliminar Producto?</h3>
                            <p className="text-xs text-slate-500">
                                Esta acción eliminará permanentemente{' '}
                                <strong className="text-slate-800">
                                    {deleteModalProduct.name} ({deleteModalProduct.sku})
                                </strong>{' '}
                                y todas sus fotografías de la base de datos y del disco.
                            </p>
                        </div>
                        <div className="flex items-center gap-2 pt-2">
                            <button
                                onClick={() => setDeleteModalProduct(null)}
                                className="flex-1 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50"
                            >
                                Cancelar
                            </button>
                            <button
                                onClick={confirmDelete}
                                className="flex-1 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold shadow-md"
                            >
                                Confirmar y Eliminar
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}
