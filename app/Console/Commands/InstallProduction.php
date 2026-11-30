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
                            {--force : Ejecutar sin solicitar confirmación interactiva}
                            {--from-sql : Inicializar ejecutando directamente el volcado database_backup_mysql.sql}
                            {--admin-password= : Contraseña personalizada para el superadministrador}';

    protected $description = 'Instalador integral automatizado para el despliegue en producción de Plásticos JalMex';

    public function handle(): int
    {
        $this->newLine();
        $this->line('<bg=green;fg=white;options=bold>  ============================================================  </>');
        $this->line('<bg=green;fg=white;options=bold>     PLÁSTICOS JALMEX — INSTALADOR AUTOMATIZADO DE PRODUCCIÓN   </>');
        $this->line('<bg=green;fg=white;options=bold>  ============================================================  </>');
        $this->newLine();

        // 1. Verificar Conexión a la Base de Datos
        $this->info('1/4 Verificando conexión a la base de datos...');
        try {
            DB::connection()->getPdo();
            $dbName = DB::connection()->getDatabaseName();
            $dbDriver = DB::connection()->getDriverName();
            $this->line("   <fg=green>✓ Conexión establecida exitosamente con {$dbDriver} [{$dbName}].</>");
        } catch (\Throwable $e) {
            $this->error("   ✗ Error de conexión: " . $e->getMessage());
            $this->error("   Por favor verifica que DB_HOST, DB_DATABASE, DB_USERNAME y DB_PASSWORD en .env sean correctos.");
            return Command::FAILURE;
        }

        // 2. Instalación de Esquema y Datos Iniciales
        $this->newLine();
        $this->info('2/4 Configurando esquema de base de datos y catálogo...');

        if ($this->option('from-sql')) {
            $sqlFile = database_path('database_backup_mysql.sql');
            if (!file_exists($sqlFile)) {
                $this->error("   ✗ No se encontró el archivo: {$sqlFile}");
                return Command::FAILURE;
            }
            $this->line("   Importando volcado SQL completo ({$sqlFile})...");
            $sql = file_get_contents($sqlFile);
            DB::unprepared($sql);
            $this->line('   <fg=green>✓ Volcado SQL importado exitosamente.</>');
        } else {
            $this->line('   Ejecutando migraciones de base de datos...');
            Artisan::call('migrate', ['--force' => true]);
            $this->line('   <fg=green>✓ Migraciones completadas.</>');

            $this->line('   Poblando roles, permisos, categorías y catálogo inicial...');
            Artisan::call('db:seed', ['--force' => true]);
            $this->line('   <fg=green>✓ Catálogo inicial y configuraciones cargadas.</>');
        }

        // 3. Configuración del Superadministrador
        $this->newLine();
        $this->info('3/4 Verificando cuenta de Superadministrador...');
        $superAdminRole = Role::where('slug', 'super_admin')->first();
        if ($superAdminRole) {
            $adminEmail = 'admin@plasticosjalmex.com';
            $password = $this->option('admin-password') ?: 'Jalmex@2026#Secure!X9k';

            $user = User::updateOrCreate(
                ['email' => $adminEmail],
                [
                    'name' => 'Roman Administrador',
                    'role_id' => $superAdminRole->id,
                    'password' => Hash::make($password),
                    'is_active' => true,
                ]
            );

            $this->line("   <fg=green>✓ Usuario Superadministrador listo: {$adminEmail}</>");
            $this->line("   <fg=yellow>  Contraseña activa: {$password}</>");
        }

        // 4. Optimización de Caché para Producción
        $this->newLine();
        $this->info('4/4 Optimizando caché de rutas y configuraciones...');
        try {
            Artisan::call('config:cache');
            Artisan::call('route:cache');
            Artisan::call('view:cache');
            $this->line('   <fg=green>✓ Caché de producción compilada (config, rutas, vistas).</>');
        } catch (\Throwable $e) {
            $this->warn('   ! Aviso: No se pudo compilar caché automática: ' . $e->getMessage());
        }

        // Resumen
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
