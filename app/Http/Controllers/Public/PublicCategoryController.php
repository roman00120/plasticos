<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PublicCategoryController extends Controller
{
    public function __invoke(Request $request, string $slug): Response
    {
        $category = Category::active()
            ->where('slug', $slug)
            ->with(['parent', 'children' => fn($q) => $q->active()->orderBy('order')])
            ->firstOrFail();

        // Obtener IDs de categorías a incluir (la categoría actual y todas sus subcategorías)
        $categoryIds = collect([$category->id])
            ->merge($category->children->pluck('id'))
            ->toArray();

        $query = Product::published()
            ->where(function ($q) use ($categoryIds, $category) {
                $q->whereIn('category_id', $categoryIds)
                  ->orWhere('subcategory_id', $category->id);
            })
            ->with(['primaryImage', 'category', 'subcategory']);

        // Filtro adicional por subcategoría si se selecciona
        if ($subSlug = $request->input('subcategory')) {
            $subCat = Category::where('slug', $subSlug)->first();
            if ($subCat) {
                $query->where('subcategory_id', $subCat->id);
            }
        }

        $sort = $request->input('sort', 'order');
        match ($sort) {
            'name_asc' => $query->orderBy('name', 'asc'),
            'name_desc' => $query->orderBy('name', 'desc'),
            default => $query->orderBy('order', 'asc')->latest(),
        };

        $products = $query->paginate(24)->withQueryString();

        return Inertia::render('Public/Catalog/Category', [
            'category' => $category,
            'subcategories' => $category->children,
            'products' => $products,
            'currentSubcategory' => $request->input('subcategory', ''),
            'sort' => $sort,
            'seo' => [
                'title' => "{$category->name} — Catálogo Plásticos JalMex",
                'description' => $category->description ?: "Conozca nuestra línea de {$category->name} en Plásticos JalMex. Envases y soluciones de empaque de alta calidad.",
            ],
        ]);
    }
}
