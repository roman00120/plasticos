<?php

namespace Database\Seeders;

use App\Models\Setting;
use Illuminate\Database\Seeder;

class SettingSeeder extends Seeder
{
    public function run(): void
    {
        $settings = [
            ['key' => 'company_name', 'value' => 'Plásticos JalMex', 'group' => 'general', 'type' => 'string'],
            ['key' => 'company_slogan', 'value' => 'Envases para la vida diaria', 'group' => 'general', 'type' => 'string'],
            ['key' => 'company_description', 'value' => 'Soluciones integrales de empaque y distribución de envases plásticos para la industria farmacéutica, cosmética, alimentaria y química.', 'group' => 'general', 'type' => 'text'],
            ['key' => 'whatsapp_number', 'value' => '+52 33 1234 5678', 'group' => 'whatsapp', 'type' => 'string'],
            ['key' => 'whatsapp_purchases_number', 'value' => '+52 33 8765 4321', 'group' => 'whatsapp', 'type' => 'string'],
            ['key' => 'whatsapp_default_message', 'value' => 'Hola Plásticos JalMex, me interesa cotizar un envase de su catálogo digital.', 'group' => 'whatsapp', 'type' => 'text'],
            ['key' => 'whatsapp_multi_quote_template', 'value' => "Hola, equipo de Plásticos JalMex.\n\nMe gustaría solicitar una cotización de los siguientes productos:\n\n{PRODUCT_LIST}\n\nTotal de productos diferentes: {TOTAL_PRODUCTS}\nTotal de piezas solicitadas: {TOTAL_PIECES}\n\nQuedo atento a su cotización.\n¡Gracias!", 'group' => 'whatsapp', 'type' => 'text'],
            ['key' => 'phone_office', 'value' => '(33) 3812-3456', 'group' => 'contact', 'type' => 'string'],
            ['key' => 'email_contact', 'value' => 'ventas@plasticosjalmex.com', 'group' => 'contact', 'type' => 'string'],
            ['key' => 'address', 'value' => 'Av. del Plástico #1234, Parque Industrial, Guadalajara, Jalisco, México', 'group' => 'contact', 'type' => 'string'],
            ['key' => 'business_hours', 'value' => 'Lunes a Viernes de 8:30 am a 6:30 pm | Sábados de 9:00 am a 1:00 pm', 'group' => 'contact', 'type' => 'string'],
            // Páginas Legales e Institucionales (Fase 7)
            ['key' => 'legal_business_name', 'value' => '[Razón Social / Persona Física Responsable de Plásticos JalMex]', 'group' => 'legal', 'type' => 'string'],
            ['key' => 'legal_rfc', 'value' => '[RFC Pendiente de Validación Jurídica]', 'group' => 'legal', 'type' => 'string'],
            ['key' => 'legal_domicilio', 'value' => '[Domicilio Fiscal Pendiente de Validación Jurídica, Guadalajara, Jalisco, México]', 'group' => 'legal', 'type' => 'string'],
            ['key' => 'legal_email_privacy', 'value' => 'privacidad@plasticosjalmex.com', 'group' => 'legal', 'type' => 'string'],
            ['key' => 'legal_last_updated', 'value' => '29 de Noviembre de 2026', 'group' => 'legal', 'type' => 'string'],
            ['key' => 'legal_privacy_notice', 'value' => \App\Services\LegalContentService::getPrivacyNotice(), 'group' => 'legal', 'type' => 'text'],
            ['key' => 'legal_terms_conditions', 'value' => \App\Services\LegalContentService::getTermsAndConditions(), 'group' => 'legal', 'type' => 'text'],
            ['key' => 'legal_cookie_policy', 'value' => \App\Services\LegalContentService::getCookiePolicy(), 'group' => 'legal', 'type' => 'text'],
            ['key' => 'legal_quotation_policy', 'value' => \App\Services\LegalContentService::getQuotationPolicy(), 'group' => 'legal', 'type' => 'text'],
        ];

        foreach ($settings as $setting) {
            Setting::updateOrCreate(['key' => $setting['key']], $setting);
        }
    }
}
