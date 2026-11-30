<?php

namespace Tests\Feature;

use App\Models\Category;
use App\Models\Product;
use App\Models\Role;
use App\Models\User;
use Database\Seeders\RolePermissionSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AdminCategoryTest extends TestCase
{
    use RefreshDatabase;

    protected User $admin;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(RolePermissionSeeder::class);

        $superAdminRole = Role::where('slug', 'super_admin')->first();
        $this->admin = User::factory()->create([
            'role_id' => $superAdminRole->id,
            'is_active' => true,
        ]);
    }

    public function test_admin_can_view_category_tree(): void
    {
        $parent = Category::create([
            'name' => 'Botellas',
            'slug' => 'botellas',
            'is_active' => true,
        ]);

        Category::create([
            'name' => 'Botellas Cosméticas',
            'slug' => 'botellas-cosmeticas',
            'parent_id' => $parent->id,
            'is_active' => true,
        ]);

        $response = $this->actingAs($this->admin)->get(route('admin.categories.index'));

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => $page
            ->component('Admin/Categories/Index')
            ->has('categories', 1)
            ->where('categories.0.children.0.name', 'Botellas Cosméticas')
        );
    }

    public function test_admin_can_create_category_and_subcategory(): void
    {
        $response = $this->actingAs($this->admin)->post(route('admin.categories.store'), [
            'name' => 'Tapas',
            'description' => 'Todo tipo de tapas plásticas',
            'is_active' => true,
            'sort_order' => 1,
        ]);

        $response->assertRedirect(route('admin.categories.index'));
        $this->assertDatabaseHas('categories', [
            'name' => 'Tapas',
            'slug' => 'tapas',
            'parent_id' => null,
        ]);

        $parent = Category::where('slug', 'tapas')->first();

        $subResponse = $this->actingAs($this->admin)->post(route('admin.categories.store'), [
            'name' => 'Tapas de Seguridad',
            'parent_id' => $parent->id,
            'is_active' => true,
            'sort_order' => 1,
        ]);

        $subResponse->assertRedirect(route('admin.categories.index'));
        $this->assertDatabaseHas('categories', [
            'name' => 'Tapas de Seguridad',
            'slug' => 'tapas-de-seguridad',
            'parent_id' => $parent->id,
        ]);
    }

    public function test_cannot_delete_category_with_products(): void
    {
        $category = Category::create([
            'name' => 'Goteros',
            'slug' => 'goteros',
            'is_active' => true,
        ]);

        Product::create([
            'name' => 'Gotero Vidrio/Plástico 30ml',
            'slug' => 'gotero-30ml',
            'sku' => 'GOT-030',
            'category_id' => $category->id,
            'is_active' => true,
        ]);

        $response = $this->actingAs($this->admin)->delete(route('admin.categories.destroy', $category));

        $response->assertSessionHas('error');
        $this->assertDatabaseHas('categories', ['id' => $category->id]);
    }
}
