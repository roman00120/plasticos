<?php

namespace Tests\Feature;

use App\Models\Role;
use App\Models\User;
use Database\Seeders\RolePermissionSeeder;
use Database\Seeders\SettingSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AdminRBACPermissionTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(RolePermissionSeeder::class);
        $this->seed(SettingSeeder::class);
    }

    public function test_superadmin_can_access_all_modules(): void
    {
        $superAdmin = User::factory()->create([
            'role_id' => Role::where('slug', 'super_admin')->first()->id,
            'is_active' => true,
        ]);

        $this->actingAs($superAdmin)->get('/admin/dashboard')->assertOk();
        $this->actingAs($superAdmin)->get('/admin/products')->assertOk();
        $this->actingAs($superAdmin)->get('/admin/categories')->assertOk();
        $this->actingAs($superAdmin)->get('/admin/users')->assertOk();
        $this->actingAs($superAdmin)->get('/admin/roles')->assertOk();
        $this->actingAs($superAdmin)->get('/admin/settings')->assertOk();
        $this->actingAs($superAdmin)->get('/admin/activity')->assertOk();
    }

    public function test_admin_can_access_catalog_but_cannot_access_users_or_settings(): void
    {
        $admin = User::factory()->create([
            'role_id' => Role::where('slug', 'admin')->first()->id,
            'is_active' => true,
        ]);

        $this->actingAs($admin)->get('/admin/dashboard')->assertOk();
        $this->actingAs($admin)->get('/admin/products')->assertOk();
        $this->actingAs($admin)->get('/admin/categories')->assertOk();

        // Módulos protegidos deben retornar 403
        $this->actingAs($admin)->get('/admin/users')->assertForbidden();
        $this->actingAs($admin)->get('/admin/roles')->assertForbidden();
        $this->actingAs($admin)->get('/admin/settings')->assertForbidden();
        $this->actingAs($admin)->get('/admin/activity')->assertForbidden();
    }

    public function test_editor_can_view_and_create_products_but_cannot_access_users_or_roles(): void
    {
        $editor = User::factory()->create([
            'role_id' => Role::where('slug', 'editor')->first()->id,
            'is_active' => true,
        ]);

        $this->actingAs($editor)->get('/admin/dashboard')->assertOk();
        $this->actingAs($editor)->get('/admin/products')->assertOk();
        $this->actingAs($editor)->get('/admin/products/create')->assertOk();

        $this->actingAs($editor)->get('/admin/users')->assertForbidden();
        $this->actingAs($editor)->get('/admin/roles')->assertForbidden();
        $this->actingAs($editor)->get('/admin/settings')->assertForbidden();
        $this->actingAs($editor)->get('/admin/activity')->assertForbidden();
    }
}
