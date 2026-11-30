<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            [
                'name' => 'Botellas',
                'slug' => 'botellas',
                'description' => 'Botellas plásticas para cosmética, bebidas, fármacos y limpieza.',
                'image_path' => 'categories/botellas.jpg',
                'is_featured' => true,
                'order' => 1,
                'subcategories' => [
                    ['name' => 'Botellas PET Cristal', 'slug' => 'botellas-pet-cristal', 'description' => 'Botellas de alta transparencia en resina PET'],
                    ['name' => 'Botellas PEAD Industriales', 'slug' => 'botellas-pead-industriales', 'description' => 'Polietileno de alta densidad opaco y resistente'],
                ],
            ],
            [
                'name' => 'Tapas',
                'slug' => 'tapas',
                'description' => 'Tapas de rosca, liners de inducción, tapas flip-top y de seguridad.',
                'image_path' => 'categories/tapas.jpg',
                'is_featured' => true,
                'order' => 2,
                'subcategories' => [
                    ['name' => 'Tapas Inviolables', 'slug' => 'tapas-inviolables', 'description' => 'Con cinturón de seguridad desprendible'],
                    ['name' => 'Tapas Flip-Top', 'slug' => 'tapas-flip-top', 'description' => 'Dispensadoras de apertura rápida'],
                ],
            ],
            [
                'name' => 'Bombas',
                'slug' => 'bombas',
                'description' => 'Bombas dosificadoras de loción, jabón líquido y gel.',
                'image_path' => 'categories/bombas.jpg',
                'is_featured' => true,
                'order' => 3,
                'subcategories' => [],
            ],
            [
                'name' => 'Tarros cosméticos',
                'slug' => 'tarros-cosmeticos',
                'description' => 'Tarros de boca ancha con liner y contratapa para cremas y geles.',
                'image_path' => 'categories/tarros-cosmeticos.jpg',
                'is_featured' => true,
                'order' => 4,
                'subcategories' => [],
            ],
            [
                'name' => 'Pistolas atomizadoras',
                'slug' => 'pistolas-atomizadoras',
                'description' => 'Gatillos pulverizadores de uso rudo y doméstico.',
                'image_path' => 'categories/pistolas-atomizadoras.jpg',
                'is_featured' => true,
                'order' => 5,
                'subcategories' => [],
            ],
            [
                'name' => 'Airless',
                'slug' => 'airless',
                'description' => 'Sistemas de dispensación al vacío para cosmética de alta gama.',
                'image_path' => 'categories/airless.jpg',
                'is_featured' => true,
                'order' => 6,
                'subcategories' => [],
            ],
            [
                'name' => 'Pastilleros',
                'slug' => 'pastilleros',
                'description' => 'Frascos cilíndricos con tapa estriada para cápsulas y tabletas.',
                'image_path' => 'categories/pastilleros.jpg',
                'is_featured' => true,
                'order' => 7,
                'subcategories' => [],
            ],
            [
                'name' => 'Goteros',
                'slug' => 'goteros',
                'description' => 'Frascos ámbar y cristalinos con pipeta de vidrio o bulbo dosificador.',
                'image_path' => 'categories/goteros.jpg',
                'is_featured' => true,
                'order' => 8,
                'subcategories' => [],
            ],
            [
                'name' => 'Vitroleros',
                'slug' => 'vitroleros',
                'description' => 'Contenedores de gran capacidad para polvos y granel.',
                'image_path' => 'categories/vitroleros.jpg',
                'is_featured' => true,
                'order' => 9,
                'subcategories' => [],
            ],
            [
                'name' => 'Bolsas',
                'slug' => 'bolsas',
                'description' => 'Bolsas plásticas de alta y baja densidad para empaque.',
                'image_path' => 'categories/bolsas.jpg',
                'is_featured' => true,
                'order' => 10,
                'subcategories' => [],
            ],
        ];

        foreach ($categories as $catData) {
            $subcategories = $catData['subcategories'] ?? [];
            unset($catData['subcategories']);

            $category = Category::updateOrCreate(['slug' => $catData['slug']], $catData);

            foreach ($subcategories as $subData) {
                $subData['parent_id'] = $category->id;
                Category::updateOrCreate(['slug' => $subData['slug']], $subData);
            }
        }
    }
}
