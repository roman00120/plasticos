<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use Inertia\Inertia;
use Inertia\Response;

class PublicContactController extends Controller
{
    public function contact(): Response
    {
        $contactData = [
            'company_name' => Setting::get('company_name', 'Plásticos JalMex'),
            'slogan' => Setting::get('company_slogan', 'Envases para la vida diaria'),
            'description' => Setting::get('company_description', 'Soluciones integrales de empaque y distribución de envases plásticos.'),
            'whatsapp_number' => Setting::get('whatsapp_number', '+52 33 1234 5678'),
            'phone_office' => Setting::get('phone_office', '(33) 3812-3456'),
            'email_contact' => Setting::get('email_contact', 'ventas@plasticosjalmex.com'),
            'address' => Setting::get('address', 'Av. del Plástico #1234, Parque Industrial, Guadalajara, Jalisco, México'),
            'business_hours' => Setting::get('business_hours', 'Lunes a Viernes de 8:30 am a 6:30 pm | Sábados de 9:00 am a 1:00 pm'),
        ];

        $defaultMsg = Setting::get('whatsapp_default_message', \App\Services\WhatsAppService::messageGeneral());
        $contactData['whatsapp_direct_url'] = \App\Services\WhatsAppService::buildUrl(
            $contactData['whatsapp_number'],
            $defaultMsg
        );

        return Inertia::render('Public/Contact', [
            'contact' => $contactData,
            'seo' => [
                'title' => 'Contacto y Cotizaciones — Plásticos JalMex',
                'description' => 'Comuníquese directamente con nuestro equipo comercial por WhatsApp, teléfono o correo para cotizar envases plásticos de mayoreo.',
            ],
        ]);
    }

    public function about(): Response
    {
        return Inertia::render('Public/About', [
            'seo' => [
                'title' => 'Nosotros — Plásticos JalMex',
                'description' => 'Conozca la historia, compromiso y calidad en envases plásticos y soluciones de empaque de Plásticos JalMex.',
            ],
        ]);
    }
}
