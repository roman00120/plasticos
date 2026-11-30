<?php

namespace App\Console\Commands;

use App\Models\Product;
use App\Models\Role;
use App\Models\Setting;
use App\Models\User;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Schema;

class InstallProduction extends Command
{
    protected $signature = 'jalmex:install 
                            {--force : Omitir confirmaciones interactivas (requerido para entornos no interactivos)}
                            {--admin-password= : Contraseña personalizada para el superadministrador}';

    protected $description = 'Instalador integral automatizado para el despliegue inicial en producción de Plásticos JalMex';

    public function handle(): int
    {
        $this->newLine();
        $this->line('<bg=green;fg=white;options=bold>  ============================================================  </>');
        $this->line('<bg=green;fg=white;options=bold>     PLÁSTICOS JALMEX — INSTALADOR AUTOMATIZADO DE PRODUCCIÓN   </>');
        $this->line('<bg=green;fg=white;options=bold>  ============================================================  </>');
        $this->newLine();

        // 1. Verificación Previa de Conexión a la Base de Datos
        $this->info('1/4 Verificando conexión a la base de datos...');
        try {
            DB::connection()->getPdo();
            $dbName = DB::connection()->getDatabaseName();
            $dbDriver = DB::connection()->getDriverName();
            $this->line("   <fg=green>✓ Conexión establecida exitosamente con {$dbDriver} [{$dbName}].</>");
        } catch (\Throwable $e) {
            $this->error("   ✗ Error de conexión con la base de datos.");
            $this->error("   Detalle: " . $e->getMessage());
            $this->error("   Por favor verifica que DB_HOST, DB_DATABASE, DB_USERNAME y DB_PASSWORD en el archivo .env sean correctos.");
            return Command::FAILURE;
        }

        // 2. Comprobar si la base de datos ya contiene tablas existentes
        $existingTables = Schema::getTableListing();
        if (in_array('users', $existingTables) || in_array('products', $existingTables)) {
            $this->newLine();
            $this->warn('   [AVISO DE SEGURIDAD] La base de datos ya contiene tablas del sistema.');
            $this->warn('   Operación abortada de forma segura para proteger la información existente.');
            $this->line('   <fg=yellow>El instalador NO ejecuta operaciones destructivas (DROP TABLE, migrate:fresh ni db:wipe).</>');
            $this->newLine();
            return Command::FAILURE;
        }

        // 3. Confirmación interactiva si no se especificó --force
        if (!$this->option('force')) {
            if (!$this->confirm('¿Deseas proceder con la instalación inicial de Plásticos JalMex?', true)) {
                $this->info('Instalación cancelada por el usuario.');
                return Command::SUCCESS;
            }
        }

        // 4. Mecanismo Único de Instalación: Migraciones y Seeders Idempotentes
        $this->newLine();
        $this->info('2/4 Configurando esquema de base de datos y catálogo...');
        $this->line('   Ejecutando migraciones de base de datos...');
        Artisan::call('migrate', ['--force' => true]);
        $this->line('   <fg=green>✓ Estructura de tablas creada exitosamente.</>');

        $this->line('   Poblando roles, permisos, categorías y catálogo inicial...');
        Artisan::call('db:seed', ['--force' => true]);
        $this->line('   <fg=green>✓ Catálogo inicial y configuraciones cargadas.</>');

        // 5. Configuración del Superadministrador (Sin exponer contraseña en pantalla)
        $this->newLine();
        $this->info('3/4 Verificando cuenta de Superadministrador...');
        $superAdminRole = Role::where('slug', 'super_admin')->first();
        if ($superAdminRole) {
            $adminEmail = 'admin@plasticosjalmex.com';
            $password = $this->option('admin-password') ?: env('ADMIN_INITIAL_PASSWORD', 'Jalmex@2026#Secure!X9k');

            User::updateOrCreate(
                ['email' => $adminEmail],
                [
                    'name' => 'Roman Administrador',
                    'role_id' => $superAdminRole->id,
                    'password' => Hash::make($password),
                    'is_active' => true,
                ]
            );

            $this->line("   <fg=green>✓ Cuenta de Superadministrador configurada: {$adminEmail}</>");
            $this->line('   <fg=green>✓ Credencial privada aplicada de forma segura (sin impresión en pantalla).</>');
        }

        // 6. Optimización de Caché para Producción
        $this->newLine();
        $this->info('4/4 Optimizando caché de producción...');
        try {
            Artisan::call('config:cache');
            Artisan::call('route:cache');
            Artisan::call('view:cache');
            $this->line('   <fg=green>✓ Caché de producción compilada (config, rutas, vistas).</>');
        } catch (\Throwable $e) {
            $this->warn('   ! Aviso: No se pudo compilar caché automática: ' . $e->getMessage());
        }

        // Resumen Final
        $this->newLine();
        $tableCount = count(Schema::getTableListing());
        $productCount = Product::count();
        $whatsappNumber = Setting::where('key', 'whatsapp_number')->value('value') ?? 'No configurado';

        $this->line('<bg=green;fg=white;options=bold>  ============================================================  </>');
        $this->line('<bg=green;fg=white;options=bold>                ¡INSTALACIÓN COMPLETADA CON ÉXITO!              </>');
        $this->line('<bg=green;fg=white;options=bold>  ============================================================  </>');
        $this->line("  • Tablas activas:           <fg=cyan>{$tableCount}</>");
        $this->line("  • Productos en catálogo:    <fg=cyan>{$productCount}</>");
        $this->line("  • WhatsApp comercial:       <fg=cyan>{$whatsappNumber}</>");
        $this->line("  • Acceso Administrativo:    <fg=cyan>/admin/login</>");
        $this->newLine();

        return Command::SUCCESS;
    }
}
