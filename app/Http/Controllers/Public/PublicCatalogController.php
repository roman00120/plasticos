<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PublicCatalogController extends Controller
{
    public function __invoke(Request $request): Response
    {
        $query = Product::published()
            ->with(['primaryImage', 'category', 'subcategory']);

        // Búsqueda por texto (Nombre, SKU, descripción)
        if ($search = $request->input('search')) {
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('sku', 'like', "%{$search}%")
                  ->orWhere('short_description', 'like', "%{$search}%")
                  ->orWhere('description', 'like', "%{$search}%");
            });
        }

        // Filtro por Categoría principal
        if ($categorySlug = $request->input('category')) {
            $category = Category::where('slug', $categorySlug)->first();
            if ($category) {
                $query->where(function ($q) use ($category) {
                    $q->where('category_id', $category->id)
                      ->orWhereIn('subcategory_id', $category->children()->pluck('id'));
                });
            }
        }

        // Filtro por Subcategoría específica
        if ($subcategorySlug = $request->input('subcategory')) {
            $subcategory = Category::where('slug', $subcategorySlug)->first();
            if ($subcategory) {
                $query->where('subcategory_id', $subcategory->id);
            }
        }

        // Filtro por Tipo de Material
        if ($material = $request->input('material')) {
            $query->where('material_type', $material);
        }

        // Ordenamiento
        $sort = $request->input('sort', 'order');
        match ($sort) {
            'name_asc' => $query->orderBy('name', 'asc'),
            'name_desc' => $query->orderBy('name', 'desc'),
            'recent' => $query->latest(),
            default => $query->orderBy('order', 'asc')->latest(),
        };

        $products = $query->paginate(24)->withQueryString();

        // Categorías con subcategorías para el sidebar de filtros
        $categories = Category::active()
            ->rootOnly()
            ->with(['children' => fn($q) => $q->active()->orderBy('order')])
            ->withCount(['products' => fn($q) => $q->published()])
            ->orderBy('order')
            ->get();

        // Tipos de materiales disponibles para filtro
        $materials = Product::published()
            ->whereNotNull('material_type')
            ->where('material_type', '!=', '')
            ->distinct()
            ->pluck('material_type')
            ->sort()
            ->values();

        return Inertia::render('Public/Catalog/Index', [
            'products' => $products,
            'categories' => $categories,
            'materials' => $materials,
            'filters' => [
                'search' => $request->input('search', ''),
                'category' => $request->input('category', ''),
                'subcategory' => $request->input('subcategory', ''),
                'material' => $request->input('material', ''),
                'sort' => $request->input('sort', 'order'),
            ],
            'seo' => [
                'title' => 'Catálogo de Envases Plásticos — Plásticos JalMex',
                'description' => 'Explore nuestro catálogo de botellas, tapas, bombas dosificadoras, atomizadores, tarros cosméticos y goteros. Cotizaciones directas.',
            ],
        ]);
    }
}
