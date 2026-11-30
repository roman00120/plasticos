<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\SettingRequest;
use App\Models\Setting;
use App\Services\ActivityLogger;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class SettingsController extends Controller
{
    public function index(): Response
    {
        $this->authorize('viewAny', Setting::class);

        $settings = Setting::all()->pluck('value', 'key')->toArray();

        return Inertia::render('Admin/Settings/Index', [
            'settings' => $settings,
        ]);
    }

    public function update(SettingRequest $request): RedirectResponse
    {
        $this->authorize('update', Setting::class);

        $validated = $request->validated()['settings'];

        foreach ($validated as $key => $value) {
            $group = match (true) {
                str_starts_with($key, 'whatsapp_') => 'whatsapp',
                str_starts_with($key, 'legal_') => 'legal',
                in_array($key, ['phone_office', 'email_contact', 'address', 'business_hours']) => 'contact',
                default => 'general',
            };

            Setting::set($key, $value, $group);
        }

        ActivityLogger::log('updated', 'settings', null, 'Configuración comercial, WhatsApp y páginas legales actualizada');

        return back()->with('success', 'Configuraciones guardadas con éxito.');
    }
}
