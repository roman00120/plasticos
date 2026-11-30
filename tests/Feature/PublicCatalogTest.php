<?php

namespace Tests\Feature;

use App\Models\Category;
use App\Models\Product;
use App\Models\Setting;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class PublicCatalogTest extends TestCase
{
    use RefreshDatabase;

    protected Category $category;
    protected Product $publishedProduct;
    protected Product $draftProduct;

    protected function setUp(): void
    {
        parent::setUp();

        Setting::set('company_name', 'Plásticos JalMex');
        Setting::set('whatsapp_number', '+52 33 1234 5678');
        Setting::set('phone_office', '(33) 3812-3456');
        Setting::set('email_contact', 'ventas@plasticosjalmex.com');

        $this->category = Category::create([
            'name' => 'Botellas',
            'slug' => 'botellas',
            'is_active' => true,
            'is_featured' => true,
            'order' => 1,
        ]);

        $this->publishedProduct = Product::create([
            'name' => 'Botella PET 250 ml Boca R-28',
            'slug' => 'botella-pet-250-ml-boca-r-28',
            'sku' => 'BOT-250-R28',
            'category_id' => $this->category->id,
            'material_type' => 'PET',
            'is_active' => true,
            'is_featured' => true,
            'order' => 1,
        ]);

        $this->draftProduct = Product::create([
            'name' => 'Envase Prototipo Borrador',
            'slug' => 'envase-prototipo-borrador',
            'sku' => 'BOR-001',
            'category_id' => $this->category->id,
            'is_active' => false, // BORRADOR
            'is_featured' => false,
            'order' => 2,
        ]);
    }

    public function test_home_page_renders_successfully(): void
    {
        $response = $this->get(route('home'));

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => $page
            ->component('Public/Home')
            ->has('categories', 1)
            ->has('featuredProducts', 1)
        );
    }

    public function test_catalog_index_shows_only_published_products(): void
    {
        $response = $this->get(route('catalog.index'));

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => $page
            ->component('Public/Catalog/Index')
            ->has('products.data', 1)
            ->where('products.data.0.sku', 'BOT-250-R28')
        );
    }

    public function test_catalog_search_filters_products_correctly(): void
    {
        $response = $this->get(route('catalog.index', ['search' => 'BOT-250']));

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => $page
            ->component('Public/Catalog/Index')
            ->has('products.data', 1)
        );

        $noMatchResponse = $this->get(route('catalog.index', ['search' => 'PRODUCTO_INEXISTENTE']));
        $noMatchResponse->assertInertia(fn ($page) => $page
            ->component('Public/Catalog/Index')
            ->has('products.data', 0)
        );
    }

    public function test_catalog_category_page_renders(): void
    {
        $response = $this->get(route('catalog.category', $this->category->slug));

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => $page
            ->component('Public/Catalog/Category')
            ->where('category.slug', 'botellas')
            ->has('products.data', 1)
        );
    }

    public function test_inactive_category_returns_404(): void
    {
        $inactiveCat = Category::create([
            'name' => 'Categoría Desactivada',
            'slug' => 'categoria-desactivada',
            'is_active' => false,
        ]);

        $response = $this->get(route('catalog.category', $inactiveCat->slug));

        $response->assertStatus(404);
    }

    public function test_product_detail_page_renders_for_published_product(): void
    {
        $response = $this->get(route('catalog.product', $this->publishedProduct->slug));

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => $page
            ->component('Public/Products/Show')
            ->where('product.sku', 'BOT-250-R28')
        );
    }

    public function test_draft_product_returns_404_for_public(): void
    {
        $response = $this->get(route('catalog.product', $this->draftProduct->slug));

        $response->assertStatus(404);
    }

    public function test_contact_page_renders_with_company_settings(): void
    {
        $response = $this->get(route('contact'));

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => $page
            ->component('Public/Contact')
            ->has('contact.whatsapp_number')
            ->where('contact.company_name', 'Plásticos JalMex')
        );
    }

    public function test_about_page_renders(): void
    {
        $response = $this->get(route('about'));

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => $page
            ->component('Public/About')
        );
    }

    public function test_sitemap_returns_valid_xml(): void
    {
        $response = $this->get(route('sitemap'));

        $response->assertStatus(200);
        $this->assertStringContainsString('application/xml', $response->headers->get('Content-Type'));
        $this->assertStringContainsString('<urlset', $response->getContent());
        $this->assertStringContainsString('botella-pet-250-ml-boca-r-28', $response->getContent());
    }

    public function test_robots_txt_disallows_admin(): void
    {
        $response = $this->get(route('robots'));

        $response->assertStatus(200);
        $this->assertStringContainsString('Disallow: /admin/', $response->getContent());
    }
}
