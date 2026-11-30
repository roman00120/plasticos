<?php

namespace Tests\Feature;

use App\Models\Category;
use App\Models\Product;
use App\Models\Role;
use App\Models\Setting;
use App\Models\User;
use App\Services\WhatsAppService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class QuoteCartIntegrationTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed();
    }

    public function test_quote_cart_page_renders_successfully(): void
    {
        $response = $this->get(route('quote-cart.index'));
        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => $page->component('Public/QuoteCart'));
    }

    public function test_validate_items_returns_verified_published_products(): void
    {
        $category = Category::first();
        $prod1 = Product::create([
            'category_id' => $category->id,
            'name' => 'Botella PET 500 ml',
            'sku' => 'BOT-500-TEST',
            'slug' => 'botella-pet-500ml-test',
            'is_active' => true,
        ]);

        $prod2 = Product::create([
            'category_id' => $category->id,
            'name' => 'Tapa Inviolable R-28',
            'sku' => 'TAP-028-TEST',
            'slug' => 'tapa-inviolable-r28-test',
            'is_active' => true,
        ]);

        $payload = [
            'items' => [
                ['productId' => $prod1->id, 'quantity' => 10],
                ['productId' => $prod2->id, 'quantity' => 25],
            ],
        ];

        $response = $this->postJson(route('quote-cart.validate'), $payload);

        $response->assertStatus(200);
        $response->assertJson([
            'total_products' => 2,
            'total_pieces' => 35,
        ]);

        $json = $response->json();
        $this->assertCount(2, $json['products']);
        $this->assertEquals('BOT-500-TEST', $json['products'][0]['sku']);
        $this->assertEquals(10, $json['products'][0]['quantity']);
        $this->assertEquals('TAP-028-TEST', $json['products'][1]['sku']);
        $this->assertEquals(25, $json['products'][1]['quantity']);
        $this->assertNotNull($json['whatsapp_url']);
        $this->assertStringContainsString('BOT-500-TEST', $json['message']);
        $this->assertStringContainsString('TAP-028-TEST', $json['message']);
        $this->assertStringContainsString('35', $json['message']);
    }

    public function test_validate_items_excludes_draft_and_nonexistent_products(): void
    {
        $category = Category::first();
        $published = Product::create([
            'category_id' => $category->id,
            'name' => 'Envase Publicado',
            'sku' => 'ENV-PUB-01',
            'slug' => 'envase-publicado',
            'is_active' => true,
        ]);

        $draft = Product::create([
            'category_id' => $category->id,
            'name' => 'Envase Borrador Privado',
            'sku' => 'ENV-DRAFT-01',
            'slug' => 'envase-borrador-privado',
            'is_active' => false, // No publicado
        ]);

        $payload = [
            'items' => [
                ['productId' => $published->id, 'quantity' => 5],
                ['productId' => $draft->id, 'quantity' => 10], // Debe ser filtrado
                ['productId' => 999999, 'quantity' => 20], // ID inexistente
            ],
        ];

        $response = $this->postJson(route('quote-cart.validate'), $payload);

        $response->assertStatus(200);
        $response->assertJson([
            'total_products' => 1,
            'total_pieces' => 5,
        ]);

        $json = $response->json();
        $this->assertCount(1, $json['products']);
        $this->assertEquals('ENV-PUB-01', $json['products'][0]['sku']);
        $this->assertStringNotContainsString('ENV-DRAFT-01', $json['message']);
    }

    public function test_validate_items_rejects_invalid_quantities_and_ids(): void
    {
        $response = $this->postJson(route('quote-cart.validate'), [
            'items' => [
                ['productId' => 'abc', 'quantity' => 0],
            ],
        ]);

        $response->assertStatus(422);
        $response->assertJsonValidationErrors(['items.0.productId', 'items.0.quantity']);
    }

    public function test_whatsapp_multi_quote_url_uses_purchases_number_instead_of_general_number(): void
    {
        Setting::set('whatsapp_number', '+52 33 1111 2222', 'whatsapp');
        Setting::set('whatsapp_purchases_number', '+52 33 9999 8888', 'whatsapp');

        $category = Category::first();
        $product = Product::create([
            'category_id' => $category->id,
            'name' => 'Gotero 30ml',
            'sku' => 'GOT-30-TEST',
            'slug' => 'gotero-30ml-test',
            'is_active' => true,
        ]);

        $response = $this->postJson(route('quote-cart.validate'), [
            'items' => [
                ['productId' => $product->id, 'quantity' => 10],
            ],
        ]);

        $response->assertStatus(200);
        $json = $response->json();

        // Debe usar el número de compras (3399998888) y NO el general (3311112222)
        $this->assertStringContainsString('523399998888', $json['whatsapp_url']);
        $this->assertStringNotContainsString('523311112222', $json['whatsapp_url']);
    }

    public function test_whatsapp_multi_quote_url_returns_null_when_number_not_configured(): void
    {
        Setting::set('whatsapp_number', '', 'whatsapp');
        Setting::set('whatsapp_purchases_number', '', 'whatsapp');

        $category = Category::first();
        $product = Product::create([
            'category_id' => $category->id,
            'name' => 'Tarro 50g',
            'sku' => 'TAR-50-TEST',
            'slug' => 'tarro-50g-test',
            'is_active' => true,
        ]);

        $response = $this->postJson(route('quote-cart.validate'), [
            'items' => [
                ['productId' => $product->id, 'quantity' => 5],
            ],
        ]);

        $response->assertStatus(200);
        $json = $response->json();

        $this->assertFalse($json['is_configured']);
        $this->assertNull($json['whatsapp_url']);
        $this->assertNotEmpty($json['message']); // El mensaje sí se genera para vista previa
    }

    public function test_whatsapp_service_encodes_accents_and_newlines_correctly(): void
    {
        $items = [
            ['name' => 'Envase Plástico con Dosificación', 'sku' => 'PLAS-01', 'quantity' => 15],
        ];

        $url = WhatsAppService::buildMultiQuoteUrl('+52 33 1234 5678', $items);

        $this->assertNotNull($url);
        $this->assertStringStartsWith('https://wa.me/523312345678?text=', $url);
        // Debe contener saltos de línea y tildes codificados con %
        $this->assertStringContainsString('%0A', $url); // \n codificado
        $this->assertStringContainsString('%C3%A1', $url); // á codificado
    }

    public function test_superadmin_can_update_purchases_whatsapp_number_and_template(): void
    {
        $superadmin = User::factory()->create([
            'role_id' => Role::where('slug', 'super_admin')->first()->id,
            'is_active' => true,
        ]);

        $response = $this->actingAs($superadmin)->put(route('admin.settings.update'), [
            'settings' => [
                'company_name' => 'Plásticos JalMex',
                'whatsapp_number' => '+52 33 1234 5678',
                'whatsapp_purchases_number' => '+52 33 4444 5555',
                'whatsapp_multi_quote_template' => 'Cotización JalMex: {PRODUCT_LIST}',
            ],
        ]);

        $response->assertRedirect();
        $this->assertEquals('+52 33 4444 5555', Setting::get('whatsapp_purchases_number'));
        $this->assertEquals('Cotización JalMex: {PRODUCT_LIST}', Setting::get('whatsapp_multi_quote_template'));
    }

    public function test_unauthorized_user_cannot_update_purchases_whatsapp_settings(): void
    {
        $editorRole = Role::where('slug', 'editor')->first();
        $editor = User::create([
            'name' => 'Editor Sin Permiso',
            'email' => 'editor_sin_permiso@example.com',
            'password' => bcrypt('password123'),
            'role_id' => $editorRole->id,
            'is_active' => true,
        ]);

        $response = $this->actingAs($editor)->put(route('admin.settings.update'), [
            'settings' => [
                'company_name' => 'Plásticos JalMex',
                'whatsapp_number' => '+52 33 1234 5678',
                'whatsapp_purchases_number' => '+52 33 9999 0000',
            ],
        ]);

        $response->assertStatus(403);
    }

    public function test_sitemap_includes_quote_cart_route(): void
    {
        $response = $this->get(route('sitemap'));
        $response->assertStatus(200);
        $this->assertStringContainsString('/cotizacion', $response->getContent());
    }
}
