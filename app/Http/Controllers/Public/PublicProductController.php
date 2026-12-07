<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PublicProductController extends Controller
{
    public function __invoke(Request $request, string $slug): Response
    {
        // Solo productos publicados están disponibles públicamente. Los borradores devuelven 404
        $product = Product::published()
            ->where('slug', $slug)
            ->with([
                'category',
                'subcategory',
                'images',
                'primaryImage',
                'attributes',
            ])
            ->firstOrFail();

        // Productos relacionados de la misma categoría o subcategoría (6 para llenar fila completa)
        $relatedProducts = Product::published()
            ->where('id', '!=', $product->id)
            ->where(function ($q) use ($product) {
                $q->where('category_id', $product->category_id);
                if ($product->subcategory_id) {
                    $q->orWhere('subcategory_id', $product->subcategory_id);
                }
            })
            ->with(['primaryImage', 'category'])
            ->orderBy('order')
            ->take(6)
            ->get();

        $mainImageUrl = $product->primaryImage 
            ? asset("storage/{$product->primaryImage->image_path}") 
            : null;

        return Inertia::render('Public/Products/Show', [
            'product' => $product,
            'relatedProducts' => $relatedProducts,
            'seo' => [
                'title' => "{$product->name} (Cód. {$product->sku}) — Plásticos JalMex",
                'description' => $product->short_description ?: "Ficha técnica y cotización de {$product->name} en Plásticos JalMex. Soluciones de empaque plástico en México.",
                'image' => $mainImageUrl,
                'canonical' => url("/producto/{$product->slug}"),
            ],
        ]);
    }
}
