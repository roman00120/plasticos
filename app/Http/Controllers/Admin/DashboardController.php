<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ActivityLog;
use App\Models\Category;
use App\Models\Product;
use App\Models\Setting;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(Request $request): Response
    {
        $this->authorize('viewAny', Product::class);

        $metrics = [
            'total_products' => Product::count(),
            'published_products' => Product::where('is_active', true)->count(),
            'draft_products' => Product::where('is_active', false)->count(),
            'total_categories' => Category::count(),
            'total_users' => User::count(),
            'whatsapp_number' => Setting::get('whatsapp_number', 'No configurado'),
        ];

        $recentProducts = Product::with(['category', 'primaryImage'])
            ->latest()
            ->take(6)
            ->get();

        $recentActivities = ActivityLog::latest('created_at')
            ->take(8)
            ->get();

        return Inertia::render('Admin/Dashboard', [
            'metrics' => $metrics,
            'recent_products' => $recentProducts,
            'recent_activities' => $recentActivities,
        ]);
    }
}
