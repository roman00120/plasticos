<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\ProductRequest;
use App\Models\Category;
use App\Models\Product;
use App\Models\ProductAttribute;
use App\Models\ProductImage;
use App\Services\ActivityLogger;
use App\Services\ImageOptimizationService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class ProductController extends Controller
{
    public function index(Request $request): Response
    {
        $this->authorize('viewAny', Product::class);

        $query = Product::with(['category', 'subcategory', 'primaryImage']);

        if ($search = $request->input('search')) {
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('sku', 'like', "%{$search}%")
                  ->orWhere('material_type', 'like', "%{$search}%");
            });
        }

        if ($categoryId = $request->input('category_id')) {
            $query->where('category_id', $categoryId);
        }

        if ($request->has('is_active') && $request->input('is_active') !== '') {
            $query->where('is_active', filter_var($request->input('is_active'), FILTER_VALIDATE_BOOLEAN));
        }

        $products = $query->orderBy('order')
            ->latest('id')
            ->paginate(12)
            ->withQueryString();

        $categories = Category::rootOnly()->with('children')->orderBy('order')->get();

        return Inertia::render('Admin/Products/Index', [
            'products' => $products,
            'categories' => $categories,
            'filters' => $request->only(['search', 'category_id', 'is_active']),
        ]);
    }

    public function create(): Response
    {
        $this->authorize('create', Product::class);

        $categories = Category::rootOnly()->with('children')->orderBy('order')->get();

        return Inertia::render('Admin/Products/Create', [
            'categories' => $categories,
        ]);
    }

    public function store(ProductRequest $request): RedirectResponse
    {
        $this->authorize('create', Product::class);

        $data = $request->validated();
        $attributesData = $data['attributes'] ?? [];
        $images = $request->file('images', []);
        unset($data['attributes'], $data['images']);

        if (empty($data['slug'])) {
            $data['slug'] = Str::slug($data['name'] . '-' . $data['sku']);
        }

        $product = Product::create($data);

        // Atributos técnicos
        if (!empty($attributesData)) {
            foreach ($attributesData as $index => $attr) {
                if (!empty($attr['name']) && !empty($attr['value'])) {
                    $product->attributes()->create([
                        'name' => trim($attr['name']),
                        'value' => trim($attr['value']),
                        'order' => $index,
                    ]);
                }
            }
        }

        // Subida de imágenes
        if (!empty($images)) {
            foreach ($images as $index => $imageFile) {
                $storedPath = ImageOptimizationService::store($imageFile, 'products');
                $product->images()->create([
                    'image_path' => $storedPath,
                    'is_primary' => $index === 0,
                    'order' => $index,
                ]);
            }
        }

        ActivityLogger::log('created', 'products', $product->id, "{$product->name} [{$product->sku}]");

        return redirect()->route('admin.products.index')
            ->with('success', "Producto '{$product->name}' creado exitosamente.");
    }

    public function edit(Product $product): Response
    {
        $this->authorize('update', $product);

        $product->load(['category', 'subcategory', 'attributes', 'images']);
        $categories = Category::rootOnly()->with('children')->orderBy('order')->get();

        return Inertia::render('Admin/Products/Edit', [
            'product' => $product,
            'categories' => $categories,
        ]);
    }

    public function update(ProductRequest $request, Product $product): RedirectResponse
    {
        $this->authorize('update', $product);

        $data = $request->validated();
        $attributesData = $data['attributes'] ?? [];
        $newImages = $request->file('images', []);
        unset($data['attributes'], $data['images']);

        if (empty($data['slug'])) {
            $data['slug'] = Str::slug($data['name'] . '-' . $data['sku']);
        }

        $product->update($data);

        // Sincronización de atributos
        $product->attributes()->delete();
        if (!empty($attributesData)) {
            foreach ($attributesData as $index => $attr) {
                if (!empty($attr['name']) && !empty($attr['value'])) {
                    $product->attributes()->create([
                        'name' => trim($attr['name']),
                        'value' => trim($attr['value']),
                        'order' => $index,
                    ]);
                }
            }
        }

        // Carga de nuevas imágenes
        if (!empty($newImages)) {
            $currentCount = $product->images()->count();
            foreach ($newImages as $index => $imageFile) {
                $storedPath = ImageOptimizationService::store($imageFile, 'products');
                $product->images()->create([
                    'image_path' => $storedPath,
                    'is_primary' => $currentCount === 0 && $index === 0,
                    'order' => $currentCount + $index,
                ]);
            }
        }

        ActivityLogger::log('updated', 'products', $product->id, "{$product->name} [{$product->sku}]");

        return redirect()->route('admin.products.index')
            ->with('success', "Producto '{$product->name}' actualizado correctamente.");
    }

    public function togglePublish(Product $product): RedirectResponse
    {
        $this->authorize('publish', $product);

        $product->is_active = !$product->is_active;
        $product->save();

        $action = $product->is_active ? 'publicado' : 'despublicado / borrador';
        ActivityLogger::log('published', 'products', $product->id, "{$product->name} [{$product->sku}] -> {$action}");

        return back()->with('success', "El producto ha sido {$action}.");
    }

    public function destroy(Product $product): RedirectResponse
    {
        $this->authorize('delete', $product);

        $name = $product->name;
        $sku = $product->sku;
        $id = $product->id;

        // Eliminar archivos físicos de imágenes
        foreach ($product->images as $image) {
            ImageOptimizationService::delete($image->image_path);
        }

        $product->delete();

        ActivityLogger::log('deleted', 'products', $id, "{$name} [{$sku}]");

        return redirect()->route('admin.products.index')
            ->with('success', "Producto '{$name}' eliminado del catálogo.");
    }
}
