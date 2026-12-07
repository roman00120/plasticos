<?php

namespace App\Console\Commands;

use App\Models\Category;
use App\Models\Product;
use App\Models\ProductAttribute;
use App\Models\ProductImage;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

class ImportCatalog extends Command
{
    protected $signature = 'jalmex:import-catalog
                            {--replace : Reemplaza las categorías y productos existentes por el catálogo oficial sin tocar usuarios ni configuraciones}
                            {--file= : Ruta alternativa al archivo JSON del catálogo}';

    protected $description = 'Importa de forma rápida y segura el catálogo completo de Plásticos JalMex desde JSON';

    public function handle(): int
    {
        $filePath = $this->option('file') ?: database_path('data/catalogo_jalmex.json');

        if (!file_exists($filePath)) {
            $this->error("No se encontró el archivo de catálogo: {$filePath}");
            return Command::FAILURE;
        }

        $data = json_decode(file_get_contents($filePath), true);
        if (!is_array($data) || empty($data['categories']) || empty($data['products'])) {
            $this->error('El archivo JSON del catálogo no tiene una estructura válida.');
            return Command::FAILURE;
        }

        $this->info('Iniciando importación del catálogo oficial de Plásticos JalMex...');
        $replace = (bool) $this->option('replace');
        $now = now();

        try {
            if ($replace) {
                $this->warn('Limpiando catálogo anterior (usuarios, roles y configuraciones permanecen intactos)...');
                Schema::disableForeignKeyConstraints();
                DB::table('product_attributes')->delete();
                DB::table('product_images')->delete();
                DB::table('products')->delete();
                DB::table('categories')->delete();
                Schema::enableForeignKeyConstraints();
            }

            DB::beginTransaction();

            // 1. Categorías y Subcategorías
            $categoryIdBySlug = [];
            $subcategoryCount = 0;

            foreach ($data['categories'] as $catData) {
                $subcategories = $catData['subcategories'] ?? [];
                unset($catData['subcategories']);

                $category = Category::updateOrCreate(
                    ['slug' => $catData['slug']],
                    [
                        'parent_id' => null,
                        'name' => $catData['name'],
                        'description' => $catData['description'] ?? null,
                        'image_path' => $catData['image_path'] ?? null,
                        'is_active' => true,
                        'is_featured' => (bool) ($catData['is_featured'] ?? false),
                        'order' => (int) ($catData['order'] ?? 0),
                    ]
                );

                $categoryIdBySlug[$category->slug] = $category->id;

                foreach ($subcategories as $subData) {
                    $sub = Category::updateOrCreate(
                        ['slug' => $subData['slug']],
                        [
                            'parent_id' => $category->id,
                            'name' => $subData['name'],
                            'description' => $subData['description'] ?? null,
                            'image_path' => null,
                            'is_active' => true,
                            'is_featured' => false,
                            'order' => (int) ($subData['order'] ?? 0),
                        ]
                    );
                    $categoryIdBySlug[$sub->slug] = $sub->id;
                    $subcategoryCount++;
                }
            }

            // 2. Productos, Imágenes y Atributos
            $productCount = 0;
            $imageRows = [];
            $attributeRows = [];

            foreach ($data['products'] as $pData) {
                $catId = $categoryIdBySlug[$pData['category_slug']] ?? null;
                if (!$catId) {
                    continue;
                }
                $subId = !empty($pData['subcategory_slug'])
                    ? ($categoryIdBySlug[$pData['subcategory_slug']] ?? null)
                    : null;

                $product = Product::updateOrCreate(
                    ['sku' => $pData['sku']],
                    [
                        'category_id' => $catId,
                        'subcategory_id' => $subId,
                        'name' => $pData['name'],
                        'slug' => $pData['slug'],
                        'short_description' => $pData['short_description'] ?? null,
                        'description' => $pData['description'] ?? null,
                        'material_type' => $pData['material_type'] ?? null,
                        'capacity_volume' => $pData['capacity_volume'] ?? null,
                        'neck_finish' => $pData['neck_finish'] ?? null,
                        'is_featured' => (bool) ($pData['is_featured'] ?? false),
                        'is_active' => (bool) ($pData['is_active'] ?? true),
                        'order' => (int) ($pData['order'] ?? 0),
                    ]
                );

                if (!$replace) {
                    $product->images()->delete();
                    $product->attributes()->delete();
                }

                if (!empty($pData['image_path'])) {
                    $imageRows[] = [
                        'product_id' => $product->id,
                        'image_path' => $pData['image_path'],
                        'alt_text' => $product->name,
                        'is_primary' => true,
                        'order' => 1,
                        'created_at' => $now,
                        'updated_at' => $now,
                    ];
                }

                foreach ($pData['attributes'] ?? [] as $idx => $attr) {
                    $attributeRows[] = [
                        'product_id' => $product->id,
                        'name' => $attr['name'],
                        'value' => $attr['value'],
                        'order' => $idx + 1,
                        'created_at' => $now,
                        'updated_at' => $now,
                    ];
                }

                $productCount++;
            }

            foreach (array_chunk($imageRows, 250) as $chunk) {
                ProductImage::insert($chunk);
            }

            foreach (array_chunk($attributeRows, 500) as $chunk) {
                ProductAttribute::insert($chunk);
            }

            DB::commit();

            $this->info("✓ Categorías principales: " . count($data['categories']));
            $this->info("✓ Subcategorías:          {$subcategoryCount}");
            $this->info("✓ Productos importados:   {$productCount}");
            $this->info("✓ Imágenes vinculadas:    " . count($imageRows));
            $this->info("✓ Atributos técnicos:     " . count($attributeRows));

            return Command::SUCCESS;
        } catch (\Throwable $e) {
            DB::rollBack();
            Schema::enableForeignKeyConstraints();
            $this->error('Error al importar el catálogo: ' . $e->getMessage());
            return Command::FAILURE;
        }
    }
}
