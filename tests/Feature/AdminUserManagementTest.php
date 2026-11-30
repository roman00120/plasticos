<?php

namespace Tests\Feature;

use App\Models\Role;
use App\Models\User;
use Database\Seeders\RolePermissionSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AdminUserManagementTest extends TestCase
{
    use RefreshDatabase;

    protected User $superAdmin;
    protected Role $superAdminRole;
    protected Role $adminRole;
    protected Role $editorRole;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(RolePermissionSeeder::class);

        $this->superAdminRole = Role::where('slug', 'super_admin')->first();
        $this->adminRole = Role::where('slug', 'admin')->first();
        $this->editorRole = Role::where('slug', 'editor')->first();

        $this->superAdmin = User::factory()->create([
            'role_id' => $this->superAdminRole->id,
            'is_active' => true,
        ]);
    }

    public function test_superadmin_can_view_users(): void
    {
        $response = $this->actingAs($this->superAdmin)->get(route('admin.users.index'));

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => $page
            ->component('Admin/Users/Index')
            ->has('users.data', 1)
        );
    }

    public function test_can_create_new_editor_user(): void
    {
        $response = $this->actingAs($this->superAdmin)->post(route('admin.users.store'), [
            'name' => 'Editor Catálogo',
            'email' => 'editor@plasticosjalmex.com',
            'password' => 'Password123!',
            'password_confirmation' => 'Password123!',
            'role_id' => $this->editorRole->id,
            'is_active' => true,
        ]);

        $response->assertRedirect(route('admin.users.index'));
        $this->assertDatabaseHas('users', [
            'email' => 'editor@plasticosjalmex.com',
            'role_id' => $this->editorRole->id,
            'is_active' => true,
        ]);
    }

    public function test_cannot_delete_self(): void
    {
        $response = $this->actingAs($this->superAdmin)->delete(route('admin.users.destroy', $this->superAdmin));

        $response->assertSessionHas('error');
        $this->assertDatabaseHas('users', ['id' => $this->superAdmin->id]);
    }

    public function test_cannot_deactivate_last_super_admin(): void
    {
        $response = $this->actingAs($this->superAdmin)->patch(route('admin.users.toggle-status', $this->superAdmin));

        $response->assertSessionHas('error');
        $this->assertDatabaseHas('users', [
            'id' => $this->superAdmin->id,
            'is_active' => true,
        ]);
    }

    public function test_editor_cannot_access_user_management(): void
    {
        $editor = User::factory()->create([
            'role_id' => $this->editorRole->id,
            'is_active' => true,
        ]);

        $response = $this->actingAs($editor)->get(route('admin.users.index'));

        $response->assertStatus(403);
    }
}
