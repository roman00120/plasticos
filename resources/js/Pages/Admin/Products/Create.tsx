import React, { useState, FormEventHandler } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Category } from '@/types';
import {
    ArrowLeft,
    Package,
    Plus,
    Trash2,
    UploadCloud,
    CheckCircle2,
    Info,
} from 'lucide-react';

interface Props {
    categories: Category[];
}

export default function Create({ categories }: Props) {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        sku: '',
        category_id: '',
        subcategory_id: '',
        short_description: '',
        description: '',
        material_type: 'PET',
        capacity_volume: '',
        neck_finish: '',
        is_featured: false,
        is_active: true,
        order: 0,
        attributes: [
            { name: 'Material', value: 'PET Cristal' },
            { name: 'Color', value: 'Transparente / Cristal' },
            { name: 'Corona / Rosca', value: 'R-28' },
        ],
        images: [] as File[],
    });

    const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
    const [imagePreviews, setImagePreviews] = useState<string[]>([]);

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
        const filesArray = Array.from(e.target.files);
        setData('images', filesArray);

        const previews = filesArray.map((file) => URL.createObjectURL(file));
        setImagePreviews(previews);
    };

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('admin.products.store'));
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
                        <h1 className="text-lg font-black text-slate-900 font-heading">Nuevo Envase Plástico</h1>
                        <p className="text-xs text-slate-500">Registro de artículo para el catálogo</p>
                    </div>
                </div>
            }
        >
            <Head title="Crear Producto — Plásticos JalMex" />

            <form onSubmit={submit} className="max-w-5xl mx-auto space-y-8">
                {/* 1. Información General */}
                <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-6">
                    <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
                        <h2 className="font-bold text-sm text-slate-900 font-heading flex items-center gap-2">
                            <Package className="w-4 h-4 text-jalmex-700" />
                            <span>1. Información Comercial del Envase</span>
                        </h2>
                        <span className="text-[11px] text-slate-400">* Campos requeridos</span>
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
                                placeholder="Ej: Botella Boston 500 ml R-28"
                                className="w-full py-2.5 px-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-jalmex-700 font-semibold"
                                required
                            />
                            {errors.name && <p className="text-red-600 text-[11px] mt-1">{errors.name}</p>}
                        </div>

                        <div>
                            <label className="block font-bold text-slate-700 mb-1">
                                Código Único (SKU / Referencia) *
                            </label>
                            <input
                                type="text"
                                value={data.sku}
                                onChange={(e) => setData('sku', e.target.value.toUpperCase())}
                                placeholder="Ej: BOT-500-R28"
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
                                Subcategoría (Opcional)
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
                                placeholder="Ej: PET, PEAD / HDPE, Polipropileno (PP)"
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
                                placeholder="Ej: 500 ml, 1 Litro, 1 Galón"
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
                                placeholder="Ej: R-28/410, R-38, Boca Ancha 70mm"
                                className="w-full py-2.5 px-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-jalmex-700"
                            />
                        </div>

                        <div className="sm:col-span-2">
                            <label className="block font-bold text-slate-700 mb-1">
                                Resumen Breve (Para tarjetas y buscadores)
                            </label>
                            <input
                                type="text"
                                value={data.short_description}
                                onChange={(e) => setData('short_description', e.target.value)}
                                placeholder="Ej: Envase cilíndrico de alta transparencia para cosméticos y lociones."
                                className="w-full py-2.5 px-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-jalmex-700"
                            />
                        </div>

                        <div className="sm:col-span-2">
                            <label className="block font-bold text-slate-700 mb-1">
                                Descripción Detallada y Usos Sugeridos
                            </label>
                            <textarea
                                value={data.description}
                                onChange={(e) => setData('description', e.target.value)}
                                rows={4}
                                placeholder="Especifique características del envase, resistencia a químicos o aceites, compatibilidad de tapas y recomendaciones de envasado..."
                                className="w-full py-2.5 px-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-jalmex-700"
                            />
                        </div>

                        {/* Switches de Estado */}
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
                                    <p className="text-[10px] text-slate-500">Visible inmediatamente en el catálogo digital</p>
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
                                    <p className="text-[10px] text-slate-500">Aparecerá en el carrusel de productos del Home</p>
                                </div>
                            </label>
                        </div>
                    </div>
                </div>

                {/* 2. Especificaciones Técnicas (Atributos dinámicos) */}
                <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
                    <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
                        <div>
                            <h2 className="font-bold text-sm text-slate-900 font-heading">
                                2. Tabla de Especificaciones Técnicas (Ficha)
                            </h2>
                            <p className="text-[11px] text-slate-500">
                                Pares parámetro-valor que el comprador visualizará en la ficha técnica
                            </p>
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
                                    placeholder="Nombre (ej. Gramaje)"
                                    className="flex-1 py-2 px-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-jalmex-700 font-semibold"
                                />
                                <input
                                    type="text"
                                    value={attr.value}
                                    onChange={(e) => handleAttributeChange(index, 'value', e.target.value)}
                                    placeholder="Valor (ej. 32 gramos ± 1g)"
                                    className="flex-1 py-2 px-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-jalmex-700"
                                />
                                <button
                                    type="button"
                                    onClick={() => handleRemoveAttribute(index)}
                                    className="p-2 text-slate-400 hover:text-red-600 rounded-lg transition"
                                    title="Quitar atributo"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* 3. Galería Fotográfica */}
                <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
                    <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
                        <div>
                            <h2 className="font-bold text-sm text-slate-900 font-heading">
                                3. Fotografías del Envase
                            </h2>
                            <p className="text-[11px] text-slate-500">
                                Formatos admitidos: JPG, PNG o WebP (máx. 4 MB por imagen)
                            </p>
                        </div>
                    </div>

                    <div className="border-2 border-dashed border-slate-200 rounded-2xl p-6 text-center hover:border-jalmex-600 transition bg-slate-50/50">
                        <UploadCloud className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                        <label className="cursor-pointer">
                            <span className="text-xs font-bold text-jalmex-700 hover:underline">
                                Seleccionar fotografías desde su dispositivo
                            </span>
                            <input
                                type="file"
                                multiple
                                accept="image/jpeg,image/png,image/webp"
                                onChange={handleFiles}
                                className="hidden"
                            />
                        </label>
                        <p className="text-[10px] text-slate-400 mt-1">
                            La primera fotografía se designará automáticamente como portada principal.
                        </p>
                    </div>

                    {imagePreviews.length > 0 && (
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                            {imagePreviews.map((src, i) => (
                                <div
                                    key={i}
                                    className="aspect-square bg-slate-100 rounded-2xl overflow-hidden border border-slate-200 relative group"
                                >
                                    <img src={src} alt="Preview" className="w-full h-full object-cover" />
                                    {i === 0 && (
                                        <span className="absolute top-2 left-2 bg-jalmex-700 text-white text-[9px] font-bold px-2 py-0.5 rounded shadow">
                                            Portada
                                        </span>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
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
                        {processing ? 'Guardando...' : 'Guardar y Publicar Envase'}
                    </button>
                </div>
            </form>
        </AdminLayout>
    );
}
