<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Product;
use App\Models\Setting;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    public function __invoke(): Response
    {
        $categories = Category::active()
            ->rootOnly()
            ->orderBy('order')
            ->withCount(['products' => function ($q) {
                $q->published();
            }])
            ->get();

        $featuredProducts = Product::published()
            ->featured()
            ->with(['primaryImage', 'category'])
            ->orderBy('order')
            ->take(12)
            ->get();

        return Inertia::render('Public/Home', [
            'categories' => $categories,
            'featuredProducts' => $featuredProducts,
            'seo' => [
                'title' => 'Plásticos JalMex — Envases plásticos para la vida diaria',
                'description' => 'Soluciones integrales de empaque y envases plásticos para las industrias farmacéutica, cosmética, alimentaria y química en México. Cotiza directo por WhatsApp.',
            ],
        ]);
    }
}
