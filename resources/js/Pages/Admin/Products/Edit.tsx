import React, { useState, FormEventHandler } from 'react';
import { Head, Link, useForm, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Product, Category } from '@/types';
import {
    ArrowLeft,
    Package,
    Plus,
    Trash2,
    UploadCloud,
    Star,
    Check,
} from 'lucide-react';

interface Props {
    product: Product;
    categories: Category[];
}

export default function Edit({ product, categories }: Props) {
    const { data, setData, post, processing, errors } = useForm({
        _method: 'PUT',
        name: product.name,
        sku: product.sku,
        category_id: product.category_id.toString(),
        subcategory_id: product.subcategory_id ? product.subcategory_id.toString() : '',
        short_description: product.short_description || '',
        description: product.description || '',
        material_type: product.material_type || '',
        capacity_volume: product.capacity_volume || '',
        neck_finish: product.neck_finish || '',
        is_featured: Boolean(product.is_featured),
        is_active: Boolean(product.is_active),
        order: product.order,
        attributes: (product.attributes && product.attributes.length > 0)
            ? product.attributes.map((a) => ({ name: a.name, value: a.value }))
            : [{ name: '', value: '' }],
        images: [] as File[],
    });

    const [selectedCategory, setSelectedCategory] = useState<Category | null>(() => {
        return categories.find((c) => c.id === product.category_id) || null;
    });

    const handleCategoryChange = (catId: string) => {
        setData((prev) => ({ ...prev, category_id: catId, subcategory_id: '' }));
        const found = categories.find((c) => c.id.toString() === catId);
        setSelectedCategory(found || null);
    };

    const handleAddAttribute = () => {
        setData('attributes', [...data.attributes, { name: '', value: '' }]);
    };

    const handleRemoveAttribute = (index: number) => {
        const nextAttrs = [...data.attributes];
        nextAttrs.splice(index, 1);
        setData('attributes', nextAttrs);
    };

    const handleAttributeChange = (index: number, field: 'name' | 'value', val: string) => {
        const nextAttrs = [...data.attributes];
        nextAttrs[index][field] = val;
        setData('attributes', nextAttrs);
    };

    const handleFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!e.target.files) return;
        setData('images', Array.from(e.target.files));
    };

    const setPrimaryImage = (imageId: number) => {
        router.patch(route('admin.images.primary', imageId), {}, { preserveScroll: true });
    };

    const deleteImage = (imageId: number) => {
        if (confirm('¿Eliminar esta fotografía de la galería?')) {
            router.delete(route('admin.images.destroy', imageId), { preserveScroll: true });
        }
    };

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('admin.products.update', product.id));
    };

    return (
        <AdminLayout
            header={
                <div className="flex items-center gap-3">
                    <Link
                        href={route('admin.products.index')}
                        className="p-1.5 rounded-xl text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition"
                    >
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <div>
                        <h1 className="text-lg font-black text-slate-900 font-heading">
                            Editar: {product.name}
                        </h1>
                        <p className="text-xs text-slate-500 font-mono">SKU: {product.sku}</p>
                    </div>
                </div>
            }
        >
            <Head title={`Editar ${product.name} — Plásticos JalMex`} />

            <form onSubmit={submit} className="max-w-5xl mx-auto space-y-8">
                {/* 1. Información General */}
                <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-6">
                    <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
                        <h2 className="font-bold text-sm text-slate-900 font-heading flex items-center gap-2">
                            <Package className="w-4 h-4 text-jalmex-700" />
                            <span>1. Información Comercial</span>
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                        <div className="sm:col-span-2">
                            <label className="block font-bold text-slate-700 mb-1">
                                Nombre Comercial del Producto *
                            </label>
                            <input
                                type="text"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                className="w-full py-2.5 px-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-jalmex-700 font-semibold"
                                required
                            />
                            {errors.name && <p className="text-red-600 text-[11px] mt-1">{errors.name}</p>}
                        </div>

                        <div>
                            <label className="block font-bold text-slate-700 mb-1">
                                Código Único (SKU) *
                            </label>
                            <input
                                type="text"
                                value={data.sku}
                                onChange={(e) => setData('sku', e.target.value.toUpperCase())}
                                className="w-full py-2.5 px-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-jalmex-700 font-mono font-bold"
                                required
                            />
                            {errors.sku && <p className="text-red-600 text-[11px] mt-1">{errors.sku}</p>}
                        </div>

                        <div>
                            <label className="block font-bold text-slate-700 mb-1">
                                Categoría Principal *
                            </label>
                            <select
                                value={data.category_id}
                                onChange={(e) => handleCategoryChange(e.target.value)}
                                className="w-full py-2.5 px-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-jalmex-700 font-medium text-slate-700"
                                required
                            >
                                <option value="">Seleccione una categoría</option>
                                {categories.map((c) => (
                                    <option key={c.id} value={c.id}>
                                        {c.name}
                                    </option>
                                ))}
                            </select>
                            {errors.category_id && <p className="text-red-600 text-[11px] mt-1">{errors.category_id}</p>}
                        </div>

                        <div>
                            <label className="block font-bold text-slate-700 mb-1">
                                Subcategoría
                            </label>
                            <select
                                value={data.subcategory_id}
                                onChange={(e) => setData('subcategory_id', e.target.value)}
                                disabled={!selectedCategory || !selectedCategory.children || selectedCategory.children.length === 0}
                                className="w-full py-2.5 px-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-jalmex-700 font-medium text-slate-700 disabled:bg-slate-100 disabled:text-slate-400"
                            >
                                <option value="">Ninguna / No aplica</option>
                                {selectedCategory?.children?.map((sub) => (
                                    <option key={sub.id} value={sub.id}>
                                        {sub.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="block font-bold text-slate-700 mb-1">
                                Tipo de Resina / Material
                            </label>
                            <input
                                type="text"
                                value={data.material_type}
                                onChange={(e) => setData('material_type', e.target.value)}
                                className="w-full py-2.5 px-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-jalmex-700"
                            />
                        </div>

                        <div>
                            <label className="block font-bold text-slate-700 mb-1">
                                Capacidad Nominal
                            </label>
                            <input
                                type="text"
                                value={data.capacity_volume}
                                onChange={(e) => setData('capacity_volume', e.target.value)}
                                className="w-full py-2.5 px-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-jalmex-700"
                            />
                        </div>

                        <div>
                            <label className="block font-bold text-slate-700 mb-1">
                                Corona / Terminación de Rosca
                            </label>
                            <input
                                type="text"
                                value={data.neck_finish}
                                onChange={(e) => setData('neck_finish', e.target.value)}
                                className="w-full py-2.5 px-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-jalmex-700"
                            />
                        </div>

                        <div className="sm:col-span-2">
                            <label className="block font-bold text-slate-700 mb-1">
                                Resumen Breve
                            </label>
                            <input
                                type="text"
                                value={data.short_description}
                                onChange={(e) => setData('short_description', e.target.value)}
                                className="w-full py-2.5 px-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-jalmex-700"
                            />
                        </div>

                        <div className="sm:col-span-2">
                            <label className="block font-bold text-slate-700 mb-1">
                                Descripción Detallada
                            </label>
                            <textarea
                                value={data.description}
                                onChange={(e) => setData('description', e.target.value)}
                                rows={4}
                                className="w-full py-2.5 px-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-jalmex-700"
                            />
                        </div>

                        {/* Switches */}
                        <div className="sm:col-span-2 pt-3 border-t border-slate-100 flex flex-wrap items-center gap-8">
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={data.is_active}
                                    onChange={(e) => setData('is_active', e.target.checked)}
                                    className="rounded text-jalmex-700 focus:ring-jalmex-700 w-4 h-4"
                                />
                                <div>
                                    <span className="font-bold text-slate-800">Publicado</span>
                                    <p className="text-[10px] text-slate-500">Visible en el catálogo digital</p>
                                </div>
                            </label>

                            <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={data.is_featured}
                                    onChange={(e) => setData('is_featured', e.target.checked)}
                                    className="rounded text-amber-600 focus:ring-amber-600 w-4 h-4"
                                />
                                <div>
                                    <span className="font-bold text-slate-800">Destacado en Portada</span>
                                    <p className="text-[10px] text-slate-500">Aparecerá en el carrusel principal</p>
                                </div>
                            </label>
                        </div>
                    </div>
                </div>

                {/* 2. Galería Existente y Carga de Nuevas Fotos */}
                <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
                    <h2 className="font-bold text-sm text-slate-900 font-heading">
                        2. Galería de Fotografías del Envase
                    </h2>

                    {product.images && product.images.length > 0 && (
                        <div className="space-y-2">
                            <span className="text-xs font-bold text-slate-700 block">Fotografías Actuales:</span>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                                {product.images.map((img) => (
                                    <div
                                        key={img.id}
                                        className={`aspect-square bg-slate-50 rounded-2xl overflow-hidden border-2 relative group p-1 ${
                                            img.is_primary ? 'border-jalmex-700 ring-2 ring-jalmex-200' : 'border-slate-200'
                                        }`}
                                    >
                                        <img src={img.url} alt="Foto" className="w-full h-full object-cover rounded-xl" />
                                        {img.is_primary && (
                                            <span className="absolute top-2 left-2 bg-jalmex-700 text-white text-[9px] font-bold px-2 py-0.5 rounded shadow">
                                                Portada Principal
                                            </span>
                                        )}
                                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition rounded-xl flex items-center justify-center gap-2">
                                            {!img.is_primary && (
                                                <button
                                                    type="button"
                                                    onClick={() => setPrimaryImage(img.id)}
                                                    className="p-2 rounded-xl bg-white text-jalmex-700 hover:bg-slate-100 text-xs font-bold shadow"
                                                    title="Designar como foto de portada"
                                                >
                                                    <Star className="w-4 h-4 fill-current" />
                                                </button>
                                            )}
                                            <button
                                                type="button"
                                                onClick={() => deleteImage(img.id)}
                                                className="p-2 rounded-xl bg-red-600 text-white hover:bg-red-700 text-xs font-bold shadow"
                                                title="Eliminar foto"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    <div className="pt-2">
                        <label className="text-xs font-bold text-slate-700 block mb-1">
                            Agregar más fotografías:
                        </label>
                        <input
                            type="file"
                            multiple
                            accept="image/jpeg,image/png,image/webp"
                            onChange={handleFiles}
                            className="block w-full text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-jalmex-50 file:text-jalmex-700 hover:file:bg-jalmex-100 cursor-pointer"
                        />
                    </div>
                </div>

                {/* 3. Especificaciones Técnicas */}
                <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
                    <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
                        <div>
                            <h2 className="font-bold text-sm text-slate-900 font-heading">
                                3. Atributos Técnicos
                            </h2>
                            <p className="text-[11px] text-slate-500">Parámetros de la ficha técnica</p>
                        </div>
                        <button
                            type="button"
                            onClick={handleAddAttribute}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-jalmex-50 text-jalmex-700 hover:bg-jalmex-100 font-bold text-xs transition"
                        >
                            <Plus className="w-3.5 h-3.5" />
                            <span>Agregar Atributo</span>
                        </button>
                    </div>

                    <div className="space-y-3">
                        {data.attributes.map((attr, index) => (
                            <div key={index} className="flex items-center gap-3">
                                <input
                                    type="text"
                                    value={attr.name}
                                    onChange={(e) => handleAttributeChange(index, 'name', e.target.value)}
                                    placeholder="Nombre del parámetro (ej. Altura)"
                                    className="flex-1 py-2 px-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-jalmex-700 font-semibold"
                                />
                                <input
                                    type="text"
                                    value={attr.value}
                                    onChange={(e) => handleAttributeChange(index, 'value', e.target.value)}
                                    placeholder="Valor medible (ej. 198 mm)"
                                    className="flex-1 py-2 px-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-jalmex-700"
                                />
                                <button
                                    type="button"
                                    onClick={() => handleRemoveAttribute(index)}
                                    className="p-2 text-slate-400 hover:text-red-600 rounded-lg transition"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Bottom Actions */}
                <div className="flex items-center justify-end gap-3 pt-4">
                    <Link
                        href={route('admin.products.index')}
                        className="px-5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-100 transition"
                    >
                        Cancelar
                    </Link>
                    <button
                        type="submit"
                        disabled={processing}
                        className="px-6 py-2.5 rounded-xl bg-jalmex-700 hover:bg-jalmex-800 text-white font-extrabold text-xs shadow-md transition disabled:opacity-50"
                    >
                        {processing ? 'Actualizando...' : 'Guardar Cambios'}
                    </button>
                </div>
            </form>
        </AdminLayout>
    );
}
