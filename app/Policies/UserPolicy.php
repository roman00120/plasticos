<?php

namespace App\Policies;

use App\Models\User;

class UserPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->hasPermission('users.view');
    }

    public function view(User $user, User $model): bool
    {
        return $user->hasPermission('users.view');
    }

    public function create(User $user): bool
    {
        return $user->hasPermission('users.create');
    }

    public function update(User $user, User $model): bool
    {
        if (!$user->hasPermission('users.update')) {
            return false;
        }

        // Si el usuario objetivo es Superadmin, sólo un Superadmin puede editarlo
        if ($model->isSuperAdmin() && !$user->isSuperAdmin()) {
            return false;
        }

        return true;
    }

    public function toggleStatus(User $user, User $model): bool
    {
        if (!$user->hasPermission('users.deactivate')) {
            return false;
        }

        // No permitir auto-desactivación
        if ($user->id === $model->id) {
            return false;
        }

        // Salvaguarda vital: Si se intenta desactivar a un Superadmin activo, verificar que no sea el último
        if ($model->isSuperAdmin() && $model->is_active) {
            $activeSuperAdmins = User::whereHas('role', fn($q) => $q->where('slug', 'super_admin'))
                ->where('is_active', true)
                ->count();

            if ($activeSuperAdmins <= 1) {
                return false;
            }
        }

        return true;
    }

    public function delete(User $user, User $model): bool
    {
        if (!$user->hasPermission('users.delete')) {
            return false;
        }

        // No permitir auto-eliminación
        if ($user->id === $model->id) {
            return false;
        }

        // Salvaguarda vital: No eliminar al último Superadmin activo
        if ($model->isSuperAdmin()) {
            $activeSuperAdmins = User::whereHas('role', fn($q) => $q->where('slug', 'super_admin'))
                ->where('is_active', true)
                ->count();

            if ($activeSuperAdmins <= 1) {
                return false;
            }
        }

        return true;
    }
}
