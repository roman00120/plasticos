<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\Setting;
use App\Services\WhatsAppService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class QuoteCartController extends Controller
{
    /**
     * Renderiza la página del carrito de cotización múltiple.
     */
    public function index(Request $request): Response
    {
        $purchasesPhone = Setting::get('whatsapp_purchases_number', Setting::get('whatsapp_number', ''));
        $isConfigured = WhatsAppService::isValidNumber($purchasesPhone);

        return Inertia::render('Public/QuoteCart', [
            'seo' => [
                'title' => 'Mi Cotización — Plásticos JalMex',
                'description' => 'Revisa tu selección de envases plásticos y solicita tu cotización personalizada directamente con nuestro departamento de compras por WhatsApp.',
            ],
            'purchases_phone' => $purchasesPhone,
            'purchases_clean_phone' => WhatsAppService::cleanNumber($purchasesPhone),
            'is_configured' => $isConfigured,
        ]);
    }

    /**
     * Valida los productos seleccionados contra la base de datos real del servidor.
     * Solo incluye productos actualmente publicados (is_active = true).
     * Devuelve los datos vigentes y el enlace de WhatsApp codificado hacia el número de compras.
     */
    public function validateItems(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'items' => ['required', 'array'],
            'items.*.productId' => ['required', 'integer', 'min:1'],
            'items.*.quantity' => ['required', 'integer', 'min:1', 'max:99999'],
        ]);

        $rawItems = $validated['items'];
        $productIds = collect($rawItems)->pluck('productId')->unique()->toArray();

        // Obtener únicamente productos que siguen publicados en el catálogo público
        $dbProducts = Product::published()
            ->with(['primaryImage', 'category'])
            ->whereIn('id', $productIds)
            ->get()
            ->keyBy('id');

        $verifiedProducts = [];
        $quoteItemsForMessage = [];
        $totalPieces = 0;

        foreach ($rawItems as $item) {
            $pId = (int) $item['productId'];
            $qty = max(1, min(99999, (int) $item['quantity']));

            // Si el producto ya no existe o pasó a borrador, se omite
            if (!$dbProducts->has($pId)) {
                continue;
            }

            $product = $dbProducts->get($pId);
            $totalPieces += $qty;

            $imageUrl = $product->primaryImage
                ? $product->primaryImage->url
                : "/images/products/{$product->sku}.jpg";

            $verifiedProducts[] = [
                'id' => $product->id,
                'name' => $product->name,
                'sku' => $product->sku,
                'slug' => $product->slug,
                'material_type' => $product->material_type,
                'capacity_volume' => $product->capacity_volume,
                'neck_finish' => $product->neck_finish,
                'image_url' => $imageUrl,
                'quantity' => $qty,
            ];

            $quoteItemsForMessage[] = [
                'name' => $product->name,
                'sku' => $product->sku,
                'quantity' => $qty,
            ];
        }

        // Obtener número exclusivo de compras (o fallback al general si no existe)
        $purchasesPhone = Setting::get('whatsapp_purchases_number', Setting::get('whatsapp_number', ''));
        $isConfigured = WhatsAppService::isValidNumber($purchasesPhone);
        $customTemplate = Setting::get('whatsapp_multi_quote_template', null);

        $message = '';
        $whatsappUrl = null;

        if (!empty($quoteItemsForMessage)) {
            $message = WhatsAppService::messageForMultiProductQuote($quoteItemsForMessage, $customTemplate);
            if ($isConfigured) {
                $whatsappUrl = WhatsAppService::buildUrl($purchasesPhone, $message);
            }
        }

        return response()->json([
            'products' => $verifiedProducts,
            'message' => $message,
            'whatsapp_url' => $whatsappUrl,
            'purchases_phone' => $purchasesPhone,
            'is_configured' => $isConfigured,
            'total_products' => count($verifiedProducts),
            'total_pieces' => $totalPieces,
        ]);
    }
}
