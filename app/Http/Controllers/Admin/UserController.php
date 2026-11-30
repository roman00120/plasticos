<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\UserRequest;
use App\Models\Role;
use App\Models\User;
use App\Services\ActivityLogger;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;
use Inertia\Response;

class UserController extends Controller
{
    public function index(Request $request): Response
    {
        $this->authorize('viewAny', User::class);

        $query = User::with('role');

        if ($search = $request->input('search')) {
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('email', 'like', "%{$search}%");
            });
        }

        if ($roleId = $request->input('role_id')) {
            $query->where('role_id', $roleId);
        }

        $users = $query->latest('id')->paginate(15)->withQueryString();
        $roles = Role::orderBy('name')->get();

        return Inertia::render('Admin/Users/Index', [
            'users' => $users,
            'roles' => $roles,
            'filters' => $request->only(['search', 'role_id']),
        ]);
    }

    public function store(UserRequest $request): RedirectResponse
    {
        $this->authorize('create', User::class);

        $data = $request->validated();
        $data['password'] = Hash::make($data['password']);

        $user = User::create($data);

        ActivityLogger::log('created', 'users', $user->id, "{$user->name} ({$user->email})");

        return redirect()->route('admin.users.index')->with('success', "Usuario '{$user->name}' registrado con éxito.");
    }

    public function update(UserRequest $request, User $user): RedirectResponse
    {
        $this->authorize('update', $user);

        $data = $request->validated();
        if (!empty($data['password'])) {
            $data['password'] = Hash::make($data['password']);
        } else {
            unset($data['password']);
        }

        $user->update($data);

        ActivityLogger::log('updated', 'users', $user->id, "{$user->name} ({$user->email})");

        return redirect()->route('admin.users.index')->with('success', "Usuario '{$user->name}' actualizado correctamente.");
    }

    public function toggleStatus(User $user): RedirectResponse
    {
        $this->authorize('toggleStatus', $user);

        if ($user->id === auth()->id()) {
            return redirect()->route('admin.users.index')->with('error', 'No puedes suspender tu propia cuenta de usuario.');
        }

        if ($user->isSuperAdmin() && $user->is_active) {
            $activeSuperAdmins = User::whereHas('role', fn($q) => $q->where('slug', 'super_admin'))
                ->where('is_active', true)
                ->count();

            if ($activeSuperAdmins <= 1) {
                return redirect()->route('admin.users.index')->with('error', 'No es posible suspender al único Super Administrador activo.');
            }
        }

        $user->is_active = !$user->is_active;
        $user->save();

        $action = $user->is_active ? 'activado' : 'suspendido';
        ActivityLogger::log('updated', 'users', $user->id, "Usuario {$user->email} -> {$action}");

        return redirect()->route('admin.users.index')->with('success', "El usuario ha sido {$action}.");
    }

    public function destroy(User $user): RedirectResponse
    {
        $this->authorize('delete', $user);

        if ($user->id === auth()->id()) {
            return redirect()->route('admin.users.index')->with('error', 'No puedes eliminar tu propia cuenta de usuario.');
        }

        if ($user->isSuperAdmin()) {
            $superAdminsCount = User::whereHas('role', fn($q) => $q->where('slug', 'super_admin'))->count();
            if ($superAdminsCount <= 1) {
                return redirect()->route('admin.users.index')->with('error', 'No es posible eliminar al único Super Administrador del sistema.');
            }
        }

        $email = $user->email;
        $id = $user->id;

        ActivityLogger::log('deleted', 'users', $id, "Usuario eliminado: {$email}");
        $user->delete();

        return redirect()->route('admin.users.index')->with('success', "Usuario '{$email}' eliminado del sistema.");
    }
}
