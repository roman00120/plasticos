<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('products', function (Blueprint $table) {
            $table->id();
            $table->foreignId('category_id')->constrained('categories')->restrictOnDelete();
            $table->foreignId('subcategory_id')->nullable()->constrained('categories')->nullOnDelete();
            $table->string('sku', 60)->unique();
            $table->string('name', 180);
            $table->string('slug', 200)->unique();
            $table->string('short_description', 300)->nullable();
            $table->text('description')->nullable();
            $table->string('material_type', 60)->nullable(); // PET, PEAD, PP, etc.
            $table->string('capacity_volume', 60)->nullable(); // 120 ml, 250 ml, 20 L
            $table->string('neck_finish', 60)->nullable(); // R-38, Corona 28/410
            $table->boolean('is_featured')->default(false);
            $table->boolean('is_active')->default(true); // Publicado (true) / Borrador (false)
            $table->unsignedInteger('order')->default(0);
            $table->timestamps();

            $table->index(['is_active', 'is_featured', 'order']);
            $table->index('category_id');
            $table->index('subcategory_id');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('products');
    }
};
