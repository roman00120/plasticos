<?php

use App\Http\Controllers\Admin\ActivityLogController;
use App\Http\Controllers\Admin\CategoryController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\ProductController;
use App\Http\Controllers\Admin\ProductImageController;
use App\Http\Controllers\Admin\RoleController;
use App\Http\Controllers\Admin\SettingsController;
use App\Http\Controllers\Admin\UserController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\Public\HomeController;
use App\Http\Controllers\Public\LegalPageController;
use App\Http\Controllers\Public\PublicCatalogController;
use App\Http\Controllers\Public\PublicCategoryController;
use App\Http\Controllers\Public\PublicContactController;
use App\Http\Controllers\Public\PublicProductController;
use App\Http\Controllers\Public\SitemapController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Rutas Públicas del Catálogo Digital (Fase 3)
|--------------------------------------------------------------------------
*/
Route::get('/', HomeController::class)->name('home');
Route::get('/catalogo', PublicCatalogController::class)->name('catalog.index');
Route::get('/categorias/{slug}', PublicCategoryController::class)->name('catalog.category');
Route::get('/producto/{slug}', PublicProductController::class)->name('catalog.product');
Route::get('/contacto', [PublicContactController::class, 'contact'])->name('contact');
Route::get('/nosotros', [PublicContactController::class, 'about'])->name('about');
Route::get('/cotizacion', [\App\Http\Controllers\Public\QuoteCartController::class, 'index'])->name('quote-cart.index');
Route::get('/aviso-de-privacidad', [LegalPageController::class, 'privacyNotice'])->name('legal.privacy');
Route::get('/terminos-y-condiciones', [LegalPageController::class, 'termsConditions'])->name('legal.terms');
Route::get('/politica-de-cookies', [LegalPageController::class, 'cookiePolicy'])->name('legal.cookies');
Route::get('/politica-de-cotizaciones', [LegalPageController::class, 'quotationPolicy'])->name('legal.quotation');
Route::post('/cotizacion/validate', [\App\Http\Controllers\Public\QuoteCartController::class, 'validateItems'])->name('quote-cart.validate');
Route::get('/sitemap.xml', [SitemapController::class, 'sitemap'])->name('sitemap');
Route::get('/robots.txt', [SitemapController::class, 'robots'])->name('robots');

// Atajo al panel /admin
Route::get('/admin', function () {
    return redirect()->route('admin.dashboard');
})->name('admin');

// Rutas protegidas del Panel Administrativo
Route::middleware(['auth'])->prefix('admin')->name('admin.')->group(function () {
    // 1. Dashboard
    Route::get('/dashboard', [DashboardController::class, 'index'])
        ->middleware('permission:dashboard.view')
        ->name('dashboard');

    // 2. Productos
    Route::resource('products', ProductController::class);
    Route::patch('/products/{product}/toggle-publish', [ProductController::class, 'togglePublish'])
        ->name('products.toggle-publish');

    // 2.1 Imágenes de productos
    Route::patch('/images/{image}/primary', [ProductImageController::class, 'setPrimary'])
        ->name('images.primary');
    Route::delete('/images/{image}', [ProductImageController::class, 'destroy'])
        ->name('images.destroy');

    // 3. Categorías y Subcategorías
    Route::resource('categories', CategoryController::class)
        ->except(['show', 'create', 'edit']);

    // 4. Usuarios
    Route::resource('users', UserController::class)
        ->except(['show', 'create', 'edit']);
    Route::patch('/users/{user}/toggle-status', [UserController::class, 'toggleStatus'])
        ->name('users.toggle-status');

    // 5. Roles y Permisos
    Route::get('/roles', [RoleController::class, 'index'])
        ->middleware('permission:roles.view')
        ->name('roles.index');
    Route::put('/roles/{role}/permissions', [RoleController::class, 'updatePermissions'])
        ->middleware('permission:roles.manage')
        ->name('roles.permissions');

    // 6. Configuración General y WhatsApp
    Route::get('/settings', [SettingsController::class, 'index'])
        ->middleware('permission:settings.view')
        ->name('settings.index');
    Route::put('/settings', [SettingsController::class, 'update'])
        ->middleware('permission:settings.update')
        ->name('settings.update');

    // 7. Auditoría
    Route::get('/activity', [ActivityLogController::class, 'index'])
        ->middleware('permission:activity.view')
        ->name('activity.index');
});

// Alias para compatibilidad con Breeze
Route::middleware('auth')->group(function () {
    Route::get('/dashboard', function () {
        return redirect()->route('admin.dashboard');
    })->name('dashboard');

    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
