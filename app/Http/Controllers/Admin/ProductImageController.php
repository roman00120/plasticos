<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\ProductImage;
use App\Services\ActivityLogger;
use App\Services\ImageOptimizationService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class ProductImageController extends Controller
{
    public function setPrimary(ProductImage $image): RedirectResponse
    {
        $product = $image->product;
        $this->authorize('update', $product);

        $product->images()->update(['is_primary' => false]);
        $image->update(['is_primary' => true]);

        ActivityLogger::log('updated', 'images', $image->id, "Imagen #{$image->id} marcada como principal para {$product->name}");

        return back()->with('success', 'Imagen principal actualizada.');
    }

    public function destroy(ProductImage $image): RedirectResponse
    {
        $product = $image->product;
        $this->authorize('update', $product);

        $wasPrimary = $image->is_primary;
        ImageOptimizationService::delete($image->image_path);
        $image->delete();

        // Si la imagen eliminada era la principal, asignar la primera restante como principal
        if ($wasPrimary) {
            $nextImage = $product->images()->first();
            if ($nextImage) {
                $nextImage->update(['is_primary' => true]);
            }
        }

        ActivityLogger::log('deleted', 'images', $image->id, "Imagen eliminada de {$product->name}");

        return back()->with('success', 'Fotografía eliminada.');
    }
}
