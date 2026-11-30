<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\Response;

class SitemapController extends Controller
{
    public function sitemap(): Response
    {
        $categories = Category::active()->get();
        $products = Product::published()->latest('updated_at')->get();

        $xml = '<?xml version="1.0" encoding="UTF-8"?>';
        $xml .= '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">';

        // Estáticas
        $staticUrls = [
            ['loc' => url('/'), 'priority' => '1.0', 'changefreq' => 'daily'],
            ['loc' => url('/catalogo'), 'priority' => '0.9', 'changefreq' => 'daily'],
            ['loc' => url('/cotizacion'), 'priority' => '0.8', 'changefreq' => 'weekly'],
            ['loc' => url('/nosotros'), 'priority' => '0.7', 'changefreq' => 'monthly'],
            ['loc' => url('/contacto'), 'priority' => '0.8', 'changefreq' => 'monthly'],
            // Páginas Legales e Institucionales (Fase 7)
            ['loc' => url('/aviso-de-privacidad'), 'priority' => '0.5', 'changefreq' => 'monthly'],
            ['loc' => url('/terminos-y-condiciones'), 'priority' => '0.5', 'changefreq' => 'monthly'],
            ['loc' => url('/politica-de-cookies'), 'priority' => '0.5', 'changefreq' => 'monthly'],
            ['loc' => url('/politica-de-cotizaciones'), 'priority' => '0.6', 'changefreq' => 'monthly'],
        ];

        foreach ($staticUrls as $url) {
            $xml .= "<url><loc>{$url['loc']}</loc><changefreq>{$url['changefreq']}</changefreq><priority>{$url['priority']}</priority></url>";
        }

        // Categorías
        foreach ($categories as $cat) {
            $loc = url("/categorias/{$cat->slug}");
            $lastmod = $cat->updated_at?->toAtomString() ?? now()->toAtomString();
            $xml .= "<url><loc>{$loc}</loc><lastmod>{$lastmod}</lastmod><changefreq>weekly</changefreq><priority>0.8</priority></url>";
        }

        // Productos
        foreach ($products as $prod) {
            $loc = url("/producto/{$prod->slug}");
            $lastmod = $prod->updated_at?->toAtomString() ?? now()->toAtomString();
            $xml .= "<url><loc>{$loc}</loc><lastmod>{$lastmod}</lastmod><changefreq>weekly</changefreq><priority>0.9</priority></url>";
        }

        $xml .= '</urlset>';

        return response($xml, 200, [
            'Content-Type' => 'application/xml; charset=utf-8',
        ]);
    }

    public function robots(): Response
    {
        $sitemapUrl = url('/sitemap.xml');
        $content = "User-agent: *\n";
        $content .= "Disallow: /admin/\n";
        $content .= "Disallow: /admin\n";
        $content .= "Allow: /\n\n";
        $content .= "Sitemap: {$sitemapUrl}\n";

        return response($content, 200, [
            'Content-Type' => 'text/plain; charset=utf-8',
        ]);
    }
}
