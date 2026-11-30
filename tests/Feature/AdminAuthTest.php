<?php

namespace Tests\Feature;

use App\Models\Role;
use App\Models\User;
use Database\Seeders\RolePermissionSeeder;
use Database\Seeders\SettingSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AdminAuthTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(RolePermissionSeeder::class);
        $this->seed(SettingSeeder::class);
    }

    public function test_guest_is_redirected_when_accessing_admin_dashboard(): void
    {
        $response = $this->get('/admin/dashboard');
        $response->assertRedirect('/login');
    }

    public function test_active_superadmin_can_login_and_is_redirected_to_admin_dashboard(): void
    {
        $superAdminRole = Role::where('slug', 'super_admin')->first();
        $user = User::factory()->create([
            'role_id' => $superAdminRole->id,
            'is_active' => true,
            'password' => bcrypt('Password2026!'),
        ]);

        $response = $this->post('/login', [
            'email' => $user->email,
            'password' => 'Password2026!',
        ]);

        $this->assertAuthenticatedAs($user);
        $response->assertRedirect(route('admin.dashboard'));
    }

    public function test_inactive_user_cannot_login(): void
    {
        $superAdminRole = Role::where('slug', 'super_admin')->first();
        $user = User::factory()->create([
            'role_id' => $superAdminRole->id,
            'is_active' => false,
            'password' => bcrypt('Password2026!'),
        ]);

        $response = $this->from('/login')->post('/login', [
            'email' => $user->email,
            'password' => 'Password2026!',
        ]);

        $this->assertGuest();
        $response->assertSessionHasErrors('email');
    }

    public function test_user_cannot_login_with_invalid_password(): void
    {
        $user = User::factory()->create([
            'password' => bcrypt('CorrectPassword1!'),
        ]);

        $response = $this->post('/login', [
            'email' => $user->email,
            'password' => 'WrongPassword',
        ]);

        $this->assertGuest();
        $response->assertSessionHasErrors('email');
    }

    public function test_authenticated_user_can_logout(): void
    {
        $user = User::factory()->create(['is_active' => true]);

        $response = $this->actingAs($user)->post('/logout');

        $this->assertGuest();
        $response->assertRedirect(route('admin.login'));
    }
}
