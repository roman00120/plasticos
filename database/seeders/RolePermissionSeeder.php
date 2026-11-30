<?php

namespace Database\Seeders;

use App\Models\Permission;
use App\Models\Role;
use Illuminate\Database\Seeder;

class RolePermissionSeeder extends Seeder
{
    public function run(): void
    {
        $permissions = [
            // Dashboard
            ['name' => 'Ver Dashboard', 'slug' => 'dashboard.view', 'module' => 'dashboard', 'description' => 'Acceso a las métricas e indicadores del dashboard'],
            // Productos
            ['name' => 'Ver Productos', 'slug' => 'products.view', 'module' => 'products', 'description' => 'Listar y consultar productos'],
            ['name' => 'Crear Productos', 'slug' => 'products.create', 'module' => 'products', 'description' => 'Crear nuevos envases en el catálogo'],
            ['name' => 'Editar Productos', 'slug' => 'products.update', 'module' => 'products', 'description' => 'Modificar especificaciones y datos del producto'],
            ['name' => 'Eliminar Productos', 'slug' => 'products.delete', 'module' => 'products', 'description' => 'Eliminar envases del catálogo'],
            ['name' => 'Publicar Productos', 'slug' => 'products.publish', 'module' => 'products', 'description' => 'Cambiar estado de borrador a publicado'],
            // Imágenes
            ['name' => 'Subir Imágenes', 'slug' => 'images.upload', 'module' => 'images', 'description' => 'Cargar y ordenar fotografías de la galería'],
            ['name' => 'Eliminar Imágenes', 'slug' => 'images.delete', 'module' => 'images', 'description' => 'Eliminar fotografías de productos'],
            // Categorías
            ['name' => 'Ver Categorías', 'slug' => 'categories.view', 'module' => 'categories', 'description' => 'Consultar categorías y subcategorías'],
            ['name' => 'Crear Categorías', 'slug' => 'categories.create', 'module' => 'categories', 'description' => 'Dar de alta nuevas familias o subfamilias'],
            ['name' => 'Editar Categorías', 'slug' => 'categories.update', 'module' => 'categories', 'description' => 'Modificar nombres, slugs e imágenes de categorías'],
            ['name' => 'Eliminar Categorías', 'slug' => 'categories.delete', 'module' => 'categories', 'description' => 'Eliminar categorías vacías'],
            // Usuarios
            ['name' => 'Ver Usuarios', 'slug' => 'users.view', 'module' => 'users', 'description' => 'Consultar lista de usuarios administrativos'],
            ['name' => 'Crear Usuarios', 'slug' => 'users.create', 'module' => 'users', 'description' => 'Dar de alta nuevos usuarios con rol'],
            ['name' => 'Editar Usuarios', 'slug' => 'users.update', 'module' => 'users', 'description' => 'Modificar datos de usuario y restablecer contraseñas'],
            ['name' => 'Suspender Usuarios', 'slug' => 'users.deactivate', 'module' => 'users', 'description' => 'Activar o desactivar accesos'],
            ['name' => 'Eliminar Usuarios', 'slug' => 'users.delete', 'module' => 'users', 'description' => 'Eliminar cuentas de usuario no críticas'],
            // Roles
            ['name' => 'Ver Roles', 'slug' => 'roles.view', 'module' => 'roles', 'description' => 'Consultar roles y permisos asignados'],
            ['name' => 'Administrar Roles', 'slug' => 'roles.manage', 'module' => 'roles', 'description' => 'Modificar asignación de permisos por rol'],
            // Configuración
            ['name' => 'Ver Configuración', 'slug' => 'settings.view', 'module' => 'settings', 'description' => 'Consultar datos comerciales y WhatsApp'],
            ['name' => 'Editar Configuración', 'slug' => 'settings.update', 'module' => 'settings', 'description' => 'Actualizar número de WhatsApp y datos generales'],
            // Auditoría
            ['name' => 'Ver Auditoría', 'slug' => 'activity.view', 'module' => 'activity', 'description' => 'Consultar historial inmutable de actividad'],
        ];

        foreach ($permissions as $permData) {
            Permission::updateOrCreate(['slug' => $permData['slug']], $permData);
        }

        // Roles
        $superAdminRole = Role::updateOrCreate(['slug' => 'super_admin'], [
            'name' => 'Superadministrador',
            'description' => 'Acceso total y control supremo del catálogo, usuarios, configuraciones y auditoría.',
        ]);

        $adminRole = Role::updateOrCreate(['slug' => 'admin'], [
            'name' => 'Administrador',
            'description' => 'Gestión operativa del catálogo: productos, categorías, imágenes y dashboard.',
        ]);

        $editorRole = Role::updateOrCreate(['slug' => 'editor'], [
            'name' => 'Editor',
            'description' => 'Captura y actualización de fichas de envases, atributos técnicos y fotos.',
        ]);

        // Asignación a Superadmin: Todos los permisos
        $allPermissionIds = Permission::all()->pluck('id')->toArray();
        $superAdminRole->permissions()->sync($allPermissionIds);

        // Asignación a Admin: Operación de catálogo
        $adminPermSlugs = [
            'dashboard.view',
            'products.view', 'products.create', 'products.update', 'products.delete', 'products.publish',
            'categories.view', 'categories.create', 'categories.update', 'categories.delete',
            'images.upload', 'images.delete',
        ];
        $adminPermIds = Permission::whereIn('slug', $adminPermSlugs)->pluck('id')->toArray();
        $adminRole->permissions()->sync($adminPermIds);

        // Asignación a Editor: Captura de catálogo
        $editorPermSlugs = [
            'dashboard.view',
            'products.view', 'products.create', 'products.update',
            'categories.view',
            'images.upload',
        ];
        $editorPermIds = Permission::whereIn('slug', $editorPermSlugs)->pluck('id')->toArray();
        $editorRole->permissions()->sync($editorPermIds);
    }
}
