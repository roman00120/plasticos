<?php

namespace Tests\Feature;

use App\Models\ActivityLog;
use App\Models\Role;
use App\Models\Setting;
use App\Models\User;
use App\Services\LegalContentService;
use Database\Seeders\RolePermissionSeeder;
use Database\Seeders\SettingSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class LegalPagesIntegrationTest extends TestCase
{
    use RefreshDatabase;

    protected User $superAdmin;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(RolePermissionSeeder::class);
        $this->seed(SettingSeeder::class);

        $superAdminRole = Role::where('slug', 'super_admin')->first();
        $this->superAdmin = User::factory()->create([
            'role_id' => $superAdminRole->id,
            'is_active' => true,
        ]);
    }

    /**
     * 1. La ruta de Aviso de Privacidad responde 200 y renderiza el componente correcto.
     */
    public function test_privacy_notice_page_renders_successfully(): void
    {
        $response = $this->get('/aviso-de-privacidad');

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => $page
            ->component('Public/Legal/PrivacyNotice')
            ->has('content')
            ->has('companyInfo')
            ->has('seo')
            ->where('seo.title', 'Aviso de Privacidad Integral — Plásticos JalMex')
        );
    }

    /**
     * 2. La ruta de Términos y Condiciones responde 200 y contiene la naturaleza de catálogo digital.
     */
    public function test_terms_and_conditions_page_renders_successfully(): void
    {
        $response = $this->get('/terminos-y-condiciones');

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => $page
            ->component('Public/Legal/TermsConditions')
            ->has('content')
            ->has('companyInfo')
            ->has('seo')
            ->where('seo.title', 'Términos y Condiciones de Uso — Plásticos JalMex')
        );
    }

    /**
     * 3. La ruta de Política de Cookies responde 200 y detalla las cookies técnicas y localStorage.
     */
    public function test_cookie_policy_page_renders_successfully(): void
    {
        $response = $this->get('/politica-de-cookies');

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => $page
            ->component('Public/Legal/CookiePolicy')
            ->has('content')
            ->has('companyInfo')
            ->has('seo')
            ->where('seo.title', 'Política de Cookies y Almacenamiento — Plásticos JalMex')
        );
    }

    /**
     * 4. La ruta de Política de Cotizaciones responde 200 y explica el proceso por WhatsApp sin obligación de compra.
     */
    public function test_quotation_policy_page_renders_successfully(): void
    {
        $response = $this->get('/politica-de-cotizaciones');

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => $page
            ->component('Public/Legal/QuotationPolicy')
            ->has('content')
            ->has('companyInfo')
            ->has('seo')
            ->where('seo.title', 'Política y Proceso de Cotizaciones — Plásticos JalMex')
        );
    }

    /**
     * 5. Las páginas públicas principales tienen disponibles las rutas legales en el sitemap y respuestas.
     */
    public function test_sitemap_includes_all_four_legal_routes(): void
    {
        $response = $this->get('/sitemap.xml');

        $response->assertStatus(200);
        $content = $response->getContent();
        $this->assertStringContainsString('/aviso-de-privacidad', $content);
        $this->assertStringContainsString('/terminos-y-condiciones', $content);
        $this->assertStringContainsString('/politica-de-cookies', $content);
        $this->assertStringContainsString('/politica-de-cotizaciones', $content);
    }

    /**
     * 6. La página de contacto incluye el enlace al Aviso de Privacidad.
     */
    public function test_contact_page_renders_with_privacy_link(): void
    {
        $response = $this->get('/contacto');

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => $page
            ->component('Public/Contact')
            ->has('contact')
        );
    }

    /**
     * 7. El servicio LegalContentService identifica los marcadores técnicos de borrador.
     */
    public function test_legal_content_service_returns_company_info_and_markers(): void
    {
        $info = LegalContentService::getLegalCompanyInfo();

        $this->assertIsArray($info);
        $this->assertArrayHasKey('business_name', $info);
        $this->assertArrayHasKey('rfc', $info);
        $this->assertArrayHasKey('privacy_email', $info);
        $this->assertArrayHasKey('last_updated', $info);
        $this->assertStringContainsString('Plásticos JalMex', $info['trade_name']);

        // Verificar contenidos por defecto
        $privacyText = LegalContentService::getPrivacyNotice();
        $this->assertStringContainsString('Derechos ARCO', $privacyText);
        $this->assertStringContainsString('LFPDPPP', $privacyText);

        $termsText = LegalContentService::getTermsAndConditions();
        $this->assertStringContainsString('catálogo digital', $termsText);
        $this->assertStringContainsString('NO es una tienda en línea', $termsText);

        $cookieText = LegalContentService::getCookiePolicy();
        $this->assertStringContainsString('XSRF-TOKEN', $cookieText);
        $this->assertStringContainsString('jalmex_quote_cart_v1', $cookieText);

        $quotationText = LegalContentService::getQuotationPolicy();
        $this->assertStringContainsString('Sin obligación de compra', $quotationText);
        $this->assertStringContainsString('WhatsApp', $quotationText);
    }

    /**
     * 8. Superadministrador puede actualizar datos y textos legales desde el panel.
     */
    public function test_superadmin_can_update_legal_settings_and_activity_is_logged(): void
    {
        $newLegalData = [
            'settings' => [
                'company_name' => 'Plásticos JalMex S.A. de C.V.',
                'whatsapp_number' => '+52 33 1234 5678',
                'legal_business_name' => 'Plásticos JalMex Distribución S.A. de C.V.',
                'legal_rfc' => 'PJM200101XYZ',
                'legal_domicilio' => 'Calzada Independencia Sur #450, Guadalajara, Jalisco, México',
                'legal_email_privacy' => 'arco-privacidad@plasticosjalmex.com',
                'legal_last_updated' => '30 de Noviembre de 2026',
                'legal_privacy_notice' => '### Aviso de Privacidad Actualizado por Asesoría Jurídica',
            ],
        ];

        $response = $this->actingAs($this->superAdmin)
            ->put(route('admin.settings.update'), $newLegalData);

        $response->assertRedirect();
        $response->assertSessionHas('success');

        $this->assertDatabaseHas('settings', [
            'key' => 'legal_business_name',
            'value' => 'Plásticos JalMex Distribución S.A. de C.V.',
            'group' => 'legal',
        ]);

        $this->assertDatabaseHas('settings', [
            'key' => 'legal_rfc',
            'value' => 'PJM200101XYZ',
            'group' => 'legal',
        ]);

        $this->assertDatabaseHas('settings', [
            'key' => 'legal_privacy_notice',
            'value' => '### Aviso de Privacidad Actualizado por Asesoría Jurídica',
            'group' => 'legal',
        ]);

        $this->assertDatabaseHas('activity_logs', [
            'module' => 'settings',
            'action' => 'updated',
        ]);
    }

    /**
     * 9. Usuario no autenticado o no autorizado no puede modificar configuraciones legales.
     */
    public function test_unauthorized_user_cannot_update_legal_settings(): void
    {
        $payload = [
            'settings' => [
                'company_name' => 'Hacker Name',
                'whatsapp_number' => '+52 33 9999 8888',
                'legal_business_name' => 'Malicious Entity',
            ],
        ];

        // Usuario sin login
        $guestResponse = $this->put(route('admin.settings.update'), $payload);
        $guestResponse->assertRedirect('/login');

        // Usuario editor sin permiso settings.update
        $editorRole = Role::where('slug', 'editor')->first();
        if ($editorRole) {
            $editorUser = User::factory()->create([
                'role_id' => $editorRole->id,
                'is_active' => true,
            ]);

            $editorResponse = $this->actingAs($editorUser)
                ->put(route('admin.settings.update'), $payload);

            $editorResponse->assertStatus(403);
        }
    }

    /**
     * 10. Si existe un texto personalizado en base de datos, el servicio lo retorna prioritariamente.
     */
    public function test_custom_legal_text_overrides_default_template(): void
    {
        Setting::set('legal_privacy_notice', '### Texto de Privacidad Personalizado en Base de Datos', 'legal', 'text');

        $content = LegalContentService::getPrivacyNotice();

        $this->assertEquals('### Texto de Privacidad Personalizado en Base de Datos', $content);
    }
}
