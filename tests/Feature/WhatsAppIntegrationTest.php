<?php

namespace Tests\Feature;

use App\Models\Category;
use App\Models\Product;
use App\Models\Role;
use App\Models\Setting;
use App\Models\User;
use App\Services\WhatsAppService;
use Database\Seeders\RolePermissionSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class WhatsAppIntegrationTest extends TestCase
{
    use RefreshDatabase;

    protected User $superAdmin;
    protected User $editorUser;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(RolePermissionSeeder::class);

        $superAdminRole = Role::where('slug', 'super_admin')->first();
        $editorRole = Role::where('slug', 'editor')->first();

        $this->superAdmin = User::factory()->create([
            'role_id' => $superAdminRole->id,
            'is_active' => true,
        ]);

        $this->editorUser = User::factory()->create([
            'role_id' => $editorRole->id,
            'is_active' => true,
        ]);
    }

    public function test_service_cleans_and_validates_mexican_phone_numbers(): void
    {
        // 10 dígitos (número local) -> debe anteponer 52
        $this->assertEquals('523312345678', WhatsAppService::cleanNumber('3312345678'));

        // Con formato de texto (+52 33 1234-5678) -> debe limpiar caracteres
        $this->assertEquals('523312345678', WhatsAppService::cleanNumber('+52 (33) 1234-5678'));

        // Ya con 52 y 10 dígitos (12 dígitos totales)
        $this->assertEquals('523312345678', WhatsAppService::cleanNumber('523312345678'));

        // Número válido debe retornar true
        $this->assertTrue(WhatsAppService::isValidNumber('+52 33 1234 5678'));
    }

    public function test_service_rejects_empty_or_invalid_numbers(): void
    {
        $this->assertNull(WhatsAppService::cleanNumber(''));
        $this->assertNull(WhatsAppService::cleanNumber(null));
        $this->assertNull(WhatsAppService::cleanNumber('abc'));
        $this->assertNull(WhatsAppService::cleanNumber('12345')); // demasiado corto

        $this->assertFalse(WhatsAppService::isValidNumber(''));
        $this->assertFalse(WhatsAppService::isValidNumber(null));
        $this->assertFalse(WhatsAppService::isValidNumber('123'));
    }

    public function test_generates_direct_wa_me_url(): void
    {
        $url = WhatsAppService::buildUrl('3312345678', 'Hola mundo');

        $this->assertNotNull($url);
        $this->assertStringStartsWith('https://wa.me/523312345678?text=', $url);
        $this->assertStringContainsString('Hola%20mundo', $url);
    }

    public function test_encodes_special_characters_accents_and_newlines(): void
    {
        $message = "Hola, buen día. ¿Tienen el producto en catálogo?\nNombre: Botella Ámbar 250ml.\n¡Gracias!";
        $url = WhatsAppService::buildUrl('523312345678', $message);

        $this->assertNotNull($url);
        // Verificar que no viajen saltos de línea crudos
        $this->assertStringNotContainsString("\n", $url);
        // Verificar codificación de acentos y caracteres
        $this->assertStringContainsString('%C3%AD', $url); // í
        $this->assertStringContainsString('%C3%81', $url); // Á
        $this->assertStringContainsString('%0A', $url);    // \n
        $this->assertStringContainsString('%C2%BF', $url); // ¿
        $this->assertStringContainsString('%C2%A1', $url); // ¡
    }

    public function test_message_templates_are_formatted_as_required(): void
    {
        // 5.1 Tarjeta de producto
        $cardMsg = WhatsAppService::messageForProductCard('Botella PET 250 ml', 'BOT-250');
        $this->assertStringContainsString('Botella PET 250 ml', $cardMsg);
        $this->assertStringContainsString('BOT-250', $cardMsg);
        $this->assertStringContainsString('¿Podrían proporcionarme más información?', $cardMsg);

        // 5.2 Ficha de producto
        $detailMsg = WhatsAppService::messageForProductDetail('Tarro 60 g', 'TAR-060');
        $this->assertStringContainsString('Tarro 60 g', $detailMsg);
        $this->assertStringContainsString('TAR-060', $detailMsg);
        $this->assertStringContainsString('Me gustaría conocer sus características y opciones de cotización.', $detailMsg);

        // 5.3 Consulta general
        $generalMsg = WhatsAppService::messageGeneral();
        $this->assertStringContainsString('Plásticos JalMex', $generalMsg);
        $this->assertStringContainsString('¿Podrían ayudarme?', $generalMsg);

        // 5.4 Solicitud de cotización
        $quoteMsg = WhatsAppService::messageForQuoteRequest('• Botella PET 250 ml (5,000 pzas)');
        $this->assertStringContainsString('solicitar información y una cotización', $quoteMsg);
        $this->assertStringContainsString('Botella PET 250 ml', $quoteMsg);
        $this->assertStringContainsString('Quedo atento a su respuesta.', $quoteMsg);
    }

    public function test_product_model_accessor_generates_whatsapp_url(): void
    {
        Setting::set('whatsapp_number', '3312345678');

        $category = Category::create([
            'name' => 'Goteros',
            'slug' => 'goteros',
            'is_active' => true,
        ]);

        $product = Product::create([
            'name' => 'Gotero Ámbar 30 ml',
            'slug' => 'gotero-ambar-30-ml',
            'sku' => 'GOT-030-AMB',
            'category_id' => $category->id,
            'is_active' => true,
        ]);

        $url = $product->whatsapp_inquiry_url;

        $this->assertNotNull($url);
        $this->assertStringStartsWith('https://wa.me/523312345678?text=', $url);
        $this->assertStringContainsString('GOT-030-AMB', $url);
    }

    public function test_superadmin_can_update_whatsapp_settings(): void
    {
        $response = $this->actingAs($this->superAdmin)->put(route('admin.settings.update'), [
            'settings' => [
                'company_name' => 'Plásticos JalMex S.A.',
                'whatsapp_number' => '+52 (33) 9876-5432',
                'whatsapp_country_code' => '52',
                'whatsapp_default_message' => 'Mensaje general actualizado para WhatsApp',
                'phone_office' => '(33) 3812-3456',
                'email_contact' => 'ventas@plasticosjalmex.com',
                'address' => 'Guadalajara, Jalisco',
                'business_hours' => 'Lunes a Viernes 8:30 a 18:30',
            ],
        ]);

        $response->assertRedirect();
        $this->assertDatabaseHas('settings', [
            'key' => 'whatsapp_number',
            'value' => '+52 (33) 9876-5432',
        ]);
        $this->assertDatabaseHas('settings', [
            'key' => 'whatsapp_default_message',
            'value' => 'Mensaje general actualizado para WhatsApp',
        ]);
    }

    public function test_settings_request_validates_whatsapp_number(): void
    {
        // Número con menos de 10 dígitos numéricos debe fallar validación
        $response = $this->actingAs($this->superAdmin)->put(route('admin.settings.update'), [
            'settings' => [
                'company_name' => 'Plásticos JalMex',
                'whatsapp_number' => '12345', // Inválido
            ],
        ]);

        $response->assertSessionHasErrors('settings.whatsapp_number');
    }

    public function test_unauthorized_user_cannot_update_whatsapp_settings(): void
    {
        // Un usuario con rol editor NO tiene permiso settings.update
        $response = $this->actingAs($this->editorUser)->put(route('admin.settings.update'), [
            'settings' => [
                'company_name' => 'Intento Hack',
                'whatsapp_number' => '523312345678',
            ],
        ]);

        $response->assertStatus(403);
    }
}
