<?php

namespace App\Console\Commands;

use App\Models\Role;
use App\Models\User;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;

class CreateSuperAdmin extends Command
{
    protected $signature = 'jalmex:superadmin {--name= : Nombre del Superadministrador} {--email= : Correo electrónico} {--password= : Contraseña segura}';
    protected $description = 'Crea o actualiza de manera segura el primer Superadministrador del sistema';

    public function handle(): int
    {
        $this->info('=== Creación Segura de Superadministrador — Plásticos JalMex ===');

        $superAdminRole = Role::where('slug', 'super_admin')->first();
        if (!$superAdminRole) {
            $this->error('Error: El rol super_admin no existe. Ejecuta primero php artisan db:seed --class=RolePermissionSeeder');
            return Command::FAILURE;
        }

        $name = $this->option('name') ?: $this->ask('Nombre completo', 'Administrador General');
        $email = $this->option('email') ?: $this->ask('Correo electrónico');

        $validator = Validator::make(
            ['name' => $name, 'email' => $email],
            ['name' => 'required|string|max:100', 'email' => 'required|email|max:150']
        );

        if ($validator->fails()) {
            foreach ($validator->errors()->all() as $error) {
                $this->error($error);
            }
            return Command::FAILURE;
        }

        $password = $this->option('password');
        if (empty($password)) {
            $password = $this->secret('Contraseña (mínimo 8 caracteres)');
            $confirmPassword = $this->secret('Confirmar contraseña');

            if ($password !== $confirmPassword) {
                $this->error('Las contraseñas no coinciden.');
                return Command::FAILURE;
            }
        }

        if (strlen($password) < 8) {
            $this->error('La contraseña debe tener al menos 8 caracteres.');
            return Command::FAILURE;
        }

        $user = User::where('email', $email)->first();

        if ($user) {
            if ($this->confirm("El usuario {$email} ya existe. ¿Deseas actualizarlo como Superadministrador?", true)) {
                $user->update([
                    'name' => $name,
                    'password' => Hash::make($password),
                    'role_id' => $superAdminRole->id,
                    'is_active' => true,
                ]);
                $this->info("¡Usuario {$email} actualizado con éxito como Superadministrador!");
            } else {
                $this->warn('Operación cancelada.');
                return Command::SUCCESS;
            }
        } else {
            $user = User::create([
                'name' => $name,
                'email' => $email,
                'password' => Hash::make($password),
                'role_id' => $superAdminRole->id,
                'is_active' => true,
            ]);
            $this->info("¡Superadministrador {$email} creado con éxito!");
        }

        return Command::SUCCESS;
    }
}
