<?php

namespace Tests\Feature;

use App\Models\Category;
use App\Models\Product;
use App\Models\Role;
use App\Models\User;
use Database\Seeders\RolePermissionSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class AdminProductTest extends TestCase
{
    use RefreshDatabase;

    protected User $admin;
    protected Category $category;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(RolePermissionSeeder::class);

        $superAdminRole = Role::where('slug', 'super_admin')->first();
        $this->admin = User::factory()->create([
            'role_id' => $superAdminRole->id,
            'is_active' => true,
        ]);

        $this->category = Category::create([
            'name' => 'Envases PET',
            'slug' => 'envases-pet',
            'is_active' => true,
        ]);
    }

    public function test_admin_can_view_product_list(): void
    {
        Product::create([
            'name' => 'Botella Boston 250ml',
            'slug' => 'botella-boston-250ml',
            'sku' => 'BOT-250-BOS',
            'category_id' => $this->category->id,
            'is_active' => true,
        ]);

        $response = $this->actingAs($this->admin)->get(route('admin.products.index'));

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => $page
            ->component('Admin/Products/Index')
            ->has('products.data', 1)
        );
    }

    public function test_admin_can_create_product_with_attributes(): void
    {
        Storage::fake('public');

        $payload = [
            'name' => 'Tarro Cosmético 50g',
            'sku' => 'TAR-050-COS',
            'category_id' => $this->category->id,
            'description' => 'Tarro de polipropileno de alta densidad ideal para cremas cosméticas.',
            'is_active' => true,
            'is_featured' => true,
            'attributes' => [
                ['name' => 'Material', 'value' => 'Polipropileno (PP)'],
                ['name' => 'Capacidad', 'value' => '50 gramos'],
                ['name' => 'Rosca', 'value' => 'R-50']
            ]
        ];

        $response = $this->actingAs($this->admin)->post(route('admin.products.store'), $payload);

        $response->assertRedirect(route('admin.products.index'));
        $this->assertDatabaseHas('products', [
            'name' => 'Tarro Cosmético 50g',
            'sku' => 'TAR-050-COS',
            'category_id' => $this->category->id,
            'is_featured' => true,
        ]);

        $product = Product::where('sku', 'TAR-050-COS')->first();
        $this->assertCount(3, $product->attributes);
        $this->assertDatabaseHas('product_attributes', [
            'product_id' => $product->id,
            'name' => 'Material',
            'value' => 'Polipropileno (PP)'
        ]);
    }

    public function test_rejects_duplicate_sku(): void
    {
        Product::create([
            'name' => 'Producto 1',
            'slug' => 'producto-1',
            'sku' => 'SKU-EXISTING',
            'category_id' => $this->category->id,
            'is_active' => true,
        ]);

        $payload = [
            'name' => 'Producto 2',
            'sku' => 'SKU-EXISTING',
            'category_id' => $this->category->id,
            'is_active' => true,
        ];

        $response = $this->actingAs($this->admin)->post(route('admin.products.store'), $payload);

        $response->assertSessionHasErrors('sku');
    }

    public function test_admin_can_toggle_product_status(): void
    {
        $product = Product::create([
            'name' => 'Atomizador Gatillo',
            'slug' => 'atomizador-gatillo',
            'sku' => 'ATO-GAT-01',
            'category_id' => $this->category->id,
            'is_active' => true,
        ]);

        $response = $this->actingAs($this->admin)->patch(route('admin.products.toggle-publish', $product));

        $response->assertRedirect();
        $this->assertDatabaseHas('products', [
            'id' => $product->id,
            'is_active' => false,
        ]);
    }

    public function test_admin_can_delete_product(): void
    {
        $product = Product::create([
            'name' => 'Tapa Flip Top',
            'slug' => 'tapa-flip-top',
            'sku' => 'TAP-FLIP-28',
            'category_id' => $this->category->id,
            'is_active' => true,
        ]);

        $response = $this->actingAs($this->admin)->delete(route('admin.products.destroy', $product));

        $response->assertRedirect(route('admin.products.index'));
        $this->assertDatabaseMissing('products', ['id' => $product->id]);
    }

    public function test_admin_can_upload_and_delete_product_images(): void
    {
        Storage::fake('public');

        $imageFile = UploadedFile::fake()->create('test_product.jpg', 100, 'image/jpeg');

        $payload = [
            'name' => 'Envase Ámbar 100ml',
            'sku' => 'ENV-AMB-100',
            'category_id' => $this->category->id,
            'is_active' => true,
            'images' => [$imageFile]
        ];

        $response = $this->actingAs($this->admin)->post(route('admin.products.store'), $payload);
        $response->assertRedirect(route('admin.products.index'));

        $product = Product::where('sku', 'ENV-AMB-100')->first();
        $this->assertNotNull($product);
        $this->assertCount(1, $product->images);

        $image = $product->images->first();
        $this->assertTrue((bool)$image->is_primary);

        // Delete image
        $deleteResponse = $this->actingAs($this->admin)->delete(route('admin.images.destroy', $image));
        $deleteResponse->assertRedirect();
        $this->assertDatabaseMissing('product_images', ['id' => $image->id]);
    }

    public function test_admin_can_set_primary_image(): void
    {
        Storage::fake('public');

        $product = Product::create([
            'name' => 'Envase Dosificador',
            'slug' => 'envase-dosificador',
            'sku' => 'ENV-DOS-01',
            'category_id' => $this->category->id,
            'is_active' => true,
        ]);

        $img1 = $product->images()->create(['image_path' => 'products/img1.webp', 'is_primary' => true, 'order' => 0]);
        $img2 = $product->images()->create(['image_path' => 'products/img2.webp', 'is_primary' => false, 'order' => 1]);

        $response = $this->actingAs($this->admin)->patch(route('admin.images.primary', $img2));
        $response->assertRedirect();

        $this->assertFalse((bool)$img1->fresh()->is_primary);
        $this->assertTrue((bool)$img2->fresh()->is_primary);
    }
}
