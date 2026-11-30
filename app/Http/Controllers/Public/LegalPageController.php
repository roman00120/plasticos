<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Services\LegalContentService;
use Inertia\Inertia;
use Inertia\Response;

class LegalPageController extends Controller
{
    /**
     * Muestra la página de Aviso de Privacidad.
     */
    public function privacyNotice(): Response
    {
        return Inertia::render('Public/Legal/PrivacyNotice', [
            'content' => LegalContentService::getPrivacyNotice(),
            'companyInfo' => LegalContentService::getLegalCompanyInfo(),
            'seo' => [
                'title' => 'Aviso de Privacidad Integral — Plásticos JalMex',
                'description' => 'Aviso de Privacidad Integral de Plásticos JalMex en estricto apego a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP).',
            ],
        ]);
    }

    /**
     * Muestra la página de Términos y Condiciones de Uso del Catálogo.
     */
    public function termsConditions(): Response
    {
        return Inertia::render('Public/Legal/TermsConditions', [
            'content' => LegalContentService::getTermsAndConditions(),
            'companyInfo' => LegalContentService::getLegalCompanyInfo(),
            'seo' => [
                'title' => 'Términos y Condiciones de Uso — Plásticos JalMex',
                'description' => 'Términos y condiciones de uso del catálogo digital de envases plásticos de Plásticos JalMex. Naturaleza informativa, cotizaciones y derechos de propiedad industrial.',
            ],
        ]);
    }

    /**
     * Muestra la página de Política de Cookies y Almacenamiento Local.
     */
    public function cookiePolicy(): Response
    {
        return Inertia::render('Public/Legal/CookiePolicy', [
            'content' => LegalContentService::getCookiePolicy(),
            'companyInfo' => LegalContentService::getLegalCompanyInfo(),
            'seo' => [
                'title' => 'Política de Cookies y Almacenamiento — Plásticos JalMex',
                'description' => 'Conozca las tecnologías, cookies esenciales y almacenamiento local (localStorage) que utiliza el catálogo de Plásticos JalMex para su funcionamiento seguro.',
            ],
        ]);
    }

    /**
     * Muestra la página de Política de Cotizaciones por WhatsApp.
     */
    public function quotationPolicy(): Response
    {
        return Inertia::render('Public/Legal/QuotationPolicy', [
            'content' => LegalContentService::getQuotationPolicy(),
            'companyInfo' => LegalContentService::getLegalCompanyInfo(),
            'seo' => [
                'title' => 'Política y Proceso de Cotizaciones — Plásticos JalMex',
                'description' => 'Procedimiento, pasos y condiciones comerciales para solicitar cotizaciones de envases plásticos al mayoreo mediante WhatsApp en Plásticos JalMex.',
            ],
        ]);
    }
}
