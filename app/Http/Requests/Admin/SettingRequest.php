<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;

class SettingRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'settings' => ['required', 'array'],
            'settings.company_name' => ['required', 'string', 'max:120'],
            'settings.company_slogan' => ['nullable', 'string', 'max:200'],
            'settings.company_description' => ['nullable', 'string'],
            'settings.whatsapp_number' => [
                'required',
                'string',
                'max:40',
                function ($attribute, $value, $fail) {
                    $digits = preg_replace('/[^0-9]/', '', $value);
                    if (strlen($digits) < 10 || strlen($digits) > 15) {
                        $fail('El número de WhatsApp comercial debe contener entre 10 y 15 dígitos numéricos.');
                    }
                },
            ],
            'settings.whatsapp_purchases_number' => [
                'nullable',
                'string',
                'max:40',
                function ($attribute, $value, $fail) {
                    if (!empty($value)) {
                        $digits = preg_replace('/[^0-9]/', '', $value);
                        if (strlen($digits) < 10 || strlen($digits) > 15) {
                            $fail('El número de WhatsApp de compras debe contener entre 10 y 15 dígitos numéricos.');
                        }
                    }
                },
            ],
            'settings.whatsapp_country_code' => ['nullable', 'string', 'max:5'],
            'settings.whatsapp_default_message' => ['nullable', 'string', 'max:1000'],
            'settings.whatsapp_product_card_template' => ['nullable', 'string', 'max:1000'],
            'settings.whatsapp_product_detail_template' => ['nullable', 'string', 'max:1000'],
            'settings.whatsapp_quote_template' => ['nullable', 'string', 'max:1000'],
            'settings.whatsapp_multi_quote_template' => ['nullable', 'string', 'max:1500'],
            'settings.phone_office' => ['nullable', 'string', 'max:50'],
            'settings.email_contact' => ['nullable', 'email', 'max:120'],
            'settings.address' => ['nullable', 'string', 'max:255'],
            'settings.business_hours' => ['nullable', 'string', 'max:200'],
            // Textos y Datos Legales Institucionales (Fase 7)
            'settings.legal_business_name' => ['nullable', 'string', 'max:255'],
            'settings.legal_rfc' => ['nullable', 'string', 'max:40'],
            'settings.legal_domicilio' => ['nullable', 'string', 'max:350'],
            'settings.legal_email_privacy' => ['nullable', 'email', 'max:120'],
            'settings.legal_last_updated' => ['nullable', 'string', 'max:60'],
            'settings.legal_privacy_notice' => ['nullable', 'string', 'max:65000'],
            'settings.legal_terms_conditions' => ['nullable', 'string', 'max:65000'],
            'settings.legal_cookie_policy' => ['nullable', 'string', 'max:65000'],
            'settings.legal_quotation_policy' => ['nullable', 'string', 'max:65000'],
        ];
    }
}
