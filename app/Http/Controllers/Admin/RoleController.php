<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Permission;
use App\Models\Role;
use App\Services\ActivityLogger;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class RoleController extends Controller
{
    public function index(): Response
    {
        $this->authorize('viewAny', Role::class);

        $roles = Role::with(['permissions', 'users' => fn($q) => $q->select('id', 'name', 'email', 'role_id')])
            ->withCount('users')
            ->get();

        $permissionsByModule = Permission::all()->groupBy('module');

        return Inertia::render('Admin/Roles/Index', [
            'roles' => $roles,
            'permissions_by_module' => $permissionsByModule,
        ]);
    }

    public function updatePermissions(Request $request, Role $role): RedirectResponse
    {
        $this->authorize('update', $role);

        // Bloqueo: el rol super_admin siempre mantiene todos los permisos
        if ($role->slug === 'super_admin') {
            return back()->with('error', 'El rol de Superadministrador posee acceso total inmutable.');
        }

        $validated = $request->validate([
            'permissions' => ['present', 'array'],
            'permissions.*' => ['exists:permissions,id'],
        ]);

        $role->permissions()->sync($validated['permissions']);

        ActivityLogger::log('updated', 'roles', $role->id, "Permisos actualizados para el rol {$role->name}");

        return back()->with('success', "Permisos del rol '{$role->name}' actualizados.");
    }
}
