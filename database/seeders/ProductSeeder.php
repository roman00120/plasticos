<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        $botellas = Category::where('slug', 'botellas')->first();
        $tarros = Category::where('slug', 'tarros-cosmeticos')->first();
        $goteros = Category::where('slug', 'goteros')->first();
        $bombas = Category::where('slug', 'bombas')->first();
        $pistolas = Category::where('slug', 'pistolas-atomizadoras')->first();

        $products = [
            [
                'name' => 'Botella PET 120 ml Boca R-38',
                'sku' => 'BOT-120-R38',
                'category_id' => $botellas?->id,
                'short_description' => 'Envase cilíndrico en PET cristal con boca ancha de 38 mm.',
                'description' => 'Botella de polietileno tereftalato (PET) de 120 ml de capacidad nominal. Excelente transparencia y brillo, compatible con gran variedad de tapas y liners para sector farmacéutico, alimentario y cosmético.',
                'material_type' => 'PET Cristal',
                'capacity_volume' => '120 ml',
                'neck_finish' => 'R-38',
                'is_featured' => true,
                'is_active' => true,
                'order' => 1,
                'attributes' => [
                    ['name' => 'Material', 'value' => 'PET grado farmacéutico / alimentario'],
                    ['name' => 'Capacidad', 'value' => '120 ml / 4 oz'],
                    ['name' => 'Corona / Rosca', 'value' => 'R-38'],
                    ['name' => 'Gramaje', 'value' => '18 g'],
                    ['name' => 'Colores de línea', 'value' => 'Cristal, Verde esmeralda, Ámbar'],
                ],
            ],
            [
                'name' => 'Botella PET 250 ml Boca R-28',
                'sku' => 'BOT-250-R28',
                'category_id' => $botellas?->id,
                'short_description' => 'Botella cilíndrica de alta versatilidad con rosca estándar 28/410.',
                'description' => 'Envase plástico PET de 250 ml diseñado para productos de cuidado personal, sanitizantes y líquidos densos. Rosca 28/410 compatible con bombas locioneras, atomizadores o tapas flip-top.',
                'material_type' => 'PET',
                'capacity_volume' => '250 ml',
                'neck_finish' => 'R-28/410',
                'is_featured' => true,
                'is_active' => true,
                'order' => 2,
                'attributes' => [
                    ['name' => 'Material', 'value' => 'PET virgen 100% reciclable'],
                    ['name' => 'Capacidad', 'value' => '250 ml / 8.4 oz'],
                    ['name' => 'Rosca', 'value' => '28/410'],
                    ['name' => 'Gramaje', 'value' => '24 g'],
                    ['name' => 'Acabado', 'value' => 'Brillante liso'],
                ],
            ],
            [
                'name' => 'Tarro cosmético 60 g Boca R-70',
                'sku' => 'TAR-060-R70',
                'category_id' => $tarros?->id,
                'short_description' => 'Tarro de polipropileno de doble pared para cremas y ungüentos.',
                'description' => 'Tarro plástico de polipropileno (PP) de 60 gramos con contratapa selladora y tapa de rosca estriada R-70. Diseñado especialmente para cremas faciales, mascarillas y pomadas farmacéuticas.',
                'material_type' => 'Polipropileno (PP)',
                'capacity_volume' => '60 g / 2 oz',
                'neck_finish' => 'R-70',
                'is_featured' => true,
                'is_active' => true,
                'order' => 3,
                'attributes' => [
                    ['name' => 'Material', 'value' => 'Polipropileno virgen'],
                    ['name' => 'Capacidad', 'value' => '60 gramos'],
                    ['name' => 'Boca / Rosca', 'value' => 'R-70'],
                    ['name' => 'Incluye', 'value' => 'Contratapa / obturador hermético'],
                    ['name' => 'Color estándar', 'value' => 'Blanco mate / Blanco brillante'],
                ],
            ],
            [
                'name' => 'Gotero ámbar 30 ml Boca R-18',
                'sku' => 'GOT-030-R18',
                'category_id' => $goteros?->id,
                'short_description' => 'Frasco con protección UV para esencias, sueros y tinturas.',
                'description' => 'Envase color ámbar con protección contra rayos ultravioleta de 30 ml con rosca R-18. Compatible con pipetas de bulbo de hule o silicón y tapas inviolables para dosificación gota a gota.',
                'material_type' => 'PET Ámbar UV / Vidrio Tipo III',
                'capacity_volume' => '30 ml / 1 oz',
                'neck_finish' => 'R-18/410',
                'is_featured' => true,
                'is_active' => true,
                'order' => 4,
                'attributes' => [
                    ['name' => 'Material', 'value' => 'Resina grado farmacéutico UV'],
                    ['name' => 'Capacidad', 'value' => '30 ml'],
                    ['name' => 'Boca', 'value' => 'R-18'],
                    ['name' => 'Protección', 'value' => 'Filtro UV ámbar para fotosensibles'],
                ],
            ],
            [
                'name' => 'Bomba dosificadora 28/410',
                'sku' => 'BOM-28410',
                'category_id' => $bombas?->id,
                'short_description' => 'Bomba locionera con seguro de bloqueo giratorio.',
                'description' => 'Dispensador mecánico de acción suave calibre 28/410 con tubo de inmersión recortable a la altura del envase. Entrega una dosis constante de 2.0 ml por pulsación.',
                'material_type' => 'PP / Resorte de Acero Inoxidable',
                'capacity_volume' => '2.0 ml por disparo',
                'neck_finish' => '28/410',
                'is_featured' => true,
                'is_active' => true,
                'order' => 5,
                'attributes' => [
                    ['name' => 'Calibre / Rosca', 'value' => '28/410'],
                    ['name' => 'Dosis por pulsación', 'value' => '2.0 ml'],
                    ['name' => 'Mecanismo de cierre', 'value' => 'Bloqueo twist Lock-Up'],
                    ['name' => 'Tubo de inmersión', 'value' => 'Polietileno estándar (longitud configurable)'],
                ],
            ],
            [
                'name' => 'Pistola atomizadora 28/410',
                'sku' => 'PIS-28410',
                'category_id' => $pistolas?->id,
                'short_description' => 'Gatillo pulverizador ergonómico con boquilla spray / stream.',
                'description' => 'Gatillo pulverizador de uso continuo con rosca 28/410. Boquilla regulable con selector de aspersión fina, chorro concentrado y seguro de cerrado.',
                'material_type' => 'Polipropileno de alto impacto',
                'capacity_volume' => '1.2 ml por disparo',
                'neck_finish' => '28/410',
                'is_featured' => true,
                'is_active' => true,
                'order' => 6,
                'attributes' => [
                    ['name' => 'Rosca', 'value' => '28/410 estriada'],
                    ['name' => 'Funciones de boquilla', 'value' => 'Spray / Stream / Off'],
                    ['name' => 'Dosis', 'value' => '1.2 ml'],
                    ['name' => 'Colores', 'value' => 'Blanco/Rojo, Blanco/Azul, Total Blanco'],
                ],
            ],
        ];

        foreach ($products as $data) {
            $attributes = $data['attributes'];
            unset($data['attributes']);

            $product = Product::updateOrCreate(
                ['sku' => $data['sku']],
                $data
            );

            foreach ($attributes as $index => $attr) {
                $product->attributes()->updateOrCreate(
                    ['name' => $attr['name']],
                    [
                        'value' => $attr['value'],
                        'order' => $index + 1,
                    ]
                );
            }

            $product->images()->updateOrCreate(
                ['product_id' => $product->id, 'is_primary' => true],
                [
                    'image_path' => 'products/' . $product->sku . '.jpg',
                    'alt_text' => $product->name,
                    'order' => 1,
                ]
            );
        }
    }
}
