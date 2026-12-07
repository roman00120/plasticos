<?php

namespace App\Http\Middleware;

use App\Models\Setting;
use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    protected $rootView = 'app';

    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    public function share(Request $request): array
    {
        $user = $request->user();

        $userData = null;
        if ($user) {
            $user->loadMissing('role.permissions');
            $permissions = $user->isSuperAdmin()
                ? ['*']
                : ($user->role ? $user->role->permissions->pluck('slug')->toArray() : []);

            $userData = [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'is_active' => $user->is_active,
                'role' => $user->role ? [
                    'id' => $user->role->id,
                    'name' => $user->role->name,
                    'slug' => $user->role->slug,
                ] : null,
                'permissions' => $permissions,
            ];
        }

        $rawPhone = '+52 33 1234 5678';
        $rawPurchasesPhone = '+52 33 8765 4321';
        $settings = [
            'company_name' => 'Plásticos JalMex',
            'whatsapp_number' => $rawPhone,
            'whatsapp_clean_number' => \App\Services\WhatsAppService::cleanNumber($rawPhone),
            'whatsapp_is_configured' => \App\Services\WhatsAppService::isValidNumber($rawPhone),
            'whatsapp_purchases_number' => $rawPurchasesPhone,
            'whatsapp_purchases_clean_number' => \App\Services\WhatsAppService::cleanNumber($rawPurchasesPhone),
            'whatsapp_purchases_is_configured' => \App\Services\WhatsAppService::isValidNumber($rawPurchasesPhone),
            'whatsapp_multi_quote_template' => null,
            'phone_office' => '(33) 3812-3456',
            'email_contact' => 'ventas@plasticosjalmex.com',
        ];

        try {
            if (\Illuminate\Support\Facades\Schema::hasTable('settings')) {
                $dbPhone = Setting::get('whatsapp_number', '');
                $dbPurchasesPhone = Setting::get('whatsapp_purchases_number', '');
                $settings = [
                    'company_name' => Setting::get('company_name', 'Plásticos JalMex'),
                    'whatsapp_number' => $dbPhone,
                    'whatsapp_clean_number' => \App\Services\WhatsAppService::cleanNumber($dbPhone),
                    'whatsapp_is_configured' => \App\Services\WhatsAppService::isValidNumber($dbPhone),
                    'whatsapp_purchases_number' => $dbPurchasesPhone,
                    'whatsapp_purchases_clean_number' => \App\Services\WhatsAppService::cleanNumber($dbPurchasesPhone),
                    'whatsapp_purchases_is_configured' => \App\Services\WhatsAppService::isValidNumber($dbPurchasesPhone),
                    'whatsapp_multi_quote_template' => Setting::get('whatsapp_multi_quote_template', null),
                    'phone_office' => Setting::get('phone_office', '(33) 3812-3456'),
                    'email_contact' => Setting::get('email_contact', 'ventas@plasticosjalmex.com'),
                ];
            }
        } catch (\Throwable $e) {
            // Fallback to defaults if DB or table is not ready
        }

        $navCategories = [];
        try {
            if (\Illuminate\Support\Facades\Schema::hasTable('categories')) {
                $navCategories = \App\Models\Category::active()
                    ->rootOnly()
                    ->orderBy('order')
                    ->get(['id', 'name', 'slug'])
                    ->toArray();
            }
        } catch (\Throwable $e) {
            $navCategories = [];
        }

        return [
            ...parent::share($request),
            'auth' => [
                'user' => $userData,
            ],
            'flash' => [
                'success' => fn () => $request->session()->get('success'),
                'error' => fn () => $request->session()->get('error'),
            ],
            'company_settings' => $settings,
            'nav_categories' => $navCategories,
        ];
    }
}
