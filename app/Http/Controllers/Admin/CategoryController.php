<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\CategoryRequest;
use App\Models\Category;
use App\Services\ActivityLogger;
use App\Services\ImageOptimizationService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class CategoryController extends Controller
{
    public function index(): Response
    {
        $this->authorize('viewAny', Category::class);

        $categories = Category::rootOnly()
            ->with(['children' => fn($q) => $q->withCount(['subproducts as products_count'])->orderBy('order')])
            ->withCount('products')
            ->orderBy('order')
            ->get();

        $allCategories = Category::orderBy('name')->get(['id', 'name', 'parent_id']);

        return Inertia::render('Admin/Categories/Index', [
            'categories' => $categories,
            'all_categories' => $allCategories,
        ]);
    }

    public function store(CategoryRequest $request): RedirectResponse
    {
        $this->authorize('create', Category::class);

        $data = $request->validated();
        if (empty($data['slug'])) {
            $data['slug'] = Str::slug($data['name']);
        }

        if ($request->hasFile('image')) {
            $data['image_path'] = ImageOptimizationService::store($request->file('image'), 'categories');
        }

        $category = Category::create($data);

        ActivityLogger::log('created', 'categories', $category->id, $category->name);

        return redirect()->route('admin.categories.index')->with('success', "Categoría '{$category->name}' creada con éxito.");
    }

    public function update(CategoryRequest $request, Category $category): RedirectResponse
    {
        $this->authorize('update', $category);

        $data = $request->validated();
        if (empty($data['slug'])) {
            $data['slug'] = Str::slug($data['name']);
        }

        if ($request->hasFile('image')) {
            ImageOptimizationService::delete($category->image_path);
            $data['image_path'] = ImageOptimizationService::store($request->file('image'), 'categories');
        }

        $category->update($data);

        ActivityLogger::log('updated', 'categories', $category->id, $category->name);

        return redirect()->route('admin.categories.index')->with('success', "Categoría '{$category->name}' actualizada.");
    }

    public function destroy(Category $category): RedirectResponse
    {
        $this->authorize('delete', $category);

        $productsCount = $category->products()->count();
        $subproductsCount = $category->subproducts()->count();
        $childrenCount = $category->children()->count();

        if ($productsCount > 0 || $subproductsCount > 0) {
            return redirect()->route('admin.categories.index')->with('error', "No se puede eliminar la categoría '{$category->name}' porque contiene productos asociados. Reasigna o elimina los productos primero.");
        }

        if ($childrenCount > 0) {
            return redirect()->route('admin.categories.index')->with('error', "No se puede eliminar la categoría '{$category->name}' porque contiene subcategorías.");
        }

        $name = $category->name;
        $id = $category->id;
        ImageOptimizationService::delete($category->image_path);
        $category->delete();

        ActivityLogger::log('deleted', 'categories', $id, $name);

        return redirect()->route('admin.categories.index')->with('success', "Categoría '{$name}' eliminada correctamente.");
    }
}
